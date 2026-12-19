import { InventoryItem, QuestEntry } from '../types/shaiya';
import { SHAIYA_MAPS as BASE_SHAIYA_MAPS, ShaiyaMapConfig } from './worldCatalogData';
import {
  BLACKSMITH_TYPE_IDS,
  EXTRA_SHAIYA_MAPS,
  GATEKEEPERS_BY_ID,
  GATEKEEPERS_BY_NAME,
  WAREHOUSE_TYPE_IDS,
} from './gatekeeperData';
import { lookupNpcByName, lookupNpcByType } from './npcQuestCatalog';
import { SVMAP_NPCS_BY_MAP } from './svmapNpcData';

export interface NpcDef {
  id: string;
  name: string;
  title: string;
  modelUrl: string;
  x: number;
  y?: number;
  z: number;
  facing: number;
  scale: number;
  role: 'quest' | 'merchant' | 'guide' | 'blacksmith' | 'warehouse';
  npcType?: number;
  npcTypeId?: number;
  merchantType?: number;
  faction?: number;
  serverObjectId?: number;
  isServerLive?: boolean;
  greeting: string;
}

export interface PortalDef {
  id: string;
  name: string;
  region: string;
  levelRange: string;
  x: number;
  y?: number;
  z: number;
  country?: number;
  destMapId?: number;
  destX?: number;
  destZ?: number;
  description: string;
  isMainGate?: boolean;
}

export interface ShopCatalogItem {
  id: string;
  name: string;
  price: number;
  kind: InventoryItem['kind'];
  category?: 'potions' | 'brebajes' | 'gear' | 'blacksmith';
  itemType?: number;
  itemTypeId?: number;
  effect?: number;
  npcSlot?: number;
  description: string;
  accent: string;
  weaponUrl?: string;
  weaponClass?: string;
  shieldUrl?: string;
  armorTier?: '1' | '10' | '20';
  helmetEnabled?: boolean;
  atkBonus?: number;
  defBonus?: number;
  qty?: number;
  spriteSheet?: string;
  spriteCell?: number;
}

export const WORLD_NPCS: NpcDef[] = [
  {
    id: 'npc_ashilry',
    name: 'Comandante Ashilry',
    title: '[Capitana de Guardia]',
    modelUrl: '/shaiya/npc_NPC_Ashilry_001.bin',
    x: -199,
    z: 504,
    facing: 2.6,
    scale: 1.0,
    role: 'quest',
    npcType: 7,
    npcTypeId: 8,
    greeting:
      'Soldado, Bosque Ráfaga está inquieto hoy. Los zorros y monitos están saqueando los suministros de Apulune.',
  },
  {
    id: 'npc_armsm_shop',
    name: 'Mercader Hoss',
    title: '[Armas y Armaduras]',
    modelUrl: '/shaiya/npc_NPC_Armsm_002.bin',
    x: -214,
    z: 504,
    facing: 1.1,
    scale: 1.0,
    role: 'merchant',
    npcType: 1,
    npcTypeId: 7,
    greeting:
      'Tengo acero recién forjado, báculos arcanos, arcos, escudos y conjuntos de armadura para tu clase.',
  },
  {
    id: 'npc_keira',
    name: 'Maestra Keira',
    title: '[Instructora de Caza]',
    modelUrl: '/shaiya/npc_NPC_Armsm_007.bin',
    x: -201,
    z: 521,
    facing: 3.1,
    scale: 1.0,
    role: 'quest',
    npcType: 7,
    npcTypeId: 6,
    greeting:
      'Si quieres demostrar tu valía en combate, limpia los caminos de jabalíes y lobos colmillomochos.',
  },
  {
    id: 'npc_eldon',
    name: 'Sabio Eldon',
    title: '[Cronista de Etain]',
    modelUrl: '/shaiya/npc_MPC_hu_old1.bin',
    x: -196,
    z: 488,
    facing: 0.25,
    scale: 1.0,
    role: 'guide',
    npcType: 2,
    npcTypeId: 1,
    greeting:
      'Las aguas cristalinas de Bosque Ráfaga están justo al sur. También puedes usar el Portal del Santuario para explorar el mapa.',
  },
  {
    id: 'npc_bragi',
    name: 'Bardo Bragi',
    title: '[Vigilante del Río]',
    modelUrl: '/shaiya/npc_NPC_Bragi.bin',
    x: -210,
    z: 412,
    facing: 0.4,
    scale: 1.0,
    role: 'quest',
    npcType: 7,
    npcTypeId: 2,
    greeting:
      'Desde la orilla se oyen los espíritus del agua. ¿Has contemplado ya la gran Cascada Oriental?',
  },
  {
    id: 'npc_cail',
    name: 'Capitán Cail',
    title: '[Guardián del Portal Sur]',
    modelUrl: '/shaiya/npc_NPC_Cail_001.bin',
    x: -101,
    z: -246,
    facing: 0.8,
    scale: 1.0,
    role: 'quest',
    npcType: 7,
    npcTypeId: 3,
    greeting:
      'Más allá de este portal acechan los Orcos Grimaxe y los guerreros Sealakel. Prepárate bien antes de avanzar.',
  },
  {
    id: 'npc_apulune_smith',
    name: 'Herrero Borin',
    title: '[Herrero · Lapis & Encantamiento]',
    modelUrl: '/shaiya/npc_NPC_Armsm_002.bin',
    x: -206,
    z: 500,
    facing: 0.9,
    scale: 1.0,
    role: 'blacksmith',
    npcType: 3,
    npcTypeId: 2,
    greeting:
      'Trae tu equipo, Lapis y Lapisia. Puedo reparar, enlazar, extraer gemas o encantar tu armamento.',
  },
  {
    id: 'npc_apulune_bank',
    name: 'Banquero de la Luz',
    title: '[Almacén · 120 Espacios]',
    modelUrl: '/shaiya/npc_MPC_hu_old1.bin',
    x: -214,
    z: 516,
    facing: 2.1,
    scale: 1.0,
    role: 'warehouse',
    npcType: 6,
    npcTypeId: 1,
    greeting:
      'Tu bóveda personal está segura aquí. Deposita y retira objetos cuando quieras.',
  },
  {
    id: 'npc_apulune_gk',
    name: 'Tellonia Druimos',
    title: '[GateKeeper · Mercado Negro]',
    modelUrl: '/shaiya/npc_NPC_Ashilry_001.bin',
    x: -186,
    z: 506,
    facing: 3.5,
    scale: 1.0,
    role: 'guide',
    npcType: 2,
    npcTypeId: 21,
    greeting:
      'Puedo enviarte al Mercado Negro (Casa de Subasta de Gremio · Mapa 42) o al Estadio Subterráneo (Mapa 40).',
  },
  {
    id: 'npc_erina_goddess_gk',
    name: 'Yoanna House',
    title: '[GateKeeper · Salón de Bodas]',
    modelUrl: '/shaiya/npc_NPC_Ashilry_001.bin',
    x: -194,
    z: 515,
    facing: 2.9,
    scale: 1.0,
    role: 'guide',
    npcType: 2,
    npcTypeId: 17,
    greeting:
      'La Capilla Ceremonial te espera. Puedo enviarte al Salón de Bodas (Mapa 59) al instante.',
  },
];

export const INITIAL_QUESTS: QuestEntry[] = [
  {
    id: 'q1',
    npcId: 'npc_ashilry',
    title: 'Amenaza en Bosque Ráfaga',
    zone: 'Alrededores de Apulune (Mapa 1)',
    giver: 'Comandante Ashilry',
    description:
      'Derrota a 4 Monos Ladrones o Zorros cerca de la salida oeste de Apulune y regresa con la Comandante Ashilry.',
    progress: 0,
    goal: 4,
    targetKeywords: ['monito', 'mono', 'zorro'],
    rewardExp: 14000,
    rewardGold: 4500,
    rewardText: '14,000 EXP · 4,500 Oro · Corona/Yelmo Nv.20',
    rewardItem: {
      id: 'q1_reward_helm',
      name: 'Yelmo de Guardia Nv.20',
      kind: 'helmet',
      helmetEnabled: true,
      spriteSheet: '16',
      spriteCell: 6,
      description: 'Recompensa de Ashilry · Toca en Inventario para equipar/quitar casco.',
      accent: '#eab308',
      defBonus: 6,
    },
    status: 'active',
    completed: false,
  },
  {
    id: 'q2',
    npcId: 'npc_keira',
    title: 'Bestias del Camino',
    zone: 'Senderos del Bosque (Mapa 1)',
    giver: 'Maestra Keira',
    description:
      'Caza 4 Jabalíes, Antílopes Escabrosos o Lobos Colmillomochos para asegurar la ruta de los viajeros.',
    progress: 0,
    goal: 4,
    targetKeywords: ['jabal', 'lobo', 'antilope'],
    rewardExp: 24000,
    rewardGold: 8000,
    rewardText: '24,000 EXP · 8,000 Oro · Pociones x15',
    status: 'available',
    completed: false,
  },
  {
    id: 'q3',
    npcId: 'npc_eldon',
    title: 'Las Aguas de Etain',
    zone: 'Río de Bosque Ráfaga',
    giver: 'Sabio Eldon',
    description:
      'Acércate al río al sur de Apulune (-216, 396) y sumérgete en sus aguas cristalinas.',
    progress: 0,
    goal: 1,
    visitCoord: { x: -216, z: 396, radius: 24, label: 'Río de Etain', mapId: 1 },
    rewardExp: 16000,
    rewardGold: 5500,
    rewardText: '16,000 EXP · 5,500 Oro',
    status: 'available',
    completed: false,
  },
  {
    id: 'q4',
    npcId: 'npc_bragi',
    title: 'La Cascada Sagrada',
    zone: 'Cascada Oriental (Mapa 1)',
    giver: 'Bardo Bragi',
    description:
      'Viaja hasta la Cascada Oriental (108, 774) usando los senderos o el Portal de Bosque Ráfaga.',
    progress: 0,
    goal: 1,
    visitCoord: { x: 108, z: 774, radius: 34, label: 'Cascada Oriental', mapId: 1 },
    rewardExp: 28000,
    rewardGold: 10000,
    rewardText: '28,000 EXP · 10,000 Oro',
    status: 'available',
    completed: false,
  },
  {
    id: 'q5',
    npcId: 'npc_cail',
    title: 'Patrulla de Orcos y Sealakel',
    zone: 'Camino del Castillo / Sur',
    giver: 'Capitán Cail',
    description:
      'Derrota 4 enemigos fuertes (Osos, Orcos Grimaxe, Sealakel o Zombis) en las zonas sur y este.',
    progress: 0,
    goal: 4,
    targetKeywords: ['oso', 'orco', 'sealakel', 'zombi', 'lupers'],
    rewardExp: 45000,
    rewardGold: 15000,
    rewardText: '45,000 EXP · 15,000 Oro',
    status: 'available',
    completed: false,
  },
  {
    id: 'q6',
    npcId: 'm30_npc_6_310',
    title: 'Amenaza en Cantabilian',
    zone: 'Cantabilian (Mapa 30)',
    giver: 'Battomon',
    description: 'Caza 4 Goblins o Duendes en las planicies de Cantabilian.',
    progress: 0,
    goal: 4,
    targetKeywords: ['duende', 'goblin', 'orco', 'lupo'],
    rewardExp: 35000,
    rewardGold: 12000,
    rewardText: '35,000 EXP · 12,000 Oro',
    status: 'available',
    completed: false,
  },
  {
    id: 'q7',
    npcId: 'm43_npc_6_455',
    title: 'Hielo y Sombra en Skulleron',
    zone: 'Skulleron (Mapa 43)',
    giver: 'Iskiel Iceblade',
    description: 'Derrota 4 criaturas oscuras o espectros en Skulleron.',
    progress: 0,
    goal: 4,
    targetKeywords: ['espectro', 'fantasma', 'zombi', 'vampiro'],
    rewardExp: 55000,
    rewardGold: 20000,
    rewardText: '55,000 EXP · 20,000 Oro',
    status: 'available',
    completed: false,
  },
  {
    id: 'q8',
    npcId: 'm44_npc_8_464',
    title: 'Geología de Astenes',
    zone: 'Astenes (Mapa 44)',
    giver: 'Geólogo Marudk',
    description: 'Caza 4 Golems o criaturas rocosas en Astenes.',
    progress: 0,
    goal: 4,
    targetKeywords: ['golem', 'roca', 'piedra', 'escorpion'],
    rewardExp: 60000,
    rewardGold: 22000,
    rewardText: '60,000 EXP · 22,000 Oro',
    status: 'available',
    completed: false,
  },
  {
    id: 'q9',
    npcId: 'm60_npc_0_400',
    title: 'Leyendas del Coliseo',
    zone: 'Estadio Mundial (Mapa 60)',
    giver: 'William Typhon',
    description: 'Demuestra tu fuerza en la arena derrotando a 5 combatientes de prueba.',
    progress: 0,
    goal: 5,
    targetKeywords: ['luchador', 'guerrero', 'soldado', 'trol'],
    rewardExp: 80000,
    rewardGold: 30000,
    rewardText: '80,000 EXP · 30,000 Oro',
    status: 'available',
    completed: false,
  },
  {
    id: 'q10',
    npcId: 'm70_npc_8_658',
    title: 'Guerra en Kanos Illium',
    zone: 'Kanos Illium (Mapa 70)',
    giver: 'Comandante Nubión',
    description: 'Elimina a 5 enemigos en la zona de guerra de Kanos Illium.',
    progress: 0,
    goal: 5,
    targetKeywords: ['soldado', 'guardia', 'caballero', 'luchador'],
    rewardExp: 100000,
    rewardGold: 40000,
    rewardText: '100,000 EXP · 40,000 Oro',
    status: 'available',
    completed: false,
  },
];

export const SHOP_CATALOG: ShopCatalogItem[] = [
  {
    id: 'shop_hp_pot',
    name: 'Poción de Salud Superior (x10)',
    price: 1200,
    kind: 'potion_hp',
    category: 'potions',
    itemType: 25,
    itemTypeId: 3,
    effect: 1,
    npcSlot: 0,
    qty: 10,
    spriteSheet: 'icon_somo',
    spriteCell: 29,
    description: 'Recupera +320 HP al instante (Acceso rápido Z).',
    accent: '#e04848',
  },
  {
    id: 'shop_mp_pot',
    name: 'Poción de Maná Arcano (x10)',
    price: 1200,
    kind: 'potion_mp',
    category: 'potions',
    itemType: 25,
    itemTypeId: 6,
    effect: 2,
    npcSlot: 1,
    qty: 10,
    spriteSheet: 'icon_somo',
    spriteCell: 35,
    description: 'Recupera +300 MP y +60 SP al instante (Acceso rápido X).',
    accent: '#3b82f6',
  },
  {
    id: 'shop_sp_pot',
    name: 'Poción de Resistencia SP (x10)',
    price: 1200,
    kind: 'potion_sp',
    category: 'potions',
    itemType: 25,
    itemTypeId: 7,
    effect: 3,
    npcSlot: 2,
    qty: 10,
    spriteSheet: 'icon_somo',
    spriteCell: 38,
    description: 'Recupera +220 SP de combate al instante (Acceso rápido C).',
    accent: '#facc15',
  },
  {
    id: 'shop_etain_pot',
    name: 'Pócima Etain (x5)',
    price: 3500,
    kind: 'consumable',
    category: 'potions',
    itemType: 100,
    itemTypeId: 1,
    effect: 17,
    qty: 5,
    spriteSheet: 'icon_somo2',
    spriteCell: 22,
    description: 'Restaura 100% HP, MP y SP al instante.',
    accent: '#f43f5e',
  },
  {
    id: 'shop_breb_atk',
    name: 'Brebaje Golpe Limpio XT (x5)',
    price: 4200,
    kind: 'consumable',
    category: 'brebajes',
    itemType: 100,
    itemTypeId: 61,
    qty: 5,
    spriteSheet: 'icon_somo2',
    spriteCell: 24,
    description: 'Elixir 10m: +68 ATK Física y +15 STR en combate/PvP.',
    accent: '#ef4444',
  },
  {
    id: 'shop_breb_def',
    name: 'Brebaje de Defensa XT (x5)',
    price: 4200,
    kind: 'consumable',
    category: 'brebajes',
    itemType: 100,
    itemTypeId: 62,
    qty: 5,
    spriteSheet: 'icon_somo2',
    spriteCell: 25,
    description: 'Elixir 10m: +63 DEF, +18 REC y +240 HP máxima.',
    accent: '#38bdf8',
  },
  {
    id: 'shop_breb_mag',
    name: 'Brebaje de Hechicero XT (x5)',
    price: 4200,
    kind: 'consumable',
    category: 'brebajes',
    itemType: 100,
    itemTypeId: 63,
    qty: 5,
    spriteSheet: 'icon_somo2',
    spriteCell: 26,
    description: 'Elixir 10m: +78 Ataque Mágico y +24 INT.',
    accent: '#a855f7',
  },
  {
    id: 'shop_breb_spd',
    name: 'Brebaje Veloz (x5)',
    price: 3800,
    kind: 'consumable',
    category: 'brebajes',
    itemType: 100,
    itemTypeId: 8,
    qty: 5,
    spriteSheet: 'icon_somo2',
    spriteCell: 27,
    description: 'Elixir 10m: +24 DEX, +20 LUC y +15% velocidad de movimiento.',
    accent: '#4ade80',
  },
  {
    id: 'shop_breb_wis',
    name: 'Brebaje de Concentración (x5)',
    price: 3800,
    kind: 'consumable',
    category: 'brebajes',
    itemType: 100,
    itemTypeId: 13,
    qty: 5,
    spriteSheet: 'icon_somo2',
    spriteCell: 28,
    description: 'Elixir 10m: +40 Resistencia Mágica, +24 WIS y +260 MP máx.',
    accent: '#60a5fa',
  },
  {
    id: 'shop_res_rune',
    name: 'Runa de Resurrección (x3)',
    price: 4500,
    kind: 'rune',
    category: 'potions',
    itemType: 100,
    itemTypeId: 44,
    effect: 37,
    qty: 3,
    spriteSheet: 'icon_somo2',
    spriteCell: 6,
    description: 'Revive inmediatamente en el lugar tras morir en PvP o mazmorra.',
    accent: '#fde047',
  },
  {
    id: 'shop_reset_stat',
    name: 'Piedra Renueva Stats',
    price: 6000,
    kind: 'rune',
    category: 'potions',
    itemType: 100,
    itemTypeId: 48,
    effect: 34,
    qty: 1,
    spriteSheet: 'icon_somo2',
    spriteCell: 10,
    description: 'Reinicia tus puntos STR/REC/INT/WIS/DEX/LUC para redistribuir.',
    accent: '#fb923c',
  },
  {
    id: 'shop_reset_skill',
    name: 'Piedra Reanudadora de Skill',
    price: 6000,
    kind: 'rune',
    category: 'potions',
    itemType: 100,
    itemTypeId: 47,
    effect: 33,
    qty: 1,
    spriteSheet: 'icon_somo2',
    spriteCell: 9,
    description: 'Reinicia tus niveles de habilidades y devuelve los puntos de skill.',
    accent: '#c084fc',
  },
  {
    id: 'shop_wh_rune',
    name: 'Runa de Acceso - Bodega (x3)',
    price: 2500,
    kind: 'rune',
    category: 'potions',
    itemType: 100,
    itemTypeId: 54,
    effect: 35,
    qty: 3,
    spriteSheet: 'icon_somo2',
    spriteCell: 14,
    description: 'Abre el Almacén de 120 ranuras desde cualquier mapa.',
    accent: '#86efac',
  },
  {
    id: 'shop_lapis_str5',
    name: 'Lapis Artesanal Nv.5 (STR +25)',
    price: 5500,
    kind: 'lapis',
    category: 'blacksmith',
    itemType: 30,
    itemTypeId: 5,
    qty: 1,
    spriteSheet: 'icon_rapis',
    spriteCell: 4,
    description: 'Enlaza en Herrero (+25 STR).',
    accent: '#ef4444',
  },
  {
    id: 'shop_lapis_rec5',
    name: 'Lapis Seguro Nv.5 (REC +25)',
    price: 5500,
    kind: 'lapis',
    category: 'blacksmith',
    itemType: 30,
    itemTypeId: 12,
    qty: 1,
    spriteSheet: 'icon_rapis',
    spriteCell: 11,
    description: 'Enlaza en Herrero (+25 REC).',
    accent: '#38bdf8',
  },
  {
    id: 'shop_lapis_int5',
    name: 'Lapis Místico Nv.5 (INT +25)',
    price: 5500,
    kind: 'lapis',
    category: 'blacksmith',
    itemType: 30,
    itemTypeId: 19,
    qty: 1,
    spriteSheet: 'icon_rapis',
    spriteCell: 18,
    description: 'Enlaza en Herrero (+25 INT).',
    accent: '#a855f7',
  },
  {
    id: 'shop_lapis_dex5',
    name: 'Lapis Astucia Nv.5 (DEX +25)',
    price: 5500,
    kind: 'lapis',
    category: 'blacksmith',
    itemType: 30,
    itemTypeId: 33,
    qty: 1,
    spriteSheet: 'icon_rapis',
    spriteCell: 32,
    description: 'Enlaza en Herrero (+25 DEX).',
    accent: '#4ade80',
  },
  {
    id: 'shop_lapisia_wpn',
    name: 'Lapisia Poderosa - Armas (x3)',
    price: 6800,
    kind: 'lapisia',
    category: 'blacksmith',
    itemType: 95,
    itemTypeId: 1,
    qty: 3,
    spriteSheet: 'icon_rapis',
    spriteCell: 42,
    description: 'Encanta armas hasta +20 en Herrero con aura luminosa.',
    accent: '#f59e0b',
  },
  {
    id: 'shop_lapisia_arm',
    name: 'Lapisia de Defensa - Armaduras (x3)',
    price: 6800,
    kind: 'lapisia',
    category: 'blacksmith',
    itemType: 95,
    itemTypeId: 2,
    qty: 3,
    spriteSheet: 'icon_rapis',
    spriteCell: 43,
    description: 'Encanta armaduras y escudos hasta +20 en Herrero.',
    accent: '#60a5fa',
  },
  {
    id: 'shop_link_hammer',
    name: 'Martillo Enlazador (x3)',
    price: 3600,
    kind: 'hammer',
    category: 'blacksmith',
    itemType: 100,
    itemTypeId: 234,
    effect: 36,
    qty: 3,
    spriteSheet: 'icon_somo2',
    spriteCell: 18,
    description: 'Aumenta al máximo la tasa de éxito al enlazar Lapis.',
    accent: '#facc15',
  },
  {
    id: 'shop_extract_hammer',
    name: 'Martillo Extracción (x3)',
    price: 3600,
    kind: 'hammer',
    category: 'blacksmith',
    itemType: 44,
    itemTypeId: 140,
    effect: 58,
    qty: 3,
    spriteSheet: 'icon_somo',
    spriteCell: 47,
    description: 'Extrae Lapis de un equipo conservando la gema intacta.',
    accent: '#c084fc',
  },
  {
    id: 'shop_recreate_rune',
    name: 'Runa de Recreación (x3)',
    price: 4800,
    kind: 'rune',
    category: 'blacksmith',
    itemType: 100,
    itemTypeId: 171,
    effect: 62,
    qty: 3,
    spriteSheet: 'icon_somo2',
    spriteCell: 36,
    description: 'Recrea bonos naranjas aleatorios en armas y armaduras.',
    accent: '#fb923c',
  },
  {
    id: 'shop_wpn_01',
    name: 'Espada Bastión (1M)',
    price: 4500,
    kind: 'weapon',
    category: 'gear',
    weaponUrl: '/shaiya/item_01_01111_01111.bin',
    weaponClass: '01',
    spriteSheet: '01',
    spriteCell: 1,
    atkBonus: 22,
    description: 'Espada de una mano (Clase 01). Ideal junto con escudo.',
    accent: '#f59e0b',
  },
  {
    id: 'shop_shd_19',
    name: 'Escudo Real de Apulune',
    price: 4200,
    kind: 'shield',
    category: 'gear',
    shieldUrl: '/shaiya/item_19_19001_19001.bin',
    spriteSheet: '19',
    spriteCell: 0,
    defBonus: 16,
    description: 'Escudo de mano izquierda (Clase 19).',
    accent: '#38bdf8',
  },
  {
    id: 'shop_wpn_02',
    name: 'Mandoble de Luz (2M)',
    price: 5800,
    kind: 'weapon',
    category: 'gear',
    weaponUrl: '/shaiya/item_02_02001_02001.bin',
    weaponClass: '02',
    spriteSheet: '02',
    spriteCell: 0,
    atkBonus: 34,
    description: 'Espada pesada a dos manos (Clase 02).',
    accent: '#ef4444',
  },
  {
    id: 'shop_wpn_05',
    name: 'Hachas / Filo Ligero (05)',
    price: 5200,
    kind: 'weapon',
    category: 'gear',
    weaponUrl: '/shaiya/item_05_01101_01101.bin',
    weaponClass: '05',
    spriteSheet: '05',
    spriteCell: 0,
    atkBonus: 26,
    description: 'Arma ágil de combate cercano (Clase 05).',
    accent: '#fb923c',
  },
  {
    id: 'shop_wpn_06',
    name: 'Lanza de Guerra (06)',
    price: 5400,
    kind: 'weapon',
    category: 'gear',
    weaponUrl: '/shaiya/item_06_06001_06001.bin',
    weaponClass: '06',
    spriteSheet: '06',
    spriteCell: 0,
    atkBonus: 30,
    description: 'Lanza larga de gran alcance (Clase 06).',
    accent: '#facc15',
  },
  {
    id: 'shop_wpn_07',
    name: 'Mazo Sagrado (07)',
    price: 4800,
    kind: 'weapon',
    category: 'gear',
    weaponUrl: '/shaiya/item_07_07001_07001.bin',
    weaponClass: '07',
    spriteSheet: '07',
    spriteCell: 0,
    atkBonus: 24,
    description: 'Martillo de guerra (Clase 07).',
    accent: '#a78bfa',
  },
  {
    id: 'shop_wpn_09',
    name: 'Daga Sombra (09)',
    price: 4600,
    kind: 'weapon',
    category: 'gear',
    weaponUrl: '/shaiya/item_09_09001_09001.bin',
    weaponClass: '09',
    spriteSheet: '09',
    spriteCell: 0,
    atkBonus: 25,
    description: 'Daga rápida de cazador/asesino (Clase 09).',
    accent: '#34d399',
  },
  {
    id: 'shop_wpn_12a',
    name: 'Báculo de Etain (12)',
    price: 5200,
    kind: 'weapon',
    category: 'gear',
    weaponUrl: '/shaiya/item_12_12001_12001.bin',
    weaponClass: '12',
    spriteSheet: '12',
    spriteCell: 0,
    atkBonus: 30,
    description: 'Báculo arcano de mago y oráculo (Clase 12).',
    accent: '#c084fc',
  },
  {
    id: 'shop_wpn_12b',
    name: 'Báculo Sagrado H003 (12)',
    price: 6200,
    kind: 'weapon',
    category: 'gear',
    weaponUrl: '/shaiya/item_12_st_h003_st_h003.bin',
    weaponClass: '12',
    spriteSheet: '12',
    spriteCell: 7,
    atkBonus: 36,
    description: 'Báculo ceremonial dorado de sacerdote y pagano (Clase 12).',
    accent: '#fde047',
  },
  {
    id: 'shop_wpn_13',
    name: 'Arco Compuesto (13)',
    price: 5500,
    kind: 'weapon',
    category: 'gear',
    weaponUrl: '/shaiya/item_13_13001_13001.bin',
    weaponClass: '13',
    spriteSheet: '13',
    spriteCell: 0,
    atkBonus: 31,
    description: 'Arco largo de cazador (Clase 13).',
    accent: '#4ade80',
  },
  {
    id: 'shop_arm_20',
    name: 'Armadura de Élite Nv.20',
    price: 6500,
    kind: 'armor',
    category: 'gear',
    armorTier: '20',
    spriteSheet: '17',
    spriteCell: 3,
    defBonus: 18,
    description: 'Conjunto completo Nv.20 adaptado automáticamente a tu clase.',
    accent: '#cbd5e1',
  },
  {
    id: 'shop_arm_10',
    name: 'Armadura Veterana Nv.10',
    price: 3000,
    kind: 'armor',
    category: 'gear',
    armorTier: '10',
    spriteSheet: '17',
    spriteCell: 1,
    defBonus: 10,
    description: 'Conjunto intermedio Nv.10 adaptado a tu clase.',
    accent: '#94a3b8',
  },
  {
    id: 'shop_helm_20',
    name: 'Casco / Corona Nv.20',
    price: 2800,
    kind: 'helmet',
    category: 'gear',
    helmetEnabled: true,
    spriteSheet: '16',
    spriteCell: 6,
    defBonus: 8,
    description: 'Casco o corona de nivel 20 para tu raza y clase.',
    accent: '#fbbf24',
  },
];

export const WORLD_PORTALS: PortalDef[] = [];

export const SHAIYA_MAPS: ShaiyaMapConfig[] = (() => {
  const byId = new Map<number, ShaiyaMapConfig>();
  for (const m of BASE_SHAIYA_MAPS) {
    byId.set(m.id, m);
  }
  for (const m of EXTRA_SHAIYA_MAPS) {
    if (!byId.has(m.id)) {
      byId.set(m.id, m);
    }
  }
  return Array.from(byId.values()).sort((a, b) => a.id - b.id);
})();

export const SHAIYA_MAPS_BY_ID: Record<number, ShaiyaMapConfig> = Object.fromEntries(
  SHAIYA_MAPS.map((m) => [m.id, m])
);

export type { ShaiyaMapConfig };

const BLACKSMITH_ID_SET = new Set<number>(BLACKSMITH_TYPE_IDS);
const WAREHOUSE_ID_SET = new Set<number>(WAREHOUSE_TYPE_IDS);

function enrichNpc(n: NpcDef): NpcDef {
  if (/vormica ern|formica ern/i.test(n.name)) {
    return {
      ...n,
      name: 'Formica Ern',
      role: 'guide',
      title: '[GateKeeper · Salón de Bodas]',
      npcType: 2,
      npcTypeId: 13,
      modelUrl: '/shaiya/npc_MPC_hu_old1.bin',
      greeting: '¿Quieres viajar al Salón de Bodas (Mapa 61) o a Gliter? Puedo enviarte ahora.',
    };
  }
  if (/yoanna house|yoanna hosen/i.test(n.name)) {
    return {
      ...n,
      name: 'Yoanna House',
      role: 'guide',
      title: '[GateKeeper · Salón de Bodas]',
      npcType: 2,
      npcTypeId: 17,
      modelUrl: '/shaiya/npc_NPC_Ashilry_001.bin',
      greeting: '¿Quieres viajar al Salón de Bodas (Mapa 59) o a Keolloseu? Puedo enviarte ahora.',
    };
  }

  // Prefer authoritative NpcQuest.SData catalog match by (npcType, npcTypeId), then by name
  const byType =
    n.npcType !== undefined && n.npcTypeId !== undefined && n.npcType > 0 && n.npcTypeId > 0
      ? lookupNpcByType(n.npcType, n.npcTypeId)
      : undefined;
  const cat = byType ?? lookupNpcByName(n.name);
  if (cat) {
    return {
      ...n,
      role: cat.role,
      title: cat.title,
      modelUrl: cat.modelUrl,
      npcType: cat.npcType,
      npcTypeId: cat.npcTypeId,
      faction: cat.faction,
      merchantType: cat.merchantType ?? n.merchantType,
      greeting: n.greeting && n.greeting.length > 0 && !/suministros, armas y armaduras listas para las batallas/i.test(n.greeting)
        ? n.greeting
        : cat.greeting || n.greeting,
    };
  }

  const fullText = (n.name + ' ' + n.title).toLowerCase();
  if (/banquero|banker|almac[eé]n|bodeg|ware|b[oó]veda|vault|keeper/i.test(fullText) || n.npcType === 6 || (n.npcTypeId !== undefined && WAREHOUSE_ID_SET.has(n.npcTypeId))) {
    return { ...n, role: 'warehouse', npcType: 6 };
  }
  if (/herrero|smith|forge|forja/i.test(fullText) || n.npcType === 3 || (n.npcTypeId !== undefined && BLACKSMITH_ID_SET.has(n.npcTypeId))) {
    return { ...n, role: 'blacksmith', npcType: 3 };
  }
  if (/guía|gatekeeper|portal|guia/i.test(fullText) || n.npcType === 2 || (n.npcTypeId !== undefined && Boolean(GATEKEEPERS_BY_ID[n.npcTypeId]))) {
    return { ...n, role: 'guide', npcType: 2 };
  }
  if (/misión|quest|comandante|capitán|sabio|bardo|arqueólogo|guardia|rey|mago|geólogo|instructor/i.test(fullText) || n.npcType === 7 || n.role === 'quest') {
    return { ...n, role: 'quest', npcType: 7 };
  }
  return n;
}

export function getMapConfig(mapId: number): ShaiyaMapConfig {
  return SHAIYA_MAPS_BY_ID[mapId] ?? SHAIYA_MAPS_BY_ID[1];
}

export const FREE_PVP_ARENA_MAPS = new Set<number>([25, 39, 40, 50, 60]);

export function isFreePvpArenaMap(mapId: number): boolean {
  return FREE_PVP_ARENA_MAPS.has(mapId);
}

// Packed DUN1 dungeons whose server coordinates are in [0..2*hHalf] (or custom .dg bbox center)
const DUNGEON_CUSTOM_CENTER: Record<number, { cx: number; cz: number }> = {
  59: { cx: 26.68132, cz: 35.071976 },
  61: { cx: 26.68132, cz: 35.071976 },
};

const DUNGEON_CENTERED_IDS = new Set<number>([
  4, 39, 40, 41, 42, 54, 58, 59, 60, 61, 73, 83, 85, 90,
]);

export function serverCoordsToCentered(
  mapId: number,
  rawX: number,
  rawZ: number
): { x: number; z: number } {
  const cfg = getMapConfig(mapId);
  if (cfg.kind !== 'field') {
    if (!DUNGEON_CENTERED_IDS.has(mapId)) {
      return { x: rawX, z: rawZ };
    }
    const custom = DUNGEON_CUSTOM_CENTER[mapId];
    const cx = custom ? custom.cx : cfg.hHalf;
    const cz = custom ? custom.cz : cfg.hHalf;
    return {
      x: Math.max(-cx + 1.2, Math.min(cx - 1.2, rawX - cx)),
      z: Math.max(-cz + 1.2, Math.min(cz - 1.2, rawZ - cz)),
    };
  }
  const h = cfg.hHalf || 1024;
  return {
    x: Math.max(-h + 8, Math.min(h - 8, rawX - h)),
    z: Math.max(-h + 8, Math.min(h - 8, rawZ - h)),
  };
}

export function centeredCoordsToServer(
  mapId: number,
  centeredX: number,
  centeredZ: number
): { x: number; z: number } {
  const cfg = getMapConfig(mapId);
  if (cfg.kind !== 'field') {
    if (!DUNGEON_CENTERED_IDS.has(mapId)) {
      return { x: centeredX, z: centeredZ };
    }
    const custom = DUNGEON_CUSTOM_CENTER[mapId];
    const cx = custom ? custom.cx : cfg.hHalf;
    const cz = custom ? custom.cz : cfg.hHalf;
    return {
      x: centeredX + cx,
      z: centeredZ + cz,
    };
  }
  const h = cfg.hHalf || 1024;
  return {
    x: centeredX + h,
    z: centeredZ + h,
  };
}

export function gatekeeperDestToCentered(
  mapId: number,
  rawX: number,
  rawZ: number
): { x: number; z: number } {
  const cfg = getMapConfig(mapId);
  if (rawX === 0 && rawZ === 0) {
    return { x: cfg.spawnX, z: cfg.spawnZ };
  }
  const custom = DUNGEON_CUSTOM_CENTER[mapId];
  const cx = custom ? custom.cx : cfg.hHalf;
  const cz = custom ? custom.cz : cfg.hHalf;
  return {
    x: rawX - cx,
    z: rawZ - cz,
  };
}

export function getNpcsForMap(mapId: number): NpcDef[] {
  const cfg = SHAIYA_MAPS_BY_ID[mapId];
  const out: NpcDef[] = [];
  const cx = cfg?.spawnX ?? 0;
  const cz = cfg?.spawnZ ?? 0;
  const h = cfg?.hHalf ?? 1024;

  // Keep curated quest NPCs on Map 1 (referenced by INITIAL_QUESTS q1..q5)
  const baseRaw = (mapId === 1 ? WORLD_NPCS : cfg?.npcs ?? []).map(enrichNpc);
  const svmapList = SVMAP_NPCS_BY_MAP[mapId];

  if (svmapList && svmapList.length > 0) {
    // On Map 1 preserve named quest givers first so INITIAL_QUESTS remain valid
    if (mapId === 1) {
      for (const n of baseRaw) {
        out.push({ ...n });
      }
    }
    for (let i = 0; i < svmapList.length; i++) {
      const [npcType, npcTypeId, x, y, z, facing] = svmapList[i];
      const cat = lookupNpcByType(npcType, npcTypeId);
      if (!cat) continue;
      // Avoid duplicating curated Map 1 NPCs placed at the exact same spot
      if (
        mapId === 1 &&
        out.some(
          (existing) =>
            existing.npcType === npcType &&
            existing.npcTypeId === npcTypeId &&
            Math.hypot(existing.x - x, existing.z - z) < 16
        )
      ) {
        continue;
      }
      out.push({
        id: `sv_${mapId}_${npcType}_${npcTypeId}_${i}`,
        name: cat.name,
        title: cat.title,
        modelUrl: cat.modelUrl,
        x,
        y,
        z,
        facing,
        scale: 1.0,
        role: cat.role,
        npcType,
        npcTypeId,
        merchantType: cat.merchantType,
        faction: cat.faction,
        greeting: cat.greeting || `${cat.name} te saluda.`,
      });
    }
  } else {
    for (const n of baseRaw) {
      let nx = n.x;
      let nz = n.z;
      // Only convert from server space [0..2h] when coordinates are strictly outside centered [-h..+h]
      if (cfg?.kind === 'field' && (Math.abs(nx) > h || Math.abs(nz) > h)) {
        const c = serverCoordsToCentered(mapId, n.x, n.z);
        nx = c.x;
        nz = c.z;
      }
      out.push({ ...n, x: nx, z: nz });
    }
  }

  if (!cfg) return out;

  const hasRole = (r: NpcDef['role']) => out.some((n) => n.role === r);
  const hasGk = out.some(
    (n) =>
      n.role === 'guide' &&
      ((n.npcTypeId !== undefined && Boolean(GATEKEEPERS_BY_ID[n.npcTypeId])) ||
        Boolean(GATEKEEPERS_BY_NAME[n.name.trim().toLowerCase()]))
  );

  if (mapId === 35 && !out.some((n) => n.npcTypeId === 17)) {
    out.push({
      id: 'm35_yoanna_gk',
      name: 'Yoanna House',
      title: '[GateKeeper · Salón de Bodas]',
      modelUrl: '/shaiya/npc_NPC_Ashilry_001.bin',
      x: cx + 10,
      z: cz - 4,
      facing: 2.3,
      scale: 1.0,
      role: 'guide',
      npcType: 2,
      npcTypeId: 17,
      greeting: 'Puedo enviarte al Salón de Bodas (Mapa 59) cuando lo desees.',
    });
  }
  if (mapId === 2 && !out.some((n) => n.npcTypeId === 13)) {
    out.push({
      id: 'm2_formica_gk',
      name: 'Formica Ern',
      title: '[GateKeeper · Salón de Bodas]',
      modelUrl: '/shaiya/npc_MPC_hu_old1.bin',
      x: cx + 9,
      z: cz - 5,
      facing: 2.6,
      scale: 1.0,
      role: 'guide',
      npcType: 2,
      npcTypeId: 13,
      greeting: 'Puedo enviarte al Salón de Bodas (Mapa 61) cuando lo desees.',
    });
  }

  if (!hasRole('blacksmith')) {
    out.push({
      id: `m${mapId}_smith`,
      name: 'Herrero de Ciudadela',
      title: '[Herrero · Lapis & Encantamiento]',
      modelUrl: '/shaiya/npc_NPC_Armsm_002.bin',
      x: cx - 6,
      z: cz - 4,
      facing: 0.7,
      scale: 1.0,
      role: 'blacksmith',
      npcType: 3,
      npcTypeId: 2,
      greeting: 'Trae tu equipo, Lapis y Lapisia para reparar, enlazar o encantar.',
    });
  }
  if (!hasRole('warehouse')) {
    out.push({
      id: `m${mapId}_warehouse`,
      name: 'Bodeguero / Banquero',
      title: '[Almacén · Bóveda]',
      modelUrl: '/shaiya/npc_MPC_hu_old1.bin',
      x: cx + 6,
      z: cz - 4,
      facing: 5.5,
      scale: 1.0,
      role: 'warehouse',
      npcType: 6,
      npcTypeId: 1,
      greeting: 'Guarda y retira objetos de tu almacén y banco personal.',
    });
  }
  if (!hasGk) {
    const isFury = cfg.faction === 'fury';
    const gkId = mapId === 36 || isFury ? (mapId === 36 ? 22 : 42) : 21;
    const gkName = gkId === 22 ? 'Apis Desitil' : gkId === 42 ? 'Lence merdoc' : 'Tellonia Druimos';
    out.push({
      id: `m${mapId}_gk`,
      name: gkName,
      title: '[GateKeeper · Viajes y Mercado Negro]',
      modelUrl: '/shaiya/npc_NPC_Ashilry_001.bin',
      x: cx + 4,
      z: cz + 5,
      facing: 3.1,
      scale: 1.0,
      role: 'guide',
      npcType: 2,
      npcTypeId: gkId,
      greeting: '¿Deseas viajar al Mercado Negro (Mapa 42) o regresar a la capital?',
    });
  }
  if (!hasRole('merchant')) {
    out.push({
      id: `m${mapId}_mer`,
      name: 'Mercader Errante',
      title: '[Armas y Pociones]',
      modelUrl: '/shaiya/npc_NPC_Armsm_007.bin',
      x: cx - 5,
      z: cz + 5,
      facing: 1.2,
      scale: 1.0,
      role: 'merchant',
      npcType: 1,
      npcTypeId: 7,
      greeting: 'Tengo pociones, armas y suministros para tu aventura.',
    });
  }

  return out;
}

export function getPortalsForMap(mapId: number): PortalDef[] {
  return [...(SHAIYA_MAPS_BY_ID[mapId]?.portals ?? [])];
}
