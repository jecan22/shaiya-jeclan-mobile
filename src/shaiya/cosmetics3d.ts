import * as THREE from 'three';
import {
  CostumeId,
  CustomGlbCostumeMeta,
  MountId,
  PetId,
  resolveCosmeticFallbackPrefix,
  WingsId,
} from '../types/shaiya';
import { ChrEntityInstance, ChrModelData, loadChrModel } from './chrLoader';
import {
  DLC_COSTUME_SLOTS,
  EXTRA_MOUNT_SPECS,
  EXTRA_PET_SPECS,
  EXTRA_WINGS_SPECS,
  type ExtraCostumeId,
} from './cosmeticsCatalog';

export interface MountModelSpec {
  url: string;
  scale: number;
  groundY: number;
  saddleY: number;
  seatZ: number;
  saddleBone: number;
  saddleOffsetY: number;
  saddleOffsetZ: number;
  standingRider?: boolean;
  speedMult?: number;
  accentHex: string;
  rgb: [number, number, number];
}

export interface PetModelSpec {
  url: string;
  scale: number;
  flying: boolean;
  groundY: number;
  hoverAmp: number;
  hoverFreq: number;
  accentHex: string;
}

export interface WingsModelSpec {
  url: string;
  scale: number;
  offsetY: number;
  offsetZ: number;
  accentHex: string;
}

export const MOUNT_SPECS: Record<MountId, MountModelSpec> = {
  mount_horse: {
    url: '/shaiya/mount_horse.bin',
    scale: 0.86,
    groundY: 0,
    saddleY: 1.35,
    seatZ: -0.03,
    saddleBone: 24,
    saddleOffsetY: 0.23,
    saddleOffsetZ: 0,
    accentHex: '#fde047',
    rgb: [1, 0.88, 0.38],
  },
  mount_unicorn: {
    url: '/shaiya/mount_unicorn.bin',
    scale: 0.78,
    groundY: -0.62,
    saddleY: 1.35,
    seatZ: 0.08,
    saddleBone: 43,
    saddleOffsetY: -0.09,
    saddleOffsetZ: -0.06,
    accentHex: '#e2e8f0',
    rgb: [0.85, 0.94, 1],
  },
  mount_wolf: {
    url: '/shaiya/mount_wolf.bin',
    scale: 0.92,
    groundY: 0.12,
    saddleY: 1.2,
    seatZ: -0.09,
    saddleBone: 25,
    saddleOffsetY: 0.175,
    saddleOffsetZ: 0.1,
    accentHex: '#7dd3fc',
    rgb: [0.48, 0.84, 1],
  },
  mount_panther: {
    url: '/shaiya/mount_panther.bin',
    scale: 0.95,
    groundY: 0.08,
    saddleY: 1.24,
    seatZ: 0.0,
    saddleBone: 19,
    saddleOffsetY: 0.22,
    saddleOffsetZ: 0,
    accentHex: '#c084fc',
    rgb: [0.78, 0.48, 1],
  },
  mount_dragon: {
    url: '/shaiya/mount_dragon.bin',
    scale: 0.8,
    groundY: 0.115,
    saddleY: 1.69,
    seatZ: 0.18,
    saddleBone: 21,
    saddleOffsetY: 0.27,
    saddleOffsetZ: 0.04,
    accentHex: '#ef4444',
    rgb: [1, 0.36, 0.18],
  },
  mount_dragon_wing: {
    url: '/shaiya/mount_dragon_wing.bin',
    scale: 0.46,
    groundY: 0.34,
    saddleY: 1.86,
    seatZ: 0,
    saddleBone: 20,
    saddleOffsetY: 0.04,
    saddleOffsetZ: 0,
    accentHex: '#f59e0b',
    rgb: [1, 0.65, 0.2],
    speedMult: 1.78,
  },
  ...EXTRA_MOUNT_SPECS,
};

const _saddleBoneMat = new THREE.Matrix4();
const _riderHipMat = new THREE.Matrix4();

export interface MountRiderPlacement {
  x: number;
  y: number;
  z: number;
  yawOffset: number;
}

export function computeMountRiderPlacement(params: {
  mountEntity: ChrEntityInstance;
  mountSpec: MountModelSpec;
  riderEntity: ChrEntityInstance;
  mountWorldX: number;
  mountWorldY: number;
  mountWorldZ: number;
  mountYaw: number;
  mountScale?: number;
  riderScale?: number;
  extraLift?: number;
}): MountRiderPlacement {
  const {
    mountEntity,
    mountSpec,
    riderEntity,
    mountWorldX,
    mountWorldY,
    mountWorldZ,
    mountYaw,
    mountScale = mountSpec.scale,
    riderScale = 1,
    extraLift = 0,
  } = params;

  const scaleRatio = mountSpec.scale > 0 ? mountScale / mountSpec.scale : 1;
  let saddleLocalX = 0;
  let saddleWorldY =
    mountWorldY - mountSpec.groundY * scaleRatio + mountSpec.saddleY * scaleRatio;
  let saddleLocalZ = (mountSpec.seatZ * scaleRatio) / Math.max(0.01, mountScale);

  if (mountEntity.getBoneWorldMatrix(mountSpec.saddleBone, _saddleBoneMat)) {
    saddleLocalX = _saddleBoneMat.elements[12];
    const rawSaddleY = _saddleBoneMat.elements[13] + mountSpec.saddleOffsetY;
    saddleLocalZ = _saddleBoneMat.elements[14] + mountSpec.saddleOffsetZ;
    saddleWorldY = mountWorldY + rawSaddleY * mountScale;
  }

  const hipBone = riderEntity.model.boneCount > 1 ? 1 : 0;
  let hipX = 0;
  let hipY = 0.95;
  let hipZ = 0;
  let yawOffset = 0;
  if (riderEntity.getBoneWorldMatrix(hipBone, _riderHipMat)) {
    hipX = _riderHipMat.elements[12];
    hipY = _riderHipMat.elements[13];
    hipZ = _riderHipMat.elements[14];
    const fX = _riderHipMat.elements[8];
    const fZ = _riderHipMat.elements[10];
    if (riderEntity.model.boneCount > 1 && Math.hypot(fX, fZ) > 1e-4) {
      yawOffset = Math.atan2(fX, -fZ);
    }
  }

  const seatOff = riderEntity.model.pelvisSeatOffset;
  const seatX = mountSpec.standingRider ? 0 : hipX + seatOff.x;
  const seatY = mountSpec.standingRider ? 0 : hipY + seatOff.y;
  const seatZ = mountSpec.standingRider ? 0 : hipZ + seatOff.z;

  const cr = Math.cos(yawOffset);
  const sr = Math.sin(yawOffset);
  const rotSeatX = cr * seatX + sr * seatZ;
  const rotSeatZ = -sr * seatX + cr * seatZ;

  const dxLocal = saddleLocalX * mountScale - rotSeatX * riderScale;
  const dzLocal = saddleLocalZ * mountScale - rotSeatZ * riderScale;
  const c = Math.cos(mountYaw);
  const s = Math.sin(mountYaw);

  return {
    x: mountWorldX - c * dxLocal - s * dzLocal,
    y: saddleWorldY - seatY * riderScale + extraLift,
    z: mountWorldZ + s * dxLocal - c * dzLocal,
    yawOffset,
  };
}

export const PET_SPECS: Record<PetId, PetModelSpec> = {
  pet_fairy: {
    url: '/shaiya/pet_fairy.bin',
    scale: 0.42,
    flying: true,
    groundY: 0.95,
    hoverAmp: 0.09,
    hoverFreq: 3.1,
    accentHex: '#22d3ee',
  },
  pet_phoenix: {
    url: '/shaiya/pet_phoenix.bin',
    scale: 0.42,
    flying: true,
    groundY: 0.68,
    hoverAmp: 0.09,
    hoverFreq: 3.4,
    accentHex: '#fb923c',
  },
  pet_wolf: {
    url: '/shaiya/mob_Mob_Wolf_04.bin',
    scale: 0.56,
    flying: false,
    groundY: 0,
    hoverAmp: 0,
    hoverFreq: 0,
    accentHex: '#94a3b8',
  },
  pet_dragon: {
    url: '/shaiya/pet_dragon.bin',
    scale: 0.38,
    flying: true,
    groundY: 0.95,
    hoverAmp: 0.1,
    hoverFreq: 2.8,
    accentHex: '#c084fc',
  },
  pet_panda: {
    url: '/shaiya/pet_panda.bin',
    scale: 0.22,
    flying: false,
    groundY: 0,
    hoverAmp: 0,
    hoverFreq: 0,
    accentHex: '#e2e8f0',
  },
  ...EXTRA_PET_SPECS,
};

export const WINGS_SPECS: Record<WingsId, WingsModelSpec> = {
  wings_angel: {
    url: '/shaiya/wings_angel.bin',
    scale: 0.92,
    offsetY: 0.02,
    offsetZ: 0.025,
    accentHex: '#fef08a',
  },
  wings_demon: {
    url: '/shaiya/wings_demon.bin',
    scale: 0.72,
    offsetY: 0.03,
    offsetZ: 0.03,
    accentHex: '#ef4444',
  },
  wings_fairy: {
    url: '/shaiya/wings_fairy.bin',
    scale: 0.76,
    offsetY: 0.04,
    offsetZ: 0.03,
    accentHex: '#22d3ee',
  },
  wings_phoenix: {
    url: '/shaiya/wings_phoenix.bin',
    scale: 0.72,
    offsetY: 0.03,
    offsetZ: 0.055,
    accentHex: '#f97316',
  },
  wings_white: {
    url: '/shaiya/wings_white.bin',
    scale: 0.74,
    offsetY: 0.06,
    offsetZ: 0.025,
    accentHex: '#f8fafc',
  },
  ...EXTRA_WINGS_SPECS,
};

const _wingsSkinMat = new THREE.Matrix4();
const _wingsRotMat = new THREE.Matrix4();
const _wingsPos = new THREE.Vector3();
const _wingsEuler = new THREE.Euler();
const _wingsAdjQuat = new THREE.Quaternion();

export function applyWingsAttachmentTransform(params: {
  characterEntity: ChrEntityInstance;
  wingsEntity: ChrEntityInstance;
  wingsSpec: WingsModelSpec;
  customGlb?: CustomGlbCostumeMeta | null;
}): void {
  const { characterEntity, wingsEntity, wingsSpec, customGlb } = params;
  const anchor = characterEntity.model.chestBackAnchor;
  const offX = customGlb?.wingsOffsetX ?? 0;
  const offY = customGlb?.wingsOffsetY ?? 0;
  const offZ = customGlb?.wingsOffsetZ ?? 0;
  const rotX = ((customGlb?.wingsRotX ?? 0) * Math.PI) / 180;
  const rotY = ((customGlb?.wingsRotY ?? 0) * Math.PI) / 180;
  const rotZ = ((customGlb?.wingsRotZ ?? 0) * Math.PI) / 180;
  const wScale = Math.max(0.25, Math.min(3.0, customGlb?.wingsScale ?? 1));

  wingsEntity.group.scale.setScalar(wingsSpec.scale * wScale);

  if (characterEntity.getBoneSkinMatrix(anchor.bone, _wingsSkinMat, 2)) {
    _wingsPos
      .set(anchor.x + offX, anchor.y + wingsSpec.offsetY + offY, anchor.z + wingsSpec.offsetZ + offZ)
      .applyMatrix4(_wingsSkinMat);
    wingsEntity.group.position.copy(_wingsPos);
    _wingsRotMat.extractRotation(_wingsSkinMat);
    wingsEntity.group.quaternion.setFromRotationMatrix(_wingsRotMat);
  } else {
    wingsEntity.group.position.set(
      anchor.x + offX,
      anchor.y + wingsSpec.offsetY + offY,
      anchor.z + wingsSpec.offsetZ + offZ
    );
    wingsEntity.group.quaternion.identity();
  }

  if (rotX !== 0 || rotY !== 0 || rotZ !== 0) {
    _wingsEuler.set(rotX, rotY, rotZ, 'XYZ');
    _wingsAdjQuat.setFromEuler(_wingsEuler);
    wingsEntity.group.quaternion.multiply(_wingsAdjQuat);
  }
}

export function getMountElementColor(mId?: MountId | null): {
  hex: string;
  r: number;
  g: number;
  b: number;
} {
  const spec = (mId ? MOUNT_SPECS[mId] : undefined) ?? MOUNT_SPECS.mount_horse;
  return {
    hex: spec.accentHex,
    r: spec.rgb[0],
    g: spec.rgb[1],
    b: spec.rgb[2],
  };
}

export async function createCosmeticChrEntity(
  url: string,
  fogColor: THREE.Color
): Promise<{ model: ChrModelData; entity: ChrEntityInstance }> {
  const model = await loadChrModel(url);
  const entity = new ChrEntityInstance(model, fogColor);
  return { model, entity };
}



export function disposeThreeGroup(group: THREE.Object3D): void {
  const seenGeo = new Set<THREE.BufferGeometry>();
  const seenMat = new Set<THREE.Material>();
  const seenTex = new Set<THREE.Texture>();
  const maybeDisposeTex = (tex: unknown) => {
    if (tex instanceof THREE.Texture && !seenTex.has(tex) && !tex.userData?.sharedCache) {
      seenTex.add(tex);
      tex.dispose();
    }
  };
  group.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry && !seenGeo.has(mesh.geometry)) {
      seenGeo.add(mesh.geometry);
      mesh.geometry.dispose();
    }
    if (mesh.material) {
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const m of mats) {
        if (!seenMat.has(m)) {
          seenMat.add(m);
          const anyMat = m as unknown as Record<string, unknown>;
          maybeDisposeTex(anyMat.map);
          maybeDisposeTex(anyMat.alphaMap);
          maybeDisposeTex(anyMat.bumpMap);
          maybeDisposeTex(anyMat.emissiveMap);
          maybeDisposeTex(anyMat.roughnessMap);
          m.dispose();
        }
      }
    }
  });
}

export type CostumeArmorSlotKey = 'upper' | 'lower' | 'hand' | 'foot' | 'helmet';

export interface CostumeArmorSpec {
  slots: Partial<Record<CostumeArmorSlotKey, string>>;
  hiddenSlots: (2 | 3 | 4 | 5 | 6)[];
  sourcePrefix: string;
}

export function getCostumeArmorSpec(costumeId: CostumeId, prefix: string): CostumeArmorSpec {
  const pf = resolveCosmeticFallbackPrefix(prefix);
  const base = (slot: CostumeArmorSlotKey) => `/shaiya/costume_${costumeId}_${pf}_${slot}.bin`;
  switch (costumeId) {
    case 'costume_paladin':
      return {
        slots: {
          upper: base('upper'),
          lower: base('lower'),
          hand: base('hand'),
          foot: base('foot'),
          helmet: base('helmet'),
        },
        hiddenSlots: [],
        sourcePrefix: pf,
      };
    case 'costume_infernal':
      return {
        slots: {
          upper: base('upper'),
          hand: base('hand'),
          helmet: base('helmet'),
        },
        hiddenSlots: [3, 5],
        sourcePrefix: pf,
      };
    case 'costume_shadow':
      if (pf === 'elwr' || pf === 'viwr') {
        return {
          slots: {
            upper: base('upper'),
            hand: base('hand'),
            helmet: base('helmet'),
          },
          hiddenSlots: [3, 5],
          sourcePrefix: pf,
        };
      }
      return {
        slots: {
          upper: base('upper'),
          foot: base('foot'),
          helmet: base('helmet'),
        },
        hiddenSlots: [3],
        sourcePrefix: pf,
      };
    case 'costume_frost':
      return {
        slots: {
          upper: base('upper'),
          hand: base('hand'),
          foot: base('foot'),
          helmet: base('helmet'),
        },
        hiddenSlots: pf === 'elwr' || pf === 'viwr' ? [] : [3],
        sourcePrefix: pf,
      };
    default: {
      const dlc = DLC_COSTUME_SLOTS[costumeId as ExtraCostumeId];
      if (!dlc) return { slots: {}, hiddenSlots: [], sourcePrefix: pf };
      const hasPf = Boolean(dlc[pf]);
      const slots = hasPf ? dlc[pf]! : (dlc.humf ?? {});
      const sourcePrefix = hasPf ? pf : 'humf';
      return { slots, hiddenSlots: [], sourcePrefix };
    }
  }
}


