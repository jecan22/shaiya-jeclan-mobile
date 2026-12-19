import * as THREE from 'three';
import { BinaryReader } from './binUtils';
import { MountId, SkillCombatMode } from '../types/shaiya';

interface EftColorKey {
  r: number;
  g: number;
  b: number;
  a: number;
  t: number;
}

interface EftRotKey {
  val: number;
  t: number;
}

interface EftScaleKey {
  sMin: number;
  sMax: number;
  t: number;
}

interface EftEmitterDef {
  m3deIdx: number;
  mode: number; // 0 = billboard, 1 = ground XZ quad, 2 = upright Y-locked quad, 3 = .3DE mesh
  blend: number; // 1 = normal alpha, 2/3 = additive
  rotMin: number;
  rotMax: number;
  texIndices: number[];
  rateMin: number;
  rateMax: number;
  lifeMin: number;
  lifeMax: number;
  emitDur: number;
  velSpread: [number, number, number];
  velBias: [number, number, number];
  posOffset: [number, number, number];
  boxMin: [number, number, number];
  boxMax: [number, number, number];
  f37: number;
  f39: number;
  spin: number;
  cols: EftColorKey[];
  rots: EftRotKey[];
  scs: EftScaleKey[];
  maxKeyTime: number;
}

interface EftSeqRec {
  emitterIdx: number;
  delay: number;
}

interface EftEffectDef {
  name: string;
  emitters: EftEmitterDef[];
  seqs: { name: string; recs: EftSeqRec[] }[];
}

interface Mesh3deKf {
  frame: number;
  data: Float32Array; // vc * 5: x, y, z, u, v
}

interface Mesh3deDef {
  name: string;
  defTexIdx: number;
  vc: number;
  fc: number;
  maxKf: number;
  indices: Uint16Array;
  kfs: Mesh3deKf[];
}

interface PendingEmitter {
  emitter: EftEmitterDef;
  x: number;
  y: number;
  z: number;
  yaw: number;
  scale: number;
  delayLeft: number;
  elapsed: number;
  emitAccum: number;
  spawnedAny: boolean;
  tint?: [number, number, number];
}

interface ActiveQuadParticle {
  emitter: EftEmitterDef;
  texIdx: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  age: number;
  life: number;
  scale: number;
  scaleRand: number;
  rotZ: number;
  spinDir: number;
  tint?: [number, number, number];
}

interface Active3deParticle {
  emitter: EftEmitterDef;
  def: Mesh3deDef;
  texIdx: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  yaw: number;
  age: number;
  life: number;
  scale: number;
  scaleRand: number;
  rotY: number;
  mesh: THREE.Mesh;
  geo: THREE.BufferGeometry;
  posAttr: THREE.BufferAttribute;
  uvAttr: THREE.BufferAttribute;
  mat: THREE.MeshBasicMaterial;
  tint?: [number, number, number];
}

interface QuadBatchSlot {
  texIdx: number;
  additive: boolean;
  mesh: THREE.Mesh;
  geo: THREE.BufferGeometry;
  mat: THREE.ShaderMaterial;
  posBuf: Float32Array;
  uvBuf: Float32Array;
  colBuf: Float32Array;
  posAttr: THREE.BufferAttribute;
  uvAttr: THREE.BufferAttribute;
  colAttr: THREE.BufferAttribute;
  quads: number;
}

const MAX_BUCKET_QUADS = 384;
const MAX_ACTIVE_QUADS = 1200;
const MAX_ACTIVE_3DE = 48;

const QUAD_VERT = /* glsl */ `
in vec4 aColor;
out vec2 vUv;
out vec4 vCol;
out float vDist;

void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  vUv = uv;
  vCol = aColor;
  vDist = -mv.z;
}
`;

const QUAD_FRAG = /* glsl */ `
precision mediump float;

in vec2 vUv;
in vec4 vCol;
in float vDist;

uniform sampler2D uTex;

out vec4 fragColor;

void main() {
  vec4 t = texture(uTex, vUv);
  float f = clamp((vDist - 160.0) / 110.0, 0.0, 1.0);
  fragColor = vec4(t.rgb * vCol.rgb, t.a * vCol.a * (1.0 - f));
}
`;

function decodeRgba4444(bytes: Uint8Array, w: number, h: number): THREE.DataTexture {
  const rgba = new Uint8Array(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    const v = bytes[i * 2] | (bytes[i * 2 + 1] << 8);
    const o = i * 4;
    rgba[o] = ((v >> 12) & 0xf) * 17;
    rgba[o + 1] = ((v >> 8) & 0xf) * 17;
    rgba[o + 2] = ((v >> 4) & 0xf) * 17;
    rgba[o + 3] = (v & 0xf) * 17;
  }
  const tex = new THREE.DataTexture(rgba, w, h, THREE.RGBAFormat);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearFilter;
  tex.colorSpace = THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function readInt16(r: BinaryReader): number {
  const v = r.readUint16();
  return v >= 0x8000 ? v - 0x10000 : v;
}

function evalColor(
  cols: EftColorKey[],
  tSec: number,
  out: [number, number, number, number]
): void {
  if (cols.length === 0) {
    out[0] = 1;
    out[1] = 1;
    out[2] = 1;
    out[3] = 1;
    return;
  }
  if (tSec <= cols[0].t || cols.length === 1) {
    const c = cols[0];
    out[0] = c.r;
    out[1] = c.g;
    out[2] = c.b;
    out[3] = c.a;
    return;
  }
  for (let i = 0; i < cols.length - 1; i++) {
    const a = cols[i];
    const b = cols[i + 1];
    if (tSec <= b.t) {
      const span = b.t - a.t;
      const u = span > 1e-5 ? (tSec - a.t) / span : 1;
      out[0] = a.r + (b.r - a.r) * u;
      out[1] = a.g + (b.g - a.g) * u;
      out[2] = a.b + (b.b - a.b) * u;
      out[3] = a.a + (b.a - a.a) * u;
      return;
    }
  }
  const last = cols[cols.length - 1];
  out[0] = last.r;
  out[1] = last.g;
  out[2] = last.b;
  out[3] = last.a;
}

function evalScale(scs: EftScaleKey[], tSec: number, randMix: number): number {
  if (scs.length === 0) return 1;
  if (tSec <= scs[0].t || scs.length === 1) {
    return scs[0].sMin + (scs[0].sMax - scs[0].sMin) * randMix;
  }
  for (let i = 0; i < scs.length - 1; i++) {
    const a = scs[i];
    const b = scs[i + 1];
    if (tSec <= b.t) {
      const span = b.t - a.t;
      const u = span > 1e-5 ? (tSec - a.t) / span : 1;
      const sa = a.sMin + (a.sMax - a.sMin) * randMix;
      const sb = b.sMin + (b.sMax - b.sMin) * randMix;
      return sa + (sb - sa) * u;
    }
  }
  const last = scs[scs.length - 1];
  return last.sMin + (last.sMax - last.sMin) * randMix;
}

function evalRotRate(rots: EftRotKey[], tSec: number): number {
  if (rots.length === 0) return 0;
  if (tSec <= rots[0].t || rots.length === 1) return rots[0].val;
  for (let i = 0; i < rots.length - 1; i++) {
    const a = rots[i];
    const b = rots[i + 1];
    if (tSec <= b.t) {
      const span = b.t - a.t;
      const u = span > 1e-5 ? (tSec - a.t) / span : 1;
      return a.val + (b.val - a.val) * u;
    }
  }
  return rots[rots.length - 1].val;
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

export interface SkillEftPair {
  cast?: string;
  impact: string;
  skfxCast?: string;
  skfxImpact?: string;
  skfxExtra?: string;
  castScale?: number;
  impactScale?: number;
  isCelebration?: 'level_up' | 'goddess_blessing';
}

export function resolveSkillEftPair(
  skillId: string,
  combatMode: SkillCombatMode,
  accentHex?: string
): SkillEftPair {
  const id = skillId.toLowerCase();
  void accentHex;

  if (id === 'level_up' || id.includes('levelup') || id.includes('level_up')) {
    return {
      impact: 'DA_target_healingprayer',
      skfxImpact: 'DA_target_resurrection',
      skfxExtra: 'DA_target_aurora',
      impactScale: 1.15,
      isCelebration: 'level_up',
    };
  }
  if (
    id === 'goddess_blessing' ||
    id.includes('bendicion') ||
    id.includes('blessing') ||
    id.includes('goddess')
  ) {
    return {
      impact: 'DA_target_healingprayer',
      skfxImpact: 'DA_target_prayer',
      skfxExtra: 'DA_target_leadership',
      impactScale: 1.15,
      isCelebration: 'goddess_blessing',
    };
  }
  if (combatMode === 'portal' || id.includes('portal')) {
    return { cast: 'portal', impact: 'portal', castScale: 0.42, impactScale: 0.42 };
  }
  if (combatMode === 'heal') {
    if (id.includes('resurrec')) {
      return { impact: 'DA_target_healingprayer', skfxImpact: 'DA_target_resurrection', impactScale: 1.05 };
    }
    if (id.includes('restaura') || id.includes('restore')) {
      return { impact: 'DA_target_healingprayer', skfxImpact: 'CompleteRestore', impactScale: 1.0 };
    }
    if (id.includes('plegaria') || id.includes('grupo') || id.includes('miracle')) {
      return { impact: 'DA_target_healingprayer', skfxImpact: 'DA_target_healingprayer', impactScale: 1.0 };
    }
    return { impact: 'DA_target_healing', skfxImpact: 'DA_target_healing', impactScale: 1.0 };
  }
  if (combatMode === 'buff') {
    if (id.includes('berserk')) {
      return { impact: 'DA_target_concentration', skfxImpact: 'DA_target_burserkfighter', impactScale: 1.0 };
    }
    if (id.includes('piel_dura')) {
      return { impact: 'DA_target_bodyprotect', skfxImpact: 'DA_target_hard', impactScale: 1.0 };
    }
    if (id.includes('guardia_seguro') || id.includes('guardia')) {
      return { impact: 'DA_target_bodyprotect', skfxImpact: 'DA_target_protect', impactScale: 1.0 };
    }
    if (id.includes('protector') || id.includes('escudo')) {
      return { impact: 'DA_target_bodyprotect', skfxImpact: 'DA_target_bodyprotect', impactScale: 1.0 };
    }
    if (id.includes('agilidad')) {
      return { impact: 'DA_target_concentration', skfxImpact: 'DA_target_agi', impactScale: 1.0 };
    }
    if (id.includes('esquivo') || id.includes('evasion')) {
      return { impact: 'DA_target_concentration', skfxImpact: 'DA_target_iveision', impactScale: 1.0 };
    }
    if (id.includes('relajacuerpos') || id.includes('recupera')) {
      return { impact: 'DA_target_healing', skfxImpact: 'DA_target_recover', impactScale: 1.0 };
    }
    if (id.includes('potenciacion') || id.includes('fortalecida')) {
      return { impact: 'DA_target_concentration', skfxImpact: 'DA_target_power', impactScale: 1.0 };
    }
    if (id.includes('sigilo')) {
      return { impact: 'DA_target_darkness', skfxImpact: 'DA_target_distraction', impactScale: 0.9 };
    }
    return { impact: 'DA_target_concentration', skfxImpact: 'DA_target_concentration', impactScale: 1.0 };
  }
  if (combatMode === 'arrow') {
    if (id.includes('bombardeo') || id.includes('amplio') || id.includes('rain')) {
      return { impact: 'ArrowBomberShot', skfxImpact: 'MissileRage', impactScale: 0.95 };
    }
    if (id.includes('ojo_toro') || id.includes('absoluto') || id.includes('venen')) {
      return { impact: 'DeadlyPoisonShot', skfxImpact: 'DeadlyPoisonShot', impactScale: 1.0 };
    }
    return { impact: 'freezing_Arrow', skfxImpact: 'freezing_Arrow_taget', impactScale: 1.0 };
  }
  if (combatMode === 'magic') {
    if (id.includes('meteoro') || id.includes('meteor')) {
      return { cast: 'CA_hellfire', impact: 'DA_area_meteor', skfxImpact: 'DA_area_meteor', castScale: 0.9, impactScale: 0.9 };
    }
    if (id.includes('infiern') || id.includes('hell')) {
      return { cast: 'CA_hellfire', impact: 'DA_target_hellfire', skfxImpact: 'DA_target_hellfire', castScale: 0.95, impactScale: 1.0 };
    }
    if (id.includes('espina_fuego')) {
      return { cast: 'CA_fire', impact: 'DA_area_fire', skfxImpact: 'DA_area_fire', castScale: 0.9, impactScale: 0.95 };
    }
    if (id.includes('fuego') || id.includes('fire')) {
      return { cast: 'CA_fire', impact: 'IN_ma_fire', skfxImpact: 'IN_ma_fire', castScale: 0.95, impactScale: 1.0 };
    }
    if (id.includes('raices')) {
      return { cast: 'CA_ice', impact: 'freezing_Arrow', skfxImpact: 'DA_target_root', castScale: 0.92, impactScale: 1.0 };
    }
    if (id.includes('hielo') || id.includes('ice')) {
      return { cast: 'CA_ice', impact: 'freezing_Arrow', skfxImpact: 'DA_area_frozen', castScale: 0.95, impactScale: 1.0 };
    }
    if (id.includes('rayo_sonico') || id.includes('sonic')) {
      return { cast: 'CA_stormQ', impact: 'DA_area_lightning', skfxImpact: 'DA_target_sonic', castScale: 0.9, impactScale: 0.95 };
    }
    if (id.includes('tormenta') || id.includes('rayo') || id.includes('impacto_elemental')) {
      return { cast: 'CA_stormQ', impact: 'DA_area_lightning', skfxImpact: 'DA_area_lightning', castScale: 0.95, impactScale: 0.98 };
    }
    if (id.includes('orbe_abismo') || id.includes('dark') || id.includes('sombra')) {
      return { cast: 'CA_magic', impact: 'IN_ma_dark', skfxImpact: 'EnergyBlackhole', castScale: 0.9, impactScale: 1.0 };
    }
    return { cast: 'CA_magic', impact: 'IN_ma_light', skfxImpact: 'DA_area_elemental', castScale: 0.9, impactScale: 0.95 };
  }

  // Melee combat skills
  if (id.includes('sacudida') || id.includes('earthquake')) {
    return { impact: 'DA_area_earthquake', skfxImpact: 'DA_area_earthquake', impactScale: 0.98 };
  }
  if (id.includes('centrifug') || id.includes('whirl')) {
    return { impact: 'IN_sa_round', skfxImpact: 'IN_sa_round', impactScale: 1.0 };
  }
  if (id.includes('ascendente') || id.includes('rising')) {
    return { impact: 'IN_sc_rising', skfxImpact: 'IN_sa_sclash', impactScale: 1.0 };
  }
  if (id.includes('estocada')) {
    return { impact: 'IN_sa_slasher', skfxImpact: 'IN_sa_gattack', impactScale: 1.0 };
  }
  if (id.includes('desgarrador')) {
    return { impact: 'IN_sa_slasher', skfxImpact: 'IN_sa_ddamage', impactScale: 1.0 };
  }
  if (id.includes('golpe_fatal')) {
    return { impact: 'IN_sa_dragon', skfxImpact: 'IN_sa_ddamage', impactScale: 1.0 };
  }
  if (id.includes('degollador')) {
    return { impact: 'IN_sa_dragon', skfxImpact: 'DA_target_tattack', impactScale: 1.0 };
  }
  if (id.includes('grotesco')) {
    return { impact: 'DA_target_darkness', skfxImpact: 'DanceOfDeath', impactScale: 1.0 };
  }
  if (id.includes('mortifero') || id.includes('dragon')) {
    return { impact: 'IN_sa_dragon', skfxImpact: 'IN_sb_deathly', impactScale: 1.0 };
  }
  if (id.includes('drenaje')) {
    return { impact: 'DA_target_darkness', skfxImpact: 'DA_target_manadrain', impactScale: 1.0 };
  }
  if (id.includes('venen')) {
    return { impact: 'DA_target_darkness', skfxImpact: 'DeadlyPoisonShot', impactScale: 1.0 };
  }
  if (id.includes('tinieblas')) {
    return { impact: 'DA_target_darkness', skfxImpact: 'DA_target_darkness', impactScale: 1.0 };
  }
  if (id.includes('detencion')) {
    return { impact: 'DA_target_stun', skfxImpact: 'DA_target_stop', impactScale: 1.0 };
  }
  if (id.includes('aturd') || id.includes('stun')) {
    return { impact: 'DA_target_stun', skfxImpact: 'DA_target_stun', impactScale: 1.0 };
  }
  if (id.includes('burla')) {
    return { impact: 'DA_target_bash', skfxImpact: 'IN_mc_taunt', impactScale: 1.0 };
  }
  if (id.includes('carga_proteccion')) {
    return { impact: 'DA_target_bash', skfxImpact: 'IN_se_protection', impactScale: 1.0 };
  }
  if (
    id.includes('aplastar') ||
    id.includes('incitante') ||
    id.includes('shield')
  ) {
    return { impact: 'DA_target_bash', skfxImpact: 'DA_target_bash', impactScale: 1.0 };
  }
  return { impact: 'IN_sa_slasher', skfxImpact: 'IN_sa_slasher', impactScale: 1.0 };
}

export function resolveMountEftName(mountId?: MountId | null): string {
  if (!mountId) return 'DA_target_pantera';
  if (
    mountId.includes('dragon') ||
    mountId.includes('fenix') ||
    mountId.includes('phoenix') ||
    mountId.includes('star_') ||
    mountId.includes('flaming') ||
    mountId.includes('fuego') ||
    mountId.includes('rayos') ||
    mountId === 'mount_v_14' ||
    mountId === 'mount_v_21' ||
    mountId === 'mount_v_35' ||
    mountId === 'mount_v_36' ||
    mountId === 'mount_v_83'
  ) {
    return 'DA_target_dragon';
  }
  return 'DA_target_pantera';
}

export class EftRuntimePlayer {
  public readonly group = new THREE.Group();

  private readonly textures: THREE.DataTexture[];
  private readonly meshes3de: Mesh3deDef[];
  private readonly effects = new Map<string, EftEffectDef>();

  private readonly pendingEmitters: PendingEmitter[] = [];
  private readonly activeQuads: ActiveQuadParticle[] = [];
  private readonly active3des: Active3deParticle[] = [];
  private readonly quadBuckets = new Map<number, QuadBatchSlot>();
  private readonly meshGroup = new THREE.Group();
  private readonly batchGroup = new THREE.Group();
  private readonly fallbackTex: THREE.DataTexture;
  private readonly tmpCol: [number, number, number, number] = [1, 1, 1, 1];
  private readonly sharedQuadIndices: THREE.BufferAttribute;

  constructor(
    textures: THREE.DataTexture[],
    meshes3de: Mesh3deDef[],
    effectsList: EftEffectDef[]
  ) {
    this.textures = textures;
    this.meshes3de = meshes3de;
    for (const ef of effectsList) {
      this.effects.set(ef.name.toLowerCase(), ef);
    }

    const fb = new Uint8Array([255, 255, 255, 255]);
    this.fallbackTex = new THREE.DataTexture(fb, 1, 1, THREE.RGBAFormat);
    this.fallbackTex.needsUpdate = true;

    const indices = new Uint16Array(MAX_BUCKET_QUADS * 6);
    for (let q = 0; q < MAX_BUCKET_QUADS; q++) {
      const v = q * 4;
      const o = q * 6;
      indices[o] = v;
      indices[o + 1] = v + 1;
      indices[o + 2] = v + 2;
      indices[o + 3] = v;
      indices[o + 4] = v + 2;
      indices[o + 5] = v + 3;
    }
    this.sharedQuadIndices = new THREE.BufferAttribute(indices, 1);

    this.group.add(this.meshGroup, this.batchGroup);
  }

  public hasEffect(name: string): boolean {
    return this.effects.has(name.toLowerCase());
  }

  public spawn(
    effectName: string,
    x: number,
    y: number,
    z: number,
    yaw: number,
    scale = 1,
    seqIndex = -1,
    tint?: [number, number, number]
  ): void {
    const def = this.effects.get(effectName.toLowerCase());
    if (!def) return;

    const seqs = def.seqs;
    if (seqs.length === 0) {
      for (const em of def.emitters) {
        this.pendingEmitters.push({
          emitter: em,
          x,
          y,
          z,
          yaw,
          scale,
          delayLeft: 0,
          elapsed: 0,
          emitAccum: 0,
          spawnedAny: false,
          tint,
        });
      }
      return;
    }

    const sIdx =
      seqIndex >= 0 && seqIndex < seqs.length ? seqIndex : seqs.length - 1;
    const chosen = seqs[sIdx];
    for (const rec of chosen.recs) {
      const em = def.emitters[rec.emitterIdx];
      if (!em) continue;
      this.pendingEmitters.push({
        emitter: em,
        x,
        y,
        z,
        yaw,
        scale,
        delayLeft: Math.max(0, rec.delay),
        elapsed: 0,
        emitAccum: 0,
        spawnedAny: false,
        tint,
      });
    }
  }

  public spawnTrailBurst(
    effectName: string,
    x: number,
    y: number,
    z: number,
    scale = 0.45
  ): void {
    const def = this.effects.get(effectName.toLowerCase());
    if (!def) return;
    for (const em of def.emitters) {
      if (em.mode === 3) continue;
      if (em.texIndices.length === 0) continue;
      this.spawnOneParticle(em, x, y, z, 0, scale * 0.45, undefined);
      break;
    }
  }

  private getOrCreateBucket(texIdx: number, additive: boolean): QuadBatchSlot {
    const key = texIdx * 2 + (additive ? 1 : 0);
    const existing = this.quadBuckets.get(key);
    if (existing) return existing;

    const posBuf = new Float32Array(MAX_BUCKET_QUADS * 4 * 3);
    const uvBuf = new Float32Array(MAX_BUCKET_QUADS * 4 * 2);
    const colBuf = new Float32Array(MAX_BUCKET_QUADS * 4 * 4);

    const posAttr = new THREE.BufferAttribute(posBuf, 3);
    posAttr.setUsage(THREE.DynamicDrawUsage);
    const uvAttr = new THREE.BufferAttribute(uvBuf, 2);
    uvAttr.setUsage(THREE.DynamicDrawUsage);
    const colAttr = new THREE.BufferAttribute(colBuf, 4);
    colAttr.setUsage(THREE.DynamicDrawUsage);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', posAttr);
    geo.setAttribute('uv', uvAttr);
    geo.setAttribute('aColor', colAttr);
    geo.setIndex(this.sharedQuadIndices);
    geo.setDrawRange(0, 0);

    const tex = this.textures[texIdx] ?? this.fallbackTex;
    const mat = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: QUAD_VERT,
      fragmentShader: QUAD_FRAG,
      transparent: true,
      depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uTex: { value: tex },
      },
    });

    const mesh = new THREE.Mesh(geo, mat);
    mesh.frustumCulled = false;
    mesh.renderOrder = additive ? 5 : 4;
    this.batchGroup.add(mesh);

    const slot: QuadBatchSlot = {
      texIdx,
      additive,
      mesh,
      geo,
      mat,
      posBuf,
      uvBuf,
      colBuf,
      posAttr,
      uvAttr,
      colAttr,
      quads: 0,
    };
    this.quadBuckets.set(key, slot);
    return slot;
  }

  private spawnOneParticle(
    em: EftEmitterDef,
    ox: number,
    oy: number,
    oz: number,
    yaw: number,
    scale: number,
    tint?: [number, number, number]
  ): void {
    const ry = yaw + Math.PI;
    const cy = Math.cos(ry);
    const sy = Math.sin(ry);

    const rxBox =
      em.boxMin[0] + Math.random() * (em.boxMax[0] - em.boxMin[0]);
    const ryBox =
      em.boxMin[1] + Math.random() * (em.boxMax[1] - em.boxMin[1]);
    const rzBox =
      em.boxMin[2] + Math.random() * (em.boxMax[2] - em.boxMin[2]);

    const lx = em.posOffset[0] + rxBox;
    const ly = em.posOffset[1] + ryBox;
    const lz = em.posOffset[2] + rzBox;

    const px = ox + (lx * cy + lz * sy) * scale;
    const py = oy + ly * scale;
    const pz = oz + (-lx * sy + lz * cy) * scale;

    const lvx =
      em.velBias[0] + (Math.random() * 2 - 1) * em.velSpread[0];
    const lvy =
      em.velBias[1] + (Math.random() * 2 - 1) * em.velSpread[1];
    const lvz =
      em.velBias[2] + (Math.random() * 2 - 1) * em.velSpread[2];

    const vx = (lvx * cy + lvz * sy) * scale;
    const vy = lvy * scale;
    const vz = (-lvx * sy + lvz * cy) * scale;

    let life =
      em.lifeMin + Math.random() * Math.max(0, em.lifeMax - em.lifeMin);
    if (life <= 0.02) life = Math.max(0.35, em.maxKeyTime);
    if (life > 8 && em.maxKeyTime > 0 && em.maxKeyTime < 8) {
      life = Math.max(em.maxKeyTime, 0.75);
    }

    const scaleRand = Math.random();
    const texIdx =
      em.texIndices.length > 0
        ? em.texIndices[Math.floor(Math.random() * em.texIndices.length)]
        : -1;

    if (em.mode === 3 && em.m3deIdx >= 0 && em.m3deIdx < this.meshes3de.length) {
      if (this.active3des.length >= MAX_ACTIVE_3DE) return;
      const def = this.meshes3de[em.m3deIdx];
      const finalTex = texIdx >= 0 ? texIdx : def.defTexIdx;
      const tex =
        finalTex >= 0 ? (this.textures[finalTex] ?? this.fallbackTex) : this.fallbackTex;
      const additive = em.blend !== 1;

      const posArr = new Float32Array(def.vc * 3);
      const uvArr = new Float32Array(def.vc * 2);
      const kf0 = def.kfs[0].data;
      for (let i = 0; i < def.vc; i++) {
        posArr[i * 3] = kf0[i * 5];
        posArr[i * 3 + 1] = kf0[i * 5 + 1];
        posArr[i * 3 + 2] = kf0[i * 5 + 2];
        uvArr[i * 2] = kf0[i * 5 + 3];
        uvArr[i * 2 + 1] = kf0[i * 5 + 4];
      }

      const geo = new THREE.BufferGeometry();
      const posAttr = new THREE.BufferAttribute(posArr, 3);
      posAttr.setUsage(THREE.DynamicDrawUsage);
      const uvAttr = new THREE.BufferAttribute(uvArr, 2);
      uvAttr.setUsage(THREE.DynamicDrawUsage);
      geo.setAttribute('position', posAttr);
      geo.setAttribute('uv', uvAttr);
      geo.setIndex(new THREE.BufferAttribute(def.indices, 1));

      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        opacity: 1,
        blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        fog: false,
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.frustumCulled = false;
      mesh.renderOrder = additive ? 5 : 4;

      const initRotDeg =
        em.rotMin + Math.random() * Math.max(0, em.rotMax - em.rotMin);
      const rotY = ry + (initRotDeg * Math.PI) / 180;

      mesh.position.set(px, py, pz);
      mesh.rotation.y = rotY;
      this.meshGroup.add(mesh);

      this.active3des.push({
        emitter: em,
        def,
        texIdx: finalTex,
        x: px,
        y: py,
        z: pz,
        vx,
        vy,
        vz,
        yaw: ry,
        age: 0,
        life,
        scale,
        scaleRand,
        rotY,
        mesh,
        geo,
        posAttr,
        uvAttr,
        mat,
        tint,
      });
      return;
    }

    if (texIdx < 0) return;
    if (this.activeQuads.length >= MAX_ACTIVE_QUADS) {
      this.activeQuads.shift();
    }

    const initRotDeg =
      em.rotMin + Math.random() * Math.max(0, em.rotMax - em.rotMin);
    this.activeQuads.push({
      emitter: em,
      texIdx,
      x: px,
      y: py,
      z: pz,
      vx,
      vy,
      vz,
      age: 0,
      life,
      scale,
      scaleRand,
      rotZ: (initRotDeg * Math.PI) / 180,
      spinDir: em.rotMax > em.rotMin ? (Math.random() < 0.5 ? 1 : -1) : 1,
      tint,
    });
  }

  public update(dt: number, camera: THREE.Camera): void {
    // 1. Advance scheduled emitters
    for (let i = this.pendingEmitters.length - 1; i >= 0; i--) {
      const pe = this.pendingEmitters[i];
      if (pe.delayLeft > 0) {
        pe.delayLeft -= dt;
        if (pe.delayLeft > 0) continue;
        pe.elapsed += -pe.delayLeft;
        pe.delayLeft = 0;
      } else {
        pe.elapsed += dt;
      }

      const em = pe.emitter;
      const is3de = em.mode === 3 && em.m3deIdx >= 0;
      const rawRate =
        em.rateMin + Math.random() * Math.max(0, em.rateMax - em.rateMin);
      const effectiveRate = is3de
        ? Math.min(10, Math.max(1, rawRate))
        : Math.max(1, rawRate);

      if (em.emitDur <= 0.05) {
        if (!pe.spawnedAny) {
          pe.spawnedAny = true;
          const burst = is3de
            ? 1
            : Math.min(12, Math.max(1, Math.round(effectiveRate * Math.max(0.015, em.emitDur))));
          for (let b = 0; b < burst; b++) {
            this.spawnOneParticle(em, pe.x, pe.y, pe.z, pe.yaw, pe.scale, pe.tint);
          }
        }
        this.pendingEmitters.splice(i, 1);
      } else {
        if (!pe.spawnedAny) {
          pe.spawnedAny = true;
          this.spawnOneParticle(em, pe.x, pe.y, pe.z, pe.yaw, pe.scale, pe.tint);
        }
        pe.emitAccum += dt * effectiveRate;
        const cap = is3de ? 3 : 12;
        let nSpawn = 0;
        while (pe.emitAccum >= 1 && nSpawn < cap) {
          pe.emitAccum -= 1;
          nSpawn++;
          this.spawnOneParticle(em, pe.x, pe.y, pe.z, pe.yaw, pe.scale, pe.tint);
        }
        if (pe.elapsed >= em.emitDur) {
          this.pendingEmitters.splice(i, 1);
        }
      }
    }

    // 2. Camera right/up in worldRoot-local space (X is mirrored)
    const m = camera.matrixWorld.elements;
    const camRx = -m[0];
    const camRy = m[1];
    const camRz = m[2];
    const camUx = -m[4];
    const camUy = m[5];
    const camUz = m[6];

    const hLen = Math.hypot(camRx, camRz) || 1;
    const hRx = camRx / hLen;
    const hRz = camRz / hLen;

    // Clear quad bucket counts
    for (const slot of this.quadBuckets.values()) {
      slot.quads = 0;
    }

    // 3. Update active quad particles & pack into draw buckets
    for (let i = this.activeQuads.length - 1; i >= 0; i--) {
      const qp = this.activeQuads[i];
      qp.age += dt;
      if (qp.age >= qp.life) {
        this.activeQuads.splice(i, 1);
        continue;
      }

      qp.x += qp.vx * dt;
      qp.y += qp.vy * dt;
      qp.z += qp.vz * dt;

      const em = qp.emitter;
      const rotAdd = evalRotRate(em.rots, qp.age);
      qp.rotZ += (em.spin * 0.65 + rotAdd * 0.5) * qp.spinDir * dt;

      const additive = em.blend !== 1;
      const slot = this.getOrCreateBucket(qp.texIdx, additive);
      if (slot.quads >= MAX_BUCKET_QUADS) continue;

      evalColor(em.cols, qp.age, this.tmpCol);
      let cr = clamp01(this.tmpCol[0]);
      let cg = clamp01(this.tmpCol[1]);
      let cb = clamp01(this.tmpCol[2]);
      const ca = clamp01(this.tmpCol[3]);
      if (ca <= 0.005) continue;

      if (qp.tint) {
        cr *= qp.tint[0];
        cg *= qp.tint[1];
        cb *= qp.tint[2];
      }

      const sz = Math.max(0, evalScale(em.scs, qp.age, qp.scaleRand) * qp.scale * 0.5);
      if (sz <= 0.002) continue;

      let bxRx: number;
      let bxRy: number;
      let bxRz: number;
      let bxUx: number;
      let bxUy: number;
      let bxUz: number;

      if (em.mode === 1) {
        // Flat ground XZ quad
        bxRx = 1;
        bxRy = 0;
        bxRz = 0;
        bxUx = 0;
        bxUy = 0;
        bxUz = 1;
      } else if (em.mode === 2) {
        // Upright Y-axis billboard
        bxRx = hRx;
        bxRy = 0;
        bxRz = hRz;
        bxUx = 0;
        bxUy = 1;
        bxUz = 0;
      } else {
        // Camera billboard
        bxRx = camRx;
        bxRy = camRy;
        bxRz = camRz;
        bxUx = camUx;
        bxUy = camUy;
        bxUz = camUz;
      }

      const c = Math.cos(qp.rotZ) * sz;
      const s = Math.sin(qp.rotZ) * sz;
      const ax = bxRx * c + bxUx * s;
      const ay = bxRy * c + bxUy * s;
      const az = bxRz * c + bxUz * s;
      const bx = -bxRx * s + bxUx * c;
      const by = -bxRy * s + bxUy * c;
      const bz = -bxRz * s + bxUz * c;

      const vi = slot.quads * 4;
      const p3 = vi * 3;
      const p2 = vi * 2;
      const p4 = vi * 4;

      slot.posBuf[p3] = qp.x - ax + bx;
      slot.posBuf[p3 + 1] = qp.y - ay + by;
      slot.posBuf[p3 + 2] = qp.z - az + bz;
      slot.posBuf[p3 + 3] = qp.x + ax + bx;
      slot.posBuf[p3 + 4] = qp.y + ay + by;
      slot.posBuf[p3 + 5] = qp.z + az + bz;
      slot.posBuf[p3 + 6] = qp.x + ax - bx;
      slot.posBuf[p3 + 7] = qp.y + ay - by;
      slot.posBuf[p3 + 8] = qp.z + az - bz;
      slot.posBuf[p3 + 9] = qp.x - ax - bx;
      slot.posBuf[p3 + 10] = qp.y - ay - by;
      slot.posBuf[p3 + 11] = qp.z - az - bz;

      slot.uvBuf[p2] = 0;
      slot.uvBuf[p2 + 1] = 0;
      slot.uvBuf[p2 + 2] = 1;
      slot.uvBuf[p2 + 3] = 0;
      slot.uvBuf[p2 + 4] = 1;
      slot.uvBuf[p2 + 5] = 1;
      slot.uvBuf[p2 + 6] = 0;
      slot.uvBuf[p2 + 7] = 1;

      for (let v = 0; v < 4; v++) {
        const o = p4 + v * 4;
        slot.colBuf[o] = cr;
        slot.colBuf[o + 1] = cg;
        slot.colBuf[o + 2] = cb;
        slot.colBuf[o + 3] = ca;
      }

      slot.quads++;
    }

    for (const slot of this.quadBuckets.values()) {
      slot.mesh.visible = slot.quads > 0;
      if (slot.quads > 0) {
        slot.posAttr.needsUpdate = true;
        slot.uvAttr.needsUpdate = true;
        slot.colAttr.needsUpdate = true;
        slot.geo.setDrawRange(0, slot.quads * 6);
      } else {
        slot.geo.setDrawRange(0, 0);
      }
    }

    // 4. Update active morphing .3DE meshes
    for (let i = this.active3des.length - 1; i >= 0; i--) {
      const m3 = this.active3des[i];
      m3.age += dt;
      if (m3.age >= m3.life) {
        this.meshGroup.remove(m3.mesh);
        m3.geo.dispose();
        m3.mat.dispose();
        this.active3des.splice(i, 1);
        continue;
      }

      m3.x += m3.vx * dt;
      m3.y += m3.vy * dt;
      m3.z += m3.vz * dt;
      m3.rotY += m3.emitter.spin * 0.45 * dt;

      const s = Math.max(0.001, evalScale(m3.emitter.scs, m3.age, m3.scaleRand) * m3.scale);
      evalColor(m3.emitter.cols, m3.age, this.tmpCol);
      let cr = clamp01(this.tmpCol[0]);
      let cg = clamp01(this.tmpCol[1]);
      let cb = clamp01(this.tmpCol[2]);
      const ca = clamp01(this.tmpCol[3]);
      if (m3.tint) {
        cr *= m3.tint[0];
        cg *= m3.tint[1];
        cb *= m3.tint[2];
      }

      m3.mesh.position.set(m3.x, m3.y, m3.z);
      m3.mesh.rotation.y = m3.rotY;
      m3.mesh.scale.setScalar(s);
      m3.mat.color.setRGB(cr, cg, cb);
      m3.mat.opacity = ca;
      m3.mesh.visible = ca > 0.005;

      // Interpolate .3DE vertex morph keyframes
      const kfs = m3.def.kfs;
      if (kfs.length > 1) {
        const frame = ((m3.age * 30) % Math.max(1, m3.def.maxKf));
        let k0 = kfs[0];
        let k1 = kfs[kfs.length - 1];
        for (let k = 0; k < kfs.length - 1; k++) {
          if (frame <= kfs[k + 1].frame) {
            k0 = kfs[k];
            k1 = kfs[k + 1];
            break;
          }
        }
        const span = k1.frame - k0.frame;
        const u = span > 0 ? clamp01((frame - k0.frame) / span) : 0;
        const d0 = k0.data;
        const d1 = k1.data;
        const pArr = m3.posAttr.array as Float32Array;
        const uArr = m3.uvAttr.array as Float32Array;
        const vc = m3.def.vc;
        for (let v = 0; v < vc; v++) {
          const j = v * 5;
          pArr[v * 3] = d0[j] + (d1[j] - d0[j]) * u;
          pArr[v * 3 + 1] = d0[j + 1] + (d1[j + 1] - d0[j + 1]) * u;
          pArr[v * 3 + 2] = d0[j + 2] + (d1[j + 2] - d0[j + 2]) * u;
          uArr[v * 2] = d0[j + 3] + (d1[j + 3] - d0[j + 3]) * u;
          uArr[v * 2 + 1] = d0[j + 4] + (d1[j + 4] - d0[j + 4]) * u;
        }
        m3.posAttr.needsUpdate = true;
        m3.uvAttr.needsUpdate = true;
      }
    }
  }

  public dispose(): void {
    this.pendingEmitters.length = 0;
    this.activeQuads.length = 0;
    for (const m3 of this.active3des) {
      this.meshGroup.remove(m3.mesh);
      m3.geo.dispose();
      m3.mat.dispose();
    }
    this.active3des.length = 0;
    for (const slot of this.quadBuckets.values()) {
      this.batchGroup.remove(slot.mesh);
      slot.geo.dispose();
      slot.mat.dispose();
    }
    this.quadBuckets.clear();
    for (const tex of this.textures) {
      tex.dispose();
    }
    this.fallbackTex.dispose();
  }
}

export async function loadEftPack(url = '/shaiya/eft_fx.bin'): Promise<EftRuntimePlayer> {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`No se pudo cargar ${url} (${res.status})`);
  }
  const buf = await res.arrayBuffer();
  const r = new BinaryReader(buf);
  const magic = r.readTag(4);
  if (magic !== 'EFTX') {
    throw new Error(`Magic EFTX inválido en ${url}: ${magic}`);
  }

  const dec = new TextDecoder('utf-8');
  const nTex = r.readUint16();
  const n3de = r.readUint16();
  const nEft = r.readUint16();

  const textures: THREE.DataTexture[] = [];
  for (let i = 0; i < nTex; i++) {
    const kl = r.readUint8();
    r.skip(kl);
    const w = r.readUint16();
    const h = r.readUint16();
    const raw = r.readBytes(w * h * 2);
    textures.push(decodeRgba4444(raw, w, h));
  }

  const meshes3de: Mesh3deDef[] = [];
  for (let i = 0; i < n3de; i++) {
    const kl = r.readUint8();
    const name = dec.decode(r.readBytes(kl));
    const defTexIdx = readInt16(r);
    const vc = r.readUint16();
    const fc = r.readUint16();
    const maxKf = r.readUint16();
    const nKf = r.readUint16();
    const indices = new Uint16Array(fc * 3);
    for (let j = 0; j < fc * 3; j++) {
      indices[j] = r.readUint16();
    }
    const kfs: Mesh3deKf[] = [];
    for (let k = 0; k < nKf; k++) {
      const frame = r.readUint16();
      const data = new Float32Array(vc * 5);
      for (let j = 0; j < vc * 5; j++) {
        data[j] = r.readFloat32();
      }
      kfs.push({ frame, data });
    }
    meshes3de.push({ name, defTexIdx, vc, fc, maxKf, indices, kfs });
  }

  const effects: EftEffectDef[] = [];
  for (let i = 0; i < nEft; i++) {
    const el = r.readUint8();
    const nEmitters = r.readUint16();
    const name = dec.decode(r.readBytes(el));
    const emitters: EftEmitterDef[] = [];

    for (let e = 0; e < nEmitters; e++) {
      const m3deIdx = readInt16(r);
      const mode = r.readInt8();
      const blend = r.readInt8();
      const rotMin = r.readUint16();
      const rotMax = r.readUint16();
      const tc = r.readUint8();
      const texIndices: number[] = [];
      for (let t = 0; t < tc; t++) {
        texIndices.push(r.readUint16());
      }
      const rateMin = r.readFloat32();
      const rateMax = r.readFloat32();
      const lifeMin = r.readFloat32();
      const lifeMax = r.readFloat32();
      const emitDur = r.readFloat32();

      const velSpread: [number, number, number] = [r.readFloat32(), r.readFloat32(), r.readFloat32()];
      const velBias: [number, number, number] = [r.readFloat32(), r.readFloat32(), r.readFloat32()];
      const posOffset: [number, number, number] = [r.readFloat32(), r.readFloat32(), r.readFloat32()];
      const boxMin: [number, number, number] = [r.readFloat32(), r.readFloat32(), r.readFloat32()];
      const boxMax: [number, number, number] = [r.readFloat32(), r.readFloat32(), r.readFloat32()];

      const f37 = r.readFloat32();
      const f39 = r.readFloat32();
      const spin = r.readFloat32();

      const nCols = r.readUint8();
      const nRots = r.readUint8();
      const nScs = r.readUint8();

      let maxKeyTime = 0;
      const cols: EftColorKey[] = [];
      for (let c = 0; c < nCols; c++) {
        const cr = r.readFloat32();
        const cg = r.readFloat32();
        const cb = r.readFloat32();
        const ca = r.readFloat32();
        const ct = r.readFloat32();
        if (ct > maxKeyTime) maxKeyTime = ct;
        cols.push({ r: cr, g: cg, b: cb, a: ca, t: ct });
      }
      const rots: EftRotKey[] = [];
      for (let ro = 0; ro < nRots; ro++) {
        const val = r.readFloat32();
        const rt = r.readFloat32();
        rots.push({ val, t: rt });
      }
      const scs: EftScaleKey[] = [];
      for (let s = 0; s < nScs; s++) {
        const sMin = r.readFloat32();
        const sMax = r.readFloat32();
        const st = r.readFloat32();
        if (st > maxKeyTime) maxKeyTime = st;
        scs.push({ sMin, sMax, t: st });
      }

      emitters.push({
        m3deIdx,
        mode,
        blend,
        rotMin,
        rotMax,
        texIndices,
        rateMin,
        rateMax,
        lifeMin,
        lifeMax,
        emitDur,
        velSpread,
        velBias,
        posOffset,
        boxMin,
        boxMax,
        f37,
        f39,
        spin,
        cols,
        rots,
        scs,
        maxKeyTime,
      });
    }

    const nSeqs = r.readUint8();
    const seqs: { name: string; recs: EftSeqRec[] }[] = [];
    for (let s = 0; s < nSeqs; s++) {
      const sl = r.readUint8();
      const sName = dec.decode(r.readBytes(sl));
      const nRecs = r.readUint16();
      const recs: EftSeqRec[] = [];
      for (let k = 0; k < nRecs; k++) {
        recs.push({
          emitterIdx: r.readUint16(),
          delay: r.readFloat32(),
        });
      }
      seqs.push({ name: sName, recs });
    }
    effects.push({ name, emitters, seqs });
  }

  return new EftRuntimePlayer(textures, meshes3de, effects);
}
