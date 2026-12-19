import { resolveShaiyaItemMeta, ShaiyaItemPairMeta } from './productListCatalog';

export type DropRarity = 'normal' | 'rare' | 'boss';

export interface RolledMobDrop {
  isGold: boolean;
  goldAmount?: number;
  type: number;
  typeId: number;
  qty: number;
  name: string;
  rarity: DropRarity;
  meta?: ShaiyaItemPairMeta;
}

export interface GroundDropEntity {
  id: string;
  serverObjectId?: number;
  mapId: number;
  x: number;
  y: number;
  z: number;
  isGold: boolean;
  goldAmount?: number;
  type: number;
  typeId: number;
  qty: number;
  name: string;
  rarity: DropRarity;
  dropKind?: 'gold' | 'chest' | 'sack' | 'small';
  createdAt: number;
  sourceMobName?: string;
}

export interface MapBossSpec {
  mobId: number;
  offsetX: number;
  offsetZ: number;
  scaleBoost?: number;
}

// Canonical map & dungeon bosses per Shaiya mapId (guaranteed to exist in their map/dungeon)
export const MAP_BOSS_ROSTER: Record<number, MapBossSpec[]> = {
  0: [
    { mobId: 1229, offsetX: 14, offsetZ: -14, scaleBoost: 1.32 }, // Comandante en Jefe Aurizen
    { mobId: 2656, offsetX: -18, offsetZ: 18, scaleBoost: 1.28 }, // Verdugo Llanura Rubí
  ],
  1: [
    { mobId: 144, offsetX: -48, offsetZ: -38, scaleBoost: 1.3 }, // Jefe Ogro
    { mobId: 120, offsetX: 36, offsetZ: 28, scaleBoost: 1.28 }, // Jefe Lobo de la Camada
    { mobId: 128, offsetX: -32, offsetZ: 42, scaleBoost: 1.28 }, // Jefe Antílope
  ],
  2: [
    { mobId: 227, offsetX: 32, offsetZ: -28, scaleBoost: 1.28 }, // Guardián Diabólico Víbora
    { mobId: 231, offsetX: -34, offsetZ: 24, scaleBoost: 1.28 }, // Alabador del Antiguo Dios
    { mobId: 144, offsetX: 46, offsetZ: 36, scaleBoost: 1.3 }, // Jefe Ogro
  ],
  4: [
    { mobId: 738, offsetX: 18, offsetZ: 14, scaleBoost: 1.34 }, // Liche (Kalamus 2F)
    { mobId: 1157, offsetX: -16, offsetZ: -14, scaleBoost: 1.3 }, // Ifrit Kalamus
  ],
  18: [
    { mobId: 706, offsetX: 22, offsetZ: -20, scaleBoost: 1.3 }, // Héroe Calavera Bandera Roja
    { mobId: 2036, offsetX: -24, offsetZ: 24, scaleBoost: 1.32 }, // Gran Árbol Caza Fantasmas
  ],
  19: [
    { mobId: 2157, offsetX: 28, offsetZ: 22, scaleBoost: 1.32 }, // Reina Equiria
    { mobId: 357, offsetX: -42, offsetZ: 32, scaleBoost: 1.3 }, // Guiverno Maitreyense
  ],
  20: [
    { mobId: 2249, offsetX: 26, offsetZ: -26, scaleBoost: 1.3 }, // Jefe Compa Clooney
    { mobId: 2219, offsetX: -38, offsetZ: -28, scaleBoost: 1.32 }, // Absalras
  ],
  25: [
    { mobId: 990, offsetX: 24, offsetZ: 16, scaleBoost: 1.32 }, // Fénix
    { mobId: 991, offsetX: -24, offsetZ: -16, scaleBoost: 1.32 }, // Erial
  ],
  28: [
    { mobId: 2329, offsetX: 36, offsetZ: -22, scaleBoost: 1.32 }, // Ulkima
    { mobId: 2330, offsetX: -32, offsetZ: 28, scaleBoost: 1.32 }, // Gudalpa
  ],
  29: [
    { mobId: 2342, offsetX: 34, offsetZ: 26, scaleBoost: 1.32 }, // Altius
    { mobId: 2355, offsetX: -30, offsetZ: -28, scaleBoost: 1.34 }, // Rey Gayner
  ],
  30: [
    { mobId: 1058, offsetX: 20, offsetZ: 20, scaleBoost: 1.3 }, // Guardián Cantabiliano
    { mobId: 2282, offsetX: -22, offsetZ: -18, scaleBoost: 1.3 }, // Jefe del Clan Moraishi
  ],
  43: [
    { mobId: 1361, offsetX: 30, offsetZ: -24, scaleBoost: 1.32 }, // Líder Ifrit Clan PiHunts
    { mobId: 1365, offsetX: -28, offsetZ: 30, scaleBoost: 1.32 }, // Comandante Ifrit Haras
  ],
  44: [
    { mobId: 1187, offsetX: 32, offsetZ: 22, scaleBoost: 1.32 }, // Ifrit Infernal
    { mobId: 190, offsetX: -34, offsetZ: -28, scaleBoost: 1.38 }, // Smoug
  ],
  45: [
    { mobId: 1518, offsetX: 28, offsetZ: -22, scaleBoost: 1.32 }, // Sacerdotiza Mayor Belidans
    { mobId: 964, offsetX: -28, offsetZ: 24, scaleBoost: 1.35 }, // Astaroth
  ],
  46: [
    { mobId: 1551, offsetX: 22, offsetZ: 22, scaleBoost: 1.34 }, // Gobernante Absoluto de Idus Esfinge
    { mobId: 1610, offsetX: -24, offsetZ: -18, scaleBoost: 1.3 }, // Primer Acertijo
  ],
  47: [
    { mobId: 1638, offsetX: 24, offsetZ: 20, scaleBoost: 1.34 }, // Viduras
    { mobId: 1639, offsetX: -24, offsetZ: 20, scaleBoost: 1.34 }, // Brando
    { mobId: 1640, offsetX: 24, offsetZ: -22, scaleBoost: 1.34 }, // Quantaro
    { mobId: 1641, offsetX: -24, offsetZ: -22, scaleBoost: 1.34 }, // Heraqul
  ],
  50: [
    { mobId: 1850, offsetX: 24, offsetZ: -18, scaleBoost: 1.32 }, // Viejo Sausal
    { mobId: 1864, offsetX: -26, offsetZ: 22, scaleBoost: 1.32 }, // Guerrero Pantera
  ],
  58: [
    { mobId: 835, offsetX: 0, offsetZ: -14, scaleBoost: 1.38 }, // Kimuraku
    { mobId: 1259, offsetX: 16, offsetZ: 12, scaleBoost: 1.32 }, // Serafín
    { mobId: 872, offsetX: -16, offsetZ: 12, scaleBoost: 1.34 }, // Dragón Cloron
  ],
  64: [
    { mobId: 1978, offsetX: 24, offsetZ: 18, scaleBoost: 1.36 }, // Haruhion
    { mobId: 1977, offsetX: -24, offsetZ: -18, scaleBoost: 1.36 }, // Espejismo Helado
    { mobId: 2462, offsetX: 0, offsetZ: 28, scaleBoost: 1.34 }, // Gobernante de Sacra
  ],
  68: [
    { mobId: 2577, offsetX: 30, offsetZ: -24, scaleBoost: 1.35 }, // Reina Amaicen
    { mobId: 2603, offsetX: -28, offsetZ: 26, scaleBoost: 1.34 }, // Jefe Duendón Miedoscuro
  ],
  69: [
    { mobId: 2713, offsetX: 30, offsetZ: 24, scaleBoost: 1.35 }, // Jefe Sacerdote Aquitaine
    { mobId: 2731, offsetX: -28, offsetZ: -26, scaleBoost: 1.36 }, // Diablo Bafometo
  ],
  70: [
    { mobId: 1700, offsetX: 24, offsetZ: -22, scaleBoost: 1.36 }, // Críptico Uno
    { mobId: 1716, offsetX: -24, offsetZ: 22, scaleBoost: 1.38 }, // Críptico El Inmortal
    { mobId: 2785, offsetX: 0, offsetZ: 30, scaleBoost: 1.35 }, // Ales
  ],
  73: [
    { mobId: 3041, offsetX: 0, offsetZ: -16, scaleBoost: 1.4 }, // Críptico el Inmortal
    { mobId: 3015, offsetX: 16, offsetZ: 14, scaleBoost: 1.34 }, // Kirhiross Furioso
    { mobId: 3019, offsetX: -16, offsetZ: 14, scaleBoost: 1.34 }, // Nantarios Feroz
    { mobId: 3187, offsetX: 0, offsetZ: 22, scaleBoost: 1.35 }, // Efreet Invocado
  ],
  75: [
    { mobId: 3376, offsetX: 30, offsetZ: -22, scaleBoost: 1.36 }, // Magna Chryseis
    { mobId: 3355, offsetX: -28, offsetZ: 24, scaleBoost: 1.36 }, // Señor Caelum
  ],
  76: [
    { mobId: 3165, offsetX: 28, offsetZ: 24, scaleBoost: 1.36 }, // Capitán Jack
    { mobId: 3309, offsetX: -30, offsetZ: -22, scaleBoost: 1.38 }, // Jefe Raju
  ],
  83: [
    { mobId: 779, offsetX: 10, offsetZ: 12, scaleBoost: 1.32 }, // Asmo (Cornwell 2F Boss)
    { mobId: 792, offsetX: -14, offsetZ: -10, scaleBoost: 1.28 }, // Guardián Sepulcro de Duende
  ],
  85: [
    { mobId: 808, offsetX: 12, offsetZ: 12, scaleBoost: 1.32 }, // Caballero (Argon 2F Boss)
    { mobId: 779, offsetX: -12, offsetZ: -12, scaleBoost: 1.3 }, // Asmo
  ],
};

const ALL_BOSS_MOB_IDS = new Set<number>([
  ...Object.values(MAP_BOSS_ROSTER).flat().map((b) => b.mobId),
  871, 901, 1701, 1705, 1706, 1800, 1801, 1805, 1806, 1816,
  1974, 1975, 2528, 2538, 2566, 2643, 2677, 2946, 3042, 3072,
  3117, 3140, 3354, 3428, 4812,
]);

export function isBossMob(mobId: number, name: string, modelName: string, level: number): boolean {
  if (ALL_BOSS_MOB_IDS.has(mobId)) return true;
  const n = `${name} ${modelName}`.toLowerCase();
  if (
    /\b(jefe|boss|kimuraku|astaroth|cloron|haruhion|espejismo helado|criptico|cryptic|smoug|serafin|kirhiross|nantarios|paridalis|reina equiria|caballero|asmo|diablo bafometo|efreet)\b/.test(n) &&
    !/soldado|guardia|vigilante|mago|patrullero|obrero|esclavo/.test(n)
  ) {
    return true;
  }
  return level >= 65 && /dragon|ifrit|astaroth|rashiel|sphinx|apis_queen|lich/i.test(n);
}

interface DropCandidate {
  type: number;
  typeId: number;
  qty?: number;
  weight: number;
  rarity: DropRarity;
}

function pickWeighted(pool: DropCandidate[]): DropCandidate {
  const total = pool.reduce((s, p) => s + p.weight, 0);
  let r = Math.random() * total;
  for (const item of pool) {
    r -= item.weight;
    if (r <= 0) return item;
  }
  return pool[0];
}

// Authentic tiered item pools verified against productListCatalog SHAIYA_ITEM_META_BY_PAIR
const TIER1_NORMAL_POOL: DropCandidate[] = [
  { type: 25, typeId: 91, qty: 1, weight: 22, rarity: 'normal' },   // Cuero Áspero
  { type: 25, typeId: 116, qty: 1, weight: 18, rarity: 'normal' },  // Polvo Áureo
  { type: 44, typeId: 1, qty: 1, weight: 16, rarity: 'normal' },    // Pluma Maldita
  { type: 100, typeId: 26, qty: 1, weight: 14, rarity: 'normal' },  // Remedio Reacción Lv1
  { type: 100, typeId: 151, qty: 1, weight: 14, rarity: 'normal' }, // Remedio Agilidad Lv1
  { type: 30, typeId: 43, qty: 1, weight: 8, rarity: 'rare' },      // Lapis Vida LV1
  { type: 30, typeId: 2, qty: 1, weight: 8, rarity: 'rare' },       // Lapis Artesanal LV2
  { type: 1, typeId: 24, qty: 1, weight: 6, rarity: 'rare' },       // Espada de Plata Heroico
  { type: 13, typeId: 24, qty: 1, weight: 5, rarity: 'rare' },      // Arco Compuesto Heroico
  { type: 12, typeId: 24, qty: 1, weight: 5, rarity: 'rare' },      // Vara Cruciforme Heroico
  { type: 17, typeId: 5, qty: 1, weight: 6, rarity: 'rare' },       // Armadura de Bronce Veneración
  { type: 17, typeId: 90, qty: 1, weight: 6, rarity: 'rare' },      // Armadura Cuero Veneración
  { type: 21, typeId: 5, qty: 1, weight: 6, rarity: 'rare' },       // Botas Bronce Veneración
];

const TIER2_MID_POOL: DropCandidate[] = [
  { type: 25, typeId: 127, qty: 1, weight: 18, rarity: 'normal' },  // Esencia Espíritu
  { type: 25, typeId: 133, qty: 1, weight: 16, rarity: 'normal' },  // Esencia de Bruja
  { type: 100, typeId: 101, qty: 1, weight: 16, rarity: 'normal' }, // Brebaje de Golpe Limpio
  { type: 30, typeId: 23, qty: 1, weight: 12, rarity: 'rare' },     // Lapis Sabiduría LV2
  { type: 30, typeId: 73, qty: 1, weight: 12, rarity: 'rare' },     // Lapis Resistente LV3
  { type: 30, typeId: 102, qty: 1, weight: 10, rarity: 'rare' },    // Lapis Ingenio LV4
  { type: 1, typeId: 55, qty: 1, weight: 7, rarity: 'rare' },       // Espada Damasco Legendaria
  { type: 5, typeId: 55, qty: 1, weight: 6, rarity: 'rare' },       // Abismo Doble Legendario
  { type: 12, typeId: 55, qty: 1, weight: 6, rarity: 'rare' },      // Rosa Zafiro Legendario
  { type: 13, typeId: 45, qty: 1, weight: 6, rarity: 'rare' },      // Arco de Asedio Legendario
  { type: 17, typeId: 15, qty: 1, weight: 6, rarity: 'rare' },      // Armadura Enchapada Legendario
  { type: 17, typeId: 100, qty: 1, weight: 6, rarity: 'rare' },     // Armadura Terra Legendario
  { type: 19, typeId: 45, qty: 1, weight: 6, rarity: 'rare' },      // Eltafon Legendario
  { type: 22, typeId: 156, qty: 1, weight: 5, rarity: 'rare' },     // Anillo Diosa
  { type: 23, typeId: 155, qty: 1, weight: 5, rarity: 'rare' },     // Collar Diosa
];

const TIER3_HIGH_POOL: DropCandidate[] = [
  { type: 25, typeId: 157, qty: 1, weight: 16, rarity: 'normal' },  // Cristal Fantasma
  { type: 25, typeId: 240, qty: 1, weight: 14, rarity: 'normal' },  // Pluma de Ángel
  { type: 100, typeId: 1, qty: 1, weight: 12, rarity: 'rare' },     // Pócima Etain
  { type: 44, typeId: 199, qty: 1, weight: 10, rarity: 'rare' },    // Martillo Enlazador Lv5
  { type: 30, typeId: 75, qty: 1, weight: 12, rarity: 'rare' },     // Lapis Resistente LV5
  { type: 30, typeId: 27, qty: 1, weight: 10, rarity: 'rare' },     // Lapis Sabiduría LV6
  { type: 30, typeId: 115, qty: 1, weight: 9, rarity: 'rare' },     // Lapis Sabiduría Doble LV5
  { type: 95, typeId: 24, qty: 1, weight: 8, rarity: 'rare' },      // Lapisia Perfecta de Armas Lv3
  { type: 95, typeId: 43, qty: 1, weight: 8, rarity: 'rare' },      // Lapisia Perfecta de Armadura
  { type: 1, typeId: 120, qty: 1, weight: 6, rarity: 'rare' },      // Falcata Diosa
  { type: 5, typeId: 155, qty: 1, weight: 6, rarity: 'rare' },      // Arupion Diosa
  { type: 9, typeId: 150, qty: 1, weight: 6, rarity: 'rare' },      // Karma Diosa
  { type: 12, typeId: 165, qty: 1, weight: 6, rarity: 'rare' },     // Tifón Diosa
  { type: 13, typeId: 155, qty: 1, weight: 6, rarity: 'rare' },     // Fuerza de Merlón Diosa
  { type: 17, typeId: 131, qty: 1, weight: 6, rarity: 'rare' },     // Armadura Dragón Diosa
  { type: 16, typeId: 131, qty: 1, weight: 6, rarity: 'rare' },     // Casco Dragón Diosa
];

const BOSS_LOW_MID_POOL: DropCandidate[] = [
  { type: 100, typeId: 1, qty: 2, weight: 16, rarity: 'boss' },     // Pócima Etain x2
  { type: 30, typeId: 73, qty: 1, weight: 14, rarity: 'boss' },     // Lapis Resistente LV3
  { type: 30, typeId: 102, qty: 1, weight: 14, rarity: 'boss' },    // Lapis Ingenio LV4
  { type: 30, typeId: 223, qty: 1, weight: 10, rarity: 'boss' },    // Lapis de Fortuna Doble Lv1
  { type: 44, typeId: 199, qty: 1, weight: 10, rarity: 'boss' },    // Martillo Enlazador Lv5
  { type: 1, typeId: 55, qty: 1, weight: 10, rarity: 'boss' },      // Espada Damasco Legendaria
  { type: 5, typeId: 55, qty: 1, weight: 9, rarity: 'boss' },       // Abismo Doble Legendario
  { type: 9, typeId: 45, qty: 1, weight: 9, rarity: 'boss' },       // Cuchilla Unicornio Legendario
  { type: 12, typeId: 55, qty: 1, weight: 9, rarity: 'boss' },      // Rosa Zafiro Legendario
  { type: 13, typeId: 45, qty: 1, weight: 9, rarity: 'boss' },      // Arco de Asedio Legendario
  { type: 16, typeId: 20, qty: 1, weight: 9, rarity: 'boss' },      // Casco Espejismo Legendario
  { type: 17, typeId: 15, qty: 1, weight: 9, rarity: 'boss' },      // Armadura Enchapada Legendario
  { type: 22, typeId: 156, qty: 1, weight: 10, rarity: 'boss' },    // Anillo Diosa
  { type: 23, typeId: 155, qty: 1, weight: 10, rarity: 'boss' },    // Collar Diosa
];

const BOSS_HIGH_POOL: DropCandidate[] = [
  { type: 100, typeId: 1, qty: 3, weight: 14, rarity: 'boss' },     // Pócima Etain x3
  { type: 100, typeId: 135, qty: 1, weight: 10, rarity: 'boss' },   // Piedra Sol EXP
  { type: 44, typeId: 194, qty: 1, weight: 12, rarity: 'boss' },    // Martillo Enlazador Lv7
  { type: 95, typeId: 32, qty: 1, weight: 14, rarity: 'boss' },     // Lapisia Perfecta de Armas
  { type: 95, typeId: 43, qty: 1, weight: 14, rarity: 'boss' },     // Lapisia Perfecta de Armadura
  { type: 30, typeId: 27, qty: 1, weight: 12, rarity: 'boss' },     // Lapis Sabiduría LV6
  { type: 30, typeId: 115, qty: 1, weight: 12, rarity: 'boss' },    // Lapis Sabiduría Doble LV5
  { type: 30, typeId: 129, qty: 1, weight: 11, rarity: 'boss' },    // Lapis Fortuna LV8
  { type: 30, typeId: 174, qty: 1, weight: 10, rarity: 'boss' },    // Lapis Desorientación Lv7
  { type: 30, typeId: 245, qty: 1, weight: 9, rarity: 'boss' },     // Lapis Absorción Lv9
  { type: 1, typeId: 120, qty: 1, weight: 9, rarity: 'boss' },      // Falcata Diosa
  { type: 2, typeId: 120, qty: 1, weight: 8, rarity: 'boss' },      // Falats Diosa
  { type: 5, typeId: 160, qty: 1, weight: 9, rarity: 'boss' },      // Sofos Diosa Karma
  { type: 6, typeId: 155, qty: 1, weight: 8, rarity: 'boss' },      // Espectro Diosa
  { type: 9, typeId: 150, qty: 1, weight: 9, rarity: 'boss' },      // Karma Diosa
  { type: 12, typeId: 165, qty: 1, weight: 9, rarity: 'boss' },     // Tifón Diosa
  { type: 13, typeId: 160, qty: 1, weight: 9, rarity: 'boss' },     // Susto de Yucon Diosa
  { type: 16, typeId: 41, qty: 1, weight: 8, rarity: 'boss' },      // Casco NorteDiurno
  { type: 17, typeId: 41, qty: 1, weight: 8, rarity: 'boss' },      // Armadura NorteDiurno
  { type: 18, typeId: 41, qty: 1, weight: 8, rarity: 'boss' },      // Pantalón NorteDiurno
  { type: 20, typeId: 41, qty: 1, weight: 8, rarity: 'boss' },      // Guanteletes NorteDiurno
  { type: 21, typeId: 41, qty: 1, weight: 8, rarity: 'boss' },      // Botas NorteDiurno
  { type: 22, typeId: 142, qty: 1, weight: 10, rarity: 'boss' },    // Anillo de Platino
  { type: 23, typeId: 142, qty: 1, weight: 10, rarity: 'boss' },    // Collar de Platino
];

export function rollDropsForMob(params: {
  mobId: number;
  name: string;
  level: number;
  isBoss?: boolean;
  isDungeon?: boolean;
}): RolledMobDrop[] {
  const { mobId, name, level, isDungeon = false } = params;
  const boss = Boolean(params.isBoss || isBossMob(mobId, name, '', level));
  const drops: RolledMobDrop[] = [];

  // 1. Gold pouch (always drops from bosses, high chance from dungeons, ~70% from field mobs)
  if (boss || isDungeon || Math.random() < 0.72) {
    const baseGold = boss
      ? Math.max(1500, level * 185) + Math.round(Math.random() * level * 95)
      : (isDungeon ? 38 : 18) * Math.max(1, level) + Math.round(Math.random() * Math.max(12, level * 9));
    drops.push({
      isGold: true,
      goldAmount: baseGold,
      type: 0,
      typeId: 0,
      qty: 1,
      name: `${baseGold.toLocaleString()} Oro`,
      rarity: boss ? 'boss' : 'normal',
    });
  }

  // 2. Item rolls
  const pool = boss
    ? level >= 45
      ? BOSS_HIGH_POOL
      : BOSS_LOW_MID_POOL
    : level >= 45
      ? TIER3_HIGH_POOL
      : level >= 20
        ? TIER2_MID_POOL
        : TIER1_NORMAL_POOL;

  const itemRolls = boss ? (level >= 55 ? 3 : 2) : Math.random() < (isDungeon ? 0.8 : 0.58) ? 1 : 0;
  for (let i = 0; i < itemRolls; i++) {
    const pick = pickWeighted(pool);
    const meta = resolveShaiyaItemMeta(pick.type, pick.typeId);
    drops.push({
      isGold: false,
      type: pick.type,
      typeId: pick.typeId,
      qty: pick.qty ?? 1,
      name: meta.name,
      rarity: pick.rarity,
      meta,
    });
  }

  return drops;
}
