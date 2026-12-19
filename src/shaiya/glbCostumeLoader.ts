import * as THREE from 'three';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { GLTF, GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { ChrEntityInstance, ChrModelData } from './chrLoader';
import { CustomGlbCostumeMeta } from '../types/shaiya';

type RegionTag = 'torso' | 'head' | 'armPosX' | 'armNegX' | 'legPosX' | 'legNegX';

type AnatomicalRole =
  | 'pelvis'
  | 'spine'
  | 'chest'
  | 'head'
  | 'claviclePosX'
  | 'upperArmPosX'
  | 'forearmPosX'
  | 'handPosX'
  | 'clavicleNegX'
  | 'upperArmNegX'
  | 'forearmNegX'
  | 'handNegX'
  | 'thighPosX'
  | 'shinPosX'
  | 'footPosX'
  | 'thighNegX'
  | 'shinNegX'
  | 'footNegX';

type BaseRoleKind =
  | 'pelvis'
  | 'spine'
  | 'chest'
  | 'head'
  | 'clavicle'
  | 'upperArm'
  | 'forearm'
  | 'hand'
  | 'thigh'
  | 'shin'
  | 'foot';

interface BoneSegment {
  boneIdx: number;
  p0: THREE.Vector3;
  p1: THREE.Vector3;
  region: RegionTag;
}

interface ShaiyaAnatomicalRig {
  boneCount: number;
  invBindMatrices: THREE.Matrix4[];
  bindPos: THREE.Vector3[];
  bindQuats: THREE.Quaternion[];
  pelvis: number;
  spine: number[];
  chest: number;
  head: number;
  armPosX: number[]; // +X (anatomical LEFT when facing viewer +Z)
  armNegX: number[]; // -X (anatomical RIGHT when facing viewer +Z)
  legPosX: number[];
  legNegX: number[];
  roleToBone: Record<AnatomicalRole, number>;
  pelvisY: number;
  shoulderY: number;
  neckY: number;
  shoulderX: number;
  handMinY: number;
  segments: BoneSegment[];
}

type HandGripMode = 'none' | 'weapon' | 'shield';

interface FingerBoneGripSpec {
  side: 'posX' | 'negX';
  restLocalQ: THREE.Quaternion;
  weaponGripLocalQ: THREE.Quaternion;
  shieldGripLocalQ: THREE.Quaternion;
}

interface HandGripConfig {
  handBone: THREE.Bone | null;
  hasFingerRig: boolean;
  weaponGripLocal: THREE.Vector3;
  shieldGripLocal: THREE.Vector3;
}

interface RetargetDriverState {
  normGroup: THREE.Group;
  shaiyaMirrorGroup: THREE.Group;
  rig: ShaiyaAnatomicalRig;
  skinnedMeshes: THREE.SkinnedMesh[];
  orderedBones: {
    bone: THREE.Bone;
    parent: THREE.Object3D | null;
    shaiyaBoneIdx: number;
    isPelvis: boolean;
    restLocalPos: THREE.Vector3;
    alignedRestWorldQ: THREE.Quaternion;
    restWorldPos: THREE.Vector3;
  }[];
  mappedByBone: Map<THREE.Bone, RetargetDriverState['orderedBones'][number]>;
  fingerGripByBone: Map<THREE.Bone, FingerBoneGripSpec>;
  orderedObjects: THREE.Object3D[];
  pelvisHeightScale: number;
  handPosXBone: THREE.Bone | null;
  handNegXBone: THREE.Bone | null;
  handGripPosX: HandGripConfig;
  handGripNegX: HandGripConfig;
}

export interface GlbMaterialGradingUniforms {
  uGlbBrightness: { value: number };
  uGlbContrast: { value: number };
  uGlbSaturation: { value: number };
  uGlbColor: { value: THREE.Vector3 };
}

function createGlbGradingUniforms(): GlbMaterialGradingUniforms {
  return {
    uGlbBrightness: { value: 1.5 },
    uGlbContrast: { value: 1 },
    uGlbSaturation: { value: 1 },
    uGlbColor: { value: new THREE.Vector3(1, 1, 1) },
  };
}

function setVec3FromSrgbHex(hex: string | undefined, out: THREE.Vector3): void {
  if (!hex || !/^#[0-9a-fA-F]{6}$/.test(hex)) {
    out.set(1, 1, 1);
    return;
  }
  const n = parseInt(hex.slice(1), 16);
  out.set(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
}

export class GlbCostumeInstance {
  public readonly group = new THREE.Group();
  private readonly mode: 'retarget' | 'shaiyaSkin';
  private readonly bones: THREE.Bone[] = [];
  private readonly skeletons: THREE.Skeleton[] = [];
  private readonly retarget: RetargetDriverState | null = null;
  private readonly gradingUniforms: GlbMaterialGradingUniforms;
  private readonly headBoneIdx: number;
  private readonly faceLight = new THREE.PointLight(0xffffff, 1.65, 2.5, 1.1);
  private lastChrEntity: ChrEntityInstance | null = null;
  private readonly disposables: {
    geometries: THREE.BufferGeometry[];
    materials: THREE.Material[];
    textures: THREE.Texture[];
  } = {
    geometries: [],
    materials: [],
    textures: [],
  };

  private readonly tmpMat4 = new THREE.Matrix4();
  private readonly tmpMat4B = new THREE.Matrix4();
  private readonly tmpQuatA = new THREE.Quaternion();
  private readonly tmpQuatB = new THREE.Quaternion();
  private readonly tmpQuatC = new THREE.Quaternion();
  private readonly tmpVec3A = new THREE.Vector3();
  private readonly tmpVec3B = new THREE.Vector3();
  private readonly normWorldMats = new Map<THREE.Object3D, THREE.Matrix4>();
  private readonly normWorldQuats = new Map<THREE.Object3D, THREE.Quaternion>();

  constructor(
    mode: 'retarget' | 'shaiyaSkin',
    bones: THREE.Bone[],
    skeletons: THREE.Skeleton[],
    rootChildren: THREE.Object3D[],
    geometries: THREE.BufferGeometry[],
    materials: THREE.Material[],
    textures: THREE.Texture[],
    retarget: RetargetDriverState | null = null,
    gradingUniforms: GlbMaterialGradingUniforms = createGlbGradingUniforms(),
    headBoneIdx = -1
  ) {
    this.mode = mode;
    this.bones = bones;
    this.skeletons = skeletons;
    this.retarget = retarget;
    this.gradingUniforms = gradingUniforms;
    this.headBoneIdx = headBoneIdx;
    this.disposables.geometries = geometries;
    this.disposables.materials = materials;
    this.disposables.textures = textures;
    this.group.name = 'CustomGlbCostumeRoot';
    this.faceLight.name = 'CustomGlbFaceLight';
    this.faceLight.intensity = 1.65;
    this.group.add(this.faceLight);
    for (const c of rootChildren) this.group.add(c);
  }

  private readonly tmpEuler = new THREE.Euler();
  private readonly tmpScale = new THREE.Vector3();
  private readonly tmpOffset = new THREE.Vector3();
  private readonly tmpUserAdj = new THREE.Matrix4();
  private readonly tmpHandPosChr = new THREE.Vector3();
  private readonly tmpGripChr = new THREE.Vector3();
  private readonly tmpHiltChr = new THREE.Vector3();

  private resolveGlbHandSide(shaiyaBoneIdx: number): 'posX' | 'negX' {
    const rt = this.retarget;
    if (!rt) return 'negX';
    if (shaiyaBoneIdx === rt.rig.roleToBone.handPosX) return 'posX';
    if (shaiyaBoneIdx === rt.rig.roleToBone.handNegX) return 'negX';
    const bindP = rt.rig.bindPos[shaiyaBoneIdx];
    return bindP && bindP.x >= 0 ? 'posX' : 'negX';
  }

  public updateFromChr(chrEntity: ChrEntityInstance, meta?: CustomGlbCostumeMeta | null): void {
    const world = chrEntity.getWorldMatrices();
    if (this.mode === 'shaiyaSkin') {
      const bc = Math.min(this.bones.length, (world.length / 16) | 0);
      for (let i = 0; i < bc; i++) {
        this.bones[i].matrix.fromArray(world, i * 16);
        this.bones[i].matrixWorldNeedsUpdate = true;
      }
      this.syncAttachedEquipment(chrEntity, meta);
      this.syncVisualLighting(chrEntity, meta);
      return;
    }

    const rt = this.retarget;
    if (!rt) return;

    // Determine which GLB hand(s) hold a weapon, shield, or dual off-hand weapon this frame
    let posXGripMode: HandGripMode = 'none';
    let negXGripMode: HandGripMode = 'none';
    const ctx = chrEntity.getWeaponAttachmentContext();
    const swap = Boolean(meta?.swapWeaponHand);
    const swapShield = meta?.swapShieldHand !== undefined ? meta.swapShieldHand : swap;

    if (ctx.weaponMesh) {
      const targetLeftBone = swap ? !ctx.weaponLeftBone : ctx.weaponLeftBone;
      const targetBoneIdx = targetLeftBone ? chrEntity.model.leftHand : chrEntity.model.rightHand;
      const side = this.resolveGlbHandSide(targetBoneIdx);
      if (side === 'posX') posXGripMode = 'weapon';
      else negXGripMode = 'weapon';
    }
    if (ctx.shieldMesh) {
      const targetLeftBone = swapShield ? !ctx.shieldLeftBone : ctx.shieldLeftBone;
      const targetBoneIdx = targetLeftBone ? chrEntity.model.leftHand : chrEntity.model.rightHand;
      const side = this.resolveGlbHandSide(targetBoneIdx);
      const offhandMode: HandGripMode = ctx.shieldClass === '19' ? 'shield' : 'weapon';
      if (side === 'posX') posXGripMode = offhandMode;
      else negXGripMode = offhandMode;
    }

    rt.normGroup.updateMatrix();
    const normRootMat = this.getScratchMat(rt.normGroup).copy(rt.normGroup.matrix);
    this.getScratchQuat(rt.normGroup).setFromRotationMatrix(
      this.tmpMat4.extractRotation(normRootMat)
    );

    const bc = (world.length / 16) | 0;

    for (const obj of rt.orderedObjects) {
      const isBone = obj instanceof THREE.Bone;
      const entry = isBone ? rt.mappedByBone.get(obj) : undefined;
      const pMat = obj.parent
        ? this.normWorldMats.get(obj.parent) ?? normRootMat
        : normRootMat;
      const pQuat = obj.parent
        ? this.normWorldQuats.get(obj.parent) ?? this.normWorldQuats.get(rt.normGroup)!
        : this.normWorldQuats.get(rt.normGroup)!;

      if (entry && entry.shaiyaBoneIdx >= 0 && entry.shaiyaBoneIdx < bc) {
        const sb = entry.shaiyaBoneIdx;
        this.tmpMat4.fromArray(world, sb * 16);

        this.tmpVec3A.setFromMatrixPosition(this.tmpMat4);
        this.tmpMat4B.extractRotation(this.tmpMat4);
        this.tmpQuatA.setFromRotationMatrix(this.tmpMat4B);

        this.tmpQuatB.copy(rt.rig.bindQuats[sb]).invert();
        this.tmpQuatA.multiply(this.tmpQuatB);

        this.tmpQuatC.set(-this.tmpQuatA.x, -this.tmpQuatA.y, this.tmpQuatA.z, this.tmpQuatA.w);
        this.tmpQuatC.multiply(entry.alignedRestWorldQ);

        this.tmpQuatB.copy(pQuat).invert();
        entry.bone.quaternion.copy(this.tmpQuatB.multiply(this.tmpQuatC));

        if (entry.isPelvis) {
          const bindP = rt.rig.bindPos[sb];
          const dx = (this.tmpVec3A.x - bindP.x) * rt.pelvisHeightScale;
          const baseDeltaY = this.tmpVec3A.y - bindP.y;
          const dy =
            this.tmpVec3A.y < rt.rig.pelvisY * 0.45
              ? baseDeltaY
              : baseDeltaY * rt.pelvisHeightScale;
          const dz = -(this.tmpVec3A.z - bindP.z) * rt.pelvisHeightScale;
          this.tmpVec3B.set(
            entry.restWorldPos.x + dx,
            entry.restWorldPos.y + dy,
            entry.restWorldPos.z + dz
          );
          this.tmpMat4B.copy(pMat).invert();
          entry.bone.position.copy(this.tmpVec3B.applyMatrix4(this.tmpMat4B));
        }
      } else if (isBone) {
        const fg = rt.fingerGripByBone.get(obj);
        if (fg) {
          const gMode = fg.side === 'posX' ? posXGripMode : negXGripMode;
          obj.quaternion.copy(
            gMode === 'weapon'
              ? fg.weaponGripLocalQ
              : gMode === 'shield'
                ? fg.shieldGripLocalQ
                : fg.restLocalQ
          );
        }
      }

      obj.updateMatrix();
      const curMat = this.getScratchMat(obj).multiplyMatrices(pMat, obj.matrix);
      this.getScratchQuat(obj).setFromRotationMatrix(this.tmpMat4.extractRotation(curMat));
    }

    rt.shaiyaMirrorGroup.updateMatrixWorld(true);
    for (const sm of rt.skinnedMeshes) {
      sm.skeleton?.update();
    }

    this.syncAttachedEquipment(chrEntity, meta);
    this.syncVisualLighting(chrEntity, meta);
  }

  private resolveGlbHandPosChr(shaiyaBoneIdx: number): THREE.Vector3 | null {
    const rt = this.retarget;
    if (!rt) return null;
    const side = this.resolveGlbHandSide(shaiyaBoneIdx);
    const handBone = side === 'posX' ? rt.handPosXBone : rt.handNegXBone;
    if (!handBone) return null;
    const mat = this.normWorldMats.get(handBone);
    if (!mat) return null;
    const e = mat.elements;
    this.tmpHandPosChr.set(e[12], e[13], -e[14]);
    return this.tmpHandPosChr;
  }

  private resolveGlbGripPosChr(shaiyaBoneIdx: number, isShield: boolean): THREE.Vector3 | null {
    const rt = this.retarget;
    if (!rt) return null;
    const side = this.resolveGlbHandSide(shaiyaBoneIdx);
    const cfg = side === 'posX' ? rt.handGripPosX : rt.handGripNegX;
    if (!cfg.handBone || !cfg.hasFingerRig) return null;
    const mat = this.normWorldMats.get(cfg.handBone);
    if (!mat) return null;
    this.tmpGripChr
      .copy(isShield ? cfg.shieldGripLocal : cfg.weaponGripLocal)
      .applyMatrix4(mat);
    this.tmpGripChr.z = -this.tmpGripChr.z;
    return this.tmpGripChr;
  }

  private snapMatrixHiltToGrip(
    mat: THREE.Matrix4,
    itemClass: string,
    gripChr: THREE.Vector3
  ): void {
    const isBow = itemClass === '13' || itemClass === '14';
    const isShield = itemClass === '19';
    if (isBow || isShield) {
      this.tmpHiltChr.set(0, 0, 0).applyMatrix4(mat);
    } else {
      this.tmpHiltChr.set(0.017, 0, 0.017).applyMatrix4(mat);
    }
    const e = mat.elements;
    e[12] += gripChr.x - this.tmpHiltChr.x;
    e[13] += gripChr.y - this.tmpHiltChr.y;
    e[14] += gripChr.z - this.tmpHiltChr.z;
  }

  private syncAttachedEquipment(
    chrEntity: ChrEntityInstance,
    meta?: CustomGlbCostumeMeta | null
  ): void {
    const ctx = chrEntity.getWeaponAttachmentContext();
    const swap = Boolean(meta?.swapWeaponHand);
    const wScale = Math.max(0.25, Math.min(3.0, meta?.weaponScale ?? 1));
    const offX = meta?.weaponOffsetX ?? 0;
    const offY = meta?.weaponOffsetY ?? 0;
    const offZ = meta?.weaponOffsetZ ?? 0;
    const rotX = ((meta?.weaponRotX ?? 0) * Math.PI) / 180;
    const rotY = ((meta?.weaponRotY ?? 0) * Math.PI) / 180;
    const rotZ = ((meta?.weaponRotZ ?? 0) * Math.PI) / 180;

    if (ctx.weaponMesh) {
      const targetLeftBone = swap ? !ctx.weaponLeftBone : ctx.weaponLeftBone;
      const targetBoneIdx = targetLeftBone ? chrEntity.model.leftHand : chrEntity.model.rightHand;
      const handPosChr = this.resolveGlbHandPosChr(targetBoneIdx);
      if (chrEntity.computeEquippedBaseMatrix(targetLeftBone, ctx.weaponClass, handPosChr, this.tmpMat4)) {
        const gripChr = this.resolveGlbGripPosChr(targetBoneIdx, false);
        if (gripChr) {
          this.snapMatrixHiltToGrip(this.tmpMat4, ctx.weaponClass, gripChr);
        }
        this.tmpOffset.set(offX, offY, offZ);
        this.tmpEuler.set(rotX, rotY, rotZ, 'XYZ');
        this.tmpQuatA.setFromEuler(this.tmpEuler);
        this.tmpScale.setScalar(wScale);
        this.tmpUserAdj.compose(this.tmpOffset, this.tmpQuatA, this.tmpScale);
        ctx.weaponMesh.matrix.multiplyMatrices(this.tmpMat4, this.tmpUserAdj);
        ctx.weaponMesh.matrixWorldNeedsUpdate = true;
      }
    }

    if (ctx.shieldMesh) {
      const swapShield = meta?.swapShieldHand !== undefined ? meta.swapShieldHand : swap;
      const targetLeftBone = swapShield ? !ctx.shieldLeftBone : ctx.shieldLeftBone;
      const targetBoneIdx = targetLeftBone ? chrEntity.model.leftHand : chrEntity.model.rightHand;
      const handPosChr = this.resolveGlbHandPosChr(targetBoneIdx);
      if (chrEntity.computeEquippedBaseMatrix(targetLeftBone, ctx.shieldClass, handPosChr, this.tmpMat4)) {
        const isRealShield = ctx.shieldClass === '19';
        const gripChr = this.resolveGlbGripPosChr(targetBoneIdx, isRealShield);
        if (gripChr) {
          this.snapMatrixHiltToGrip(this.tmpMat4, ctx.shieldClass, gripChr);
        }
        const sScale = Math.max(0.25, Math.min(3.0, meta?.shieldScale ?? 1));
        const sOffX = meta?.shieldOffsetX ?? 0;
        const sOffY = meta?.shieldOffsetY ?? 0;
        const sOffZ = meta?.shieldOffsetZ ?? 0;
        const sRotX = ((meta?.shieldRotX ?? 0) * Math.PI) / 180;
        const sRotY = ((meta?.shieldRotY ?? 0) * Math.PI) / 180;
        const sRotZ = ((meta?.shieldRotZ ?? 0) * Math.PI) / 180;
        this.tmpOffset.set(sOffX, sOffY, sOffZ);
        this.tmpEuler.set(sRotX, sRotY, sRotZ, 'XYZ');
        this.tmpQuatA.setFromEuler(this.tmpEuler);
        this.tmpScale.setScalar(sScale);
        this.tmpUserAdj.compose(this.tmpOffset, this.tmpQuatA, this.tmpScale);
        ctx.shieldMesh.matrix.multiplyMatrices(this.tmpMat4, this.tmpUserAdj);
        ctx.shieldMesh.matrixWorldNeedsUpdate = true;
      }
    }
  }

  private syncVisualLighting(
    chrEntity: ChrEntityInstance,
    meta?: CustomGlbCostumeMeta | null
  ): void {
    const brightness = THREE.MathUtils.clamp(meta?.glbBrightness ?? 1.5, 0.2, 3.0);
    const contrast = THREE.MathUtils.clamp(meta?.glbContrast ?? 1, 0.2, 2.5);
    const saturation = THREE.MathUtils.clamp(meta?.glbSaturation ?? 1, 0, 2.5);
    const faceIntensity = THREE.MathUtils.clamp(meta?.faceLightIntensity ?? 1, 0, 3.0);
    const faceY = THREE.MathUtils.clamp(meta?.faceLightY ?? 0, -0.8, 0.8);
    const faceZ = THREE.MathUtils.clamp(meta?.faceLightZ ?? -0.8, -1.2, 1.2);
    const colorHex = meta?.glbColorHex;

    this.gradingUniforms.uGlbBrightness.value = brightness;
    this.gradingUniforms.uGlbContrast.value = contrast;
    this.gradingUniforms.uGlbSaturation.value = saturation;
    setVec3FromSrgbHex(colorHex, this.tmpVec3A);
    this.gradingUniforms.uGlbColor.value.copy(this.tmpVec3A);

    if (this.headBoneIdx >= 0 && chrEntity.getBoneWorldMatrix(this.headBoneIdx, this.tmpMat4)) {
      this.tmpVec3B.setFromMatrixPosition(this.tmpMat4);
      this.faceLight.position.set(
        this.tmpVec3B.x,
        this.tmpVec3B.y + 0.14 + faceY,
        this.tmpVec3B.z - 0.55 + faceZ
      );
    } else {
      const hy = Math.max(0.9, (chrEntity.model.height || 1.7) * 0.88);
      this.faceLight.position.set(0, hy + faceY, -0.55 + faceZ);
    }
    this.faceLight.intensity = faceIntensity * 1.65;
    if (colorHex && /^#[0-9a-fA-F]{6}$/.test(colorHex)) {
      this.faceLight.color.set(colorHex);
    } else {
      this.faceLight.color.setHex(0xffffff);
    }

    this.lastChrEntity = chrEntity;
    if (!meta?.hideHead) {
      chrEntity.setHeadVisualAdjust(
        brightness + faceIntensity * 0.32,
        contrast,
        saturation,
        this.tmpVec3A.x,
        this.tmpVec3A.y,
        this.tmpVec3A.z
      );
    } else {
      chrEntity.setHeadVisualAdjust(1, 1, 1, 1, 1, 1);
    }
  }

  private getScratchMat(obj: THREE.Object3D): THREE.Matrix4 {
    let m = this.normWorldMats.get(obj);
    if (!m) {
      m = new THREE.Matrix4();
      this.normWorldMats.set(obj, m);
    }
    return m;
  }

  private getScratchQuat(obj: THREE.Object3D): THREE.Quaternion {
    let q = this.normWorldQuats.get(obj);
    if (!q) {
      q = new THREE.Quaternion();
      this.normWorldQuats.set(obj, q);
    }
    return q;
  }

  public dispose(): void {
    this.lastChrEntity?.setHeadVisualAdjust(1, 1, 1, 1, 1, 1);
    this.lastChrEntity = null;
    this.faceLight.dispose();
    this.group.parent?.remove(this.group);
    for (const sk of this.skeletons) {
      sk.dispose();
    }
    for (const g of this.disposables.geometries) g.dispose();
    for (const m of this.disposables.materials) m.dispose();
    for (const t of this.disposables.textures) t.dispose();
  }
}

let sharedDracoLoader: DRACOLoader | null = null;

function createGltfLoader(): GLTFLoader {
  const loader = new GLTFLoader();
  if (typeof window !== 'undefined') {
    if (!sharedDracoLoader) {
      sharedDracoLoader = new DRACOLoader();
      sharedDracoLoader.setDecoderPath('/draco/');
    }
    loader.setDRACOLoader(sharedDracoLoader);
  }
  return loader;
}

export function parseGlbBuffer(buffer: ArrayBuffer): Promise<GLTF> {
  const loader = createGltfLoader();
  return new Promise((resolve, reject) => {
    loader.parse(
      buffer.slice(0),
      '',
      (gltf) => resolve(gltf),
      (err) => reject(err instanceof Error ? err : new Error(String(err)))
    );
  });
}

function getAncestors(parent: Int32Array, start: number): number[] {
  const chain: number[] = [];
  let cur = start;
  const seen = new Set<number>();
  while (cur >= 0 && cur < parent.length && !seen.has(cur)) {
    seen.add(cur);
    chain.push(cur);
    cur = parent[cur];
  }
  return chain;
}

function pickAt(arr: number[], idx: number, fallback: number): number {
  if (arr.length === 0) return fallback;
  return arr[Math.min(Math.max(0, idx), arr.length - 1)];
}

function extractShaiyaAnatomicalRig(
  model: ChrModelData,
  invBindData: Float32Array
): ShaiyaAnatomicalRig {
  const bc = Math.min(model.boneCount, (invBindData.length / 16) | 0);
  const invBindMatrices: THREE.Matrix4[] = [];
  const bindPos: THREE.Vector3[] = [];
  const bindQuats: THREE.Quaternion[] = [];
  const rotM = new THREE.Matrix4();

  for (let i = 0; i < bc; i++) {
    const invM = new THREE.Matrix4().fromArray(invBindData, i * 16);
    invBindMatrices.push(invM);
    const det = invM.determinant();
    const bindM = Math.abs(det) > 1e-8 ? invM.clone().invert() : new THREE.Matrix4();
    bindPos.push(new THREE.Vector3().setFromMatrixPosition(bindM));
    rotM.extractRotation(bindM);
    bindQuats.push(new THREE.Quaternion().setFromRotationMatrix(rotM));
  }

  const children: number[][] = Array.from({ length: bc }, () => []);
  for (let i = 0; i < bc; i++) {
    const p = model.parent[i];
    if (p >= 0 && p < bc) children[p].push(i);
  }

  const posHand =
    model.rightHand >= 0 && model.rightHand < bc && bindPos[model.rightHand].x >= 0
      ? model.rightHand
      : model.leftHand >= 0 && model.leftHand < bc && bindPos[model.leftHand].x >= 0
        ? model.leftHand
        : -1;
  const negHand =
    model.leftHand >= 0 && model.leftHand < bc && bindPos[model.leftHand].x < 0
      ? model.leftHand
      : model.rightHand >= 0 && model.rightHand < bc && bindPos[model.rightHand].x < 0
        ? model.rightHand
        : -1;

  const posArmAnc = posHand >= 0 ? getAncestors(model.parent, posHand) : [];
  const negArmAnc = negHand >= 0 ? getAncestors(model.parent, negHand) : [];
  const negSet = new Set(negArmAnc);
  const chest =
    posArmAnc.find((b) => negSet.has(b)) ??
    (bc > 5 ? 5 : Math.max(0, bc - 1));

  const spineAnc = getAncestors(model.parent, chest).reverse();
  const spineSet = new Set(spineAnc);
  const pelvis = spineAnc.length > 1 ? spineAnc[1] : spineAnc[0] ?? 0;
  const spine = spineAnc.filter((b) => b >= pelvis);

  const armPosX = posArmAnc.filter((b) => b !== chest && !spineSet.has(b)).reverse();
  const armNegX = negArmAnc.filter((b) => b !== chest && !spineSet.has(b)).reverse();

  const armExcluded = new Set<number>([...armPosX, ...armNegX]);
  let head = chest;
  for (const c of children[chest] ?? []) {
    if (armExcluded.has(c)) continue;
    if (bindPos[c].y > bindPos[chest].y && Math.abs(bindPos[c].x) < 0.05) {
      head = c;
      break;
    }
  }
  if (head === chest) {
    let bestHeadY = bindPos[chest]?.y ?? 1.4;
    for (const c of children[chest] ?? []) {
      if (armExcluded.has(c)) continue;
      if (bindPos[c].y > bestHeadY) {
        bestHeadY = bindPos[c].y;
        head = c;
      }
    }
  }

  const chestSubtree = new Set<number>([chest]);
  const collectSub = (b: number) => {
    for (const ch of children[b] ?? []) {
      chestSubtree.add(ch);
      collectSub(ch);
    }
  };
  collectSub(chest);

  let posFoot = -1;
  let negFoot = -1;
  let bestPosFootY = Infinity;
  let bestNegFootY = Infinity;
  for (let b = 0; b < bc; b++) {
    if (children[b].length > 0 || chestSubtree.has(b)) continue;
    const p = bindPos[b];
    if (p.y > 0.2) continue;
    if (p.x > 0.015 && p.y < bestPosFootY) {
      bestPosFootY = p.y;
      posFoot = b;
    } else if (p.x < -0.015 && p.y < bestNegFootY) {
      bestNegFootY = p.y;
      negFoot = b;
    }
  }

  const legPosX =
    posFoot >= 0
      ? getAncestors(model.parent, posFoot).filter((b) => !spineSet.has(b)).reverse()
      : [];
  const legNegX =
    negFoot >= 0
      ? getAncestors(model.parent, negFoot).filter((b) => !spineSet.has(b)).reverse()
      : [];

  const roleToBone: Record<AnatomicalRole, number> = {
    pelvis,
    spine: pickAt(spine, Math.min(2, Math.max(0, spine.length - 2)), pelvis),
    chest,
    head,
    claviclePosX: pickAt(armPosX, 0, chest),
    upperArmPosX: pickAt(armPosX, armPosX.length >= 4 ? 1 : 0, chest),
    forearmPosX: pickAt(armPosX, armPosX.length >= 4 ? 2 : 1, chest),
    handPosX: pickAt(armPosX, armPosX.length - 1, chest),
    clavicleNegX: pickAt(armNegX, 0, chest),
    upperArmNegX: pickAt(armNegX, armNegX.length >= 4 ? 1 : 0, chest),
    forearmNegX: pickAt(armNegX, armNegX.length >= 4 ? 2 : 1, chest),
    handNegX: pickAt(armNegX, armNegX.length - 1, chest),
    thighPosX: pickAt(legPosX, 0, pelvis),
    shinPosX: pickAt(legPosX, 1, pelvis),
    footPosX: pickAt(legPosX, Math.min(2, legPosX.length - 1), pelvis),
    thighNegX: pickAt(legNegX, 0, pelvis),
    shinNegX: pickAt(legNegX, 1, pelvis),
    footNegX: pickAt(legNegX, Math.min(2, legNegX.length - 1), pelvis),
  };

  const segments: BoneSegment[] = [];
  const addChainSegments = (chain: number[], region: RegionTag) => {
    for (let i = 0; i < chain.length; i++) {
      const b = chain[i];
      const next = i + 1 < chain.length ? chain[i + 1] : b;
      const p0 = bindPos[b].clone();
      const p1 = next !== b ? bindPos[next].clone() : p0.clone();
      segments.push({ boneIdx: b, p0, p1, region });
    }
  };

  addChainSegments(spine, 'torso');
  if (head !== chest) {
    segments.push({
      boneIdx: head,
      p0: bindPos[chest].clone(),
      p1: bindPos[head].clone().add(new THREE.Vector3(0, 0.2, 0)),
      region: 'head',
    });
  }
  addChainSegments(armPosX, 'armPosX');
  addChainSegments(armNegX, 'armNegX');
  addChainSegments(legPosX, 'legPosX');
  addChainSegments(legNegX, 'legNegX');

  const pelvisY = bindPos[pelvis]?.y ?? 0.96;
  const shoulderY = bindPos[chest]?.y ?? 1.48;
  const neckY = shoulderY + 0.06;
  const shoulderX = Math.max(
    0.12,
    Math.abs(bindPos[roleToBone.upperArmPosX]?.x ?? 0.18) * 0.72
  );
  const handMinY = Math.min(
    posHand >= 0 ? bindPos[posHand].y : 0.85,
    negHand >= 0 ? bindPos[negHand].y : 0.85
  );

  return {
    boneCount: bc,
    invBindMatrices,
    bindPos,
    bindQuats,
    pelvis,
    spine,
    chest,
    head,
    armPosX,
    armNegX,
    legPosX,
    legNegX,
    roleToBone,
    pelvisY,
    shoulderY,
    neckY,
    shoulderX,
    handMinY,
    segments,
  };
}

function pointToSegmentDistSq(p: THREE.Vector3, a: THREE.Vector3, b: THREE.Vector3): number {
  const abX = b.x - a.x;
  const abY = b.y - a.y;
  const abZ = b.z - a.z;
  const lenSq = abX * abX + abY * abY + abZ * abZ;
  if (lenSq < 1e-8) {
    const dx = p.x - a.x;
    const dy = p.y - a.y;
    const dz = p.z - a.z;
    return dx * dx + dy * dy + dz * dz;
  }
  const t = Math.max(
    0,
    Math.min(1, ((p.x - a.x) * abX + (p.y - a.y) * abY + (p.z - a.z) * abZ) / lenSq)
  );
  const cx = a.x + abX * t - p.x;
  const cy = a.y + abY * t - p.y;
  const cz = a.z + abZ * t - p.z;
  return cx * cx + cy * cy + cz * cz;
}

function parseGlbBoneRoleHint(name: string): {
  kind: BaseRoleKind;
  side: 'left' | 'right' | 'center';
} | null {
  const raw = name.trim();
  const n = raw.toLowerCase();

  const hasLeft =
    /(^|[^a-z])(left|l)([^a-z]|$)/i.test(raw) ||
    n.includes('left') ||
    /(^|[a-z0-9_])_l($|_|\.)/i.test(raw) ||
    /[a-z]L($|[0-9_])/.test(raw) ||
    /(^|[^a-zA-Z])L(?=[A-Z])/.test(raw) ||
    n.endsWith('.l') ||
    n.startsWith('l_');
  const hasRight =
    !hasLeft &&
    (/(^|[^a-z])(right|r)([^a-z]|$)/i.test(raw) ||
      n.includes('right') ||
      /(^|[a-z0-9_])_r($|_|\.)/i.test(raw) ||
      /[a-z]R($|[0-9_])/.test(raw) ||
      /(^|[^a-zA-Z])R(?=[A-Z])/.test(raw) ||
      n.endsWith('.r') ||
      n.startsWith('r_'));

  const side: 'left' | 'right' | 'center' = hasLeft ? 'left' : hasRight ? 'right' : 'center';

  if (
    n.includes('thumb') ||
    n.includes('index') ||
    n.includes('middle') ||
    n.includes('ring') ||
    n.includes('pinky') ||
    n.includes('finger') ||
    n.includes('headtop') ||
    n.includes('head_top') ||
    n.includes('headend') ||
    n.includes('head_end') ||
    n.includes('twist') ||
    n.includes('roll') ||
    n.includes('helper') ||
    n.includes('corrective') ||
    n.includes('skirt') ||
    n.includes('cape') ||
    n.includes('cloth') ||
    n.includes('coat') ||
    n.includes('robe') ||
    n.includes('ribbon') ||
    n.includes('tail') ||
    n.includes('wing') ||
    n.includes('pole') ||
    n.includes('target') ||
    n.includes('ctrl') ||
    n.includes('control') ||
    /(^|[^a-z])ik([^a-z]|$)/i.test(raw)
  ) {
    return null;
  }

  if (n.includes('hip') || n.includes('pelvis') || (n.includes('root') && !n.includes('foot'))) {
    if (side !== 'center') {
      return n.includes('hip') ? { kind: 'thigh', side } : null;
    }
    return { kind: 'pelvis', side: 'center' };
  }
  if (n.includes('head') || n.includes('skull') || n.includes('cranium')) {
    if (n.includes('top') || n.endsWith('_end')) return null;
    return { kind: 'head', side: 'center' };
  }
  if (n.includes('neck')) {
    return { kind: 'head', side: 'center' };
  }
  if (
    n.includes('chest') ||
    n.includes('upperchest') ||
    n.includes('upper_chest') ||
    n.includes('spine2') ||
    n.includes('spine_02') ||
    n.includes('spine_2') ||
    n.includes('spine.002') ||
    n.includes('thorax') ||
    n.includes('ribcage')
  ) {
    return { kind: 'chest', side: 'center' };
  }
  if (n.includes('spine') || n.includes('torso') || n.includes('waist') || n.includes('abdomen')) {
    return { kind: 'spine', side: 'center' };
  }
  if (n.includes('clavicle') || n.includes('collar') || n.includes('shoulder')) {
    if (side === 'center') return null;
    return { kind: 'clavicle', side };
  }
  if (n.includes('forearm') || n.includes('lowerarm') || n.includes('lower_arm') || n.includes('elbow')) {
    if (side === 'center') return null;
    return { kind: 'forearm', side };
  }
  if (n.includes('hand') || n.includes('wrist') || n.includes('palm')) {
    if (side === 'center') return null;
    return { kind: 'hand', side };
  }
  if (n.includes('upperarm') || n.includes('upper_arm') || n.includes('arm') || n.includes('bicep')) {
    if (side === 'center') return null;
    return { kind: 'upperArm', side };
  }
  if (n.includes('upleg') || n.includes('up_leg') || n.includes('thigh') || n.includes('upperleg') || n.includes('upper_leg')) {
    if (side === 'center') return null;
    return { kind: 'thigh', side };
  }
  if (n.includes('toe') || n.includes('ball')) {
    return null;
  }
  if (n.includes('foot') || n.includes('ankle') || n.includes('heel')) {
    if (side === 'center') return null;
    return { kind: 'foot', side };
  }
  if (n.includes('leg') || n.includes('shin') || n.includes('calf') || n.includes('knee') || n.includes('lowerleg') || n.includes('lower_leg')) {
    if (side === 'center') return null;
    return { kind: 'shin', side };
  }
  return null;
}

function roleFromKindAndSign(kind: BaseRoleKind, posX: boolean): AnatomicalRole {
  switch (kind) {
    case 'pelvis': return 'pelvis';
    case 'spine': return 'spine';
    case 'chest': return 'chest';
    case 'head': return 'head';
    case 'clavicle': return posX ? 'claviclePosX' : 'clavicleNegX';
    case 'upperArm': return posX ? 'upperArmPosX' : 'upperArmNegX';
    case 'forearm': return posX ? 'forearmPosX' : 'forearmNegX';
    case 'hand': return posX ? 'handPosX' : 'handNegX';
    case 'thigh': return posX ? 'thighPosX' : 'thighNegX';
    case 'shin': return posX ? 'shinPosX' : 'shinNegX';
    case 'foot': return posX ? 'footPosX' : 'footNegX';
  }
}

function computeSpatialSkinWeights(
  p: THREE.Vector3,
  rig: ShaiyaAnatomicalRig,
  outIdx: [number, number, number, number],
  outW: [number, number, number, number]
): void {
  const allowed = new Set<RegionTag>();
  const absX = Math.abs(p.x);

  if (p.y >= rig.neckY - 0.05) {
    allowed.add('head');
    allowed.add('torso');
    if (absX > rig.shoulderX * 1.1) {
      allowed.add(p.x >= 0 ? 'armPosX' : 'armNegX');
    }
  } else if (p.y >= rig.pelvisY - 0.04) {
    if (absX > rig.shoulderX * 0.96) {
      allowed.add(p.x >= 0 ? 'armPosX' : 'armNegX');
      if (absX < rig.shoulderX * 1.45) allowed.add('torso');
    } else {
      allowed.add('torso');
    }
  } else {
    if (p.y >= rig.handMinY - 0.12 && absX >= 0.21) {
      allowed.add(p.x >= 0 ? 'armPosX' : 'armNegX');
    } else {
      if (absX < 0.07) {
        allowed.add('legPosX');
        allowed.add('legNegX');
        allowed.add('torso');
      } else {
        allowed.add(p.x >= 0 ? 'legPosX' : 'legNegX');
        if (p.y >= rig.pelvisY - 0.16) allowed.add('torso');
      }
    }
  }

  const bestDists: { boneIdx: number; score: number }[] = [];
  for (const seg of rig.segments) {
    if (!allowed.has(seg.region)) continue;
    const d2 = pointToSegmentDistSq(p, seg.p0, seg.p1);
    const w = 1 / Math.pow(Math.sqrt(d2) + 0.04, 2.4);
    const prev = bestDists.find((e) => e.boneIdx === seg.boneIdx);
    if (prev) {
      if (w > prev.score) prev.score = w;
    } else {
      bestDists.push({ boneIdx: seg.boneIdx, score: w });
    }
  }

  if (bestDists.length === 0) {
    outIdx[0] = rig.chest;
    outIdx[1] = 0;
    outIdx[2] = 0;
    outIdx[3] = 0;
    outW[0] = 1;
    outW[1] = 0;
    outW[2] = 0;
    outW[3] = 0;
    return;
  }

  bestDists.sort((a, b) => b.score - a.score);
  const count = Math.min(4, bestDists.length);
  let sum = 0;
  for (let k = 0; k < count; k++) sum += bestDists[k].score;
  if (sum <= 1e-8) sum = 1;

  for (let k = 0; k < 4; k++) {
    if (k < count) {
      outIdx[k] = bestDists[k].boneIdx;
      outW[k] = bestDists[k].score / sum;
    } else {
      outIdx[k] = 0;
      outW[k] = 0;
    }
  }
}

function adaptMaterialForShaiya(
  srcMat: THREE.Material,
  collectedTextures: Set<THREE.Texture>,
  gradingUniforms: GlbMaterialGradingUniforms
): THREE.Material {
  const mat = srcMat.clone();
  const std = mat as THREE.MeshStandardMaterial;

  if (std.map) {
    std.map.colorSpace = THREE.SRGBColorSpace;
    std.map.needsUpdate = true;
    collectedTextures.add(std.map);
  }
  if (std.emissiveMap) {
    std.emissiveMap.colorSpace = THREE.SRGBColorSpace;
    std.emissiveMap.needsUpdate = true;
    collectedTextures.add(std.emissiveMap);
  }
  if (std.normalMap) collectedTextures.add(std.normalMap);
  if (std.roughnessMap) collectedTextures.add(std.roughnessMap);
  if (std.metalnessMap) collectedTextures.add(std.metalnessMap);
  if (std.aoMap) collectedTextures.add(std.aoMap);

  if (typeof std.metalness === 'number' && std.metalness > 0.45) {
    std.metalness = 0.35;
  }
  if (typeof std.roughness === 'number' && std.roughness < 0.25) {
    std.roughness = 0.35;
  }
  mat.side = THREE.DoubleSide;

  if (!(mat as THREE.ShaderMaterial).isShaderMaterial) {
    mat.customProgramCacheKey = () => 'shaiya_glb_grade_v1';
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uGlbBrightness = gradingUniforms.uGlbBrightness;
      shader.uniforms.uGlbContrast = gradingUniforms.uGlbContrast;
      shader.uniforms.uGlbSaturation = gradingUniforms.uGlbSaturation;
      shader.uniforms.uGlbColor = gradingUniforms.uGlbColor;
      if (
        shader.fragmentShader.includes('#include <common>') &&
        shader.fragmentShader.includes('#include <colorspace_fragment>')
      ) {
        shader.fragmentShader = shader.fragmentShader
          .replace(
            '#include <common>',
            `#include <common>
uniform float uGlbBrightness;
uniform float uGlbContrast;
uniform float uGlbSaturation;
uniform vec3 uGlbColor;`
          )
          .replace(
            '#include <colorspace_fragment>',
            `#include <colorspace_fragment>
vec3 shaiyaAdj = gl_FragColor.rgb * uGlbBrightness;
shaiyaAdj += vec3(max(0.0, uGlbBrightness - 1.0) * 0.065);
shaiyaAdj = (shaiyaAdj - 0.5) * uGlbContrast + 0.5;
float shaiyaLum = dot(shaiyaAdj, vec3(0.2126, 0.7152, 0.0722));
shaiyaAdj = mix(vec3(shaiyaLum), shaiyaAdj, uGlbSaturation);
shaiyaAdj *= uGlbColor;
gl_FragColor.rgb = clamp(shaiyaAdj, 0.0, 1.0);`
          );
      }
    };
  }

  mat.needsUpdate = true;
  return mat;
}

interface ClassifiedGlbBones {
  allBones: THREE.Bone[];
  boneWorldPos: Map<THREE.Bone, THREE.Vector3>;
  boneHints: Map<THREE.Bone, { kind: BaseRoleKind; side: 'left' | 'right' | 'center' }>;
  autoFlip180: boolean;
  hasHeadBone: boolean;
  hasLegBones: boolean;
  hasChestBone: boolean;
}

function classifyGlbHumanoidBones(gltfScene: THREE.Object3D): ClassifiedGlbBones {
  const allBones: THREE.Bone[] = [];
  const boneWorldPos = new Map<THREE.Bone, THREE.Vector3>();
  const boneHints = new Map<THREE.Bone, { kind: BaseRoleKind; side: 'left' | 'right' | 'center' }>();

  gltfScene.updateMatrixWorld(true);
  gltfScene.traverse((obj) => {
    if (obj instanceof THREE.SkinnedMesh && obj.skeleton) {
      for (const b of obj.skeleton.bones) {
        if (b && !boneWorldPos.has(b)) {
          allBones.push(b);
          boneWorldPos.set(b, new THREE.Vector3().setFromMatrixPosition(b.matrixWorld));
          const hint = b.name ? parseGlbBoneRoleHint(b.name) : null;
          if (hint) boneHints.set(b, hint);
        }
      }
    }
  });

  if (allBones.length === 0) {
    return {
      allBones,
      boneWorldPos,
      boneHints,
      autoFlip180: false,
      hasHeadBone: false,
      hasLegBones: false,
      hasChestBone: false,
    };
  }

  for (const side of ['left', 'right'] as const) {
    let hasUpperArm = false;
    let clavicleBone: THREE.Bone | null = null;
    for (const [b, h] of boneHints) {
      if (h.side === side && h.kind === 'upperArm') hasUpperArm = true;
      if (h.side === side && h.kind === 'clavicle') clavicleBone = b;
    }
    if (!hasUpperArm && clavicleBone) {
      boneHints.set(clavicleBone, { kind: 'upperArm', side });
    }
  }

  let realHeadBone: THREE.Bone | null = null;
  for (const b of allBones) {
    const n = b.name.toLowerCase();
    if (n.includes('head') && !n.includes('top') && !n.includes('end')) {
      realHeadBone = b;
      break;
    }
  }
  if (realHeadBone) {
    for (const [b, h] of boneHints) {
      if (h.kind === 'head' && b !== realHeadBone && b.name.toLowerCase().includes('neck')) {
        boneHints.set(b, { kind: 'chest', side: 'center' });
      }
    }
  }

  let hasChestHint = false;
  let highestSpineBone: THREE.Bone | null = null;
  let highestSpineY = -Infinity;
  for (const [b, h] of boneHints) {
    if (h.kind === 'chest') hasChestHint = true;
    if (h.kind === 'spine') {
      const y = boneWorldPos.get(b)!.y;
      if (y > highestSpineY) {
        highestSpineY = y;
        highestSpineBone = b;
      }
    }
  }
  if (!hasChestHint && highestSpineBone) {
    boneHints.set(highestSpineBone, { kind: 'chest', side: 'center' });
  }

  if (boneHints.size < 8 && allBones.length >= 6) {
    let minY = Infinity;
    let maxY = -Infinity;
    let centerX = 0;
    for (const wp of boneWorldPos.values()) {
      if (wp.y < minY) minY = wp.y;
      if (wp.y > maxY) maxY = wp.y;
      centerX += wp.x;
    }
    centerX /= Math.max(1, boneWorldPos.size);
    const spanY = Math.max(1e-4, maxY - minY);

    const hasSymmetricPartner = (bone: THREE.Bone): boolean => {
      const wp = boneWorldPos.get(bone)!;
      const dx = wp.x - centerX;
      if (Math.abs(dx) < spanY * 0.02) return false;
      for (const other of allBones) {
        if (other === bone) continue;
        const op = boneWorldPos.get(other)!;
        const odx = op.x - centerX;
        if (
          dx * odx < 0 &&
          Math.abs(Math.abs(dx) - Math.abs(odx)) < spanY * 0.04 &&
          Math.abs(wp.y - op.y) < spanY * 0.04
        ) {
          return true;
        }
      }
      return false;
    };

    const boneSet = new Set(allBones);
    const getBoneAncestors = (b: THREE.Bone): THREE.Bone[] => {
      const list: THREE.Bone[] = [];
      let cur: THREE.Object3D | null = b;
      while (cur) {
        if (cur instanceof THREE.Bone && boneSet.has(cur)) list.push(cur);
        cur = cur.parent;
      }
      return list;
    };

    const centerBones = allBones
      .filter(
        (b) =>
          Math.abs(boneWorldPos.get(b)!.x - centerX) < spanY * 0.04 &&
          !hasSymmetricPartner(b)
      )
      .sort((a, b) => boneWorldPos.get(a)!.y - boneWorldPos.get(b)!.y);

    const hasKind = (kind: BaseRoleKind) =>
      Array.from(boneHints.values()).some((h) => h.kind === kind);

    for (const side of ['left', 'right'] as const) {
      const sign = side === 'left' ? 1 : -1;
      const sideBones = allBones.filter(
        (b) => (boneWorldPos.get(b)!.x - centerX) * sign > spanY * 0.035
      );
      const upperChains = sideBones
        .filter((b) => (boneWorldPos.get(b)!.y - minY) / spanY >= 0.62)
        .sort(
          (a, b) =>
            Math.abs(boneWorldPos.get(a)!.x - centerX) -
            Math.abs(boneWorldPos.get(b)!.x - centerX)
        );
      if (upperChains.length >= 2) {
        const armStart = upperChains.length >= 4 ? 1 : 0;
        if (upperChains.length >= 4 && !boneHints.has(upperChains[0])) {
          boneHints.set(upperChains[0], { kind: 'clavicle', side });
        }
        if (!boneHints.has(upperChains[armStart])) {
          boneHints.set(upperChains[armStart], { kind: 'upperArm', side });
        }
        if (upperChains[armStart + 1] && !boneHints.has(upperChains[armStart + 1])) {
          boneHints.set(upperChains[armStart + 1], { kind: 'forearm', side });
        }
        if (upperChains[armStart + 2] && !boneHints.has(upperChains[armStart + 2])) {
          boneHints.set(upperChains[armStart + 2], { kind: 'hand', side });
        }
      }
      const lowerChains = sideBones
        .filter((b) => (boneWorldPos.get(b)!.y - minY) / spanY < 0.58)
        .sort((a, b) => boneWorldPos.get(b)!.y - boneWorldPos.get(a)!.y);
      if (lowerChains.length >= 2) {
        if (!boneHints.has(lowerChains[0])) boneHints.set(lowerChains[0], { kind: 'thigh', side });
        if (!boneHints.has(lowerChains[1])) boneHints.set(lowerChains[1], { kind: 'shin', side });
        if (lowerChains[2] && !boneHints.has(lowerChains[2])) {
          boneHints.set(lowerChains[2], { kind: 'foot', side });
        }
      }
    }

    if (centerBones.length > 0) {
      let pelvisB = Array.from(boneHints.entries()).find(([, h]) => h.kind === 'pelvis')?.[0];
      if (!pelvisB) {
        const thighBones = Array.from(boneHints.entries())
          .filter(([, h]) => h.kind === 'thigh')
          .map(([b]) => b);
        if (thighBones.length >= 2) {
          const anc0 = getBoneAncestors(thighBones[0]);
          const anc1 = new Set(getBoneAncestors(thighBones[1]));
          pelvisB = anc0.find((b) => anc1.has(b) && centerBones.includes(b));
        }
        if (!pelvisB) {
          pelvisB =
            centerBones.find((b) => {
              const yNorm = (boneWorldPos.get(b)!.y - minY) / spanY;
              return yNorm >= 0.35 && yNorm <= 0.65;
            }) ?? centerBones[0];
        }
        boneHints.set(pelvisB, { kind: 'pelvis', side: 'center' });
      }

      let headB = Array.from(boneHints.entries()).find(([, h]) => h.kind === 'head')?.[0];
      if (!headB) {
        const topB = centerBones[centerBones.length - 1];
        if (topB !== pelvisB && (boneWorldPos.get(topB)!.y - minY) / spanY > 0.78) {
          headB = topB;
          boneHints.set(headB, { kind: 'head', side: 'center' });
        }
      }

      let chestB = Array.from(boneHints.entries()).find(([, h]) => h.kind === 'chest')?.[0];
      if (!chestB) {
        const armRoots = Array.from(boneHints.entries())
          .filter(([, h]) => h.kind === 'clavicle' || h.kind === 'upperArm')
          .map(([b]) => b);
        if (armRoots.length >= 2) {
          const anc0 = getBoneAncestors(armRoots[0]);
          const anc1 = new Set(getBoneAncestors(armRoots[1]));
          chestB = anc0.find((b) => anc1.has(b) && b !== pelvisB && b !== headB);
        }
        if (!chestB) {
          const candidates = centerBones.filter((b) => {
            const yNorm = (boneWorldPos.get(b)!.y - minY) / spanY;
            return b !== pelvisB && b !== headB && yNorm >= 0.62 && yNorm <= 0.90;
          });
          chestB = candidates[candidates.length - 1];
        }
        if (chestB) boneHints.set(chestB, { kind: 'chest', side: 'center' });
      }

      if (!hasKind('spine')) {
        const midB = centerBones.find(
          (b) =>
            b !== pelvisB &&
            b !== chestB &&
            b !== headB &&
            boneWorldPos.get(b)!.y > boneWorldPos.get(pelvisB!)!.y &&
            (!chestB || boneWorldPos.get(b)!.y < boneWorldPos.get(chestB)!.y)
        );
        if (midB) boneHints.set(midB, { kind: 'spine', side: 'center' });
      }
    }
  }

  let leftSumX = 0;
  let leftN = 0;
  let rightSumX = 0;
  let rightN = 0;
  let hasHeadBone = false;
  let hasLegBones = false;
  let hasChestBone = false;

  for (const [b, h] of boneHints) {
    const wp = boneWorldPos.get(b)!;
    if (h.kind === 'head') hasHeadBone = true;
    if (h.kind === 'thigh' || h.kind === 'shin') hasLegBones = true;
    if (h.kind === 'chest' || h.kind === 'spine') hasChestBone = true;
    if (h.side === 'left') {
      leftSumX += wp.x;
      leftN++;
    } else if (h.side === 'right') {
      rightSumX += wp.x;
      rightN++;
    }
  }

  const autoFlip180 =
    leftN > 0 && rightN > 0 && leftSumX / leftN < rightSumX / rightN - 0.02;

  return {
    allBones,
    boneWorldPos,
    boneHints,
    autoFlip180,
    hasHeadBone,
    hasLegBones,
    hasChestBone,
  };
}

function resolveRoleMappingInNormSpace(
  classified: ClassifiedGlbBones,
  rig: ShaiyaAnatomicalRig
): {
  boneToShaiya: Map<THREE.Bone, number>;
  roleBones: Partial<Record<AnatomicalRole, THREE.Bone>>;
  pelvisBones: Set<THREE.Bone>;
} {
  const boneToShaiya = new Map<THREE.Bone, number>();
  const roleBones: Partial<Record<AnatomicalRole, THREE.Bone>> = {};
  const pelvisBones = new Set<THREE.Bone>();
  const worldPosAfterNorm = new Map<THREE.Bone, THREE.Vector3>();

  let pelvisCenterX = 0;
  let pelvisCount = 0;
  for (const b of classified.allBones) {
    const wp = new THREE.Vector3().setFromMatrixPosition(b.matrixWorld);
    worldPosAfterNorm.set(b, wp);
    const h = classified.boneHints.get(b);
    if (h && (h.kind === 'pelvis' || h.kind === 'spine')) {
      pelvisCenterX += wp.x;
      pelvisCount++;
    }
  }
  if (pelvisCount > 0) pelvisCenterX /= pelvisCount;

  for (const b of classified.allBones) {
    const hint = classified.boneHints.get(b);
    if (!hint) continue;
    const wp = worldPosAfterNorm.get(b)!;
    const posX = hint.side === 'center' ? true : wp.x >= pelvisCenterX;
    const role = roleFromKindAndSign(hint.kind, posX);
    if (role === 'pelvis') pelvisBones.add(b);
    if (role !== 'spine' && roleBones[role]) {
      continue;
    }
    if (!roleBones[role]) {
      roleBones[role] = b;
    }
    boneToShaiya.set(b, rig.roleToBone[role]);
  }

  return { boneToShaiya, roleBones, pelvisBones };
}

function buildRetargetGlbInstance(
  gltf: GLTF,
  chrModel: ChrModelData,
  chrEntity: ChrEntityInstance,
  rig: ShaiyaAnatomicalRig,
  classified: ClassifiedGlbBones,
  meta: CustomGlbCostumeMeta
): GlbCostumeInstance {
  gltf.scene.updateMatrixWorld(true);
  const skinnedMeshes: THREE.SkinnedMesh[] = [];
  const allMeshes: THREE.Mesh[] = [];
  const collectedTextures = new Set<THREE.Texture>();
  const createdMats: THREE.Material[] = [];
  const gradingUniforms = createGlbGradingUniforms();

  gltf.scene.traverse((obj) => {
    if (obj instanceof THREE.SkinnedMesh && obj.skeleton) {
      obj.skeleton.update();
      skinnedMeshes.push(obj);
    }
    if (obj instanceof THREE.Mesh && obj.geometry && obj.geometry.getAttribute('position')) {
      allMeshes.push(obj);
    }
  });

  const box = new THREE.Box3();
  const tmpPos = new THREE.Vector3();
  const torsoSamples: THREE.Vector3[] = [];

  for (const m of allMeshes) {
    const posAttr = m.geometry.getAttribute('position');
    const isSkinned = m instanceof THREE.SkinnedMesh && Boolean(m.skeleton);
    const step = posAttr.count > 6000 ? 3 : 1;
    for (let i = 0; i < posAttr.count; i += step) {
      if (isSkinned) {
        (m as THREE.SkinnedMesh).getVertexPosition(i, tmpPos);
        tmpPos.applyMatrix4(m.matrixWorld);
      } else {
        tmpPos.fromBufferAttribute(posAttr, i).applyMatrix4(m.matrixWorld);
      }
      box.expandByPoint(tmpPos);
      torsoSamples.push(tmpPos.clone());
    }

    const srcMat = m.material;
    if (Array.isArray(srcMat)) {
      m.material = srcMat.map((mm) => {
        const adapted = adaptMaterialForShaiya(mm, collectedTextures, gradingUniforms);
        createdMats.push(adapted);
        return adapted;
      });
    } else if (srcMat) {
      const adapted = adaptMaterialForShaiya(srcMat, collectedTextures, gradingUniforms);
      createdMats.push(adapted);
      m.material = adapted;
    }
    m.frustumCulled = false;
  }

  const size = new THREE.Vector3();
  box.getSize(size);
  const minY = box.min.y;
  const midLoY = minY + size.y * 0.3;
  const midHiY = minY + size.y * 0.8;
  let midMinX = Infinity, midMaxX = -Infinity;
  let midMinZ = Infinity, midMaxZ = -Infinity;
  let midCount = 0;
  for (const p of torsoSamples) {
    if (p.y >= midLoY && p.y <= midHiY) {
      if (p.x < midMinX) midMinX = p.x;
      if (p.x > midMaxX) midMaxX = p.x;
      if (p.z < midMinZ) midMinZ = p.z;
      if (p.z > midMaxZ) midMaxZ = p.z;
      midCount++;
    }
  }
  const cx = midCount > 0 ? (midMinX + midMaxX) * 0.5 : (box.min.x + box.max.x) * 0.5;
  const cz = midCount > 0 ? (midMinZ + midMaxZ) * 0.5 : (box.min.z + box.max.z) * 0.5;

  const isHeadlessOutfit =
    !meta.hideHead &&
    classified.hasLegBones &&
    classified.hasChestBone &&
    !classified.hasHeadBone;
  const targetHeight = isHeadlessOutfit ? rig.neckY : chrModel.height;
  const baseScale = (targetHeight / Math.max(1e-4, size.y)) * (meta.scale || 1);

  const autoFlipRad = classified.autoFlip180 ? Math.PI : 0;
  const rotRad = ((meta.rotYDeg || 0) * Math.PI) / 180 + autoFlipRad;
  const offsetY = meta.offsetY || 0;

  const shaiyaMirrorGroup = new THREE.Group();
  shaiyaMirrorGroup.name = 'CustomGlbShaiyaMirror';

  const normGroup = new THREE.Group();
  normGroup.name = 'CustomGlbNormGroup';
  normGroup.scale.setScalar(baseScale);
  normGroup.rotation.y = rotRad;

  const centerVec = new THREE.Vector3(cx, minY, cz)
    .multiplyScalar(baseScale)
    .applyAxisAngle(new THREE.Vector3(0, 1, 0), rotRad);
  normGroup.position.set(-centerVec.x, offsetY - centerVec.y, -centerVec.z);

  normGroup.add(gltf.scene);
  normGroup.updateMatrixWorld(true);

  const { boneToShaiya, roleBones, pelvisBones } = resolveRoleMappingInNormSpace(classified, rig);

  const toNormDir = (shaiyaDir: THREE.Vector3): THREE.Vector3 => {
    return new THREE.Vector3(shaiyaDir.x, shaiyaDir.y, -shaiyaDir.z).normalize();
  };

  const alignLimbBone = (parentRole: AnatomicalRole, childRole: AnatomicalRole) => {
    const bParent = roleBones[parentRole];
    const bChild = roleBones[childRole];
    if (!bParent || !bChild) return;

    const sParentIdx = rig.roleToBone[parentRole];
    const sChildIdx = rig.roleToBone[childRole];
    if (sParentIdx === sChildIdx) return;

    const sVec = rig.bindPos[sChildIdx].clone().sub(rig.bindPos[sParentIdx]);
    if (sVec.lengthSq() < 1e-5) return;
    const targetDir = toNormDir(sVec);

    bParent.updateMatrixWorld(true);
    const pPos = new THREE.Vector3().setFromMatrixPosition(bParent.matrixWorld);
    const cPos = new THREE.Vector3().setFromMatrixPosition(bChild.matrixWorld);
    const curDir = cPos.sub(pPos);
    if (curDir.lengthSq() < 1e-6) return;
    curDir.normalize();

    const dot = THREE.MathUtils.clamp(curDir.dot(targetDir), -1, 1);
    if (dot > 0.999) return;

    const deltaWorld = new THREE.Quaternion();
    if (dot < -0.995) {
      const refAxis = Math.abs(curDir.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
      const ortho = new THREE.Vector3().crossVectors(curDir, refAxis).normalize();
      deltaWorld.setFromAxisAngle(ortho, Math.PI);
    } else {
      deltaWorld.setFromUnitVectors(curDir, targetDir);
    }
    const parentWorldQ = new THREE.Quaternion();
    bParent.getWorldQuaternion(parentWorldQ);
    const newWorldQ = deltaWorld.multiply(parentWorldQ);

    if (bParent.parent) {
      const ancWorldQ = new THREE.Quaternion();
      bParent.parent.getWorldQuaternion(ancWorldQ);
      bParent.quaternion.copy(ancWorldQ.invert().multiply(newWorldQ));
    } else {
      bParent.quaternion.copy(newWorldQ);
    }
    bParent.updateMatrixWorld(true);
  };

  alignLimbBone('upperArmPosX', 'forearmPosX');
  alignLimbBone('forearmPosX', 'handPosX');
  alignLimbBone('upperArmNegX', 'forearmNegX');
  alignLimbBone('forearmNegX', 'handNegX');
  alignLimbBone('thighPosX', 'shinPosX');
  alignLimbBone('shinPosX', 'footPosX');
  alignLimbBone('thighNegX', 'shinNegX');
  alignLimbBone('shinNegX', 'footNegX');

  normGroup.updateMatrixWorld(true);

  type FingerKind = 'thumb' | 'index' | 'middle' | 'ring' | 'pinky' | 'generic';

  const detectFingerKind = (name: string): FingerKind => {
    const n = name.toLowerCase();
    if (n.includes('thumb') || n.includes('pollex') || n.includes('pulgar')) return 'thumb';
    if (n.includes('index') || n.includes('indice')) return 'index';
    if (n.includes('middle') || n.includes('medio')) return 'middle';
    if (n.includes('ring') || n.includes('anular')) return 'ring';
    if (n.includes('pinky') || n.includes('little') || n.includes('menique') || n.includes('meñique')) {
      return 'pinky';
    }
    return 'generic';
  };

  const isIgnoredFingerHelper = (bone: THREE.Bone, hasBoneChildren: boolean): boolean => {
    const n = bone.name.toLowerCase();
    if (
      /(^|[^a-z])(twist|roll|helper|ik|target|pole|ctrl|control|weapon|attach|socket|item|shield)([^a-z]|$)/i.test(
        bone.name
      )
    ) {
      return true;
    }
    if (!hasBoneChildren && /(_end|_tip|_nub|\.end|\.tip|\.nub|end|tip|nub)$/i.test(n)) {
      return true;
    }
    return false;
  };

  const fingerGripByBone = new Map<THREE.Bone, FingerBoneGripSpec>();

  const analyzeAndRegisterHandGrip = (
    side: 'posX' | 'negX',
    handBone: THREE.Bone | null,
    forearmBone: THREE.Bone | null
  ): HandGripConfig => {
    if (!handBone) {
      return {
        handBone: null,
        hasFingerRig: false,
        weaponGripLocal: new THREE.Vector3(),
        shieldGripLocal: new THREE.Vector3(),
      };
    }

    const collectChains = (): { kind: FingerKind; bones: THREE.Bone[] }[] => {
      const chains: { kind: FingerKind; bones: THREE.Bone[] }[] = [];
      const walk = (parentObj: THREE.Object3D, currentChain: THREE.Bone[], inheritedKind: FingerKind) => {
        const boneKids = parentObj.children.filter((c): c is THREE.Bone => c instanceof THREE.Bone);
        const validKids = boneKids.filter((k) => {
          const grandKids = k.children.some((g) => g instanceof THREE.Bone);
          return !isIgnoredFingerHelper(k, grandKids);
        });
        if (validKids.length === 0) {
          if (currentChain.length > 0) {
            chains.push({ kind: inheritedKind, bones: currentChain });
          }
          return;
        }
        if (validKids.length === 1 && parentObj !== handBone) {
          const nextB = validKids[0];
          const k = detectFingerKind(nextB.name);
          const nextKind = k !== 'generic' ? k : inheritedKind;
          walk(nextB, [...currentChain, nextB], nextKind);
          return;
        }
        if (currentChain.length > 0 && parentObj !== handBone) {
          // Reached a palm/carpal hub before splitting into individual fingers:
          // do not fold the palm hub as a finger, recurse directly into branches
        }
        for (const kid of validKids) {
          const k = detectFingerKind(kid.name);
          const nextKind = k !== 'generic' ? k : inheritedKind;
          walk(kid, [kid], nextKind);
        }
      };
      walk(handBone, [], 'generic');
      return chains.map((c) => {
        const out = [...c.bones];
        // Drop trailing Mixamo *4 zero-length tip leaf when chain has 4 bones starting at *1
        if (out.length >= 4) {
          const firstN = out[0].name.toLowerCase();
          const lastN = out[out.length - 1].name.toLowerCase();
          if (
            !/(meta|carpal|palm)/.test(firstN) &&
            /4$/.test(lastN) &&
            /3$/.test(out[out.length - 2].name.toLowerCase())
          ) {
            out.pop();
          }
        }
        return { kind: c.kind, bones: out };
      }).filter((c) => c.bones.length > 0);
    };

    let chains = collectChains();
    if (chains.length === 0) {
      return {
        handBone,
        hasFingerRig: false,
        weaponGripLocal: new THREE.Vector3(),
        shieldGripLocal: new THREE.Vector3(),
      };
    }

    handBone.updateMatrixWorld(true);
    const handPos = new THREE.Vector3().setFromMatrixPosition(handBone.matrixWorld);
    const armDir = new THREE.Vector3(side === 'posX' ? 1 : -1, 0, 0);
    if (forearmBone) {
      const fPos = new THREE.Vector3().setFromMatrixPosition(forearmBone.matrixWorld);
      const diff = handPos.clone().sub(fPos);
      if (diff.lengthSq() > 1e-6) armDir.copy(diff.normalize());
    }

    const firstKnuckleWorld = (bones: THREE.Bone[]): THREE.Vector3 => {
      const b0 = bones[0];
      if (
        bones.length >= 2 &&
        /(meta|carpal|palm)/i.test(b0.name)
      ) {
        return new THREE.Vector3().setFromMatrixPosition(bones[1].matrixWorld);
      }
      return new THREE.Vector3().setFromMatrixPosition(b0.matrixWorld);
    };

    // Gently straighten drooped wrists (>16 deg from forearm axis) so fist lines up cleanly
    const preNonThumb = chains.filter((c) => c.kind !== 'thumb');
    const preRef = preNonThumb.length > 0 ? preNonThumb : chains;
    const preAvgKnuckle = new THREE.Vector3();
    for (const c of preRef) preAvgKnuckle.add(firstKnuckleWorld(c.bones));
    preAvgKnuckle.divideScalar(preRef.length);
    const preFingerDir = preAvgKnuckle.clone().sub(handPos);
    if (preFingerDir.lengthSq() > 1e-6) {
      preFingerDir.normalize();
      const cosAng = THREE.MathUtils.clamp(preFingerDir.dot(armDir), -1, 1);
      const ang = Math.acos(cosAng);
      if (ang > (16 * Math.PI) / 180 && ang < (120 * Math.PI) / 180) {
        const alignAxis = new THREE.Vector3().crossVectors(preFingerDir, armDir);
        if (alignAxis.lengthSq() > 1e-6) {
          alignAxis.normalize();
          const clampedAng = Math.min(ang, (42 * Math.PI) / 180);
          const deltaW = new THREE.Quaternion().setFromAxisAngle(alignAxis, clampedAng);
          const curHandW = new THREE.Quaternion();
          handBone.getWorldQuaternion(curHandW);
          const nextHandW = deltaW.multiply(curHandW);
          if (handBone.parent) {
            const pW = new THREE.Quaternion();
            handBone.parent.getWorldQuaternion(pW);
            handBone.quaternion.copy(pW.invert().multiply(nextHandW));
          } else {
            handBone.quaternion.copy(nextHandW);
          }
          handBone.updateMatrixWorld(true);
          chains = collectChains();
        }
      }
    }

    const updatedHandPos = new THREE.Vector3().setFromMatrixPosition(handBone.matrixWorld);

    // If finger chains have no names, identify the thumb by its shorter wrist-to-base distance along armDir
    if (!chains.some((c) => c.kind === 'thumb') && chains.length >= 2) {
      let bestThumbIdx = -1;
      let bestDistAlongArm = Infinity;
      for (let i = 0; i < chains.length; i++) {
        const p0 = new THREE.Vector3().setFromMatrixPosition(chains[i].bones[0].matrixWorld);
        const rel = p0.sub(updatedHandPos);
        const along = rel.dot(armDir);
        if (along < bestDistAlongArm) {
          bestDistAlongArm = along;
          bestThumbIdx = i;
        }
      }
      if (bestThumbIdx >= 0) {
        chains[bestThumbIdx].kind = 'thumb';
      }
    }

    const nonThumb = chains.filter((c) => c.kind !== 'thumb');
    const fingerRefChains = nonThumb.length > 0 ? nonThumb : chains;
    const avgKnucklePos = new THREE.Vector3();
    for (const c of fingerRefChains) avgKnucklePos.add(firstKnuckleWorld(c.bones));
    avgKnucklePos.divideScalar(fingerRefChains.length);

    const fingerDir = avgKnucklePos.clone().sub(updatedHandPos);
    if (fingerDir.lengthSq() > 1e-6) fingerDir.normalize();
    else fingerDir.copy(armDir);

    const thumbChain = chains.find((c) => c.kind === 'thumb');
    const indexChain =
      chains.find((c) => c.kind === 'index') ?? (nonThumb.length > 0 ? nonThumb[0] : undefined);
    const pinkyChain =
      chains.find((c) => c.kind === 'pinky') ??
      chains.find((c) => c.kind === 'ring');

    let thumbSideAnchor: THREE.Vector3 | null = thumbChain
      ? firstKnuckleWorld(thumbChain.bones)
      : indexChain
        ? firstKnuckleWorld(indexChain.bones)
        : null;
    let pinkySideAnchor: THREE.Vector3 | null = pinkyChain
      ? firstKnuckleWorld(pinkyChain.bones)
      : null;

    if (thumbSideAnchor && !pinkySideAnchor && fingerRefChains.length >= 2) {
      let maxOrthDistSq = -1;
      for (const c of fingerRefChains) {
        const p = firstKnuckleWorld(c.bones);
        const d = p.clone().sub(thumbSideAnchor);
        d.addScaledVector(fingerDir, -d.dot(fingerDir));
        if (d.lengthSq() > maxOrthDistSq) {
          maxOrthDistSq = d.lengthSq();
          pinkySideAnchor = p;
        }
      }
    }
    if (!pinkySideAnchor && nonThumb.length >= 2) {
      pinkySideAnchor = firstKnuckleWorld(nonThumb[nonThumb.length - 1].bones);
    }

    const acrossDir = new THREE.Vector3();
    if (thumbSideAnchor && pinkySideAnchor) {
      acrossDir.copy(thumbSideAnchor).sub(pinkySideAnchor);
      acrossDir.addScaledVector(fingerDir, -acrossDir.dot(fingerDir));
      if (acrossDir.lengthSq() > 1e-6) {
        acrossDir.normalize();
        if (!chains.some((c) => c.kind === 'thumb' || c.kind === 'pinky')) {
          const forwardHint = new THREE.Vector3(0, 0.35, 0.94).normalize();
          if (acrossDir.dot(forwardHint) < 0) acrossDir.negate();
        }
      }
    }

    const palmInward = new THREE.Vector3();
    if (acrossDir.lengthSq() > 1e-6) {
      if (side === 'posX') {
        palmInward.crossVectors(fingerDir, acrossDir).normalize();
      } else {
        palmInward.crossVectors(acrossDir, fingerDir).normalize();
      }
    } else {
      palmInward
        .set(side === 'posX' ? -0.35 : 0.35, -0.85, 0.4)
        .normalize();
      palmInward.addScaledVector(fingerDir, -palmInward.dot(fingerDir));
      if (palmInward.lengthSq() > 1e-6) palmInward.normalize();
      else palmInward.set(0, -1, 0);
      if (side === 'posX') {
        acrossDir.crossVectors(palmInward, fingerDir).normalize();
      } else {
        acrossDir.crossVectors(fingerDir, palmInward).normalize();
      }
    }

    const fallbackHingeW = new THREE.Vector3().crossVectors(fingerDir, palmInward);
    if (fallbackHingeW.lengthSq() > 1e-6) fallbackHingeW.normalize();
    else fallbackHingeW.set(0, 0, side === 'posX' ? -1 : 1);

    const fingerScale = (kind: FingerKind): number => {
      switch (kind) {
        case 'index': return 0.94;
        case 'middle': return 1.0;
        case 'ring': return 1.04;
        case 'pinky': return 1.08;
        default: return 1.0;
      }
    };

    const restWorldQ = new THREE.Quaternion();
    const invRestWorldQ = new THREE.Quaternion();
    const localAxis = new THREE.Vector3();
    const localDeltaQ = new THREE.Quaternion();
    let registeredBonesForSide = 0;

    for (const chain of chains) {
      const len = chain.bones.length;
      const firstIsMetacarpal =
        chain.kind !== 'thumb' &&
        len >= 2 &&
        (/(meta|carpal|palm)/i.test(chain.bones[0].name) ||
          (len >= 4 &&
            new THREE.Vector3()
              .setFromMatrixPosition(chain.bones[0].matrixWorld)
              .distanceTo(updatedHandPos) <
              new THREE.Vector3()
                .setFromMatrixPosition(chain.bones[1].matrixWorld)
                .distanceTo(updatedHandPos) *
                0.72));

      let prevBoneDirW = fingerDir.clone();

      for (let i = 0; i < len; i++) {
        const bone = chain.bones[i];
        const bPos = new THREE.Vector3().setFromMatrixPosition(bone.matrixWorld);
        const boneDirW = new THREE.Vector3();
        if (i + 1 < len) {
          const nextPos = new THREE.Vector3().setFromMatrixPosition(chain.bones[i + 1].matrixWorld);
          boneDirW.copy(nextPos).sub(bPos);
        } else {
          const leafChild = bone.children.find((c): c is THREE.Bone => c instanceof THREE.Bone);
          if (leafChild) {
            const nextPos = new THREE.Vector3().setFromMatrixPosition(leafChild.matrixWorld);
            boneDirW.copy(nextPos).sub(bPos);
          }
        }
        if (boneDirW.lengthSq() > 1e-7) {
          boneDirW.normalize();
          prevBoneDirW.copy(boneDirW);
        } else {
          boneDirW.copy(prevBoneDirW);
        }

        const isMeta = (i === 0 && firstIsMetacarpal) || /(meta|carpal|palm)/i.test(bone.name);
        const phalanxIdx = firstIsMetacarpal ? Math.max(0, i - 1) : i;

        let weaponAngle = 0;
        let shieldAngle = 0;
        const inwardTargetW = new THREE.Vector3();

        if (chain.kind === 'thumb') {
          if (isMeta) {
            weaponAngle = 0.22;
            shieldAngle = 0.16;
            inwardTargetW
              .copy(palmInward)
              .multiplyScalar(0.6)
              .addScaledVector(acrossDir, -0.8)
              .normalize();
          } else if (phalanxIdx === 0) {
            weaponAngle = 0.56;
            shieldAngle = 0.44;
            inwardTargetW
              .copy(palmInward)
              .multiplyScalar(0.68)
              .addScaledVector(acrossDir, -0.72)
              .normalize();
          } else if (phalanxIdx === 1) {
            weaponAngle = 0.70;
            shieldAngle = 0.55;
            inwardTargetW
              .copy(palmInward)
              .multiplyScalar(0.84)
              .addScaledVector(acrossDir, -0.48)
              .normalize();
          } else {
            weaponAngle = 0.58;
            shieldAngle = 0.46;
            inwardTargetW
              .copy(palmInward)
              .multiplyScalar(0.92)
              .addScaledVector(acrossDir, -0.3)
              .normalize();
          }
        } else {
          inwardTargetW.copy(palmInward);
          if (isMeta) {
            weaponAngle = 0.08;
            shieldAngle = 0.05;
          } else {
            const fScale = fingerScale(chain.kind);
            const baseAngles = [1.06, 1.28, 0.84];
            const baseRad = baseAngles[Math.min(phalanxIdx, baseAngles.length - 1)] * fScale;
            weaponAngle = baseRad;
            shieldAngle = baseRad * 0.78;
          }
        }

        const hingeW = new THREE.Vector3().crossVectors(boneDirW, inwardTargetW);
        if (hingeW.lengthSq() > 1e-4) {
          hingeW.normalize();
        } else {
          hingeW.copy(fallbackHingeW);
        }

        bone.getWorldQuaternion(restWorldQ);
        invRestWorldQ.copy(restWorldQ).invert();
        localAxis.copy(hingeW).applyQuaternion(invRestWorldQ).normalize();

        const restLocalQ = bone.quaternion.clone();
        localDeltaQ.setFromAxisAngle(localAxis, weaponAngle);
        const weaponGripLocalQ = restLocalQ.clone().multiply(localDeltaQ);

        localDeltaQ.setFromAxisAngle(localAxis, shieldAngle);
        const shieldGripLocalQ = restLocalQ.clone().multiply(localDeltaQ);

        fingerGripByBone.set(bone, {
          side,
          restLocalQ,
          weaponGripLocalQ,
          shieldGripLocalQ,
        });
        registeredBonesForSide++;
      }
    }

    const palmSpan = THREE.MathUtils.clamp(avgKnucklePos.distanceTo(updatedHandPos), 0.04, 0.14);
    const weaponGripWorld = updatedHandPos
      .clone()
      .addScaledVector(fingerDir, palmSpan * 0.74)
      .addScaledVector(palmInward, palmSpan * 0.28);
    const shieldGripWorld = updatedHandPos
      .clone()
      .addScaledVector(fingerDir, palmSpan * 0.22)
      .addScaledVector(palmInward, -palmSpan * 0.16);

    const invHandMat = handBone.matrixWorld.clone().invert();
    const weaponGripLocal = weaponGripWorld.applyMatrix4(invHandMat);
    const shieldGripLocal = shieldGripWorld.applyMatrix4(invHandMat);

    return {
      handBone,
      hasFingerRig: registeredBonesForSide > 0,
      weaponGripLocal,
      shieldGripLocal,
    };
  };

  const handPosXBone = roleBones.handPosX ?? null;
  const handNegXBone = roleBones.handNegX ?? null;
  const handGripPosX = analyzeAndRegisterHandGrip('posX', handPosXBone, roleBones.forearmPosX ?? null);
  const handGripNegX = analyzeAndRegisterHandGrip('negX', handNegXBone, roleBones.forearmNegX ?? null);

  normGroup.updateMatrixWorld(true);

  const orderedObjects: THREE.Object3D[] = [];
  const orderedBones: RetargetDriverState['orderedBones'] = [];
  const mappedByBone = new Map<THREE.Bone, RetargetDriverState['orderedBones'][number]>();
  const queue: THREE.Object3D[] = [...normGroup.children];
  let glbPelvisY = 0;

  while (queue.length > 0) {
    const obj = queue.shift()!;
    orderedObjects.push(obj);
    if (obj instanceof THREE.Bone) {
      const sb = boneToShaiya.get(obj) ?? -1;
      if (sb >= 0) {
        const alignedRestWorldQ = new THREE.Quaternion();
        obj.getWorldQuaternion(alignedRestWorldQ);
        const restWorldPos = new THREE.Vector3().setFromMatrixPosition(obj.matrixWorld);
        const isPelvis = pelvisBones.has(obj);
        if (isPelvis && glbPelvisY <= 0.01) {
          glbPelvisY = Math.max(0.2, restWorldPos.y - offsetY);
        }
        const entry = {
          bone: obj,
          parent: obj.parent,
          shaiyaBoneIdx: sb,
          isPelvis,
          restLocalPos: obj.position.clone(),
          alignedRestWorldQ,
          restWorldPos,
        };
        orderedBones.push(entry);
        mappedByBone.set(obj, entry);
      }
    }
    for (const ch of obj.children) {
      queue.push(ch);
    }
  }

  shaiyaMirrorGroup.scale.set(1, 1, -1);
  shaiyaMirrorGroup.add(normGroup);

  const pelvisHeightScale =
    glbPelvisY > 0.2 && rig.pelvisY > 0.2 ? glbPelvisY / rig.pelvisY : 1;

  const skeletons: THREE.Skeleton[] = [];
  const geoms: THREE.BufferGeometry[] = [];
  for (const sm of skinnedMeshes) {
    if (sm.skeleton && !skeletons.includes(sm.skeleton)) skeletons.push(sm.skeleton);
  }
  for (const m of allMeshes) {
    if (m.geometry && !geoms.includes(m.geometry)) geoms.push(m.geometry);
  }

  const retargetState: RetargetDriverState = {
    normGroup,
    shaiyaMirrorGroup,
    rig,
    skinnedMeshes,
    orderedBones,
    mappedByBone,
    fingerGripByBone,
    orderedObjects,
    pelvisHeightScale,
    handPosXBone,
    handNegXBone,
    handGripPosX,
    handGripNegX,
  };

  const instance = new GlbCostumeInstance(
    'retarget',
    [],
    skeletons,
    [shaiyaMirrorGroup],
    geoms,
    createdMats,
    Array.from(collectedTextures),
    retargetState,
    gradingUniforms,
    rig.head
  );
  instance.updateFromChr(chrEntity, meta);
  return instance;
}

export async function buildGlbCostumeInstance(
  buffer: ArrayBuffer,
  chrModel: ChrModelData,
  chrEntity: ChrEntityInstance,
  meta: CustomGlbCostumeMeta
): Promise<GlbCostumeInstance> {
  const gltf = await parseGlbBuffer(buffer);
  const invBindData = chrEntity.getBindPoseInvBind();
  if (!invBindData) {
    throw new Error('El personaje actual no tiene esqueleto válido.');
  }
  const rig = extractShaiyaAnatomicalRig(chrModel, invBindData);
  const classified = classifyGlbHumanoidBones(gltf.scene);

  if (meta.rigMode === 'auto' && classified.allBones.length >= 4 && classified.boneHints.size >= 4) {
    return buildRetargetGlbInstance(gltf, chrModel, chrEntity, rig, classified, meta);
  }

  gltf.scene.updateMatrixWorld(true);
  const sourceMeshes: THREE.Mesh[] = [];
  gltf.scene.traverse((obj) => {
    if (obj instanceof THREE.SkinnedMesh && obj.skeleton) {
      obj.skeleton.update();
    }
    if (obj instanceof THREE.Mesh && obj.geometry && obj.geometry.getAttribute('position')) {
      sourceMeshes.push(obj);
    }
  });

  if (sourceMeshes.length === 0) {
    throw new Error('El archivo .GLB no contiene mallas 3D válidas.');
  }

  const bakedParts: {
    srcMesh: THREE.Mesh;
    positions: Float32Array;
    normals: Float32Array;
    uvs: Float32Array | null;
    colors: Float32Array | null;
    colorItemSize: number;
    indices: Uint32Array | null;
  }[] = [];

  const box = new THREE.Box3();
  const tmpPos = new THREE.Vector3();
  const tmpNorm4 = new THREE.Vector4();
  const tmpNorm3 = new THREE.Vector3();
  const normalMat = new THREE.Matrix3();

  for (const m of sourceMeshes) {
    const geom = m.geometry;
    const posAttr = geom.getAttribute('position');
    const normAttr = geom.getAttribute('normal');
    const uvAttr = geom.getAttribute('uv');
    const colorAttr = geom.getAttribute('color');
    const nv = posAttr.count;
    const positions = new Float32Array(nv * 3);
    const normals = new Float32Array(nv * 3);
    const uvs = uvAttr ? new Float32Array(nv * 2) : null;
    const colorItemSize = colorAttr ? colorAttr.itemSize : 3;
    const colors = colorAttr ? new Float32Array(nv * colorItemSize) : null;

    normalMat.getNormalMatrix(m.matrixWorld);
    const isSkinned = m instanceof THREE.SkinnedMesh && Boolean(m.skeleton);

    for (let i = 0; i < nv; i++) {
      if (isSkinned) {
        (m as THREE.SkinnedMesh).getVertexPosition(i, tmpPos);
        tmpPos.applyMatrix4(m.matrixWorld);
      } else {
        tmpPos.fromBufferAttribute(posAttr, i).applyMatrix4(m.matrixWorld);
      }
      positions[i * 3] = tmpPos.x;
      positions[i * 3 + 1] = tmpPos.y;
      positions[i * 3 + 2] = tmpPos.z;
      box.expandByPoint(tmpPos);

      if (normAttr) {
        if (isSkinned) {
          tmpNorm4.set(normAttr.getX(i), normAttr.getY(i), normAttr.getZ(i), 0);
          (m as THREE.SkinnedMesh).applyBoneTransform(i, tmpNorm4);
          tmpNorm3.set(tmpNorm4.x, tmpNorm4.y, tmpNorm4.z).applyMatrix3(normalMat).normalize();
        } else {
          tmpNorm3.fromBufferAttribute(normAttr, i).applyMatrix3(normalMat).normalize();
        }
      } else {
        tmpNorm3.set(0, 1, 0);
      }
      normals[i * 3] = tmpNorm3.x;
      normals[i * 3 + 1] = tmpNorm3.y;
      normals[i * 3 + 2] = tmpNorm3.z;

      if (uvs && uvAttr) {
        uvs[i * 2] = uvAttr.getX(i);
        uvs[i * 2 + 1] = uvAttr.getY(i);
      }
      if (colors && colorAttr) {
        colors[i * colorItemSize] = colorAttr.getX(i);
        colors[i * colorItemSize + 1] = colorAttr.getY(i);
        if (colorItemSize >= 3) colors[i * colorItemSize + 2] = colorAttr.getZ(i);
        if (colorItemSize >= 4) colors[i * colorItemSize + 3] = colorAttr.getW(i);
      }
    }

    let indices: Uint32Array | null = null;
    if (geom.index) {
      const idxArr = geom.index.array;
      indices = new Uint32Array(idxArr.length);
      for (let i = 0; i < idxArr.length; i++) indices[i] = idxArr[i];
    }

    bakedParts.push({
      srcMesh: m,
      positions,
      normals,
      uvs,
      colors,
      colorItemSize,
      indices,
    });
  }

  const size = new THREE.Vector3();
  box.getSize(size);
  const minY = box.min.y;

  const midLoY = minY + size.y * 0.3;
  const midHiY = minY + size.y * 0.8;
  let midMinX = Infinity, midMaxX = -Infinity;
  let midMinZ = Infinity, midMaxZ = -Infinity;
  let midCount = 0;
  for (const part of bakedParts) {
    const nv = (part.positions.length / 3) | 0;
    for (let i = 0; i < nv; i++) {
      const py = part.positions[i * 3 + 1];
      if (py >= midLoY && py <= midHiY) {
        const px = part.positions[i * 3];
        const pz = part.positions[i * 3 + 2];
        if (px < midMinX) midMinX = px;
        if (px > midMaxX) midMaxX = px;
        if (pz < midMinZ) midMinZ = pz;
        if (pz > midMaxZ) midMaxZ = pz;
        midCount++;
      }
    }
  }
  const cx = midCount > 0 ? (midMinX + midMaxX) * 0.5 : (box.min.x + box.max.x) * 0.5;
  const cz = midCount > 0 ? (midMinZ + midMaxZ) * 0.5 : (box.min.z + box.max.z) * 0.5;

  const autoFlipRad = classified.autoFlip180 ? Math.PI : 0;
  const rotRad = ((meta.rotYDeg || 0) * Math.PI) / 180 + autoFlipRad;
  const targetHeight = meta.hideHead ? chrModel.height : chrModel.height * 0.96;
  const baseScale = (targetHeight / Math.max(1e-4, size.y)) * (meta.scale || 1);
  const cosR = Math.cos(rotRad);
  const sinR = Math.sin(rotRad);
  const offsetY = meta.offsetY || 0;

  const shaiyaBones: THREE.Bone[] = [];
  for (let b = 0; b < rig.boneCount; b++) {
    const bone = new THREE.Bone();
    bone.matrixAutoUpdate = false;
    shaiyaBones.push(bone);
  }
  const skeleton = new THREE.Skeleton(shaiyaBones, rig.invBindMatrices);

  const createdGeoms: THREE.BufferGeometry[] = [];
  const createdMats: THREE.Material[] = [];
  const collectedTextures = new Set<THREE.Texture>();
  const createdMeshes: THREE.Object3D[] = [];
  const gradingUniforms = createGlbGradingUniforms();

  const idxTuple: [number, number, number, number] = [0, 0, 0, 0];
  const wTuple: [number, number, number, number] = [1, 0, 0, 0];
  const vertVec = new THREE.Vector3();

  for (const part of bakedParts) {
    const nv = (part.positions.length / 3) | 0;
    const outPos = new Float32Array(nv * 3);
    const outNorm = new Float32Array(nv * 3);
    const skinIdx = new Uint16Array(nv * 4);
    const skinW = new Float32Array(nv * 4);

    for (let i = 0; i < nv; i++) {
      const dx = part.positions[i * 3] - cx;
      const dy = part.positions[i * 3 + 1] - minY;
      const dz = part.positions[i * 3 + 2] - cz;

      const rx = (dx * cosR + dz * sinR) * baseScale;
      const ry = dy * baseScale + offsetY;
      const rz = (-dx * sinR + dz * cosR) * baseScale;

      const sx = rx;
      const sy = ry;
      const sz = -rz;
      outPos[i * 3] = sx;
      outPos[i * 3 + 1] = sy;
      outPos[i * 3 + 2] = sz;

      const nx = part.normals[i * 3];
      const ny = part.normals[i * 3 + 1];
      const nz = part.normals[i * 3 + 2];
      const rnx = nx * cosR + nz * sinR;
      const rnz = -nx * sinR + nz * cosR;
      outNorm[i * 3] = rnx;
      outNorm[i * 3 + 1] = ny;
      outNorm[i * 3 + 2] = -rnz;

      if (meta.rigMode === 'rigid') {
        skinIdx[i * 4] = rig.chest;
        skinW[i * 4] = 1;
        continue;
      }

      vertVec.set(sx, sy, sz);
      computeSpatialSkinWeights(vertVec, rig, idxTuple, wTuple);
      for (let k = 0; k < 4; k++) {
        skinIdx[i * 4 + k] = idxTuple[k];
        skinW[i * 4 + k] = wTuple[k];
      }
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(outPos, 3));
    geom.setAttribute('normal', new THREE.BufferAttribute(outNorm, 3));
    if (part.uvs) geom.setAttribute('uv', new THREE.BufferAttribute(part.uvs, 2));
    if (part.colors) geom.setAttribute('color', new THREE.BufferAttribute(part.colors, part.colorItemSize));
    geom.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(skinIdx, 4));
    geom.setAttribute('skinWeight', new THREE.Float32BufferAttribute(skinW, 4));

    if (part.indices) {
      const flipped = new Uint32Array(part.indices.length);
      for (let t = 0; t + 2 < part.indices.length; t += 3) {
        flipped[t] = part.indices[t];
        flipped[t + 1] = part.indices[t + 2];
        flipped[t + 2] = part.indices[t + 1];
      }
      geom.setIndex(new THREE.BufferAttribute(flipped, 1));
    }
    if (part.srcMesh.geometry.groups.length > 0) {
      for (const g of part.srcMesh.geometry.groups) {
        geom.addGroup(g.start, g.count, g.materialIndex);
      }
    }
    geom.computeBoundingSphere();
    createdGeoms.push(geom);

    const srcMat = part.srcMesh.material;
    const mat: THREE.Material | THREE.Material[] = Array.isArray(srcMat)
      ? srcMat.map((mm) => {
          const adapted = adaptMaterialForShaiya(mm, collectedTextures, gradingUniforms);
          createdMats.push(adapted);
          return adapted;
        })
      : (() => {
          const adapted = adaptMaterialForShaiya(srcMat, collectedTextures, gradingUniforms);
          createdMats.push(adapted);
          return adapted;
        })();

    const skinnedMesh = new THREE.SkinnedMesh(geom, mat);
    skinnedMesh.frustumCulled = false;
    skinnedMesh.bind(skeleton, new THREE.Matrix4());
    skinnedMesh.bindMode = THREE.AttachedBindMode;
    createdMeshes.push(skinnedMesh);
  }

  const instance = new GlbCostumeInstance(
    'shaiyaSkin',
    shaiyaBones,
    [skeleton],
    [...shaiyaBones, ...createdMeshes],
    createdGeoms,
    createdMats,
    Array.from(collectedTextures),
    null,
    gradingUniforms,
    rig.head
  );
  instance.updateFromChr(chrEntity, meta);
  return instance;
}
