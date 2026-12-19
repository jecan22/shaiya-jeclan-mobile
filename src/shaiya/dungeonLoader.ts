import * as THREE from 'three';
import { BinaryReader, DecodedTexture, readShaiya16Texture } from './binUtils';
import { getRealMinimapUrl } from './realMinimaps';
import {
  createTintedStxTexture,
  loadDungeonTexturePack,
  loadStxDetailPack,
  pickDonorDungeonId,
  pickDonorFieldId,
  PropScatterPlacement,
  scatterDonorObjProps,
} from './shaiyaFallbackTextures';

export interface ShaiyaDungeonData {
  mapId: number;
  bmin: THREE.Vector3;
  bmax: THREE.Vector3;
  hHalf: number;
  group: THREE.Group;
  minimapUrl: string;
  getHeight: (x: number, z: number, refY?: number) => number;
  clampPos: (x: number, z: number) => { x: number; z: number };
  resolveMove: (ox: number, oz: number, nx: number, nz: number, refY?: number) => { x: number; z: number };
  dispose: () => void;
}

const DUN_VERT = /* glsl */ `
in vec4 aColor;
out vec2 vUv;
out vec3 vColor;
out float vLight;
out float vDist;

void main() {
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPos;
  vUv = uv;
  vColor = aColor.rgb;
  vec3 n = normalize(normal);
  vLight = 0.62 + 0.38 * abs(dot(n, normalize(vec3(-0.35, 0.88, 0.32))));
  vDist = -mvPos.z;
}
`;

const DUN_FRAG = /* glsl */ `
precision mediump float;

in vec2 vUv;
in vec3 vColor;
in float vLight;
in float vDist;

uniform sampler2D uTex;
uniform float uUseTex;
uniform float uCut;
uniform vec3 uFog;

out vec4 fragColor;

void main() {
  vec4 tex = uUseTex > 0.5 ? texture(uTex, vUv) : vec4(0.55, 0.52, 0.48, 1.0);
  if (tex.a < uCut) discard;
  vec3 lit = tex.rgb * clamp(vColor * 1.45, vec3(0.38), vec3(1.15)) * vLight;
  float f = clamp((vDist - 85.0) / 240.0, 0.0, 1.0);
  fragColor = vec4(mix(lit, uFog, f * f), 1.0);
}
`;

interface ColTri {
  ax: number; ay: number; az: number;
  bx: number; by: number; bz: number;
  cx: number; cy: number; cz: number;
  cyMean: number;
}

function pointInTriY(px: number, pz: number, t: ColTri, pad = 0.025): number | null {
  const v0x = t.cx - t.ax;
  const v0z = t.cz - t.az;
  const v1x = t.bx - t.ax;
  const v1z = t.bz - t.az;
  const v2x = px - t.ax;
  const v2z = pz - t.az;
  const dot00 = v0x * v0x + v0z * v0z;
  const dot01 = v0x * v1x + v0z * v1z;
  const dot02 = v0x * v2x + v0z * v2z;
  const dot11 = v1x * v1x + v1z * v1z;
  const dot12 = v1x * v2x + v1z * v2z;
  const denom = dot00 * dot11 - dot01 * dot01;
  if (Math.abs(denom) < 1e-7) return null;
  const inv = 1.0 / denom;
  const u = (dot11 * dot02 - dot01 * dot12) * inv;
  const v = (dot00 * dot12 - dot01 * dot02) * inv;
  if (u >= -pad && v >= -pad && u + v <= 1.0 + pad) {
    return t.ay + u * (t.cy - t.ay) + v * (t.by - t.ay);
  }
  return null;
}

function triNormalY(
  ax: number, ay: number, az: number,
  bx: number, by: number, bz: number,
  cx: number, cy: number, cz: number
): number {
  const ux = bx - ax;
  const uy = by - ay;
  const uz = bz - az;
  const vx = cx - ax;
  const vy = cy - ay;
  const vz = cz - az;
  const nx = uy * vz - uz * vy;
  const ny = uz * vx - ux * vz;
  const nz = ux * vy - uy * vx;
  const len = Math.hypot(nx, ny, nz);
  return len > 1e-6 ? ny / len : 0;
}

function buildFallbackDungeonMinimap(
  bmin: THREE.Vector3,
  bmax: THREE.Vector3,
  tris: ColTri[]
): string {
  const sz = 256;
  const canvas = document.createElement('canvas');
  canvas.width = sz;
  canvas.height = sz;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  ctx.fillStyle = '#121016';
  ctx.fillRect(0, 0, sz, sz);
  const spanX = Math.max(10, bmax.x - bmin.x);
  const spanZ = Math.max(10, bmax.z - bmin.z);
  const span = Math.max(spanX, spanZ);
  const ox = (bmin.x + bmax.x) * 0.5;
  const oz = (bmin.z + bmax.z) * 0.5;

  const toPx = (x: number, z: number): [number, number] => [
    ((x - ox) / span + 0.5) * (sz - 24) + 12,
    (0.5 - (z - oz) / span) * (sz - 24) + 12,
  ];

  ctx.fillStyle = '#474056';
  ctx.strokeStyle = '#7c6f96';
  ctx.lineWidth = 0.8;
  for (const t of tris) {
    const [x1, y1] = toPx(t.ax, t.az);
    const [x2, y2] = toPx(t.bx, t.bz);
    const [x3, y3] = toPx(t.cx, t.cz);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineTo(x3, y3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  return canvas.toDataURL('image/png');
}

function cloneRepeatTex(src: DecodedTexture | undefined, rx: number, ry: number): THREE.Texture | null {
  if (!src) return null;
  const t = src.texture.clone();
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.needsUpdate = true;
  return t;
}

async function buildProceduralDungeon(
  mapId: number,
  hHalf: number,
  fogColor: THREE.Color
): Promise<ShaiyaDungeonData> {
  const half = Math.max(58, Math.min(136, hHalf * 0.78));
  const rotundaR = Math.max(28, half * 0.44);
  const wingHalfW = Math.max(11, half * 0.16);
  const donorId = pickDonorDungeonId(mapId);
  const dunTexBank = await loadDungeonTexturePack(donorId);
  const solidBank = dunTexBank.filter((dt) => !dt.cutout);

  const isIce = mapId === 38;
  const isFire = [7, 13, 16, 17, 21, 22, 23, 71, 77, 78, 84].includes(mapId);
  const isRoyal = [33, 48, 49, 53, 62, 65, 66, 67, 79, 106, 107, 117, 118].includes(mapId);

  const group = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const clonedTexs: THREE.Texture[] = [];

  const pickTex = (idx: number, rx: number, ry: number): THREE.Texture | null => {
    if (solidBank.length === 0) return null;
    const t = cloneRepeatTex(solidBank[idx % solidBank.length], rx, ry);
    if (t) clonedTexs.push(t);
    return t;
  };

  const floorTint = isIce
    ? new THREE.Color(0.75, 0.90, 1.08)
    : isFire
      ? new THREE.Color(0.95, 0.72, 0.65)
      : isRoyal
        ? new THREE.Color(1.06, 1.02, 0.96)
        : new THREE.Color(0.92, 0.90, 0.88);
  const wallTint = isIce
    ? new THREE.Color(0.68, 0.84, 1.05)
    : isFire
      ? new THREE.Color(0.84, 0.64, 0.58)
      : isRoyal
        ? new THREE.Color(1.04, 0.98, 0.90)
        : new THREE.Color(0.88, 0.85, 0.82);

  const floorTex = pickTex(0, Math.round(half / 4), Math.round(half / 4));
  const wallTex = pickTex(1, Math.round(half / 6), 2);
  const pillarTex = pickTex(3, 2, 3);
  const trimTex = pickTex(4, 2, 1);

  const floorMat = new THREE.MeshStandardMaterial({
    map: floorTex,
    color: floorTint,
    roughness: isIce ? 0.42 : 0.78,
    metalness: isIce ? 0.25 : 0.10,
  });
  const wallMat = new THREE.MeshStandardMaterial({
    map: wallTex,
    color: wallTint,
    roughness: 0.82,
    metalness: 0.12,
  });
  const pillarMat = new THREE.MeshStandardMaterial({
    map: pillarTex,
    color: wallTint,
    roughness: 0.72,
    metalness: 0.18,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    map: trimTex,
    color: isIce
      ? new THREE.Color(0.56, 0.86, 1.0)
      : isFire
        ? new THREE.Color(0.92, 0.48, 0.22)
        : new THREE.Color(0.88, 0.74, 0.42),
    roughness: 0.42,
    metalness: 0.52,
  });
  const glowMat = new THREE.MeshStandardMaterial({
    color: isIce ? 0x67e8f9 : isFire ? 0xfb923c : isRoyal ? 0xfef08a : 0x60a5fa,
    emissive: isIce ? 0x0891b2 : isFire ? 0xc2410c : isRoyal ? 0xca8a04 : 0x1d4ed8,
    emissiveIntensity: 0.9,
    roughness: 0.22,
  });
  materials.push(floorMat, wallMat, pillarMat, trimMat, glowMat);

  // Main textured floor across the entire cross hall
  const floorGeo = new THREE.PlaneGeometry(half * 2, half * 2);
  floorGeo.rotateX(-Math.PI / 2);
  geometries.push(floorGeo);
  const floorMesh = new THREE.Mesh(floorGeo, floorMat);
  group.add(floorMesh);

  // Crossed corridor stone carpets
  const pathNSGeo = new THREE.BoxGeometry(wingHalfW * 1.4, 0.08, half * 1.85);
  const pathEWGeo = new THREE.BoxGeometry(half * 1.85, 0.08, wingHalfW * 1.4);
  geometries.push(pathNSGeo, pathEWGeo);
  const pNS = new THREE.Mesh(pathNSGeo, pillarMat);
  pNS.position.set(0, 0.04, 0);
  const pEW = new THREE.Mesh(pathEWGeo, pillarMat);
  pEW.position.set(0, 0.04, 0);
  group.add(pNS, pEW);

  // Perimeter stone walls + 4 corner fortress bastions shaping an authentic cross-chamber dungeon
  const wallH = 16;
  const wallThick = 2.8;
  const outerWalls: [number, number, number, number][] = [
    [0, -half, half * 2, wallThick],
    [0, half, half * 2, wallThick],
    [-half, 0, wallThick, half * 2],
    [half, 0, wallThick, half * 2],
  ];
  for (const [wx, wz, sx, sz] of outerWalls) {
    const wg = new THREE.BoxGeometry(sx, wallH, sz);
    geometries.push(wg);
    const wm = new THREE.Mesh(wg, wallMat);
    wm.position.set(wx, wallH * 0.5, wz);
    group.add(wm);
  }

  // Carved Corner Chamber Alcove Blocks (defines 4 wing corridors + grand central rotunda)
  const cornerSpan = Math.max(12, half - rotundaR * 0.86);
  const cornerCenter = half - cornerSpan * 0.5;
  const cornerGeo = new THREE.BoxGeometry(cornerSpan, wallH, cornerSpan);
  const cornerCapGeo = new THREE.BoxGeometry(cornerSpan + 1.2, 1.4, cornerSpan + 1.2);
  geometries.push(cornerGeo, cornerCapGeo);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cm = new THREE.Mesh(cornerGeo, wallMat);
      cm.position.set(sx * cornerCenter, wallH * 0.5, sz * cornerCenter);
      const cap = new THREE.Mesh(cornerCapGeo, trimMat);
      cap.position.set(sx * cornerCenter, 0.7, sz * cornerCenter);
      group.add(cm, cap);
    }
  }

  // Vaulted Arch Ribs along all 4 Wing Corridors + Torch Braziers
  const archPostGeo = new THREE.CylinderGeometry(0.95, 1.15, wallH - 2, 10);
  const archSpanGeo = new THREE.BoxGeometry(wingHalfW * 2.1, 1.8, 1.8);
  const brazierGeo = new THREE.OctahedronGeometry(0.62, 0);
  geometries.push(archPostGeo, archSpanGeo, brazierGeo);

  const wingOffsets = [rotundaR * 0.92, half * 0.68];
  for (const d of wingOffsets) {
    // North & South wing arches
    for (const dir of [-1, 1]) {
      const z = dir * d;
      for (const side of [-1, 1]) {
        const post = new THREE.Mesh(archPostGeo, pillarMat);
        post.position.set(side * (wingHalfW - 0.8), (wallH - 2) * 0.5, z);
        const glow = new THREE.Mesh(brazierGeo, glowMat);
        glow.position.set(side * (wingHalfW - 2.2), 4.2, z);
        group.add(post, glow);
      }
      const lintel = new THREE.Mesh(archSpanGeo, trimMat);
      lintel.position.set(0, wallH - 2.2, z);
      group.add(lintel);
    }
    // East & West wing arches
    for (const dir of [-1, 1]) {
      const x = dir * d;
      for (const side of [-1, 1]) {
        const post = new THREE.Mesh(archPostGeo, pillarMat);
        post.position.set(x, (wallH - 2) * 0.5, side * (wingHalfW - 0.8));
        const glow = new THREE.Mesh(brazierGeo, glowMat);
        glow.position.set(x, 4.2, side * (wingHalfW - 2.2));
        group.add(post, glow);
      }
      const lintel = new THREE.Mesh(archSpanGeo, trimMat);
      lintel.rotation.y = Math.PI / 2;
      lintel.position.set(x, wallH - 2.2, 0);
      group.add(lintel);
    }
  }

  // Symmetrical Rotunda Pillars + Ring Beam
  const pillarGeo = new THREE.CylinderGeometry(1.15, 1.45, wallH - 1, 10);
  const capGeo = new THREE.BoxGeometry(3.2, 0.8, 3.2);
  geometries.push(pillarGeo, capGeo);
  const ringR = Math.max(15, rotundaR * 0.62);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const px = Math.cos(ang) * ringR;
    const pz = Math.sin(ang) * ringR;
    const pMesh = new THREE.Mesh(pillarGeo, pillarMat);
    pMesh.position.set(px, (wallH - 1) * 0.5, pz);
    const cMesh = new THREE.Mesh(capGeo, trimMat);
    cMesh.position.set(px, 0.4, pz);
    const topCap = new THREE.Mesh(capGeo, trimMat);
    topCap.position.set(px, wallH - 1.2, pz);
    const torch = new THREE.Mesh(brazierGeo, glowMat);
    torch.position.set(px * 0.88, 3.8, pz * 0.88);
    group.add(pMesh, cMesh, topCap, torch);
  }

  // Central 2-Tier Sanctum Dais + Crystal Altar
  const dais1Geo = new THREE.CylinderGeometry(8.5, 9.6, 0.48, 16);
  const dais2Geo = new THREE.CylinderGeometry(4.8, 5.6, 0.52, 16);
  const spireGeo = new THREE.OctahedronGeometry(1.35, 0);
  geometries.push(dais1Geo, dais2Geo, spireGeo);
  const d1 = new THREE.Mesh(dais1Geo, pillarMat);
  d1.position.set(0, 0.24, 0);
  const d2 = new THREE.Mesh(dais2Geo, trimMat);
  d2.position.set(0, 0.72, 0);
  const spire = new THREE.Mesh(spireGeo, glowMat);
  spire.position.set(0, 3.1, 0);
  group.add(d1, d2, spire);

  // Atmospheric dungeon illumination
  const hemi = new THREE.HemisphereLight(
    isIce ? 0xbce8ff : isFire ? 0xffb38a : 0xd5dcf5,
    0x241c17,
    1.05
  );
  const keyLight = new THREE.DirectionalLight(isFire ? 0xffd1b0 : 0xfff2dc, 0.78);
  keyLight.position.set(24, 48, 18);
  group.add(hemi, keyLight);
  if (fogColor) {
    floorMat.color.lerp(fogColor, 0.14);
  }

  const bmin = new THREE.Vector3(-half, -1, -half);
  const bmax = new THREE.Vector3(half, wallH, half);
  const colTris: ColTri[] = [
    { ax: -half, ay: 0, az: -half, bx: half, by: 0, bz: -half, cx: half, cy: 0, cz: half, cyMean: 0 },
    { ax: -half, ay: 0, az: -half, bx: half, by: 0, bz: half, cx: -half, cy: 0, cz: half, cyMean: 0 },
  ];

  // Clamp/collide outside the 4 corner fortress blocks cleanly while allowing rotunda + 4 wings
  const clampDungeonCross = (ox: number, oz: number, nx: number, nz: number): { x: number; z: number } => {
    const lim = half - 2.6;
    let cx = Math.max(-lim, Math.min(lim, nx));
    let cz = Math.max(-lim, Math.min(lim, nz));
    const innerEdge = half - cornerSpan - 1.2;
    if (Math.abs(cx) > innerEdge && Math.abs(cz) > innerEdge) {
      if (Math.abs(ox) <= innerEdge) {
        cx = Math.sign(cx || 1) * innerEdge;
      } else if (Math.abs(oz) <= innerEdge) {
        cz = Math.sign(cz || 1) * innerEdge;
      } else {
        if (Math.abs(cx) < Math.abs(cz)) cx = Math.sign(cx || 1) * innerEdge;
        else cz = Math.sign(cz || 1) * innerEdge;
      }
    }
    return { x: cx, z: cz };
  };

  return {
    mapId,
    bmin,
    bmax,
    hHalf: half,
    group,
    minimapUrl: getRealMinimapUrl(mapId) ?? buildFallbackDungeonMinimap(bmin, bmax, colTris),
    getHeight: (x: number, z: number) => {
      const r = Math.hypot(x, z);
      if (r < 5.0) return 0.96;
      if (r < 8.8) return 0.48;
      if (Math.abs(x) < wingHalfW * 0.7 || Math.abs(z) < wingHalfW * 0.7) return 0.08;
      return 0;
    },
    clampPos: (x: number, z: number) => clampDungeonCross(0, 0, x, z),
    resolveMove: (ox: number, oz: number, nx: number, nz: number) => clampDungeonCross(ox, oz, nx, nz),
    dispose: () => {
      for (const g of geometries) g.dispose();
      for (const m of materials) m.dispose();
      for (const t of clonedTexs) t.dispose();
    },
  };
}

async function buildGardenOfGoddessSanctuary(
  mapId: number,
  hHalf: number,
  fogColor: THREE.Color
): Promise<ShaiyaDungeonData> {
  const half = Math.max(82, Math.min(130, hHalf || 130));
  const isFury = mapId === 61;
  const isEtain = mapId === 34;

  const group = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const ownedTextures: THREE.Texture[] = [];

  // Load real Shaiya textures from Apulune/Iris/Kanos STX1 + Sanctuary/Temple DUN1 packs
  const [stxPack, dunBank] = await Promise.all([
    loadStxDetailPack(pickDonorFieldId(mapId)),
    loadDungeonTexturePack(isFury ? 42 : 73),
  ]);

  const solidDun = dunBank.filter((dt) => !dt.cutout);
  const pickDunTex = (idx: number, rx: number, ry: number): THREE.Texture | null => {
    if (solidDun.length === 0) return null;
    const t = cloneRepeatTex(solidDun[idx % solidDun.length], rx, ry);
    if (t) ownedTextures.push(t);
    return t;
  };

  let grassTex: THREE.Texture;
  let cliffTex: THREE.Texture | null;
  let pathTex: THREE.Texture | null;

  if (stxPack && stxPack.dCount >= 3) {
    grassTex = createTintedStxTexture(
      stxPack,
      0,
      isFury ? [66, 98, 72] : isEtain ? [78, 128, 92] : [74, 134, 78],
      Math.round(half / 4),
      Math.round(half / 4)
    );
    pathTex = createTintedStxTexture(
      stxPack,
      1,
      isFury ? [126, 118, 134] : [178, 172, 158],
      Math.round(half / 5),
      3
    );
    cliffTex = createTintedStxTexture(
      stxPack,
      2,
      isFury ? [96, 88, 108] : [118, 124, 112],
      Math.round(half / 4),
      2
    );
    ownedTextures.push(grassTex, pathTex, cliffTex);
  } else {
    const gCanvas = document.createElement('canvas');
    gCanvas.width = 128;
    gCanvas.height = 128;
    const gctx = gCanvas.getContext('2d');
    if (gctx) {
      gctx.fillStyle = isFury ? '#243c2c' : '#2f5e36';
      gctx.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 420; i++) {
        gctx.fillStyle = i % 3 === 0 ? '#3f7b45' : i % 3 === 1 ? '#234a29' : '#4a8d52';
        gctx.fillRect((i * 37) % 126, (i * 53) % 126, 3, 3);
      }
    }
    grassTex = new THREE.CanvasTexture(gCanvas);
    grassTex.wrapS = THREE.RepeatWrapping;
    grassTex.wrapT = THREE.RepeatWrapping;
    grassTex.repeat.set(Math.round(half / 3), Math.round(half / 3));
    pathTex = null;
    cliffTex = null;
    ownedTextures.push(grassTex);
  }

  const marbleFloorTex = pickDunTex(1, 14, 14) ?? pathTex;
  const templeWallTex = pickDunTex(4, 3, 2) ?? cliffTex;
  const pillarStoneTex = pickDunTex(8, 2, 4) ?? templeWallTex;
  const goldTrimTex = pickDunTex(5, 4, 1);

  // Shimmering reflecting water texture
  const wCanvas = document.createElement('canvas');
  wCanvas.width = 128;
  wCanvas.height = 128;
  const wctx = wCanvas.getContext('2d');
  if (wctx) {
    wctx.fillStyle = isFury ? '#242552' : '#1b6d88';
    wctx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 180; i++) {
      wctx.fillStyle = i % 2 === 0 ? 'rgba(186,240,255,0.22)' : 'rgba(14,48,68,0.28)';
      wctx.fillRect((i * 41) % 116, (i * 29) % 124, 14, 2);
    }
  }
  const waterTex = new THREE.CanvasTexture(wCanvas);
  waterTex.wrapS = THREE.RepeatWrapping;
  waterTex.wrapT = THREE.RepeatWrapping;
  waterTex.repeat.set(16, 4);
  ownedTextures.push(waterTex);

  const grassMat = new THREE.MeshStandardMaterial({
    map: grassTex,
    roughness: 0.9,
    metalness: 0.04,
  });
  const cliffMat = new THREE.MeshStandardMaterial({
    map: cliffTex ?? templeWallTex,
    color: isFury ? new THREE.Color(0.75, 0.72, 0.85) : new THREE.Color(0.88, 0.90, 0.84),
    roughness: 0.88,
    metalness: 0.06,
  });
  const marbleMat = new THREE.MeshStandardMaterial({
    map: marbleFloorTex,
    color: isFury ? new THREE.Color(0.78, 0.72, 0.88) : new THREE.Color(1.02, 0.99, 0.94),
    roughness: 0.48,
    metalness: 0.14,
  });
  const templeStoneMat = new THREE.MeshStandardMaterial({
    map: templeWallTex,
    color: isFury ? new THREE.Color(0.82, 0.74, 0.92) : new THREE.Color(0.98, 0.95, 0.88),
    roughness: 0.58,
    metalness: 0.15,
  });
  const pillarMat = new THREE.MeshStandardMaterial({
    map: pillarStoneTex,
    color: isFury ? new THREE.Color(0.85, 0.76, 0.96) : new THREE.Color(1.04, 1.0, 0.94),
    roughness: 0.45,
    metalness: 0.18,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    map: goldTrimTex,
    color: isFury ? new THREE.Color(0.92, 0.52, 0.46) : new THREE.Color(0.95, 0.80, 0.40),
    roughness: 0.34,
    metalness: 0.55,
  });
  const crystalMat = new THREE.MeshStandardMaterial({
    color: isFury ? new THREE.Color(0.88, 0.38, 0.82) : isEtain ? new THREE.Color(0.42, 0.95, 0.90) : new THREE.Color(0.48, 0.86, 1.0),
    emissive: isFury ? new THREE.Color(0.38, 0.08, 0.32) : new THREE.Color(0.14, 0.42, 0.52),
    roughness: 0.20,
    metalness: 0.25,
  });
  const waterMat = new THREE.MeshStandardMaterial({
    map: waterTex,
    color: isFury ? new THREE.Color(0.55, 0.52, 0.90) : new THREE.Color(0.65, 0.92, 1.0),
    roughness: 0.16,
    metalness: 0.38,
  });
  materials.push(grassMat, cliffMat, marbleMat, templeStoneMat, pillarMat, goldMat, crystalMat, waterMat);

  // 1. Sculpted Courtyard & Outer Terraced Sanctuary Hills (subdivided grid)
  const gridN = 64;
  const floorGeo = new THREE.PlaneGeometry(half * 2, half * 2, gridN, gridN);
  floorGeo.rotateX(-Math.PI / 2);
  const fPos = floorGeo.attributes.position as THREE.BufferAttribute;
  const sampleGardenGround = (x: number, z: number): number => {
    const r = Math.hypot(x, z);
    if (r <= 58) return 0;
    // Gentle outer sanctuary terrace rising into scenic garden cliffs outside play ring
    const t = Math.min(1, (r - 58) / (half - 58));
    const pathCut = Math.min(Math.abs(x), Math.abs(z)) < 11 ? 0.25 : 1.0;
    const undulate = 0.8 * Math.sin(x * 0.08) * Math.cos(z * 0.08);
    return t * t * 11.5 * pathCut + Math.max(0, undulate) * t;
  };
  for (let i = 0; i < fPos.count; i++) {
    const vx = fPos.getX(i);
    const vz = fPos.getZ(i);
    fPos.setY(i, sampleGardenGround(vx, vz));
  }
  floorGeo.computeVertexNormals();
  geometries.push(floorGeo);
  const floorMesh = new THREE.Mesh(floorGeo, grassMat);
  group.add(floorMesh);

  // Outer sculpted cliff ring around sanctuary boundary (replaces flat beige walls)
  const cliffSegs = 28;
  const rockGeo = new THREE.DodecahedronGeometry(8.5, 1);
  geometries.push(rockGeo);
  for (let i = 0; i < cliffSegs; i++) {
    const ang = (i / cliffSegs) * Math.PI * 2;
    const rr = half - 5;
    const rx = Math.cos(ang) * rr;
    const rz = Math.sin(ang) * rr;
    const rock = new THREE.Mesh(rockGeo, cliffMat);
    rock.position.set(rx, 5.5 + (i % 3) * 1.6, rz);
    rock.scale.set(1.9, 1.35 + (i % 2) * 0.45, 1.4);
    rock.rotation.set((i % 3) * 0.2, ang, 0.15);
    group.add(rock);
  }

  // 2. Crossed Carved Marble Walkways & Arched Bridges over Circular Sacred Canal
  const walkNSGeo = new THREE.BoxGeometry(8.6, 0.22, half * 1.42);
  const walkEWGeo = new THREE.BoxGeometry(half * 1.42, 0.22, 8.6);
  geometries.push(walkNSGeo, walkEWGeo);
  const walkNS = new THREE.Mesh(walkNSGeo, marbleMat);
  walkNS.position.set(0, 0.11, 0);
  const walkEW = new THREE.Mesh(walkEWGeo, marbleMat);
  walkEW.position.set(0, 0.11, 0);
  group.add(walkNS, walkEW);

  // Reflecting canal ring + outer/inner carved stone rims
  const poolGeo = new THREE.RingGeometry(20.6, 27.6, 48);
  poolGeo.rotateX(-Math.PI / 2);
  const rimInnerGeo = new THREE.TorusGeometry(20.5, 0.35, 8, 48);
  rimInnerGeo.rotateX(Math.PI / 2);
  const rimOuterGeo = new THREE.TorusGeometry(27.7, 0.42, 8, 48);
  rimOuterGeo.rotateX(Math.PI / 2);
  geometries.push(poolGeo, rimInnerGeo, rimOuterGeo);
  const poolMesh = new THREE.Mesh(poolGeo, waterMat);
  poolMesh.position.set(0, 0.09, 0);
  const rimIn = new THREE.Mesh(rimInnerGeo, templeStoneMat);
  rimIn.position.set(0, 0.22, 0);
  const rimOut = new THREE.Mesh(rimOuterGeo, templeStoneMat);
  rimOut.position.set(0, 0.22, 0);
  group.add(poolMesh, rimIn, rimOut);

  // 4 Carved Marble Canal Bridges + Parapets (N/S/E/W at r = 24.1)
  const bridgeDeckGeo = new THREE.BoxGeometry(8.2, 0.46, 9.4);
  const parapetGeo = new THREE.BoxGeometry(0.55, 0.95, 9.4);
  const bollardGeo = new THREE.CylinderGeometry(0.32, 0.42, 1.5, 8);
  const lampOrbGeo = new THREE.OctahedronGeometry(0.38, 0);
  geometries.push(bridgeDeckGeo, parapetGeo, bollardGeo, lampOrbGeo);
  const dirs: [number, number, number][] = [
    [0, -24.1, 0],
    [0, 24.1, 0],
    [24.1, 0, Math.PI / 2],
    [-24.1, 0, Math.PI / 2],
  ];
  for (const [bx, bz, rot] of dirs) {
    const bg = new THREE.Group();
    bg.position.set(bx, 0, bz);
    bg.rotation.y = rot;
    const deck = new THREE.Mesh(bridgeDeckGeo, marbleMat);
    deck.position.set(0, 0.28, 0);
    bg.add(deck);
    for (const sx of [-3.9, 3.9]) {
      const p = new THREE.Mesh(parapetGeo, templeStoneMat);
      p.position.set(sx, 0.85, 0);
      bg.add(p);
      for (const sz of [-4.1, 4.1]) {
        const b = new THREE.Mesh(bollardGeo, goldMat);
        b.position.set(sx, 1.15, sz);
        const orb = new THREE.Mesh(lampOrbGeo, crystalMat);
        orb.position.set(sx, 2.1, sz);
        bg.add(b, orb);
      }
    }
    group.add(bg);
  }

  // 3. Three-Tiered Goddess Temple Sanctuary (r <= 20) + 4 Grand Staircases
  const dais1 = new THREE.CylinderGeometry(19.8, 20.5, 0.36, 32);
  const dais2 = new THREE.CylinderGeometry(12.6, 13.4, 0.78, 32);
  const dais3 = new THREE.CylinderGeometry(7.2, 7.9, 0.92, 24);
  const pedestal = new THREE.CylinderGeometry(1.5, 2.2, 2.6, 12);
  const statueBody = new THREE.CylinderGeometry(0.7, 1.25, 4.2, 12);
  const statueHead = new THREE.OctahedronGeometry(1.05, 1);
  const haloGeo = new THREE.TorusGeometry(2.5, 0.14, 10, 32);
  const canopyRingGeo = new THREE.TorusGeometry(14.5, 0.75, 8, 24);
  canopyRingGeo.rotateX(Math.PI / 2);
  geometries.push(dais1, dais2, dais3, pedestal, statueBody, statueHead, haloGeo, canopyRingGeo);

  const mDais1 = new THREE.Mesh(dais1, marbleMat);
  mDais1.position.set(0, 0.18, 0);
  const mDais2 = new THREE.Mesh(dais2, templeStoneMat);
  mDais2.position.set(0, 0.66, 0);
  const mDais3 = new THREE.Mesh(dais3, marbleMat);
  mDais3.position.set(0, 1.48, 0);
  const mPed = new THREE.Mesh(pedestal, goldMat);
  mPed.position.set(0, 3.15, 0);
  const mBody = new THREE.Mesh(statueBody, marbleMat);
  mBody.position.set(0, 6.2, 0);
  const mHead = new THREE.Mesh(statueHead, crystalMat);
  mHead.position.set(0, 8.9, 0);
  const mHalo = new THREE.Mesh(haloGeo, goldMat);
  mHalo.position.set(0, 7.8, 0);
  const mCanopy = new THREE.Mesh(canopyRingGeo, templeStoneMat);
  mCanopy.position.set(0, 10.6, 0);
  group.add(mDais1, mDais2, mDais3, mPed, mBody, mHead, mHalo, mCanopy);

  // 4 Grand Walkable Staircases (N/S/E/W leading from r=19.8 up to r=7.2)
  const stepGeo = new THREE.BoxGeometry(5.6, 0.24, 1.45);
  const stairRailGeo = new THREE.BoxGeometry(0.45, 0.9, 12.2);
  geometries.push(stepGeo, stairRailGeo);
  for (const rot of [0, Math.PI, Math.PI / 2, -Math.PI / 2]) {
    const sg = new THREE.Group();
    sg.rotation.y = rot;
    for (let st = 0; st < 8; st++) {
      const rDist = 18.8 - st * 1.45;
      const yTop = 0.34 + (st + 1) * 0.21;
      const step = new THREE.Mesh(stepGeo, marbleMat);
      step.position.set(0, yTop - 0.12, rDist);
      sg.add(step);
    }
    for (const side of [-2.95, 2.95]) {
      const rail = new THREE.Mesh(stairRailGeo, templeStoneMat);
      rail.position.set(side, 1.25, 13.4);
      rail.rotation.x = 0.135;
      sg.add(rail);
    }
    group.add(sg);
  }

  // 12 Fluted Temple Colonnade Pillars around the Sanctuary Rotunda
  const colGeo = new THREE.CylinderGeometry(0.88, 1.1, 10.2, 12);
  const capGeo = new THREE.BoxGeometry(2.6, 0.72, 2.6);
  const gemGeo = new THREE.OctahedronGeometry(0.82, 0);
  geometries.push(colGeo, capGeo, gemGeo);
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2 + Math.PI / 12;
    const r = 14.5;
    const px = Math.cos(ang) * r;
    const pz = Math.sin(ang) * r;
    const col = new THREE.Mesh(colGeo, pillarMat);
    col.position.set(px, 5.4, pz);
    const base = new THREE.Mesh(capGeo, goldMat);
    base.position.set(px, 0.65, pz);
    const topCap = new THREE.Mesh(capGeo, goldMat);
    topCap.position.set(px, 10.4, pz);
    const gem = new THREE.Mesh(gemGeo, crystalMat);
    gem.position.set(px, 11.7, pz);
    group.add(col, base, topCap, gem);
  }

  // 4. Sacred Stone Portal Shrine Gates (at Apulune, Erina, Mercado Negro & North portals)
  const shrinePositions: [number, number, number][] = [
    [0, -56, 0],
    [-24, -48, 0.35],
    [42, 0, Math.PI / 2],
    [0, 56, 0],
  ];
  const shrinePadGeo = new THREE.CylinderGeometry(5.2, 6.0, 0.32, 12);
  const gatePillarGeo = new THREE.CylinderGeometry(0.65, 0.82, 6.6, 10);
  const gateLintelGeo = new THREE.BoxGeometry(6.8, 1.15, 1.5);
  geometries.push(shrinePadGeo, gatePillarGeo, gateLintelGeo);
  for (const [sx, sz, rot] of shrinePositions) {
    const sh = new THREE.Group();
    sh.position.set(sx, 0, sz);
    sh.rotation.y = rot;
    const pad = new THREE.Mesh(shrinePadGeo, marbleMat);
    pad.position.set(0, 0.16, 0);
    const pL = new THREE.Mesh(gatePillarGeo, pillarMat);
    pL.position.set(-2.5, 3.4, 0);
    const pR = new THREE.Mesh(gatePillarGeo, pillarMat);
    pR.position.set(2.5, 3.4, 0);
    const lintel = new THREE.Mesh(gateLintelGeo, templeStoneMat);
    lintel.position.set(0, 7.0, 0);
    const crest = new THREE.Mesh(gemGeo, crystalMat);
    crest.position.set(0, 8.2, 0);
    sh.add(pad, pL, pR, lintel, crest);
    group.add(sh);
  }

  // 5. Real Shaiya 3D Sanctuary Foliage & Ruin Props (loaded from real OBJ2 files!)
  const treePlacements: PropScatterPlacement[] = [];
  const lanternPlacements: PropScatterPlacement[] = [];
  const avoidPortalOrNpc = (px: number, pz: number) => {
    if (Math.hypot(px, pz) < 31) return true; // inside canal/sanctuary
    if (Math.abs(px) < 7.2 || Math.abs(pz) < 7.2) return true; // walkways
    if (Math.hypot(px, pz + 32) < 9 || Math.hypot(px, pz + 42) < 12) return true; // spawn & NPCs
    for (const [sx, sz] of shrinePositions) {
      if (Math.hypot(px - sx, pz - sz) < 10) return true;
    }
    return false;
  };
  for (let i = 0; i < 48; i++) {
    const ang = (i / 48) * Math.PI * 2 + (i % 5) * 0.08;
    const r = 34 + (i % 4) * 14;
    if (r > half - 10) continue;
    const tx = Math.cos(ang) * r;
    const tz = Math.sin(ang) * r;
    if (avoidPortalOrNpc(tx, tz)) continue;
    const gy = sampleGardenGround(tx, tz);
    treePlacements.push({
      x: tx,
      y: gy - 0.15,
      z: tz,
      yaw: (i * 1.37) % (Math.PI * 2),
      scale: 0.58 + (i % 3) * 0.14,
      variant: i,
    });
  }
  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * Math.PI * 2 + 0.19;
    const r = 29.5;
    const lx = Math.cos(ang) * r;
    const lz = Math.sin(ang) * r;
    if (Math.abs(lx) < 6.5 || Math.abs(lz) < 6.5) continue;
    lanternPlacements.push({
      x: lx,
      y: 0,
      z: lz,
      yaw: ang,
      scale: 0.72,
      variant: i,
    });
  }

  const [foliageProps, templeProps] = await Promise.all([
    scatterDonorObjProps('/shaiya/objects2_1.bin', treePlacements, fogColor, {
      maxRadius: 19,
      maxModels: 8,
      cutoutOnly: true,
    }),
    scatterDonorObjProps('/shaiya/objects2_73.bin', lanternPlacements, fogColor, {
      maxRadius: 8,
      maxModels: 6,
    }),
  ]);
  group.add(foliageProps.group, templeProps.group);

  // Atmospheric Goddess Light
  const hemi = new THREE.HemisphereLight(
    isFury ? 0xe0d4ff : 0xdff9ff,
    isFury ? 0x261d2e : 0x2a452e,
    1.18
  );
  const sun = new THREE.DirectionalLight(isFury ? 0xffe0d6 : 0xfff4d6, 0.9);
  sun.position.set(42, 72, 28);
  group.add(hemi, sun);

  // Build detailed Sanctuary Minimap canvas
  const mmSize = 256;
  const mmCanvas = document.createElement('canvas');
  mmCanvas.width = mmSize;
  mmCanvas.height = mmSize;
  const mmCtx = mmCanvas.getContext('2d');
  if (mmCtx) {
    mmCtx.fillStyle = isFury ? '#202b24' : '#264428';
    mmCtx.fillRect(0, 0, mmSize, mmSize);
    const toPx = (v: number) => (v / (half * 2) + 0.5) * mmSize;
    const toZ = (v: number) => (0.5 - v / (half * 2)) * mmSize;
    const sc = mmSize / (half * 2);

    // Outer rocky rim
    mmCtx.strokeStyle = '#5f645c';
    mmCtx.lineWidth = 10;
    mmCtx.beginPath();
    mmCtx.arc(128, 128, (half - 6) * sc, 0, Math.PI * 2);
    mmCtx.stroke();

    // Reflecting moat
    mmCtx.strokeStyle = isFury ? '#363b7a' : '#2283a4';
    mmCtx.lineWidth = 7 * sc;
    mmCtx.beginPath();
    mmCtx.arc(128, 128, 24.1 * sc, 0, Math.PI * 2);
    mmCtx.stroke();

    // Marble cross walkways + bridges
    mmCtx.fillStyle = isFury ? '#8c839c' : '#cfc9ba';
    mmCtx.fillRect(toPx(-4.3), toZ(half * 0.72), 8.6 * sc, half * 1.44 * sc);
    mmCtx.fillRect(toPx(-half * 0.72), toZ(4.3), half * 1.44 * sc, 8.6 * sc);

    // 3-tier sanctuary dais
    mmCtx.fillStyle = isFury ? '#a59ab5' : '#e4decb';
    mmCtx.beginPath();
    mmCtx.arc(128, 128, 20 * sc, 0, Math.PI * 2);
    mmCtx.fill();
    mmCtx.fillStyle = isFury ? '#d97757' : '#e8c45e';
    mmCtx.beginPath();
    mmCtx.arc(128, 128, 7.6 * sc, 0, Math.PI * 2);
    mmCtx.fill();
  }

  const bmin = new THREE.Vector3(-half, -1, -half);
  const bmax = new THREE.Vector3(half, 18, half);

  const resolveGardenPos = (x: number, z: number): { x: number; z: number } => {
    const r = Math.hypot(x, z);
    const maxR = half - 8;
    if (r > maxR) {
      const k = maxR / r;
      return { x: x * k, z: z * k };
    }
    return { x, z };
  };

  return {
    mapId,
    bmin,
    bmax,
    hHalf: half,
    group,
    minimapUrl: getRealMinimapUrl(mapId) ?? mmCanvas.toDataURL('image/png'),
    getHeight: (x: number, z: number) => {
      const r = Math.hypot(x, z);
      const onWalkCross = Math.abs(x) < 4.5 || Math.abs(z) < 4.5;
      if (r <= 7.6) return 1.94;
      if (r <= 13.0) {
        if (Math.abs(x) < 2.9 || Math.abs(z) < 2.9) {
          const dAlong = Math.max(Math.abs(x), Math.abs(z));
          const t = Math.max(0, Math.min(1, (13.0 - dAlong) / 5.4));
          return 1.05 + t * (1.94 - 1.05);
        }
        return 1.05;
      }
      if (r <= 20.2) {
        if (Math.abs(x) < 2.9 || Math.abs(z) < 2.9) {
          const dAlong = Math.max(Math.abs(x), Math.abs(z));
          const t = Math.max(0, Math.min(1, (20.2 - dAlong) / 7.2));
          return 0.28 + t * (1.05 - 0.28);
        }
        return 0.36;
      }
      // Bridges over the reflecting canal (r = 20.5..27.7)
      if (r >= 20.2 && r <= 28.2 && onWalkCross) return 0.51;
      if (onWalkCross && r < half * 0.72) return 0.22;
      return sampleGardenGround(x, z);
    },
    clampPos: resolveGardenPos,
    resolveMove: (_ox: number, _oz: number, nx: number, nz: number) => resolveGardenPos(nx, nz),
    dispose: () => {
      for (const g of geometries) g.dispose();
      for (const m of materials) m.dispose();
      for (const t of ownedTextures) t.dispose();
      foliageProps.dispose();
      templeProps.dispose();
    },
  };
}

export async function loadShaiyaDungeon(
  dungeonUrl: string,
  mapId: number,
  hHalf: number,
  fogColor = new THREE.Color(0.1, 0.12, 0.16),
  hasMinimapPng = false
): Promise<ShaiyaDungeonData> {
  const buildFallback = () =>
    mapId === 34
      ? buildGardenOfGoddessSanctuary(mapId, hHalf, fogColor)
      : buildProceduralDungeon(mapId, hHalf, fogColor);

  const res = await fetch(dungeonUrl);
  const contentType = res.headers.get('content-type')?.toLowerCase() ?? '';
  if (!res.ok || contentType.includes('text/html')) {
    return await buildFallback();
  }
  const buf = await res.arrayBuffer();
  if (buf.byteLength < 12) {
    return await buildFallback();
  }
  const r = new BinaryReader(buf);

  const magic = r.readTag(4);
  if (magic !== 'DUN1') {
    return await buildFallback();
  }

  const bmin = new THREE.Vector3(r.readFloat32(), r.readFloat32(), r.readFloat32());
  const bmax = new THREE.Vector3(r.readFloat32(), r.readFloat32(), r.readFloat32());

  const nt = r.readInt32();
  const textures: (DecodedTexture | null)[] = [];
  for (let i = 0; i < nt; i++) {
    textures.push(readShaiya16Texture(r, THREE.RepeatWrapping, true));
  }

  const nm = r.readInt32();
  const fallbackTex = new THREE.DataTexture(new Uint8Array([140, 134, 128, 255]), 1, 1, THREE.RGBAFormat);
  fallbackTex.needsUpdate = true;

  const matCache = new Map<number, THREE.ShaderMaterial>();
  const getMat = (texIdx: number): THREE.ShaderMaterial => {
    const cached = matCache.get(texIdx);
    if (cached) return cached;
    const dt = texIdx >= 0 && texIdx < nt ? textures[texIdx] : null;
    const mat = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: DUN_VERT,
      fragmentShader: DUN_FRAG,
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
  const geometries: THREE.BufferGeometry[] = [];
  const ceilingTris: ColTri[] = [];
  const extraFloors: ColTri[] = [];

  for (let m = 0; m < nm; m++) {
    const texIdx = r.readInt32();
    const nv = r.readInt32();
    const ni = r.readInt32();

    const pos = new Float32Array(nv * 3);
    const norm = new Float32Array(nv * 3);
    const uv = new Float32Array(nv * 2);
    const col = new Float32Array(nv * 4);

    for (let i = 0; i < nv; i++) {
      pos[i * 3] = r.readFloat32();
      pos[i * 3 + 1] = r.readFloat32();
      pos[i * 3 + 2] = r.readFloat32();
      norm[i * 3] = r.readFloat32();
      norm[i * 3 + 1] = r.readFloat32();
      norm[i * 3 + 2] = r.readFloat32();
      uv[i * 2] = r.readFloat32();
      uv[i * 2 + 1] = r.readFloat32();
      const b0 = r.readUint8();
      const b1 = r.readUint8();
      const b2 = r.readUint8();
      const b3 = r.readUint8();
      // BGRA in D3D9 vertex diffuse
      col[i * 4] = b2 / 255;
      col[i * 4 + 1] = b1 / 255;
      col[i * 4 + 2] = b0 / 255;
      col[i * 4 + 3] = b3 / 255;
    }

    const idx = new Uint16Array(ni);
    for (let i = 0; i < ni; i++) {
      idx[i] = r.readUint16();
    }

    // Collect downward-facing ceiling triangles from visual mesh to reject roof caps
    for (let k = 0; k + 2 < ni; k += 3) {
      const ia = idx[k] * 3;
      const ib = idx[k + 1] * 3;
      const ic = idx[k + 2] * 3;
      const ax = pos[ia], ay = pos[ia + 1], az = pos[ia + 2];
      const bx = pos[ib], by = pos[ib + 1], bz = pos[ib + 2];
      const cx = pos[ic], cy = pos[ic + 1], cz = pos[ic + 2];
      const ny = triNormalY(ax, ay, az, bx, by, bz, cx, cy, cz);
      if (ny < -0.35) {
        ceilingTris.push({
          ax, ay, az, bx, by, bz, cx, cy, cz,
          cyMean: (ay + by + cy) / 3,
        });
      } else if (mapId === 42 && ny > 0.85) {
        // Ensure Map 42's visual 2nd-floor balcony decks (incl. South wooden balcony omitted from col_tris) are walkable
        const cyMean = (ay + by + cy) / 3;
        const czMean = (az + bz + cz) / 3;
        if (cyMean > 10.9 && cyMean < 11.8 && czMean > -3.0 && czMean < 13.5) {
          extraFloors.push({
            ax, ay, az, bx, by, bz, cx, cy, cz,
            cyMean,
          });
        }
      }
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geom.setAttribute('normal', new THREE.BufferAttribute(norm, 3));
    geom.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    geom.setAttribute('aColor', new THREE.BufferAttribute(col, 4));
    geom.setIndex(new THREE.BufferAttribute(idx, 1));
    geom.computeBoundingSphere();
    geometries.push(geom);

    const mesh = new THREE.Mesh(geom, getMat(texIdx));
    mesh.frustumCulled = false;
    group.add(mesh);
  }

  // Map 42 (Mercado Negro): add connecting staircases between ground floor (Y=0.95) and 2nd-floor balconies (Y=11.34)
  if (mapId === 42) {
    interface StairSpec {
      cx: number;
      width: number;
      zStart: number;
      zEnd: number;
      yStart: number;
      yEnd: number;
      steps: number;
      treadTex: number;
      sideTex: number;
      railWidth: number;
    }

    const stairs: StairSpec[] = [
      // 1. North-East Grand Stone Staircase -> North Stone Balcony (exact 2.21m railing opening at X=14.0, Z=-21.28)
      {
        cx: 14.0,
        width: 2.08,
        zStart: -5.4,
        zEnd: -21.05,
        yStart: 0.95,
        yEnd: 11.34,
        steps: 26,
        treadTex: Math.min(19, Math.max(0, nt - 1)),
        sideTex: Math.min(6, Math.max(0, nt - 1)),
        railWidth: 0.14,
      },
      // 2. West Wing Stone Staircase -> West Stone Balcony (exact 1.46m railing opening at X=-35.01, Z=-11.80)
      {
        cx: -35.01,
        width: 1.4,
        zStart: 2.85,
        zEnd: -11.55,
        yStart: 0.95,
        yEnd: 11.34,
        steps: 24,
        treadTex: Math.min(19, Math.max(0, nt - 1)),
        sideTex: Math.min(6, Math.max(0, nt - 1)),
        railWidth: 0.12,
      },
      // 3. South Wooden Balcony Staircase -> South Wooden Balcony (opening at X=1.78, Z=-2.31)
      {
        cx: 1.78,
        width: 1.84,
        zStart: -17.35,
        zEnd: -2.45,
        yStart: 0.95,
        yEnd: 11.34,
        steps: 25,
        treadTex: Math.min(7, Math.max(0, nt - 1)),
        sideTex: Math.min(6, Math.max(0, nt - 1)),
        railWidth: 0.13,
      },
    ];

    const addBoxToBuffers = (
      positions: number[],
      normals: number[],
      uvs: number[],
      colors: number[],
      indices: number[],
      x0: number, x1: number,
      y0: number, y1: number,
      z0: number, z1: number,
      cr: number, cg: number, cb: number
    ) => {
      const minX = Math.min(x0, x1), maxX = Math.max(x0, x1);
      const minY = Math.min(y0, y1), maxY = Math.max(y0, y1);
      const minZ = Math.min(z0, z1), maxZ = Math.max(z0, z1);
      const dx = Math.max(0.2, (maxX - minX) * 0.45);
      const dy = Math.max(0.2, (maxY - minY) * 0.45);
      const dz = Math.max(0.2, (maxZ - minZ) * 0.45);

      const pushQuad = (
        p0: [number, number, number],
        p1: [number, number, number],
        p2: [number, number, number],
        p3: [number, number, number],
        nx: number, ny: number, nz: number,
        uSpan: number, vSpan: number
      ) => {
        const base = positions.length / 3;
        positions.push(...p0, ...p1, ...p2, ...p3);
        normals.push(nx, ny, nz, nx, ny, nz, nx, ny, nz, nx, ny, nz);
        uvs.push(0, 0, uSpan, 0, uSpan, vSpan, 0, vSpan);
        for (let k = 0; k < 4; k++) colors.push(cr, cg, cb, 1.0);
        indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
      };

      // Top
      pushQuad([minX, maxY, minZ], [maxX, maxY, minZ], [maxX, maxY, maxZ], [minX, maxY, maxZ], 0, 1, 0, dx, dz);
      // Front (+Z)
      pushQuad([minX, minY, maxZ], [maxX, minY, maxZ], [maxX, maxY, maxZ], [minX, maxY, maxZ], 0, 0, 1, dx, dy);
      // Back (-Z)
      pushQuad([maxX, minY, minZ], [minX, minY, minZ], [minX, maxY, minZ], [maxX, maxY, minZ], 0, 0, -1, dx, dy);
      // Left (-X)
      pushQuad([minX, minY, minZ], [minX, minY, maxZ], [minX, maxY, maxZ], [minX, maxY, minZ], -1, 0, 0, dz, dy);
      // Right (+X)
      pushQuad([maxX, minY, maxZ], [maxX, minY, minZ], [maxX, maxY, minZ], [maxX, maxY, maxZ], 1, 0, 0, dz, dy);
    };

    const addSlopedPrism = (
      positions: number[],
      normals: number[],
      uvs: number[],
      colors: number[],
      indices: number[],
      x0: number, x1: number,
      zA: number, yAtop: number, yAbot: number,
      zB: number, yBtop: number, yBbot: number,
      cr: number, cg: number, cb: number
    ) => {
      const minX = Math.min(x0, x1), maxX = Math.max(x0, x1);
      const dz = Math.max(0.5, Math.abs(zB - zA) * 0.45);
      const dy = Math.max(0.5, Math.abs(yBtop - yAbot) * 0.45);
      const sx = Math.max(0.2, (maxX - minX) * 0.45);
      const pushQuad = (
        p0: [number, number, number],
        p1: [number, number, number],
        p2: [number, number, number],
        p3: [number, number, number],
        nx: number, ny: number, nz: number,
        uSpan: number, vSpan: number
      ) => {
        const base = positions.length / 3;
        positions.push(...p0, ...p1, ...p2, ...p3);
        normals.push(nx, ny, nz, nx, ny, nz, nx, ny, nz, nx, ny, nz);
        uvs.push(0, 0, uSpan, 0, uSpan, vSpan, 0, vSpan);
        for (let k = 0; k < 4; k++) colors.push(cr, cg, cb, 1.0);
        indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
      };
      const len = Math.hypot(yBtop - yAbot, zB - zA) || 1;
      const nyTop = Math.abs(zB - zA) / len;
      const nzTop = -Math.sign(zB - zA) * ((yBtop - yAbot) / len);
      // Top ramp
      pushQuad([minX, yAtop, zA], [maxX, yAtop, zA], [maxX, yBtop, zB], [minX, yBtop, zB], 0, nyTop, nzTop, sx, dz);
      // Left (-X)
      pushQuad([minX, yAbot, zA], [minX, yBbot, zB], [minX, yBtop, zB], [minX, yAtop, zA], -1, 0, 0, dz, dy);
      // Right (+X)
      pushQuad([maxX, yBbot, zB], [maxX, yAbot, zA], [maxX, yAtop, zA], [maxX, yBtop, zB], 1, 0, 0, dz, dy);
    };

    const addWalkQuad = (
      x0: number, y0: number, z0: number,
      x1: number, y1: number, z1: number,
      x2: number, y2: number, z2: number,
      x3: number, y3: number, z3: number
    ) => {
      extraFloors.push(
        { ax: x0, ay: y0, az: z0, bx: x1, by: y1, bz: z1, cx: x2, cy: y2, cz: z2, cyMean: (y0 + y1 + y2) / 3 },
        { ax: x0, ay: y0, az: z0, bx: x2, by: y2, bz: z2, cx: x3, cy: y3, cz: z3, cyMean: (y0 + y2 + y3) / 3 }
      );
    };

    for (const st of stairs) {
      const tPos: number[] = [], tNorm: number[] = [], tUv: number[] = [], tCol: number[] = [], tIdx: number[] = [];
      const sPos: number[] = [], sNorm: number[] = [], sUv: number[] = [], sCol: number[] = [], sIdx: number[] = [];
      const xL = st.cx - st.width * 0.5;
      const xR = st.cx + st.width * 0.5;
      const totalDz = st.zEnd - st.zStart;
      const totalDy = st.yEnd - st.yStart;
      const dirZ = Math.sign(totalDz) || 1;

      for (let i = 0; i < st.steps; i++) {
        const f0 = i / st.steps;
        const f1 = (i + 1) / st.steps;
        const z0 = st.zStart + totalDz * f0;
        const z1 = st.zStart + totalDz * f1;
        const yTop = st.yStart + totalDy * f1;
        const yBase = Math.max(st.yStart - 0.05, yTop - 1.15);
        addBoxToBuffers(tPos, tNorm, tUv, tCol, tIdx, xL, xR, yBase, yTop, z0, z1, 0.72, 0.68, 0.63);
      }

      // Solid sloped stringer balustrades + corner newel posts
      addSlopedPrism(
        sPos, sNorm, sUv, sCol, sIdx,
        xL - st.railWidth, xL,
        st.zStart, st.yStart + 1.05, st.yStart,
        st.zEnd, st.yEnd + 1.05, st.yStart,
        0.65, 0.62, 0.58
      );
      addSlopedPrism(
        sPos, sNorm, sUv, sCol, sIdx,
        xR, xR + st.railWidth,
        st.zStart, st.yStart + 1.05, st.yStart,
        st.zEnd, st.yEnd + 1.05, st.yStart,
        0.65, 0.62, 0.58
      );
      // Solid masonry core under the stairs so underside looks supported from ground floor
      addSlopedPrism(
        sPos, sNorm, sUv, sCol, sIdx,
        xL, xR,
        st.zStart, st.yStart + 0.05, st.yStart,
        st.zEnd, st.yEnd - 0.15, st.yStart,
        0.58, 0.55, 0.52
      );
      // Entry & top stone newel posts
      addBoxToBuffers(
        sPos, sNorm, sUv, sCol, sIdx,
        xL - st.railWidth - 0.04, xL + 0.02,
        st.yStart, st.yStart + 1.25,
        st.zStart - 0.14, st.zStart + 0.14,
        0.68, 0.65, 0.60
      );
      addBoxToBuffers(
        sPos, sNorm, sUv, sCol, sIdx,
        xR - 0.02, xR + st.railWidth + 0.04,
        st.yStart, st.yStart + 1.25,
        st.zStart - 0.14, st.zStart + 0.14,
        0.68, 0.65, 0.60
      );

      for (const [arrP, arrN, arrU, arrC, arrI, tex] of [
        [tPos, tNorm, tUv, tCol, tIdx, st.treadTex] as const,
        [sPos, sNorm, sUv, sCol, sIdx, st.sideTex] as const,
      ]) {
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(arrP, 3));
        g.setAttribute('normal', new THREE.Float32BufferAttribute(arrN, 3));
        g.setAttribute('uv', new THREE.Float32BufferAttribute(arrU, 2));
        g.setAttribute('aColor', new THREE.Float32BufferAttribute(arrC, 4));
        g.setIndex(arrI);
        g.computeBoundingSphere();
        geometries.push(g);
        const stairMesh = new THREE.Mesh(g, getMat(tex));
        stairMesh.frustumCulled = false;
        group.add(stairMesh);
      }

      // Smooth walkable collision ramp + entry apron + top landing overlapping 2nd floor
      const zEntry = st.zStart - dirZ * 0.55;
      const zTopOver = st.zEnd + dirZ * 0.45;
      addWalkQuad(xL, st.yStart, zEntry, xR, st.yStart, zEntry, xR, st.yStart, st.zStart, xL, st.yStart, st.zStart);
      addWalkQuad(xL, st.yStart, st.zStart, xR, st.yStart, st.zStart, xR, st.yEnd, st.zEnd, xL, st.yEnd, st.zEnd);
      addWalkQuad(xL, st.yEnd, st.zEnd, xR, st.yEnd, st.zEnd, xR, st.yEnd, zTopOver, xL, st.yEnd, zTopOver);
    }
  }

  // Parse collision triangles & keep ONLY walkable interior floor triangles
  // (exclude vertical walls |ny| <= 0.35, ceilings ny < -0.35, and exterior roof caps above ceilings)
  const nc = r.readInt32();
  const rawFloors: ColTri[] = [...extraFloors];
  const CELL = 6.0;
  const indexToGrid = (tris: ColTri[]): Map<string, number[]> => {
    const g = new Map<string, number[]>();
    for (let ti = 0; ti < tris.length; ti++) {
      const t = tris[ti];
      const minGx = Math.floor(Math.min(t.ax, t.bx, t.cx) / CELL);
      const maxGx = Math.floor(Math.max(t.ax, t.bx, t.cx) / CELL);
      const minGz = Math.floor(Math.min(t.az, t.bz, t.cz) / CELL);
      const maxGz = Math.floor(Math.max(t.az, t.bz, t.cz) / CELL);
      for (let gx = minGx; gx <= maxGx; gx++) {
        for (let gz = minGz; gz <= maxGz; gz++) {
          const key = `${gx},${gz}`;
          let list = g.get(key);
          if (!list) {
            list = [];
            g.set(key, list);
          }
          list.push(ti);
        }
      }
    }
    return g;
  };

  for (let i = 0; i < nc; i++) {
    const ax = r.readFloat32();
    const ay = r.readFloat32();
    const az = r.readFloat32();
    const bx = r.readFloat32();
    const by = r.readFloat32();
    const bz = r.readFloat32();
    const cx = r.readFloat32();
    const cy = r.readFloat32();
    const cz = r.readFloat32();
    const ny = triNormalY(ax, ay, az, bx, by, bz, cx, cy, cz);
    const tri: ColTri = {
      ax, ay, az, bx, by, bz, cx, cy, cz,
      cyMean: (ay + by + cy) / 3,
    };
    if (ny > 0.35) {
      rawFloors.push(tri);
    } else if (ny < -0.35) {
      ceilingTris.push(tri);
    }
  }

  const rawFloorGrid = indexToGrid(rawFloors);
  const ceilGrid = indexToGrid(ceilingTris);

  const floorTris: ColTri[] = [];
  let sumY = 0;
  let minFloorY = Infinity;
  for (const t of rawFloors) {
    const mx = (t.ax + t.bx + t.cx) / 3;
    const my = t.cyMean;
    const mz = (t.az + t.bz + t.cz) / 3;
    const gx = Math.floor(mx / CELL);
    const gz = Math.floor(mz / CELL);
    const cList = ceilGrid.get(`${gx},${gz}`);
    const fList = rawFloorGrid.get(`${gx},${gz}`);

    let hasCeilingBelowWithRoom = false;
    let hasCeilingAbove = false;
    if (cList) {
      for (const ci of cList) {
        const cy = pointInTriY(mx, mz, ceilingTris[ci], 0.04);
        if (cy === null) continue;
        if (cy > my + 1.5) {
          hasCeilingAbove = true;
        } else if (cy < my - 0.1 && fList && !hasCeilingBelowWithRoom) {
          for (const fi of fList) {
            const fy = pointInTriY(mx, mz, rawFloors[fi], 0.04);
            if (fy !== null && fy < cy - 2.2) {
              hasCeilingBelowWithRoom = true;
              break;
            }
          }
        }
      }
    }
    // Exterior roof cap sits above a ceiling with a room below it AND has no building ceiling above it
    const isRoofCap = hasCeilingBelowWithRoom && !hasCeilingAbove;
    if (!isRoofCap) {
      floorTris.push(t);
      sumY += my;
      if (my < minFloorY) minFloorY = my;
    }
  }

  const activeFloors = floorTris.length > 0 ? floorTris : rawFloors;
  if (!Number.isFinite(minFloorY)) minFloorY = 0;
  const grid = indexToGrid(activeFloors);
  const fallbackY =
    activeFloors.length > 0
      ? (floorTris.length > 0 ? sumY / activeFloors.length : activeFloors[0].cyMean)
      : (bmin.y + bmax.y) * 0.15;

  const getSpawnCeilingCap = (x: number, z: number): number => {
    const gx = Math.floor(x / CELL);
    const gz = Math.floor(z / CELL);
    let minInteriorCeil = Infinity;
    const cSeen = new Set<number>();
    const floorVals: number[] = [];
    const fSeen = new Set<number>();

    for (let dx = -1; dx <= 1; dx++) {
      for (let dz = -1; dz <= 1; dz++) {
        const fList = grid.get(`${gx + dx},${gz + dz}`);
        if (fList) {
          for (const fi of fList) {
            if (fSeen.has(fi)) continue;
            fSeen.add(fi);
            const fy = pointInTriY(x, z, activeFloors[fi], 0.04);
            if (fy !== null) floorVals.push(fy);
          }
        }
      }
    }
    for (let dx = -1; dx <= 1; dx++) {
      for (let dz = -1; dz <= 1; dz++) {
        const cList = ceilGrid.get(`${gx + dx},${gz + dz}`);
        if (!cList) continue;
        for (const ci of cList) {
          if (cSeen.has(ci)) continue;
          cSeen.add(ci);
          const cy = pointInTriY(x, z, ceilingTris[ci], 0.04);
          if (cy === null) continue;
          if (floorVals.some((fy) => fy < cy - 2.2) && cy < minInteriorCeil) {
            minInteriorCeil = cy;
          }
        }
      }
    }
    return minInteriorCeil < Infinity ? minInteriorCeil - 0.1 : Infinity;
  };

  const getHeight = (x: number, z: number, refY?: number): number => {
    if (activeFloors.length === 0) return fallbackY;
    const gx = Math.floor(x / CELL);
    const gz = Math.floor(z / CELL);
    let bestBelow = -Infinity;
    let bestAny = -Infinity;
    let bestAnyDist = Infinity;
    const maxHead = refY !== undefined ? refY + 2.2 : getSpawnCeilingCap(x, z);
    const seen = new Set<number>();

    for (let dx = -1; dx <= 1; dx++) {
      for (let dz = -1; dz <= 1; dz++) {
        const list = grid.get(`${gx + dx},${gz + dz}`);
        if (!list) continue;
        for (const ti of list) {
          if (seen.has(ti)) continue;
          seen.add(ti);
          const y = pointInTriY(x, z, activeFloors[ti]);
          if (y === null) continue;
          if (y <= maxHead && y > bestBelow) {
            bestBelow = y;
          }
          const d = refY !== undefined ? Math.abs(y - refY) : 0;
          if (bestAny === -Infinity || d < bestAnyDist) {
            bestAny = y;
            bestAnyDist = d;
          }
        }
      }
    }
    if (bestBelow > -Infinity) return bestBelow;
    if (bestAny > -Infinity) return bestAny;

    // Fallback: nearest interior floor triangle centroid
    let minD2 = Infinity;
    let ny = fallbackY;
    for (const t of activeFloors) {
      const tx = (t.ax + t.bx + t.cx) / 3 - x;
      const tz = (t.az + t.bz + t.cz) / 3 - z;
      const d2 = tx * tx + tz * tz;
      if (d2 < minD2) {
        minD2 = d2;
        ny = t.cyMean;
      }
    }
    return ny;
  };

  const hasFloorAt = (x: number, z: number, refY?: number): boolean => {
    if (activeFloors.length === 0) return true;
    const gx = Math.floor(x / CELL);
    const gz = Math.floor(z / CELL);
    const maxHead = refY !== undefined ? refY + 2.4 : Infinity;
    // When elevated high on an upper floor or staircase, block sudden sheer drops (>2.4m) so balcony railings act solid
    const minFoot = refY !== undefined && refY > minFloorY + 4.5 ? refY - 2.4 : -Infinity;
    for (let dx = -1; dx <= 1; dx++) {
      for (let dz = -1; dz <= 1; dz++) {
        const list = grid.get(`${gx + dx},${gz + dz}`);
        if (!list) continue;
        for (const ti of list) {
          const y = pointInTriY(x, z, activeFloors[ti], 0.005);
          if (y !== null && y <= maxHead && y >= minFoot) return true;
        }
      }
    }
    return false;
  };

  const clampPos = (x: number, z: number) => ({
    x: Math.max(bmin.x + 1.2, Math.min(bmax.x - 1.2, x)),
    z: Math.max(bmin.z + 1.2, Math.min(bmax.z - 1.2, z)),
  });

  const resolveMove = (ox: number, oz: number, nx: number, nz: number, refY?: number) => {
    const c = clampPos(nx, nz);
    if (!hasFloorAt(ox, oz, refY)) {
      return c;
    }
    if (hasFloorAt(c.x, c.z, refY)) return c;
    if (hasFloorAt(c.x, oz, refY)) return { x: c.x, z: oz };
    if (hasFloorAt(ox, c.z, refY)) return { x: ox, z: c.z };
    return { x: ox, z: oz };
  };

  const minimapUrl =
    getRealMinimapUrl(mapId) ??
    (hasMinimapPng
      ? `/shaiya/minimap_d_${mapId}.png`
      : buildFallbackDungeonMinimap(bmin, bmax, activeFloors));

  return {
    mapId,
    bmin,
    bmax,
    hHalf,
    group,
    minimapUrl,
    getHeight,
    clampPos,
    resolveMove,
    dispose: () => {
      for (const g of geometries) g.dispose();
      for (const m of matCache.values()) m.dispose();
      for (const dt of textures) dt?.texture.dispose();
      fallbackTex.dispose();
    },
  };
}
