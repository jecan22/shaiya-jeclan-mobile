import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  armorPartNeedsRemap,
  ArmorSlotId,
  ArmorSlots,
  ChrEntityInstance,
  ChrModelData,
  loadArmorPiece,
  loadChrModel,
  loadWeaponModel,
  remapArmorPartToModel,
  WeaponModelData,
} from '../shaiya/chrLoader';
import {
  applyWingsAttachmentTransform,
  computeMountRiderPlacement,
  createCosmeticChrEntity,
  getCostumeArmorSpec,
  MOUNT_SPECS,
  PET_SPECS,
  WINGS_SPECS,
} from '../shaiya/cosmetics3d';
import { buildGlbCostumeInstance, GlbCostumeInstance } from '../shaiya/glbCostumeLoader';
import { getCustomGlbBuffer } from '../shaiya/glbCostumeStore';
import { CostumeId, CustomGlbCostumeMeta, FactionId, MountId, PetId, WingsId } from '../types/shaiya';

const PEDESTAL_BG = new THREE.Color(0.06, 0.05, 0.04);

export interface CharacterPedestalPreviewProps {
  prefix: string;
  weaponUrl: string;
  weaponClass: string;
  shieldUrl?: string;
  armorTier?: '1' | '10' | '20';
  helmetEnabled?: boolean;
  petId?: PetId | null;
  wingsId?: WingsId | null;
  costumeId?: CostumeId | null;
  customGlbCostume?: CustomGlbCostumeMeta | null;
  mountId?: MountId | null;
  mounted?: boolean;
  faction?: FactionId;
  autoRotate?: boolean;
  yawOffset?: number;
  resetSignal?: number;
  compact?: boolean;
}

export const CharacterPedestalPreview: React.FC<CharacterPedestalPreviewProps> = ({
  prefix,
  weaponUrl,
  weaponClass,
  shieldUrl,
  armorTier = '20',
  helmetEnabled = false,
  petId = null,
  wingsId = null,
  costumeId = null,
  customGlbCostume = null,
  mountId = null,
  mounted = false,
  faction,
  autoRotate = true,
  yawOffset = 0,
  resetSignal = 0,
  compact = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dragYawRef = useRef(0.32);
  const yawOffsetRef = useRef(yawOffset);
  const autoRotateRef = useRef(autoRotate);
  const customGlbRef = useRef<CustomGlbCostumeMeta | null>(customGlbCostume);
  const syncCustomGlbRef = useRef<((glb: CustomGlbCostumeMeta | null) => void) | null>(null);
  const draggingRef = useRef<{ active: boolean; lastX: number }>({ active: false, lastX: 0 });
  const [loadingModel, setLoadingModel] = useState(true);

  useEffect(() => {
    customGlbRef.current = customGlbCostume;
    syncCustomGlbRef.current?.(customGlbCostume);
  }, [customGlbCostume]);

  useEffect(() => {
    yawOffsetRef.current = yawOffset;
  }, [yawOffset]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    if (resetSignal > 0) {
      dragYawRef.current = 0.28;
    }
  }, [resetSignal]);

  const resolvedFaction: FactionId =
    faction ??
    (prefix.startsWith('de') || prefix.startsWith('vi') ? 'furia' : 'luz');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const hemiLight = new THREE.HemisphereLight(0xdce8f8, 0x3b2e21, 1.05);
    const keyLight = new THREE.DirectionalLight(0xfff1d6, 1.55);
    keyLight.position.set(0.45, 0.8, 0.35);
    const rimLight = new THREE.DirectionalLight(0x88b8ff, 0.5);
    rimLight.position.set(-0.5, 0.35, -0.75);
    scene.add(hemiLight, keyLight, rimLight);

    const camMountSpec = mounted && mountId ? MOUNT_SPECS[mountId] : null;
    const isMountedView = Boolean(camMountSpec);
    const mountHeightNorm = camMountSpec
      ? Math.min(1.45, Math.max(0.75, (camMountSpec.saddleY + (camMountSpec.standingRider ? 0.55 : 0.35)) / 1.85))
      : 1;
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 40);
    if (isMountedView && camMountSpec) {
      const camY = (compact ? 1.55 : 1.62) + mountHeightNorm * 0.44;
      const camZ = (compact ? 3.85 : 4.05) + mountHeightNorm * 1.55;
      const lookY = (compact ? 1.05 : 1.08) + mountHeightNorm * 0.26;
      camera.position.set(0, camY, camZ);
      camera.lookAt(0, lookY, 0);
    } else {
      camera.position.set(0, compact ? 1.32 : 1.38, compact ? 3.15 : 3.25);
      camera.lookAt(0, compact ? 0.96 : 1.0, 0);
    }

    const root = new THREE.Group();
    root.scale.set(-1, 1, 1);
    scene.add(root);

    // Carved Shaiya stone pedestal
    const pedGroup = new THREE.Group();
    if (isMountedView) {
      pedGroup.scale.setScalar(mountHeightNorm > 1.12 ? 1.45 : 1.32);
    }
    const baseGeo = new THREE.CylinderGeometry(0.95, 1.12, 0.18, 28);
    const ringGeo = new THREE.TorusGeometry(0.92, 0.035, 10, 32);
    ringGeo.rotateX(Math.PI / 2);
    const pedMat = new THREE.MeshBasicMaterial({
      color: resolvedFaction === 'luz' ? 0x3b3324 : 0x321d1d,
    });
    const ringMat = new THREE.MeshBasicMaterial({
      color: resolvedFaction === 'luz' ? 0xd9a84e : 0xc95543,
    });
    const baseMesh = new THREE.Mesh(baseGeo, pedMat);
    baseMesh.position.y = -0.09;
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.y = 0.01;
    pedGroup.add(baseMesh, ringMesh);
    scene.add(pedGroup);

    let disposed = false;
    let entity: ChrEntityInstance | null = null;
    let modelData: ChrModelData | null = null;
    let weaponData: WeaponModelData | null = null;
    let shieldData: WeaponModelData | null = null;
    const armorDispose: {
      geometry: THREE.BufferGeometry;
      ownTexture?: { texture: THREE.DataTexture } | null;
    }[] = [];

    let wingsEntity: ChrEntityInstance | null = null;
    let wingsModel: ChrModelData | null = null;
    let petEntity: ChrEntityInstance | null = null;
    let petModel: ChrModelData | null = null;
    let mountEntity: ChrEntityInstance | null = null;
    let mountModel: ChrModelData | null = null;
    let glbInstance: GlbCostumeInstance | null = null;
    let glbTargetModel: ChrModelData | null = null;
    let glbSerial = 0;
    let activeGlbKey = '';
    let baseArmorSlots: ArmorSlots = {};
    let baseHiddenSlots: ArmorSlotId[] = [];

    const wingsSpec = wingsId ? WINGS_SPECS[wingsId] : null;
    const petSpec = petId ? PET_SPECS[petId] : null;
    const mountSpec = mounted && mountId ? MOUNT_SPECS[mountId] : null;
    const costumeSpec = costumeId ? getCostumeArmorSpec(costumeId, prefix) : null;

    const applyGlbMask = (
      slots: ArmorSlots,
      costumeHidden: ArmorSlotId[],
      glb: CustomGlbCostumeMeta | null
    ): ArmorSlots => {
      if (!glb) return { ...slots, hidden: costumeHidden };
      const hidden = new Set<ArmorSlotId>(costumeHidden);
      if (glb.hideBaseArmor) {
        hidden.add(2);
        hidden.add(3);
        hidden.add(4);
        hidden.add(5);
      }
      if (glb.hideHead) {
        hidden.add(0);
        hidden.add(1);
        hidden.add(6);
      }
      const next: ArmorSlots = { ...slots, hidden: Array.from(hidden) };
      if (glb.hideBaseArmor) {
        delete next[2];
        delete next[3];
        delete next[4];
        delete next[5];
      }
      if (glb.hideHead) {
        delete next[0];
        delete next[1];
        delete next[6];
      }
      return next;
    };

    const syncCustomGlb = (glb: CustomGlbCostumeMeta | null) => {
      if (entity) {
        entity.setArmor(applyGlbMask(baseArmorSlots, baseHiddenSlots, glb));
      }
      const nextKey = glb
        ? `${prefix}:${glb.id}:${glb.scale}:${glb.offsetY}:${glb.rotYDeg}:${glb.rigMode}:${glb.hideHead}`
        : '';
      if (!glb) {
        glbSerial++;
        activeGlbKey = '';
        glbTargetModel = null;
        if (glbInstance) {
          glbInstance.dispose();
          glbInstance = null;
        }
        return;
      }
      if (!entity || !modelData) return;
      if (activeGlbKey === nextKey && glbInstance && glbTargetModel === modelData) {
        if (glbInstance.group.parent !== entity.group) {
          entity.group.add(glbInstance.group);
        }
        glbInstance.updateFromChr(entity, glb);
        return;
      }
      const serial = ++glbSerial;
      activeGlbKey = nextKey;
      glbTargetModel = null;
      const targetEntity = entity;
      const targetModel = modelData;
      void getCustomGlbBuffer(glb.id)
        .then((buf) => {
          if (
            !buf ||
            disposed ||
            serial !== glbSerial ||
            entity !== targetEntity ||
            modelData !== targetModel
          ) {
            return null;
          }
          return buildGlbCostumeInstance(buf, targetModel, targetEntity, glb);
        })
        .then((inst) => {
          if (!inst) return;
          if (
            disposed ||
            serial !== glbSerial ||
            entity !== targetEntity ||
            modelData !== targetModel
          ) {
            inst.dispose();
            return;
          }
          if (glbInstance) glbInstance.dispose();
          glbInstance = inst;
          glbTargetModel = targetModel;
          targetEntity.group.add(inst.group);
          inst.updateFromChr(targetEntity, customGlbRef.current);
        })
        .catch(() => {
          if (serial === glbSerial) {
            activeGlbKey = '';
            glbTargetModel = null;
          }
        });
    };
    syncCustomGlbRef.current = syncCustomGlb;

    setLoadingModel(true);
    (async () => {
      try {
        const upperUrl = costumeSpec?.slots.upper ?? `/shaiya/armor_${prefix}_upper_${armorTier}.bin`;
        const lowerUrl = costumeSpec
          ? costumeSpec.slots.lower ??
            (costumeSpec.hiddenSlots.includes(3) ? null : `/shaiya/armor_${prefix}_lower_${armorTier}.bin`)
          : `/shaiya/armor_${prefix}_lower_${armorTier}.bin`;
        const handUrl = costumeSpec
          ? costumeSpec.slots.hand ??
            (costumeSpec.hiddenSlots.includes(4) ? null : `/shaiya/armor_${prefix}_hand_${armorTier}.bin`)
          : `/shaiya/armor_${prefix}_hand_${armorTier}.bin`;
        const footUrl = costumeSpec
          ? costumeSpec.slots.foot ??
            (costumeSpec.hiddenSlots.includes(5) ? null : `/shaiya/armor_${prefix}_foot_${armorTier}.bin`)
          : `/shaiya/armor_${prefix}_foot_${armorTier}.bin`;
        const helmetUrl = costumeSpec?.slots.helmet ?? (helmetEnabled ? `/shaiya/armor_${prefix}_helmet_20.bin` : null);

        const needsRemap = costumeSpec && costumeSpec.sourcePrefix !== prefix;
        const [mdl, srcMdl, upperRaw, lowerRaw, handRaw, footRaw, helmetRaw, wpn, shd, wingsRes, petRes, mountRes] =
          await Promise.all([
            loadChrModel(`/shaiya/character_${prefix}.bin`),
            needsRemap
              ? loadChrModel(`/shaiya/character_${costumeSpec.sourcePrefix}.bin`).catch(() => null)
              : Promise.resolve(null),
            loadArmorPiece(upperUrl).catch(() => null),
            lowerUrl ? loadArmorPiece(lowerUrl).catch(() => null) : Promise.resolve(null),
            handUrl ? loadArmorPiece(handUrl).catch(() => null) : Promise.resolve(null),
            footUrl ? loadArmorPiece(footUrl).catch(() => null) : Promise.resolve(null),
            helmetUrl ? loadArmorPiece(helmetUrl).catch(() => null) : Promise.resolve(null),
            loadWeaponModel(weaponUrl).catch(() => null),
            shieldUrl ? loadWeaponModel(shieldUrl).catch(() => null) : Promise.resolve(null),
            wingsSpec ? createCosmeticChrEntity(wingsSpec.url, PEDESTAL_BG).catch(() => null) : Promise.resolve(null),
            petSpec ? createCosmeticChrEntity(petSpec.url, PEDESTAL_BG).catch(() => null) : Promise.resolve(null),
            mountSpec ? createCosmeticChrEntity(mountSpec.url, PEDESTAL_BG).catch(() => null) : Promise.resolve(null),
          ]);
        if (disposed) {
          mdl.dispose();
          srcMdl?.dispose();
          wpn?.dispose();
          shd?.dispose();
          wingsRes?.entity.dispose();
          wingsRes?.model.dispose();
          petRes?.entity.dispose();
          petRes?.model.dispose();
          mountRes?.entity.dispose();
          mountRes?.model.dispose();
          return;
        }
        const remapIfNeeded = (part: typeof upperRaw, isCostumeSlot: boolean) =>
          part && ((srcMdl && isCostumeSlot) || armorPartNeedsRemap(part, mdl))
            ? remapArmorPartToModel(part, isCostumeSlot ? srcMdl : null, mdl)
            : part;
        const upper = remapIfNeeded(upperRaw, Boolean(costumeSpec?.slots.upper));
        const lower = remapIfNeeded(lowerRaw, Boolean(costumeSpec?.slots.lower));
        const hand = remapIfNeeded(handRaw, Boolean(costumeSpec?.slots.hand));
        const foot = remapIfNeeded(footRaw, Boolean(costumeSpec?.slots.foot));
        const helmet = remapIfNeeded(helmetRaw, Boolean(costumeSpec?.slots.helmet));
        srcMdl?.dispose();

        modelData = mdl;
        weaponData = wpn;
        shieldData = shd;
        const ent = new ChrEntityInstance(mdl, PEDESTAL_BG);
        const slots: ArmorSlots = {
          hidden: costumeSpec?.hiddenSlots,
        };
        if (upper) { slots[2] = upper; armorDispose.push(upper); }
        if (lower) { slots[3] = lower; armorDispose.push(lower); }
        if (hand) { slots[4] = hand; armorDispose.push(hand); }
        if (foot) { slots[5] = foot; armorDispose.push(foot); }
        if (helmet) { slots[6] = helmet; armorDispose.push(helmet); }
        baseArmorSlots = slots;
        baseHiddenSlots = costumeSpec?.hiddenSlots ?? [];
        ent.setArmor(applyGlbMask(baseArmorSlots, baseHiddenSlots, customGlbRef.current));
        if (wpn) ent.attachWeapon(wpn, weaponClass, weaponClass === '13');
        if (shd) ent.attachShield(shd, shieldUrl?.includes('item_19_') ? '19' : weaponClass, true);
        const initClip =
          mounted && mountSpec && !mountSpec.standingRider && ent.hasClip('VIDL')
            ? 'VIDL'
            : 'IDLE';
        ent.updateAnimation(initClip, 0, true);
        if (wingsRes && wingsSpec) {
          wingsModel = wingsRes.model;
          wingsEntity = wingsRes.entity;
          wingsEntity.group.scale.setScalar(wingsSpec.scale);
          applyWingsAttachmentTransform({
            characterEntity: ent,
            wingsEntity,
            wingsSpec,
            customGlb: customGlbRef.current,
          });
          ent.group.add(wingsEntity.group);
        }
        if (mountRes && mountSpec) {
          mountModel = mountRes.model;
          mountEntity = mountRes.entity;
          mountEntity.group.scale.setScalar(mountSpec.scale);
          mountEntity.group.position.set(0, mountSpec.groundY, 0);
          root.add(mountEntity.group);
        }
        if (petRes && petSpec) {
          petModel = petRes.model;
          petEntity = petRes.entity;
          petEntity.group.scale.setScalar(petSpec.scale);
          petEntity.group.position.set(-0.84, petSpec.groundY, 0.14);
          root.add(petEntity.group);
        }
        root.add(ent.group);
        entity = ent;
        syncCustomGlb(customGlbRef.current);
        setLoadingModel(false);
      } catch {
        if (!disposed) setLoadingModel(false);
      }
    })();

    const resize = () => {
      const w = canvas.clientWidth || 160;
      const h = canvas.clientHeight || 176;
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let rafId = 0;
    let t = 0;
    let last = performance.now();
    const loop = (now: number) => {
      rafId = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt;
      if (!draggingRef.current.active && autoRotateRef.current) {
        dragYawRef.current += dt * 0.25;
      }
      const totalYaw = dragYawRef.current + yawOffsetRef.current;
      if (mountEntity && mountSpec) {
        mountEntity.group.position.set(0, mountSpec.groundY, 0);
        mountEntity.group.rotation.y = Math.PI + totalYaw;
        mountEntity.updateAnimation('IDLE', t, true);
      }
      if (entity) {
        entity.group.rotation.y = Math.PI + totalYaw;
        if (mounted && mountSpec && mountEntity) {
          if (mountSpec.standingRider) {
            entity.updateAnimation('IDLE', t, true);
          } else {
            const rideClip = entity.hasClip('VIDL')
              ? 'VIDL'
              : entity.hasClip('SIT_')
                ? 'SIT_'
                : 'IDLE';
            entity.updateAnimation(rideClip, rideClip === 'SIT_' ? 0.4 : t, rideClip !== 'SIT_');
          }
        } else {
          const alt = entity.hasClip('IDL1') && t % 9 > 6.8;
          entity.updateAnimation(alt ? 'IDL1' : 'IDLE', alt ? (t % 9) - 6.8 : t, true);
        }

        if (mounted && mountSpec && mountEntity) {
          const riderPos = computeMountRiderPlacement({
            mountEntity,
            mountSpec,
            riderEntity: entity,
            mountWorldX: 0,
            mountWorldY: mountSpec.groundY,
            mountWorldZ: 0,
            mountYaw: totalYaw,
          });
          entity.group.position.set(riderPos.x, riderPos.y, riderPos.z);
          entity.group.rotation.y = Math.PI + totalYaw + riderPos.yawOffset;
        } else {
          entity.group.position.set(0, 0, 0);
        }

        if (glbInstance) {
          glbInstance.updateFromChr(entity, customGlbRef.current);
        }

        if (wingsEntity && wingsSpec) {
          applyWingsAttachmentTransform({
            characterEntity: entity,
            wingsEntity,
            wingsSpec,
            customGlb: customGlbRef.current,
          });
          const wClip = mounted && wingsEntity.hasClip('RUN_') ? 'RUN_' : 'IDLE';
          wingsEntity.updateAnimation(wClip, t, true);
        }
      }
      if (petEntity && petSpec) {
        const y = petSpec.flying
          ? petSpec.groundY + Math.sin(t * petSpec.hoverFreq) * petSpec.hoverAmp
          : petSpec.groundY;
        const baseX = mounted && mountSpec ? -1.18 : -0.84;
        const baseZ = 0.14;
        const cosY = Math.cos(totalYaw);
        const sinY = Math.sin(totalYaw);
        petEntity.group.position.set(
          baseX * cosY + baseZ * sinY,
          y,
          -baseX * sinY + baseZ * cosY
        );
        petEntity.group.rotation.y = Math.PI + totalYaw;
        petEntity.updateAnimation('IDLE', t, true);
      }
      pedGroup.rotation.y = -totalYaw;
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      syncCustomGlbRef.current = null;
      glbInstance?.dispose();
      wingsEntity?.dispose();
      wingsModel?.dispose();
      petEntity?.dispose();
      petModel?.dispose();
      mountEntity?.dispose();
      mountModel?.dispose();
      entity?.dispose();
      modelData?.dispose();
      weaponData?.dispose();
      shieldData?.dispose();
      for (const a of armorDispose) {
        a.geometry.dispose();
        a.ownTexture?.texture.dispose();
      }
      baseGeo.dispose();
      ringGeo.dispose();
      pedMat.dispose();
      ringMat.dispose();
      renderer.dispose();
    };
  }, [
    prefix,
    weaponUrl,
    weaponClass,
    shieldUrl,
    armorTier,
    helmetEnabled,
    petId,
    wingsId,
    costumeId,
    mountId,
    mounted,
    resolvedFaction,
    compact,
  ]);

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center touch-none select-none ${
        compact ? 'min-h-[140px]' : 'min-h-[170px]'
      }`}
      onPointerDown={(e) => {
        e.stopPropagation();
        draggingRef.current = { active: true, lastX: e.clientX };
      }}
      onPointerMove={(e) => {
        if (!draggingRef.current.active) return;
        const dx = e.clientX - draggingRef.current.lastX;
        draggingRef.current.lastX = e.clientX;
        dragYawRef.current += dx * 0.014;
      }}
      onPointerUp={() => {
        draggingRef.current.active = false;
      }}
      onPointerCancel={() => {
        draggingRef.current.active = false;
      }}
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
      {loadingModel && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="px-2 py-0.5 rounded bg-black/75 border border-[#7c6131] text-[10px] text-[#f6d57a]">
            Cargando 3D...
          </span>
        </div>
      )}
      {!compact && (
        <span className="pointer-events-none absolute bottom-1.5 text-[10px] text-[#cbb88b]/80 bg-black/45 px-2 py-0.5 rounded">
          Arrastra para girar al personaje
        </span>
      )}
    </div>
  );
};
