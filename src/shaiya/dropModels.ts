import * as THREE from 'three';
import { GroundDropEntity } from './mobDrops';

export type DropVisualKind = 'gold' | 'chest' | 'sack' | 'small_potion' | 'small_herb';

export interface BuiltDropVisual {
  kind: DropVisualKind;
  group: THREE.Group;
  spinTarget: THREE.Object3D | null;
  ringMesh: THREE.Mesh;
  groundedCoins: boolean;
  floatAmp: number;
}

const QUEST_NAME_RE =
  /\b(misi[oó]n|quest|carta|diario|pergamino|emblema|reliquia|sello|llave|mapa|contrato|insignia|colmillos?|cuerno|garra|cabeza|calavera|prueba|fragmento|tesoro antiguo|runa antigua|documento|recibo|orden|mensaje|collar roto|trofeo|marca)\b/i;

const POTION_NAME_RE =
  /\b(poci[oó]n|p[oó]cima|brebaje|remedio|elixir|frasco|t[oó]nico|bebida|ant[ií]doto|suero|vial)\b/i;

export function classifyDropVisualKind(drop: GroundDropEntity): DropVisualKind {
  if (drop.isGold || drop.dropKind === 'gold') return 'gold';
  const name = (drop.name || '').trim();
  if (drop.dropKind === 'sack' || drop.type === 27 || drop.type === 43 || QUEST_NAME_RE.test(name)) {
    return 'sack';
  }
  if (drop.type === 100 || POTION_NAME_RE.test(name)) {
    return 'small_potion';
  }
  if (
    drop.dropKind === 'small' ||
    (drop.rarity === 'normal' && (drop.type === 25 || drop.type === 44))
  ) {
    return 'small_herb';
  }
  return 'chest';
}

function makeWoodTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#5c3a1e';
  ctx.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 24) {
    const shade = (y / 24) % 2 === 0 ? '#694222' : '#533319';
    ctx.fillStyle = shade;
    ctx.fillRect(0, y, 128, 22);
    ctx.fillStyle = '#2d1a0b';
    ctx.fillRect(0, y + 22, 128, 2);
  }
  ctx.strokeStyle = 'rgba(28, 15, 6, 0.35)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 36; i++) {
    const y = Math.random() * 128;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(40, y + (Math.random() - 0.5) * 6, 85, y + (Math.random() - 0.5) * 6, 128, y);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

function makeBurlapTexture(warmTint = true): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = warmTint ? '#a8844c' : '#8e7c5a';
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = warmTint ? 'rgba(130, 96, 46, 0.42)' : 'rgba(92, 78, 52, 0.42)';
  for (let i = 0; i < 128; i += 4) {
    ctx.fillRect(i, 0, 1, 128);
    ctx.fillRect(0, i, 128, 1);
  }
  ctx.fillStyle = 'rgba(240, 214, 158, 0.16)';
  for (let i = 2; i < 128; i += 8) {
    ctx.fillRect(i, 0, 1, 128);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

function makeGoldCoinTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createRadialGradient(26, 24, 4, 32, 32, 32);
  grad.addColorStop(0, '#fff3a1');
  grad.addColorStop(0.55, '#f5c02e');
  grad.addColorStop(1, '#a16207');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);

  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(32, 32, 26, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#fef08a';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(32, 32, 20, 0, Math.PI * 2);
  ctx.stroke();

  // Embossed diamond star crest in the center
  ctx.fillStyle = '#d97706';
  ctx.beginPath();
  ctx.moveTo(32, 18);
  ctx.lineTo(39, 32);
  ctx.lineTo(32, 46);
  ctx.lineTo(25, 32);
  ctx.closePath();
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function makeContactShadowTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.62)');
  grad.addColorStop(0.6, 'rgba(0, 0, 0, 0.28)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function resolvePotionColor(name: string): number {
  const n = name.toLowerCase();
  if (/mp|man[aá]|esp[ií]ritu|zafiro|azul/.test(n)) return 0x3b82f6;
  if (/sp|energ|agilidad|reacci[oó]n|verde|estamina|ant[ií]doto/.test(n)) return 0x22c55e;
  if (/etain|divin|sol|dorad|amarill|oro/.test(n)) return 0xfacc15;
  if (/sombra|venen|oscur|morad|p[uú]rpur/.test(n)) return 0xa855f7;
  return 0xef4444;
}

export interface DropModelLibrary {
  buildDropGroup: (drop: GroundDropEntity) => BuiltDropVisual;
  dispose: () => void;
}

export function createDropModelLibrary(maxAnisotropy = 4): DropModelLibrary {
  const woodTex = makeWoodTexture();
  const burlapQuestTex = makeBurlapTexture(true);
  const burlapSmallTex = makeBurlapTexture(false);
  const coinTex = makeGoldCoinTexture();
  const shadowTex = makeContactShadowTexture();
  for (const t of [woodTex, burlapQuestTex, burlapSmallTex, coinTex]) {
    t.anisotropy = Math.min(8, Math.max(1, maxAnisotropy));
  }

  // Shared materials (varied roughness & metalness between adjacent parts)
  const woodMatNormal = new THREE.MeshStandardMaterial({
    map: woodTex,
    color: 0xb07c49,
    roughness: 0.78,
    metalness: 0.05,
  });
  const woodMatRare = new THREE.MeshStandardMaterial({
    map: woodTex,
    color: 0x5d82bd,
    emissive: 0x1e3a8a,
    emissiveIntensity: 0.25,
    roughness: 0.65,
    metalness: 0.12,
  });
  const woodMatBoss = new THREE.MeshStandardMaterial({
    map: woodTex,
    color: 0x7c2d12,
    emissive: 0x92400e,
    emissiveIntensity: 0.28,
    roughness: 0.62,
    metalness: 0.15,
  });

  const ironMat = new THREE.MeshStandardMaterial({
    color: 0x3b4048,
    roughness: 0.42,
    metalness: 0.78,
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xe6b437,
    emissive: 0x5c3d05,
    emissiveIntensity: 0.25,
    roughness: 0.24,
    metalness: 0.9,
  });
  const goldTrimMat = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    emissive: 0x854d0e,
    emissiveIntensity: 0.35,
    roughness: 0.2,
    metalness: 0.94,
  });
  const goldCoinMat = new THREE.MeshStandardMaterial({
    map: coinTex,
    color: 0xfde047,
    emissive: 0x92400e,
    emissiveIntensity: 0.38,
    roughness: 0.22,
    metalness: 0.92,
  });
  const rareSeamMat = new THREE.MeshBasicMaterial({
    color: 0x60a5fa,
    transparent: true,
    opacity: 0.9,
  });
  const bossSeamMat = new THREE.MeshBasicMaterial({
    color: 0xfde047,
    transparent: true,
    opacity: 0.95,
  });

  const questSackMat = new THREE.MeshStandardMaterial({
    map: burlapQuestTex,
    color: 0xdcb977,
    emissive: 0x4a3108,
    emissiveIntensity: 0.18,
    roughness: 0.9,
    metalness: 0.02,
  });
  const smallPouchMat = new THREE.MeshStandardMaterial({
    map: burlapSmallTex,
    color: 0xb6a584,
    roughness: 0.92,
    metalness: 0.02,
  });
  const ropeMat = new THREE.MeshStandardMaterial({
    color: 0x6d4c26,
    roughness: 0.88,
    metalness: 0.0,
  });
  const patchMat = new THREE.MeshStandardMaterial({
    color: 0xb45309,
    roughness: 0.85,
    metalness: 0.05,
  });
  const leafMat = new THREE.MeshStandardMaterial({
    color: 0x4d9e3f,
    roughness: 0.65,
    metalness: 0.04,
    side: THREE.DoubleSide,
  });
  const corkMat = new THREE.MeshStandardMaterial({
    color: 0xa17347,
    roughness: 0.92,
    metalness: 0.0,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    roughness: 0.14,
    metalness: 0.1,
    transparent: true,
    opacity: 0.52,
    depthWrite: false,
  });
  const liquidMats = new Map<number, THREE.MeshStandardMaterial>();
  const getLiquidMat = (hex: number) => {
    let m = liquidMats.get(hex);
    if (!m) {
      m = new THREE.MeshStandardMaterial({
        color: hex,
        emissive: hex,
        emissiveIntensity: 0.55,
        roughness: 0.25,
        metalness: 0.05,
      });
      liquidMats.set(hex, m);
    }
    return m;
  };

  const contactShadowGeo = new THREE.PlaneGeometry(0.95, 0.95);
  contactShadowGeo.rotateX(-Math.PI / 2);
  const contactShadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.72,
  });

  const ringGeo = new THREE.RingGeometry(0.28, 0.39, 24);
  ringGeo.rotateX(-Math.PI / 2);
  const ringMatNormal = new THREE.MeshBasicMaterial({
    color: 0xe2e8f0,
    side: THREE.DoubleSide,
    transparent: true,
    depthWrite: false,
    opacity: 0.45,
  });
  const ringMatSmall = new THREE.MeshBasicMaterial({
    color: 0x86efac,
    side: THREE.DoubleSide,
    transparent: true,
    depthWrite: false,
    opacity: 0.42,
  });
  const ringMatQuest = new THREE.MeshBasicMaterial({
    color: 0xfbbf24,
    side: THREE.DoubleSide,
    transparent: true,
    depthWrite: false,
    opacity: 0.78,
  });
  const ringMatRare = new THREE.MeshBasicMaterial({
    color: 0x60a5fa,
    side: THREE.DoubleSide,
    transparent: true,
    depthWrite: false,
    opacity: 0.78,
  });
  const ringMatBoss = new THREE.MeshBasicMaterial({
    color: 0xfde047,
    side: THREE.DoubleSide,
    transparent: true,
    depthWrite: false,
    opacity: 0.92,
  });

  // Shared geometries
  const coinGeo = new THREE.CylinderGeometry(0.085, 0.085, 0.022, 16);

  const chestBaseGeo = new THREE.BoxGeometry(0.46, 0.21, 0.32);
  const chestLidGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.46, 12, 1, false, 0, Math.PI);
  chestLidGeo.rotateZ(Math.PI / 2);
  const chestBandGeo = new THREE.BoxGeometry(0.042, 0.225, 0.335);
  const chestLidBandGeo = new THREE.CylinderGeometry(0.168, 0.168, 0.042, 12, 1, false, 0, Math.PI);
  chestLidBandGeo.rotateZ(Math.PI / 2);
  const chestRimGeo = new THREE.BoxGeometry(0.48, 0.028, 0.34);
  const chestSeamGeo = new THREE.BoxGeometry(0.468, 0.016, 0.328);
  const chestClaspGeo = new THREE.BoxGeometry(0.08, 0.095, 0.028);
  const chestKeyholeGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.032, 8);
  chestKeyholeGeo.rotateX(Math.PI / 2);

  // Bulging tied cloth sack lathe profile (bottom-center at y=0)
  const sackProfile = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.15, 0.008),
    new THREE.Vector2(0.215, 0.09),
    new THREE.Vector2(0.22, 0.19),
    new THREE.Vector2(0.155, 0.28),
    new THREE.Vector2(0.072, 0.335), // pinched neck
    new THREE.Vector2(0.105, 0.39),
    new THREE.Vector2(0.13, 0.435),  // flared ruffled top
    new THREE.Vector2(0.085, 0.415),
    new THREE.Vector2(0.0, 0.395),
  ];
  const sackGeo = new THREE.LatheGeometry(sackProfile, 16);
  const sackRopeGeo = new THREE.TorusGeometry(0.076, 0.017, 7, 16);
  sackRopeGeo.rotateX(Math.PI / 2);
  const sackTailGeo = new THREE.CylinderGeometry(0.01, 0.013, 0.095, 6);
  const sackPatchGeo = new THREE.BoxGeometry(0.09, 0.075, 0.014);

  // Miniature corked potion flask lathe profile (bottom-center at y=0)
  const vialProfile = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.068, 0.008),
    new THREE.Vector2(0.105, 0.065),
    new THREE.Vector2(0.102, 0.135),
    new THREE.Vector2(0.045, 0.19),
    new THREE.Vector2(0.036, 0.245),
    new THREE.Vector2(0.048, 0.262),
    new THREE.Vector2(0.042, 0.272),
    new THREE.Vector2(0.031, 0.266),
    new THREE.Vector2(0.031, 0.21),
    new THREE.Vector2(0.0, 0.21),
  ];
  const vialGeo = new THREE.LatheGeometry(vialProfile, 14);
  const vialLiquidGeo = new THREE.SphereGeometry(0.082, 12, 10);
  const corkGeo = new THREE.CylinderGeometry(0.031, 0.026, 0.048, 10);

  // Herb leaf sprig geometry for small material pouch
  const herbLeafGeo = new THREE.ConeGeometry(0.026, 0.11, 4);

  const allGeometries: THREE.BufferGeometry[] = [
    contactShadowGeo,
    ringGeo,
    coinGeo,
    chestBaseGeo,
    chestLidGeo,
    chestBandGeo,
    chestLidBandGeo,
    chestRimGeo,
    chestSeamGeo,
    chestClaspGeo,
    chestKeyholeGeo,
    sackGeo,
    sackRopeGeo,
    sackTailGeo,
    sackPatchGeo,
    vialGeo,
    vialLiquidGeo,
    corkGeo,
    herbLeafGeo,
  ];
  const allMaterials: THREE.Material[] = [
    woodMatNormal,
    woodMatRare,
    woodMatBoss,
    ironMat,
    brassMat,
    goldTrimMat,
    goldCoinMat,
    rareSeamMat,
    bossSeamMat,
    questSackMat,
    smallPouchMat,
    ropeMat,
    patchMat,
    leafMat,
    corkMat,
    glassMat,
    contactShadowMat,
    ringMatNormal,
    ringMatSmall,
    ringMatQuest,
    ringMatRare,
    ringMatBoss,
  ];

  const buildDropGroup = (drop: GroundDropEntity): BuiltDropVisual => {
    const kind = classifyDropVisualKind(drop);
    const root = new THREE.Group();
    const body = new THREE.Group();

    const shadow = new THREE.Mesh(contactShadowGeo, contactShadowMat);
    shadow.position.y = 0.012;
    root.add(shadow);

    let ringMat = ringMatNormal;
    let ringScale = 1.0;
    let shadowScale = 0.92;
    let groundedCoins = false;
    let floatAmp = 0.035;

    if (kind === 'gold') {
      groundedCoins = true;
      floatAmp = 0;
      ringMat = ringMatBoss;
      ringScale = 0.9;
      shadowScale = 0.78;
      // 2 neat overlapping stacks + 5 scattered loose gold coins
      const stackSpecs = [
        { x: -0.08, z: -0.03, count: drop.rarity === 'boss' ? 6 : 4 },
        { x: 0.075, z: 0.035, count: drop.rarity === 'boss' ? 4 : 3 },
      ];
      for (const st of stackSpecs) {
        for (let i = 0; i < st.count; i++) {
          const c = new THREE.Mesh(coinGeo, goldCoinMat);
          const jitterX = (i % 2 === 0 ? 1 : -1) * 0.008;
          const jitterZ = (i % 3 === 0 ? -1 : 1) * 0.007;
          c.position.set(st.x + jitterX, 0.011 + i * 0.021, st.z + jitterZ);
          c.rotation.y = i * 0.8 + st.x * 5;
          body.add(c);
        }
      }
      const loose = [
        { x: -0.17, z: 0.1, rx: 0, rz: 0, ry: 0.4 },
        { x: 0.18, z: -0.08, rx: 0, rz: 0, ry: 1.1 },
        { x: 0.02, z: -0.14, rx: 0.25, rz: 0.08, ry: 2.0 },
        { x: -0.01, z: 0.16, rx: 0, rz: -0.12, ry: 0.8 },
        { x: 0.11, z: 0.15, rx: 0, rz: 0, ry: 2.5 },
      ];
      for (const lc of loose) {
        const c = new THREE.Mesh(coinGeo, goldCoinMat);
        c.position.set(lc.x, 0.016, lc.z);
        c.rotation.set(lc.rx, lc.ry, lc.rz);
        body.add(c);
      }
      // Subtle leaning sparkle coin on top
      const topCoin = new THREE.Mesh(coinGeo, goldTrimMat);
      topCoin.position.set(-0.01, 0.085, 0.04);
      topCoin.rotation.set(0.55, 0.9, 0.35);
      body.add(topCoin);
      if (drop.rarity === 'boss') {
        body.scale.setScalar(1.22);
        ringScale = 1.08;
        shadowScale = 0.95;
      }
    } else if (kind === 'chest') {
      const isBoss = drop.rarity === 'boss';
      const isRare = drop.rarity === 'rare';
      const wMat = isBoss ? woodMatBoss : isRare ? woodMatRare : woodMatNormal;
      const trimMat = isBoss ? goldTrimMat : isRare ? brassMat : ironMat;
      ringMat = isBoss ? ringMatBoss : isRare ? ringMatRare : ringMatNormal;
      ringScale = isBoss ? 1.3 : isRare ? 1.12 : 1.0;
      shadowScale = isBoss ? 1.15 : 1.0;

      const base = new THREE.Mesh(chestBaseGeo, wMat);
      base.position.y = 0.105;
      body.add(base);

      const lid = new THREE.Mesh(chestLidGeo, wMat);
      lid.position.y = 0.21;
      body.add(lid);

      const rim = new THREE.Mesh(chestRimGeo, trimMat);
      rim.position.y = 0.21;
      body.add(rim);

      for (const bx of [-0.155, 0.155]) {
        const band = new THREE.Mesh(chestBandGeo, trimMat);
        band.position.set(bx, 0.112, 0);
        body.add(band);

        const lidBand = new THREE.Mesh(chestLidBandGeo, trimMat);
        lidBand.position.set(bx, 0.21, 0);
        body.add(lidBand);
      }

      const clasp = new THREE.Mesh(chestClaspGeo, isBoss ? goldTrimMat : brassMat);
      clasp.position.set(0, 0.2, 0.172);
      body.add(clasp);

      const keyhole = new THREE.Mesh(chestKeyholeGeo, ironMat);
      keyhole.position.set(0, 0.195, 0.184);
      body.add(keyhole);

      if (isBoss || isRare) {
        const seam = new THREE.Mesh(chestSeamGeo, isBoss ? bossSeamMat : rareSeamMat);
        seam.position.y = 0.212;
        body.add(seam);
      }

      const s = isBoss ? 1.18 : isRare ? 1.04 : 0.96;
      body.scale.setScalar(s);
    } else if (kind === 'sack') {
      ringMat = ringMatQuest;
      ringScale = 1.06;
      shadowScale = 0.9;

      const sackMesh = new THREE.Mesh(sackGeo, questSackMat);
      body.add(sackMesh);

      const rope = new THREE.Mesh(sackRopeGeo, ropeMat);
      rope.position.y = 0.335;
      body.add(rope);

      const tailL = new THREE.Mesh(sackTailGeo, ropeMat);
      tailL.position.set(-0.025, 0.295, 0.088);
      tailL.rotation.set(0.32, 0, -0.35);
      body.add(tailL);

      const tailR = new THREE.Mesh(sackTailGeo, ropeMat);
      tailR.position.set(0.028, 0.295, 0.086);
      tailR.rotation.set(0.28, 0, 0.38);
      body.add(tailR);

      const patch = new THREE.Mesh(sackPatchGeo, patchMat);
      patch.position.set(0.04, 0.16, 0.205);
      patch.rotation.set(-0.18, 0.18, -0.1);
      body.add(patch);
    } else if (kind === 'small_potion') {
      ringMat = ringMatSmall;
      ringScale = 0.68;
      shadowScale = 0.56;
      floatAmp = 0.028;

      const liquidHex = resolvePotionColor(drop.name || '');
      const liquid = new THREE.Mesh(vialLiquidGeo, getLiquidMat(liquidHex));
      liquid.position.y = 0.095;
      liquid.scale.set(1, 0.95, 1);
      body.add(liquid);

      const vial = new THREE.Mesh(vialGeo, glassMat);
      vial.renderOrder = 2;
      body.add(vial);

      const cork = new THREE.Mesh(corkGeo, corkMat);
      cork.position.y = 0.275;
      body.add(cork);

      // Subtle tilt so it looks like a charming dropped potion flask
      body.rotation.z = 0.08;
      body.scale.setScalar(1.08);
    } else {
      // small_herb: compact tied cloth pouch with tiny green herb sprig
      ringMat = ringMatSmall;
      ringScale = 0.66;
      shadowScale = 0.56;
      floatAmp = 0.022;

      const pouch = new THREE.Mesh(sackGeo, smallPouchMat);
      pouch.scale.set(0.62, 0.55, 0.62);
      body.add(pouch);

      const cord = new THREE.Mesh(sackRopeGeo, ropeMat);
      cord.scale.setScalar(0.62);
      cord.position.y = 0.185;
      body.add(cord);

      const leaf1 = new THREE.Mesh(herbLeafGeo, leafMat);
      leaf1.position.set(0.018, 0.255, 0.0);
      leaf1.rotation.set(0.15, 0.2, -0.45);
      body.add(leaf1);

      const leaf2 = new THREE.Mesh(herbLeafGeo, leafMat);
      leaf2.position.set(-0.02, 0.248, 0.01);
      leaf2.rotation.set(-0.22, -0.4, 0.5);
      body.add(leaf2);
    }

    shadow.scale.setScalar(shadowScale);
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.y = 0.035;
    ringMesh.scale.setScalar(ringScale);

    root.add(body, ringMesh);

    return {
      kind,
      group: root,
      spinTarget: groundedCoins ? null : body,
      ringMesh,
      groundedCoins,
      floatAmp,
    };
  };

  const dispose = () => {
    for (const g of allGeometries) g.dispose();
    for (const m of allMaterials) m.dispose();
    for (const m of liquidMats.values()) m.dispose();
    liquidMats.clear();
    woodTex.dispose();
    burlapQuestTex.dispose();
    burlapSmallTex.dispose();
    coinTex.dispose();
    shadowTex.dispose();
  };

  return { buildDropGroup, dispose };
}
