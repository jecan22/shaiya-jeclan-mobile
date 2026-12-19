import * as THREE from 'three';

const SKE = 84;
const MAX_QUADS = 1800;
const MAX_ACTIVE_INSTANCES = 48;

const SKFX_VERT = /* glsl */ `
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

const SKFX_FRAG = /* glsl */ `
precision mediump float;

in vec2 vUv;
in vec4 vCol;
in float vDist;

uniform sampler2D uTex;

out vec4 fragColor;

void main() {
  vec4 t = texture(uTex, vUv);
  float f = clamp((vDist - 160.0) / 100.0, 0.0, 1.0);
  fragColor = vec4(t.rgb * vCol.rgb, t.a * vCol.a * (1.0 - f));
}
`;

// Fallback skill ID mapping for basic/custom active skills not explicitly listed in skill_fx.txt
const SQL_SKILL_ALIAS: Record<number, number> = {
  5: 64,   // Golpe de Mandoble / Tajo de Lanza -> IN_sa_vclash + DA_target_generic
  6: 64,   // Estocada Rápida -> IN_sa_vclash + DA_target_generic
  9: 30,   // Golpe de Escudo -> DA_target_bash
  12: 415, // Disparo de Arco -> freezing_Arrow + impact
  56: 134, // Picadura -> IN_sa_slasher + DA_target_sbomb
  342: 61, // Tajo Desgarrador -> IN_sa_gattack + DA_target_stun
};

interface SkfxInstance {
  first: number;
  cnt: number;
  seed: number;
  x: number;
  y: number;
  z: number;
  cs: number;
  sn: number;
  scale: number;
  t0: number;
  life: number;
}

interface PassBatch {
  mesh: THREE.Mesh;
  geo: THREE.BufferGeometry;
  mat: THREE.ShaderMaterial;
  posAttr: THREE.BufferAttribute;
  uvAttr: THREE.BufferAttribute;
  colAttr: THREE.BufferAttribute;
  posBuf: Float32Array;
  uvBuf: Float32Array;
  colBuf: Float32Array;
  quads: number;
}

function hash01(seed: number, k: number): number {
  let h = (seed * 374761393 + k * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h & 0x7fffffff) / 2147483647.0;
}

function keyA(
  a: Float32Array,
  base: number,
  stride: number,
  nk: number,
  comp: number,
  t: number,
  def: number
): number {
  if (nk <= 0) return def;
  if (nk === 1) return a[base + 1 + comp];
  for (let i = 1; i < nk; i++) {
    const t1 = a[base + i * stride];
    if (t <= t1) {
      const t0 = a[base + (i - 1) * stride];
      const span = t1 - t0;
      const u = span > 1e-5 ? Math.min(1, Math.max(0, (t - t0) / span)) : 0;
      const v0 = a[base + (i - 1) * stride + 1 + comp];
      const v1 = a[base + i * stride + 1 + comp];
      return v0 + (v1 - v0) * u;
    }
  }
  return a[base + (nk - 1) * stride + 1 + comp];
}

function decodeRgba4444Atlas(bytes: Uint8Array, byteOffset: number, w: number, h: number): THREE.DataTexture {
  const rgba = new Uint8Array(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    const p = byteOffset + i * 2;
    const v = bytes[p] | (bytes[p + 1] << 8);
    const o = i * 4;
    rgba[o] = ((v >> 12) & 0xf) * 17;
    rgba[o + 1] = ((v >> 8) & 0xf) * 17;
    rgba[o + 2] = ((v >> 4) & 0xf) * 17;
    rgba[o + 3] = (v & 0xf) * 17;
  }
  const tex = new THREE.DataTexture(rgba, w, h, THREE.RGBAFormat);
  tex.flipY = false;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearFilter;
  tex.colorSpace = THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createPassBatch(
  tex: THREE.DataTexture,
  indices: THREE.BufferAttribute,
  additive: boolean
): PassBatch {
  const posBuf = new Float32Array(MAX_QUADS * 4 * 3);
  const uvBuf = new Float32Array(MAX_QUADS * 4 * 2);
  const colBuf = new Float32Array(MAX_QUADS * 4 * 4);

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
  geo.setIndex(indices);
  geo.setDrawRange(0, 0);

  const mat = new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    vertexShader: SKFX_VERT,
    fragmentShader: SKFX_FRAG,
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
  mesh.renderOrder = additive ? 6 : 5;

  return {
    mesh,
    geo,
    mat,
    posAttr,
    uvAttr,
    colAttr,
    posBuf,
    uvBuf,
    colBuf,
    quads: 0,
  };
}

export interface PlaySkillFxResult {
  castDrawn: boolean;
  impactDrawn: boolean;
}

export class SkfxRuntimePlayer {
  public readonly group = new THREE.Group();

  private readonly tex: THREE.DataTexture;
  private readonly sk: Float32Array;
  private readonly skN: number;
  private readonly aw: number;
  private readonly ah: number;
  private readonly cols: number;
  private readonly cw: number;
  private readonly rh: number;
  private readonly grpFirst: Int32Array[];
  private readonly grpCnt: Uint16Array[];
  private readonly skillMap: Map<number, [number, number, number, number]>;
  private readonly eftNameMap: Map<string, number>;
  private readonly instances: SkfxInstance[] = [];

  private readonly alphaBatch: PassBatch;
  private readonly addBatch: PassBatch;
  private time = 0;
  private seq = 0;

  constructor(
    tex: THREE.DataTexture,
    aw: number,
    ah: number,
    cols: number,
    sk: Float32Array,
    skN: number,
    grpFirst: Int32Array[],
    grpCnt: Uint16Array[],
    skillMap: Map<number, [number, number, number, number]>,
    eftNameMap: Map<string, number>
  ) {
    this.tex = tex;
    this.aw = Math.max(1, aw);
    this.ah = Math.max(1, ah);
    this.cols = Math.max(1, cols);
    const tw = Math.max(1, Math.floor(this.aw / this.cols));
    const rows = Math.max(1, Math.floor(this.ah / tw));
    this.cw = 1 / this.cols;
    this.rh = 1 / rows;

    this.sk = sk;
    this.skN = skN;
    this.grpFirst = grpFirst;
    this.grpCnt = grpCnt;
    this.skillMap = skillMap;
    this.eftNameMap = eftNameMap;

    const indices = new Uint16Array(MAX_QUADS * 6);
    for (let q = 0; q < MAX_QUADS; q++) {
      const v = q * 4;
      const o = q * 6;
      indices[o] = v;
      indices[o + 1] = v + 1;
      indices[o + 2] = v + 2;
      indices[o + 3] = v;
      indices[o + 4] = v + 2;
      indices[o + 5] = v + 3;
    }
    const indexAttr = new THREE.BufferAttribute(indices, 1);

    this.alphaBatch = createPassBatch(this.tex, indexAttr, false);
    this.addBatch = createPassBatch(this.tex, indexAttr, true);
    this.group.add(this.alphaBatch.mesh, this.addBatch.mesh);
  }

  public hasSkill(sqlSkillId?: number): boolean {
    if (sqlSkillId == null) return false;
    return this.skillMap.has(sqlSkillId) || (SQL_SKILL_ALIAS[sqlSkillId] != null && this.skillMap.has(SQL_SKILL_ALIAS[sqlSkillId]));
  }

  public hasEffectName(name?: string): boolean {
    if (!name) return false;
    const key = name.trim().toLowerCase().replace(/\.eft$/i, '');
    const effIdx = this.eftNameMap.get(key);
    if (effIdx == null || effIdx < 0 || effIdx >= this.grpCnt.length) return false;
    const cntArr = this.grpCnt[effIdx];
    if (!cntArr) return false;
    for (let i = 0; i < cntArr.length; i++) {
      if (cntArr[i] > 0) return true;
    }
    return false;
  }

  public playEffectByName(
    name: string | undefined,
    pos: { x: number; y: number; z: number } | null,
    yaw = 0,
    groupIdx = -1,
    delaySec = 0,
    scale = 1
  ): boolean {
    if (this.skN === 0 || !name || !pos) return false;
    const key = name.trim().toLowerCase().replace(/\.eft$/i, '');
    const effIdx = this.eftNameMap.get(key);
    if (effIdx == null || effIdx < 0 || effIdx >= this.grpCnt.length) return false;
    const cntArr = this.grpCnt[effIdx];
    if (!cntArr || cntArr.length === 0) return false;

    let chosen = groupIdx >= 0 ? Math.min(groupIdx, cntArr.length - 1) : cntArr.length - 1;
    if (cntArr[chosen] <= 0) {
      chosen = -1;
      for (let i = cntArr.length - 1; i >= 0; i--) {
        if (cntArr[i] > 0) {
          chosen = i;
          break;
        }
      }
      if (chosen < 0) return false;
    }
    return this.spawnGroup(effIdx, chosen, pos.x, pos.y, pos.z, yaw, Math.max(0, delaySec), scale);
  }

  public playSkillFx(
    sqlSkillId: number | undefined,
    level: number,
    casterPos: { x: number; y: number; z: number } | null,
    targetPos: { x: number; y: number; z: number } | null,
    impactDelaySec = 0
  ): PlaySkillFxResult {
    if (this.skN === 0 || sqlSkillId == null) {
      return { castDrawn: false, impactDrawn: false };
    }
    const resolvedId = this.skillMap.has(sqlSkillId)
      ? sqlSkillId
      : SQL_SKILL_ALIAS[sqlSkillId];
    if (resolvedId == null) {
      return { castDrawn: false, impactDrawn: false };
    }
    const s = this.skillMap.get(resolvedId);
    if (!s) {
      return { castDrawn: false, impactDrawn: false };
    }

    const g = Math.max(0, level - 1);
    const tp = targetPos ?? casterPos;
    let yaw = 0;
    if (casterPos && targetPos && targetPos !== casterPos) {
      yaw = Math.atan2(targetPos.x - casterPos.x, targetPos.z - casterPos.z);
    }

    const castDrawn =
      casterPos !== null &&
      this.spawnGroup(s[1], g, casterPos.x, casterPos.y, casterPos.z, yaw, 0);
    const impDrawn =
      tp !== null &&
      this.spawnGroup(s[2], g, tp.x, tp.y, tp.z, yaw, Math.max(0, impactDelaySec));
    const extDrawn =
      tp !== null &&
      this.spawnGroup(s[3], g, tp.x, tp.y, tp.z, yaw, Math.max(0, impactDelaySec));

    return {
      castDrawn,
      impactDrawn: impDrawn || extDrawn,
    };
  }

  private spawnGroup(
    effIdx: number,
    groupIdx: number,
    x: number,
    y: number,
    z: number,
    yaw: number,
    delaySec: number,
    scale = 1
  ): boolean {
    if (effIdx < 0 || effIdx >= this.grpFirst.length) return false;
    const firstArr = this.grpFirst[effIdx];
    const cntArr = this.grpCnt[effIdx];
    if (!firstArr || firstArr.length === 0) return false;

    const g = Math.min(groupIdx, firstArr.length - 1);
    const first = firstArr[g];
    const cnt = cntArr[g];
    if (cnt <= 0 || (first + cnt) * SKE > this.sk.length) return false;

    let life = 0.4;
    for (let e = first; e < first + cnt; e++) {
      const q = e * SKE;
      if ((this.sk[q + 23] | 0) <= 0) continue;
      const loop = ((this.sk[q + 21] | 0) & 1) !== 0;
      life = Math.max(life, this.sk[q + 18] + (loop ? 2.2 : this.sk[q + 17]) + 0.15);
    }

    if (this.instances.length >= MAX_ACTIVE_INSTANCES) {
      this.instances.shift();
    }
    this.instances.push({
      first,
      cnt,
      seed: ++this.seq,
      x,
      y,
      z,
      cs: Math.cos(yaw),
      sn: Math.sin(yaw),
      scale: Math.max(0.2, scale),
      t0: this.time + delaySec,
      life: Math.min(6.0, life),
    });
    return true;
  }

  public update(dt: number, camera: THREE.Camera): void {
    this.time += dt;

    if (this.instances.length === 0) {
      if (this.alphaBatch.quads > 0) {
        this.alphaBatch.quads = 0;
        this.alphaBatch.geo.setDrawRange(0, 0);
      }
      if (this.addBatch.quads > 0) {
        this.addBatch.quads = 0;
        this.addBatch.geo.setDrawRange(0, 0);
      }
      return;
    }

    // Camera right/up converted from Three.js world space to worldRoot-local space (x is negated)
    const m = camera.matrixWorld.elements;
    const rx = -m[0];
    const ry = m[1];
    const rz = m[2];
    const ux = -m[4];
    const uy = m[5];
    const uz = m[6];

    this.alphaBatch.quads = 0;
    this.addBatch.quads = 0;

    for (let i = this.instances.length - 1; i >= 0; i--) {
      const si = this.instances[i];
      const age = this.time - si.t0;
      if (age > si.life) {
        this.instances.splice(i, 1);
        continue;
      }
      if (age < 0) continue;

      for (let e = si.first; e < si.first + si.cnt; e++) {
        const q = e * SKE;
        const flags = this.sk[q + 21] | 0;
        const additive = (flags & 2) !== 0;
        const batch = additive ? this.addBatch : this.alphaBatch;
        if (batch.quads >= MAX_QUADS - 12) continue;

        const fd = this.sk[q + 16];
        const dur = this.sk[q + 17];
        const clock = age - this.sk[q + 18];
        if (clock < 0) continue;

        const loop = (flags & 1) !== 0;
        if (!loop && clock > dur) continue;

        const t = dur > 1e-4 ? clock % dur : 0;
        const nbb = Math.min(6, Math.max(1, this.sk[q + 22] | 0));
        const nf = this.sk[q + 23] | 0;
        const nc = this.sk[q + 24] | 0;
        const no = this.sk[q + 25] | 0;
        if (nf <= 0) continue;

        const cr = keyA(this.sk, q + 42, 5, nc, 0, t, 1);
        const cg = keyA(this.sk, q + 42, 5, nc, 1, t, 1);
        const cb = keyA(this.sk, q + 42, 5, nc, 2, t, 1);
        const ca = keyA(this.sk, q + 42, 5, nc, 3, t, 1);
        const al = ca * keyA(this.sk, q + 72, 2, no, 0, t, 1);
        if (al <= 0.004) continue;

        let fr = fd > 1e-4 ? Math.floor(clock / fd) : 0;
        fr = loop ? ((fr % nf) + nf) % nf : Math.min(fr, nf - 1);
        const tile = this.sk[q + 26 + fr] | 0;

        const size = this.sk[q + 12] * 0.5;
        const wsc = this.sk[q + 13];
        const hsc = this.sk[q + 14];
        const bob = this.sk[q + 15];
        const bobY = bob > 0 ? Math.sin(clock * 2) * bob * 0.15 : 0;
        const rotOn = (flags & 4) !== 0;
        const rotRnd = (flags & 8) !== 0;
        const rmin = this.sk[q + 19];
        const rmax = this.sk[q + 20];
        const hs = e + si.seed * 31;

        for (let bI = 0; bI < nbb && batch.quads < MAX_QUADS; bI++) {
          const ph = hash01(hs, bI * 7 + 1) * 6.2832;
          const jx = (hash01(hs, bI * 7 + 2) * 2 - 1) * this.sk[q + 9];
          const jy = (hash01(hs, bI * 7 + 3) * 2 - 1) * this.sk[q + 10] * 0.5;
          const jz = (hash01(hs, bI * 7 + 4) * 2 - 1) * this.sk[q + 11];
          const bs = Math.min(1.8, Math.max(0.6, 0.75 + hash01(hs, bI * 7 + 5) * 0.55));

          const lx =
            this.sk[q] +
            jx +
            this.sk[q + 3] * t +
            Math.sin(clock * 5.1 + ph) * this.sk[q + 6] * 0.08;
          const ly =
            this.sk[q + 1] +
            jy +
            this.sk[q + 4] * t +
            Math.sin(clock * 4.2 + ph) * this.sk[q + 7] * 0.08 +
            bobY;
          const lz =
            this.sk[q + 2] +
            jz +
            this.sk[q + 5] * t +
            Math.cos(clock * 4.7 + ph) * this.sk[q + 8] * 0.08;

          const px = si.x + (lx * si.cs + lz * si.sn) * si.scale;
          const py = si.y + ly * si.scale;
          const pz = si.z + (-lx * si.sn + lz * si.cs) * si.scale;

          let ang = 0;
          if (rotOn) {
            let sp = rotRnd ? rmin + (rmax - rmin) * hash01(hs, bI * 7 + 6) : rmin;
            sp = Math.max(-720, Math.min(720, sp)) * 0.0174533;
            ang = hash01(hs, bI * 7 + 7) * 6.2832 + sp * clock;
          }

          const w = size * bs * wsc * si.scale;
          const h = size * bs * hsc * si.scale;
          const c = Math.cos(ang);
          const s = Math.sin(ang);
          const ax = (rx * c + ux * s) * w;
          const ay = (ry * c + uy * s) * w;
          const az = (rz * c + uz * s) * w;
          const bx = (-rx * s + ux * c) * h;
          const by = (-ry * s + uy * c) * h;
          const bz = (-rz * s + uz * c) * h;

          this.emitQuad(batch, px, py, pz, ax, ay, az, bx, by, bz, tile, cr, cg, cb, al);
        }
      }
    }

    this.flushBatch(this.alphaBatch);
    this.flushBatch(this.addBatch);
  }

  private flushBatch(batch: PassBatch): void {
    if (batch.quads > 0) {
      batch.posAttr.needsUpdate = true;
      batch.uvAttr.needsUpdate = true;
      batch.colAttr.needsUpdate = true;
    }
    batch.geo.setDrawRange(0, batch.quads * 6);
  }

  private emitQuad(
    batch: PassBatch,
    cx: number, cy: number, cz: number,
    rx: number, ry: number, rz: number,
    ux: number, uy: number, uz: number,
    tile: number,
    cr: number, cg: number, cb: number, ca: number
  ): void {
    if (batch.quads >= MAX_QUADS) return;
    const col = tile % this.cols;
    const row = Math.floor(tile / this.cols);
    const u0 = (col + 0.01) * this.cw;
    const u1 = (col + 0.99) * this.cw;
    const v0 = (row + 0.01) * this.rh;
    const v1 = (row + 0.99) * this.rh;

    const vi = batch.quads * 4;
    this.putVert(batch, vi, cx - rx + ux, cy - ry + uy, cz - rz + uz, u0, v0, cr, cg, cb, ca);
    this.putVert(batch, vi + 1, cx + rx + ux, cy + ry + uy, cz + rz + uz, u1, v0, cr, cg, cb, ca);
    this.putVert(batch, vi + 2, cx + rx - ux, cy + ry - uy, cz + rz - uz, u1, v1, cr, cg, cb, ca);
    this.putVert(batch, vi + 3, cx - rx - ux, cy - ry - uy, cz - rz - uz, u0, v1, cr, cg, cb, ca);
    batch.quads++;
  }

  private putVert(
    batch: PassBatch,
    idx: number,
    x: number, y: number, z: number,
    u: number, v: number,
    r: number, g: number, b: number, a: number
  ): void {
    const p3 = idx * 3;
    batch.posBuf[p3] = x;
    batch.posBuf[p3 + 1] = y;
    batch.posBuf[p3 + 2] = z;
    const p2 = idx * 2;
    batch.uvBuf[p2] = u;
    batch.uvBuf[p2 + 1] = v;
    const p4 = idx * 4;
    batch.colBuf[p4] = r;
    batch.colBuf[p4 + 1] = g;
    batch.colBuf[p4 + 2] = b;
    batch.colBuf[p4 + 3] = a;
  }

  public clearInstances(): void {
    this.instances.length = 0;
    this.alphaBatch.quads = 0;
    this.addBatch.quads = 0;
    this.alphaBatch.geo.setDrawRange(0, 0);
    this.addBatch.geo.setDrawRange(0, 0);
  }

  public dispose(): void {
    this.alphaBatch.geo.dispose();
    this.alphaBatch.mat.dispose();
    this.addBatch.geo.dispose();
    this.addBatch.mat.dispose();
    this.tex.dispose();
  }
}

export async function loadSkfxPack(
  binUrl = '/shaiya/skfx.bin',
  txtUrl = '/shaiya/skill_fx.txt'
): Promise<SkfxRuntimePlayer> {
  const [binRes, txtRes] = await Promise.all([fetch(binUrl), fetch(txtUrl)]);
  if (!binRes.ok || !txtRes.ok) {
    throw new Error(`No se pudo cargar SKFX (${binRes.status}/${txtRes.status})`);
  }
  const [buf, txt] = await Promise.all([binRes.arrayBuffer(), txtRes.text()]);
  const bytes = new Uint8Array(buf);
  const dv = new DataView(buf);

  if (
    buf.byteLength < 16 ||
    bytes[0] !== 0x53 || // 'S'
    bytes[1] !== 0x4b || // 'K'
    bytes[2] !== 0x46 || // 'F'
    bytes[3] !== 0x31    // '1'
  ) {
    throw new Error('Cabecera SKF1 inválida');
  }

  let o = 4;
  const aw = dv.getUint16(o, true);
  const ah = dv.getUint16(o + 2, true);
  const cols = Math.max(1, dv.getUint16(o + 6, true));
  o += 8;

  const texBytes = aw * ah * 2;
  const tex = decodeRgba4444Atlas(bytes, o, aw, ah);
  o += texBytes;

  const cnt = dv.getInt32(o, true);
  o += 4;

  const sk = new Float32Array(cnt * SKE);
  for (let i = 0; i < cnt; i++) {
    const q = i * SKE;
    for (let k = 0; k < 12; k++) {
      sk[q + k] = dv.getFloat32(o + k * 4, true);
    }
    for (let k = 0; k < 9; k++) {
      sk[q + 12 + k] = dv.getFloat32(o + 48 + k * 4, true);
    }
    let p = o + 48 + 40;
    sk[q + 21] = bytes[p];
    sk[q + 22] = bytes[p + 1];
    sk[q + 23] = bytes[p + 2];
    sk[q + 24] = bytes[p + 3];
    sk[q + 25] = bytes[p + 4];
    p += 8;
    for (let k = 0; k < 16; k++) {
      sk[q + 26 + k] = dv.getUint16(p + k * 2, true);
    }
    p += 32;
    for (let k = 0; k < 30; k++) {
      sk[q + 42 + k] = dv.getFloat32(p + k * 4, true);
    }
    p += 120;
    for (let k = 0; k < 12; k++) {
      sk[q + 72 + k] = dv.getFloat32(p + k * 4, true);
    }
    o += 296;
  }

  const ne = dv.getUint16(o, true);
  o += 2;
  const grpFirst: Int32Array[] = new Array(ne);
  const grpCnt: Uint16Array[] = new Array(ne);
  for (let e = 0; e < ne; e++) {
    const ng = dv.getUint16(o, true);
    o += 2;
    const fArr = new Int32Array(ng);
    const cArr = new Uint16Array(ng);
    for (let g = 0; g < ng; g++) {
      fArr[g] = dv.getInt32(o, true);
      cArr[g] = dv.getUint16(o + 4, true);
      o += 8;
    }
    grpFirst[e] = fArr;
    grpCnt[e] = cArr;
  }

  const skillMap = new Map<number, [number, number, number, number]>();
  const eftNameMap = new Map<string, number>();
  for (const rawLine of txt.split(/\r?\n/)) {
    if (rawLine.startsWith('E ')) {
      const f = rawLine.trim().split(/\s+/);
      if (f.length >= 3) {
        const idx = Number.parseInt(f[1], 10);
        const key = f[2].trim().toLowerCase().replace(/\.eft$/i, '');
        if (Number.isFinite(idx) && key) {
          eftNameMap.set(key, idx);
        }
      }
      continue;
    }
    if (!rawLine.startsWith('S ')) continue;
    const f = rawLine.trim().split(/\s+/);
    if (f.length < 6) continue;
    const id = Number.parseInt(f[1], 10);
    const mode = Number.parseInt(f[2], 10);
    const castEft = Number.parseInt(f[3], 10);
    const impEft = Number.parseInt(f[4], 10);
    const extEft = Number.parseInt(f[5], 10);
    if (Number.isFinite(id)) {
      skillMap.set(id, [mode, castEft, impEft, extEft]);
    }
  }

  return new SkfxRuntimePlayer(tex, aw, ah, cols, sk, cnt, grpFirst, grpCnt, skillMap, eftNameMap);
}
