import type {
  ExtraCostumeId,
  ExtraMountId,
  ExtraPetId,
  ExtraWingsId,
} from '../shaiya/cosmeticsCatalog';
import { EXTRA_COSMETIC_MALL_ITEMS } from '../shaiya/cosmeticsCatalog';
import {
  SERVER_PRODUCT_LIST,
  type ProductBundleItem,
} from '../shaiya/productListCatalog';

export type WindowId =
  | 'mall'
  | 'status'
  | 'inventory'
  | 'skill'
  | 'quest'
  | 'guild'
  | 'blacksmith'
  | 'warehouse'
  | 'itemmail'
  | 'options';

export type ResolutionPreset = 'baja' | 'media' | 'alta' | 'ultra';

export interface GuildMember {
  name: string;
  className: string;
  level: number;
  role: string;
  online: boolean;
}

export interface GuildState {
  created: boolean;
  name: string;
  rank: string;
  notice: string;
  members: GuildMember[];
}

export type FactionId = 'luz' | 'furia';
export type StartupStage = 'login' | 'faction' | 'character' | 'world';
export type CharacterPrefix =
  | 'humf'
  | 'humm'
  | 'huwf'
  | 'huwm'
  | 'elmr'
  | 'elmm'
  | 'elwr'
  | 'elwm'
  | 'demf'
  | 'demr'
  | 'dewf'
  | 'dewr'
  | 'vimr'
  | 'vimm'
  | 'viwr'
  | 'viwm';

export function resolveCharacterPrefix(
  family: number,
  job: number,
  sex: number
): CharacterPrefix {
  const sexChar = sex === 1 ? 'w' : 'm';
  const arch =
    job === 0 || job === 1
      ? 'f'
      : job === 2 || job === 3
        ? 'r'
        : 'm';
  const race =
    family === 0
      ? 'hu'
      : family === 1
        ? 'el'
        : family === 2
          ? 'vi'
          : 'de';
  if (race === 'vi' && arch === 'f') {
    return `de${sexChar}f` as CharacterPrefix;
  }
  if (race === 'de' && arch === 'm') {
    return `vi${sexChar}m` as CharacterPrefix;
  }
  if (race === 'hu' && arch === 'r') {
    return `el${sexChar}r` as CharacterPrefix;
  }
  if (race === 'el' && arch === 'f') {
    return `hu${sexChar}f` as CharacterPrefix;
  }
  return `${race}${sexChar}${arch}` as CharacterPrefix;
}

export function resolvePrefixForOption(
  option: Pick<RaceClassOption, 'family' | 'job' | 'nativeSex'>,
  sex?: number
): CharacterPrefix {
  const resolvedSex = sex === 0 || sex === 1 ? sex : option.nativeSex;
  return resolveCharacterPrefix(option.family, option.job, resolvedSex);
}

export function resolveRaceLabelForSex(
  familyOrRace: number | string,
  sex?: number
): string {
  const isFemale = sex === 1;
  if (typeof familyOrRace === 'number') {
    if (familyOrRace === 0) return isFemale ? 'Humana' : 'Humano';
    if (familyOrRace === 1) return isFemale ? 'Elfa' : 'Elfo';
    if (familyOrRace === 2) return 'Vail';
    return 'Deatheater';
  }
  const lower = familyOrRace.trim().toLowerCase();
  if (lower.startsWith('hum')) return isFemale ? 'Humana' : 'Humano';
  if (lower.startsWith('elf')) return isFemale ? 'Elfa' : 'Elfo';
  if (lower.startsWith('vi') || lower.includes('vail')) return 'Vail';
  if (lower.startsWith('de')) return 'Deatheater';
  return familyOrRace;
}

export function resolveCosmeticFallbackPrefix(prefix: string): CharacterPrefix {
  switch (prefix.toLowerCase()) {
    case 'huwf':
      return 'humf';
    case 'huwm':
      return 'humm';
    case 'elmr':
      return 'elwr';
    case 'elwm':
      return 'elmm';
    case 'dewf':
      return 'demf';
    case 'dewr':
      return 'demr';
    case 'vimr':
      return 'viwr';
    case 'viwm':
      return 'vimm';
    case 'humf':
    case 'humm':
    case 'elwr':
    case 'elmm':
    case 'demf':
    case 'demr':
    case 'viwr':
    case 'vimm':
      return prefix.toLowerCase() as CharacterPrefix;
    default:
      return 'humf';
  }
}

export type ArmorTier = '1' | '10' | '20';
export type EmoteId =
  | 'sentar'
  | 'saludo'
  | 'suplicar'
  | 'triunfo'
  | 'provocar'
  | 'amor'
  | 'reir'
  | 'aplaudir'
  | 'vamos'
  | 'derrota'
  | 'insultar';

export type BasicActionId =
  | 'sit'
  | 'walk'
  | 'autorun'
  | 'pickup'
  | 'attack'
  | 'victory'
  | 'beg'
  | 'love'
  | 'laugh'
  | 'clap'
  | 'greet'
  | 'start'
  | 'defeat'
  | 'provoke'
  | 'insult'
  | 'market';

export interface RaceClassOption {
  id: string;
  faction: FactionId;
  family: 0 | 1 | 2 | 3;
  job: 0 | 1 | 2 | 3 | 4 | 5;
  nativeSex: 0 | 1;
  raceLabel: string;
  className: string;
  prefix: CharacterPrefix;
  weaponUrl: string;
  weaponClass: string;
  weaponName: string;
  shieldUrl?: string;
  shieldName?: string;
  armorTier: ArmorTier;
  armorName: string;
  helmetUrl?: string;
  description: string;
  baseStats: {
    str: number;
    rec: number;
    int: number;
    wis: number;
    dex: number;
    luc: number;
    hp: number;
    mp: number;
    sp: number;
    atkMin: number;
    atkMax: number;
    magicMin: number;
    magicMax: number;
  };
}

export interface SavedCharacter {
  id: string;
  slot?: number;
  serverCharId?: number;
  name: string;
  faction: FactionId;
  raceLabel: string;
  className: string;
  mode: string;
  level: number;
  sex?: 0 | 1;
  prefix: CharacterPrefix;
  weaponUrl: string;
  weaponClass: string;
  shieldUrl?: string;
  armorTier?: ArmorTier;
  helmetEnabled?: boolean;
  mapId?: number;
  optionId: string;
}

export type ChatChannel = 'todo' | 'normal' | 'zona' | 'intercambio' | 'grupo' | 'gremio' | 'susurro';
export type ChatMessageChannel = Exclude<ChatChannel, 'todo'> | 'sistema';

export interface ChatMessage {
  id: string;
  channel: ChatMessageChannel;
  sender?: string;
  text: string;
  color: string;
  timestamp: string;
}

export interface PlayerStats {
  name: string;
  level: number;
  className: string;
  mode: string;
  server: string;
  title: string;
  exp: number;
  maxExp: number;
  str: number;
  rec: number;
  int: number;
  wis: number;
  dex: number;
  luc: number;
  usableStatPoints: number;
  usableSkillPoints: number;
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  sp: number;
  maxSp: number;
  element: string;
  atkMin: number;
  atkMax: number;
  magicMin: number;
  magicMax: number;
  def: number;
  resist: number;
  atkSpeedLabel: string;
  movSpeedLabel: string;
  kill: number;
  death: number;
  victory: number;
  defeat: number;
  apPoints: number;
  gold: number;
}

export type SkillCategory = 'Passive' | 'Basic' | 'Combat' | 'Special';

export type SkillCombatMode = 'melee' | 'arrow' | 'magic' | 'heal' | 'buff' | 'portal';

export type SkillIconKind =
  | 'arrow'
  | 'pierce_arrow'
  | 'arrow_rain'
  | 'bow'
  | 'sword'
  | 'whirlwind'
  | 'frenzy'
  | 'dagger'
  | 'poison'
  | 'stealth'
  | 'shield'
  | 'shield_bash'
  | 'provoke'
  | 'fire'
  | 'hellfire'
  | 'ice'
  | 'lightning'
  | 'heal'
  | 'miracle'
  | 'meditate'
  | 'portal'
  | 'staff'
  | 'dark_orb';

export interface SkillDef {
  id: string;
  sqlSkillId?: number;
  skillIconId?: number;
  name: string;
  level: number;
  maxLevel?: number;
  reqLevel: number;
  pointCost: number;
  category: SkillCategory;
  combatMode: SkillCombatMode;
  mpCost: number;
  spCost: number;
  cooldownSec: number;
  rangeMeters: number;
  damageBase: number;
  healAmount?: number;
  buffDef?: number;
  buffAtk?: number;
  description: string;
  iconKind: SkillIconKind;
  accent: string;
}

export type MallTab =
  | 'Popular'
  | 'Wings'
  | 'Costumes'
  | 'Pets'
  | 'Mounts'
  | 'Essentials'
  | 'Buffs'
  | 'Packages';

export type PetId = 'pet_fairy' | 'pet_phoenix' | 'pet_wolf' | 'pet_dragon' | 'pet_panda' | ExtraPetId;
export type WingsId = 'wings_angel' | 'wings_demon' | 'wings_fairy' | 'wings_phoenix' | 'wings_white' | ExtraWingsId;
export type CostumeId = 'costume_paladin' | 'costume_shadow' | 'costume_infernal' | 'costume_frost' | ExtraCostumeId;
export type MountId =
  | 'mount_horse'
  | 'mount_wolf'
  | 'mount_unicorn'
  | 'mount_panther'
  | 'mount_dragon'
  | 'mount_dragon_wing'
  | ExtraMountId;

export type CustomGlbRigMode = 'auto' | 'rigid';

export interface CustomGlbCostumeMeta {
  id: string;
  name: string;
  fileName: string;
  sizeBytes: number;
  scale: number;
  offsetY: number;
  rotYDeg: number;
  rigMode: CustomGlbRigMode;
  hideBaseArmor: boolean;
  hideHead: boolean;
  weaponOffsetX?: number;
  weaponOffsetY?: number;
  weaponOffsetZ?: number;
  weaponRotX?: number;
  weaponRotY?: number;
  weaponRotZ?: number;
  weaponScale?: number;
  swapWeaponHand?: boolean;
  shieldOffsetX?: number;
  shieldOffsetY?: number;
  shieldOffsetZ?: number;
  shieldRotX?: number;
  shieldRotY?: number;
  shieldRotZ?: number;
  shieldScale?: number;
  swapShieldHand?: boolean;
  wingsOffsetX?: number;
  wingsOffsetY?: number;
  wingsOffsetZ?: number;
  wingsRotX?: number;
  wingsRotY?: number;
  wingsRotZ?: number;
  wingsScale?: number;
  faceLightIntensity?: number;
  faceLightY?: number;
  faceLightZ?: number;
  glbBrightness?: number;
  glbContrast?: number;
  glbSaturation?: number;
  glbColorHex?: string;
  patchFileName?: string;
  shareKey?: string;
  createdAt: number;
}

export interface CustomGlbCostumeEntry extends CustomGlbCostumeMeta {
  buffer: ArrayBuffer;
}

export interface AutoCombatConfig {
  attackSkillIds: string[];
  healSkillIds: string[];
  buffSkillIds: string[];
  healHpThresholdPct: number;
  useHpPotion: boolean;
  hpPotionThresholdPct: number;
  useMpPotion: boolean;
  mpPotionThresholdPct: number;
  autoBuff: boolean;
  fallbackBasicAttack: boolean;
  autoRetarget: boolean;
  stayNearOrigin: boolean;
  searchRadiusMeters: number;
}

export function buildDefaultAutoCombatConfig(skills: SkillDef[]): AutoCombatConfig {
  const activeSkills = skills.filter((s) => s.category !== 'Passive');
  const attackSkillIds = activeSkills
    .filter(
      (s) =>
        s.combatMode === 'melee' ||
        s.combatMode === 'arrow' ||
        s.combatMode === 'magic'
    )
    .slice(0, 6)
    .map((s) => s.id);
  const healSkillIds = activeSkills
    .filter((s) => s.combatMode === 'heal')
    .slice(0, 4)
    .map((s) => s.id);
  const buffSkillIds = activeSkills
    .filter((s) => s.combatMode === 'buff')
    .slice(0, 4)
    .map((s) => s.id);

  return {
    attackSkillIds,
    healSkillIds,
    buffSkillIds,
    healHpThresholdPct: 68,
    useHpPotion: true,
    hpPotionThresholdPct: 45,
    useMpPotion: true,
    mpPotionThresholdPct: 30,
    autoBuff: buffSkillIds.length > 0,
    fallbackBasicAttack: true,
    autoRetarget: true,
    stayNearOrigin: false,
    searchRadiusMeters: 35,
  };
}

export interface ItemMailEntry {
  slot: number;
  type: number;
  typeId: number;
  itemId: number;
  count: number;
  name: string;
  spriteSheet: string;
  spriteCell: number;
  accent: string;
  productCode?: string;
}

export interface ServerMallProductInfo {
  code: string;
  name: string;
  price: number;
  tab: MallTab;
  reqLevel: number;
  bundleItems: ProductBundleItem[];
}

export interface MallItem {
  id: string;
  productCode?: string;
  itemId?: number;
  name: string;
  price: number;
  tab: MallTab;
  reqNote?: string;
  reqLevel?: number;
  description: string;
  iconKind: 'pill' | 'potion_red' | 'potion_purple' | 'potion_green' | 'coin' | 'hammer' | 'amulet' | 'boots';
  spriteSheet?: string;
  spriteCell?: number;
  accent: string;
  itemKind?: InventoryItem['kind'];
  petId?: PetId;
  wingsId?: WingsId;
  costumeId?: CostumeId;
  mountId?: MountId;
  bundleItems?: ProductBundleItem[];
  serverSynced?: boolean;
}

export interface InventoryItem {
  id: string;
  name: string;
  bag?: number;
  slot?: number;
  bagSlot?: number;
  qty: number;
  itemType?: number;
  itemTypeId?: number;
  quality?: number;
  maxDurability?: number;
  gems?: number[];
  craftName?: string;
  effect?: number;
  reqLevel?: number;
  kind:
    | 'potion_hp'
    | 'potion_mp'
    | 'potion_sp'
    | 'consumable'
    | 'rune'
    | 'weapon'
    | 'shield'
    | 'armor'
    | 'helmet'
    | 'ring'
    | 'necklace'
    | 'bracelet'
    | 'cloak'
    | 'pet'
    | 'wings'
    | 'costume'
    | 'mount'
    | 'lapis'
    | 'lapisia'
    | 'hammer'
    | 'utility';
  description: string;
  accent: string;
  spriteSheet?: string;
  spriteCell?: number;
  equipped?: boolean;
  weaponUrl?: string;
  weaponClass?: string;
  shieldUrl?: string;
  armorTier?: ArmorTier;
  helmetEnabled?: boolean;
  petId?: PetId;
  wingsId?: WingsId;
  costumeId?: CostumeId;
  mountId?: MountId;
  atkBonus?: number;
  defBonus?: number;
  statBonuses?: StatBonusMap;
  enchantLevel?: number;
  recreateBonus?: string;
  sellPrice?: number;
}

export interface StatBonusMap {
  str?: number;
  rec?: number;
  int?: number;
  wis?: number;
  dex?: number;
  luc?: number;
  atk?: number;
  magic?: number;
  def?: number;
  resist?: number;
  maxHp?: number;
  maxMp?: number;
  maxSp?: number;
  speedPct?: number;
  atkSpeedPct?: number;
}

export interface ActiveBuff {
  id: string;
  name: string;
  category: 'brebaje' | 'skill';
  slotGroup: string;
  accent: string;
  iconSheet?: string;
  iconCell?: number;
  expiresAt: number;
  bonuses: StatBonusMap;
}

export interface ConsumableEffectSpec {
  action:
    | 'heal'
    | 'buff'
    | 'revive'
    | 'reset_stats'
    | 'reset_skills'
    | 'open_warehouse'
    | 'open_vendor'
    | 'open_box'
    | 'repair_all'
    | 'change_appearance'
    | 'change_sex'
    | 'rename_char'
    | 'recall_town'
    | 'teleport_capital'
    | 'teleport_market'
    | 'teleport_arena'
    | 'none';
  hpRestore?: number;
  mpRestore?: number;
  spRestore?: number;
  fullRestore?: boolean;
  buff?: {
    slotGroup: string;
    name: string;
    durationSec: number;
    accent: string;
    bonuses: StatBonusMap;
  };
}

export function isEquipmentKind(kind: InventoryItem['kind']): boolean {
  return (
    kind === 'weapon' ||
    kind === 'shield' ||
    kind === 'armor' ||
    kind === 'helmet' ||
    kind === 'ring' ||
    kind === 'necklace' ||
    kind === 'bracelet' ||
    kind === 'cloak'
  );
}

export function isAccessoryKind(kind: InventoryItem['kind']): boolean {
  return kind === 'ring' || kind === 'necklace' || kind === 'bracelet' || kind === 'cloak';
}

export function mapShaiyaItemKind(
  type: number,
  effect = 0,
  slot = 0,
  name = ''
): InventoryItem['kind'] {
  const lower = name.toLowerCase();
  if (type === 30) return 'lapis';
  if (type === 95) return 'lapisia';
  if (type === 42) return 'mount';
  if (type === 120) return 'pet';
  if (type === 121) return 'wings';
  if (type === 150) return 'costume';
  if (type >= 1 && type <= 15) return 'weapon';
  if (type === 19 || type === 34 || type === 69 || type === 75 || type === 84 || type === 90) {
    return 'shield';
  }
  if (type === 16 || type === 31 || type === 46 || type === 67 || type === 73 || type === 82 || type === 88) {
    return 'helmet';
  }
  if (type === 22 || type === 37) return 'ring';
  if (type === 23 || type === 96) return 'necklace';
  if (type === 40 || type === 97) return 'bracelet';
  if (type === 24 || type === 39) return 'cloak';
  if (
    type === 17 ||
    type === 18 ||
    type === 20 ||
    type === 21 ||
    type === 32 ||
    type === 33 ||
    type === 35 ||
    type === 36 ||
    (type >= 47 && type <= 51) ||
    (type >= 68 && type <= 92)
  ) {
    return 'armor';
  }
  if (type === 44 || type === 100) {
    if (effect === 36 || effect === 58 || effect === 69 || lower.includes('martillo') || lower.includes('hammer')) {
      return 'hammer';
    }
    if (
      effect === 31 ||
      effect === 32 ||
      effect === 33 ||
      effect === 34 ||
      effect === 35 ||
      effect === 37 ||
      effect === 39 ||
      effect === 41 ||
      effect === 44 ||
      effect === 45 ||
      effect === 47 ||
      effect === 48 ||
      effect === 49 ||
      effect === 51 ||
      effect === 56 ||
      effect === 62 ||
      lower.includes('runa') ||
      lower.includes('piedra') ||
      lower.includes('pergamino')
    ) {
      return 'rune';
    }
    return 'consumable';
  }
  if (type === 101) {
    if (effect >= 62 && effect <= 68) return 'rune';
    if (lower.includes('recrea') || lower.includes('runa')) return 'rune';
    return 'consumable';
  }
  if (type === 25) {
    if (effect === 26 || lower.includes('cura perfecta') || lower.includes('manzana')) return 'consumable';
    if (effect === 2 || lower.includes('maná') || lower.includes('mana') || lower.includes('éxtasis') || /\bmp\b/.test(lower)) {
      return 'potion_mp';
    }
    if (effect === 3 || lower.includes('vigor') || lower.includes('resistencia sp') || /\bsp\b/.test(lower)) {
      return 'potion_sp';
    }
    if (effect === 1 || lower.includes('vida') || lower.includes('salud') || /\bhp\b/.test(lower)) {
      return 'potion_hp';
    }
    if (slot === 0 && !/cuero|carne|piedra|polvo|cristal|esencia|n[oó]cleo|pedazo|pluma|alma|pa[ñn]o/i.test(lower)) {
      return 'potion_hp';
    }
    return 'utility';
  }
  if (type === 38 || type === 43 || type === 102) return 'consumable';
  return 'utility';
}

export function computeShaiyaBaseItemStats(
  type: number | undefined,
  typeId: number | undefined,
  reqLevel: number | undefined,
  quality: number | undefined,
  name: string,
  kind: InventoryItem['kind']
): { atkBonus?: number; defBonus?: number; statBonuses?: StatBonusMap } {
  const lv = Math.max(1, reqLevel && reqLevel > 0 ? reqLevel : Math.max(1, Math.min(65, (typeId ?? 1) % 65 || 1)));
  const qMult = quality && quality > 0 ? Math.max(0.7, Math.min(1.25, quality / 500)) : 1.0;
  const low = name.toLowerCase();
  const isHero = /diosa|legendari|divin|olimpo|caelum|sagrado|platino|fenix|fénix|dragón|dragon|héroe|heroic/i.test(low);
  const tierMult = (isHero ? 1.35 : 1.0) * qMult;

  if (kind === 'weapon') {
    const isHeavy = type === 2 || type === 4 || type === 6 || type === 8 || type === 10 || type === 12 || type === 13;
    const isMagic = type === 12;
    const atk = Math.max(10, Math.round((14 + lv * (isHeavy ? 4.2 : 3.2)) * tierMult));
    const statBonuses: StatBonusMap = {};
    if (isMagic) {
      statBonuses.magic = Math.round(atk * 0.95);
      if (lv >= 15 || isHero) statBonuses.int = Math.max(2, Math.round(lv * 0.14 * (isHero ? 1.3 : 1)));
    } else if (type === 13) {
      if (lv >= 15 || isHero) statBonuses.dex = Math.max(2, Math.round(lv * 0.14 * (isHero ? 1.3 : 1)));
    } else if (lv >= 15 || isHero) {
      statBonuses.str = Math.max(2, Math.round(lv * 0.14 * (isHero ? 1.3 : 1)));
    }
    if (isHero || lv >= 40) statBonuses.atkSpeedPct = isHeavy ? 3 : 6;
    return { atkBonus: atk, statBonuses: Object.keys(statBonuses).length ? statBonuses : undefined };
  }

  if (kind === 'shield') {
    const def = Math.max(8, Math.round((10 + lv * 1.9) * tierMult));
    const statBonuses: StatBonusMap = {
      resist: Math.max(4, Math.round((4 + lv * 0.7) * tierMult)),
      ...(lv >= 15 || isHero ? { rec: Math.max(2, Math.round(lv * 0.12 * (isHero ? 1.3 : 1))) } : {}),
    };
    return { defBonus: def, statBonuses };
  }

  if (kind === 'helmet') {
    const def = Math.max(6, Math.round((8 + lv * 1.45) * tierMult));
    const statBonuses: StatBonusMap = {
      resist: Math.max(4, Math.round((5 + lv * 0.65) * tierMult)),
      ...(lv >= 12 || isHero ? { maxHp: Math.round((40 + lv * 5) * tierMult) } : {}),
    };
    return { defBonus: def, statBonuses };
  }

  if (kind === 'armor') {
    const isBoots = type === 21 || type === 36 || type === 51 || type === 71 || type === 77 || type === 86 || type === 92;
    const isPants = type === 18 || type === 33 || type === 48 || type === 68 || type === 74 || type === 83 || type === 89;
    const isGloves = type === 20 || type === 35 || type === 50 || type === 70 || type === 76 || type === 85 || type === 91;
    const mult = isPants ? 0.85 : isGloves ? 0.55 : isBoots ? 0.55 : 1.0;
    const def = Math.max(5, Math.round((10 + lv * 2.1) * mult * tierMult));
    const statBonuses: StatBonusMap = {
      resist: Math.max(3, Math.round((4 + lv * 0.8) * mult * tierMult)),
      ...(lv >= 15 || isHero ? { maxHp: Math.round((35 + lv * 6) * mult * tierMult) } : {}),
      ...(isBoots ? { speedPct: Math.min(12, Math.max(2, Math.round(lv * 0.12))) } : {}),
      ...(isGloves && (lv >= 15 || isHero) ? { atkSpeedPct: 4 } : {}),
    };
    return { defBonus: def, statBonuses };
  }

  if (kind === 'ring') {
    const baseStat = Math.max(4, Math.round((3 + lv * 0.28) * tierMult));
    return {
      statBonuses: {
        str: baseStat,
        dex: Math.max(3, Math.round(baseStat * 0.8)),
        int: Math.max(3, Math.round(baseStat * 0.8)),
        luc: Math.max(3, Math.round(baseStat * 0.7)),
        atk: Math.round((4 + lv * 0.45) * tierMult),
      },
    };
  }

  if (kind === 'necklace') {
    const baseStat = Math.max(4, Math.round((3 + lv * 0.26) * tierMult));
    return {
      statBonuses: {
        rec: baseStat,
        wis: baseStat,
        maxHp: Math.round((80 + lv * 10) * tierMult),
        maxMp: Math.round((60 + lv * 8) * tierMult),
        maxSp: Math.round((50 + lv * 6) * tierMult),
        resist: Math.round((8 + lv * 0.6) * tierMult),
      },
    };
  }

  if (kind === 'bracelet') {
    const baseStat = Math.max(3, Math.round((2 + lv * 0.22) * tierMult));
    return {
      statBonuses: {
        dex: baseStat,
        rec: baseStat,
        maxSp: Math.round((70 + lv * 8) * tierMult),
        def: Math.round((5 + lv * 0.5) * tierMult),
        atkSpeedPct: isHero ? 5 : 3,
      },
    };
  }

  if (kind === 'cloak') {
    const def = Math.max(4, Math.round((6 + lv * 0.9) * tierMult));
    return {
      defBonus: def,
      statBonuses: {
        str: Math.max(2, Math.round(lv * 0.14)),
        rec: Math.max(2, Math.round(lv * 0.14)),
        int: Math.max(2, Math.round(lv * 0.14)),
        wis: Math.max(2, Math.round(lv * 0.14)),
        dex: Math.max(2, Math.round(lv * 0.14)),
        luc: Math.max(2, Math.round(lv * 0.14)),
        resist: Math.round((6 + lv * 0.5) * tierMult),
        speedPct: isHero ? 8 : 5,
      },
    };
  }

  return {};
}

export function parseConsumableEffect(
  type: number | undefined,
  typeId: number | undefined,
  effect: number | undefined,
  kind: InventoryItem['kind'],
  name: string
): ConsumableEffectSpec {
  const lower = name.toLowerCase();
  const tid = typeId ?? 0;

  // Type 25 instant potions & cures
  if (type === 25 && (effect === 26 || lower.includes('cura perfecta') || lower.includes('manzana'))) {
    return { action: 'heal', hpRestore: 480, mpRestore: 480, spRestore: 380 };
  }
  if (kind === 'potion_hp' || (type === 25 && (effect === 1 || lower.includes('vida') || lower.includes('salud')))) {
    const big = tid >= 3 || lower.includes('superior') || lower.includes('grande');
    return { action: 'heal', hpRestore: big ? 320 : 160 };
  }
  if (kind === 'potion_mp' || (type === 25 && (effect === 2 || lower.includes('maná') || lower.includes('mana')))) {
    const big = tid >= 6 || lower.includes('arcano') || lower.includes('superior');
    return { action: 'heal', mpRestore: big ? 300 : 160, spRestore: 60 };
  }
  if (kind === 'potion_sp' || (type === 25 && (effect === 3 || lower.includes('vigor') || lower.includes('resistencia sp')))) {
    return { action: 'heal', spRestore: 220 };
  }

  // Pócima Etain (100:1 / 100:91 / 100:205-207), Pócima Regnum (44:173), Poción de la diosa (100:245)
  if (
    effect === 17 ||
    (type === 100 && (tid === 1 || tid === 91 || tid === 245 || (tid >= 205 && tid <= 207))) ||
    (type === 44 && tid === 173) ||
    lower.includes('etain') ||
    lower.includes('regnum') ||
    lower.includes('poción de la diosa')
  ) {
    return { action: 'heal', fullRestore: true };
  }

  // Pergamino Cambia Apariencia (100:70, effect 44)
  if (effect === 44 || (type === 100 && tid === 70) || lower.includes('cambia apariencia')) {
    return { action: 'change_appearance' };
  }

  // Pergamino Cambia Sexo (100:71, effect 45)
  if (effect === 45 || (type === 100 && tid === 71) || lower.includes('cambia sexo')) {
    return { action: 'change_sex' };
  }

  // Piedra Cambia Nombre (100:136, effect 51)
  if (effect === 51 || (type === 100 && tid === 136) || lower.includes('cambia nombre')) {
    return { action: 'rename_char' };
  }

  // Martillo Reparativo (100:66, effect 40)
  if (effect === 40 || (type === 100 && tid === 66) || lower.includes('martillo reparativo')) {
    return { action: 'repair_all' };
  }

  // Runa de Resurrección (100:44 / 100:67 / 100:81 / 100:129-130 / 100:163-165 / 100:220-222 / 100:229 / 100:244)
  if (
    effect === 37 ||
    effect === 41 ||
    (type === 100 && [44, 67, 81, 129, 130, 163, 164, 165, 220, 221, 222, 229, 244].includes(tid)) ||
    lower.includes('resurrecc') ||
    lower.includes('resucitadora')
  ) {
    return { action: 'revive' };
  }

  // Piedra Renueva Stats (100:48 / 100:90, effect 34)
  if (effect === 34 || (type === 100 && (tid === 48 || tid === 90)) || lower.includes('renueva stats') || lower.includes('reset stat')) {
    return { action: 'reset_stats' };
  }

  // Piedra Reanudadora de Skill (100:47 / 100:89, effect 33)
  if (effect === 33 || (type === 100 && (tid === 47 || tid === 89)) || lower.includes('reanudadora de skill') || lower.includes('reset skill')) {
    return { action: 'reset_skills' };
  }

  // Runa de Acceso - Bodega / Doble Bodega (100:54 / 100:75 / 100:174, effect 35)
  if (
    effect === 35 ||
    (type === 100 && [54, 75, 174].includes(tid)) ||
    lower.includes('bodega') ||
    lower.includes('almacén')
  ) {
    return { action: 'open_warehouse' };
  }

  // Runa de Acceso a Subasta (100:170)
  if ((type === 100 && tid === 170) || lower.includes('subasta')) {
    return { action: 'open_vendor' };
  }

  // Runas Transportadoras específicas (100:131 Capital, 100:132 Contrabando/Mercado Negro, 100:133 Arena)
  if (effect === 47 || (type === 100 && tid === 131) || lower.includes('la capital')) {
    return { action: 'teleport_capital' };
  }
  if (effect === 48 || (type === 100 && tid === 132) || lower.includes('contrabando')) {
    return { action: 'teleport_market' };
  }
  if (effect === 49 || (type === 100 && tid === 133) || lower.includes('transportadora - arena')) {
    return { action: 'teleport_arena' };
  }

  // Piedra / Runa Transportadora general / Gremio / Movimiento (100:45 / 100:46 / 100:65 / 100:138 / 100:166-168)
  if (
    effect === 31 ||
    effect === 32 ||
    effect === 39 ||
    effect === 56 ||
    (type === 100 && [45, 46, 65, 138, 166, 167, 168].includes(tid)) ||
    lower.includes('transportadora') ||
    lower.includes('teleportadora') ||
    lower.includes('runa movimiento')
  ) {
    return { action: 'recall_town' };
  }

  // Cajas y Bolsas Misteriosas (effect 42)
  if (effect === 42 || lower.includes('caja misteriosa') || lower.includes('bolsa de suerte') || lower.includes('cofre') || lower.includes('bolsa lapis')) {
    return { action: 'open_box' };
  }

  // Píldoras EXP Removedora (44:213 / 44:214, effect 50), Piedras Sol EXP, Aumento Oro/Drop/Fama, Bendición Diosa
  if (effect === 30 || (type === 100 && tid === 41) || lower.includes('bendicion diosa') || lower.includes('bendición diosa')) {
    return {
      action: 'buff',
      buff: {
        slotGroup: 'bendicion_diosa',
        name,
        durationSec: 1800,
        accent: '#facc15',
        bonuses: { str: 20, rec: 20, int: 20, wis: 20, dex: 20, luc: 20, maxHp: 450, maxMp: 350, maxSp: 350, speedPct: 12, atkSpeedPct: 10 },
      },
    };
  }
  if (
    effect === 50 ||
    (type === 44 && (tid === 213 || tid === 214)) ||
    (type === 100 && [42, 43, 55, 56, 57, 69, 76, 83, 87, 88, 108, 109, 110, 114, 134, 135, 172, 173, 175, 177, 178, 179].includes(tid)) ||
    lower.includes('píldora') ||
    lower.includes('pildora') ||
    lower.includes('aumento exp') ||
    lower.includes('piedra sol exp') ||
    lower.includes('drop de oro') ||
    lower.includes('muerte doble') ||
    lower.includes('aumento de fama')
  ) {
    return {
      action: 'buff',
      buff: {
        slotGroup: 'scroll_boost',
        name,
        durationSec: 1800,
        accent: '#fbbf24',
        bonuses: { luc: 22, atk: 20, magic: 20, maxHp: 200 },
      },
    };
  }

  // Runas de Batalla (100:253..255, 101:14)
  if ((type === 100 && tid >= 253 && tid <= 255) || (type === 101 && tid === 14) || lower.includes('runa batalla') || lower.includes('runa media batalla')) {
    const lvl = tid === 255 ? 3 : tid === 254 ? 2 : 1;
    return {
      action: 'buff',
      buff: {
        slotGroup: 'runa_batalla',
        name,
        durationSec: 1800,
        accent: '#f97316',
        bonuses: { atk: 25 * lvl, magic: 25 * lvl, def: 20 * lvl, maxHp: 250 * lvl, speedPct: 5 * lvl, atkSpeedPct: 5 * lvl },
      },
    };
  }

  // Frascos 101:7..12 y Esencia/Líquido Crowley 100:247..248
  if ((type === 101 && tid >= 7 && tid <= 12) || (type === 100 && (tid === 247 || tid === 248)) || lower.includes('crowley') || lower.includes('frasco ')) {
    const bonuses: StatBonusMap =
      tid === 7 || lower.includes('artesano')
        ? { str: 30, atk: 35 }
        : tid === 8 || lower.includes('astuto')
          ? { dex: 30, speedPct: 12, atkSpeedPct: 10 }
          : tid === 9 || lower.includes('místico') || lower.includes('mostico')
            ? { int: 30, magic: 40 }
            : tid === 10 || lower.includes('sabio')
              ? { wis: 30, resist: 35, maxMp: 300 }
              : tid === 11 || lower.includes('seguro')
                ? { rec: 30, def: 40, maxHp: 350 }
                : tid === 12 || lower.includes('fortuna')
                  ? { luc: 35, speedPct: 8 }
                  : { str: 18, rec: 18, int: 18, wis: 18, dex: 18, luc: 18 };
    return {
      action: 'buff',
      buff: {
        slotGroup: 'frasco_stat',
        name,
        durationSec: 1200,
        accent: '#34d399',
        bonuses,
      },
    };
  }

  // Brebajes / Remedios / Nostrums (Type 100 & special consumables)
  const lvMatch = lower.match(/lv\s*([123])/i);
  const lvScale = lvMatch ? 0.8 + Number(lvMatch[1]) * 0.35 : 1;
  const isXt = lower.includes('xt') || (tid >= 58 && tid <= 63);
  const tierScale = isXt ? 1.55 : lvScale;

  // Velocidad / Agilidad / Tirofijo / Francotirador
  if (
    lower.includes('veloz') ||
    lower.includes('velocidad') ||
    lower.includes('agilidad') ||
    lower.includes('tirofijo') ||
    lower.includes('francotirador') ||
    (type === 100 && [8, 10, 11, 29, 30, 31, 107, 151, 152, 153].includes(tid))
  ) {
    const isPureSpeed = lower.includes('veloz') || lower.includes('velocidad') || tid === 8 || tid === 107;
    return {
      action: 'buff',
      buff: {
        slotGroup: 'brebaje_spd',
        name,
        durationSec: 900,
        accent: '#4ade80',
        bonuses: {
          dex: Math.round(24 * tierScale),
          luc: Math.round(16 * tierScale),
          speedPct: Math.round((isPureSpeed ? 22 : 14) * (isXt ? 1.25 : 1)),
          atkSpeedPct: Math.round((isPureSpeed ? 18 : 12) * (isXt ? 1.25 : 1)),
          atk: Math.round(18 * tierScale),
        },
      },
    };
  }

  // Ataque físico: Golpe Limpio / Maestro de Armas
  if (
    lower.includes('golpe limpio') ||
    lower.includes('maestro de armas') ||
    lower.includes('maestroa de armas') ||
    (type === 100 && [5, 9, 61, 101, 102, 103].includes(tid))
  ) {
    const isMaster = lower.includes('maestro') || tid === 9;
    return {
      action: 'buff',
      buff: {
        slotGroup: 'brebaje_atk',
        name,
        durationSec: 900,
        accent: '#ef4444',
        bonuses: {
          atk: Math.round((isMaster ? 58 : 46) * tierScale),
          str: Math.round((isMaster ? 26 : 18) * tierScale),
          atkSpeedPct: isMaster ? 12 : 6,
        },
      },
    };
  }

  // Defensa / Resistente / Reacción
  if (
    lower.includes('brebaje de defensa') ||
    lower.includes('resistente') ||
    lower.includes('reacción') ||
    lower.includes('reaccion') ||
    (type === 100 && [3, 6, 14, 15, 16, 23, 24, 25, 26, 27, 28, 59, 62, 92, 93, 94, 104, 105, 106, 145, 146, 147, 148, 149, 150].includes(tid))
  ) {
    return {
      action: 'buff',
      buff: {
        slotGroup: 'brebaje_def',
        name,
        durationSec: 900,
        accent: '#38bdf8',
        bonuses: {
          def: Math.round(44 * tierScale),
          rec: Math.round(20 * tierScale),
          maxHp: Math.round(240 * tierScale),
        },
      },
    };
  }

  // Magia / Hechicería / Arte Negro / Inteligencia
  if (
    lower.includes('hechicero') ||
    lower.includes('arte negro') ||
    lower.includes('inteligencia') ||
    (type === 100 && [7, 12, 35, 36, 37, 63, 157, 158, 159].includes(tid))
  ) {
    return {
      action: 'buff',
      buff: {
        slotGroup: 'brebaje_magic',
        name,
        durationSec: 900,
        accent: '#a855f7',
        bonuses: {
          magic: Math.round(54 * tierScale),
          int: Math.round(24 * tierScale),
          atkSpeedPct: 6,
        },
      },
    };
  }

  // Sabiduría / Concentración / Mano
  if (
    lower.includes('concentración') ||
    lower.includes('concentracion') ||
    lower.includes('sabiduría') ||
    lower.includes('sabiduroa') ||
    lower.includes('mano') ||
    (type === 100 && [4, 13, 20, 21, 22, 38, 39, 40, 60, 98, 99, 100, 160, 161, 162].includes(tid))
  ) {
    return {
      action: 'buff',
      buff: {
        slotGroup: 'brebaje_wis',
        name,
        durationSec: 900,
        accent: '#60a5fa',
        bonuses: {
          resist: Math.round(42 * tierScale),
          wis: Math.round(24 * tierScale),
          maxMp: Math.round(260 * tierScale),
        },
      },
    };
  }

  // Vitalidad / Buena Suerte / Energía / Espíritu
  if (
    lower.includes('vitalidad') ||
    lower.includes('vital') ||
    lower.includes('buena suerte') ||
    lower.includes('energoa') ||
    lower.includes('energía') ||
    lower.includes('esporitu') ||
    lower.includes('espíritu') ||
    (type === 100 && [2, 17, 18, 19, 32, 33, 34, 58, 84, 85, 86, 95, 96, 97, 139, 154, 155, 156].includes(tid))
  ) {
    return {
      action: 'buff',
      buff: {
        slotGroup: 'brebaje_vit',
        name,
        durationSec: 900,
        accent: '#f59e0b',
        bonuses: {
          maxHp: Math.round(380 * tierScale),
          maxMp: Math.round(180 * tierScale),
          maxSp: Math.round(180 * tierScale),
          luc: Math.round(20 * tierScale),
        },
      },
    };
  }

  if (kind === 'consumable' || type === 100) {
    return { action: 'heal', hpRestore: 180, mpRestore: 140, spRestore: 120 };
  }

  return { action: 'none' };
}

export function parseLapisGemBonus(gemId: number): StatBonusMap {
  if (!gemId || gemId <= 0) return {};
  // Shaiya Type 30 gem IDs:
  // 1..7 STR, 8..14 REC, 15..21 INT, 22..28 WIS, 29..35 DEX, 36..42 LUC, 43..49 HP, 50..55 MP/DEF
  if (gemId <= 7) return { str: gemId * 5 };
  if (gemId <= 14) return { rec: (gemId - 7) * 5 };
  if (gemId <= 21) return { int: (gemId - 14) * 5 };
  if (gemId <= 28) return { wis: (gemId - 21) * 5 };
  if (gemId <= 35) return { dex: (gemId - 28) * 5 };
  if (gemId <= 42) return { luc: (gemId - 35) * 5 };
  if (gemId <= 49) return { maxHp: (gemId - 42) * 80 };
  if (gemId <= 56) return { def: (gemId - 49) * 8, maxMp: (gemId - 49) * 50 };
  return { str: 10, rec: 10, int: 10, dex: 10 };
}

export function parseRecreateStatBonus(recreateBonus?: string): StatBonusMap {
  if (!recreateBonus) return {};
  const out: StatBonusMap = {};
  const matches = recreateBonus.matchAll(/\+(\d+)\s*([A-Za-z]+)/g);
  for (const m of matches) {
    const val = Number.parseInt(m[1], 10);
    const key = m[2].toLowerCase();
    if (!Number.isFinite(val)) continue;
    if (key === 'str') out.str = (out.str ?? 0) + val;
    else if (key === 'rec') out.rec = (out.rec ?? 0) + val;
    else if (key === 'int') out.int = (out.int ?? 0) + val;
    else if (key === 'wis') out.wis = (out.wis ?? 0) + val;
    else if (key === 'dex') out.dex = (out.dex ?? 0) + val;
    else if (key === 'luc') out.luc = (out.luc ?? 0) + val;
    else if (key === 'hp') out.maxHp = (out.maxHp ?? 0) + val;
    else if (key === 'mp') out.maxMp = (out.maxMp ?? 0) + val;
    else if (key === 'sp') out.maxSp = (out.maxSp ?? 0) + val;
    else if (key === 'atk') out.atk = (out.atk ?? 0) + val;
    else if (key === 'def') out.def = (out.def ?? 0) + val;
  }
  return out;
}

export function computeDerivedCombatStats(
  base: PlayerStats,
  inventory: InventoryItem[],
  activeBuffs: ActiveBuff[]
): {
  str: number;
  rec: number;
  int: number;
  wis: number;
  dex: number;
  luc: number;
  atkMin: number;
  atkMax: number;
  magicMin: number;
  magicMax: number;
  def: number;
  resist: number;
  maxHp: number;
  maxMp: number;
  maxSp: number;
  speedPct: number;
  atkSpeedPct: number;
  movSpeedLabel: string;
  atkSpeedLabel: string;
  weaponEnchantLevel: number;
} {
  let str = base.str;
  let rec = base.rec;
  let int = base.int;
  let wis = base.wis;
  let dex = base.dex;
  let luc = base.luc;
  let extraAtk = 0;
  let extraMagic = 0;
  let extraDef = 0;
  let extraResist = 0;
  let extraHp = 0;
  let extraMp = 0;
  let extraSp = 0;
  let speedPct = 0;
  let atkSpeedPct = 0;
  let weaponEnchantLevel = 0;

  const addMap = (b: StatBonusMap) => {
    if (b.str) str += b.str;
    if (b.rec) rec += b.rec;
    if (b.int) int += b.int;
    if (b.wis) wis += b.wis;
    if (b.dex) dex += b.dex;
    if (b.luc) luc += b.luc;
    if (b.atk) extraAtk += b.atk;
    if (b.magic) extraMagic += b.magic;
    if (b.def) extraDef += b.def;
    if (b.resist) extraResist += b.resist;
    if (b.maxHp) extraHp += b.maxHp;
    if (b.maxMp) extraMp += b.maxMp;
    if (b.maxSp) extraSp += b.maxSp;
    if (b.speedPct) speedPct += b.speedPct;
    if (b.atkSpeedPct) atkSpeedPct += b.atkSpeedPct;
  };

  for (const item of inventory) {
    if (!item.equipped) continue;
    const isGear = isEquipmentKind(item.kind);
    if (!isGear && !item.statBonuses && !item.gems?.length && !item.recreateBonus) continue;

    if (item.atkBonus) extraAtk += item.atkBonus;
    if (item.defBonus) extraDef += item.defBonus;
    if (item.statBonuses) addMap(item.statBonuses);

    const ench = item.enchantLevel ?? 0;
    if (ench > 0) {
      if (item.kind === 'weapon') {
        weaponEnchantLevel = Math.max(weaponEnchantLevel, ench);
        // Classic Shaiya Lapisian weapon scaling (+ATK & +Magic per step)
        extraAtk += ench * 7;
        extraMagic += ench * 7;
      } else {
        extraDef += ench * 4;
        extraResist += ench * 3;
        extraHp += ench * 18;
      }
    }

    if (item.gems) {
      for (const g of item.gems) {
        if (g > 0) addMap(parseLapisGemBonus(g));
      }
    }
    if (item.recreateBonus) {
      addMap(parseRecreateStatBonus(item.recreateBonus));
    }
  }

  for (const buff of activeBuffs) {
    addMap(buff.bonuses);
  }

  const dStr = Math.max(0, str - base.str);
  const dRec = Math.max(0, rec - base.rec);
  const dInt = Math.max(0, int - base.int);
  const dWis = Math.max(0, wis - base.wis);
  const dDex = Math.max(0, dex - base.dex);

  const atkBoost = extraAtk + Math.round(dStr * 1.4 + dDex * 0.45);
  const magicBoost = extraMagic + Math.round(dInt * 1.45 + dWis * 0.5);
  const defBoost = extraDef + Math.round(dRec * 1.15);
  const resBoost = extraResist + Math.round(dWis * 1.1);

  const movSpeedLabel =
    speedPct >= 25
      ? `Muy rápido (+${speedPct}%)`
      : speedPct >= 10
        ? `Rápido (+${speedPct}%)`
        : speedPct > 0
          ? `Normal (+${speedPct}%)`
          : base.movSpeedLabel;

  const atkSpeedLabel =
    atkSpeedPct >= 20
      ? `Muy rápido (+${atkSpeedPct}%)`
      : atkSpeedPct >= 8
        ? `Rápido (+${atkSpeedPct}%)`
        : atkSpeedPct > 0
          ? `Normal (+${atkSpeedPct}%)`
          : base.atkSpeedLabel;

  return {
    str,
    rec,
    int,
    wis,
    dex,
    luc,
    atkMin: base.atkMin + atkBoost,
    atkMax: base.atkMax + atkBoost,
    magicMin: base.magicMin + magicBoost,
    magicMax: base.magicMax + magicBoost,
    def: base.def + defBoost,
    resist: base.resist + resBoost,
    maxHp: base.maxHp + extraHp + dRec * 8,
    maxMp: base.maxMp + extraMp + dWis * 7 + dInt * 4,
    maxSp: base.maxSp + extraSp + dDex * 6,
    speedPct,
    atkSpeedPct,
    movSpeedLabel,
    atkSpeedLabel,
    weaponEnchantLevel,
  };
}

export type QuestStatus = 'available' | 'active' | 'ready' | 'turned_in';

export interface QuestEntry {
  id: string;
  npcId: string;
  title: string;
  zone: string;
  giver: string;
  description: string;
  progress: number;
  goal: number;
  targetKeywords?: string[];
  visitCoord?: { x: number; z: number; radius: number; label: string; mapId?: number };
  rewardExp: number;
  rewardGold: number;
  rewardText: string;
  rewardItem?: Omit<InventoryItem, 'qty'>;
  status: QuestStatus;
  completed: boolean;
}

export interface MobEntity {
  id: number;
  name: string;
  level: number;
  x: number;
  z: number;
  homeX: number;
  homeZ: number;
  hp: number;
  maxHp: number;
  kind: 'wolf' | 'ogre' | 'goblin';
  deadUntil: number;
  deadStart: number;
  hitFlashUntil: number;
  attackCooldown: number;
  patrolAngle: number;
}

export interface ProjectedMobTag {
  id: number;
  name: string;
  level: number;
  hp: number;
  maxHp: number;
  screenX: number;
  screenY: number;
  dist: number;
  visible: boolean;
  selected: boolean;
  hitRecently: boolean;
  passive?: boolean;
  isBoss?: boolean;
}

export interface ProjectedDropTag {
  id: string;
  name: string;
  rarity: 'normal' | 'rare' | 'boss';
  isGold: boolean;
  goldAmount?: number;
  qty?: number;
  screenX: number;
  screenY: number;
  dist: number;
  visible: boolean;
}

export interface ProjectedNpcTag {
  id: string;
  name: string;
  title: string;
  screenX: number;
  screenY: number;
  dist: number;
  visible: boolean;
  questBadge?: '!' | '?' | null;
}

export interface ProjectedPortalTag {
  id: string;
  name: string;
  destination: string;
  screenX: number;
  screenY: number;
  dist: number;
  visible: boolean;
}

export interface MinimapMarker {
  id: number | string;
  x: number;
  z: number;
  kind: 'mob' | 'npc' | 'portal' | 'party' | 'ally' | 'enemy';
  name: string;
}

export const INITIAL_PLAYER: PlayerStats = {
  name: 'morg',
  level: 2,
  className: 'Mago',
  mode: 'MAXIMO',
  server: 'Shaiya JeClan',
  title: '',
  exp: 784000,
  maxExp: 2000000,
  str: 7,
  rec: 9,
  int: 75,
  wis: 12,
  dex: 13,
  luc: 9,
  usableStatPoints: 18,
  usableSkillPoints: 6,
  hp: 289,
  maxHp: 289,
  mp: 347,
  maxMp: 347,
  sp: 158,
  maxSp: 158,
  element: 'No-elemental',
  atkMin: 119,
  atkMax: 143,
  magicMin: 207,
  magicMax: 231,
  def: 9,
  resist: 12,
  atkSpeedLabel: 'Un poco despacio',
  movSpeedLabel: 'Muy rápido',
  kill: 0,
  death: 0,
  victory: 0,
  defeat: 0,
  apPoints: 99979999,
  gold: 1485000,
};

export const INITIAL_SKILLS: SkillDef[] = [
  {
    id: 'basic_magic',
    sqlSkillId: 29,
    skillIconId: 29,
    name: 'Flecha Mágica',
    level: 1,
    reqLevel: 1,
    pointCost: 1,
    category: 'Basic',
    combatMode: 'magic',
    mpCost: 0,
    spCost: 0,
    cooldownSec: 1.0,
    rangeMeters: 27,
    damageBase: 76,
    description: 'Dispara una flecha mágica de largo alcance (0 MP básico).',
    iconKind: 'arrow',
    accent: '#7cd0ff',
  },
  {
    id: 'bola_fuego',
    sqlSkillId: 34,
    skillIconId: 34,
    name: 'Bola de Fuego',
    level: 1,
    reqLevel: 3,
    pointCost: 2,
    category: 'Basic',
    combatMode: 'magic',
    mpCost: 48,
    spCost: 0,
    cooldownSec: 1.8,
    rangeMeters: 27,
    damageBase: 164,
    description: 'Esfera de fuego elemental que impacta al enemigo (48 MP).',
    iconKind: 'fire',
    accent: '#ff8a3d',
  },
  {
    id: 'raices_magicas',
    sqlSkillId: 35,
    skillIconId: 35,
    name: 'Raíces Mágicas',
    level: 1,
    reqLevel: 3,
    pointCost: 2,
    category: 'Basic',
    combatMode: 'magic',
    mpCost: 48,
    spCost: 0,
    cooldownSec: 2.0,
    rangeMeters: 27,
    damageBase: 142,
    description: 'Conjuro de tierra que aprisiona y daña al objetivo (48 MP).',
    iconKind: 'ice',
    accent: '#84cc16',
  },
  {
    id: 'rayo_sonico',
    sqlSkillId: 36,
    skillIconId: 36,
    name: 'Rayo Sónico',
    level: 1,
    reqLevel: 3,
    pointCost: 2,
    category: 'Combat',
    combatMode: 'magic',
    mpCost: 52,
    spCost: 0,
    cooldownSec: 2.2,
    rangeMeters: 27,
    damageBase: 175,
    description: 'Descarga de viento sónico sobre el objetivo (52 MP).',
    iconKind: 'lightning',
    accent: '#38bdf8',
  },
  {
    id: 'espina_fuego',
    sqlSkillId: 47,
    skillIconId: 47,
    name: 'Espina de Fuego',
    level: 1,
    reqLevel: 4,
    pointCost: 2,
    category: 'Combat',
    combatMode: 'magic',
    mpCost: 60,
    spCost: 0,
    cooldownSec: 2.6,
    rangeMeters: 22,
    damageBase: 210,
    description: 'Llamarada concentrada de elemento fuego (60 MP).',
    iconKind: 'fire',
    accent: '#fb923c',
  },
  {
    id: 'tormenta',
    sqlSkillId: 52,
    skillIconId: 52,
    name: 'Tormenta',
    level: 1,
    reqLevel: 8,
    pointCost: 2,
    category: 'Combat',
    combatMode: 'magic',
    mpCost: 75,
    spCost: 0,
    cooldownSec: 3.4,
    rangeMeters: 24,
    damageBase: 248,
    description: 'Invoca una tormenta eléctrica devastadora (75 MP).',
    iconKind: 'lightning',
    accent: '#60a5fa',
  },
  {
    id: 'impacto_meteoro',
    sqlSkillId: 68,
    skillIconId: 68,
    name: 'Impacto de Meteoro',
    level: 1,
    reqLevel: 16,
    pointCost: 3,
    category: 'Combat',
    combatMode: 'magic',
    mpCost: 110,
    spCost: 0,
    cooldownSec: 4.5,
    rangeMeters: 24,
    damageBase: 315,
    description: 'Hace caer un meteoro ardiente del cielo sobre el enemigo (110 MP).',
    iconKind: 'hellfire',
    accent: '#f97316',
  },
  {
    id: 'fuego_infernal',
    sqlSkillId: 82,
    skillIconId: 82,
    name: 'Fuego Infernal',
    level: 1,
    reqLevel: 28,
    pointCost: 4,
    category: 'Special',
    combatMode: 'magic',
    mpCost: 155,
    spCost: 0,
    cooldownSec: 6.5,
    rangeMeters: 24,
    damageBase: 410,
    description: 'Erupción infernal suprema de alto daño elemental (155 MP).',
    iconKind: 'hellfire',
    accent: '#ef4444',
  },
  {
    id: 'protector_corporal',
    sqlSkillId: 132,
    skillIconId: 132,
    name: 'Protector Corporal',
    level: 1,
    reqLevel: 2,
    pointCost: 2,
    category: 'Basic',
    combatMode: 'buff',
    mpCost: 40,
    spCost: 0,
    cooldownSec: 7.5,
    rangeMeters: 0,
    damageBase: 0,
    buffDef: 22,
    description: 'Aura protectora que refuerza la defensa física (+22 DEF · 40 MP).',
    iconKind: 'shield',
    accent: '#57b8ff',
  },
  {
    id: 'portal_ciudad',
    sqlSkillId: 192,
    skillIconId: 1006,
    name: 'Portal de la Ciudad',
    level: 1,
    reqLevel: 1,
    pointCost: 1,
    category: 'Basic',
    combatMode: 'portal',
    mpCost: 30,
    spCost: 0,
    cooldownSec: 8.0,
    rangeMeters: 0,
    damageBase: 0,
    description: 'Teletransporta al personaje al santuario de la capital.',
    iconKind: 'portal',
    accent: '#a972ff',
  },
  {
    id: 'entrenamiento_mana',
    sqlSkillId: 14,
    skillIconId: 14,
    name: 'Entrenamiento Maná',
    level: 1,
    reqLevel: 1,
    pointCost: 2,
    category: 'Passive',
    combatMode: 'buff',
    mpCost: 0,
    spCost: 0,
    cooldownSec: 0,
    rangeMeters: 0,
    damageBase: 0,
    description: 'Pasiva: aumenta la reserva máxima de MP.',
    iconKind: 'meditate',
    accent: '#38bdf8',
  },
  {
    id: 'potenciacion_baculo',
    sqlSkillId: 365,
    skillIconId: 1062,
    name: 'Potenciación de Báculo',
    level: 1,
    reqLevel: 5,
    pointCost: 2,
    category: 'Passive',
    combatMode: 'buff',
    mpCost: 0,
    spCost: 0,
    cooldownSec: 0,
    rangeMeters: 0,
    damageBase: 0,
    description: 'Pasiva: incrementa el ataque mágico con báculo.',
    iconKind: 'staff',
    accent: '#93c5fd',
  },
  {
    id: 'relajacuerpos',
    sqlSkillId: 32,
    skillIconId: 32,
    name: 'Relajacuerpos',
    level: 1,
    reqLevel: 6,
    pointCost: 1,
    category: 'Passive',
    combatMode: 'buff',
    mpCost: 0,
    spCost: 0,
    cooldownSec: 0,
    rangeMeters: 0,
    damageBase: 0,
    description: 'Pasiva: acelera la regeneración natural de MP y HP.',
    iconKind: 'meditate',
    accent: '#5ce3b8',
  },
  {
    id: 'ampliar_bolsa',
    sqlSkillId: 4,
    skillIconId: 4,
    name: 'Ampliar Bolsa',
    level: 0,
    maxLevel: 3,
    reqLevel: 12,
    pointCost: 1,
    category: 'Passive',
    combatMode: 'buff',
    mpCost: 0,
    spCost: 0,
    cooldownSec: 0,
    rangeMeters: 0,
    damageBase: 0,
    description:
      'Pasiva: habilita bolsas extra del inventario (Nv.1 → B3, Nv.2 → B4, Nv.3 → B5).',
    iconKind: 'meditate',
    accent: '#60a5fa',
  },
];

export const UPGRADE_BAG_SKILL: SkillDef = {
  id: 'ampliar_bolsa',
  sqlSkillId: 4,
  skillIconId: 4,
  name: 'Ampliar Bolsa',
  level: 0,
  maxLevel: 3,
  reqLevel: 12,
  pointCost: 1,
  category: 'Passive',
  combatMode: 'buff',
  mpCost: 0,
  spCost: 0,
  cooldownSec: 0,
  rangeMeters: 0,
  damageBase: 0,
  description:
    'Pasiva: habilita bolsas extra del inventario (Nv.1 → B3, Nv.2 → B4, Nv.3 → B5).',
  iconKind: 'meditate',
  accent: '#60a5fa',
};

export interface ClassSkillKit {
  skills: SkillDef[];
  hotbar: (string | null)[];
  primaryAttackId: string;
}

export function getClassSkillKit(optionIdOrClass: string): ClassSkillKit {
  const key = optionIdOrClass.toLowerCase();

  const portalSkill: SkillDef = {
    id: 'portal_ciudad',
    sqlSkillId: 192,
    skillIconId: 1006,
    name: 'Portal de la Ciudad',
    level: 1,
    reqLevel: 1,
    pointCost: 1,
    category: 'Basic',
    combatMode: 'portal',
    mpCost: 30,
    spCost: 0,
    cooldownSec: 8.0,
    rangeMeters: 0,
    damageBase: 0,
    description: 'Teletransporta al personaje a la plaza segura de la capital.',
    iconKind: 'portal',
    accent: '#a972ff',
  };

  const buildHotbar = (skills: SkillDef[]): (string | null)[] => {
    const active = skills.filter((s) => s.category !== 'Passive' && s.id !== 'portal_ciudad');
    const passives = skills.filter((s) => s.category === 'Passive' && s.id !== 'ampliar_bolsa');
    const slots: (string | null)[] = new Array(20).fill(null);
    active.slice(0, 8).forEach((s, idx) => {
      slots[idx] = s.id;
    });
    slots[8] = 'portal_ciudad';
    passives.slice(0, 3).forEach((p, idx) => {
      slots[10 + idx] = p.id;
    });
    return slots;
  };

  // 1A. Luchador (Humano — Alianza de la Luz) & 1B. Guerrero (Deatheater — Unión de la Furia)
  if (
    key.includes('fighter') ||
    key.includes('luchador') ||
    key.includes('warrior') ||
    key.includes('guerrero')
  ) {
    const isFury = key.includes('warrior') || key.includes('guerrero') || key.includes('furia');
    const skills: SkillDef[] = [
      {
        id: 'melee_slash',
        sqlSkillId: 5,
        skillIconId: isFury ? 8 : 7,
        name: isFury ? 'Tajo de Lanza' : 'Golpe de Mandoble',
        level: 1,
        reqLevel: 1,
        pointCost: 1,
        category: 'Basic',
        combatMode: 'melee',
        mpCost: 0,
        spCost: 0,
        cooldownSec: 0.9,
        rangeMeters: 2.8,
        damageBase: isFury ? 78 : 76,
        description: `Ataque cuerpo a cuerpo básico de ${isFury ? 'Guerrero' : 'Luchador'} (0 SP).`,
        iconKind: 'sword',
        accent: isFury ? '#ef4444' : '#f59e0b',
      },
      {
        id: 'picadura_carga',
        sqlSkillId: 56,
        skillIconId: 56,
        name: 'Picadura',
        level: 1,
        reqLevel: 1,
        pointCost: 1,
        category: 'Basic',
        combatMode: 'melee',
        mpCost: 0,
        spCost: 20,
        cooldownSec: 2.0,
        rangeMeters: 4.5,
        damageBase: 165,
        description: 'Embestida rápida contra el objetivo enemigo (20 SP).',
        iconKind: 'sword',
        accent: '#fbbf24',
      },
      {
        id: 'impacto_ascendente',
        sqlSkillId: 55,
        skillIconId: 55,
        name: 'Impacto Ascendente',
        level: 1,
        reqLevel: 2,
        pointCost: 1,
        category: 'Combat',
        combatMode: 'melee',
        mpCost: 0,
        spCost: 25,
        cooldownSec: 2.4,
        rangeMeters: 2.9,
        damageBase: 185,
        description: 'Tajo ascendente que quiebra la defensa enemiga (25 SP).',
        iconKind: 'sword',
        accent: '#fb923c',
      },
      {
        id: 'concentracion',
        sqlSkillId: 31,
        skillIconId: 31,
        name: 'Concentración',
        level: 1,
        reqLevel: 3,
        pointCost: 1,
        category: 'Basic',
        combatMode: 'buff',
        mpCost: 25,
        spCost: 5,
        cooldownSec: 7.5,
        rangeMeters: 0,
        damageBase: 0,
        buffAtk: 26,
        description: 'Enfoca la fuerza física (+26 ATK · 25 MP / 5 SP).',
        iconKind: 'meditate',
        accent: '#facc15',
      },
      {
        id: 'sacudida_terrestre',
        sqlSkillId: 40,
        skillIconId: 40,
        name: 'Sacudida Terrestre',
        level: 1,
        reqLevel: 4,
        pointCost: 2,
        category: 'Combat',
        combatMode: 'melee',
        mpCost: 0,
        spCost: 60,
        cooldownSec: 3.6,
        rangeMeters: 3.3,
        damageBase: 240,
        description: 'Golpea el suelo causando ondas de choque alrededor (60 SP).',
        iconKind: 'whirlwind',
        accent: '#f97316',
      },
      {
        id: 'centrifugador',
        sqlSkillId: 38,
        skillIconId: 38,
        name: 'Centrifugador',
        level: 1,
        reqLevel: 8,
        pointCost: 2,
        category: 'Combat',
        combatMode: 'melee',
        mpCost: 0,
        spCost: 80,
        cooldownSec: 4.2,
        rangeMeters: 3.4,
        damageBase: 280,
        description: 'Ataque giratorio veloz con arma a dos manos (80 SP).',
        iconKind: 'whirlwind',
        accent: '#fb923c',
      },
      {
        id: 'golpe_mortifero',
        sqlSkillId: 39,
        skillIconId: 39,
        name: 'Golpe Mortífero',
        level: 1,
        reqLevel: 13,
        pointCost: 3,
        category: 'Combat',
        combatMode: 'melee',
        mpCost: 0,
        spCost: 100,
        cooldownSec: 5.0,
        rangeMeters: 3.0,
        damageBase: 335,
        description: 'Corte fulminante de gran impacto físico (100 SP).',
        iconKind: 'frenzy',
        accent: '#ef4444',
      },
      {
        id: 'berserker',
        sqlSkillId: 58,
        skillIconId: 58,
        name: 'Berserker',
        level: 1,
        reqLevel: 10,
        pointCost: 4,
        category: 'Special',
        combatMode: 'buff',
        mpCost: 20,
        spCost: 67,
        cooldownSec: 9.0,
        rangeMeters: 0,
        damageBase: 0,
        buffAtk: 46,
        description: 'Desata el furor de batalla aumentando +46 ATK (20 MP / 67 SP).',
        iconKind: 'frenzy',
        accent: '#dc2626',
      },
      {
        id: 'tajo_desgarrador',
        sqlSkillId: 342,
        skillIconId: 1047,
        name: 'Tajo Desgarrador',
        level: 1,
        reqLevel: 15,
        pointCost: 3,
        category: 'Special',
        combatMode: 'melee',
        mpCost: 0,
        spCost: 105,
        cooldownSec: 5.5,
        rangeMeters: 3.1,
        damageBase: 380,
        description: 'Asalto desgarrador de alto poder ofensivo (105 SP).',
        iconKind: 'hellfire',
        accent: '#b91c1c',
      },
      portalSkill,
      {
        id: 'entrenamiento_musculatura',
        sqlSkillId: 1,
        skillIconId: 1,
        name: 'Entrenamiento de Musculatura',
        level: 1,
        reqLevel: 1,
        pointCost: 1,
        category: 'Passive',
        combatMode: 'buff',
        mpCost: 0,
        spCost: 0,
        cooldownSec: 0,
        rangeMeters: 0,
        damageBase: 0,
        description: 'Pasiva: incrementa la Fuerza física permanente (+STR).',
        iconKind: 'sword',
        accent: '#f59e0b',
      },
      {
        id: isFury ? 'lanza_fortalecida' : 'dos_manos_fortalecida',
        sqlSkillId: isFury ? 8 : 7,
        skillIconId: isFury ? 8 : 7,
        name: isFury ? 'Lanza Fortalecida' : 'Arma a Dos Manos Fortalecida',
        level: 1,
        reqLevel: 5,
        pointCost: 2,
        category: 'Passive',
        combatMode: 'buff',
        mpCost: 0,
        spCost: 0,
        cooldownSec: 0,
        rangeMeters: 0,
        damageBase: 0,
        description: `Pasiva: potencia el daño físico con ${isFury ? 'lanza' : 'mandoble'}.`,
        iconKind: 'sword',
        accent: '#fbbf24',
      },
      {
        id: 'relajacuerpos',
        sqlSkillId: 32,
        skillIconId: 32,
        name: 'Relajacuerpos',
        level: 1,
        reqLevel: 6,
        pointCost: 1,
        category: 'Passive',
        combatMode: 'buff',
        mpCost: 0,
        spCost: 0,
        cooldownSec: 0,
        rangeMeters: 0,
        damageBase: 0,
        description: 'Pasiva: mejora la regeneración de HP y SP.',
        iconKind: 'meditate',
        accent: '#4ade80',
      },
      { ...UPGRADE_BAG_SKILL },
    ];
    return { skills, hotbar: buildHotbar(skills), primaryAttackId: 'melee_slash' };
  }

  // 2A. Defensor (Humano) & 2B. Guardián (Deatheater)
  if (key.includes('defender') || key.includes('defensor') || key.includes('guardian') || key.includes('guardi')) {
    const isFury = key.includes('guardian') || key.includes('guardi') || key.includes('furia');
    const skills: SkillDef[] = [
      {
        id: 'shield_strike',
        sqlSkillId: 9,
        skillIconId: 9,
        name: isFury ? 'Golpe de Maza' : 'Golpe de Escudo y Acero',
        level: 1,
        reqLevel: 1,
        pointCost: 1,
        category: 'Basic',
        combatMode: 'melee',
        mpCost: 0,
        spCost: 0,
        cooldownSec: 0.95,
        rangeMeters: 2.6,
        damageBase: isFury ? 74 : 70,
        description: 'Ataque físico básico con arma pesada y escudo (0 SP).',
        iconKind: 'sword',
        accent: isFury ? '#f87171' : '#60a5fa',
      },
      {
        id: 'carga_proteccion',
        sqlSkillId: 41,
        skillIconId: 41,
        name: 'Carga de Protección',
        level: 1,
        reqLevel: 1,
        pointCost: 1,
        category: 'Combat',
        combatMode: 'melee',
        mpCost: 0,
        spCost: 12,
        cooldownSec: 2.6,
        rangeMeters: 3.4,
        damageBase: 168,
        description: 'Carga frontal con el escudo que aturde al objetivo (12 SP).',
        iconKind: 'shield_bash',
        accent: '#38bdf8',
      },
      {
        id: 'piel_dura',
        sqlSkillId: 59,
        skillIconId: 59,
        name: 'Piel Dura',
        level: 1,
        reqLevel: 2,
        pointCost: 1,
        category: 'Basic',
        combatMode: 'buff',
        mpCost: 5,
        spCost: 15,
        cooldownSec: 7.0,
        rangeMeters: 0,
        damageBase: 0,
        buffDef: 42,
        description: 'Endurece la coraza aumentando +42 DEF (5 MP / 15 SP).',
        iconKind: 'shield',
        accent: isFury ? '#dc2626' : '#3b82f6',
      },
      {
        id: 'burla',
        sqlSkillId: 105,
        skillIconId: 105,
        name: 'Burla',
        level: 1,
        reqLevel: 6,
        pointCost: 1,
        category: 'Basic',
        combatMode: 'melee',
        mpCost: 5,
        spCost: 15,
        cooldownSec: 2.5,
        rangeMeters: 4.0,
        damageBase: 135,
        description: 'Provoca al monstruo para atraer su ataque hacia ti (5 MP / 15 SP).',
        iconKind: 'provoke',
        accent: '#facc15',
      },
      {
        id: 'aplastar_pesadamente',
        sqlSkillId: 138,
        skillIconId: 138,
        name: 'Aplastar Pesadamente',
        level: 1,
        reqLevel: 9,
        pointCost: 2,
        category: 'Basic',
        combatMode: 'melee',
        mpCost: 0,
        spCost: 15,
        cooldownSec: 2.2,
        rangeMeters: 2.8,
        damageBase: 196,
        description: 'Impacto contundente con arma pesada (15 SP).',
        iconKind: 'shield_bash',
        accent: '#93c5fd',
      },
      {
        id: 'golpe_incitante',
        sqlSkillId: 147,
        skillIconId: 147,
        name: 'Golpe Incitante',
        level: 1,
        reqLevel: 8,
        pointCost: 1,
        category: 'Combat',
        combatMode: 'melee',
        mpCost: 10,
        spCost: 20,
        cooldownSec: 3.0,
        rangeMeters: 2.9,
        damageBase: 215,
        description: 'Golpe firme que genera alta amenaza sobre el rival (10 MP / 20 SP).',
        iconKind: 'provoke',
        accent: '#fbbf24',
      },
      {
        id: 'golpe_tinieblas',
        sqlSkillId: 76,
        skillIconId: 76,
        name: 'Golpe de Tinieblas',
        level: 1,
        reqLevel: 19,
        pointCost: 5,
        category: 'Combat',
        combatMode: 'melee',
        mpCost: 20,
        spCost: 70,
        cooldownSec: 4.5,
        rangeMeters: 2.9,
        damageBase: 278,
        description: 'Impacto cegador que debilita al objetivo (20 MP / 70 SP).',
        iconKind: 'shield_bash',
        accent: '#a855f7',
      },
      {
        id: 'guardia_seguro',
        sqlSkillId: 75,
        skillIconId: 75,
        name: 'Guardia Seguro',
        level: 1,
        reqLevel: 23,
        pointCost: 4,
        category: 'Special',
        combatMode: 'buff',
        mpCost: 60,
        spCost: 75,
        cooldownSec: 10.0,
        rangeMeters: 0,
        damageBase: 0,
        buffDef: 72,
        description: 'Postura impenetrable de tanque (+72 DEF · 60 MP / 75 SP).',
        iconKind: 'shield',
        accent: '#fbbf24',
      },
      {
        id: 'drenaje_salud',
        sqlSkillId: 88,
        skillIconId: 88,
        name: 'Drenaje de Salud',
        level: 1,
        reqLevel: 27,
        pointCost: 4,
        category: 'Special',
        combatMode: 'melee',
        mpCost: 0,
        spCost: 95,
        cooldownSec: 6.0,
        rangeMeters: 2.9,
        damageBase: 337,
        description: 'Golpe poderoso que absorbe vitalidad del enemigo (95 SP).',
        iconKind: 'frenzy',
        accent: '#ef4444',
      },
      portalSkill,
      {
        id: 'maestria_escudo',
        sqlSkillId: 303,
        skillIconId: 1008,
        name: 'Maestría de Escudo',
        level: 1,
        reqLevel: 5,
        pointCost: 2,
        category: 'Passive',
        combatMode: 'buff',
        mpCost: 0,
        spCost: 0,
        cooldownSec: 0,
        rangeMeters: 0,
        damageBase: 0,
        description: 'Pasiva: aumenta la defensa y bloqueo al equipar escudo.',
        iconKind: 'shield',
        accent: '#60a5fa',
      },
      {
        id: 'entrenamiento_corporal',
        sqlSkillId: 2,
        skillIconId: 2,
        name: 'Entrenamiento Corporal',
        level: 1,
        reqLevel: 1,
        pointCost: 1,
        category: 'Passive',
        combatMode: 'buff',
        mpCost: 0,
        spCost: 0,
        cooldownSec: 0,
        rangeMeters: 0,
        damageBase: 0,
        description: 'Pasiva: aumenta permanentemente la Resistencia física (+REC).',
        iconKind: 'meditate',
        accent: '#93c5fd',
      },
      {
        id: 'arma_pesada_fortalecida',
        sqlSkillId: 9,
        skillIconId: 9,
        name: 'Arma Pesada Fortalecida',
        level: 1,
        reqLevel: 5,
        pointCost: 2,
        category: 'Passive',
        combatMode: 'buff',
        mpCost: 0,
        spCost: 0,
        cooldownSec: 0,
        rangeMeters: 0,
        damageBase: 0,
        description: 'Pasiva: incrementa el ataque con espadas y mazas pesadas.',
        iconKind: 'sword',
        accent: '#cbd5e1',
      },
      { ...UPGRADE_BAG_SKILL },
    ];
    return { skills, hotbar: buildHotbar(skills), primaryAttackId: 'shield_strike' };
  }

  // 3A. Ranger (Elfa) & 3B. Asesino (Vail)
  if (key.includes('ranger') || key.includes('assassin') || key.includes('asesino')) {
    const isFury = key.includes('assassin') || key.includes('asesino') || key.includes('furia');
    const skills: SkillDef[] = [
      {
        id: 'estocada_rapida',
        sqlSkillId: 6,
        skillIconId: 6,
        name: isFury ? 'Tajo de Daga' : 'Corte Ágil',
        level: 1,
        reqLevel: 1,
        pointCost: 1,
        category: 'Basic',
        combatMode: 'melee',
        mpCost: 0,
        spCost: 0,
        cooldownSec: 0.8,
        rangeMeters: 2.6,
        damageBase: 74,
        description: 'Ataque rápido cuerpo a cuerpo con dagas (0 SP).',
        iconKind: 'dagger',
        accent: isFury ? '#c084fc' : '#34d399',
      },
      {
        id: 'golpe_fatal',
        sqlSkillId: 134,
        skillIconId: 134,
        name: 'Golpe Fatal',
        level: 1,
        reqLevel: 1,
        pointCost: 1,
        category: 'Basic',
        combatMode: 'melee',
        mpCost: 0,
        spCost: 19,
        cooldownSec: 1.8,
        rangeMeters: 2.7,
        damageBase: 162,
        description: 'Estocada rápida de alta probabilidad crítica (19 SP).',
        iconKind: 'dagger',
        accent: '#10b981',
      },
      {
        id: 'agilidad',
        sqlSkillId: 44,
        skillIconId: 44,
        name: 'Agilidad',
        level: 1,
        reqLevel: 3,
        pointCost: 1,
        category: 'Basic',
        combatMode: 'buff',
        mpCost: 30,
        spCost: 5,
        cooldownSec: 7.0,
        rangeMeters: 0,
        damageBase: 0,
        buffAtk: 24,
        buffDef: 14,
        description: 'Reflejos felinos que elevan ataque y evasión (+24 ATK, +14 DEF).',
        iconKind: 'meditate',
        accent: '#2dd4bf',
      },
      {
        id: 'patada_detencion',
        sqlSkillId: 104,
        skillIconId: 104,
        name: 'Patada de Detención',
        level: 1,
        reqLevel: 4,
        pointCost: 2,
        category: 'Combat',
        combatMode: 'melee',
        mpCost: 0,
        spCost: 32,
        cooldownSec: 2.4,
        rangeMeters: 3.0,
        damageBase: 192,
        description: 'Patada veloz que silencia e interrumpe al enemigo (32 SP).',
        iconKind: 'dagger',
        accent: '#34d399',
      },
      {
        id: 'choque_aturdido',
        sqlSkillId: 61,
        skillIconId: 61,
        name: 'Choque Aturdido',
        level: 1,
        reqLevel: 8,
        pointCost: 3,
        category: 'Combat',
        combatMode: 'melee',
        mpCost: 0,
        spCost: 65,
        cooldownSec: 3.4,
        rangeMeters: 2.8,
        damageBase: 245,
        description: 'Golpe sorpresivo que aturde al objetivo (65 SP).',
        iconKind: 'dagger',
        accent: '#facc15',
      },
      {
        id: 'colapso_venenoso',
        sqlSkillId: 79,
        skillIconId: 79,
        name: 'Colapso Venenoso',
        level: 1,
        reqLevel: 17,
        pointCost: 2,
        category: 'Combat',
        combatMode: 'melee',
        mpCost: 0,
        spCost: 85,
        cooldownSec: 4.0,
        rangeMeters: 2.8,
        damageBase: 280,
        description: 'Filo emponzoñado que inflige veneno sostenido (85 SP).',
        iconKind: 'poison',
        accent: '#4ade80',
      },
      {
        id: 'sigilo',
        sqlSkillId: 63,
        skillIconId: 63,
        name: 'Sigilo',
        level: 1,
        reqLevel: 8,
        pointCost: 5,
        category: 'Combat',
        combatMode: 'buff',
        mpCost: 40,
        spCost: 85,
        cooldownSec: 8.0,
        rangeMeters: 0,
        damageBase: 0,
        buffAtk: 34,
        buffDef: 18,
        description: 'Te ocultas en las sombras para potenciar tu emboscada (+34 ATK, +18 DEF).',
        iconKind: 'stealth',
        accent: '#a78bfa',
      },
      {
        id: 'degollador',
        sqlSkillId: 64,
        skillIconId: 64,
        name: 'Degollador',
        level: 1,
        reqLevel: 29,
        pointCost: 4,
        category: 'Special',
        combatMode: 'melee',
        mpCost: 0,
        spCost: 120,
        cooldownSec: 5.5,
        rangeMeters: 3.1,
        damageBase: 350,
        description: 'Corte letal en zona vital de alto daño crítico (120 SP).',
        iconKind: 'frenzy',
        accent: '#e11d48',
      },
      {
        id: 'ataque_grotesco',
        sqlSkillId: 94,
        skillIconId: 94,
        name: 'Ataque Grotesco',
        level: 1,
        reqLevel: 29,
        pointCost: 4,
        category: 'Special',
        combatMode: 'melee',
        mpCost: 30,
        spCost: 140,
        cooldownSec: 6.5,
        rangeMeters: 2.9,
        damageBase: 420,
        description: 'Ejecución sangrienta definitiva de Asesino/Ranger (30 MP / 140 SP).',
        iconKind: 'hellfire',
        accent: '#dc2626',
      },
      portalSkill,
      {
        id: 'daga_fortalecida',
        sqlSkillId: 6,
        skillIconId: 6,
        name: 'Daga Fortalecida',
        level: 1,
        reqLevel: 12,
        pointCost: 2,
        category: 'Passive',
        combatMode: 'buff',
        mpCost: 0,
        spCost: 0,
        cooldownSec: 0,
        rangeMeters: 0,
        damageBase: 0,
        description: 'Pasiva: incrementa la velocidad y potencia con dagas.',
        iconKind: 'dagger',
        accent: '#34d399',
      },
      {
        id: 'esquivo',
        sqlSkillId: 16,
        skillIconId: 16,
        name: 'Esquivo',
        level: 1,
        reqLevel: 10,
        pointCost: 3,
        category: 'Passive',
        combatMode: 'buff',
        mpCost: 0,
        spCost: 0,
        cooldownSec: 0,
        rangeMeters: 0,
        damageBase: 0,
        description: 'Pasiva: aumenta la evasión ante ataques físicos enemigos.',
        iconKind: 'meditate',
        accent: '#2dd4bf',
      },
      {
        id: 'arma_forajido_fortalecida',
        sqlSkillId: 11,
        skillIconId: 11,
        name: 'Arma Fortalecida de Forajido',
        level: 1,
        reqLevel: 5,
        pointCost: 2,
        category: 'Passive',
        combatMode: 'buff',
        mpCost: 0,
        spCost: 0,
        cooldownSec: 0,
        rangeMeters: 0,
        damageBase: 0,
        description: 'Pasiva: mejora el ataque con garras y armas duales.',
        iconKind: 'dagger',
        accent: '#c084fc',
      },
      { ...UPGRADE_BAG_SKILL },
    ];
    return { skills, hotbar: buildHotbar(skills), primaryAttackId: 'estocada_rapida' };
  }

  // 4A. Arquero (Elfa) & 4B. Cazador (Deatheater)
  if (key.includes('archer') || key.includes('arquero') || key.includes('hunter') || key.includes('cazador')) {
    const isFury = key.includes('hunter') || key.includes('cazador') || key.includes('furia');
    const skills: SkillDef[] = [
      {
        id: 'disparo_arco',
        sqlSkillId: 12,
        skillIconId: 12,
        name: isFury ? 'Tiro de Caza' : 'Disparo Preciso',
        level: 1,
        reqLevel: 1,
        pointCost: 1,
        category: 'Basic',
        combatMode: 'arrow',
        mpCost: 0,
        spCost: 0,
        cooldownSec: 0.9,
        rangeMeters: 24,
        damageBase: 76,
        description: `Disparo básico a distancia con arco de ${isFury ? 'Cazador' : 'Arquero'} (0 SP).`,
        iconKind: 'bow',
        accent: isFury ? '#fb7185' : '#4ade80',
      },
      {
        id: 'disparo_perforador',
        sqlSkillId: 45,
        skillIconId: 45,
        name: 'Disparo Perforador',
        level: 1,
        reqLevel: 1,
        pointCost: 2,
        category: 'Combat',
        combatMode: 'arrow',
        mpCost: 0,
        spCost: 45,
        cooldownSec: 2.2,
        rangeMeters: 24,
        damageBase: 185,
        description: 'Saeta perforante de largo alcance que ignora parte de la defensa (45 SP).',
        iconKind: 'pierce_arrow',
        accent: '#22c55e',
      },
      {
        id: 'disparo_lento',
        sqlSkillId: 33,
        skillIconId: 33,
        name: 'Disparo Lento',
        level: 1,
        reqLevel: 3,
        pointCost: 2,
        category: 'Basic',
        combatMode: 'arrow',
        mpCost: 0,
        spCost: 55,
        cooldownSec: 3.0,
        rangeMeters: 24,
        damageBase: 198,
        description: 'Disparo pesado que ralentiza al objetivo enemigo (55 SP).',
        iconKind: 'arrow',
        accent: '#84cc16',
      },
      {
        id: 'largo_alcance',
        sqlSkillId: 46,
        skillIconId: 46,
        name: 'Largo Alcance',
        level: 1,
        reqLevel: 4,
        pointCost: 1,
        category: 'Basic',
        combatMode: 'buff',
        mpCost: 35,
        spCost: 5,
        cooldownSec: 7.5,
        rangeMeters: 0,
        damageBase: 0,
        buffAtk: 32,
        description: 'Mejora la precisión y potencia de disparo (+32 ATK · 35 MP / 5 SP).',
        iconKind: 'meditate',
        accent: '#bef264',
      },
      {
        id: 'disparo_veloz',
        sqlSkillId: 67,
        skillIconId: 67,
        name: 'Disparo Veloz',
        level: 1,
        reqLevel: 8,
        pointCost: 2,
        category: 'Combat',
        combatMode: 'arrow',
        mpCost: 0,
        spCost: 45,
        cooldownSec: 1.8,
        rangeMeters: 24,
        damageBase: 225,
        description: 'Ráfaga instantánea de flechas veloces (45 SP).',
        iconKind: 'arrow',
        accent: '#38bdf8',
      },
      {
        id: 'ojo_toro',
        sqlSkillId: 93,
        skillIconId: 93,
        name: 'Ojo de Toro',
        level: 1,
        reqLevel: 9,
        pointCost: 5,
        category: 'Combat',
        combatMode: 'arrow',
        mpCost: 0,
        spCost: 49,
        cooldownSec: 3.0,
        rangeMeters: 24,
        damageBase: 265,
        description: 'Disparo certero directo al punto débil del enemigo (49 SP).',
        iconKind: 'pierce_arrow',
        accent: '#facc15',
      },
      {
        id: 'disparo_amplio',
        sqlSkillId: 80,
        skillIconId: 80,
        name: 'Disparo Amplio',
        level: 1,
        reqLevel: 10,
        pointCost: 3,
        category: 'Combat',
        combatMode: 'arrow',
        mpCost: 0,
        spCost: 90,
        cooldownSec: 3.2,
        rangeMeters: 24,
        damageBase: 285,
        description: 'Dispara múltiples flechas en abanico contra enemigos (90 SP).',
        iconKind: 'arrow_rain',
        accent: '#fb923c',
      },
      {
        id: 'ataque_absoluto',
        sqlSkillId: 92,
        skillIconId: 92,
        name: 'Ataque Absoluto',
        level: 1,
        reqLevel: 22,
        pointCost: 7,
        category: 'Special',
        combatMode: 'arrow',
        mpCost: 0,
        spCost: 150,
        cooldownSec: 6.8,
        rangeMeters: 24,
        damageBase: 415,
        description: 'Saeta definitiva de daño devastador a distancia (150 SP).',
        iconKind: 'arrow_rain',
        accent: '#ef4444',
      },
      {
        id: 'bombardeo_flechas',
        sqlSkillId: 353,
        skillIconId: 1059,
        name: 'Bombardeo con Flechas',
        level: 1,
        reqLevel: 36,
        pointCost: 4,
        category: 'Special',
        combatMode: 'arrow',
        mpCost: 45,
        spCost: 165,
        cooldownSec: 6.5,
        rangeMeters: 25,
        damageBase: 460,
        description: 'Lluvia explosiva de flechas sobre la zona objetivo (45 MP / 165 SP).',
        iconKind: 'arrow_rain',
        accent: '#f97316',
      },
      portalSkill,
      {
        id: 'maestria_arcos',
        sqlSkillId: 22,
        skillIconId: 22,
        name: 'Maestría en Arcos',
        level: 1,
        reqLevel: 14,
        pointCost: 3,
        category: 'Passive',
        combatMode: 'buff',
        mpCost: 0,
        spCost: 0,
        cooldownSec: 0,
        rangeMeters: 0,
        damageBase: 0,
        description: 'Pasiva: eleva el poder de ataque al usar arcos y ballestas.',
        iconKind: 'bow',
        accent: '#4ade80',
      },
      {
        id: 'maestria_proyectiles',
        sqlSkillId: 23,
        skillIconId: 23,
        name: 'Maestría en Proyectiles',
        level: 1,
        reqLevel: 14,
        pointCost: 3,
        category: 'Passive',
        combatMode: 'buff',
        mpCost: 0,
        spCost: 0,
        cooldownSec: 0,
        rangeMeters: 0,
        damageBase: 0,
        description: 'Pasiva: aumenta la velocidad y precisión de proyectiles.',
        iconKind: 'pierce_arrow',
        accent: '#facc15',
      },
      {
        id: 'arco_fortalecido',
        sqlSkillId: 12,
        skillIconId: 12,
        name: 'Arco Fortalecido',
        level: 1,
        reqLevel: 5,
        pointCost: 2,
        category: 'Passive',
        combatMode: 'buff',
        mpCost: 0,
        spCost: 0,
        cooldownSec: 0,
        rangeMeters: 0,
        damageBase: 0,
        description: 'Pasiva: incrementa el daño base de los ataques con arco.',
        iconKind: 'bow',
        accent: '#86efac',
      },
      { ...UPGRADE_BAG_SKILL },
    ];
    return { skills, hotbar: buildHotbar(skills), primaryAttackId: 'disparo_arco' };
  }

  // 5A. Curandero (Humano) & 5B. Oráculo (Vail)
  if (
    key.includes('healer') ||
    key.includes('curandero') ||
    key.includes('priest') ||
    key.includes('sacerdote') ||
    key.includes('oracle') ||
    key.includes('oráculo') ||
    key.includes('oraculo')
  ) {
    const isFury = key.includes('oracle') || key.includes('oráculo') || key.includes('oraculo') || key.includes('furia');
    const skills: SkillDef[] = [
      {
        id: 'luz_castigadora',
        sqlSkillId: 29,
        skillIconId: 29,
        name: isFury ? 'Orbe Lunar' : 'Luz Castigadora',
        level: 1,
        reqLevel: 1,
        pointCost: 1,
        category: 'Basic',
        combatMode: 'magic',
        mpCost: 0,
        spCost: 0,
        cooldownSec: 1.0,
        rangeMeters: 27,
        damageBase: 70,
        description: isFury
          ? 'Conjuro básico a distancia de energía lunar (0 MP).'
          : 'Conjuro básico a distancia de luz sagrada (0 MP).',
        iconKind: isFury ? 'dark_orb' : 'staff',
        accent: isFury ? '#e879f9' : '#fde047',
      },
      {
        id: 'curacion',
        sqlSkillId: 102,
        skillIconId: 102,
        name: 'Curación',
        level: 1,
        reqLevel: 2,
        pointCost: 1,
        category: 'Combat',
        combatMode: 'heal',
        mpCost: 40,
        spCost: 0,
        cooldownSec: 2.0,
        rangeMeters: 30,
        damageBase: 0,
        healAmount: 260,
        description: 'Restaura inmediatamente +260 HP (40 MP).',
        iconKind: 'heal',
        accent: '#4ade80',
      },
      {
        id: 'auto_curacion',
        sqlSkillId: 144,
        skillIconId: 144,
        name: 'Auto-curación',
        level: 1,
        reqLevel: 4,
        pointCost: 2,
        category: 'Combat',
        combatMode: 'heal',
        mpCost: 55,
        spCost: 30,
        cooldownSec: 2.5,
        rangeMeters: 0,
        damageBase: 0,
        healAmount: 360,
        description: 'Sanación personal rápida (+360 HP · 55 MP / 30 SP).',
        iconKind: 'heal',
        accent: '#34d399',
      },
      {
        id: 'flecha_hielo',
        sqlSkillId: 37,
        skillIconId: 37,
        name: 'Flecha de Hielo',
        level: 1,
        reqLevel: 3,
        pointCost: 2,
        category: 'Basic',
        combatMode: 'magic',
        mpCost: 65,
        spCost: 0,
        cooldownSec: 2.2,
        rangeMeters: 27,
        damageBase: 192,
        description: 'Saeta glacial de agua que ralentiza al enemigo (65 MP).',
        iconKind: 'ice',
        accent: '#67e8f9',
      },
      {
        id: 'protector_magico',
        sqlSkillId: 54,
        skillIconId: 54,
        name: 'Protector Mágico',
        level: 1,
        reqLevel: 4,
        pointCost: 2,
        category: 'Combat',
        combatMode: 'buff',
        mpCost: 60,
        spCost: 0,
        cooldownSec: 7.5,
        rangeMeters: 0,
        damageBase: 0,
        buffDef: 36,
        description: 'Velo protector mágico (+36 DEF · 60 MP).',
        iconKind: 'shield',
        accent: '#38bdf8',
      },
      {
        id: 'plegaria_curacion',
        sqlSkillId: 168,
        skillIconId: 168,
        name: 'Plegaria de Curación',
        level: 1,
        reqLevel: 10,
        pointCost: 2,
        category: 'Combat',
        combatMode: 'heal',
        mpCost: 110,
        spCost: 0,
        cooldownSec: 3.8,
        rangeMeters: 30,
        damageBase: 0,
        healAmount: 540,
        description: 'Oración curativa de alta potencia (+540 HP · 110 MP).',
        iconKind: 'miracle',
        accent: '#22d3ee',
      },
      {
        id: 'impacto_elemental',
        sqlSkillId: 72,
        skillIconId: 72,
        name: 'Impacto Elemental',
        level: 1,
        reqLevel: 28,
        pointCost: 3,
        category: 'Combat',
        combatMode: 'magic',
        mpCost: 140,
        spCost: 0,
        cooldownSec: 3.6,
        rangeMeters: 24,
        damageBase: 325,
        description: 'Descarga elemental devastadora sobre el objetivo (140 MP).',
        iconKind: 'lightning',
        accent: isFury ? '#c084fc' : '#facc15',
      },
      {
        id: 'curacion_grupo',
        sqlSkillId: 325,
        skillIconId: 1030,
        name: 'Curación de Grupo',
        level: 1,
        reqLevel: 33,
        pointCost: 3,
        category: 'Special',
        combatMode: 'heal',
        mpCost: 160,
        spCost: 0,
        cooldownSec: 5.5,
        rangeMeters: 0,
        damageBase: 0,
        healAmount: 850,
        description: 'Restauración sagrada suprema (+850 HP · 160 MP).',
        iconKind: 'miracle',
        accent: '#f472b6',
      },
      portalSkill,
      {
        id: 'entrenamiento_mana',
        sqlSkillId: 14,
        skillIconId: 14,
        name: 'Entrenamiento Maná',
        level: 1,
        reqLevel: 1,
        pointCost: 2,
        category: 'Passive',
        combatMode: 'buff',
        mpCost: 0,
        spCost: 0,
        cooldownSec: 0,
        rangeMeters: 0,
        damageBase: 0,
        description: 'Pasiva: incrementa la capacidad máxima de MP.',
        iconKind: 'meditate',
        accent: '#86efac',
      },
      {
        id: 'relajacuerpos',
        sqlSkillId: 32,
        skillIconId: 32,
        name: 'Relajacuerpos',
        level: 1,
        reqLevel: 6,
        pointCost: 1,
        category: 'Passive',
        combatMode: 'buff',
        mpCost: 0,
        spCost: 0,
        cooldownSec: 0,
        rangeMeters: 0,
        damageBase: 0,
        description: 'Pasiva: regenera MP y salud de manera constante.',
        iconKind: 'heal',
        accent: '#67e8f9',
      },
      {
        id: 'potenciacion_baculo',
        sqlSkillId: 365,
        skillIconId: 1062,
        name: 'Potenciación de Báculo',
        level: 1,
        reqLevel: 5,
        pointCost: 2,
        category: 'Passive',
        combatMode: 'buff',
        mpCost: 0,
        spCost: 0,
        cooldownSec: 0,
        rangeMeters: 0,
        damageBase: 0,
        description: 'Pasiva: potencia el efecto de báculos sagrados.',
        iconKind: 'staff',
        accent: '#fde047',
      },
      { ...UPGRADE_BAG_SKILL },
    ];
    return { skills, hotbar: buildHotbar(skills), primaryAttackId: 'luz_castigadora' };
  }

  // 6A. Pagano (Vail — Unión de la Furia)
  if (key.includes('pagan') || key.includes('pagano')) {
    const skills: SkillDef[] = [
      {
        id: 'orbe_abismo',
        sqlSkillId: 29,
        skillIconId: 29,
        name: 'Flecha Mágica',
        level: 1,
        reqLevel: 1,
        pointCost: 1,
        category: 'Basic',
        combatMode: 'magic',
        mpCost: 0,
        spCost: 0,
        cooldownSec: 1.0,
        rangeMeters: 27,
        damageBase: 76,
        description: 'Conjuro básico a distancia de Pagano Vail (0 MP).',
        iconKind: 'dark_orb',
        accent: '#c084fc',
      },
      {
        id: 'bola_fuego',
        sqlSkillId: 34,
        skillIconId: 34,
        name: 'Bola de Fuego',
        level: 1,
        reqLevel: 3,
        pointCost: 2,
        category: 'Basic',
        combatMode: 'magic',
        mpCost: 48,
        spCost: 0,
        cooldownSec: 1.8,
        rangeMeters: 27,
        damageBase: 168,
        description: 'Proyectil de fuego oscuro de largo alcance (48 MP).',
        iconKind: 'fire',
        accent: '#f43f5e',
      },
      {
        id: 'raices_magicas',
        sqlSkillId: 35,
        skillIconId: 35,
        name: 'Raíces Mágicas',
        level: 1,
        reqLevel: 3,
        pointCost: 2,
        category: 'Basic',
        combatMode: 'magic',
        mpCost: 48,
        spCost: 0,
        cooldownSec: 2.0,
        rangeMeters: 27,
        damageBase: 148,
        description: 'Atadura terrenal oscura sobre el objetivo (48 MP).',
        iconKind: 'ice',
        accent: '#a855f7',
      },
      {
        id: 'rayo_sonico',
        sqlSkillId: 36,
        skillIconId: 36,
        name: 'Rayo Sónico',
        level: 1,
        reqLevel: 3,
        pointCost: 2,
        category: 'Combat',
        combatMode: 'magic',
        mpCost: 52,
        spCost: 0,
        cooldownSec: 2.2,
        rangeMeters: 27,
        damageBase: 180,
        description: 'Descarga de vacío sónico sobre el objetivo (52 MP).',
        iconKind: 'lightning',
        accent: '#e879f9',
      },
      {
        id: 'espina_fuego',
        sqlSkillId: 47,
        skillIconId: 47,
        name: 'Espina de Fuego',
        level: 1,
        reqLevel: 4,
        pointCost: 2,
        category: 'Combat',
        combatMode: 'magic',
        mpCost: 60,
        spCost: 0,
        cooldownSec: 2.6,
        rangeMeters: 22,
        damageBase: 215,
        description: 'Fuego oscuro concentrado de alto daño mágico (60 MP).',
        iconKind: 'fire',
        accent: '#fb7185',
      },
      {
        id: 'tormenta',
        sqlSkillId: 52,
        skillIconId: 52,
        name: 'Tormenta',
        level: 1,
        reqLevel: 8,
        pointCost: 2,
        category: 'Combat',
        combatMode: 'magic',
        mpCost: 75,
        spCost: 0,
        cooldownSec: 3.4,
        rangeMeters: 24,
        damageBase: 252,
        description: 'Invoca una tormenta oscura eléctrica devastadora (75 MP).',
        iconKind: 'lightning',
        accent: '#c084fc',
      },
      {
        id: 'impacto_meteoro',
        sqlSkillId: 68,
        skillIconId: 68,
        name: 'Impacto de Meteoro',
        level: 1,
        reqLevel: 16,
        pointCost: 3,
        category: 'Combat',
        combatMode: 'magic',
        mpCost: 110,
        spCost: 0,
        cooldownSec: 4.5,
        rangeMeters: 24,
        damageBase: 325,
        description: 'Meteoro abisal devastador desde el cielo (110 MP).',
        iconKind: 'hellfire',
        accent: '#f43f5e',
      },
      {
        id: 'fuego_infernal',
        sqlSkillId: 82,
        skillIconId: 82,
        name: 'Fuego Infernal',
        level: 1,
        reqLevel: 28,
        pointCost: 4,
        category: 'Special',
        combatMode: 'magic',
        mpCost: 155,
        spCost: 0,
        cooldownSec: 6.5,
        rangeMeters: 24,
        damageBase: 420,
        description: 'Cataclismo ígneo oscuro de máximo poder (155 MP).',
        iconKind: 'hellfire',
        accent: '#e11d48',
      },
      {
        id: 'protector_corporal',
        sqlSkillId: 132,
        skillIconId: 132,
        name: 'Protector Corporal',
        level: 1,
        reqLevel: 2,
        pointCost: 2,
        category: 'Basic',
        combatMode: 'buff',
        mpCost: 40,
        spCost: 0,
        cooldownSec: 7.5,
        rangeMeters: 0,
        damageBase: 0,
        buffDef: 24,
        description: 'Barrera sombría protectora (+24 DEF · 40 MP).',
        iconKind: 'shield',
        accent: '#a855f7',
      },
      portalSkill,
      {
        id: 'entrenamiento_mana',
        sqlSkillId: 14,
        skillIconId: 14,
        name: 'Entrenamiento Maná',
        level: 1,
        reqLevel: 1,
        pointCost: 2,
        category: 'Passive',
        combatMode: 'buff',
        mpCost: 0,
        spCost: 0,
        cooldownSec: 0,
        rangeMeters: 0,
        damageBase: 0,
        description: 'Pasiva: aumenta la reserva máxima de MP oscuro.',
        iconKind: 'meditate',
        accent: '#c084fc',
      },
      {
        id: 'potenciacion_baculo',
        sqlSkillId: 365,
        skillIconId: 1062,
        name: 'Potenciación de Báculo',
        level: 1,
        reqLevel: 5,
        pointCost: 2,
        category: 'Passive',
        combatMode: 'buff',
        mpCost: 0,
        spCost: 0,
        cooldownSec: 0,
        rangeMeters: 0,
        damageBase: 0,
        description: 'Pasiva: incrementa el daño mágico con báculos.',
        iconKind: 'dark_orb',
        accent: '#f43f5e',
      },
      {
        id: 'relajacuerpos',
        sqlSkillId: 32,
        skillIconId: 32,
        name: 'Relajacuerpos',
        level: 1,
        reqLevel: 6,
        pointCost: 1,
        category: 'Passive',
        combatMode: 'buff',
        mpCost: 0,
        spCost: 0,
        cooldownSec: 0,
        rangeMeters: 0,
        damageBase: 0,
        description: 'Pasiva: regenera MP y HP continuamente.',
        iconKind: 'meditate',
        accent: '#e879f9',
      },
      { ...UPGRADE_BAG_SKILL },
    ];
    return { skills, hotbar: buildHotbar(skills), primaryAttackId: 'orbe_abismo' };
  }

  // 6B. Default: Mago (Elfo — Alianza de la Luz)
  return {
    skills: INITIAL_SKILLS,
    hotbar: buildHotbar(INITIAL_SKILLS),
    primaryAttackId: 'basic_magic',
  };
}

export const MALL_ITEMS: MallItem[] = [
  // POPULAR (ProductList.sql auténtico)
  {
    id: 'pildora_peq',
    itemId: 44213,
    name: 'Píldora Pequeña Removedora (x255)',
    price: 0,
    tab: 'Popular',
    reqNote: '( Nivel )',
    description: 'Restaura puntos de estadística básicos (ProductCode: TY1_0003).',
    iconKind: 'pill',
    spriteSheet: 'icon_somo',
    spriteCell: 22,
    accent: '#df6b6b',
  },
  {
    id: 'brebaje_tirofijo',
    itemId: 100010,
    name: 'Brebaje Tirofijo (x255)',
    price: 0,
    tab: 'Popular',
    description: 'Aumenta la probabilidad de impacto crítico (TY1_0011).',
    iconKind: 'potion_red',
    spriteSheet: 'icon_somo2',
    spriteCell: 37,
    accent: '#ef4444',
  },
  {
    id: 'brebaje_defensa',
    itemId: 100062,
    name: 'Brebaje Defensa XT (x255)',
    price: 0,
    tab: 'Popular',
    description: 'Incrementa la defensa física durante 1 hora (TY1_0015).',
    iconKind: 'potion_purple',
    spriteSheet: 'icon_somo2',
    spriteCell: 5,
    accent: '#9f6cff',
  },
  {
    id: 'brebaje_golpe',
    itemId: 100061,
    name: 'Brebaje Golpe Limpio XT (x255)',
    price: 0,
    tab: 'Popular',
    description: 'Potencia el ataque cuerpo a cuerpo (TY1_0016).',
    iconKind: 'potion_green',
    spriteSheet: 'icon_somo2',
    spriteCell: 4,
    accent: '#4ade80',
  },
  {
    id: 'gran_pildora',
    itemId: 44214,
    name: 'Gran Píldora Removedora EX (x255)',
    price: 0,
    tab: 'Popular',
    reqNote: '( Nivel )',
    description: 'Reasigna estadísticas avanzadas al instante (TY1_0004).',
    iconKind: 'coin',
    spriteSheet: 'icon_somo',
    spriteCell: 23,
    accent: '#eab308',
  },
  {
    id: 'brebaje_conc',
    itemId: 100013,
    name: 'Brebaje de Concentración (x255)',
    price: 0,
    tab: 'Popular',
    description: 'Mejora la precisión de hechizos y golpes (TY1_0012).',
    iconKind: 'potion_purple',
    spriteSheet: 'icon_somo2',
    spriteCell: 34,
    accent: '#b07cff',
  },
  {
    id: 'cura_perfecta',
    itemId: 25234,
    name: 'Cura Perfecta (x100)',
    price: 5000,
    tab: 'Popular',
    description: 'Pergamino Cura Perfecta — Restaura HP/MP/SP al instante (TY1_0017).',
    iconKind: 'potion_red',
    spriteSheet: 'icon_somo',
    spriteCell: 55,
    accent: '#f43f5e',
  },
  {
    id: 'runa_batalla',
    itemId: 100253,
    name: 'Runa de Batalla 1h + 1000 Etines',
    price: 1000,
    tab: 'Popular',
    description: 'Runa de batalla oficial del servidor (TY3_CS_0009).',
    iconKind: 'amulet',
    spriteSheet: 'icon_somo2',
    spriteCell: 149,
    accent: '#f59e0b',
  },
  {
    id: 'recreation_perfecta',
    itemId: 100202,
    name: 'Recreación Perfecta',
    price: 20000,
    tab: 'Popular',
    description: 'Runa de recreación perfecta para equipo Diosa/Épico (TY2_UP_0004).',
    iconKind: 'amulet',
    spriteSheet: 'icon_somo2',
    spriteCell: 251,
    accent: '#38bdf8',
  },
  {
    id: 'anillo_fenix',
    itemId: 37072,
    name: 'Anillo Fénix',
    price: 5000,
    tab: 'Popular',
    description: 'Accesorio legendario de Shaiya Dragon (TY3_CS_0010).',
    iconKind: 'amulet',
    spriteSheet: '37',
    spriteCell: 14,
    accent: '#fb923c',
  },
  {
    id: 'intocables_lv3',
    itemId: 44101,
    name: 'Pócima Intocable Lv3 (x100)',
    price: 5000,
    tab: 'Popular',
    description: 'Otorga inmunidad temporal en PvP y caza (TY1_0018).',
    iconKind: 'potion_purple',
    spriteSheet: 'icon_somo',
    spriteCell: 24,
    accent: '#a855f7',
  },
  {
    id: 'cambia_faction',
    itemId: 44127,
    name: 'Cambia Facción Simple',
    price: 5000,
    tab: 'Popular',
    description: 'Permite cambiar entre Alianza de la Luz y Unión de la Furia (TY3_CS_0015).',
    iconKind: 'coin',
    spriteSheet: 'icon_somo',
    spriteCell: 136,
    accent: '#facc15',
  },

  // ESSENTIALS
  {
    id: 'brebaje_franco',
    itemId: 100011,
    name: 'Brebaje Francoatirador (x255)',
    price: 0,
    tab: 'Essentials',
    description: 'Aumenta alcance y daño a distancia (TY1_0013).',
    iconKind: 'potion_purple',
    spriteSheet: 'icon_somo2',
    spriteCell: 35,
    accent: '#c084fc',
  },
  {
    id: 'brebaje_veloz',
    itemId: 100008,
    name: 'Brebaje Veloz (x255)',
    price: 0,
    tab: 'Essentials',
    description: 'Aumenta la velocidad de movimiento (TY1_0010).',
    iconKind: 'boots',
    spriteSheet: 'icon_somo2',
    spriteCell: 32,
    accent: '#d4a94d',
  },
  {
    id: 'pocima_etain',
    itemId: 100001,
    name: 'Pócima Etain (x255)',
    price: 0,
    tab: 'Essentials',
    description: 'Restaura HP, MP y SP completamente (TY3_CS_0007).',
    iconKind: 'potion_red',
    spriteSheet: 'icon_somo2',
    spriteCell: 22,
    accent: '#fb7185',
  },
  {
    id: 'runa_resucitadora',
    itemId: 100067,
    name: 'Runa Resucitadora de Amigo (x255)',
    price: 0,
    tab: 'Essentials',
    description: 'Revive instantáneamente sin pérdida de EXP (TY3_CS_0006).',
    iconKind: 'amulet',
    spriteSheet: 'icon_somo2',
    spriteCell: 74,
    accent: '#fde047',
  },
  {
    id: 'runa_movimiento',
    itemId: 100046,
    name: 'Runa Movimiento y Bodega (x255)',
    price: 0,
    tab: 'Essentials',
    description: 'Acceso directo a bodega y teletransporte rápido (TY3_CS_0002).',
    iconKind: 'amulet',
    spriteSheet: 'icon_somo2',
    spriteCell: 11,
    accent: '#60a5fa',
  },
  {
    id: 'amuleto_suerte',
    itemId: 100139,
    name: 'Amuleto de Suerte (x255)',
    price: 0,
    tab: 'Essentials',
    description: 'Evita la pérdida de objetos al caer en batalla (TY1_0008).',
    iconKind: 'amulet',
    spriteSheet: 'icon_somo2',
    spriteCell: 57,
    accent: '#f87171',
  },

  // BUFFS
  {
    id: 'brebaje_maestria',
    itemId: 100009,
    name: 'Brebaje Maestría de Armas (x255)',
    price: 0,
    tab: 'Buffs',
    description: 'Multiplica la maestría de ataque físico (TY1_0009).',
    iconKind: 'potion_purple',
    spriteSheet: 'icon_somo2',
    spriteCell: 33,
    accent: '#d946ef',
  },
  {
    id: 'brebaje_hechiceria',
    itemId: 100063,
    name: 'Brebaje Hechicería XT (x255)',
    price: 0,
    tab: 'Buffs',
    description: 'Aumenta el daño mágico en +45 durante 1 hora (TY1_0014).',
    iconKind: 'potion_red',
    spriteSheet: 'icon_somo2',
    spriteCell: 6,
    accent: '#fb7185',
  },
  {
    id: 'martillo_gm',
    itemId: 100234,
    name: 'Martillo GM Enlazador (x255)',
    price: 0,
    tab: 'Buffs',
    description: 'Asegura el enlace de lapislázulis en equipo (TY1_0006).',
    iconKind: 'hammer',
    spriteSheet: 'icon_somo2',
    spriteCell: 14,
    accent: '#60a5fa',
  },
  {
    id: 'gm_martillo_extraccion',
    itemId: 44237,
    name: 'GM Martillo de Extracción',
    price: 250,
    tab: 'Buffs',
    description: 'Extrae lapislázulis sin riesgo de ruptura (TY3_CS_0014).',
    iconKind: 'hammer',
    spriteSheet: 'icon_somo',
    spriteCell: 62,
    accent: '#38bdf8',
  },
  {
    id: 'lapisia_poderosa',
    itemId: 95002,
    name: 'Lapisia Poderosa (x255)',
    price: 0,
    tab: 'Buffs',
    description: 'Mejora el encantamiento de armas en el Herrero (TY2_UP_0002).',
    iconKind: 'amulet',
    spriteSheet: 'icon_rapis',
    spriteCell: 72,
    accent: '#f97316',
  },
  {
    id: 'lapisia_defensa',
    itemId: 95007,
    name: 'Lapisia de Defensa (x255)',
    price: 0,
    tab: 'Buffs',
    description: 'Mejora el encantamiento de armaduras (TY2_UP_0003).',
    iconKind: 'amulet',
    spriteSheet: 'icon_rapis',
    spriteCell: 73,
    accent: '#38bdf8',
  },

  // PACKAGES (ProductList.sql Sets & Paquetes)
  {
    id: 'paquete_30_dias',
    itemId: 100077,
    name: 'Paquete 30 Días',
    price: 0,
    tab: 'Packages',
    description: 'Resurrección continua, bodega portátil y bonus de EXP (TY1_0001).',
    iconKind: 'coin',
    spriteSheet: 'icon_somo2',
    spriteCell: 72,
    accent: '#f59e0b',
  },
  {
    id: 'set_adamas_ld',
    itemId: 17046,
    name: 'Set Adamas Diosa L/D',
    price: 20000,
    tab: 'Packages',
    description: 'Armadura Adamas Dragon de 4 piezas (Luchador/Defensor · TY6_PET_0010).',
    iconKind: 'amulet',
    spriteSheet: '17',
    spriteCell: 9,
    accent: '#cbd5e1',
  },
  {
    id: 'set_piton_ra',
    itemId: 17131,
    name: 'Set Pitón Diosa R/A',
    price: 20000,
    tab: 'Packages',
    description: 'Armadura Dragon Diosa de 4 piezas (Ranger/Arquero · TY6_PET_0011).',
    iconKind: 'amulet',
    spriteSheet: '17',
    spriteCell: 10,
    accent: '#4ade80',
  },
  {
    id: 'set_anor_mp',
    itemId: 17216,
    name: 'Set Anor Diosa M/P',
    price: 20000,
    tab: 'Packages',
    description: 'Armadura Anor Diosa de 4 piezas (Mago/Curandero · TY6_PET_0012).',
    iconKind: 'amulet',
    spriteSheet: '17',
    spriteCell: 11,
    accent: '#c084fc',
  },
  {
    id: 'set_adamas_wg',
    itemId: 32046,
    name: 'Set Adamas Diosa W/G',
    price: 20000,
    tab: 'Packages',
    description: 'Protector Adamas Diosa de 4 piezas (Guerrero/Guardián · TY6_PET_0013).',
    iconKind: 'amulet',
    spriteSheet: '32',
    spriteCell: 9,
    accent: '#ef4444',
  },
  {
    id: 'set_ermitano_po',
    itemId: 32216,
    name: 'Set Ermitaño Diosa P/O',
    price: 20000,
    tab: 'Packages',
    description: 'Protector Ermitaño Diosa de 4 piezas (Pagano/Oráculo · TY6_PET_0015).',
    iconKind: 'amulet',
    spriteSheet: '32',
    spriteCell: 11,
    accent: '#a855f7',
  },

  // COSTUMES & WINGS (Alitas & Trajes reales con vista previa 3D)
  {
    id: 'mall_wings_angel',
    itemId: 121001,
    name: 'Alas de Ángeles',
    price: 0,
    tab: 'Wings',
    description: 'Alas radiantes doradas y blancas equipables en tu espalda (TY6_PET_0005).',
    iconKind: 'amulet',
    spriteSheet: 'icon_Wing',
    spriteCell: 0,
    accent: '#fef08a',
    itemKind: 'wings',
    wingsId: 'wings_angel',
  },
  {
    id: 'mall_wings_demon',
    itemId: 121004,
    name: 'Alas de Demonios',
    price: 0,
    tab: 'Wings',
    description: 'Alas oscuras carmesí de la Unión de la Furia.',
    iconKind: 'amulet',
    spriteSheet: 'icon_Wing',
    spriteCell: 3,
    accent: '#ef4444',
    itemKind: 'wings',
    wingsId: 'wings_demon',
  },
  {
    id: 'mall_wings_fairy',
    itemId: 121002,
    name: 'Alas de Ilusión Etain',
    price: 0,
    tab: 'Wings',
    description: 'Alas luminiscentes turquesa de los bosques de Teos.',
    iconKind: 'amulet',
    spriteSheet: 'icon_Wing',
    spriteCell: 1,
    accent: '#22d3ee',
    itemKind: 'wings',
    wingsId: 'wings_fairy',
  },
  {
    id: 'mall_wings_phoenix',
    itemId: 121013,
    name: 'Alas Dragón Imperial',
    price: 0,
    tab: 'Wings',
    description: 'Alas reales de dragón dorado y fuego imperial (TY6_PET_0017).',
    iconKind: 'amulet',
    spriteSheet: 'icon_Wing',
    spriteCell: 11,
    accent: '#f97316',
    itemKind: 'wings',
    wingsId: 'wings_phoenix',
  },
  {
    id: 'mall_wings_white',
    itemId: 121005,
    name: 'Alas de Superviviente',
    price: 0,
    tab: 'Wings',
    description: 'Alas blancas emplumadas de élite (TY6_PET_0005).',
    iconKind: 'amulet',
    spriteSheet: 'icon_Wing',
    spriteCell: 4,
    accent: '#f8fafc',
    itemKind: 'wings',
    wingsId: 'wings_white',
  },
  {
    id: 'mall_costume_paladin',
    itemId: 150106,
    name: 'Traje Real de Apulune',
    price: 0,
    tab: 'Costumes',
    description: 'Atuendo ceremonial dorado con aura sagrada de Luz (TY5_EP_LI60_04).',
    iconKind: 'boots',
    spriteSheet: 'icon_DualLayer',
    spriteCell: 15,
    accent: '#facc15',
    itemKind: 'costume',
    costumeId: 'costume_paladin',
  },
  {
    id: 'mall_costume_shadow',
    itemId: 150012,
    name: 'Traje Asesino Sombrío',
    price: 0,
    tab: 'Costumes',
    description: 'Vestimenta nocturna violeta oscuro con halo sombrío.',
    iconKind: 'boots',
    spriteSheet: 'icon_DualLayer',
    spriteCell: 4,
    accent: '#a855f7',
    itemKind: 'costume',
    costumeId: 'costume_shadow',
  },
  {
    id: 'mall_costume_infernal',
    itemId: 150079,
    name: 'Traje Señor Infernal',
    price: 0,
    tab: 'Costumes',
    description: 'Armadura ceremonial carmesí con aura ardiente.',
    iconKind: 'boots',
    spriteSheet: 'icon_DualLayer',
    spriteCell: 8,
    accent: '#dc2626',
    itemKind: 'costume',
    costumeId: 'costume_infernal',
  },
  {
    id: 'mall_costume_frost',
    itemId: 150011,
    name: 'Traje Arcano Glacial',
    price: 0,
    tab: 'Costumes',
    description: 'Atuendo azul hielo con halo escarchado.',
    iconKind: 'boots',
    spriteSheet: 'icon_DualLayer',
    spriteCell: 3,
    accent: '#38bdf8',
    itemKind: 'costume',
    costumeId: 'costume_frost',
  },

  // PETS (Modelos reales CHR1 de Shaiya data game / mobs_v77)
  {
    id: 'mall_pet_fairy',
    itemId: 120001,
    name: 'Pet: Hada Pixie Etain',
    price: 0,
    tab: 'Pets',
    description: 'Hada alada flotante original de Teos que te acompaña en combate.',
    iconKind: 'coin',
    spriteSheet: 'icon_pet',
    spriteCell: 0,
    accent: '#22d3ee',
    itemKind: 'pet',
    petId: 'pet_fairy',
  },
  {
    id: 'mall_pet_phoenix',
    itemId: 120022,
    name: 'Pet: MK-1 Alado Imperial',
    price: 0,
    tab: 'Pets',
    description: 'Mascota voladora acorazada original de data game (TY6_PET_0016).',
    iconKind: 'coin',
    spriteSheet: 'icon_pet',
    spriteCell: 6,
    accent: '#fb923c',
    itemKind: 'pet',
    petId: 'pet_phoenix',
  },
  {
    id: 'mall_pet_wolf',
    itemId: 120013,
    name: 'Pet: Lobo Guardián',
    price: 0,
    tab: 'Pets',
    description: 'Lobo fiel de Bosque Ráfaga con animaciones originales (TY6_PET_0004).',
    iconKind: 'coin',
    spriteSheet: 'icon_pet',
    spriteCell: 3,
    accent: '#94a3b8',
    itemKind: 'pet',
    petId: 'pet_wolf',
  },
  {
    id: 'mall_pet_dragon',
    itemId: 120093,
    name: 'Pet: Cría de Dragón Alado',
    price: 0,
    tab: 'Pets',
    description: 'Dragón alado juvenil que sobrevuela junto a tu personaje (TY6_PET_0018).',
    iconKind: 'coin',
    spriteSheet: 'icon_pet',
    spriteCell: 87,
    accent: '#c084fc',
    itemKind: 'pet',
    petId: 'pet_dragon',
  },
  {
    id: 'mall_pet_panda',
    itemId: 120029,
    name: 'Pet: Oso Panda',
    price: 0,
    tab: 'Pets',
    description: 'Panda guerrero original de Shaiya (TY6_PET_0004).',
    iconKind: 'coin',
    spriteSheet: 'icon_pet',
    spriteCell: 12,
    accent: '#e2e8f0',
    itemKind: 'pet',
    petId: 'pet_panda',
  },

  // MONTURAS (Modelos reales Vehicle CHR1 de data game)
  {
    id: 'mall_mount_horse',
    itemId: 42001,
    name: 'Piedra Invoca Caballos',
    price: 0,
    tab: 'Mounts',
    description: 'Caballo de guerra clásico de la Alianza de la Luz (+65% velocidad).',
    iconKind: 'boots',
    spriteSheet: 'icon_somo',
    spriteCell: 98,
    accent: '#fde047',
    itemKind: 'mount',
    mountId: 'mount_horse',
  },
  {
    id: 'mall_mount_unicorn',
    itemId: 42021,
    name: 'Piedra Invoca Unicornio',
    price: 0,
    tab: 'Mounts',
    description: 'Unicornio real blindado de Teos (+70% velocidad · TY6_PET_0006).',
    iconKind: 'boots',
    spriteSheet: 'icon_somo',
    spriteCell: 100,
    accent: '#e2e8f0',
    itemKind: 'mount',
    mountId: 'mount_unicorn',
  },
  {
    id: 'mall_mount_wolf',
    itemId: 42008,
    name: 'Piedra Invoca Huargo Armado',
    price: 0,
    tab: 'Mounts',
    description: 'Bestia huargo de guerra acorazada (+68% velocidad).',
    iconKind: 'boots',
    spriteSheet: 'icon_somo',
    spriteCell: 100,
    accent: '#7dd3fc',
    itemKind: 'mount',
    mountId: 'mount_wolf',
  },
  {
    id: 'mall_mount_panther',
    itemId: 42004,
    name: 'Piedra Invoca Leopardo Negro',
    price: 0,
    tab: 'Mounts',
    description: 'Pantera sombría de la Unión de la Furia (+70% velocidad).',
    iconKind: 'boots',
    spriteSheet: 'icon_somo',
    spriteCell: 101,
    accent: '#a855f7',
    itemKind: 'mount',
    mountId: 'mount_panther',
  },
  {
    id: 'mall_mount_dragon',
    itemId: 42024,
    name: 'Dragón Dos Cabezas Armado',
    price: 0,
    tab: 'Mounts',
    description: 'Dragón acorazado de guerra de Furia (+75% velocidad · TY6_PET_0006).',
    iconKind: 'boots',
    spriteSheet: 'icon_somo',
    spriteCell: 99,
    accent: '#ef4444',
    itemKind: 'mount',
    mountId: 'mount_dragon',
  },
  {
    id: 'mall_mount_dragon_wing',
    itemId: 42190,
    name: 'Montura Dragón con Rayos',
    price: 0,
    tab: 'Mounts',
    description: 'Gran dragón alado imperial de energía eléctrica (+78% velocidad).',
    iconKind: 'boots',
    spriteSheet: 'icon_somo',
    spriteCell: 99,
    accent: '#f59e0b',
    itemKind: 'mount',
    mountId: 'mount_dragon_wing',
  },
  ...EXTRA_COSMETIC_MALL_ITEMS,
];

// Merge all 109 authentic server ProductList.sql entries seamlessly with the 3D cosmetic catalog
const EXISTING_MALL_CODES = new Set(
  MALL_ITEMS.map((m) => (m.productCode || m.id).toUpperCase())
);
const EXISTING_MALL_ITEM_IDS = new Set(
  MALL_ITEMS.map((m) => m.itemId).filter((v): v is number => typeof v === 'number' && v > 0)
);
for (const sp of SERVER_PRODUCT_LIST) {
  const codeKey = sp.code.toUpperCase();
  if (EXISTING_MALL_CODES.has(codeKey)) continue;
  const matchedByItemId = MALL_ITEMS.find((m) => m.itemId === sp.itemId && !m.productCode);
  if (matchedByItemId) {
    matchedByItemId.productCode = sp.code;
    matchedByItemId.bundleItems = sp.bundleItems;
    matchedByItemId.reqLevel = sp.reqLevel;
    matchedByItemId.serverSynced = true;
    continue;
  }
  const kindGuess: InventoryItem['kind'] =
    sp.tab === 'Wings'
      ? 'wings'
      : sp.tab === 'Costumes'
        ? 'costume'
        : sp.tab === 'Pets'
          ? 'pet'
          : sp.tab === 'Mounts'
            ? 'mount'
            : 'utility';
  const accentMap: Record<MallTab, string> = {
    Popular: '#f59e0b',
    Essentials: '#38bdf8',
    Buffs: '#a855f7',
    Packages: '#eab308',
    Costumes: '#ec4899',
    Pets: '#4ade80',
    Wings: '#93c5fd',
    Mounts: '#fb923c',
  };
  const firstType = sp.bundleItems[0]?.type ?? 100;
  MALL_ITEMS.push({
    id: `srv_${sp.code.toLowerCase()}`,
    productCode: sp.code,
    itemId: sp.itemId || (EXISTING_MALL_ITEM_IDS.has(sp.itemId) ? undefined : sp.itemId),
    name: sp.bundleItems.length > 1 ? sp.name : sp.bundleItems[0] && sp.bundleItems[0].qty > 1 ? `${sp.name} (x${sp.bundleItems[0].qty})` : sp.name,
    price: sp.price,
    tab: sp.tab,
    reqLevel: sp.reqLevel,
    reqNote: sp.reqLevel > 1 ? `( Nv. ${sp.reqLevel} )` : undefined,
    description:
      sp.bundleItems.length > 1
        ? `Paquete de servidor con ${sp.bundleItems.length} objetos incluidos (${sp.code}).`
        : `${sp.bundleItems[0]?.name ?? sp.name} (${sp.code}).`,
    iconKind: firstType === 44 ? 'hammer' : firstType === 30 ? 'amulet' : 'pill',
    spriteSheet: sp.spriteSheet,
    spriteCell: sp.spriteCell,
    accent: accentMap[sp.tab],
    itemKind: kindGuess,
    bundleItems: sp.bundleItems,
  });
}

export const INITIAL_INVENTORY: InventoryItem[] = [
  {
    id: 'inv_hp_pot',
    name: 'Poción de Salud Superior',
    qty: 25,
    bag: 1,
    slot: 0,
    bagSlot: 0,
    itemType: 25,
    itemTypeId: 3,
    kind: 'potion_hp',
    spriteSheet: 'icon_somo',
    spriteCell: 29,
    description: 'Recupera +140 HP al instante (Acceso rápido Z).',
    accent: '#e04848',
  },
  {
    id: 'inv_mp_pot',
    name: 'Poción de Maná Arcano',
    qty: 30,
    bag: 1,
    slot: 1,
    bagSlot: 1,
    itemType: 25,
    itemTypeId: 6,
    kind: 'potion_mp',
    spriteSheet: 'icon_somo',
    spriteCell: 35,
    description: 'Recupera +160 MP y +60 SP al instante (Acceso rápido X).',
    accent: '#3b82f6',
  },
  {
    id: 'inv_sp_pot',
    name: 'Poción de Resistencia SP',
    qty: 30,
    bag: 1,
    slot: 2,
    bagSlot: 2,
    itemType: 25,
    itemTypeId: 7,
    kind: 'potion_sp',
    spriteSheet: 'icon_somo',
    spriteCell: 38,
    description: 'Recupera +150 SP de combate al instante (Acceso rápido C).',
    accent: '#facc15',
  },
  {
    id: 'inv_lapis_str5',
    name: 'Lapis de Fuerza Nv.5',
    qty: 2,
    bag: 1,
    slot: 3,
    bagSlot: 3,
    itemType: 30,
    itemTypeId: 5,
    kind: 'lapis',
    spriteSheet: 'icon_rapis',
    spriteCell: 112,
    description: 'Lapis de herrería (+25 STR). Úsalo en Herrero → Enlazar Lapis.',
    accent: '#ef4444',
  },
  {
    id: 'inv_lapis_vit5',
    name: 'Lapis de Defensa Nv.5',
    qty: 2,
    bag: 1,
    slot: 4,
    bagSlot: 4,
    itemType: 30,
    itemTypeId: 12,
    kind: 'lapis',
    spriteSheet: 'icon_rapis',
    spriteCell: 113,
    description: 'Lapis de herrería (+25 REC). Úsalo en Herrero → Enlazar Lapis.',
    accent: '#38bdf8',
  },
  {
    id: 'inv_lapisia_atk',
    name: 'Lapisia de Ataque Sagrada',
    qty: 5,
    bag: 1,
    slot: 5,
    bagSlot: 5,
    itemType: 95,
    itemTypeId: 1,
    kind: 'lapisia',
    spriteSheet: 'icon_rapis',
    spriteCell: 72,
    description: 'Catalizador de encantamiento para armas (+1 a +20 en Herrero → Encantar).',
    accent: '#f59e0b',
  },
  {
    id: 'inv_gm_link_hammer',
    name: 'Martillo Enlazador GM',
    qty: 5,
    bag: 1,
    slot: 6,
    bagSlot: 6,
    itemType: 100,
    itemTypeId: 234,
    effect: 36,
    kind: 'hammer',
    spriteSheet: 'icon_somo2',
    spriteCell: 14,
    description: 'Garantiza mayor tasa de éxito al enlazar Lapis en el Herrero.',
    accent: '#facc15',
  },
  {
    id: 'inv_gm_extract_hammer',
    name: 'Martillo Extractor GM',
    qty: 5,
    bag: 1,
    slot: 7,
    bagSlot: 7,
    itemType: 44,
    itemTypeId: 237,
    effect: 58,
    kind: 'hammer',
    spriteSheet: 'icon_somo',
    spriteCell: 62,
    description: 'Extrae Lapis de un equipo sin destruir la gema en el Herrero.',
    accent: '#c084fc',
  },
  {
    id: 'inv_recreation_rune',
    name: 'Runa de Recreación',
    qty: 5,
    bag: 1,
    slot: 8,
    bagSlot: 8,
    itemType: 100,
    itemTypeId: 241,
    effect: 62,
    kind: 'rune',
    spriteSheet: 'icon_somo2',
    spriteCell: 252,
    description: 'Recrea atributos adicionales en equipo desde Herrero → Recrear.',
    accent: '#2dd4bf',
  },
];

export const INITIAL_CHAT: ChatMessage[] = [
  {
    id: 'c1',
    channel: 'sistema',
    text: '[Shaiya Dragon Notificacion] Bienvenido morg!',
    color: '#d9d9d9',
    timestamp: '16:24',
  },
  {
    id: 'c2',
    channel: 'sistema',
    text: 'Aprendiste Portal de la Ciudad Lv1',
    color: '#f2c94c',
    timestamp: '16:24',
  },
  {
    id: 'c3',
    channel: 'sistema',
    text: 'Habla con los NPCs (!) en Apulune o usa los Portales del Mapa.',
    color: '#ececec',
    timestamp: '16:25',
  },
];

export function levelColorHex(mobLevel: number, playerLevel: number): string {
  const diff = mobLevel - playerLevel;
  if (diff <= -6) return '#9ca3af'; // gris (sin EXP)
  if (diff <= -4) return '#60a5fa'; // celeste (muy fácil)
  if (diff <= -2) return '#4ade80'; // verde (fácil)
  if (diff <= 1) return '#f8fafc';  // blanco (mismo nivel)
  if (diff <= 3) return '#facc15';  // amarillo (superior)
  if (diff <= 5) return '#fb923c';  // naranja (difícil)
  if (diff <= 8) return '#ef4444';  // rojo (peligroso)
  return '#e879f9';                 // morado (muy superior)
}

export const RACE_CLASS_OPTIONS: RaceClassOption[] = [
  // ALIANZA DE LA LUZ — Ordenado por Raza (Humano -> Elfo) y Clase
  // Family 0: Humano / Humana
  {
    id: 'luz_human_fighter',
    faction: 'luz',
    family: 0,
    job: 0,
    nativeSex: 0,
    raceLabel: 'Humano',
    className: 'Luchador',
    prefix: 'humf',
    weaponUrl: '/shaiya/item_02_02001_02001.bin',
    weaponClass: '02',
    weaponName: 'Mandoble de Luz',
    armorTier: '20',
    armorName: 'Armadura de Valor Nv.20',
    description: 'Espadachín humano cuerpo a cuerpo con mandoble a dos manos y alto daño físico (+1 STR/nv).',
    baseStats: {
      str: 68, rec: 22, int: 7, wis: 8, dex: 18, luc: 12,
      hp: 410, mp: 140, sp: 245, atkMin: 196, atkMax: 228, magicMin: 64, magicMax: 78,
    },
  },
  {
    id: 'luz_human_defender',
    faction: 'luz',
    family: 0,
    job: 1,
    nativeSex: 0,
    raceLabel: 'Humano',
    className: 'Defensor',
    prefix: 'humf',
    weaponUrl: '/shaiya/item_01_01111_01111.bin',
    weaponClass: '01',
    weaponName: 'Espada Bastión',
    shieldUrl: '/shaiya/item_19_19001_19001.bin',
    shieldName: 'Escudo Real de Apulune',
    armorTier: '10',
    armorName: 'Coraza de Guardia Nv.10',
    description: 'Tanque humano con espada de una mano, escudo pesado y provocación (+1 REC/nv).',
    baseStats: {
      str: 28, rec: 65, int: 7, wis: 10, dex: 14, luc: 10,
      hp: 540, mp: 160, sp: 220, atkMin: 148, atkMax: 175, magicMin: 58, magicMax: 70,
    },
  },
  {
    id: 'luz_human_healer',
    faction: 'luz',
    family: 0,
    job: 5,
    nativeSex: 0,
    raceLabel: 'Humano',
    className: 'Curandero',
    prefix: 'humm',
    weaponUrl: '/shaiya/item_12_st_h003_st_h003.bin',
    weaponClass: '12',
    weaponName: 'Báculo Sagrado',
    armorTier: '20',
    armorName: 'Vestimenta Sacra Nv.20',
    description: 'Sacerdote humano bendito por Etain con curaciones, escudos y bendiciones (+1 WIS/nv).',
    baseStats: {
      str: 8, rec: 16, int: 18, wis: 68, dex: 10, luc: 12,
      hp: 335, mp: 395, sp: 165, atkMin: 95, atkMax: 112, magicMin: 186, magicMax: 214,
    },
  },
  // Family 1: Elfo / Elfa
  {
    id: 'luz_elf_ranger',
    faction: 'luz',
    family: 1,
    job: 2,
    nativeSex: 1,
    raceLabel: 'Elfa',
    className: 'Ranger',
    prefix: 'elwr',
    weaponUrl: '/shaiya/item_09_09001_09001.bin',
    weaponClass: '09',
    weaponName: 'Dagas Duales del Bosque',
    shieldUrl: '/shaiya/item_09_09001_09001.bin',
    shieldName: 'Daga Izquierda del Bosque',
    armorTier: '1',
    armorName: 'Cuero de Ranger Nv.1',
    description: 'Exploradora élfica ágil con dagas duales, sigilo, evasión y golpes críticos (+1 DEX/nv).',
    baseStats: {
      str: 36, rec: 18, int: 8, wis: 9, dex: 52, luc: 28,
      hp: 360, mp: 145, sp: 275, atkMin: 184, atkMax: 218, magicMin: 60, magicMax: 74,
    },
  },
  {
    id: 'luz_elf_archer',
    faction: 'luz',
    family: 1,
    job: 3,
    nativeSex: 1,
    raceLabel: 'Elfa',
    className: 'Arquero',
    prefix: 'elwr',
    weaponUrl: '/shaiya/item_13_13001_13001.bin',
    weaponClass: '13',
    weaponName: 'Arco Largo Élfico',
    armorTier: '10',
    armorName: 'Cota de Tirador Nv.10',
    description: 'Tiradora élfica a distancia armada con arco largo y flechas críticas (+1 LUC/nv).',
    baseStats: {
      str: 28, rec: 16, int: 8, wis: 10, dex: 42, luc: 44,
      hp: 340, mp: 155, sp: 285, atkMin: 176, atkMax: 208, magicMin: 62, magicMax: 75,
    },
  },
  {
    id: 'luz_elf_mage',
    faction: 'luz',
    family: 1,
    job: 4,
    nativeSex: 0,
    raceLabel: 'Elfo',
    className: 'Mago',
    prefix: 'elmm',
    weaponUrl: '/shaiya/item_12_12001_12001.bin',
    weaponClass: '12',
    weaponName: 'Báculo de Etain',
    armorTier: '20',
    armorName: 'Túnica de Éter Nv.20',
    description: 'Hechicero élfico a distancia que domina fuego, hielo, rayo y área (+1 INT/nv).',
    baseStats: {
      str: 7, rec: 9, int: 75, wis: 12, dex: 13, luc: 9,
      hp: 289, mp: 347, sp: 158, atkMin: 119, atkMax: 143, magicMin: 207, magicMax: 231,
    },
  },

  // UNIÓN DE LA FURIA — Ordenado por Raza (Deatheater -> Vail) y Clase
  // Family 3: Deatheater
  {
    id: 'furia_death_warrior',
    faction: 'furia',
    family: 3,
    job: 0,
    nativeSex: 0,
    raceLabel: 'Deatheater',
    className: 'Guerrero',
    prefix: 'demf',
    weaponUrl: '/shaiya/item_06_06001_06001.bin',
    weaponClass: '06',
    weaponName: 'Lanza de Sangre',
    armorTier: '20',
    armorName: 'Placas de Furia Nv.20',
    description: 'Brutal combatiente Deatheater cuerpo a cuerpo con lanza de guerra (+1 STR/nv).',
    baseStats: {
      str: 72, rec: 24, int: 6, wis: 7, dex: 16, luc: 10,
      hp: 430, mp: 125, sp: 250, atkMin: 205, atkMax: 242, magicMin: 55, magicMax: 68,
    },
  },
  {
    id: 'furia_death_guardian',
    faction: 'furia',
    family: 3,
    job: 1,
    nativeSex: 0,
    raceLabel: 'Deatheater',
    className: 'Guardián',
    prefix: 'demf',
    weaponUrl: '/shaiya/item_07_07001_07001.bin',
    weaponClass: '07',
    weaponName: 'Maza de Hierro',
    shieldUrl: '/shaiya/item_19_19001_19001.bin',
    shieldName: 'Escudo de Iris',
    armorTier: '10',
    armorName: 'Coraza de Titán Nv.10',
    description: 'Baluarte Deatheater armado con maza pesada y escudo de vanguardia (+1 REC/nv).',
    baseStats: {
      str: 30, rec: 66, int: 6, wis: 10, dex: 13, luc: 10,
      hp: 555, mp: 155, sp: 215, atkMin: 152, atkMax: 180, magicMin: 56, magicMax: 68,
    },
  },
  {
    id: 'furia_death_hunter',
    faction: 'furia',
    family: 3,
    job: 3,
    nativeSex: 1,
    raceLabel: 'Deatheater',
    className: 'Cazador',
    prefix: 'dewr',
    weaponUrl: '/shaiya/item_13_13001_13001.bin',
    weaponClass: '13',
    weaponName: 'Arco Compuesto',
    armorTier: '20',
    armorName: 'Cota de Acechador Nv.20',
    description: 'Rastreador Deatheater a distancia con arco compuesto y disparos críticos (+1 LUC/nv).',
    baseStats: {
      str: 30, rec: 16, int: 7, wis: 9, dex: 44, luc: 40,
      hp: 345, mp: 150, sp: 280, atkMin: 178, atkMax: 210, magicMin: 60, magicMax: 72,
    },
  },
  // Family 2: Vail
  {
    id: 'furia_vail_assassin',
    faction: 'furia',
    family: 2,
    job: 2,
    nativeSex: 1,
    raceLabel: 'Vail',
    className: 'Asesino',
    prefix: 'viwr',
    weaponUrl: '/shaiya/item_09_09001_09001.bin',
    weaponClass: '09',
    weaponName: 'Dagas Sombra Duales',
    shieldUrl: '/shaiya/item_09_09001_09001.bin',
    shieldName: 'Daga Sombra Izquierda',
    armorTier: '20',
    armorName: 'Cota Nocturna Nv.20',
    description: 'Acechadora Vail con dagas duales, camuflaje en sombra y golpes letales (+1 DEX/nv).',
    baseStats: {
      str: 38, rec: 17, int: 8, wis: 9, dex: 52, luc: 28,
      hp: 355, mp: 145, sp: 280, atkMin: 188, atkMax: 222, magicMin: 60, magicMax: 72,
    },
  },
  {
    id: 'furia_vail_pagan',
    faction: 'furia',
    family: 2,
    job: 4,
    nativeSex: 0,
    raceLabel: 'Vail',
    className: 'Pagano',
    prefix: 'vimm',
    weaponUrl: '/shaiya/item_12_12001_12001.bin',
    weaponClass: '12',
    weaponName: 'Báculo del Abismo',
    armorTier: '20',
    armorName: 'Túnica de Obsidiana Nv.20',
    description: 'Hechicero oscuro Vail a distancia con túnica arcana y conjuros elementales (+1 INT/nv).',
    baseStats: {
      str: 7, rec: 10, int: 74, wis: 14, dex: 12, luc: 10,
      hp: 295, mp: 355, sp: 155, atkMin: 115, atkMax: 138, magicMin: 212, magicMax: 238,
    },
  },
  {
    id: 'furia_vail_oracle',
    faction: 'furia',
    family: 2,
    job: 5,
    nativeSex: 1,
    raceLabel: 'Vail',
    className: 'Oráculo',
    prefix: 'viwm',
    weaponUrl: '/shaiya/item_12_st_h003_st_h003.bin',
    weaponClass: '12',
    weaponName: 'Báculo Lunar',
    armorTier: '10',
    armorName: 'Túnica Lunar Nv.10',
    description: 'Sacerdote oscuro Vail con túnica ceremonial, sanación grupal y magia lunar (+1 WIS/nv).',
    baseStats: {
      str: 8, rec: 15, int: 20, wis: 66, dex: 11, luc: 12,
      hp: 330, mp: 395, sp: 165, atkMin: 98, atkMax: 116, magicMin: 185, magicMax: 212,
    },
  },
];

export const DEFAULT_SAVED_CHARACTERS: SavedCharacter[] = [
  {
    id: 'char-morg',
    name: 'morg',
    faction: 'luz',
    raceLabel: 'Elfo',
    className: 'Mago',
    mode: 'MAXIMO',
    level: 2,
    sex: 0,
    prefix: 'elmm',
    weaponUrl: '/shaiya/item_12_12001_12001.bin',
    weaponClass: '12',
    armorTier: '20',
    helmetEnabled: false,
    optionId: 'luz_elf_mage',
  },
];

const WEAPON_CLASS_ICON_CELL: Record<string, number> = {
  '01': 1,
  '02': 0,
  '05': 0,
  '06': 0,
  '07': 0,
  '09': 0,
  '12': 0,
  '13': 0,
};

export function getStarterMountForPrefix(prefix: string): {
  mountId: MountId;
  name: string;
  spriteCell: number;
  accent: string;
  description: string;
} {
  const pf = prefix.toLowerCase();
  if (pf.startsWith('el')) {
    return {
      mountId: 'mount_unicorn',
      name: 'Piedra Invoca Unicornio',
      spriteCell: 100,
      accent: '#e2e8f0',
      description: 'Montura real élfica (+70% velocidad). Usa el botón Montura ON/OFF en pantalla.',
    };
  }
  if (pf.startsWith('de') || pf.startsWith('vi')) {
    return {
      mountId: 'mount_panther',
      name: 'Piedra Invoca Leopardo Negro',
      spriteCell: 101,
      accent: '#a855f7',
      description: 'Montura sombría de la Furia (+70% velocidad). Usa el botón Montura ON/OFF en pantalla.',
    };
  }
  return {
    mountId: 'mount_horse',
    name: 'Piedra Invoca Caballos',
    spriteCell: 98,
    accent: '#fde047',
    description: 'Caballo de guerra humano (+65% velocidad). Usa el botón Montura ON/OFF en pantalla.',
  };
}

export function buildStarterGearForClass(optionId?: string): InventoryItem[] {
  const opt = RACE_CLASS_OPTIONS.find((o) => o.id === optionId) ?? RACE_CLASS_OPTIONS[0];
  const hasTier20 = true;
  const defaultTier = opt.armorTier;
  const isFury = opt.faction === 'furia';
  const armorSheet = isFury ? '32' : '17';
  const helmSheet = isFury ? '31' : '16';
  const weaponSheet = opt.weaponClass || '12';
  const weaponCell = opt.weaponUrl.includes('st_h003')
    ? 7
    : (WEAPON_CLASS_ICON_CELL[weaponSheet] ?? 0);
  const starterMount = getStarterMountForPrefix(opt.prefix);

  const gear: InventoryItem[] = [
    {
      id: `eq_wpn_${opt.id}`,
      name: opt.weaponName,
      qty: 1,
      kind: 'weapon',
      equipped: true,
      weaponUrl: opt.weaponUrl,
      weaponClass: opt.weaponClass,
      spriteSheet: weaponSheet,
      spriteCell: weaponCell,
      description: `Arma equipada de ${opt.className} (Clase ${opt.weaponClass}).`,
      accent: '#d9a441',
      atkBonus: 18,
    },
    ...(hasTier20
      ? [
          {
            id: `eq_arm_${opt.id}_20`,
            name: defaultTier === '20' ? opt.armorName : `Set Épico ${opt.className} Nv.20`,
            qty: 1,
            kind: 'armor' as const,
            equipped: defaultTier === '20',
            armorTier: '20' as const,
            spriteSheet: armorSheet,
            spriteCell: 9,
            description: `Set de armadura completo Nv.20 para ${opt.raceLabel} ${opt.className}.`,
            accent: '#94a3b8',
            defBonus: 14,
          },
        ]
      : []),
    {
      id: `eq_arm_${opt.id}_10`,
      name: defaultTier === '10' ? opt.armorName : `Set Novato ${opt.className} Nv.10`,
      qty: 1,
      kind: 'armor',
      equipped: defaultTier === '10',
      armorTier: '10',
      spriteSheet: armorSheet,
      spriteCell: 1,
      description: 'Toca para cambiar al conjunto de armadura Nv.10.',
      accent: '#64748b',
      defBonus: 8,
    },
    {
      id: `eq_arm_${opt.id}_1`,
      name: defaultTier === '1' ? opt.armorName : `Traje Inicial Nv.1`,
      qty: 1,
      kind: 'armor',
      equipped: defaultTier === '1',
      armorTier: '1',
      spriteSheet: armorSheet,
      spriteCell: 0,
      description: 'Toca para equipar la vestimenta clásica de nivel 1.',
      accent: '#78716c',
      defBonus: 4,
    },
    {
      id: `eq_helm_${opt.id}_20`,
      name: `Yelmo / Corona de ${opt.className} Nv.20`,
      qty: 1,
      kind: 'helmet',
      equipped: false,
      helmetEnabled: true,
      spriteSheet: helmSheet,
      spriteCell: 6,
      description: 'Toca para poner o quitar el casco/corona en el personaje.',
      accent: '#eab308',
      defBonus: 5,
    },
  ];
  if (opt.shieldUrl) {
    gear.splice(1, 0, {
      id: `eq_shd_${opt.id}`,
      name: opt.shieldName ?? 'Escudo de Apulune',
      qty: 1,
      kind: 'shield',
      equipped: true,
      shieldUrl: opt.shieldUrl,
      spriteSheet: opt.weaponClass === '09' ? '09' : '19',
      spriteCell: 0,
      description: 'Escudo / arma secundaria equipada en mano izquierda.',
      accent: '#38bdf8',
      defBonus: 12,
    });
  }

  // All game Wings, Costumes, Pets & Mounts unlocked in Wardrobe/Inventory so player can equip any immediately
  const starterPetId: PetId = isFury ? 'pet_dragon' : 'pet_fairy';
  const cosmeticCatalog = MALL_ITEMS.filter(
    (m) =>
      m.itemKind === 'wings' ||
      m.itemKind === 'costume' ||
      m.itemKind === 'pet' ||
      m.itemKind === 'mount'
  );
  for (const m of cosmeticCatalog) {
    const isEquippedPet = m.itemKind === 'pet' && m.petId === starterPetId;
    const isEquippedMount = m.itemKind === 'mount' && m.mountId === starterMount.mountId;
    gear.push({
      id: `cos_${m.id}_${opt.id}`,
      name: m.name,
      qty: 1,
      kind: m.itemKind!,
      equipped: isEquippedPet || isEquippedMount,
      petId: m.petId,
      wingsId: m.wingsId,
      costumeId: m.costumeId,
      mountId: m.mountId,
      spriteSheet: m.spriteSheet,
      spriteCell: m.spriteCell,
      description: m.description,
      accent: m.accent,
    });
  }
  return gear;
}
