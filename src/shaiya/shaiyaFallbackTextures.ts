import * as THREE from 'three';
import { BinaryReader, DecodedTexture, float16ToFloat32, readShaiya16Texture } from './binUtils';

export interface StxDetailPack {
  dSize: number;
  dCount: number;
  detailBytes: Uint8Array;
  tiles: number[];
  avgRgb: [number, number, number][];
}

const stxPackCache = new Map<number, Promise<StxDetailPack | null>>();
const dunTexCache = new Map<number, Promise<DecodedTexture[]>>();

/**
 * Picks a real Shaiya field texture pack donor (`terrain_tex_<id>.bin`) matching the biome of an invented field map.
 */
export function pickDonorFieldId(mapId: number): number {
  switch (mapId) {
    case 59:
    case 35:
      return 35; // Apulune (Light Sanctuary / Stone & Meadow)
    case 61:
    case 36:
      return 36; // Iris (Fury Capital / Twilight Stone & Grass)
    case 34:
    case 70:
    case 108:
    case 129:
      return 70; // Kanos Illium (Celestial Ruins)
    case 81:
    case 45:
    case 46:
    case 128:
      return 45; // Deep Desert
    case 80:
    case 109:
    case 47:
      return 47; // Stable Erde (Jungle)
    case 74:
    case 93:
    case 50:
    case 64:
      return 50; // Oblivion Insula (Volcanic/Crystal Island)
    case 95:
    case 105:
    case 20:
    case 29:
    case 44:
      return 29; // Adeurian / Fury Highlands
    case 92:
    case 94:
    case 102:
    case 18:
      return 18; // Proelium / Forest Meadow
    case 103:
    case 30:
      return 30; // Cantabilian
    case 104:
    case 0:
      return 0; // D-Water Borderland
    case 127:
    case 75:
      return 75; // Pantanasa Coast
    case 203:
      return 35;
    default:
      return mapId % 2 === 0 ? 18 : 28;
  }
}

/**
 * Picks a real Shaiya dungeon texture donor (`dungeon_<id>.bin`) matching the architectural theme.
 */
export function pickDonorDungeonId(mapId: number): number {
  if ([34, 59, 61].includes(mapId)) return 73; // Sacred Temple / Santuario de Jqwust
  if ([33, 48, 49, 53, 62, 65, 66, 67, 79, 106, 107, 117, 118].includes(mapId)) {
    return 54; // Royal Marble / Guild Hall / Caelum
  }
  if ([7, 13, 16, 17, 21, 22, 23, 71, 77, 78, 84, 85].includes(mapId)) {
    return 58; // Dark Volcanic / Chamber of Kimuraku
  }
  if ([38].includes(mapId)) {
    return 41; // Ice / Crystalline Prison Stone
  }
  if ([3, 4, 26, 27, 31, 32].includes(mapId)) {
    return 4; // Kalamus House
  }
  if ([5, 6, 8, 9, 10, 11, 12, 14, 15, 24, 37, 55, 56, 57, 63, 72, 82, 86, 87, 88, 89].includes(mapId)) {
    return 83; // Cornwell Ancient Ruins
  }
  return 42; // Black Market / Stone & Wood
}

/**
 * Loads and caches 8 real Shaiya STX1 detail layers + biome tint averages from `/shaiya/terrain_tex_<donorId>.bin`.
 */
export function loadStxDetailPack(donorId: number): Promise<StxDetailPack | null> {
  const existing = stxPackCache.get(donorId);
  if (existing) return existing;

  const task = (async (): Promise<StxDetailPack | null> => {
    try {
      const res = await fetch(`/shaiya/terrain_tex_${donorId}.bin`);
      const ct = res.headers.get('content-type')?.toLowerCase() ?? '';
      if (!res.ok || ct.includes('text/html')) return null;
      const buf = await res.arrayBuffer();
      if (buf.byteLength < 64) return null;

      const r = new BinaryReader(buf);
      if (r.readTag(4) !== 'STX1') return null;

      const dSize = r.readInt32();
      const dCount = r.readInt32();
      const aSize = r.readInt32();
      const aCount = r.readInt32();
      r.readInt32(); // lSize
      const tiles: number[] = [];
      for (let i = 0; i < 8; i++) tiles.push(r.readFloat32());

      const detailLen = dSize * dSize * 4 * dCount;
      const detailBytes = new Uint8Array(buf.slice(r.offset, r.offset + detailLen));
      r.skip(detailLen);

      const alphaLen = aSize * aSize * 4 * aCount;
      const alphaBytes = new Uint8Array(buf, r.offset, alphaLen);

      // Compute weighted average RGB color per layer from the real biome alpha map
      const avgRgb: [number, number, number][] = [];
      const stride = aSize * aSize * 4;
      for (let l = 0; l < dCount; l++) {
        let sr = 0, sg = 0, sb = 0, sw = 0;
        const base = l * stride;
        const step = Math.max(1, Math.floor((aSize * aSize) / 512));
        for (let p = 0; p < aSize * aSize; p += step) {
          const idx = base + p * 4;
          const w = alphaBytes[idx + 3] / 255;
          if (w > 0.02) {
            sr += alphaBytes[idx] * w;
            sg += alphaBytes[idx + 1] * w;
            sb += alphaBytes[idx + 2] * w;
            sw += w;
          }
        }
        if (sw > 0.01) {
          avgRgb.push([
            Math.round(sr / sw),
            Math.round(sg / sw),
            Math.round(sb / sw),
          ]);
        } else {
          avgRgb.push([110, 120, 95]);
        }
      }

      return { dSize, dCount, detailBytes, tiles, avgRgb };
    } catch {
      return null;
    }
  })();

  stxPackCache.set(donorId, task);
  return task;
}

/**
 * Builds a single tileable DataTexture from an STX1 detail layer blended with a tint RGB (using Shaiya's 2 * base * detail formula).
 */
export function createTintedStxTexture(
  pack: StxDetailPack,
  layerIndex: number,
  tintRgb?: [number, number, number],
  repeatX = 1,
  repeatY = 1
): THREE.DataTexture {
  const l = Math.max(0, Math.min(pack.dCount - 1, layerIndex));
  const sz = pack.dSize;
  const srcOff = l * sz * sz * 4;
  const tint = tintRgb ?? pack.avgRgb[l] ?? [128, 128, 128];
  const tr = tint[0] / 255;
  const tg = tint[1] / 255;
  const tb = tint[2] / 255;

  const rgba = new Uint8Array(sz * sz * 4);
  for (let i = 0; i < sz * sz; i++) {
    const s = srcOff + i * 4;
    const o = i * 4;
    rgba[o] = Math.min(255, Math.round(2 * tr * pack.detailBytes[s]));
    rgba[o + 1] = Math.min(255, Math.round(2 * tg * pack.detailBytes[s + 1]));
    rgba[o + 2] = Math.min(255, Math.round(2 * tb * pack.detailBytes[s + 2]));
    rgba[o + 3] = 255;
  }

  const tex = new THREE.DataTexture(rgba, sz, sz, THREE.RGBAFormat);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Extracts and caches real 256x256 architectural textures from a DUN1 file header without building its meshes.
 */
export function loadDungeonTexturePack(donorId: number): Promise<DecodedTexture[]> {
  const existing = dunTexCache.get(donorId);
  if (existing) return existing;

  const task = (async (): Promise<DecodedTexture[]> => {
    try {
      const res = await fetch(`/shaiya/dungeon_${donorId}.bin`);
      const ct = res.headers.get('content-type')?.toLowerCase() ?? '';
      if (!res.ok || ct.includes('text/html')) return [];
      const buf = await res.arrayBuffer();
      if (buf.byteLength < 36) return [];

      const r = new BinaryReader(buf);
      if (r.readTag(4) !== 'DUN1') return [];
      r.skip(24); // bmin + bmax
      const nt = r.readInt32();
      const out: DecodedTexture[] = [];
      for (let i = 0; i < nt; i++) {
        const dt = readShaiya16Texture(r, THREE.RepeatWrapping, true);
        if (dt) out.push(dt);
      }
      return out;
    } catch {
      return [];
    }
  })();

  dunTexCache.set(donorId, task);
  return task;
}

export interface PropScatterPlacement {
  x: number;
  y: number;
  z: number;
  yaw: number;
  scale: number;
  variant: number;
}

export interface DonorPropsHandle {
  group: THREE.Group;
  dispose: () => void;
}

/**
 * Loads compact real Shaiya 3D models (foliage, rocks, pillars, lanterns) from an existing OBJ2 file
 * and places them as instanced meshes at the provided world coordinates.
 */
export async function scatterDonorObjProps(
  donorObjUrl: string,
  placements: PropScatterPlacement[],
  fogColor: THREE.Color,
  opts?: { maxRadius?: number; maxModels?: number; cutoutOnly?: boolean }
): Promise<DonorPropsHandle> {
  const empty: DonorPropsHandle = { group: new THREE.Group(), dispose: () => {} };
  if (placements.length === 0) return empty;

  try {
    const res = await fetch(donorObjUrl);
    const ct = res.headers.get('content-type')?.toLowerCase() ?? '';
    if (!res.ok || ct.includes('text/html')) return empty;
    const buf = await res.arrayBuffer();
    if (buf.byteLength < 16) return empty;

    const r = new BinaryReader(buf);
    if (r.readTag(4) !== 'OBJ2') return empty;

    const nt = r.readInt32();
    const textures: (DecodedTexture | null)[] = [];
    for (let i = 0; i < nt; i++) {
      textures.push(readShaiya16Texture(r, THREE.RepeatWrapping));
    }

    const nm = r.readInt32();
    const maxRadius = opts?.maxRadius ?? 22;
    const maxModels = opts?.maxModels ?? 10;

    interface Sub {
      geometry: THREE.BufferGeometry;
      texIndex: number;
    }
    const candidates: { radius: number; subs: Sub[]; score: number }[] = [];

    for (let m = 0; m < nm; m++) {
      const radius = r.readFloat32();
      const nsub = r.readInt32();

      let minY = Infinity;
      let maxY = -Infinity;
      let hasCutout = false;
      let totalVerts = 0;
      const subs: Sub[] = [];
      const keep = radius >= 1.2 && radius <= maxRadius && nsub > 0;

      for (let s = 0; s < nsub; s++) {
        const texIdx = r.readInt32();
        const nv = r.readInt32();
        const ni = r.readInt32();
        totalVerts += nv;

        if (!keep) {
          r.skip(nv * 20 + ni * 2);
          continue;
        }

        const dt = texIdx >= 0 && texIdx < nt ? textures[texIdx] : null;
        if (dt?.cutout) hasCutout = true;

        const pos = new Float32Array(nv * 3);
        const norm = new Float32Array(nv * 3);
        const uv = new Float32Array(nv * 2);

        for (let i = 0; i < nv; i++) {
          const vx = r.readFloat32();
          const vy = r.readFloat32();
          const vz = r.readFloat32();
          if (vy < minY) minY = vy;
          if (vy > maxY) maxY = vy;
          pos[i * 3] = vx;
          pos[i * 3 + 1] = vy;
          pos[i * 3 + 2] = vz;
          norm[i * 3] = r.readInt8() / 127;
          norm[i * 3 + 1] = r.readInt8() / 127;
          norm[i * 3 + 2] = r.readInt8() / 127;
          r.skip(1);
          uv[i * 2] = float16ToFloat32(r.readUint16());
          uv[i * 2 + 1] = float16ToFloat32(r.readUint16());
        }

        const idx = new Uint16Array(ni);
        for (let i = 0; i < ni; i++) idx[i] = r.readUint16();

        const geom = new THREE.BufferGeometry();
        geom.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        geom.setAttribute('normal', new THREE.BufferAttribute(norm, 3));
        geom.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
        geom.setIndex(new THREE.BufferAttribute(idx, 1));
        geom.computeBoundingSphere();

        subs.push({
          geometry: geom,
          texIndex: texIdx >= 0 && texIdx < nt ? texIdx : -1,
        });
      }

      if (keep && subs.length > 0 && minY > -2.5 && maxY > 1.2 && totalVerts <= 4500) {
        if (!opts?.cutoutOnly || hasCutout) {
          candidates.push({
            radius,
            subs,
            score: (hasCutout ? 100 : 0) + Math.min(30, maxY - minY),
          });
        } else {
          for (const s of subs) s.geometry.dispose();
        }
      } else {
        for (const s of subs) s.geometry.dispose();
      }
    }

    if (candidates.length === 0) {
      for (const dt of textures) dt?.texture.dispose();
      return empty;
    }

    candidates.sort((a, b) => b.score - a.score);
    const chosen = candidates.slice(0, maxModels);
    for (let i = maxModels; i < candidates.length; i++) {
      for (const s of candidates[i].subs) s.geometry.dispose();
    }

    const vertShader = /* glsl */ `
      out vec2 vUv;
      out float vLight;
      out float vDist;
      void main() {
        #ifdef USE_INSTANCING
          mat4 instM = instanceMatrix;
        #else
          mat4 instM = mat4(1.0);
        #endif
        vec4 wp = instM * vec4(position, 1.0);
        vec4 mvPos = modelViewMatrix * wp;
        gl_Position = projectionMatrix * mvPos;
        vec3 n = normalize(mat3(instM) * normal);
        vLight = 0.58 + 0.42 * abs(dot(n, normalize(vec3(-0.4, 0.85, 0.35))));
        vUv = uv;
        vDist = -mvPos.z;
      }
    `;
    const fragShader = /* glsl */ `
      precision mediump float;
      in vec2 vUv;
      in float vLight;
      in float vDist;
      uniform sampler2D uTex;
      uniform float uUseTex;
      uniform float uCut;
      uniform vec3 uFog;
      out vec4 fragColor;
      void main() {
        vec4 c = uUseTex > 0.5 ? texture(uTex, vUv) : vec4(0.55, 0.53, 0.48, 1.0);
        if (c.a < uCut) discard;
        float f = clamp((vDist - 300.0) / 1100.0, 0.0, 1.0);
        fragColor = vec4(mix(c.rgb * vLight, uFog, f * f), 1.0);
      }
    `;

    const fallbackTex = new THREE.DataTexture(new Uint8Array([150, 146, 138, 255]), 1, 1, THREE.RGBAFormat);
    fallbackTex.needsUpdate = true;
    const matCache = new Map<number, THREE.ShaderMaterial>();
    const getMat = (texIdx: number): THREE.ShaderMaterial => {
      const hit = matCache.get(texIdx);
      if (hit) return hit;
      const dt = texIdx >= 0 ? textures[texIdx] : null;
      const mat = new THREE.ShaderMaterial({
        glslVersion: THREE.GLSL3,
        vertexShader: vertShader,
        fragmentShader: fragShader,
        side: THREE.DoubleSide,
        uniforms: {
          uTex: { value: dt ? dt.texture : fallbackTex },
          uUseTex: { value: dt ? 1.0 : 0.0 },
          uCut: { value: dt && dt.cutout ? 0.34 : 0.0 },
          uFog: { value: fogColor },
        },
      });
      matCache.set(texIdx, mat);
      return mat;
    };

    const grouped: PropScatterPlacement[][] = chosen.map(() => []);
    for (const p of placements) {
      grouped[Math.abs(p.variant) % chosen.length].push(p);
    }

    const group = new THREE.Group();
    const instMeshes: THREE.InstancedMesh[] = [];
    const dummy = new THREE.Object3D();

    for (let ci = 0; ci < chosen.length; ci++) {
      const list = grouped[ci];
      if (list.length === 0) continue;
      for (const sub of chosen[ci].subs) {
        const im = new THREE.InstancedMesh(sub.geometry, getMat(sub.texIndex), list.length);
        im.frustumCulled = false;
        for (let k = 0; k < list.length; k++) {
          const p = list[k];
          dummy.position.set(p.x, p.y, p.z);
          dummy.rotation.set(0, p.yaw, 0);
          dummy.scale.setScalar(p.scale);
          dummy.updateMatrix();
          im.setMatrixAt(k, dummy.matrix);
        }
        im.instanceMatrix.needsUpdate = true;
        instMeshes.push(im);
        group.add(im);
      }
    }

    return {
      group,
      dispose: () => {
        for (const im of instMeshes) im.dispose();
        for (const c of chosen) for (const s of c.subs) s.geometry.dispose();
        for (const m of matCache.values()) m.dispose();
        for (const dt of textures) dt?.texture.dispose();
        fallbackTex.dispose();
      },
    };
  } catch {
    return empty;
  }
}
