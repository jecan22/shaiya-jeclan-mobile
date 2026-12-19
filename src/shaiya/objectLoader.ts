import * as THREE from 'three';
import { BinaryReader, DecodedTexture, float16ToFloat32, readShaiya16Texture } from './binUtils';
import { PropScatterPlacement, scatterDonorObjProps } from './shaiyaFallbackTextures';

const FIELD_OBJ_ALIASES: Record<number, number> = {
  102: 18, // Proelium Frontier BZ -> Proelium Frontier
  103: 30, // Cantabilian BZ -> Cantabilian
  74: 50,  // Isla del Olvido (Alt) -> Isla del Olvido
};

export interface ObjectFallbackOptions {
  mapId: number;
  isField: boolean;
  hHalf: number;
  sampleGroundY: (x: number, z: number) => number;
  minGroundY?: number;
  avoidPoints?: { x: number; z: number }[];
}

export interface ShaiyaObjectsWorld {
  group: THREE.Group;
  totalInstances: number;
  getSurfaceY: (x: number, z: number, terrainY: number, refY?: number) => number;
  updateVisibility: (playerX: number, playerZ: number, force?: boolean) => void;
  dispose: () => void;
}

const OBJ_VERT = /* glsl */ `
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
  vLight = 0.55 + 0.45 * abs(dot(n, normalize(vec3(-0.45, 0.80, 0.35))));
  vUv = uv;
  vDist = -mvPos.z;
}
`;

const OBJ_FRAG = /* glsl */ `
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
  vec4 c = uUseTex > 0.5 ? texture(uTex, vUv) : vec4(0.62, 0.60, 0.56, 1.0);
  if (c.a < uCut) discard;
  float f = clamp((vDist - 350.0) / 1400.0, 0.0, 1.0);
  fragColor = vec4(mix(c.rgb * vLight, uFog, f * f), 1.0);
}
`;

interface SubmeshData {
  geometry: THREE.BufferGeometry;
  texIndex: number;
}

interface ModelBucket {
  radius: number;
  submeshes: SubmeshData[];
  allMatrices: Float32Array[]; // 16-float matrices per instance of this model
  positions: Float32Array;     // [x, z, x, z, ...] flat for distance checks
  instMeshes: THREE.InstancedMesh[];
}

function pickDonorObjectBin(mapId: number): string {
  if ([81, 128].includes(mapId)) return '/shaiya/objects2_45.bin'; // Desert / rocks
  if ([80, 109].includes(mapId)) return '/shaiya/objects2_47.bin'; // Jungle trees
  if ([74, 93].includes(mapId)) return '/shaiya/objects2_50.bin';  // Volcanic / island
  if ([104, 203].includes(mapId)) return '/shaiya/objects2_25.bin'; // Arena / borderland
  return '/shaiya/objects2_30.bin'; // Coastal / meadow trees & rocks (incl. Map 75 Pantanasa)
}

async function buildFallbackFieldObjects(
  fogColor: THREE.Color,
  opts: ObjectFallbackOptions
): Promise<ShaiyaObjectsWorld> {
  const half = Math.max(80, opts.hHalf * 0.84);
  const minGroundY = opts.minGroundY ?? 0.25;
  const avoid = opts.avoidPoints ?? [];
  const placements: PropScatterPlacement[] = [];

  let seed = (opts.mapId * 7919 + 131071) >>> 0;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  let attempts = 0;
  while (placements.length < 56 && attempts < 420) {
    attempts++;
    const x = (rand() * 2 - 1) * half;
    const z = (rand() * 2 - 1) * half;
    const y = opts.sampleGroundY(x, z);
    if (!Number.isFinite(y) || y < minGroundY) continue;

    // Keep clear of spawn, NPC plazas, and portals
    let tooClose = false;
    for (const ap of avoid) {
      if (Math.hypot(x - ap.x, z - ap.z) < 16) {
        tooClose = true;
        break;
      }
    }
    if (tooClose) continue;

    // Keep slight spacing between scattered trees
    for (const prev of placements) {
      if (Math.hypot(x - prev.x, z - prev.z) < 14) {
        tooClose = true;
        break;
      }
    }
    if (tooClose) continue;

    placements.push({
      x,
      y: y - 0.15,
      z,
      yaw: rand() * Math.PI * 2,
      scale: 0.78 + rand() * 0.48,
      variant: placements.length,
    });
  }

  const donorUrl = pickDonorObjectBin(opts.mapId);
  const handle = await scatterDonorObjProps(donorUrl, placements, fogColor, {
    maxRadius: 16,
    maxModels: 8,
    cutoutOnly: false,
  });

  return {
    group: handle.group,
    totalInstances: placements.length,
    getSurfaceY: (_x, _z, terrainY) => terrainY,
    updateVisibility: () => {},
    dispose: handle.dispose,
  };
}

export async function loadShaiyaObjects(
  url = '/shaiya/objects2_1.bin',
  fogColor = new THREE.Color(0.3, 0.46, 0.62),
  maxDist = 560,
  fallbackOpts?: ObjectFallbackOptions
): Promise<ShaiyaObjectsWorld> {
  const makeEmptyObjects = (): ShaiyaObjectsWorld => ({
    group: new THREE.Group(),
    totalInstances: 0,
    getSurfaceY: (_x, _z, terrainY) => terrainY,
    updateVisibility: () => {},
    dispose: () => {},
  });

  const matchId = /objects2_(\d+)\.bin/i.exec(url);
  const rawMapId = matchId ? parseInt(matchId[1], 10) : fallbackOpts?.mapId ?? -1;
  const aliasId = FIELD_OBJ_ALIASES[rawMapId];
  const resolvedUrl = aliasId !== undefined ? `/shaiya/objects2_${aliasId}.bin` : url;

  const res = await fetch(resolvedUrl);
  const contentType = res.headers.get('content-type')?.toLowerCase() ?? '';
  if (!res.ok || contentType.includes('text/html')) {
    if (fallbackOpts?.isField) {
      return buildFallbackFieldObjects(fogColor, fallbackOpts);
    }
    return makeEmptyObjects();
  }
  const buf = await res.arrayBuffer();
  if (buf.byteLength < 12) {
    if (fallbackOpts?.isField) {
      return buildFallbackFieldObjects(fogColor, fallbackOpts);
    }
    return makeEmptyObjects();
  }
  const r = new BinaryReader(buf);

  const magic = r.readTag(4);
  if (magic !== 'OBJ2') {
    if (fallbackOpts?.isField) {
      return buildFallbackFieldObjects(fogColor, fallbackOpts);
    }
    return makeEmptyObjects();
  }

  const nt = r.readInt32();
  const textures: (DecodedTexture | null)[] = [];
  for (let i = 0; i < nt; i++) {
    textures.push(readShaiya16Texture(r, THREE.RepeatWrapping));
  }

  const nm = r.readInt32();
  const modelRadii = new Float32Array(nm);
  const modelSubs: SubmeshData[][] = new Array(nm);
  // Compact local-space walkable solid triangles (9 floats per tri: ax,ay,az, bx,by,bz, cx,cy,cz)
  const modelWalkTris: (Float32Array | null)[] = new Array(nm).fill(null);

  for (let m = 0; m < nm; m++) {
    modelRadii[m] = r.readFloat32();
    const nsub = r.readInt32();
    const subs: SubmeshData[] = [];
    const walkBuf: number[] = [];
    const collectWalk = modelRadii[m] >= 1.5;

    for (let s = 0; s < nsub; s++) {
      const texIdx = r.readInt32();
      const nv = r.readInt32();
      const ni = r.readInt32();

      const pos = new Float32Array(nv * 3);
      const norm = new Float32Array(nv * 3);
      const uv = new Float32Array(nv * 2);

      for (let i = 0; i < nv; i++) {
        pos[i * 3] = r.readFloat32();
        pos[i * 3 + 1] = r.readFloat32();
        pos[i * 3 + 2] = r.readFloat32();
        const nx = r.readInt8() / 127;
        const ny = r.readInt8() / 127;
        const nz = r.readInt8() / 127;
        r.skip(1); // pad int8
        norm[i * 3] = nx;
        norm[i * 3 + 1] = ny;
        norm[i * 3 + 2] = nz;
        uv[i * 2] = float16ToFloat32(r.readUint16());
        uv[i * 2 + 1] = float16ToFloat32(r.readUint16());
      }

      const idx = new Uint16Array(ni);
      for (let i = 0; i < ni; i++) {
        idx[i] = r.readUint16();
      }

      const dt = texIdx >= 0 && texIdx < nt ? textures[texIdx] : null;
      if (collectWalk && !(dt && dt.cutout)) {
        for (let t = 0; t + 2 < ni; t += 3) {
          const i0 = idx[t] * 3;
          const i1 = idx[t + 1] * 3;
          const i2 = idx[t + 2] * 3;
          const ax = pos[i0], ay = pos[i0 + 1], az = pos[i0 + 2];
          const bx = pos[i1], by = pos[i1 + 1], bz = pos[i1 + 2];
          const cx = pos[i2], cy = pos[i2 + 1], cz = pos[i2 + 2];
          const ux = bx - ax, uy = by - ay, uz = bz - az;
          const vx = cx - ax, vy = cy - ay, vz = cz - az;
          const nx = uy * vz - uz * vy;
          const ny = uz * vx - ux * vz;
          const nz = ux * vy - uy * vx;
          const len = Math.hypot(nx, ny, nz);
          if (len > 0.08 && Math.abs(ny) / len > 0.50) {
            walkBuf.push(ax, ay, az, bx, by, bz, cx, cy, cz);
          }
        }
      }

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
    modelSubs[m] = subs;
    if (walkBuf.length > 0) {
      modelWalkTris[m] = new Float32Array(walkBuf);
    }
  }

  const numInst = r.readInt32();
  const bucketsRaw: { radius: number; subs: SubmeshData[]; mats: Float32Array[] }[] = [];
  for (let m = 0; m < nm; m++) {
    bucketsRaw.push({ radius: modelRadii[m], subs: modelSubs[m], mats: [] });
  }

  interface WalkInstance {
    tris: Float32Array;
    px: number; py: number; pz: number;
    rx: number; ry: number; rz: number;
    vx: number; vy: number; vz: number;
    fx: number; fy: number; fz: number;
    radSq: number;
  }
  const WALK_CELL = 24;
  const walkGrid = new Map<string, WalkInstance[]>();
  const walkInstances: WalkInstance[] = [];

  const isMap42 = url.includes('objects2_42');

  for (let i = 0; i < numInst; i++) {
    let model = r.readInt32();
    if (model < 0 || model >= nm) model = 0;
    const px = r.readFloat32();
    const py = r.readFloat32();
    const pz = r.readFloat32();
    const fx = r.readFloat32();
    const fy = r.readFloat32();
    const fz = r.readFloat32();
    const ux = r.readFloat32();
    const uy = r.readFloat32();
    const uz = r.readFloat32();

    // Open a clean top-landing entryway on Map 42's South wooden balcony for the staircase
    if (isMap42 && model === 34 && py > 10.5 && Math.hypot(px - 1.78, pz + 2.31) < 0.45) {
      continue;
    }

    // MakeWorldMatrix: right = normalize(cross(up, fwd)), up' = cross(fwd, right)
    let rx = uy * fz - uz * fy;
    let ry = uz * fx - ux * fz;
    let rz = ux * fy - uy * fx;
    const rl = Math.hypot(rx, ry, rz);
    if (rl < 1e-6) {
      rx = 1;
      ry = 0;
      rz = 0;
    } else {
      rx /= rl;
      ry /= rl;
      rz /= rl;
    }
    const vx = fy * rz - fz * ry;
    const vy = fz * rx - fx * rz;
    const vz = fx * ry - fy * rx;

    const mat = new Float32Array(16);
    mat[0] = rx; mat[1] = ry; mat[2] = rz; mat[3] = 0;
    mat[4] = vx; mat[5] = vy; mat[6] = vz; mat[7] = 0;
    mat[8] = fx; mat[9] = fy; mat[10] = fz; mat[11] = 0;
    mat[12] = px; mat[13] = py; mat[14] = pz; mat[15] = 1;
    bucketsRaw[model].mats.push(mat);

    const wt = modelWalkTris[model];
    const rad = modelRadii[model];
    if (wt && rad >= 1.5) {
      const fLen = Math.hypot(fx, fy, fz) || 1;
      const nfx = fx / fLen, nfy = fy / fLen, nfz = fz / fLen;
      const vLen = Math.hypot(vx, vy, vz) || 1;
      const nvx = vx / vLen, nvy = vy / vLen, nvz = vz / vLen;
      const wi: WalkInstance = {
        tris: wt,
        px, py, pz,
        rx, ry, rz,
        vx: nvx, vy: nvy, vz: nvz,
        fx: nfx, fy: nfy, fz: nfz,
        radSq: (rad + 0.6) * (rad + 0.6),
      };
      walkInstances.push(wi);
      const minCx = Math.floor((px - rad) / WALK_CELL);
      const maxCx = Math.floor((px + rad) / WALK_CELL);
      const minCz = Math.floor((pz - rad) / WALK_CELL);
      const maxCz = Math.floor((pz + rad) / WALK_CELL);
      for (let cx = minCx; cx <= maxCx; cx++) {
        for (let cz = minCz; cz <= maxCz; cz++) {
          const key = `${cx},${cz}`;
          let arr = walkGrid.get(key);
          if (!arr) {
            arr = [];
            walkGrid.set(key, arr);
          }
          arr.push(wi);
        }
      }
    }
  }

  // Create one Material per texture (shared across submeshes)
  const fallbackTex = new THREE.DataTexture(new Uint8Array([158, 153, 143, 255]), 1, 1, THREE.RGBAFormat);
  fallbackTex.needsUpdate = true;

  const matCache = new Map<number, THREE.ShaderMaterial>();
  const getMat = (texIdx: number): THREE.ShaderMaterial => {
    const cached = matCache.get(texIdx);
    if (cached) return cached;
    const dt = texIdx >= 0 ? textures[texIdx] : null;
    const mat = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: OBJ_VERT,
      fragmentShader: OBJ_FRAG,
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

  const group = new THREE.Group();
  const buckets: ModelBucket[] = [];
  const tmpMat = new THREE.Matrix4();

  for (let m = 0; m < nm; m++) {
    const raw = bucketsRaw[m];
    const count = raw.mats.length;
    if (count === 0 || raw.subs.length === 0) continue;

    const positions = new Float32Array(count * 2);
    for (let k = 0; k < count; k++) {
      positions[k * 2] = raw.mats[k][12];
      positions[k * 2 + 1] = raw.mats[k][14];
    }

    const instMeshes: THREE.InstancedMesh[] = [];
    for (const sub of raw.subs) {
      const im = new THREE.InstancedMesh(sub.geometry, getMat(sub.texIndex), count);
      im.frustumCulled = false;
      for (let k = 0; k < count; k++) {
        tmpMat.fromArray(raw.mats[k]);
        im.setMatrixAt(k, tmpMat);
      }
      im.instanceMatrix.needsUpdate = true;
      instMeshes.push(im);
      group.add(im);
    }

    buckets.push({
      radius: raw.radius,
      submeshes: raw.subs,
      allMatrices: raw.mats,
      positions,
      instMeshes,
    });
  }

  let lastUpdateX = 1e9;
  let lastUpdateZ = 1e9;

  const updateVisibility = (playerX: number, playerZ: number, force = false) => {
    const dx = playerX - lastUpdateX;
    const dz = playerZ - lastUpdateZ;
    if (!force && dx * dx + dz * dz < 144) {
      return; // Re-cull every 12m moved
    }
    lastUpdateX = playerX;
    lastUpdateZ = playerZ;

    for (const b of buckets) {
      const lim = maxDist + b.radius;
      const lim2 = lim * lim;
      let active = 0;
      const total = b.allMatrices.length;

      for (let k = 0; k < total; k++) {
        const ox = b.positions[k * 2] - playerX;
        const oz = b.positions[k * 2 + 1] - playerZ;
        if (ox * ox + oz * oz <= lim2) {
          if (active !== k) {
            tmpMat.fromArray(b.allMatrices[k]);
            for (const im of b.instMeshes) {
              im.setMatrixAt(active, tmpMat);
            }
          } else {
            tmpMat.fromArray(b.allMatrices[k]);
            for (const im of b.instMeshes) {
              im.setMatrixAt(active, tmpMat);
            }
          }
          active++;
        }
      }

      for (const im of b.instMeshes) {
        im.count = active;
        im.visible = active > 0;
        if (active > 0) im.instanceMatrix.needsUpdate = true;
      }
    }
  };

  const getSurfaceY = (x: number, z: number, terrainY: number, refY?: number): number => {
    if (walkInstances.length === 0) return terrainY;
    const cellList = walkGrid.get(`${Math.floor(x / WALK_CELL)},${Math.floor(z / WALK_CELL)}`);
    if (!cellList || cellList.length === 0) return terrainY;

    const hasRef = refY !== undefined && Number.isFinite(refY);
    const maxY = hasRef ? (refY as number) + 2.2 : 14.0;
    const minY = terrainY - 0.08;
    let bestY = -Infinity;
    let bestSpawnY = Infinity;

    for (let c = 0; c < cellList.length; c++) {
      const wi = cellList[c];
      const dx = x - wi.px;
      const dz = z - wi.pz;
      if (dx * dx + dz * dz > wi.radSq) continue;

      // Transform vertical world ray P(y) = (x, 0, z) + y * (0, 1, 0) into orthonormal local space
      const dy0 = -wi.py;
      const ox = wi.rx * dx + wi.ry * dy0 + wi.rz * dz;
      const oy = wi.vx * dx + wi.vy * dy0 + wi.vz * dz;
      const oz = wi.fx * dx + wi.fy * dy0 + wi.fz * dz;
      const ddx = wi.ry;
      const ddy = wi.vy;
      const ddz = wi.fy;

      const tris = wi.tris;
      for (let i = 0; i < tris.length; i += 9) {
        const ax = tris[i], ay = tris[i + 1], az = tris[i + 2];
        const e1x = tris[i + 3] - ax, e1y = tris[i + 4] - ay, e1z = tris[i + 5] - az;
        const e2x = tris[i + 6] - ax, e2y = tris[i + 7] - ay, e2z = tris[i + 8] - az;
        // h = d x e2
        const hx = ddy * e2z - ddz * e2y;
        const hy = ddz * e2x - ddx * e2z;
        const hz = ddx * e2y - ddy * e2x;
        const a = e1x * hx + e1y * hy + e1z * hz;
        if (a > -1e-5 && a < 1e-5) continue;
        const f = 1 / a;
        const sx = ox - ax, sy = oy - ay, sz = oz - az;
        const u = f * (sx * hx + sy * hy + sz * hz);
        if (u < -0.02 || u > 1.02) continue;
        // q = s x e1
        const qx = sy * e1z - sz * e1y;
        const qy = sz * e1x - sx * e1z;
        const qz = sx * e1y - sy * e1x;
        const v = f * (ddx * qx + ddy * qy + ddz * qz);
        if (v < -0.02 || u + v > 1.02) continue;
        const hitY = f * (e2x * qx + e2y * qy + e2z * qz);
        if (hitY < minY || hitY > maxY) continue;
        if (hasRef) {
          if (hitY > bestY) bestY = hitY;
        } else if (terrainY < -0.15 && hitY >= -0.05 && hitY < bestSpawnY) {
          // Over rivers/water, place initial spawns on the lowest bridge deck above water
          bestSpawnY = hitY;
        }
      }
    }

    if (hasRef) {
      return bestY > -Infinity ? Math.max(terrainY, bestY) : terrainY;
    }
    return bestSpawnY < Infinity ? bestSpawnY : terrainY;
  };

  return {
    group,
    totalInstances: numInst,
    getSurfaceY,
    updateVisibility,
    dispose: () => {
      for (const b of buckets) {
        for (const s of b.submeshes) s.geometry.dispose();
        for (const im of b.instMeshes) im.dispose();
      }
      for (const mat of matCache.values()) mat.dispose();
      for (const dt of textures) dt?.texture.dispose();
      fallbackTex.dispose();
    },
  };
}
