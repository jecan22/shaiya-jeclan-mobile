import * as THREE from 'three';
import { BinaryReader } from './binUtils';

export const WATER_Y = 0.0;
export const FX_VIEW_RANGE = 240;

export const FX_KIND = {
  FIRE: 1,
  PORTAL: 2,
  FALL: 3,
  SPLASH: 4,
  RIPPLE: 5,
  FIREFLY: 6,
  SMOKE: 7,
  TORCH: 8,
  FOUNTAIN: 9,
  WATERMILL: 10,
  LAMP: 11,
  LEAF: 12,
  DUST: 13,
  SUNBEAM: 14,
  DRIP: 15,
  MIST: 16,
  FORGE: 17,
  GREEN_PILLAR: 18,
  LAVA: 19,
  FOUNTAIN_ENTRY: 20,
} as const;

export interface FxInstance {
  kind: number;
  x: number;
  y: number;
  z: number;
  scale: number;
  phase: number;
}

interface DynamicRipple {
  kind: number;
  x: number;
  y: number;
  z: number;
  scale: number;
  bornSec: number;
  durationSec: number;
}

export type SkillFxPreset =
  | 'slash'
  | 'whirlwind'
  | 'fire'
  | 'hellfire'
  | 'ice'
  | 'lightning'
  | 'dark'
  | 'arrow'
  | 'heal'
  | 'buff'
  | 'mount_summon'
  | 'mount_step';

interface DynamicFxParticle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  startSize: number;
  endSize: number;
  tile: number;
  r: number;
  g: number;
  b: number;
  alpha: number;
  bornSec: number;
  durationSec: number;
  flat: boolean;
  spin: number;
}

// Tile indices inside the 4x4 FX atlas
const T_FIRE3 = 0;
const T_FIRE4 = 5; // Real orange-red flame in fx_1.bin (tile 1 is 99.2% blank)
const T_SMOKE = 3;
const T_BFIRE = 4;
const T_TWIST = 6;
const T_FALL = 7;
const T_WAVE = 9;
const T_PARTICLE = 10;
const T_GLOW = 12;
const T_RING = 13;
const T_SPA = 14;

const MAX_ADD_QUADS = 2400;
const MAX_ALPHA_QUADS = 900;
const LIGHT_POOL_SIZE = 6;

type EnvFxMapData = Record<string, [number, number, number, number, number][]>;

interface RealMeshDef {
  verts: number[];
  uvs: number[];
  indices: number[];
  du: number;
  dv: number;
  maxKf: number;
}
type RealMeshPack = Record<string, RealMeshDef>;

interface RealFxTexPack {
  water001: THREE.Texture | null;
  water007: THREE.Texture | null;
  wave03: THREE.Texture | null;
  smow00: THREE.Texture | null;
  particle004: THREE.Texture | null;
  particle008: THREE.Texture | null;
  lamp001: THREE.Texture | null;
  light002: THREE.Texture | null;
  ofire00: THREE.Texture | null;
  ofire01: THREE.Texture | null;
  ofire02: THREE.Texture | null;
  twistring02: THREE.Texture | null;
  wavert00: THREE.Texture | null;
  fire004: THREE.Texture | null;
}

let envFxCachePromise: Promise<EnvFxMapData | null> | null = null;
let realMeshCachePromise: Promise<RealMeshPack | null> | null = null;
let realTexCachePromise: Promise<RealFxTexPack> | null = null;
let sharedBumpTex: THREE.Texture | null = null;
let bumpLoadStarted = false;

function loadEnvFxMapJson(): Promise<EnvFxMapData | null> {
  if (!envFxCachePromise) {
    envFxCachePromise = fetch('/shaiya/env_fx_maps.json')
      .then((res) => (res.ok ? (res.json() as Promise<EnvFxMapData>) : null))
      .catch(() => null);
  }
  return envFxCachePromise;
}

function loadRealFxMeshes(): Promise<RealMeshPack | null> {
  if (!realMeshCachePromise) {
    realMeshCachePromise = fetch('/shaiya/real_fx_meshes.json')
      .then((res) => (res.ok ? (res.json() as Promise<RealMeshPack>) : null))
      .catch(() => null);
  }
  return realMeshCachePromise;
}

function loadTexAsync(loader: THREE.TextureLoader, url: string, repeat: boolean): Promise<THREE.Texture | null> {
  return new Promise((resolve) => {
    loader.load(
      url,
      (tex) => {
        tex.flipY = false;
        tex.wrapS = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
        tex.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
        tex.magFilter = THREE.LinearFilter;
        tex.minFilter = THREE.LinearFilter;
        tex.colorSpace = THREE.NoColorSpace;
        tex.needsUpdate = true;
        resolve(tex);
      },
      undefined,
      () => resolve(null)
    );
  });
}

function loadRealFxTextures(): Promise<RealFxTexPack> {
  if (!realTexCachePromise) {
    const loader = new THREE.TextureLoader();
    const keys: (keyof RealFxTexPack)[] = [
      'water001', 'water007', 'wave03', 'smow00', 'particle004', 'particle008',
      'lamp001', 'light002', 'ofire00', 'ofire01', 'ofire02', 'twistring02', 'wavert00', 'fire004',
    ];
    realTexCachePromise = Promise.all(
      keys.map((k) => loadTexAsync(loader, `/shaiya/fx_tex/${k}.png`, k === 'water001' || k === 'water007'))
    ).then((loaded) => {
      const pack = {} as RealFxTexPack;
      keys.forEach((k, i) => {
        pack[k] = loaded[i];
      });
      return pack;
    });
  }
  return realTexCachePromise;
}

const FOUNTAIN_MESH_VERT = /* glsl */ `
out vec2 vUv;
out float vDist;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  vUv = uv;
  vDist = -mv.z;
}
`;

const FOUNTAIN_MESH_FRAG = /* glsl */ `
precision mediump float;
in vec2 vUv;
in float vDist;
uniform sampler2D uTex;
uniform vec2 uScroll;
uniform float uTime;
uniform vec3 uTint;
uniform float uAlpha;
uniform float uAdditive;
uniform float uEdgeFade;
out vec4 fragColor;
void main() {
  vec2 uv1 = vUv + uScroll * uTime;
  vec2 uv2 = vUv * vec2(1.18, 0.92) + uScroll * uTime * 1.38 + vec2(0.31, 0.17);
  vec4 t1 = texture(uTex, uv1);
  vec4 t2 = texture(uTex, uv2);
  vec3 raw = mix(t1.rgb, t2.rgb, 0.45);
  float lum = dot(raw, vec3(0.299, 0.587, 0.114));
  // Lift Shaiya's dark DXT3 water textures into natural translucent silvery-white streaks & foam
  float streak = smoothstep(0.08, 0.72, lum);
  vec3 waterCol = mix(vec3(0.62, 0.70, 0.76), vec3(0.95, 0.98, 1.0), streak) * uTint;
  float endFade = 1.0;
  if (uEdgeFade > 0.5) {
    endFade = smoothstep(0.0, 0.14, vUv.y) * smoothstep(1.0, 0.78, vUv.y);
  }
  float f = clamp((vDist - 170.0) / 95.0, 0.0, 1.0);
  if (uAdditive > 0.5) {
    float intensity = pow(clamp(lum * 1.55, 0.0, 1.0), 1.25) * uAlpha * endFade;
    fragColor = vec4(waterCol * (0.65 + streak * 0.65), intensity * (1.0 - f));
  } else {
    float a = clamp(max(t1.a, t2.a * 0.78) * 1.55 * (0.55 + streak * 0.75), 0.0, 0.80) * uAlpha * endFade;
    fragColor = vec4(waterCol * (0.85 + streak * 0.30), a * (1.0 - f));
  }
}
`;


const bumpReadyListeners: ((tex: THREE.Texture) => void)[] = [];

function getOrLoadWaterBumpTex(onReady?: (tex: THREE.Texture) => void): THREE.Texture | null {
  if (sharedBumpTex) {
    if (onReady) onReady(sharedBumpTex);
    return sharedBumpTex;
  }
  if (onReady) {
    bumpReadyListeners.push(onReady);
  }
  if (!bumpLoadStarted) {
    bumpLoadStarted = true;
    const loader = new THREE.TextureLoader();
    loader.load(
      '/shaiya/water_bumps.png',
      (tex) => {
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.magFilter = THREE.LinearFilter;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.colorSpace = THREE.NoColorSpace;
        tex.needsUpdate = true;
        sharedBumpTex = tex;
        const listeners = bumpReadyListeners.splice(0, bumpReadyListeners.length);
        for (const fn of listeners) {
          try {
            fn(tex);
          } catch {
            // ignore disposed listener errors
          }
        }
      },
      undefined,
      () => {
        bumpReadyListeners.length = 0;
        // Fallback gracefully if water_bumps.png fails to load
      }
    );
  }
  return null;
}

const WATER_VERT = /* glsl */ `
out vec2 vXZ;
out vec3 vWorldPos;
out float vDist;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vec4 mv = viewMatrix * wp;
  gl_Position = projectionMatrix * mv;
  vXZ = position.xz;
  vWorldPos = wp.xyz;
  vDist = -mv.z;
}
`;

const WATER_FRAG = /* glsl */ `
precision highp float;

in vec2 vXZ;
in vec3 vWorldPos;
in float vDist;

uniform sampler2D uTex;
uniform sampler2D uBump;
uniform float uHasBump;
uniform vec3 uFog;
uniform vec4 uAnim; // x=frameA, y=frameB, z=time, w=mix

out vec4 fragColor;

vec3 sampleFrame(float f, vec2 uv) {
  float col = mod(f, 4.0);
  float row = floor(f / 4.0);
  vec2 t = 0.02 + 0.96 * fract(uv);
  return texture(uTex, (vec2(col, row) + t) * 0.25).rgb;
}

void main() {
  float t = uAnim.z;

  // Dual-scrolling normal perturbation from real Shaiya WaterBumps1.tga
  vec2 distort = vec2(0.0);
  vec3 normal = vec3(0.0, 1.0, 0.0);
  float foam = 0.0;

  if (uHasBump > 0.5) {
    vec2 buv1 = vXZ * 0.045 + vec2(t * 0.022, t * 0.015);
    vec2 buv2 = vXZ * 0.072 * vec2(-1.0, 1.0) + vec2(t * 0.016, -t * 0.024);
    vec3 n1 = texture(uBump, buv1).rgb * 2.0 - 1.0;
    vec3 n2 = texture(uBump, buv2).rgb * 2.0 - 1.0;
    vec3 nb = normalize(vec3((n1.x + n2.x) * 0.65, 1.65, (n1.y + n2.y) * 0.65));
    normal = nb;
    distort = nb.xz * 0.11;
    float crest = max(0.0, n1.x * n2.y + n1.y * n2.x);
    foam = smoothstep(0.28, 0.62, crest) * 0.22;
  }

  vec2 uv1 = vXZ / 14.0 + vec2(t * 0.012, t * 0.007) + distort;
  vec2 uv2 = (vXZ / 9.0) * vec2(1.0, -1.0) + vec2(-t * 0.009, t * 0.011) - distort * 0.8;
  vec3 c1 = mix(sampleFrame(uAnim.x, uv1), sampleFrame(uAnim.y, uv1), uAnim.w);
  vec3 c2 = mix(sampleFrame(uAnim.y, uv2), sampleFrame(uAnim.x, uv2), uAnim.w);
  vec3 baseTex = (c1 + c2) * 0.42;

  // Fresnel sky reflection & crisp sun specular glint
  vec3 V = normalize(cameraPosition - vWorldPos);
  float ndv = clamp(abs(dot(normal, V)), 0.0, 1.0);
  float fresnel = pow(1.0 - ndv, 3.0);

  vec3 deepCol = vec3(0.05, 0.22, 0.34) + baseTex;
  vec3 skyCol = mix(uFog, vec3(0.76, 0.88, 0.98), 0.38);
  vec3 col = mix(deepCol, skyCol, fresnel * 0.58) + vec3(foam * 0.72, foam * 0.86, foam);

  vec3 sunDir = normalize(vec3(-0.42, 0.66, 0.52));
  vec3 H = normalize(sunDir + V);
  float spec = pow(max(dot(normal, H), 0.0), 72.0) * 0.85;
  float shimmer = pow(max(dot(normal, H), 0.0), 16.0) * 0.16;
  col += vec3(1.0, 0.95, 0.84) * (spec + shimmer);

  float f = clamp((vDist - 350.0) / 1400.0, 0.0, 1.0);
  float alpha = mix(0.70, 0.86, fresnel);
  fragColor = vec4(mix(col, uFog, f * f), alpha);
}
`;

const FX_VERT = /* glsl */ `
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

const FX_FRAG = /* glsl */ `
precision mediump float;

in vec2 vUv;
in vec4 vCol;
in float vDist;

uniform sampler2D uTex;
uniform float uGain;
uniform float uRadialFade;

out vec4 fragColor;

void main() {
  float f = clamp((vDist - 160.0) / 95.0, 0.0, 1.0);
  // Tile 12 (T_GLOW, u=[0..0.25], v=[0.75..1.0]) is RGB=(0,0,0) in fx_1.bin -> synthesize smooth radial glow
  if (uRadialFade < 0.5 && vUv.x < 0.25 && vUv.y >= 0.75) {
    vec2 lc = vUv - vec2(0.125, 0.875);
    float d = length(lc) / 0.122;
    float g = smoothstep(1.0, 0.0, d);
    g = g * g * (0.65 + 0.35 * g);
    fragColor = vec4(vCol.rgb * uGain * g, clamp(vCol.a * uGain * g, 0.0, 1.0) * (1.0 - f));
    return;
  }
  vec4 t = texture(uTex, vUv);
  float rm = 1.0;
  if (uRadialFade > 0.5) {
    rm = smoothstep(0.5, 0.16, length(vUv - 0.5));
  }
  // Gentle luminance boost for faint flame atlas tiles (tile 0 = T_FIRE3, tile 5 = T_FIRE4)
  float fb = 1.0;
  if (uRadialFade < 0.5 && vUv.y < 0.5) {
    if (vUv.x < 0.25 && vUv.y < 0.25) fb = 1.85;
    else if (vUv.x >= 0.25 && vUv.x < 0.5 && vUv.y >= 0.25) fb = 2.05;
  }
  fragColor = vec4(t.rgb * vCol.rgb * uGain * rm * fb, clamp(t.a * vCol.a * uGain * rm * fb, 0.0, 1.0) * (1.0 - f));
}
`;

const PORTAL_CORE_VERT = /* glsl */ `
out vec2 vUv;
void main() {
  vUv = uv * 2.0 - 1.0;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const PORTAL_CORE_FRAG = /* glsl */ `
precision mediump float;
in vec2 vUv;
uniform float uTime;
uniform float uPhase;
out vec4 fragColor;

void main() {
  float r = length(vUv);
  if (r > 1.0) discard;
  float ang = atan(vUv.y, vUv.x);
  float t = uTime * 2.1 + uPhase;
  // Swirling fiery red-crimson vortex ribbons pulling into the portal eye
  float swirl1 = sin(ang * 5.0 - r * 7.5 + t * 1.8) * 0.5 + 0.5;
  float swirl2 = sin(ang * 3.0 + r * 9.0 - t * 1.25) * 0.5 + 0.5;
  float spiral = pow(mix(swirl1, swirl2, 0.45), 1.6);
  float rim = smoothstep(0.32, 0.72, r) * smoothstep(1.0, 0.78, r);
  float core = smoothstep(0.68, 0.0, r);
  float pulse = 0.86 + 0.18 * sin(t * 2.4 + r * 4.0);
  float glow = (core * 0.88 + rim * (0.65 + 0.65 * spiral) + spiral * smoothstep(0.95, 0.15, r) * 0.52) * pulse;
  vec3 deepRed = vec3(0.95, 0.06, 0.02);
  vec3 hotOrange = vec3(1.55, 0.36, 0.05);
  vec3 brightGold = vec3(1.85, 0.82, 0.24);
  vec3 col = mix(deepRed, hotOrange, clamp(spiral * 0.8 + core * 0.45, 0.0, 1.0));
  col = mix(col, brightGold, pow(core, 2.2) * 0.72);
  float edge = smoothstep(1.0, 0.62, r);
  fragColor = vec4(col * glow * edge, clamp(glow * edge * 0.92, 0.0, 0.96));
}
`;

function decode16BitTexture(
  bytes: Uint8Array,
  w: number,
  h: number,
  rgba4444: boolean
): THREE.DataTexture {
  const rgba = new Uint8Array(w * h * 4);
  if (rgba4444) {
    for (let i = 0; i < w * h; i++) {
      const v = bytes[i * 2] | (bytes[i * 2 + 1] << 8);
      const o = i * 4;
      rgba[o] = ((v >> 12) & 0xf) * 17;
      rgba[o + 1] = ((v >> 8) & 0xf) * 17;
      rgba[o + 2] = ((v >> 4) & 0xf) * 17;
      rgba[o + 3] = (v & 0xf) * 17;
    }
  } else {
    for (let i = 0; i < w * h; i++) {
      const v = bytes[i * 2] | (bytes[i * 2 + 1] << 8);
      const r5 = (v >> 11) & 0x1f;
      const g6 = (v >> 5) & 0x3f;
      const b5 = v & 0x1f;
      const o = i * 4;
      rgba[o] = (r5 << 3) | (r5 >> 2);
      rgba[o + 1] = (g6 << 2) | (g6 >> 4);
      rgba[o + 2] = (b5 << 3) | (b5 >> 2);
      rgba[o + 3] = 255;
    }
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

function frac(v: number): number {
  return v - Math.floor(v);
}

function createQuadBatch(
  maxQuads: number,
  tex: THREE.Texture,
  blending: THREE.Blending,
  renderOrder: number,
  gain = 1.0,
  radialFade = false
) {
  const posBuf = new Float32Array(maxQuads * 4 * 3);
  const uvBuf = new Float32Array(maxQuads * 4 * 2);
  const colBuf = new Float32Array(maxQuads * 4 * 4);
  const indices = new Uint16Array(maxQuads * 6);
  for (let q = 0; q < maxQuads; q++) {
    const v = q * 4;
    const o = q * 6;
    indices[o] = v;
    indices[o + 1] = v + 1;
    indices[o + 2] = v + 2;
    indices[o + 3] = v;
    indices[o + 4] = v + 2;
    indices[o + 5] = v + 3;
  }

  const geo = new THREE.BufferGeometry();
  const posAttr = new THREE.BufferAttribute(posBuf, 3);
  posAttr.setUsage(THREE.DynamicDrawUsage);
  const uvAttr = new THREE.BufferAttribute(uvBuf, 2);
  uvAttr.setUsage(THREE.DynamicDrawUsage);
  const colAttr = new THREE.BufferAttribute(colBuf, 4);
  colAttr.setUsage(THREE.DynamicDrawUsage);

  geo.setAttribute('position', posAttr);
  geo.setAttribute('uv', uvAttr);
  geo.setAttribute('aColor', colAttr);
  geo.setIndex(new THREE.BufferAttribute(indices, 1));
  geo.setDrawRange(0, 0);

  const mat = new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    vertexShader: FX_VERT,
    fragmentShader: FX_FRAG,
    transparent: true,
    depthWrite: false,
    blending,
    side: THREE.DoubleSide,
    uniforms: {
      uTex: { value: tex },
      uGain: { value: gain },
      uRadialFade: { value: radialFade ? 1.0 : 0.0 },
    },
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = renderOrder;

  return { mesh, geo, mat, posAttr, uvAttr, colAttr, posBuf, uvBuf, colBuf, maxQuads, quads: 0 };
}

type QuadBatch = ReturnType<typeof createQuadBatch>;

export class ShaiyaEffectsWorld {
  public readonly group = new THREE.Group();
  public readonly instances: FxInstance[];
  public readonly waterFrames: number;

  private readonly texFx: THREE.DataTexture;
  private readonly texWater: THREE.DataTexture;
  private readonly waterMesh: THREE.Mesh;
  private readonly waterMat: THREE.ShaderMaterial;
  private readonly addBatch: QuadBatch;
  private readonly alphaBatch: QuadBatch;

  private readonly realFountainGroup = new THREE.Group();
  private readonly realFountainMats: THREE.ShaderMaterial[] = [];
  private readonly ownedGeos: THREE.BufferGeometry[] = [];
  private readonly ownedMats: THREE.Material[] = [];
  private readonly portalRings: {
    group: THREE.Group;
    coreMat: THREE.ShaderMaterial;
    outer: THREE.Mesh;
    outerMat: THREE.MeshBasicMaterial;
    inner: THREE.Mesh;
    wave: THREE.Mesh;
    waveMat: THREE.MeshBasicMaterial;
    groundRing: THREE.Mesh;
    groundMat: THREE.MeshBasicMaterial;
    phase: number;
    baseScale: number;
    groundYOffset: number;
  }[] = [];
  private readonly realTexs: RealFxTexPack | null;

  private readonly lampBatch: QuadBatch | null = null;
  private readonly lampCoreBatch: QuadBatch | null = null;
  private readonly waveBatch: QuadBatch | null = null;
  private readonly mistBatch: QuadBatch | null = null;
  private readonly dropBatch: QuadBatch | null = null;

  private readonly lightPool: THREE.PointLight[] = [];
  private readonly lightBestDistSq = new Float32Array(LIGHT_POOL_SIZE);
  private readonly lightBestIdx = new Int32Array(LIGHT_POOL_SIZE);
  private readonly dummyTex = new THREE.DataTexture(new Uint8Array([128, 128, 255, 255]), 1, 1, THREE.RGBAFormat);

  private time = 0;
  private disposed = false;
  private readonly dynamicRipples: DynamicRipple[] = [];
  private readonly dynamicParticles: DynamicFxParticle[] = [];

  constructor(
    texFx: THREE.DataTexture,
    texWater: THREE.DataTexture,
    waterFrames: number,
    instances: FxInstance[],
    hHalf: number,
    fogColor: THREE.Color,
    showWater = true,
    realMeshes: RealMeshPack | null = null,
    realTexs: RealFxTexPack | null = null
  ) {
    this.texFx = texFx;
    this.texWater = texWater;
    this.waterFrames = Math.max(1, waterFrames);
    this.instances = instances;
    this.realTexs = realTexs;
    this.dummyTex.colorSpace = THREE.NoColorSpace;
    this.dummyTex.needsUpdate = true;

    // 1. Water plane at WATER_Y = 0.0 inside worldRoot
    const waterSize = (hHalf + 400) * 2;
    const waterGeo = new THREE.PlaneGeometry(waterSize, waterSize, 1, 1);
    waterGeo.rotateX(-Math.PI / 2);
    waterGeo.translate(0, WATER_Y, 0);

    const initialBump = getOrLoadWaterBumpTex();

    this.waterMat = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: WATER_VERT,
      fragmentShader: WATER_FRAG,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        uTex: { value: this.texWater },
        uBump: { value: initialBump ?? this.dummyTex },
        uHasBump: { value: initialBump ? 1.0 : 0.0 },
        uFog: { value: fogColor },
        uAnim: { value: new THREE.Vector4(0, 1, 0, 0) },
      },
    });

    if (!initialBump) {
      getOrLoadWaterBumpTex((tex) => {
        if (!this.disposed && this.waterMat) {
          this.waterMat.uniforms.uBump.value = tex;
          this.waterMat.uniforms.uHasBump.value = 1.0;
        }
      });
    }

    this.waterMesh = new THREE.Mesh(waterGeo, this.waterMat);
    this.waterMesh.frustumCulled = false;
    this.waterMesh.renderOrder = 2;
    this.waterMesh.visible = showWater;
    this.group.add(this.waterMesh);

    // 2. Alpha-blended batch (smoke plumes, mist, falling leaves) rendered before additive sparks/flames
    this.alphaBatch = createQuadBatch(MAX_ALPHA_QUADS, this.texFx, THREE.NormalBlending, 3);
    this.group.add(this.alphaBatch.mesh);

    // 3. Additive batch (flames, torches, glowing pools, waterfalls, portals, skills)
    this.addBatch = createQuadBatch(MAX_ADD_QUADS, this.texFx, THREE.AdditiveBlending, 4);
    this.group.add(this.addBatch.mesh);

    // 4. Real Shaiya 3D texture batches (lamp001 & light002 are 1/4-circle quadrants rendered with fullQuadRingBB!)
    if (realTexs?.lamp001) {
      // 4x capacity because each lamp uses 4 rotated quadrants for a seamless circular halo
      this.lampBatch = createQuadBatch(320, realTexs.lamp001, THREE.AdditiveBlending, 5, 1.15);
      this.group.add(this.lampBatch.mesh);
    }
    if (realTexs?.light002) {
      this.lampCoreBatch = createQuadBatch(320, realTexs.light002, THREE.AdditiveBlending, 5, 1.75);
      this.group.add(this.lampCoreBatch.mesh);
    }
    if (realTexs?.wave03) {
      this.waveBatch = createQuadBatch(192, realTexs.wave03, THREE.AdditiveBlending, 4, 1.65);
      this.group.add(this.waveBatch.mesh);
    }
    if (realTexs?.smow00) {
      this.mistBatch = createQuadBatch(96, realTexs.smow00, THREE.AdditiveBlending, 4, 2.4, true);
      this.group.add(this.mistBatch.mesh);
    }
    if (realTexs?.particle008) {
      this.dropBatch = createQuadBatch(192, realTexs.particle008, THREE.AdditiveBlending, 5, 3.0, true);
      this.group.add(this.dropBatch.mesh);
    }

    // 5. Real Shaiya .3DE animated fountain water meshes + true 3D parabolic spitting jets
    this.group.add(this.realFountainGroup);
    if (realMeshes && realTexs) {
      const addFountainMesh = (
        geo: THREE.BufferGeometry | undefined,
        tex: THREE.Texture | null,
        x: number, y: number, z: number,
        scale: number,
        du: number, dv: number,
        speedMul: number,
        alpha: number,
        tint: [number, number, number],
        additive: boolean,
        edgeFade: boolean,
        renderOrder = 3,
        scaleXZMul = 1.0
      ) => {
        if (!geo || !tex) return;
        const mat = new THREE.ShaderMaterial({
          glslVersion: THREE.GLSL3,
          vertexShader: FOUNTAIN_MESH_VERT,
          fragmentShader: FOUNTAIN_MESH_FRAG,
          transparent: true,
          depthWrite: false,
          blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
          side: THREE.DoubleSide,
          uniforms: {
            uTex: { value: tex },
            uScroll: { value: new THREE.Vector2(du * speedMul, dv * speedMul) },
            uTime: { value: 0 },
            uTint: { value: new THREE.Vector3(tint[0], tint[1], tint[2]) },
            uAlpha: { value: alpha },
            uAdditive: { value: additive ? 1.0 : 0.0 },
            uEdgeFade: { value: edgeFade ? 1.0 : 0.0 },
          },
        });
        this.realFountainMats.push(mat);
        this.ownedMats.push(mat);

        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(x, y, z);
        mesh.scale.set(scale * scaleXZMul, scale, scale * scaleXZMul);
        mesh.renderOrder = renderOrder;
        this.realFountainGroup.add(mesh);
      };

      const makeRealGeo = (def: RealMeshDef | undefined): THREE.BufferGeometry | undefined => {
        if (!def) return undefined;
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(def.verts, 3));
        g.setAttribute('uv', new THREE.Float32BufferAttribute(def.uvs, 2));
        g.setIndex(def.indices);
        this.ownedGeos.push(g);
        return g;
      };

      const hasPlazaFountain = instances.some((i) => i.kind === FX_KIND.FOUNTAIN);
      const hasEntryFountain = instances.some((i) => i.kind === FX_KIND.FOUNTAIN_ENTRY);

      const hw0Geo = hasPlazaFountain ? makeRealGeo(realMeshes.hwater00) : undefined;
      const hw1Geo = hasPlazaFountain ? makeRealGeo(realMeshes.hwater01) : undefined;
      const hw2Geo = hasPlazaFountain ? makeRealGeo(realMeshes.hwater02) : undefined;

      const ws7Geo = hasEntryFountain ? makeRealGeo(realMeshes.waterspout007) : undefined;
      const ws8Geo = hasEntryFountain ? makeRealGeo(realMeshes.waterspout008) : undefined;

      for (const inst of instances) {
        if (inst.kind === FX_KIND.FOUNTAIN) {
          // Only original extracted Shaiya .3DE fountain meshes (no procedural blue curtains/pools)
          if (realMeshes.hwater00) {
            // Scale XZ by 0.82 so hwater00 rMax=4.90 stays at 4.02, well inside model 35's r=4.31 curb wall
            addFountainMesh(hw0Geo, realTexs.water001, inst.x, inst.y + 0.90 * inst.scale, inst.z, inst.scale, realMeshes.hwater00.du, realMeshes.hwater00.dv, 1.35, 0.62, [0.95, 0.97, 1.0], false, false, 3, 0.82);
          }
          if (realMeshes.hwater01) {
            addFountainMesh(hw1Geo, realTexs.water001, inst.x, inst.y + 0.35 * inst.scale, inst.z, inst.scale, realMeshes.hwater01.du, realMeshes.hwater01.dv, 1.35, 0.72, [0.96, 0.98, 1.0], false, false, 3);
          }
          if (realMeshes.hwater02) {
            addFountainMesh(hw2Geo, realTexs.water001, inst.x, inst.y + 0.65 * inst.scale, inst.z, inst.scale, realMeshes.hwater02.du, realMeshes.hwater02.dv, 1.35, 0.76, [0.98, 0.99, 1.0], false, false, 3);
          }
        } else if (inst.kind === FX_KIND.FOUNTAIN_ENTRY) {
          // Town entrance / arch fountain (중간마을입구분수): A1_world.EFT hdr[6]=4 -> AdditiveBlending!
          if (realMeshes.waterspout007) addFountainMesh(ws7Geo, realTexs.water007, inst.x, inst.y, inst.z, 0.4 * inst.scale, realMeshes.waterspout007.du, realMeshes.waterspout007.dv, 1.25, 0.88, [0.95, 0.98, 1.0], true, false, 4);
          if (realMeshes.waterspout008) addFountainMesh(ws8Geo, realTexs.water007, inst.x, inst.y + 7.9 * inst.scale, inst.z, 0.3 * inst.scale, realMeshes.waterspout008.du, realMeshes.waterspout008.dv, 1.25, 0.92, [0.96, 0.99, 1.0], true, false, 4);
        }
      }
    }

    // 6. Real fiery red-orange portal rings (Ofire00..02 + twistring02 + wavert00)
    if (realTexs?.ofire00 && realTexs?.twistring02) {
      const quadGeo = new THREE.PlaneGeometry(2, 2);
      this.ownedGeos.push(quadGeo);
      for (const inst of instances) {
        if (inst.kind !== FX_KIND.PORTAL) continue;
        this.addPortalRingInstance(quadGeo, realTexs, inst.x, inst.y, inst.z, inst.scale, inst.phase);
      }
    }

    // 7. Pooled warm flickering dynamic PointLights (follows nearest fires/torches/forges/lamps/portals)
    for (let i = 0; i < LIGHT_POOL_SIZE; i++) {
      const light = new THREE.PointLight(0xff9a44, 0, 22, 1.8);
      light.castShadow = false;
      this.lightPool.push(light);
      this.group.add(light);
    }
  }

  private addPortalRingInstance(
    geo: THREE.BufferGeometry,
    realTexs: RealFxTexPack,
    x: number, y: number, z: number,
    scale: number, phase: number
  ): void {
    const pg = new THREE.Group();
    pg.position.set(x, y, z);

    // Compact doorway-sized fiery portal vortex (~2.6-3.1m diameter, fits flush inside stone arch model 59)
    const s = Math.min(1.08, Math.max(0.72, scale * 0.62));
    // Real model 59 stone arch portals have scale ~1.45 & center y=base+2.66; injected portals use scale ~1.25 & center y=base+1.35
    const groundYOffset = scale >= 1.35 ? -2.55 : -1.32;

    // Inner swirling red-crimson plasma vortex disk (fills the hollow center of ofire00/twistring02!)
    const coreMat = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: PORTAL_CORE_VERT,
      fragmentShader: PORTAL_CORE_FRAG,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uPhase: { value: phase },
      },
    });
    const outerMat = new THREE.MeshBasicMaterial({
      map: realTexs.ofire00,
      color: new THREE.Color(2.4, 0.44, 0.08),
      transparent: true,
      opacity: 0.98,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const innerMat = new THREE.MeshBasicMaterial({
      map: realTexs.twistring02,
      color: new THREE.Color(2.2, 0.78, 0.16),
      transparent: true,
      opacity: 0.96,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const waveMat = new THREE.MeshBasicMaterial({
      map: realTexs.wavert00 ?? realTexs.twistring02,
      color: new THREE.Color(2.15, 0.24, 0.04),
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const groundMat = new THREE.MeshBasicMaterial({
      map: realTexs.wavert00 ?? realTexs.twistring02,
      color: new THREE.Color(2.0, 0.26, 0.05),
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.ownedMats.push(coreMat, outerMat, innerMat, waveMat, groundMat);

    const core = new THREE.Mesh(geo, coreMat);
    core.scale.setScalar(1.18 * s);
    core.renderOrder = 4;

    const outer = new THREE.Mesh(geo, outerMat);
    outer.scale.setScalar(1.32 * s);
    outer.renderOrder = 5;

    const inner = new THREE.Mesh(geo, innerMat);
    inner.scale.setScalar(0.96 * s);
    inner.renderOrder = 5;

    const wave = new THREE.Mesh(geo, waveMat);
    wave.scale.setScalar(1.52 * s);
    wave.renderOrder = 4;

    // Flat fiery rune/wave ring on the ground directly beneath the doorway
    const groundRing = new THREE.Mesh(geo, groundMat);
    groundRing.rotation.x = -Math.PI / 2;
    groundRing.position.set(x, y + groundYOffset + 0.08, z);
    groundRing.scale.setScalar(1.45 * s);
    groundRing.renderOrder = 3;

    pg.add(core, wave, outer, inner);
    this.group.add(pg, groundRing);
    this.portalRings.push({
      group: pg,
      coreMat,
      outer,
      outerMat,
      inner,
      wave,
      waveMat,
      groundRing,
      groundMat,
      phase,
      baseScale: s,
      groundYOffset,
    });
  }

  public spawnSwimBurst(x: number, z: number, splash = false): void {
    this.dynamicRipples.push({
      kind: FX_KIND.RIPPLE,
      x,
      y: WATER_Y + 0.04,
      z,
      scale: splash ? 2.4 : 1.55,
      bornSec: this.time,
      durationSec: splash ? 1.4 : 1.1,
    });
    if (splash) {
      this.dynamicRipples.push({
        kind: FX_KIND.SPLASH,
        x,
        y: WATER_Y + 0.05,
        z,
        scale: 1.5,
        bornSec: this.time,
        durationSec: 0.95,
      });
    }
    if (this.dynamicRipples.length > 48) {
      this.dynamicRipples.splice(0, this.dynamicRipples.length - 48);
    }
  }

  private pushParticle(p: Omit<DynamicFxParticle, 'bornSec'>): void {
    this.dynamicParticles.push({ ...p, bornSec: this.time });
    if (this.dynamicParticles.length > 260) {
      this.dynamicParticles.splice(0, this.dynamicParticles.length - 260);
    }
  }

  public spawnTrailMote(
    x: number,
    y: number,
    z: number,
    r: number,
    g: number,
    b: number,
    preset: 'fire' | 'ice' | 'lightning' | 'dark' | 'arrow' | 'magic' = 'magic'
  ): void {
    const tile =
      preset === 'fire'
        ? T_FIRE4
        : preset === 'dark'
          ? T_BFIRE
          : preset === 'ice'
            ? T_SPA
            : T_PARTICLE;
    this.pushParticle({
      x: x + (Math.random() - 0.5) * 0.14,
      y: y + (Math.random() - 0.5) * 0.14,
      z: z + (Math.random() - 0.5) * 0.14,
      vx: (Math.random() - 0.5) * 0.45,
      vy: 0.3 + Math.random() * 0.5,
      vz: (Math.random() - 0.5) * 0.45,
      startSize: preset === 'arrow' ? 0.2 : 0.34,
      endSize: 0.06,
      tile,
      r,
      g,
      b,
      alpha: 0.85,
      durationSec: 0.32,
      flat: false,
      spin: 4.5,
    });
  }

  public spawnSkillBurst(
    preset: SkillFxPreset,
    x: number,
    y: number,
    z: number,
    r: number,
    g: number,
    b: number,
    scale = 1
  ): void {
    if (preset === 'mount_step') {
      this.pushParticle({
        x: x + (Math.random() - 0.5) * 0.35,
        y: y + 0.12,
        z: z + (Math.random() - 0.5) * 0.35,
        vx: (Math.random() - 0.5) * 0.6,
        vy: 0.4 + Math.random() * 0.5,
        vz: (Math.random() - 0.5) * 0.6,
        startSize: 0.28 * scale,
        endSize: 0.68 * scale,
        tile: r > 0.85 && g < 0.5 ? T_FIRE4 : b > 0.75 && r > 0.45 ? T_PARTICLE : T_SMOKE,
        r,
        g,
        b,
        alpha: 0.58,
        durationSec: 0.55,
        flat: false,
        spin: 1.5,
      });
      return;
    }

    this.pushParticle({
      x,
      y: y + 0.08,
      z,
      vx: 0,
      vy: 0,
      vz: 0,
      startSize: 0.45 * scale,
      endSize: (preset === 'hellfire' || preset === 'whirlwind' || preset === 'mount_summon' ? 2.6 : 1.75) * scale,
      tile: T_RING,
      r,
      g,
      b,
      alpha: 0.92,
      durationSec: 0.62,
      flat: true,
      spin: 2.2,
    });

    if (preset === 'mount_summon' || preset === 'whirlwind' || preset === 'buff' || preset === 'heal' || preset === 'dark' || preset === 'ice') {
      this.pushParticle({
        x,
        y: y + (preset === 'heal' || preset === 'buff' ? 0.65 : 0.25),
        z,
        vx: 0,
        vy: preset === 'heal' || preset === 'buff' ? 1.4 : 0.35,
        vz: 0,
        startSize: 0.65 * scale,
        endSize: 1.55 * scale,
        tile: T_TWIST,
        r,
        g,
        b,
        alpha: 0.9,
        durationSec: 0.72,
        flat: preset === 'mount_summon',
        spin: 6.0,
      });
    }

    if (preset === 'fire' || preset === 'hellfire') {
      const flames = preset === 'hellfire' ? 7 : 4;
      for (let i = 0; i < flames; i++) {
        const ang = (i / flames) * Math.PI * 2;
        const rad = preset === 'hellfire' ? 0.65 * scale : 0.25 * scale;
        this.pushParticle({
          x: x + Math.cos(ang) * rad,
          y: y + 0.3,
          z: z + Math.sin(ang) * rad,
          vx: Math.cos(ang) * 0.7,
          vy: 1.8 + Math.random() * 1.4,
          vz: Math.sin(ang) * 0.7,
          startSize: 0.55 * scale,
          endSize: 1.15 * scale,
          tile: i % 2 === 0 ? T_FIRE3 : T_FIRE4,
          r: 1,
          g: 0.72,
          b: 0.35,
          alpha: 0.95,
          durationSec: 0.68,
          flat: false,
          spin: 0,
        });
      }
    }

    if (preset === 'lightning') {
      this.pushParticle({
        x,
        y: y + 1.4 * scale,
        z,
        vx: 0,
        vy: -0.6,
        vz: 0,
        startSize: 0.95 * scale,
        endSize: 0.45 * scale,
        tile: T_FALL,
        r: 0.7,
        g: 0.95,
        b: 1,
        alpha: 1,
        durationSec: 0.42,
        flat: false,
        spin: 0,
      });
    }

    this.pushParticle({
      x,
      y: y + 0.75,
      z,
      vx: 0,
      vy: 0.3,
      vz: 0,
      startSize: 0.85 * scale,
      endSize: 1.55 * scale,
      tile: T_GLOW,
      r,
      g,
      b,
      alpha: 0.85,
      durationSec: 0.38,
      flat: false,
      spin: 2.5,
    });

    const sparks = preset === 'arrow' ? 4 : 7;
    for (let i = 0; i < sparks; i++) {
      const ang = (i / sparks) * Math.PI * 2 + Math.random() * 0.5;
      const spd = (1.1 + Math.random() * 1.8) * scale;
      this.pushParticle({
        x,
        y: y + 0.65,
        z,
        vx: Math.cos(ang) * spd,
        vy: (preset === 'heal' || preset === 'buff' ? 1.8 : 0.9) + Math.random() * 1.2,
        vz: Math.sin(ang) * spd,
        startSize: 0.32 * scale,
        endSize: 0.08 * scale,
        tile: preset === 'arrow' ? T_WAVE : preset === 'ice' ? T_SPA : T_PARTICLE,
        r,
        g,
        b,
        alpha: 0.95,
        durationSec: 0.55 + Math.random() * 0.25,
        flat: false,
        spin: 5,
      });
    }
  }

  public nearestEmitterDist(x: number, z: number, kinds: number[]): number {
    let bestSq = 1e12;
    for (let i = 0; i < this.instances.length; i++) {
      const inst = this.instances[i];
      if (!kinds.includes(inst.kind)) continue;
      const dx = x - inst.x;
      const dz = z - inst.z;
      const d2 = dx * dx + dz * dz;
      if (d2 < bestSq) bestSq = d2;
    }
    return bestSq >= 1e12 ? 9999 : Math.sqrt(bestSq);
  }

  public update(dt: number, camX: number, camZ: number, camera: THREE.Camera): void {
    this.time += dt;

    // Animated water uniforms
    const ft = this.time * 12;
    const fl = Math.floor(ft);
    const fa = ((fl % this.waterFrames) + this.waterFrames) % this.waterFrames;
    const fb = (fa + 1) % this.waterFrames;
    this.waterMat.uniforms.uAnim.value.set(fa, fb, this.time, ft - fl);

    // Camera right/up converted from Three.js world space to worldRoot-local space (x is negated)
    const m = camera.matrixWorld.elements;
    const rx = -m[0];
    const ry = m[1];
    const rz = m[2];
    const ux = -m[4];
    const uy = m[5];
    const uz = m[6];

    this.addBatch.quads = 0;
    this.alphaBatch.quads = 0;
    if (this.lampBatch) this.lampBatch.quads = 0;
    if (this.lampCoreBatch) this.lampCoreBatch.quads = 0;
    if (this.waveBatch) this.waveBatch.quads = 0;
    if (this.mistBatch) this.mistBatch.quads = 0;
    if (this.dropBatch) this.dropBatch.quads = 0;

    // Animate real 3D fountain water meshes
    for (let i = 0; i < this.realFountainMats.length; i++) {
      this.realFountainMats[i].uniforms.uTime.value = this.time;
    }

    // Billboard & animate real fiery red portal rings toward camera
    if (this.portalRings.length > 0) {
      const fireTexs = this.realTexs
        ? [this.realTexs.ofire00, this.realTexs.ofire01, this.realTexs.ofire02]
        : [];
      const frameIdx = Math.floor(this.time * 8) % 3;
      const curFireTex = fireTexs[frameIdx] ?? this.realTexs?.ofire00 ?? null;
      for (let i = 0; i < this.portalRings.length; i++) {
        const pr = this.portalRings[i];
        const dx = pr.group.position.x - camX;
        const dz = pr.group.position.z - camZ;
        const vis = dx * dx + dz * dz < FX_VIEW_RANGE * FX_VIEW_RANGE;
        pr.group.visible = vis;
        pr.groundRing.visible = vis;
        if (!vis) continue;
        // Face camera around Y in worldRoot-local space (zero allocations, exact local angle)
        pr.group.rotation.set(0, Math.atan2(camX - pr.group.position.x, camZ - pr.group.position.z), 0);
        pr.coreMat.uniforms.uTime.value = this.time;
        if (curFireTex) pr.outerMat.map = curFireTex;
        pr.outer.rotation.z = this.time * 0.85 + pr.phase;
        pr.inner.rotation.z = -this.time * 1.65 + pr.phase;
        pr.wave.rotation.z = this.time * 0.48 + pr.phase;
        pr.groundRing.rotation.z = -this.time * 0.95 + pr.phase;
        const pulse = 1 + 0.08 * Math.sin(this.time * 3.8 + pr.phase);
        const wp = frac(this.time * 0.55 + pr.phase);
        pr.outer.scale.setScalar(1.32 * pr.baseScale * pulse);
        pr.wave.scale.setScalar((1.05 + wp * 0.65) * pr.baseScale);
        pr.waveMat.opacity = 0.88 * Math.sin(wp * Math.PI);
        pr.groundRing.scale.setScalar(1.42 * pr.baseScale * (0.94 + 0.1 * Math.sin(this.time * 2.8 + pr.phase)));
        pr.groundMat.opacity = 0.58 + 0.2 * Math.sin(this.time * 3.6 + pr.phase);
      }
    }

    // Reset dynamic light pool tracking (zero GC)
    for (let l = 0; l < LIGHT_POOL_SIZE; l++) {
      this.lightBestDistSq[l] = 56 * 56;
      this.lightBestIdx[l] = -1;
    }

    const viewRangeSq = FX_VIEW_RANGE * FX_VIEW_RANGE;
    const detailRangeSq = 115 * 115;

    // 1) Map & dungeon FX instances
    for (let i = 0; i < this.instances.length; i++) {
      const inst = this.instances[i];
      const dx = inst.x - camX;
      const dz = inst.z - camZ;
      const d2 = dx * dx + dz * dz;
      if (d2 > viewRangeSq) continue;

      const k = inst.kind;
      // Track nearest light-emitting instances for pooled dynamic PointLights
      if (
        k === FX_KIND.FIRE ||
        k === FX_KIND.TORCH ||
        k === FX_KIND.FORGE ||
        k === FX_KIND.LAVA ||
        k === FX_KIND.LAMP ||
        k === FX_KIND.PORTAL ||
        k === FX_KIND.GREEN_PILLAR
      ) {
        for (let l = 0; l < LIGHT_POOL_SIZE; l++) {
          if (d2 < this.lightBestDistSq[l]) {
            for (let s = LIGHT_POOL_SIZE - 1; s > l; s--) {
              this.lightBestDistSq[s] = this.lightBestDistSq[s - 1];
              this.lightBestIdx[s] = this.lightBestIdx[s - 1];
            }
            this.lightBestDistSq[l] = d2;
            this.lightBestIdx[l] = i;
            break;
          }
        }
      }

      // Tighter cull for ambient leaves/dust/drips so budget stays focused on focal FX
      if ((k === FX_KIND.LEAF || k === FX_KIND.DUST || k === FX_KIND.DRIP) && d2 > detailRangeSq) {
        continue;
      }

      this.emitInstance(k, inst.x, inst.y, inst.z, inst.scale, inst.phase, rx, ry, rz, ux, uy, uz, 1);
    }

    // Apply pooled flickering lights
    for (let l = 0; l < LIGHT_POOL_SIZE; l++) {
      const light = this.lightPool[l];
      const idx = this.lightBestIdx[l];
      if (idx < 0) {
        light.intensity = 0;
        continue;
      }
      const inst = this.instances[idx];
      const fl = 0.90 + 0.12 * Math.sin(this.time * 13.5 + inst.phase) + 0.06 * Math.sin(this.time * 24.3 + inst.phase * 1.7);
      light.position.set(inst.x, inst.y + (inst.kind === FX_KIND.LAMP ? -0.35 : 0.8), inst.z);
      if (inst.kind === FX_KIND.PORTAL) {
        light.color.setHex(0xff4418);
        light.intensity = 2.0 * inst.scale * fl;
        light.distance = 22;
      } else if (inst.kind === FX_KIND.GREEN_PILLAR) {
        light.color.setHex(0x44ee88);
        light.intensity = 1.5 * inst.scale * fl;
        light.distance = 18;
      } else if (inst.kind === FX_KIND.LAMP) {
        light.color.setHex(0xffcb72);
        light.intensity = 2.4 * fl;
        light.distance = 22;
      } else if (inst.kind === FX_KIND.LAVA) {
        light.color.setHex(0xff5518);
        light.intensity = 2.6 * inst.scale * fl;
        light.distance = 28;
      } else {
        // FIRE / TORCH / FORGE
        light.color.setHex(0xff8e36);
        light.intensity = (inst.kind === FX_KIND.TORCH ? 1.55 : 2.2) * inst.scale * fl;
        light.distance = inst.kind === FX_KIND.TORCH ? 18 : 26;
      }
    }

    // 2) Live player swim ripples & water splashes
    for (let i = this.dynamicRipples.length - 1; i >= 0; i--) {
      const rp = this.dynamicRipples[i];
      const age = this.time - rp.bornSec;
      if (age >= rp.durationSec) {
        this.dynamicRipples.splice(i, 1);
        continue;
      }
      const p = age / rp.durationSec;
      const alpha = Math.max(0, 1 - p);
      if (rp.kind === FX_KIND.RIPPLE) {
        const sz = (0.35 + p * 1.45) * rp.scale * 0.65;
        this.billboard(this.addBatch, rp.x, rp.y, rp.z, sz, sz, 1, 0, 0, 0, 0, 1, T_RING, 0.85, 0.96, 1.0, 0.72 * alpha);
        const sz2 = (0.2 + p * 1.1) * rp.scale * 0.55;
        this.billboard(this.addBatch, rp.x, rp.y + 0.02, rp.z, sz2, sz2, 1, 0, 0, 0, 0, 1, T_WAVE, 0.75, 0.94, 1.0, 0.55 * alpha);
      } else {
        for (let j = 0; j < 3; j++) {
          const jp = Math.min(1, p * 1.2 + j * 0.08);
          const sz = (0.22 + 0.45 * jp) * rp.scale;
          this.billboard(
            this.addBatch,
            rp.x + rx * 0.25 * (j - 1),
            rp.y + Math.sin(jp * Math.PI) * 0.85 * rp.scale,
            rp.z + rz * 0.25 * (j - 1),
            sz,
            sz,
            rx, ry, rz, ux, uy, uz,
            j === 1 ? T_SPA : T_SMOKE,
            0.85, 0.96, 1.0, 0.55 * alpha
          );
        }
      }
    }

    // 3) Live combat, skill, heal, buff & mount FX particles
    for (let i = this.dynamicParticles.length - 1; i >= 0; i--) {
      const dp = this.dynamicParticles[i];
      const age = this.time - dp.bornSec;
      if (age >= dp.durationSec) {
        this.dynamicParticles.splice(i, 1);
        continue;
      }
      const p = age / dp.durationSec;
      const alpha = Math.max(0, (1 - p) * dp.alpha);
      const sz = dp.startSize + (dp.endSize - dp.startSize) * p;
      const px = dp.x + dp.vx * age;
      const py = dp.y + dp.vy * age;
      const pz = dp.z + dp.vz * age;
      if (dp.flat) {
        this.rotQuad(this.addBatch, px, py, pz, sz, dp.spin * age, 1, 0, 0, 0, 0, 1, dp.tile, dp.r, dp.g, dp.b, alpha);
      } else if (dp.spin !== 0) {
        this.rotQuad(this.addBatch, px, py, pz, sz, dp.spin * age, rx, ry, rz, ux, uy, uz, dp.tile, dp.r, dp.g, dp.b, alpha);
      } else {
        this.billboard(this.addBatch, px, py, pz, sz, sz, rx, ry, rz, ux, uy, uz, dp.tile, dp.r, dp.g, dp.b, alpha);
      }
    }

    this.flushBatch(this.alphaBatch);
    this.flushBatch(this.addBatch);
    if (this.lampBatch) this.flushBatch(this.lampBatch);
    if (this.lampCoreBatch) this.flushBatch(this.lampCoreBatch);
    if (this.waveBatch) this.flushBatch(this.waveBatch);
    if (this.mistBatch) this.flushBatch(this.mistBatch);
    if (this.dropBatch) this.flushBatch(this.dropBatch);
  }

  private flushBatch(b: QuadBatch) {
    if (b.quads > 0) {
      b.posAttr.needsUpdate = true;
      b.uvAttr.needsUpdate = true;
      b.colAttr.needsUpdate = true;
    }
    b.geo.setDrawRange(0, b.quads * 6);
  }

  private emitInstance(
    k: number,
    x: number, y: number, z: number,
    s: number, ph: number,
    rx: number, ry: number, rz: number,
    ux: number, uy: number, uz: number,
    alphaMul: number
  ) {
    const t = this.time;
    const add = this.addBatch;
    const alp = this.alphaBatch;

    switch (k) {
      case FX_KIND.FIRE: {
        // Campfire / Hoguera: warm flickering light pool + layered real flames + embers + smoke plume
        const fl = 1 + 0.14 * Math.sin(t * 17 + ph) + 0.08 * Math.sin(t * 29 + ph * 2);
        const sway = 0.06 * s * Math.sin(t * 5.2 + ph);
        // Ground-hugging warm illumination pool
        this.billboard(add, x, y + 0.08, z, 2.35 * s * fl, 2.35 * s * fl, 1, 0, 0, 0, 0, 1, T_GLOW, 1.0, 0.46, 0.12, 0.42 * alphaMul);
        this.billboard(add, x, y + 0.45 * s, z, 1.25 * s * fl, 1.25 * s * fl, rx, ry, rz, ux, uy, uz, T_GLOW, 1.0, 0.52, 0.14, 0.56 * fl * alphaMul);
        this.billboard(add, x + rx * sway, y + 0.72 * s * fl, z + rz * sway, 0.50 * s, 0.78 * s * fl, rx, ry, rz, ux, uy, uz, T_FIRE3, 1.0, 0.86, 0.52, 0.96 * alphaMul);
        this.billboard(add, x - rx * sway, y + 0.58 * s * (2 - fl), z - rz * sway, 0.46 * s, 0.68 * s * (2 - fl), rx, ry, rz, ux, uy, uz, T_FIRE4, 1.0, 0.95, 0.70, 0.95 * alphaMul);
        // Rising embers
        for (let j = 0; j < 2; j++) {
          const ep = frac(t * 0.62 + ph + j * 0.5);
          const ex = x + Math.sin(t * 3.1 + j * 2.4 + ph) * 0.28 * s;
          const ez = z + Math.cos(t * 2.7 + j * 1.9 + ph) * 0.28 * s;
          this.billboard(add, ex, y + 0.5 * s + ep * 2.4 * s, ez, 0.13 * (1 - ep * 0.5), 0.13 * (1 - ep * 0.5), rx, ry, rz, ux, uy, uz, T_PARTICLE, 1, 0.74, 0.24, (1 - ep) * 0.92 * alphaMul);
        }
        // Alpha-blended rising smoke plume
        for (let j = 0; j < 2; j++) {
          const sp = frac(t * 0.28 + ph + j * 0.5);
          const drift = sp * 0.85 * s;
          const sz = (0.4 + sp * 1.15) * s;
          this.billboard(
            alp,
            x + drift * 0.6 + Math.sin(t * 1.1 + j * 3 + ph) * 0.18 * s,
            y + 1.05 * s + sp * 3.6 * s,
            z + drift * 0.35,
            sz, sz, rx, ry, rz, ux, uy, uz,
            T_SMOKE, 0.22, 0.21, 0.20, 0.32 * Math.sin(sp * Math.PI) * alphaMul
          );
        }
        break;
      }
      case FX_KIND.TORCH: {
        // Dungeon torch / brazier (antorcha): warm glowing halo + vivid dancing flame + ember + soft smoke
        const fl = 1 + 0.15 * Math.sin(t * 19 + ph) + 0.08 * Math.sin(t * 31 + ph * 1.6);
        const sway = 0.05 * s * Math.sin(t * 6.5 + ph);
        this.billboard(add, x, y + 0.30 * s, z, 1.65 * s * fl, 1.65 * s * fl, rx, ry, rz, ux, uy, uz, T_GLOW, 1.0, 0.54, 0.16, 0.54 * fl * alphaMul);
        this.billboard(add, x + rx * sway, y + 0.50 * s * fl, z + rz * sway, 0.38 * s, 0.62 * s * fl, rx, ry, rz, ux, uy, uz, T_FIRE3, 1.0, 0.88, 0.52, 0.98 * alphaMul);
        this.billboard(add, x - rx * sway, y + 0.42 * s * (2 - fl), z - rz * sway, 0.34 * s, 0.54 * s * (2 - fl), rx, ry, rz, ux, uy, uz, T_FIRE4, 1.0, 0.95, 0.72, 0.96 * alphaMul);
        // Rising ember
        const ep = frac(t * 0.78 + ph);
        this.billboard(add, x + Math.sin(t * 4 + ph) * 0.18 * s, y + 0.42 * s + ep * 1.75 * s, z + Math.cos(t * 3.5 + ph) * 0.18 * s, 0.10, 0.10, rx, ry, rz, ux, uy, uz, T_PARTICLE, 1, 0.78, 0.30, (1 - ep) * 0.88 * alphaMul);
        // Soft rising wisp of smoke
        const sp = frac(t * 0.36 + ph);
        this.billboard(alp, x + sp * 0.35 * s, y + 0.78 * s + sp * 2.1 * s, z + sp * 0.2 * s, (0.24 + sp * 0.6) * s, (0.24 + sp * 0.6) * s, rx, ry, rz, ux, uy, uz, T_SMOKE, 0.24, 0.22, 0.21, 0.24 * Math.sin(sp * Math.PI) * alphaMul);
        break;
      }
      case FX_KIND.FORGE: {
        // Blacksmith forge (대장간화로): intense orange-red coals + dual flames + dense rising smoke
        const fl = 1 + 0.18 * Math.sin(t * 14 + ph) + 0.09 * Math.sin(t * 27 + ph);
        this.billboard(add, x, y + 0.32 * s, z, 2.05 * s * fl, 2.05 * s * fl, rx, ry, rz, ux, uy, uz, T_GLOW, 1.0, 0.38, 0.08, 0.62 * alphaMul);
        this.billboard(add, x, y + 0.58 * s * fl, z, 0.56 * s, 0.74 * s * fl, rx, ry, rz, ux, uy, uz, T_FIRE3, 1.0, 0.74, 0.34, 0.96 * alphaMul);
        this.billboard(add, x, y + 0.48 * s * (2 - fl), z, 0.48 * s, 0.62 * s * (2 - fl), rx, ry, rz, ux, uy, uz, T_FIRE4, 1.0, 0.90, 0.58, 0.92 * alphaMul);
        for (let j = 0; j < 2; j++) {
          const ep = frac(t * 0.9 + ph + j * 0.45);
          this.billboard(add, x + Math.sin(t * 5 + j * 3 + ph) * 0.35 * s, y + 0.4 * s + ep * 2.8 * s, z + Math.cos(t * 4 + j * 2) * 0.35 * s, 0.12, 0.12, rx, ry, rz, ux, uy, uz, T_PARTICLE, 1, 0.58, 0.14, (1 - ep) * alphaMul);
        }
        for (let j = 0; j < 2; j++) {
          const sp = frac(t * 0.26 + ph + j * 0.5);
          this.billboard(alp, x + sp * 0.8 * s, y + 1.0 * s + sp * 4.2 * s, z + sp * 0.4 * s, (0.55 + sp * 1.4) * s, (0.55 + sp * 1.4) * s, rx, ry, rz, ux, uy, uz, T_SMOKE, 0.19, 0.18, 0.18, 0.36 * Math.sin(sp * Math.PI) * alphaMul);
        }
        break;
      }
      case FX_KIND.SMOKE: {
        // Chimney / beacon smoke plume (굴뚝연기 / 봉화대연기)
        for (let j = 0; j < 4; j++) {
          const p = frac(t * 0.18 + ph + j * 0.25);
          const windX = p * 2.4 * s + Math.sin(t * 0.9 + j + ph) * 0.35 * s;
          const windZ = p * 1.1 * s + Math.cos(t * 0.7 + j + ph) * 0.25 * s;
          const sz = (0.55 + p * 2.3) * s;
          this.billboard(
            alp,
            x + windX,
            y + p * 6.5 * s,
            z + windZ,
            sz, sz, rx, ry, rz, ux, uy, uz,
            T_SMOKE, 0.34, 0.33, 0.32, 0.34 * Math.sin(p * Math.PI) * alphaMul
          );
        }
        break;
      }
      case FX_KIND.FOUNTAIN: {
        // Companion foam rings, mist & droplets strictly INSIDE model 35 stone basins (lower r<=4.28, mid r<=3.18)
        const wp1 = frac(t * 0.42 + ph);
        const wp2 = frac(t * 0.42 + ph + 0.5);
        const wb = this.waveBatch;
        if (wb) {
          this.fullQuadRingFlat(wb, x, y + 1.15 * s, z, (3.25 + wp1 * 0.85) * s, t * 0.25 + ph, 0.88, 0.96, 1.0, 0.58 * Math.sin(wp1 * Math.PI) * alphaMul);
          this.fullQuadRingFlat(wb, x, y + 1.15 * s, z, (3.25 + wp2 * 0.85) * s, -t * 0.2 + ph + 0.78, 0.88, 0.96, 1.0, 0.48 * Math.sin(wp2 * Math.PI) * alphaMul);
          this.fullQuadRingFlat(wb, x, y + 3.32 * s, z, (2.10 + wp1 * 0.88) * s, t * 0.35 + ph, 0.90, 0.97, 1.0, 0.52 * Math.sin(wp1 * Math.PI) * alphaMul);
        } else {
          this.billboard(add, x, y + 1.15 * s, z, (3.25 + wp1 * 0.85) * s, (3.25 + wp1 * 0.85) * s, 1, 0, 0, 0, 0, 1, T_RING, 0.85, 0.96, 1.0, 0.52 * (1 - wp1) * alphaMul);
        }
        // Soft billowing mist crown clear ABOVE the 8.09m finial + middle bowl spray haze
        const mb = this.mistBatch;
        if (mb) {
          const mp1 = frac(t * 0.55 + ph);
          const mp2 = frac(t * 0.55 + ph + 0.5);
          this.fullQuadBB(mb, x, y + (9.55 + mp1 * 0.6) * s, z, (1.1 + mp1 * 1.1) * s, (0.9 + mp1 * 0.9) * s, rx, ry, rz, ux, uy, uz, 0.92, 0.97, 1.0, 0.56 * Math.sin(mp1 * Math.PI) * alphaMul);
          this.fullQuadBB(mb, x, y + (3.60 + mp2 * 0.35) * s, z, (1.9 + mp2 * 1.1) * s, (1.0 + mp2 * 0.65) * s, rx, ry, rz, ux, uy, uz, 0.90, 0.96, 1.0, 0.42 * Math.sin(mp2 * Math.PI) * alphaMul);
        }
        // Airborne parabolic water droplets at summit (y=8.0->10.5) & inner pool splash (r=3.4..4.08, y=1.18)
        const db = this.dropBatch;
        if (db) {
          for (let j = 0; j < 6; j++) {
            const p = frac(t * 0.88 + ph + j / 6);
            const ang = (j / 6) * Math.PI * 2 + t * 0.7 + ph;
            const r = (0.18 + p * 1.50) * s;
            const dy = y + (8.0 + p * 2.45 - p * p * 3.3) * s;
            const sz = (0.34 + p * 0.34) * s;
            this.fullQuadBB(db, x + Math.cos(ang) * r, dy, z + Math.sin(ang) * r, sz, sz, rx, ry, rz, ux, uy, uz, 0.94, 0.98, 1.0, 0.86 * Math.sin(p * Math.PI) * alphaMul);
          }
          for (let j = 0; j < 8; j++) {
            const p = frac(t * 0.82 + ph * 1.3 + j / 8);
            const ang = (j / 8) * Math.PI * 2 + Math.floor(t * 0.4) * 0.3 + ph;
            const r = (3.40 + p * 0.68) * s;
            const dy = y + (1.18 + Math.sin(p * Math.PI) * 0.92) * s;
            const sz = (0.36 + p * 0.32) * s;
            this.fullQuadBB(db, x + Math.cos(ang) * r, dy, z + Math.sin(ang) * r, sz, sz, rx, ry, rz, ux, uy, uz, 0.92, 0.97, 1.0, 0.78 * Math.sin(p * Math.PI) * alphaMul);
          }
        }
        // Crisp sparkling droplets erupting from top finial
        for (let j = 0; j < 6; j++) {
          const p = frac(t * 1.05 + ph + j / 6);
          const ang = (j / 6) * Math.PI * 2 - t * 0.5 + ph;
          const r = (0.15 + p * 1.25) * s;
          const dy = y + (7.95 + p * 2.6 - p * p * 3.25) * s;
          this.billboard(add, x + Math.cos(ang) * r, dy, z + Math.sin(ang) * r, 0.26 * s, 0.34 * s, rx, ry, rz, ux, uy, uz, T_SPA, 0.88, 0.96, 1.0, 0.82 * Math.sin(p * Math.PI) * alphaMul);
        }
        break;
      }
      case FX_KIND.FOUNTAIN_ENTRY: {
        // Real town entrance fountain (중간마을입구분수): Additive waterspout007 + waterspout008 already mounted!
        const db = this.dropBatch;
        if (db) {
          for (let j = 0; j < 6; j++) {
            const p = frac(t * 0.78 + ph + j / 6);
            const ang = (j / 6) * Math.PI * 2 + t * 0.55 + ph;
            const r = (0.55 + p * 1.65) * s;
            this.fullQuadBB(db, x + Math.cos(ang) * r, y + (6.0 + Math.sin(p * Math.PI) * 1.1) * s, z + Math.sin(ang) * r, (0.55 + p * 0.5) * s, (0.55 + p * 0.5) * s, rx, ry, rz, ux, uy, uz, 0.90, 0.97, 1.0, 0.72 * Math.sin(p * Math.PI) * alphaMul);
          }
        }
        const mb = this.mistBatch;
        if (mb) {
          const mp = frac(t * 0.5 + ph);
          this.fullQuadBB(mb, x, y + (8.1 + mp * 0.5) * s, z, (1.1 + mp * 1.0) * s, (0.9 + mp * 0.8) * s, rx, ry, rz, ux, uy, uz, 0.92, 0.97, 1.0, 0.54 * Math.sin(mp * Math.PI) * alphaMul);
        }
        const wp = frac(t * 0.42 + ph);
        if (this.waveBatch) {
          this.fullQuadRingFlat(this.waveBatch, x, y + 0.35, z, (2.7 + wp * 1.7) * s, t * 0.25 + ph, 0.88, 0.95, 1.0, 0.56 * Math.sin(wp * Math.PI) * alphaMul);
        }
        break;
      }
      case FX_KIND.WATERMILL: {
        // Rotating watermill wheel splash & churning river foam (물레방아)
        for (let j = 0; j < 4; j++) {
          const p = frac(t * 0.72 + ph + j * 0.25);
          const ang = (t * 1.4 + j * 1.57 + ph);
          const ox = Math.cos(ang) * 1.3 * s;
          const oz = Math.sin(ang) * 0.9 * s;
          const sz = (0.45 + p * 0.85) * s;
          this.billboard(add, x + ox, y + 0.25 + Math.sin(p * Math.PI) * 1.1 * s, z + oz, sz, sz, rx, ry, rz, ux, uy, uz, j % 2 === 0 ? T_SPA : T_SMOKE, 0.86, 0.96, 1, 0.46 * (1 - p * 0.7) * alphaMul);
        }
        const rp = frac(t * 0.4 + ph);
        this.billboard(add, x, y + 0.05, z, (0.8 + rp * 2.2) * s, (0.8 + rp * 2.2) * s, 1, 0, 0, 0, 0, 1, T_WAVE, 0.82, 0.95, 1, 0.52 * (1 - rp) * alphaMul);
        break;
      }
      case FX_KIND.FALL: {
        // Waterfall cascade (폭포 / 다리물 / 계단물): layered falling ribbons + base mist
        const h = 1.15 * s;
        const sw = 0.05 * s * Math.sin(t * 2.5 + ph);
        this.billboard(add, x + rx * sw, y + h * 0.7, z + rz * sw, 0.42 * s, h, rx, ry, rz, ux, uy, uz, T_FALL, 0.88, 0.95, 1, (0.58 + 0.1 * Math.sin(t * 6.5 + ph)) * alphaMul);
        const h2 = 0.85 * s;
        const drift = frac(t * 0.85 + ph);
        this.billboard(add, x - rx * sw * 1.2, y + h2 * (1.2 - drift * 0.8), z - rz * sw * 1.2, 0.34 * s, h2 * 0.8, rx, ry, rz, ux, uy, uz, T_FALL, 0.82, 0.94, 1, 0.45 * Math.sin(drift * Math.PI) * alphaMul);
        const pu = frac(t * 0.65 + ph);
        this.billboard(add, x, y + 0.15 * s + pu * 0.4 * s, z, (0.5 + pu * 0.75) * s, (0.35 + pu * 0.45) * s, rx, ry, rz, ux, uy, uz, T_SMOKE, 0.9, 0.97, 1, 0.42 * (1 - pu) * alphaMul);
        break;
      }
      case FX_KIND.SPLASH: {
        for (let j = 0; j < 3; j++) {
          const p = frac(t * 0.58 + ph + j / 3);
          const sz = (0.3 + 0.65 * p) * s;
          this.billboard(
            add,
            x + rx * 0.2 * s * (j - 1),
            y + p * 0.95 * s,
            z + rz * 0.2 * s * (j - 1),
            sz, sz, rx, ry, rz, ux, uy, uz,
            j === 1 ? T_SPA : T_SMOKE,
            0.85, 0.95, 1, 0.42 * (1 - p) * Math.min(1, p * 6) * alphaMul
          );
        }
        break;
      }
      case FX_KIND.RIPPLE: {
        for (let j = 0; j < 2; j++) {
          const p = frac(t * 0.38 + ph + j * 0.5);
          const sz = (0.2 + 0.95 * p) * s * 0.55;
          this.billboard(add, x, y + 0.03, z, sz, sz, 1, 0, 0, 0, 0, 1, j === 0 ? T_RING : T_WAVE, 0.8, 0.95, 1, 0.56 * (1 - p) * alphaMul);
        }
        break;
      }
      case FX_KIND.DRIP: {
        // Cave / fountain falling water droplet + puddle ring below
        const p = frac(t * 0.65 + ph);
        this.billboard(add, x, y - p * 3.2 * s, z, 0.09 * s, 0.24 * s, rx, ry, rz, ux, uy, uz, T_PARTICLE, 0.78, 0.94, 1, 0.72 * (1 - p * 0.3) * alphaMul);
        const rp = frac(p + 0.15);
        this.billboard(add, x, y - 3.2 * s + 0.04, z, (0.12 + rp * 0.55) * s, (0.12 + rp * 0.55) * s, 1, 0, 0, 0, 0, 1, T_RING, 0.78, 0.94, 1, 0.52 * (1 - rp) * alphaMul);
        break;
      }
      case FX_KIND.PORTAL: {
        // Real fiery red portal vortex is rendered in portalRings; add doorway glow, flame tongues & spiraling embers!
        const ps = Math.min(1.08, Math.max(0.72, s * 0.62));
        const fl = 0.90 + 0.14 * Math.sin(t * 9.5 + ph);
        // Deep crimson-orange center aura behind the rings
        this.billboard(add, x, y, z, 1.35 * ps * fl, 1.35 * ps * fl, rx, ry, rz, ux, uy, uz, T_GLOW, 1.0, 0.20, 0.04, 0.52 * alphaMul);
        // Dancing fiery tongues & spiraling sparks around the doorway rim
        for (let j = 0; j < 5; j++) {
          const ep = frac(t * 0.62 + ph + j * 0.2);
          const ang = t * 1.7 + (j / 5) * Math.PI * 2 + ph;
          const rad = (0.78 + 0.32 * (1 - ep)) * ps;
          this.billboard(
            add,
            x + Math.cos(ang) * rad,
            y + Math.sin(ang) * rad * 0.92 + ep * 0.42,
            z + Math.sin(ang * 0.8) * 0.2,
            (0.28 - ep * 0.12) * ps, (0.36 - ep * 0.14) * ps,
            rx, ry, rz, ux, uy, uz,
            j % 2 === 0 ? T_FIRE4 : T_FIRE3, 1.0, j % 2 === 0 ? 0.82 : 0.36, j % 2 === 0 ? 0.48 : 0.08, 0.92 * Math.sin(ep * Math.PI) * alphaMul
          );
        }
        // Subtle rising red embers
        for (let j = 0; j < 3; j++) {
          const sp = frac(t * 0.48 + ph + j * 0.33);
          const ang = j * 2.1 + t * 1.1 + ph;
          this.billboard(
            add,
            x + Math.cos(ang) * 0.9 * ps,
            y - 0.85 * ps + sp * 2.2 * ps,
            z + Math.sin(ang) * 0.35 * ps,
            0.14 * ps, 0.14 * ps,
            rx, ry, rz, ux, uy, uz,
            T_PARTICLE, 1.0, 0.42, 0.08, 0.95 * Math.sin(sp * Math.PI) * alphaMul
          );
        }
        // Fallback if real portal textures didn't load
        if (this.portalRings.length === 0) {
          const a = t * 1.3;
          this.rotQuad(add, x, y, z, 0.65 * ps, a, rx, ry, rz, ux, uy, uz, T_TWIST, 1.0, 0.24, 0.06, 0.96 * alphaMul);
          this.rotQuad(add, x, y, z, 0.48 * ps, -a * 1.8, rx, ry, rz, ux, uy, uz, T_BFIRE, 1.0, 0.45, 0.10, 0.92 * alphaMul);
        }
        break;
      }
      case FX_KIND.LAMP: {
        // Real Shaiya street lamp (가로등): lamp001 & light002 are 1/4-circle quadrants -> render as 4 rotated quadrants!
        const pulse = 0.93 + 0.08 * Math.sin(t * 3.4 + ph);
        if (this.lampBatch) {
          this.fullQuadRingBB(this.lampBatch, x, y, z, 1.32 * s * pulse, 0, rx, ry, rz, ux, uy, uz, 1.0, 0.88, 0.56, 0.92 * alphaMul);
        }
        if (this.lampCoreBatch) {
          this.fullQuadRingBB(this.lampCoreBatch, x, y, z, 0.96 * s * pulse, t * 0.12 + ph, rx, ry, rz, ux, uy, uz, 1.0, 0.96, 0.76, 0.90 * alphaMul);
        }
        if (!this.lampBatch && !this.lampCoreBatch) {
          this.billboard(add, x, y, z, 1.35 * s * pulse, 1.35 * s * pulse, rx, ry, rz, ux, uy, uz, T_GLOW, 1.0, 0.80, 0.36, 0.78 * alphaMul);
        }
        // Subtle warm golden light halo pooling onto the cobblestones beneath the lamppost
        this.billboard(add, x, y - 4.05, z, 2.75 * s * pulse, 2.75 * s * pulse, 1, 0, 0, 0, 0, 1, T_GLOW, 1.0, 0.68, 0.26, 0.24 * alphaMul);
        break;
      }
      case FX_KIND.FIREFLY: {
        for (let j = 0; j < 3; j++) {
          const px = x + Math.sin(t * 0.7 + j * 2.1 + ph) * 2.4 * s;
          const py = y + Math.sin(t * 0.9 + j * 1.3 + ph) * 0.85;
          const pz = z + Math.cos(t * 0.6 + j * 1.7 + ph) * 2.4 * s;
          const tw = 0.5 + 0.5 * Math.sin(t * 4.2 + j * 2 + ph);
          this.billboard(add, px, py, pz, 0.22, 0.22, rx, ry, rz, ux, uy, uz, T_PARTICLE, 0.85, 1, 0.45, (0.35 + 0.65 * tw) * alphaMul);
        }
        break;
      }
      case FX_KIND.LEAF: {
        // Gently drifting & tumbling falling leaves (낙엽 / 꽃잎)
        for (let j = 0; j < 2; j++) {
          const p = frac(t * 0.14 + ph + j * 0.5);
          const lx = x + Math.sin(t * 0.9 + j * 2.7 + ph) * 2.6 * s + p * 1.5;
          const ly = y + (1 - p) * 5.2 * s;
          const lz = z + Math.cos(t * 0.75 + j * 1.9 + ph) * 2.6 * s;
          const warm = (j + Math.floor(ph)) % 2 === 0;
          this.rotQuad(
            alp, lx, ly, lz, 0.22 * s, t * 2.2 + j * 1.7 + ph,
            rx, ry, rz, ux, uy, uz,
            T_PARTICLE,
            warm ? 0.76 : 0.42, warm ? 0.50 : 0.64, warm ? 0.20 : 0.22,
            0.72 * Math.sin(p * Math.PI) * alphaMul
          );
        }
        break;
      }
      case FX_KIND.DUST: {
        // Floating golden dust motes (필드먼지)
        for (let j = 0; j < 2; j++) {
          const p = frac(t * 0.12 + ph + j * 0.5);
          const px = x + Math.sin(t * 0.45 + j * 2.3 + ph) * 3.2 * s;
          const py = y + Math.sin(t * 0.35 + j * 1.7 + ph) * 1.4 * s + 0.8;
          const pz = z + Math.cos(t * 0.4 + j * 1.5 + ph) * 3.2 * s;
          this.billboard(add, px, py, pz, 0.18 * s, 0.18 * s, rx, ry, rz, ux, uy, uz, T_PARTICLE, 0.98, 0.92, 0.72, 0.36 * Math.sin(p * Math.PI) * alphaMul);
        }
        break;
      }
      case FX_KIND.SUNBEAM: {
        // Soft angled morning sunbeam / godray shaft (아침햇살 / 빛줄기)
        const pulse = 0.75 + 0.25 * Math.sin(t * 0.55 + ph);
        this.rotQuad(add, x, y + 2.2 * s, z, 2.2 * s, -0.35, rx, ry, rz, ux, uy, uz, T_FALL, 1.0, 0.94, 0.76, 0.16 * pulse * alphaMul);
        break;
      }
      case FX_KIND.MIST: {
        // Drifting low fog / steam / sulfur mist (안개 / 수증기 / 포그)
        const p = frac(t * 0.1 + ph);
        const mx = x + Math.sin(t * 0.25 + ph) * 1.8 * s;
        const mz = z + Math.cos(t * 0.2 + ph) * 1.8 * s;
        this.billboard(alp, mx, y + 0.6 * s, mz, 2.6 * s, 1.4 * s, rx, ry, rz, ux, uy, uz, T_SMOKE, 0.78, 0.82, 0.85, 0.14 * Math.sin(p * Math.PI) * alphaMul);
        break;
      }
      case FX_KIND.GREEN_PILLAR: {
        // Arcane emerald dungeon pillar / crystal / relic (던전초록기둥 / 수정)
        const pulse = 0.82 + 0.18 * Math.sin(t * 2.8 + ph);
        this.billboard(add, x, y + 1.4 * s, z, 0.85 * s, 2.4 * s * pulse, rx, ry, rz, ux, uy, uz, T_FALL, 0.32, 0.96, 0.58, 0.42 * alphaMul);
        this.billboard(add, x, y + 0.6 * s, z, 1.4 * s * pulse, 1.4 * s * pulse, rx, ry, rz, ux, uy, uz, T_GLOW, 0.25, 0.92, 0.52, 0.36 * alphaMul);
        const ep = frac(t * 0.5 + ph);
        this.billboard(add, x + Math.sin(t * 2 + ph) * 0.35 * s, y + ep * 3.0 * s, z + Math.cos(t * 2 + ph) * 0.35 * s, 0.18, 0.18, rx, ry, rz, ux, uy, uz, T_PARTICLE, 0.4, 1, 0.65, (1 - ep) * 0.85 * alphaMul);
        break;
      }
      case FX_KIND.LAVA: {
        // Magma vent / lava flow (용암분출 / 용암바닥)
        const fl = 1 + 0.18 * Math.sin(t * 9 + ph) + 0.1 * Math.sin(t * 19 + ph);
        this.billboard(add, x, y + 0.15, z, 2.5 * s * fl, 2.5 * s * fl, 1, 0, 0, 0, 0, 1, T_GLOW, 1, 0.34, 0.06, 0.56 * alphaMul);
        this.billboard(add, x, y + 0.78 * s * fl, z, 0.82 * s, 1.15 * s * fl, rx, ry, rz, ux, uy, uz, T_FIRE4, 1, 0.92, 0.62, 0.92 * alphaMul);
        const ep = frac(t * 0.65 + ph);
        this.billboard(add, x + Math.sin(t * 3 + ph) * 0.55 * s, y + 0.5 * s + ep * 2.9 * s, z + Math.cos(t * 2.5 + ph) * 0.55 * s, 0.16, 0.16, rx, ry, rz, ux, uy, uz, T_PARTICLE, 1, 0.58, 0.14, (1 - ep) * 0.92 * alphaMul);
        break;
      }
    }
  }

  private rotQuad(
    b: QuadBatch,
    x: number, y: number, z: number, r: number, ang: number,
    rx: number, ry: number, rz: number, ux: number, uy: number, uz: number,
    tile: number, cr: number, cg: number, cb: number, ca: number
  ) {
    const c = Math.cos(ang) * r;
    const sn = Math.sin(ang) * r;
    this.emitQuad(
      b, x, y, z,
      rx * c + ux * sn, ry * c + uy * sn, rz * c + uz * sn,
      -rx * sn + ux * c, -ry * sn + uy * c, -rz * sn + uz * c,
      tile, cr, cg, cb, ca
    );
  }

  private billboard(
    b: QuadBatch,
    x: number, y: number, z: number, w: number, h: number,
    rx: number, ry: number, rz: number, ux: number, uy: number, uz: number,
    tile: number, cr: number, cg: number, cb: number, ca: number
  ) {
    this.emitQuad(b, x, y, z, rx * w, ry * w, rz * w, ux * h, uy * h, uz * h, tile, cr, cg, cb, ca);
  }

  private emitQuad(
    b: QuadBatch,
    cx: number, cy: number, cz: number,
    rx: number, ry: number, rz: number,
    ux: number, uy: number, uz: number,
    tile: number, cr: number, cg: number, cb: number, ca: number
  ) {
    if (b.quads >= b.maxQuads) return;
    const c0 = (tile % 4) + 0.01;
    const r0 = Math.floor(tile / 4) + 0.01;
    const u0 = c0 * 0.25;
    const u1 = (c0 + 0.98) * 0.25;
    const v0 = r0 * 0.25;
    const v1 = (r0 + 0.98) * 0.25;

    const vi = b.quads * 4;
    this.putVert(b, vi, cx - rx + ux, cy - ry + uy, cz - rz + uz, u0, v0, cr, cg, cb, ca);
    this.putVert(b, vi + 1, cx + rx + ux, cy + ry + uy, cz + rz + uz, u1, v0, cr, cg, cb, ca);
    this.putVert(b, vi + 2, cx + rx - ux, cy + ry - uy, cz + rz - uz, u1, v1, cr, cg, cb, ca);
    this.putVert(b, vi + 3, cx - rx - ux, cy - ry - uy, cz - rz - uz, u0, v1, cr, cg, cb, ca);
    b.quads++;
  }

  private putVert(
    b: QuadBatch,
    idx: number,
    x: number, y: number, z: number,
    u: number, v: number,
    r: number, g: number, bl: number, a: number
  ) {
    const p3 = idx * 3;
    b.posBuf[p3] = x;
    b.posBuf[p3 + 1] = y;
    b.posBuf[p3 + 2] = z;
    const p2 = idx * 2;
    b.uvBuf[p2] = u;
    b.uvBuf[p2 + 1] = v;
    const p4 = idx * 4;
    b.colBuf[p4] = r;
    b.colBuf[p4 + 1] = g;
    b.colBuf[p4 + 2] = bl;
    b.colBuf[p4 + 3] = a;
  }

  private fullQuadBB(
    b: QuadBatch,
    cx: number, cy: number, cz: number,
    w: number, h: number,
    rx: number, ry: number, rz: number,
    ux: number, uy: number, uz: number,
    cr: number, cg: number, cb: number, ca: number
  ) {
    if (b.quads >= b.maxQuads) return;
    const vi = b.quads * 4;
    const rxx = rx * w, ryy = ry * w, rzz = rz * w;
    const uxx = ux * h, uyy = uy * h, uzz = uz * h;
    this.putVert(b, vi, cx - rxx + uxx, cy - ryy + uyy, cz - rzz + uzz, 0, 0, cr, cg, cb, ca);
    this.putVert(b, vi + 1, cx + rxx + uxx, cy + ryy + uyy, cz + rzz + uzz, 1, 0, cr, cg, cb, ca);
    this.putVert(b, vi + 2, cx + rxx - uxx, cy + ryy - uyy, cz + rzz - uzz, 1, 1, cr, cg, cb, ca);
    this.putVert(b, vi + 3, cx - rxx - uxx, cy - ryy - uyy, cz - rzz - uzz, 0, 1, cr, cg, cb, ca);
    b.quads++;
  }

  // Emit 1/4-circle quadrant textures (lamp001, light002) as 4 rotated camera-facing quadrants = seamless 360° halo
  private fullQuadRingBB(
    b: QuadBatch,
    cx: number, cy: number, cz: number,
    r: number,
    rot: number,
    rx: number, ry: number, rz: number,
    ux: number, uy: number, uz: number,
    cr: number, cg: number, cb: number, ca: number
  ) {
    const c = Math.cos(rot);
    const sn = Math.sin(rot);
    for (let q = 0; q < 4; q++) {
      if (b.quads >= b.maxQuads) return;
      const dx = (q === 0 ? c : q === 1 ? -sn : q === 2 ? -c : sn) * r;
      const dy = (q === 0 ? sn : q === 1 ? c : q === 2 ? -sn : -c) * r;
      const ex = -dy;
      const ey = dx;
      const ax = rx * dx + ux * dy;
      const ay = ry * dx + uy * dy;
      const az = rz * dx + uz * dy;
      const bx = rx * ex + ux * ey;
      const by = ry * ex + uy * ey;
      const bz = rz * ex + uz * ey;
      const vi = b.quads * 4;
      // UV (0, 1) is the bright center of lamp001/light002; (1, 0) is the outer 0.000-alpha corner
      this.putVert(b, vi, cx, cy, cz, 0, 1, cr, cg, cb, ca);
      this.putVert(b, vi + 1, cx + ax, cy + ay, cz + az, 1, 1, cr, cg, cb, ca);
      this.putVert(b, vi + 2, cx + ax + bx, cy + ay + by, cz + az + bz, 1, 0, cr, cg, cb, ca);
      this.putVert(b, vi + 3, cx + bx, cy + by, cz + bz, 0, 0, cr, cg, cb, ca);
      b.quads++;
    }
  }

  // Emit wave03.png (a 1/4-circle arc centered at UV (0, 1)) as 4 rotated quadrants = full 360° foam ring
  private fullQuadRingFlat(
    b: QuadBatch,
    cx: number, cy: number, cz: number,
    r: number,
    rot: number,
    cr: number, cg: number, cb: number, ca: number
  ) {
    const c = Math.cos(rot);
    const sn = Math.sin(rot);
    for (let q = 0; q < 4; q++) {
      if (b.quads >= b.maxQuads) return;
      // Rotate basis vectors by q * 90 deg
      const ax = (q === 0 ? c : q === 1 ? -sn : q === 2 ? -c : sn) * r;
      const az = (q === 0 ? sn : q === 1 ? c : q === 2 ? -sn : -c) * r;
      const bx = -az;
      const bz = ax;
      const vi = b.quads * 4;
      // (u=0, v=1) sits at center (cx, cz); (u=1, v=0) sits at outer diagonal corner
      this.putVert(b, vi, cx, cy, cz, 0, 1, cr, cg, cb, ca);
      this.putVert(b, vi + 1, cx + ax, cy, cz + az, 1, 1, cr, cg, cb, ca);
      this.putVert(b, vi + 2, cx + ax + bx, cy, cz + az + bz, 1, 0, cr, cg, cb, ca);
      this.putVert(b, vi + 3, cx + bx, cy, cz + bz, 0, 0, cr, cg, cb, ca);
      b.quads++;
    }
  }

  public dispose(): void {
    this.disposed = true;
    this.waterMesh.geometry.dispose();
    this.waterMat.dispose();
    this.addBatch.geo.dispose();
    this.addBatch.mat.dispose();
    this.alphaBatch.geo.dispose();
    this.alphaBatch.mat.dispose();
    for (const b of [this.lampBatch, this.lampCoreBatch, this.waveBatch, this.mistBatch, this.dropBatch]) {
      if (b) {
        b.geo.dispose();
        b.mat.dispose();
      }
    }
    for (const g of this.ownedGeos) g.dispose();
    for (const m of this.ownedMats) m.dispose();
    this.texFx.dispose();
    this.texWater.dispose();
    this.dummyTex.dispose();
    for (const light of this.lightPool) {
      this.group.remove(light);
    }
  }
}

export async function loadShaiyaEffects(
  fxUrl = '/shaiya/fx_1.bin',
  hHalf = 1024,
  fogColor = new THREE.Color(0.3, 0.46, 0.62),
  options?: { showWater?: boolean; loadMapFx?: boolean; mapId?: number }
): Promise<ShaiyaEffectsWorld> {
  const [res, envMapData, realMeshes, realTexs] = await Promise.all([
    fetch(fxUrl),
    loadEnvFxMapJson(),
    loadRealFxMeshes(),
    loadRealFxTextures(),
  ]);
  if (!res.ok) throw new Error(`No se pudo cargar ${fxUrl} (${res.status})`);
  const buf = await res.arrayBuffer();
  const r = new BinaryReader(buf);

  const magic = r.readTag(4);
  if (magic !== 'FXD1') {
    throw new Error(`FXD1 magic inválido en ${fxUrl}: ${magic}`);
  }

  const fw = r.readUint16();
  const fh = r.readUint16();
  const fxBytes = r.readBytes(fw * fh * 2);
  const texFx = decode16BitTexture(fxBytes, fw, fh, true);

  const ww = r.readUint16();
  const wh = r.readUint16();
  const waterFrames = r.readUint16();
  r.skip(2);
  const waterBytes = r.readBytes(ww * wh * 2);
  const texWater = decode16BitTexture(waterBytes, ww, wh, false);

  const n = r.readInt32();
  const instances: FxInstance[] = [];
  const mapKey = options?.mapId !== undefined ? String(options.mapId) : '';
  const realEntries = mapKey && envMapData ? envMapData[mapKey] : undefined;

  if (realEntries && realEntries.length > 0) {
    // Use real extracted .wld + .EFT environmental effects for this map/dungeon
    for (let i = 0; i < realEntries.length; i++) {
      const [kind, x, y, z, scale] = realEntries[i];
      const ph = frac(Math.sin(x * 12.9898 + z * 78.233) * 43758.5453) * Math.PI * 2;
      instances.push({ kind, x, y, z, scale, phase: ph });
    }
  } else if (options?.loadMapFx !== false) {
    // Fallback to embedded fx_1.bin list
    for (let i = 0; i < n; i++) {
      const kind = r.readUint8();
      r.skip(3);
      const x = r.readFloat32();
      const y = r.readFloat32();
      const z = r.readFloat32();
      const scale = r.readFloat32();
      const ph = frac(Math.sin(x * 12.9898 + z * 78.233) * 43758.5453) * Math.PI * 2;
      instances.push({ kind, x, y, z, scale, phase: ph });
    }
  }

  return new ShaiyaEffectsWorld(
    texFx,
    texWater,
    waterFrames,
    instances,
    hHalf,
    fogColor,
    options?.showWater ?? true,
    realMeshes,
    realTexs
  );
}
