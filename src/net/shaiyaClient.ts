import {
  ArmorTier,
  CharacterPrefix,
  computeShaiyaBaseItemStats,
  FactionId,
  InventoryItem,
  ItemMailEntry,
  mapShaiyaItemKind,
  RACE_CLASS_OPTIONS,
  RaceClassOption,
  resolveCharacterPrefix,
  resolvePrefixForOption,
  resolveRaceLabelForSex,
  SavedCharacter,
  ServerMallProductInfo,
} from '../types/shaiya';
import type { PlayerNetState } from '../types/pvp';
import {
  resolveShaiyaItemMeta,
  SERVER_PRODUCTS_BY_CODE,
} from '../shaiya/productListCatalog';
import {
  centeredCoordsToServer,
  serverCoordsToCentered,
} from '../shaiya/npcPortalData';
import type { DropRarity, GroundDropEntity } from '../shaiya/mobDrops';
import { loadShaiyaEndpoint, ShaiyaEndpointConfig } from './shaiyaConfig';
import {
  Aes128CtrStream,
  hmacSha256,
  PacketReader,
  PacketWriter,
  randomBytes,
  rsaEncryptRawLE,
  sha256,
  ShaiyaXorCipher,
} from './shaiyaCrypto';
import { logNet } from './shaiyaLog';
import {
  base64ToBytes,
  bytesToBase64,
  ShaiyaTransport,
  TcpChannelName,
} from './shaiyaTransport';

export interface ShaiyaLoginSession {
  userUid: number;
  username: string;
  privilege: number;
  identity: Uint8Array;
  faction: FactionId | null;
  characters: SavedCharacter[];
  serverHost: string;
  gamePort: number;
}

export interface ShaiyaStatsSyncPatch {
  name?: string;
  level?: number;
  hp?: number;
  maxHp?: number;
  mp?: number;
  maxMp?: number;
  sp?: number;
  maxSp?: number;
  gold?: number;
  atkMin?: number;
  atkMax?: number;
  magicMin?: number;
  magicMax?: number;
  def?: number;
  resist?: number;
  exp?: number;
  maxExp?: number;
  usableStatPoints?: number;
  usableSkillPoints?: number;
  str?: number;
  rec?: number;
  int?: number;
  wis?: number;
  dex?: number;
  luc?: number;
  kill?: number;
  death?: number;
  victory?: number;
  defeat?: number;
}

export interface ServerNpcState {
  objectId: number;
  npcType: number;
  npcTypeId: number;
  x: number;
  y: number;
  z: number;
  direction: number;
  motion?: number;
}

export interface ShaiyaClientEvents {
  onChat?: (
    channel: 'normal' | 'zona' | 'intercambio' | 'grupo' | 'gremio' | 'susurro' | 'sistema',
    text: string,
    sender?: string
  ) => void;
  onStatusNotice?: (text: string) => void;
  onDisconnected?: (reason: string) => void;
  onFactionSync?: (faction: FactionId) => void;
  onCharactersSync?: (characters: SavedCharacter[]) => void;
  onPlayerSpawn?: (pos: { x: number; y: number; z: number; yaw: number }) => void;
  onMapChange?: (dest: { mapId: number; x: number; y: number; z: number }) => void;
  onPortalError?: (portalIdx: number, code: number) => void;
  onGateKeeperResult?: (ok: boolean, goldRemaining?: number) => void;
  onReturnToCharSelect?: (reason: 'death_ultimate' | 'server_return', characters: SavedCharacter[]) => void;
  onStatsSync?: (patch: ShaiyaStatsSyncPatch) => void;
  onExpGain?: (exp: number, bonus: number) => void;
  onLevelUp?: (level: number, statPts: number, skillPts: number) => void;
  onRemotePlayersSync?: (players: PlayerNetState[]) => void;
  onServerNpcsSync?: (npcs: ServerNpcState[]) => void;
  onInventorySync?: (items: InventoryItem[], replaceBags?: boolean) => void;
  onWarehouseSync?: (items: InventoryItem[], replaceAll?: boolean) => void;
  onItemMoveSync?: (patch: {
    srcBag: number;
    srcSlot: number;
    dstBag: number;
    dstSlot: number;
    srcItem?: InventoryItem;
    dstItem?: InventoryItem;
    gold?: number;
  }) => void;
  onItemGain?: (item: InventoryItem) => void;
  onPlayerDamage?: (dmgHp: number, dmgMp: number, dmgSp: number) => void;
  onPlayerDeath?: (killerId?: number) => void;
  onPlayerRevive?: (pos?: { x: number; y: number; z: number }) => void;
  onItemUsed?: (ev: {
    objectId: number;
    bag: number;
    slot: number;
    type: number;
    typeId: number;
    count: number;
  }) => void;
  onSkillBuffSync?: (ev: {
    action: 'set' | 'remove' | 'keep';
    objectId: number;
    skillId?: number;
    skillLv?: number;
    health?: number;
    mana?: number;
    stamina?: number;
  }) => void;
  onSkillHealOrBuff?: (ev: {
    attackerId: number;
    targetId: number;
    skillId: number;
    skillLv: number;
    healHp: number;
    healMp: number;
    healSp: number;
  }) => void;
  onBlacksmithResult?: (ev: {
    action: 'repair' | 'link' | 'extract' | 'enchant' | 'recreate';
    ok: boolean;
    bag?: number;
    slot?: number;
    craftName?: string;
    enchantLevel?: number;
    recreateBonus?: string;
    gold?: number;
    lapisBag?: number;
    lapisSlot?: number;
    lapisCount?: number;
    matBag?: number;
    matSlot?: number;
    matCount?: number;
    gems?: number[];
  }) => void;
  onGmClearResult?: (ev: {
    kind: 'inventory' | 'equipment';
    ok: boolean;
    targetName: string;
    code?: number;
  }) => void;
  onBodyChange?: (ev: {
    objectId: number;
    hair: number;
    face: number;
    size: number;
    sex: 0 | 1;
  }) => void;
  onShopResult?: (ev: {
    action: 'buy' | 'sell';
    ok: boolean;
    bag?: number;
    slot?: number;
    type?: number;
    typeId?: number;
    count?: number;
    item?: InventoryItem;
    gold?: number;
  }) => void;
  onQuestSync?: (ev: {
    action: 'accept' | 'finish';
    npcId: number;
    questId: number;
    success: boolean;
    exp?: number;
    gold?: number;
  }) => void;
  onMallPointsSync?: (points: number) => void;
  onMallCatalogSync?: (points: number, products: ServerMallProductInfo[]) => void;
  onItemMailSync?: (entries: ItemMailEntry[]) => void;
  onItemMailTaken?: (slot: number, bag: number, bagSlot: number) => void;
  onWhisper?: (msg: { fromName: string; text: string }) => void;
  onDuelInvite?: (inv: {
    fromCharId: number;
    fromId: string;
    fromName: string;
    fromFaction: FactionId;
    fromLevel: number;
    fromClass: string;
  }) => void;
  onDuelState?: (ev: {
    status: 'accepted' | 'declined' | 'active' | 'countdown' | 'ended';
    opponentCharId?: number;
    opponentId?: string;
    opponentName?: string;
    code?: number;
    secondsLeft?: number;
    winnerCharId?: number;
    loserCharId?: number;
    isResult?: boolean;
  }) => void;
  onPartyInvite?: (inv: {
    isAlliance: boolean;
    fromCharId: number;
    fromId: string;
    fromName: string;
    fromFaction: FactionId;
    fromLevel: number;
    fromClass: string;
  }) => void;
  onPartySync?: (ev: {
    isAlliance: boolean;
    event: 'joined' | 'declined' | 'left' | 'disbanded' | 'member_joined' | 'member_left';
    actorCharId?: number;
    actorId?: string;
    actorName?: string;
    members?: Array<{
      id: string;
      charId: number;
      name: string;
      faction: FactionId;
      className: string;
      level: number;
      hp: number;
      maxHp: number;
      mapId: number;
    }>;
  }) => void;
  onZoneDropEnter?: (drop: GroundDropEntity) => void;
  onZoneDropLeave?: (objectId: number) => void;
  onServerMobsSync?: (mobs: ServerMobZoneState[]) => void;
  onSkillsSync?: (
    skills: Array<{ skillId: number; level: number; slot: number; cooldownSec: number }>
  ) => void;
  onSkillUpgraded?: (ev: { skillId: number; level: number; ok: boolean }) => void;
}

export interface ServerMobZoneState {
  objectId: number;
  mobId: number;
  x: number;
  z: number;
  hp?: number;
}

interface PendingWaiter {
  opcodes: number[];
  resolve: (pkt: { opcode: number; payload: Uint8Array }) => void;
  reject: (err: Error) => void;
  timer: number;
}

// Shaiya protocol opcodes (ps_login 30800 & ps_game 30810)
const OP_HEARTBEAT = 0x0003;
const OP_LOGIN_HANDSHAKE = 0xa101;
const OP_LOGIN_AUTH = 0xa102;
const OP_SERVER_LIST = 0xa201;
const OP_SERVER_SELECT = 0xa202;

const OP_GAME_HANDSHAKE = 0xa301;
const OP_GAME_XOR_KEY_1 = 0x010b;
const OP_GAME_XOR_KEY_2 = 0x0107;
const OP_CHAR_LIST = 0x0101;
const OP_CHAR_CREATE = 0x0102;
const OP_CHAR_DELETE = 0x0103;
const OP_CHAR_SELECT = 0x0104;
const OP_CHAR_DETAILS = 0x0105;
const OP_CHAR_INVENTORY = 0x0106;
const OP_CHAR_RETURN_SELECT = 0x0107;
const OP_CHAR_SKILLS = 0x0108;
const OP_ACCOUNT_FACTION = 0x0109;

const OP_CHAR_WEAPON_STEP = 0x0116;
const OP_GUILD_CHAR_NAME = 0x0117;

const OP_ZONE_ENTER = 0x0201;
const OP_ZONE_LEAVE = 0x0202;
const OP_ITEM_MOVE = 0x0204;
const OP_ITEM_GAIN = 0x0205;
const OP_ITEM_DROP = 0x0206;
const OP_EXP_GAIN = 0x0207;
const OP_STAT_ALLOCATE = 0x0208;
const OP_SKILL_UPGRADE = 0x0209;
const OP_PORTAL_USE = 0x020a;
const OP_MAP_TELEPORT = 0x020b;
const OP_GATEKEEPER_TELEPORT = 0x020c;
const OP_KILL_COUNT = 0x020e;
const OP_USER_BODY_CHANGE = 0x0226;
const OP_DUEL_INVITE = 0x2401;
const OP_DUEL_RESPONSE = 0x2402;
const OP_DUEL_START = 0x2403;
const OP_DUEL_RESULT = 0x2405;
const OP_DUEL_END = 0x2406;
const OP_DUEL_WINDOW = 0x2407;
const OP_DUEL_ABORT = 0x2408;
const OP_DUEL_READY = 0x2409;

const OP_PLAYER_SPAWN = 0x0303;
const OP_MOB_HEALTH = 0x0305;
const OP_ZONE_ITEM_ENTER = 0x0401;
const OP_ZONE_ITEM_LEAVE = 0x0402;
const OP_PLAYER_MOVE = 0x0501;
const OP_PLAYER_ATTACK_PVP = 0x0502;
const OP_PLAYER_ATTACK = 0x0503;
const OP_PLAYER_DEATH = 0x0504;
const OP_PLAYER_REVIVE = 0x0505;
const OP_CHAR_EQUIPMENT = 0x0507;
const OP_CHAR_LEVEL_UP = 0x0508;
const OP_PLAYER_USE_ITEM = 0x050a;
const OP_MAX_STAT_UPDATE = 0x050b;
const OP_SKILL_SET = 0x050d;
const OP_SKILL_REMOVE = 0x050e;
const OP_SKILL_KEEP = 0x050f;
const OP_PLAYER_SKILL = 0x0511;
const OP_PLAYER_SKILL_MOB = 0x0517;
const OP_MAX_STATS_INIT = 0x0521;
const OP_USER_KILL_INFO = 0x0522;
const OP_PLAYER_STATS = 0x0526;
const OP_SKILL_REJECT = 0x0527;
const OP_PLAYER_REBIRTH = 0x0553;
const OP_ITEM_REPAIR = 0x0554;
const OP_TOWN_RECALL = 0x0556;
const OP_MOB_ENTER = 0x0601;
const OP_MOB_LEAVE = 0x0602;
const OP_MOB_MOVE = 0x0603;
const OP_SKILL_DAMAGE = 0x0605;

const OP_MERCHANT_BUY = 0x0702;
const OP_MERCHANT_SELL = 0x0703;
const OP_LINK_LAPIS = 0x0801;
const OP_EXTRACT_LAPIS = 0x0802;
const OP_ENCHANT_ITEM = 0x0805;
const OP_ITEM_RECREATE = 0x0806;
const OP_QUEST_ACCEPT = 0x0902;
const OP_QUEST_FINISH = 0x0903;
const OP_QUEST_END_SELECT = 0x0907;
const OP_QUEST_QUIT = 0x0908;
const OP_NPC_ENTER = 0x0e01;
const OP_NPC_LEAVE = 0x0e02;
const OP_NPC_MOVE = 0x0e03;

const OP_PARTY_LIST = 0x0b01;
const OP_PARTY_INVITE = 0x0b02;
const OP_PARTY_RESPONSE = 0x0b03;
const OP_PARTY_MEMBER_JOIN = 0x0b04;
const OP_PARTY_LEAVE = 0x0b05;
const OP_PARTY_DISBAND = 0x0b06;
const OP_PARTY_INVITE_NAME = 0x0b09;
const OP_RAID_LIST = 0x0b11;
const OP_RAID_INVITE = 0x0b14;
const OP_RAID_RESPONSE = 0x0b15;
const OP_RAID_INVITE_NAME = 0x0b18;

const OP_CHAT_NORMAL = 0x1101;
const OP_CHAT_WHISPER = 0x1102;
const OP_CHAT_TRADE = 0x1103;
const OP_CHAT_GUILD = 0x1104;
const OP_CHAT_PARTY_ALT = 0x1105;
const OP_CHAT_ERROR = 0x1106;
const OP_CHAT_SYSTEM = 0x1108;
const OP_CHAT_ZONE = 0x1111;
const OP_CHAT_ALLIANCE = 0x1112;

const OP_MALL_LIST = 0x2601;
const OP_MALL_BUY = 0x2602;
const OP_MALL_GIFT = 0x2603;
const OP_MALL_POINTS = 0x2605;
const OP_ITEMMAIL_LIST = 0x2606;
const OP_ITEMMAIL_TAKE = 0x2607;

const OP_CMD_XSET = 0xf701;
const OP_CMD_XGETITEM = 0xf702;
const OP_CMD_AKICK = 0xf709;
const OP_CMD_ABAN = 0xf70a;
const OP_CMD_ABANCAN = 0xf70b;
const OP_CMD_XCURE = 0xf801;
const OP_CMD_ICLEAR = 0xf802;
const OP_CMD_ECLEAR = 0xf803;
const OP_CMD_KICK = 0xf804;
const OP_CMD_XBAN = 0xf805;
const OP_CMD_XBANCAN = 0xf806;
const OP_CMD_QUIRY = 0xf901;
const OP_CMD_SUMMON = 0xf904;
const OP_CMD_GMNOTICE = 0xf906;
const OP_CMD_NOTICE = 0xf90b;
const OP_CMD_WATCH = 0xfa08;
const OP_CMD_BMOVE = 0xfa0a;
const OP_CMD_CWATCH = 0xfa0b;
const OP_CMD_CMOVE = 0xfa11;
const OP_CMD_PVPON = 0xfa16;
const OP_CMD_PVPOFF = 0xfa17;
const OP_CMD_XCALL = 0xfa18;

function isPrivateOrLoopbackIp(ip: string): boolean {
  const parts = ip.split('.').map((n) => Number(n));
  if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
    return true;
  }
  const [a, b] = parts;
  if (a === 0 || a === 127 || a === 10) return true;
  if (a === 192 && b === 168) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  return false;
}

function isTailscaleCgnatIp(ip: string): boolean {
  return /^100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\./.test(ip);
}

export function resolveCandidateGameHost(configuredHost: string, candidateIp: string): string {
  const cleanCandidate = (candidateIp || '').trim();
  if (!cleanCandidate || isPrivateOrLoopbackIp(cleanCandidate)) {
    return configuredHost;
  }
  if (isTailscaleCgnatIp(configuredHost) && !isTailscaleCgnatIp(cleanCandidate)) {
    return configuredHost;
  }
  return cleanCandidate;
}

export function resolvePrefixForSex(basePrefix: CharacterPrefix, sex: 0 | 1): CharacterPrefix {
  const lower = basePrefix.toLowerCase();
  if (lower.length === 4) {
    const race = lower.slice(0, 2);
    const arch = lower.slice(3, 4);
    const sexChar = sex === 1 ? 'w' : 'm';
    const candidate = `${race}${sexChar}${arch}`;
    const valid: Record<string, CharacterPrefix> = {
      humf: 'humf',
      humm: 'humm',
      huwf: 'huwf',
      huwm: 'huwm',
      elmr: 'elmr',
      elmm: 'elmm',
      elwr: 'elwr',
      elwm: 'elwm',
      demf: 'demf',
      demr: 'demr',
      dewf: 'dewf',
      dewr: 'dewr',
      vimr: 'vimr',
      vimm: 'vimm',
      viwr: 'viwr',
      viwm: 'viwm',
    };
    if (valid[candidate]) return valid[candidate];
  }
  return basePrefix;
}

function optionToServerTuple(
  option: RaceClassOption,
  _prefixOverride?: CharacterPrefix,
  sexOverride?: 0 | 1
): {
  country: number;
  family: number;
  job: number;
  sex: number;
} {
  const country = option.faction === 'luz' ? 0 : 1;
  const family = option.family;
  const job = option.job;
  const sex = sexOverride ?? option.nativeSex;
  return { country, family, job, sex };
}

function serverTupleToOption(
  family: number,
  job: number,
  fallbackCountry: FactionId,
  sex?: number
): RaceClassOption & {
  resolvedPrefix: CharacterPrefix;
  resolvedSex: 0 | 1;
  resolvedRaceLabel: string;
} {
  const faction: FactionId =
    family === 2 || family === 3 ? 'furia' : family === 0 || family === 1 ? 'luz' : fallbackCountry;
  const safeJob = Math.max(0, Math.min(5, job));
  const opt =
    RACE_CLASS_OPTIONS.find((o) => o.family === family && o.job === safeJob) ??
    RACE_CLASS_OPTIONS.find((o) => o.faction === faction && o.job === safeJob) ??
    RACE_CLASS_OPTIONS[0];
  const resolvedSex: 0 | 1 = sex === 0 || sex === 1 ? sex : opt.nativeSex;
  const resolvedPrefix = resolveCharacterPrefix(opt.family, opt.job, resolvedSex);
  const resolvedRaceLabel = resolveRaceLabelForSex(opt.family, resolvedSex);
  return { ...opt, resolvedPrefix, resolvedSex, resolvedRaceLabel };
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join(' ');
}

function mapLoginStatusMessage(status: number): string {
  switch (status) {
    case 1:
      return 'La cuenta no existe en el servidor.';
    case 2:
    case 3:
      return 'Usuario o contraseña incorrectos.';
    case 4:
      return 'La cuenta ya está conectada o el servidor está en mantenimiento.';
    case 5:
      return 'Cuenta bloqueada temporalmente.';
    case 10:
    case 11:
      return 'Esta cuenta ha sido suspendida.';
    default:
      return `Acceso denegado por el servidor (código ${status}).`;
  }
}

function mapServerItemKind(
  type: number,
  effect: number,
  slot: number,
  name = ''
): InventoryItem['kind'] {
  return mapShaiyaItemKind(type, effect, slot, name);
}

function parseShaiyaCraftName(rawCraftName: string): { enchantLevel: number; recreateBonus: string } {
  const craftName = (rawCraftName || '').replace(/\0/g, '').trim();
  if (!craftName) return { enchantLevel: 0, recreateBonus: '' };
  // Standard Shaiya EP5/6 20-digit CraftName:
  // STR(2) DEX(2) REC(2) INT(2) WIS(2) LUC(2) HP(2)*100 MP(2)*100 SP(2)*100 ENCHANT(2)
  if (craftName.length >= 20 && /^\d{20}$/.test(craftName.slice(0, 20))) {
    const labels: Array<[string, number]> = [
      ['STR', 1],
      ['DEX', 1],
      ['REC', 1],
      ['INT', 1],
      ['WIS', 1],
      ['LUC', 1],
      ['HP', 100],
      ['MP', 100],
      ['SP', 100],
    ];
    const parts: string[] = [];
    for (let i = 0; i < labels.length; i++) {
      const val = Number.parseInt(craftName.slice(i * 2, i * 2 + 2), 10);
      if (Number.isFinite(val) && val > 0) {
        parts.push(`+${val * labels[i][1]} ${labels[i][0]}`);
      }
    }
    const enchantVal = Number.parseInt(craftName.slice(18, 20), 10);
    return {
      enchantLevel: Number.isFinite(enchantVal) && enchantVal >= 0 && enchantVal <= 20 ? enchantVal : 0,
      recreateBonus: parts.join(', '),
    };
  }
  const shortMatch = craftName.match(/^(\d{2})/);
  const enchantVal = shortMatch ? Number.parseInt(shortMatch[1], 10) : 0;
  return {
    enchantLevel: Number.isFinite(enchantVal) && enchantVal >= 0 && enchantVal <= 20 ? enchantVal : 0,
    recreateBonus: '',
  };
}

function parseServerItemToInventory(
  bag: number,
  slot: number,
  type: number,
  typeId: number,
  count: number,
  quality: number,
  gems: number[],
  craftName: string
): InventoryItem {
  const meta = resolveShaiyaItemMeta(type, typeId);
  const kind = mapServerItemKind(type, meta.effect, meta.slot, meta.name);
  const parsedCraft = parseShaiyaCraftName(craftName);
  const baseStats = computeShaiyaBaseItemStats(type, typeId, meta.reqLevel, quality, meta.name, kind);
  const fullId = String(type * 1000 + typeId);
  return {
    id: `srv_${bag}_${slot}_${type}_${typeId}_${Date.now().toString(36)}`,
    name: meta.name,
    bag,
    slot: bag === 100 ? slot : bag === 0 ? slot : (bag - 1) * 24 + slot,
    bagSlot: slot,
    qty: Math.max(1, count || 1),
    itemType: type,
    itemTypeId: typeId,
    quality,
    maxDurability: 500,
    gems,
    craftName: craftName || undefined,
    recreateBonus: parsedCraft.recreateBonus || undefined,
    enchantLevel: parsedCraft.enchantLevel,
    atkBonus: baseStats.atkBonus,
    defBonus: baseStats.defBonus,
    statBonuses: baseStats.statBonuses,
    weaponUrl:
      kind === 'weapon'
        ? `/shaiya/item_${String(type).padStart(2, '0')}_${fullId}_${fullId}.bin`
        : undefined,
    weaponClass: kind === 'weapon' ? String(type).padStart(2, '0') : undefined,
    shieldUrl:
      kind === 'shield'
        ? `/shaiya/item_19_${fullId}_${fullId}.bin`
        : undefined,
    armorTier:
      kind === 'armor'
        ? meta.reqLevel >= 40
          ? '20'
          : meta.reqLevel >= 15
            ? '10'
            : '1'
        : undefined,
    effect: meta.effect,
    reqLevel: meta.reqLevel,
    kind,
    equipped: bag === 0,
    description: `${meta.name} (${type}:${typeId})${meta.reqLevel > 1 ? ` · Nv.${meta.reqLevel}` : ''}`,
    accent:
      kind === 'lapis'
        ? '#38bdf8'
        : kind === 'lapisia'
          ? '#f59e0b'
          : kind === 'hammer'
            ? '#facc15'
            : kind === 'weapon'
              ? '#fb923c'
              : kind === 'ring' || kind === 'necklace' || kind === 'bracelet'
                ? '#c084fc'
                : '#cbd5e1',
    spriteSheet: meta.sheet,
    spriteCell: meta.cell,
    sellPrice: meta.buy > 0 ? Math.floor(meta.buy / 2) : 100,
  };
}

export class ShaiyaNetworkClient {
  private transport: ShaiyaTransport;
  private events: ShaiyaClientEvents = {};
  private endpoint: ShaiyaEndpointConfig = loadShaiyaEndpoint();

  private loginEnc: Aes128CtrStream | null = null;
  private loginDec: Aes128CtrStream | null = null;
  private loginAesKey: Uint8Array | null = null;
  private loginAesIv: Uint8Array | null = null;
  private gameEnc: Aes128CtrStream | null = null;
  private gameAesDec: Aes128CtrStream | null = null;
  private gameXorDec: ShaiyaXorCipher | null = null;
  private gameDec: Aes128CtrStream | ShaiyaXorCipher | null = null;
  private gameCryptoMode = 0;
  private gameRxUseXor = false;
  private nativeGameManaged = false;

  private waiters: PendingWaiter[] = [];
  private loginWaiters: PendingWaiter[] = [];

  private session: ShaiyaLoginSession | null = null;
  private lastCredentials: { username: string; password: string; endpoint: ShaiyaEndpointConfig } | null = null;
  private worldPhase: 'disconnected' | 'char_select' | 'returning_to_select' | 'in_world' = 'disconnected';
  private returnSelectPromise: Promise<void> | null = null;
  private suppressDisconnectNotice = false;
  private activeCharIdNum = 0;
  private activeCharName = '';
  private activeMapIdNum = 1;
  private isOnline = false;
  private factionState: FactionId | null = null;
  private charListBuffer: SavedCharacter[] = [];
  private occupiedCharSlots = new Set<number>();
  private heartbeatTimer: number | null = null;
  private moveSuppressedUntil = 0;
  private remotePlayers = new Map<number, PlayerNetState>();
  private serverNpcs = new Map<number, ServerNpcState>();
  private serverNpcsEmitTimer: number | null = null;
  private serverMobs = new Map<number, ServerMobZoneState>();
  private charListSyncTimer: number | null = null;
  private shapeAsked = new Set<number>();
  private pendingShapeIds = new Set<number>();
  private learnedSkills: Array<{ skillId: number; level: number; slot: number; cooldownSec: number }> = [];
  private zoneEntered = false;
  private zoneEnterConfirmed = false;
  private zoneEnterGen = 0;
  private rxSinceZoneEnter = 0;
  private probeAckReceived = false;
  private lastMoveSentAt = 0;
  private lastMovePayloadPos: { x: number; y: number; z: number; dir: number } | null = null;
  private activeExpStart = 0;
  private activeExpCur = 0;
  private inServerParty = false;
  private inServerRaid = false;
  private pendingAutoAlliance = false;
  private duelOpponentCharId: number | null = null;
  private duelOpponentName: string | null = null;
  private duelStartedAnnounced = false;
  private lastOutgoingDuel: { targetCharId: number; targetName: string; sentAt: number } | null = null;
  private lastOutgoingParty: { targetCharId: number; targetName: string; isAlliance: boolean; sentAt: number } | null = null;
  private pendingGmClearTarget: { inventory: string | null; equipment: string | null } = {
    inventory: null,
    equipment: null,
  };

  constructor(events?: ShaiyaClientEvents) {
    if (events) this.events = events;
    this.transport = new ShaiyaTransport({
      onPacket: (ch, raw) => this.handleIncomingFrame(ch, raw),
      onClose: (ch, reason) => this.handleChannelClose(ch, reason),
      onError: (ch, msg) => this.handleChannelError(ch, msg),
    });
  }

  setEvents(events: ShaiyaClientEvents): void {
    this.events = events;
  }

  getEndpoint(): ShaiyaEndpointConfig {
    return this.endpoint;
  }

  get online(): boolean {
    return this.isOnline;
  }

  get hasActiveSession(): boolean {
    return this.isOnline || this.lastCredentials !== null;
  }

  get currentSession(): ShaiyaLoginSession | null {
    return this.session;
  }

  getActiveCharId(): string | null {
    return this.activeCharIdNum > 0 ? `srv-${this.activeCharIdNum}` : null;
  }

  getActiveCharNumId(): number {
    return this.activeCharIdNum;
  }

  getActiveMapId(): number {
    return this.activeMapIdNum;
  }

  getPrivilege(): number {
    return this.session?.privilege ?? 0;
  }

  getDuelBlockReason(targetCharId: number): string | null {
    if (!this.isOnline || this.worldPhase !== 'in_world') {
      return 'No hay sesión de juego activa.';
    }
    if (!this.zoneEntered || !this.zoneEnterConfirmed) {
      return 'Sincronizando entrada al mapa; espera 1 segundo.';
    }
    if (!targetCharId || targetCharId <= 0) {
      return 'No se resolvió el ID del jugador objetivo en el servidor.';
    }
    if (targetCharId === this.activeCharIdNum) {
      return 'No puedes retarte a ti mismo.';
    }
    return null;
  }

  resolveServerNpcObjectId(npcType = 2, npcTypeId?: number, nearX?: number, nearZ?: number): number {
    let bestId = 0;
    let bestDist = Number.POSITIVE_INFINITY;
    const hasCoords = typeof nearX === 'number' && typeof nearZ === 'number';
    for (const npc of this.serverNpcs.values()) {
      if (npc.npcType !== npcType) continue;
      if (typeof npcTypeId === 'number' && npcTypeId > 0 && npc.npcTypeId !== npcTypeId) continue;
      if (!hasCoords) return npc.objectId;
      const dist = Math.hypot(npc.x - nearX!, npc.z - nearZ!);
      if (dist < bestDist) {
        bestDist = dist;
        bestId = npc.objectId;
      }
    }
    if (bestId > 0) return bestId;
    if (hasCoords) {
      for (const npc of this.serverNpcs.values()) {
        if (npc.npcType !== npcType) continue;
        const dist = Math.hypot(npc.x - nearX!, npc.z - nearZ!);
        if (dist <= 32 && dist < bestDist) {
          bestDist = dist;
          bestId = npc.objectId;
        }
      }
    }
    return bestId;
  }

  suppressMoveFor(ms: number): void {
    this.moveSuppressedUntil = Math.max(this.moveSuppressedUntil, Date.now() + ms);
  }

  private startHeartbeat(): void {
    this.stopHeartbeat();
    // Send initial transport keepalive 0x0003 right away (matches WorldClient tickLoop)
    if (this.isOnline) {
      void this.sendPacket('game', OP_HEARTBEAT, new Uint8Array(0), true).catch(() => {});
    }
    // On native Android, ShaiyaTcpPlugin runs a dedicated 45s 0x0003 daemon immune to WebView timer throttling.
    if (this.nativeGameManaged) {
      return;
    }
    this.heartbeatTimer = window.setInterval(() => {
      if (!this.isOnline) return;
      void this.sendPacket('game', OP_HEARTBEAT, new Uint8Array(0), true).catch(() => {});
      // Idle 0x0501 keepalive only once zone state 4 is entered and not channeling town recall
      const now = Date.now();
      if (
        this.worldPhase === 'in_world' &&
        this.zoneEntered &&
        this.zoneEnterConfirmed &&
        now >= this.moveSuppressedUntil &&
        this.lastMovePayloadPos &&
        now - this.lastMoveSentAt >= 45000
      ) {
        const p = this.lastMovePayloadPos;
        const idleMove = new PacketWriter()
          .u8(0)
          .u16(p.dir)
          .f32(p.x)
          .f32(p.y)
          .f32(p.z)
          .toUint8Array();
        this.lastMoveSentAt = now;
        void this.sendPacket('game', OP_PLAYER_MOVE, idleMove, true).catch(() => {});
      }
    }, 40000);
  }

  private stopHeartbeat(): void {
    if (this.heartbeatTimer !== null) {
      window.clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
  }

  private handleChannelError(channel: TcpChannelName, message: string): void {
    logNet(`ERR:${channel}`, message);
    const err = new Error(message);
    const list = channel === 'login' ? this.loginWaiters : this.waiters;
    while (list.length > 0) {
      const w = list.shift();
      if (w) {
        window.clearTimeout(w.timer);
        w.reject(err);
      }
    }
    if (channel === 'game') {
      this.worldPhase = 'disconnected';
      if (this.isOnline) {
        this.isOnline = false;
        this.stopHeartbeat();
        if (!this.suppressDisconnectNotice) {
          this.events.onDisconnected?.(message);
        }
      }
    }
  }

  private handleChannelClose(channel: TcpChannelName, reason?: string): void {
    const msg = reason || `Desconectado del canal ${channel}`;
    logNet(`CLOSE:${channel}`, msg);
    const list = channel === 'login' ? this.loginWaiters : this.waiters;
    while (list.length > 0) {
      const w = list.shift();
      if (w) {
        window.clearTimeout(w.timer);
        w.reject(new Error(msg));
      }
    }
    if (channel === 'game') {
      this.worldPhase = 'disconnected';
      if (this.isOnline) {
        this.isOnline = false;
        this.stopHeartbeat();
        if (!this.suppressDisconnectNotice) {
          this.events.onDisconnected?.(msg);
        }
      }
    }
  }

  private waitForPacket(
    channel: TcpChannelName,
    opcodes: number[],
    timeoutMs = 5500
  ): Promise<{ opcode: number; payload: Uint8Array }> {
    const p = new Promise<{ opcode: number; payload: Uint8Array }>((resolve, reject) => {
      const list = channel === 'login' ? this.loginWaiters : this.waiters;
      const timer = window.setTimeout(() => {
        const idx = list.indexOf(entry);
        if (idx >= 0) list.splice(idx, 1);
        const hexOps = opcodes.map((o) => `0x${o.toString(16).toUpperCase()}`).join(',');
        reject(new Error(`El servidor (${this.endpoint.host}) no respondió a ${hexOps} a tiempo.`));
      }, timeoutMs);
      const entry: PendingWaiter = { opcodes, resolve, reject, timer };
      list.push(entry);
    });
    // Mark as observed so failing before awaiting this promise never emits an unhandledrejection
    p.catch(() => {});
    return p;
  }

  private resolveWaiters(
    channel: TcpChannelName,
    opcode: number,
    payload: Uint8Array
  ): boolean {
    const list = channel === 'login' ? this.loginWaiters : this.waiters;
    const idx = list.findIndex((w) => w.opcodes.includes(opcode));
    if (idx < 0) return false;
    const [w] = list.splice(idx, 1);
    window.clearTimeout(w.timer);
    w.resolve({ opcode, payload });
    return true;
  }

  private async sendPacket(
    channel: TcpChannelName,
    opcode: number,
    payload: Uint8Array,
    encrypted = true
  ): Promise<void> {
    const native = this.transport.getNativePlugin();
    if (channel === 'game' && this.nativeGameManaged && native) {
      logNet(
        'TX:game',
        `native sendGamePacket op=0x${opcode.toString(16).toUpperCase()} len=${payload.length}`,
        true
      );
      await native.sendGamePacket({
        channel: 'game',
        opcode,
        payload: payload.length > 0 ? bytesToBase64(payload) : '',
      });
      return;
    }

    const plain = new Uint8Array(2 + payload.length);
    plain[0] = opcode & 0xff;
    plain[1] = (opcode >>> 8) & 0xff;
    plain.set(payload, 2);

    let outBody: Uint8Array = plain;
    if (encrypted) {
      if (channel === 'login' && this.loginEnc) {
        outBody = this.loginEnc.process(plain);
      } else if (channel === 'game' && this.gameEnc) {
        outBody = this.gameEnc.process(plain);
      }
    }
    logNet(
      `TX:${channel}`,
      `op=0x${opcode.toString(16).toUpperCase()} len=${plain.length} enc=${encrypted}`,
      channel === 'game' && this.nativeGameManaged
    );
    await this.transport.sendFrame(channel, outBody);
  }

  private handleIncomingFrame(channel: TcpChannelName, rawBody: Uint8Array): void {
    let body = rawBody;
    if (channel === 'login' && this.loginDec) {
      body = this.loginDec.process(rawBody);
    } else if (channel === 'game') {
      if (this.nativeGameManaged) {
        body = rawBody;
      } else if (this.gameRxUseXor && this.gameXorDec) {
        body = this.gameXorDec.process(rawBody);
      } else if (this.gameAesDec) {
        body = this.gameAesDec.process(rawBody);
      } else if (this.gameDec) {
        body = this.gameDec.process(rawBody);
      } else if (
        rawBody.length >= 2 &&
        (rawBody[0] | (rawBody[1] << 8)) !== OP_GAME_HANDSHAKE &&
        this.loginAesKey &&
        this.loginAesIv
      ) {
        const gameIv = sha256(this.loginAesIv).subarray(0, 16);
        const testDec = new Aes128CtrStream(this.loginAesKey, gameIv);
        const candidate = testDec.process(rawBody);
        if ((candidate[0] | (candidate[1] << 8)) === OP_GAME_HANDSHAKE) {
          this.gameAesDec = testDec;
          this.gameDec = testDec;
          this.gameEnc = new Aes128CtrStream(this.loginAesKey, gameIv);
          body = candidate;
          logNet('CRYPTO:game', '0xA301 arrived AES-CTR encrypted; keeping continuous AES-CTR stream');
        }
      }
    }
    if (body.length < 2) return;
    const opcode = body[0] | (body[1] << 8);
    const payload = body.subarray(2);
    logNet(
      `RX:${channel}`,
      `op=0x${opcode.toString(16).toUpperCase()} len=${payload.length}`,
      channel === 'game' && this.nativeGameManaged
    );

    if (channel === 'game') {
      if (this.zoneEntered && !this.zoneEnterConfirmed) {
        this.rxSinceZoneEnter++;
      }
      this.handleGameAsyncPacket(opcode, payload);
    }

    this.resolveWaiters(channel, opcode, payload);
  }

  private upsertServerCharacter(ch: SavedCharacter): void {
    const idx = this.charListBuffer.findIndex((existing) =>
      ch.serverCharId && existing.serverCharId
        ? existing.serverCharId === ch.serverCharId
        : ch.slot !== undefined && existing.slot === ch.slot
    );
    if (idx >= 0) {
      this.charListBuffer[idx] = ch;
    } else {
      this.charListBuffer.push(ch);
    }
    this.charListBuffer.sort((a, b) => (a.slot ?? 99) - (b.slot ?? 99));
    if (this.session) {
      this.session.characters = [...this.charListBuffer];
    }
    this.events.onCharactersSync?.([...this.charListBuffer]);
  }

  private parse34BEntry(
    reader: PacketReader,
    isMoveFormat: boolean
  ): { bag: number; slot: number; item: InventoryItem | null } {
    const bag = reader.u8();
    const slot = reader.u8();
    const type = reader.u8();
    const typeId = reader.u8();
    let count = 0;
    let quality = 0;
    if (isMoveFormat) {
      // 0x0204 moveFmt: count@+4 u8, quality@+5 u16, gems@+7..12, craftName@+13..33
      count = reader.u8();
      quality = reader.u16();
    } else {
      // 0x0106 loadFmt: quality@+4 u16, gems@+6..11, count@+12 u8, craftName@+13..33
      quality = reader.u16();
    }
    const gems: number[] = [];
    for (let g = 0; g < 6; g++) gems.push(reader.u8());
    if (!isMoveFormat) {
      count = reader.u8();
    }
    const craftName = reader.fixedString(21).trim();
    if (type === 0 && typeId === 0) {
      return { bag, slot, item: null };
    }
    return {
      bag,
      slot,
      item: parseServerItemToInventory(bag, slot, type, typeId, count, quality, gems, craftName),
    };
  }

  private handleGameAsyncPacket(opcode: number, payload: Uint8Array): void {
    // Switch Web/PWA ps_game RX stream between continuous AES-CTR and 4096B length-XOR.
    // TX (gameEnc) always remains continuous AES-128-CTR as required by ps_game (0x0104, 0x0201, 0x0501, etc.).
    if (!this.nativeGameManaged && opcode === OP_GAME_XOR_KEY_1) {
      if (payload.length >= 16) {
        this.gameXorDec = new ShaiyaXorCipher(payload.subarray(0, 16));
      }
      if (this.gameXorDec && (this.gameCryptoMode === 2 || payload.length >= 16)) {
        this.gameRxUseXor = true;
        this.gameDec = this.gameXorDec;
        logNet('CRYPTO:game', 'RX switched to 4096B XOR on 0x010B (TX remains AES-CTR)');
      }
      return;
    }

    if (opcode === OP_CHAR_RETURN_SELECT) {
      if (!this.nativeGameManaged) {
        if (payload.length === 16 && this.worldPhase !== 'in_world' && this.worldPhase !== 'returning_to_select') {
          this.gameXorDec = new ShaiyaXorCipher(payload.subarray(0, 16));
          this.gameRxUseXor = true;
          this.gameDec = this.gameXorDec;
          logNet('CRYPTO:game', 'RX switched to 4096B XOR on 0x0107(16B seed)');
          return;
        }
        this.gameRxUseXor = false;
        if (this.gameAesDec) {
          this.gameDec = this.gameAesDec;
        }
        logNet('CRYPTO:game', 'RX returned to continuous AES-CTR on 0x0107');
      }

      if (this.worldPhase === 'in_world') {
        const failedReturn = payload.length >= 1 && payload.length !== 16 && payload[0] !== 0;
        if (!failedReturn) {
          logNet('GAME', 'Server returned character to select via 0x0107 while in world');
          this.zoneEnterGen++;
          this.zoneEntered = false;
          this.zoneEnterConfirmed = false;
          this.moveSuppressedUntil = 0;
          this.pendingShapeIds.clear();
          this.inServerParty = false;
          this.inServerRaid = false;
          this.pendingAutoAlliance = false;
          this.learnedSkills = [];
          this.lastMovePayloadPos = null;
          this.activeCharIdNum = 0;
          this.activeCharName = '';
          this.clearRemotePlayers();
          this.clearServerNpcs();
          this.worldPhase = 'char_select';
          this.charListBuffer = [];
          this.occupiedCharSlots.clear();
          if (this.session) {
            this.session.characters = [];
          }
          if (this.charListSyncTimer !== null) {
            window.clearTimeout(this.charListSyncTimer);
          }
          this.charListSyncTimer = window.setTimeout(() => {
            this.charListSyncTimer = null;
            this.events.onReturnToCharSelect?.('death_ultimate', [...this.charListBuffer]);
          }, 550);
        }
        return;
      }
    }

    const r = new PacketReader(payload);
    if (opcode === OP_ACCOUNT_FACTION && r.remaining >= 1) {
      const country = r.u8();
      const f: FactionId | null = country === 0 ? 'luz' : country === 1 ? 'furia' : null;
      this.factionState = f;
      if (this.session) this.session.faction = f;
      if (f) {
        logNet('GAME', `Faction synced from 0x0109: ${f} (country=${country})`);
        this.events.onFactionSync?.(f);
      }
      return;
    }

    if (opcode === OP_CHAR_LIST) {
      if (payload.length >= 5) {
        const rawSlot = payload[0];
        const rawCharId = (payload[1] | (payload[2] << 8) | (payload[3] << 16) | (payload[4] << 24)) >>> 0;
        if (rawSlot >= 0 && rawSlot <= 4) {
          if (rawCharId > 0) {
            this.occupiedCharSlots.add(rawSlot);
          } else {
            this.occupiedCharSlots.delete(rawSlot);
          }
        }
      }
      const parsed = this.parseCharacterListPayload(payload);
      if (parsed.length > 0) {
        for (const ch of parsed) {
          logNet('GAME', `Char synced 0x0101: slot=${ch.slot} id=${ch.serverCharId} name=${ch.name} lv=${ch.level}`);
          this.upsertServerCharacter(ch);
        }
      } else if (payload.length >= 5) {
        const slot = payload[0];
        const charId = (payload[1] | (payload[2] << 8) | (payload[3] << 16) | (payload[4] << 24)) >>> 0;
        const isDeletedSlot =
          charId > 0 &&
          ((payload.length >= 98 && payload[91] !== 0) ||
            (payload.length >= 80 && payload.length < 98 && payload[73] !== 0));
        if (isDeletedSlot) {
          const delByte = payload.length >= 98 ? payload[91] : payload[73];
          logNet('GAME', `Slot ${slot} ocupado pendiente de borrado (id=${charId}, del=${delByte})`);
        }
        const before = this.charListBuffer.length;
        this.charListBuffer = this.charListBuffer.filter(
          (c) => c.slot !== slot && !(charId > 0 && c.serverCharId === charId)
        );
        if (this.charListBuffer.length !== before) {
          logNet('GAME', `Cleared empty/deleted char slot=${slot} id=${charId} from 0x0101`);
          if (this.session) {
            this.session.characters = [...this.charListBuffer];
          }
          this.events.onCharactersSync?.([...this.charListBuffer]);
        }
      }
      return;
    }

    // 0x0105 Character Details: statPts@0, skillPts@2, maxHp@4, maxMp@8, maxSp@12, expStart@18, expNext@22, expCur@26, gold@30, x@34, y@38, z@42
    if (opcode === OP_CHAR_DETAILS && r.remaining >= 34) {
      const usableStatPoints = r.u16();
      const usableSkillPoints = r.u16();
      const maxHp = r.u32();
      const maxMp = r.u32();
      const maxSp = r.u32();
      r.skip(2); // @16..17
      const expStart = r.u32();
      const expNext = r.u32();
      const expCur = r.u32();
      const gold = r.u32();
      this.activeExpStart = expStart;
      this.activeExpCur = expCur;
      const maxExp = Math.max(100, expNext > expStart ? expNext - expStart : expNext);
      const relExp = Math.max(0, expCur - expStart);
      this.events.onStatsSync?.({
        usableStatPoints,
        usableSkillPoints,
        maxHp,
        hp: maxHp,
        maxMp,
        mp: maxMp,
        maxSp,
        sp: maxSp,
        exp: relExp,
        maxExp,
        gold,
      });
      if (r.remaining >= 12) {
        const rawX = r.f32();
        const y = r.f32();
        const rawZ = r.f32();
        if (Number.isFinite(rawX) && Number.isFinite(rawZ)) {
          const centered = serverCoordsToCentered(this.activeMapIdNum, rawX, rawZ);
          this.events.onPlayerSpawn?.({ x: centered.x, y, z: centered.z, yaw: 0.4 });
        }
      }
      return;
    }

    // 0x0106 Inventory & Warehouse Items (34B stride)
    if (opcode === OP_CHAR_INVENTORY && payload.length >= 34) {
      if (payload.length % 34 === 1) r.skip(1);
      const count = Math.floor(r.remaining / 34);
      const invItems: InventoryItem[] = [];
      const whItems: InventoryItem[] = [];
      for (let i = 0; i < count; i++) {
        const parsed = this.parse34BEntry(r, false);
        if (!parsed.item) continue;
        if (parsed.bag === 100) whItems.push(parsed.item);
        else invItems.push(parsed.item);
      }
      if (invItems.length > 0) this.events.onInventorySync?.(invItems, false);
      if (whItems.length > 0) this.events.onWarehouseSync?.(whItems, false);
      return;
    }

    // 0x0204 Item Move RX (src 34B + dst 34B + optional gold@68 u32)
    if (opcode === OP_ITEM_MOVE && payload.length >= 68) {
      const src = this.parse34BEntry(r, true);
      const dst = this.parse34BEntry(r, true);
      const gold = r.remaining >= 4 ? r.u32() : undefined;
      if (typeof gold === 'number') {
        this.events.onStatsSync?.({ gold });
      }
      this.events.onItemMoveSync?.({
        srcBag: src.bag,
        srcSlot: src.slot,
        dstBag: dst.bag,
        dstSlot: dst.slot,
        srcItem: src.item ?? undefined,
        dstItem: dst.item ?? undefined,
        gold,
      });
      return;
    }

    // 0x0108 Learned Skills {count u8, count * [skillId u16, level u8, b2 u8, cooldownSec u32]}
    if (opcode === OP_CHAR_SKILLS && payload.length >= 1) {
      const count = r.u8();
      const parsed: Array<{ skillId: number; level: number; slot: number; cooldownSec: number }> = [];
      for (let i = 0; i < count && r.remaining >= 8; i++) {
        const skillId = r.u16();
        const level = r.u8();
        r.u8(); // server b2
        const cooldownSec = r.u32();
        parsed.push({ skillId, level, slot: i, cooldownSec });
      }
      this.learnedSkills = parsed;
      logNet('GAME', `0x0108 learned skills synced: count=${parsed.length}`);
      this.events.onSkillsSync?.(parsed);
      return;
    }

    // 0x0209 Skill Learn/Upgrade Ack {res u8, serverSlot u8, skillId u16, level u8}
    if (opcode === OP_SKILL_UPGRADE && payload.length >= 5) {
      const res = r.u8();
      r.u8(); // serverSlot
      const skillId = r.u16();
      const level = r.u8();
      if (res === 0 && skillId > 0) {
        const existingIdx = this.learnedSkills.findIndex((s) => s.skillId === skillId);
        if (existingIdx >= 0) {
          this.learnedSkills[existingIdx] = { ...this.learnedSkills[existingIdx], level };
        } else {
          this.learnedSkills.push({
            skillId,
            level,
            slot: this.learnedSkills.length,
            cooldownSec: 0,
          });
        }
        logNet('GAME', `0x0209 learned skillId=${skillId} lv=${level} slot=${existingIdx >= 0 ? existingIdx : this.learnedSkills.length - 1}`);
        this.events.onSkillUpgraded?.({ skillId, level, ok: true });
      } else if (res !== 0) {
        this.events.onSkillUpgraded?.({ skillId, level, ok: false });
      }
      return;
    }

    // 0x0205 Item Gain: {bag u8, slot u8, type u8, typeId u8, count u8, quality u16, gems[6], craftName[21]}
    if (opcode === OP_ITEM_GAIN && payload.length >= 5) {
      const bag = r.u8();
      const slot = r.u8();
      const type = r.u8();
      const typeId = r.u8();
      const count = r.u8();
      const quality = r.remaining >= 2 ? r.u16() : 0;
      const gems =
        r.remaining >= 6
          ? [r.u8(), r.u8(), r.u8(), r.u8(), r.u8(), r.u8()]
          : [0, 0, 0, 0, 0, 0];
      const craftName = r.remaining >= 21 ? r.fixedString(21).trim() : '';
      if (type > 0 && typeId > 0) {
        const item = parseServerItemToInventory(bag, slot, type, typeId, count, quality, gems, craftName);
        this.events.onItemGain?.(item);
      }
      return;
    }

    // 0x020A Portal error ack {portalIdx u8, code u8}
    if (opcode === OP_PORTAL_USE && payload.length >= 2) {
      const portalIdx = r.u8();
      const errCode = r.u8();
      logNet('GAME', `0x020A portal response portalIdx=${portalIdx} code=${errCode}`);
      this.moveSuppressedUntil = 0;
      this.events.onPortalError?.(portalIdx, errCode);
      return;
    }

    // 0x020C GateKeeper ack {ok u8, goldRemaining u32}
    if (opcode === OP_GATEKEEPER_TELEPORT && payload.length >= 1) {
      const ok = r.u8() === 1;
      const goldRemaining = r.remaining >= 4 ? r.u32() : undefined;
      logNet('GAME', `0x020C gatekeeper ack ok=${ok} gold=${goldRemaining ?? 'n/a'}`);
      if (typeof goldRemaining === 'number') {
        this.events.onStatsSync?.({ gold: goldRemaining });
      }
      if (!ok) {
        this.moveSuppressedUntil = 0;
      }
      this.events.onGateKeeperResult?.(ok, goldRemaining);
      return;
    }

    // 0x0E01 GameNpcZoneEnterOutgoing {objectId u32, npcType u8, npcTypeId u16, x f32, y f32, z f32, direction u16}
    if (opcode === OP_NPC_ENTER && payload.length >= 19) {
      if (this.zoneEntered && !this.zoneEnterConfirmed) {
        this.confirmZoneState4('0x0E01');
      }
      const objectId = r.u32();
      const npcType = r.u8();
      const npcTypeId = r.u16();
      const rawX = r.f32();
      const rawY = r.f32();
      const rawZ = r.f32();
      const rawDir = r.remaining >= 2 ? r.u16() : 0;
      if (Number.isFinite(rawX) && Number.isFinite(rawZ)) {
        const centered = serverCoordsToCentered(this.activeMapIdNum, rawX, rawZ);
        const dirRad = (rawDir / 360) * Math.PI * 2;
        this.serverNpcs.set(objectId, {
          objectId,
          npcType,
          npcTypeId,
          x: centered.x,
          y: Number.isFinite(rawY) ? rawY : 0,
          z: centered.z,
          direction: dirRad,
        });
        this.scheduleEmitServerNpcs();
      }
      return;
    }

    // 0x0E02 GameNpcZoneLeaveOutgoing {objectId u32}
    if (opcode === OP_NPC_LEAVE && payload.length >= 4) {
      if (this.zoneEntered && !this.zoneEnterConfirmed) {
        this.confirmZoneState4('0x0E02');
      }
      const objectId = r.u32();
      if (this.serverNpcs.delete(objectId)) {
        this.scheduleEmitServerNpcs();
      }
      return;
    }

    // 0x0E03 GameNpcMoveOutgoing {objectId u32, motion u8, x f32, y f32, z f32}
    if (opcode === OP_NPC_MOVE && payload.length >= 17) {
      const objectId = r.u32();
      const motion = r.u8();
      const rawX = r.f32();
      const rawY = r.f32();
      const rawZ = r.f32();
      const prev = this.serverNpcs.get(objectId);
      if (prev && Number.isFinite(rawX) && Number.isFinite(rawZ)) {
        const centered = serverCoordsToCentered(this.activeMapIdNum, rawX, rawZ);
        const dx = centered.x - prev.x;
        const dz = centered.z - prev.z;
        const direction = Math.hypot(dx, dz) > 0.05 ? Math.atan2(dx, dz) : prev.direction;
        this.serverNpcs.set(objectId, {
          ...prev,
          x: centered.x,
          y: Number.isFinite(rawY) ? rawY : prev.y,
          z: centered.z,
          direction,
          motion,
        });
        this.scheduleEmitServerNpcs();
      }
      return;
    }

    // 0x0401 Zone Item Enter {objectId u32, enterType u8, type u8, typeId u8, count u8, x f32, y f32, z f32}
    if (opcode === OP_ZONE_ITEM_ENTER && payload.length >= 19) {
      const objectId = r.u32();
      const enterType = r.u8();
      const type = r.u8();
      const typeId = r.u8();
      const count = r.u8();
      const rawX = r.f32();
      const rawY = r.f32();
      const rawZ = r.f32();
      if (Number.isFinite(rawX) && Number.isFinite(rawZ)) {
        const centered = serverCoordsToCentered(this.activeMapIdNum, rawX, rawZ);
        const isGold = type === 26 || (type === 0 && count > 0);
        const meta = !isGold && type > 0 && typeId > 0 ? resolveShaiyaItemMeta(type, typeId) : undefined;
        const rarity: DropRarity =
          !isGold && (type === 95 || type === 30 || type === 44)
            ? (type === 95 ? 'boss' : 'rare')
            : 'normal';
        const drop: GroundDropEntity = {
          id: `srv-drop-${objectId}`,
          serverObjectId: objectId,
          mapId: this.activeMapIdNum,
          x: centered.x,
          y: Number.isFinite(rawY) ? rawY : 0,
          z: centered.z,
          isGold,
          goldAmount: isGold ? Math.max(10, count * 100 || 250) : undefined,
          type: isGold ? 26 : type,
          typeId: isGold ? 1 : typeId,
          qty: Math.max(1, count || 1),
          name: isGold ? 'Oro' : (meta?.name ?? `Objeto (${type}:${typeId})`),
          rarity,
          createdAt: Date.now(),
          sourceMobName: enterType === 2 ? 'Monstruo' : undefined,
        };
        this.events.onZoneDropEnter?.(drop);
      }
      return;
    }

    // 0x0402 Zone Item Leave {objectId u32}
    if (opcode === OP_ZONE_ITEM_LEAVE && payload.length >= 4) {
      const objectId = r.u32();
      this.events.onZoneDropLeave?.(objectId);
      return;
    }

    // 0x0601 Mob Zone Enter {objectId u32, unk u8, mobId u16, x f32, z f32}
    if (opcode === OP_MOB_ENTER && payload.length >= 15) {
      if (this.zoneEntered && !this.zoneEnterConfirmed) {
        this.confirmZoneState4('0x0601');
      }
      const objectId = r.u32();
      r.u8();
      const mobId = r.u16();
      const rawX = r.f32();
      const rawZ = r.f32();
      if (Number.isFinite(rawX) && Number.isFinite(rawZ)) {
        const centered = serverCoordsToCentered(this.activeMapIdNum, rawX, rawZ);
        this.serverMobs.set(objectId, { objectId, mobId, x: centered.x, z: centered.z });
        this.events.onServerMobsSync?.(Array.from(this.serverMobs.values()));
      }
      return;
    }

    // 0x0602 Mob Zone Leave {objectId u32}
    if (opcode === OP_MOB_LEAVE && payload.length >= 4) {
      const objectId = r.u32();
      if (this.serverMobs.delete(objectId)) {
        this.events.onServerMobsSync?.(Array.from(this.serverMobs.values()));
      }
      return;
    }

    // 0x0603 Mob Move {objectId u32, motion u8, x f32, z f32}
    if (opcode === OP_MOB_MOVE && payload.length >= 13) {
      const objectId = r.u32();
      r.u8(); // motion
      const rawX = r.f32();
      const rawZ = r.f32();
      if (Number.isFinite(rawX) && Number.isFinite(rawZ)) {
        const centered = serverCoordsToCentered(this.activeMapIdNum, rawX, rawZ);
        const cur = this.serverMobs.get(objectId);
        if (cur) {
          this.serverMobs.set(objectId, { ...cur, x: centered.x, z: centered.z });
          this.events.onServerMobsSync?.(Array.from(this.serverMobs.values()));
        }
      }
      return;
    }

    // 0x0305 Mob Health {objectId u32, health u32}
    if (opcode === OP_MOB_HEALTH && payload.length >= 8) {
      const objectId = r.u32();
      const hp = r.u32();
      const cur = this.serverMobs.get(objectId);
      if (cur) {
        this.serverMobs.set(objectId, { ...cur, hp });
        this.events.onServerMobsSync?.(Array.from(this.serverMobs.values()));
      }
      return;
    }

    // 0x020B Map Teleport / Anti-speedhack correction
    if (opcode === OP_MAP_TELEPORT && payload.length >= 13) {
      let targetObjId = 0;
      let mapId = 1;
      let x = 0;
      let y = 0;
      let z = 0;
      if (payload.length === 13) {
        mapId = r.u8();
        x = r.f32();
        y = r.f32();
        z = r.f32();
      } else if (payload.length === 14) {
        mapId = r.u16();
        x = r.f32();
        y = r.f32();
        z = r.f32();
      } else if (payload.length >= 18) {
        targetObjId = r.u32();
        if (payload.length > 18) r.skip(payload.length - 18);
        mapId = r.u16();
        x = r.f32();
        y = r.f32();
        z = r.f32();
      }
      if (targetObjId > 0 && this.activeCharIdNum > 0 && targetObjId !== this.activeCharIdNum) {
        logNet('GAME', `Ignoring 0x020B for other object id=${targetObjId} (mine=${this.activeCharIdNum})`);
        return;
      }
      if (Number.isFinite(x) && Number.isFinite(z)) {
        const mapChanged = mapId !== this.activeMapIdNum;
        this.activeMapIdNum = mapId;
        this.suppressMoveFor(mapChanged ? 6500 : 1200);
        if (mapChanged) {
          this.clearRemotePlayers();
          this.clearServerNpcs();
          this.scheduleZoneReenter(mapId);
        } else if (this.zoneEntered && !this.zoneEnterConfirmed) {
          this.confirmZoneState4('0x020B same-map');
        }
        const centered = serverCoordsToCentered(mapId, x, z);
        logNet('GAME', `0x020B teleport applied map=${mapId} (changed=${mapChanged}) srv=(${x.toFixed(1)},${z.toFixed(1)})`);
        this.events.onMapChange?.({ mapId, x: centered.x, y, z: centered.z });
      }
      return;
    }

    // 0x0201 Zone Enter: server announces nearby player {id u32, flag u8, dir u16, x f32, y f32, z f32}
    if (opcode === OP_ZONE_ENTER && payload.length >= 19) {
      if (this.zoneEntered && !this.zoneEnterConfirmed) {
        this.confirmZoneState4('0x0201');
      }
      const id = r.u32();
      r.u8();
      const dir = r.u16();
      const rawX = r.f32();
      const y = r.f32();
      const rawZ = r.f32();
      if (id === this.activeCharIdNum) {
        this.confirmZoneState4('self 0x0201');
      }
      if (Number.isFinite(rawX) && Number.isFinite(rawZ) && Math.abs(rawX) < 5000 && Math.abs(rawZ) < 5000) {
        const centered = serverCoordsToCentered(this.activeMapIdNum, rawX, rawZ);
        const yaw = ((dir % 360) / 360) * Math.PI * 2;
        if (id === this.activeCharIdNum) {
          this.events.onPlayerSpawn?.({ x: centered.x, y, z: centered.z, yaw });
        } else {
          this.upsertRemotePosition(id, centered.x, y, centered.z, yaw, 'IDLE');
          this.requestPlayerShape(id);
        }
      }
      return;
    }

    // 0x0202 Zone Leave: {id u32}
    if (opcode === OP_ZONE_LEAVE && payload.length >= 4) {
      if (this.zoneEntered && !this.zoneEnterConfirmed) {
        this.confirmZoneState4('0x0202');
      }
      const goneId = r.u32();
      if (goneId === this.activeCharIdNum) {
        this.probeAckReceived = true;
      } else {
        this.shapeAsked.delete(goneId);
        this.pendingShapeIds.delete(goneId);
        if (this.remotePlayers.delete(goneId)) {
          this.emitRemotePlayers();
        }
      }
      return;
    }

    // 0x0303 TP_USER_GETSHAPE: full self or remote player appearance + kills + equipment slots
    if (opcode === OP_PLAYER_SPAWN) {
      if (this.zoneEntered && !this.zoneEnterConfirmed) {
        this.confirmZoneState4('0x0303');
      }
      if (payload.length >= 20) {
        const id = r.u32();
        const country = payload[6] ?? 255;
        const shapeFaction: FactionId | undefined =
          country === 0 ? 'luz' : country === 1 ? 'furia' : undefined;
        const kills =
          payload.length >= 19
            ? (payload[15] | (payload[16] << 8) | (payload[17] << 16) | (payload[18] << 24)) >>> 0
            : 0;
        const shapeInfo = this.extractShapeInfo(payload);

        if (id === this.activeCharIdNum) {
          this.probeAckReceived = true;
          this.confirmZoneState4('self 0x0303');
          if (shapeFaction && !this.factionState) {
            this.factionState = shapeFaction;
            if (this.session) this.session.faction = shapeFaction;
            this.events.onFactionSync?.(shapeFaction);
          }
          if (shapeInfo.name) {
            this.activeCharName = shapeInfo.name;
            const charIdx = this.charListBuffer.findIndex((c) => c.serverCharId === id);
            if (charIdx >= 0 && this.charListBuffer[charIdx].name !== shapeInfo.name) {
              this.upsertServerCharacter({
                ...this.charListBuffer[charIdx],
                name: shapeInfo.name,
              });
            }
          }
          this.events.onStatsSync?.({
            ...(shapeInfo.name ? { name: shapeInfo.name } : {}),
            ...(payload.length >= 19 ? { kill: kills } : {}),
          });
          logNet(
            'SHAPE',
            `self 0x0303 charId=${id} name=${shapeInfo.name || this.activeCharName} kills=${kills} len=${payload.length}`
          );
          return;
        }

        const family = payload[7] ?? 0;
        const job = payload[11] ?? 0;
        const sex = payload[12] ?? 0;
        const opt = serverTupleToOption(family, job, shapeFaction ?? this.factionState ?? 'luz', sex);
        const resolvedFaction: FactionId = shapeFaction ?? opt.faction;
        const wType = payload.length >= 19 + 6 * 3 ? payload[19 + 15] : 0;
        const wId = payload.length >= 19 + 6 * 3 ? payload[19 + 16] : 0;
        const sType = payload.length >= 19 + 7 * 3 ? payload[19 + 18] : 0;
        const sId = payload.length >= 19 + 7 * 3 ? payload[19 + 19] : 0;
        const armorBodyId = payload.length >= 19 + 2 * 3 ? payload[19 + 4] : 0;
        const mountType = shapeInfo.is17Slot && payload.length >= 19 + 14 * 3 ? payload[19 + 39] : 0;
        const mountIdRaw = shapeInfo.is17Slot && payload.length >= 19 + 14 * 3 ? payload[19 + 40] : 0;
        const wingType = shapeInfo.is17Slot && payload.length >= 19 + 17 * 3 ? payload[19 + 48] : 0;
        const wingIdRaw = shapeInfo.is17Slot && payload.length >= 19 + 17 * 3 ? payload[19 + 49] : 0;
        const existing = this.remotePlayers.get(id);
        const name =
          shapeInfo.name ||
          (existing?.name && !existing.name.startsWith('#') ? existing.name : `#${id}`);

        const wMeta = wType > 0 && wId > 0 ? resolveShaiyaItemMeta(wType, wId) : null;
        const sMeta = sType > 0 && sId > 0 ? resolveShaiyaItemMeta(sType, sId) : null;
        const armorTier: ArmorTier =
          armorBodyId >= 24 ? '20' : armorBodyId >= 12 ? '10' : existing?.armorTier ?? '1';

        const nextRemote: PlayerNetState = {
          id: `srv-${id}`,
          name,
          faction: resolvedFaction,
          className: opt.className,
          level: existing?.level ?? 0,
          prefix: opt.resolvedPrefix,
          mapId: this.activeMapIdNum,
          x: existing?.x ?? 0,
          y: existing?.y ?? 0,
          z: existing?.z ?? 0,
          yaw: existing?.yaw ?? 0,
          anim: existing?.anim ?? 'IDLE',
          hp: existing?.hp ?? 1800,
          maxHp: existing?.maxHp ?? 1800,
          atkPower: existing?.atkPower ?? 160,
          defPower: existing?.defPower ?? 120,
          weaponUrl: wMeta?.name ? opt.weaponUrl : opt.weaponUrl,
          weaponClass: opt.weaponClass,
          shieldUrl: sMeta ? opt.shieldUrl : existing?.shieldUrl ?? opt.shieldUrl,
          armorTier,
          helmetEnabled: payload.length >= 21 ? payload[19] !== 0 : existing?.helmetEnabled ?? false,
          costumeId: existing?.costumeId ?? null,
          wingsId: wingType === 121 && wingIdRaw > 0 ? (existing?.wingsId ?? 'wings_angel') : existing?.wingsId ?? null,
          mountId: mountType === 42 && mountIdRaw > 0 ? (existing?.mountId ?? 'mount_horse') : existing?.mountId ?? null,
          mounted: mountType === 42 && mountIdRaw > 0 ? true : existing?.mounted ?? false,
          kill: payload.length >= 19 ? kills : (existing?.kill ?? 0),
          death: existing?.death ?? 0,
          dead: existing?.dead ?? false,
        };
        logNet('SHAPE', `0x0303 charId=${id} name=${name} kills=${nextRemote.kill ?? 0} len=${payload.length} 17slot=${shapeInfo.is17Slot}`);
        this.remotePlayers.set(id, nextRemote);
        this.emitRemotePlayers();
        return;
      }
      if (r.remaining >= 12) {
        const rawX = r.f32();
        const y = r.f32();
        const rawZ = r.f32();
        const yaw = r.remaining >= 4 ? r.f32() : 0.4;
        if (Number.isFinite(rawX) && Number.isFinite(rawZ)) {
          const centered = serverCoordsToCentered(this.activeMapIdNum, rawX, rawZ);
          this.events.onPlayerSpawn?.({ x: centered.x, y, z: centered.z, yaw });
        }
      }
      return;
    }

    // 0x0501 Incoming remote player movement {id u32, motion u8, dir u16, x f32, y f32, z f32}
    if (opcode === OP_PLAYER_MOVE && payload.length >= 19) {
      if (this.zoneEntered && !this.zoneEnterConfirmed) {
        this.confirmZoneState4('0x0501');
      }
      const id = r.u32();
      if (id === this.activeCharIdNum) {
        this.confirmZoneState4('self 0x0501');
        return;
      }
      const motion = r.u8();
      const dir = r.u16();
      const rawX = r.f32();
      const y = r.f32();
      const rawZ = r.f32();
      if (Number.isFinite(rawX) && Number.isFinite(rawZ) && Math.abs(rawX) < 5000 && Math.abs(rawZ) < 5000) {
        const centered = serverCoordsToCentered(this.activeMapIdNum, rawX, rawZ);
        const yaw = ((dir % 360) / 360) * Math.PI * 2;
        const anim: PlayerNetState['anim'] = motion === 0 ? 'IDLE' : 'RUN_';
        this.upsertRemotePosition(id, centered.x, y, centered.z, yaw, anim);
        if (!this.shapeAsked.has(id)) {
          this.requestPlayerShape(id);
        }
      }
      return;
    }

    // 0x0207 EXP gained {exp u32, bonus u32}
    if (opcode === OP_EXP_GAIN && payload.length >= 4) {
      const expGain = r.u32();
      const bonus = r.remaining >= 4 ? r.u32() : 0;
      if (this.activeExpCur >= 0) {
        this.activeExpCur += expGain + bonus;
        this.events.onStatsSync?.({ exp: Math.max(0, this.activeExpCur - this.activeExpStart) });
      }
      this.events.onExpGain?.(expGain, bonus);
      return;
    }

    // 0x0508 Level Up {id u32, level u16, statPts u16, skillPts u16, [expStart u32, expNext u32]}
    if (opcode === OP_CHAR_LEVEL_UP && payload.length >= 10) {
      const charId = r.u32();
      const level = r.u16();
      const usableStatPoints = r.u16();
      const usableSkillPoints = r.u16();
      if (charId === this.activeCharIdNum) {
        const patch: ShaiyaStatsSyncPatch = { level, usableStatPoints, usableSkillPoints };
        if (r.remaining >= 8) {
          const expStart = r.u32();
          const expNext = r.u32();
          this.activeExpStart = expStart;
          this.activeExpCur = Math.max(this.activeExpCur, expStart);
          patch.exp = Math.max(0, this.activeExpCur - expStart);
          patch.maxExp = Math.max(100, expNext > expStart ? expNext - expStart : expNext);
        }
        this.events.onStatsSync?.(patch);
        this.events.onLevelUp?.(level, usableStatPoints, usableSkillPoints);
      } else {
        const existing = this.remotePlayers.get(charId);
        if (existing) {
          this.remotePlayers.set(charId, { ...existing, level });
          this.emitRemotePlayers();
        }
      }
      return;
    }

    // 0x0208 Stat allocation ack {str, dex, rec, int, wis, luc : u16}
    if (opcode === OP_STAT_ALLOCATE && payload.length >= 12) {
      const sum = r.u16() + r.u16() + r.u16() + r.u16() + r.u16() + r.u16();
      if (sum === 0) {
        this.events.onChat?.('sistema', 'El servidor rechazó la asignación de puntos de estadística.');
      }
      return;
    }

    // 0x0521 Max HP/MP/SP init
    if (opcode === OP_MAX_STATS_INIT && payload.length >= 12) {
      const maxHp = r.u32();
      const maxMp = r.u32();
      const maxSp = r.u32();
      this.events.onStatsSync?.({ maxHp, maxMp, maxSp });
      return;
    }

    // 0x050B Single max stat update {id u32, type u8, val u32}
    if (opcode === OP_MAX_STAT_UPDATE && payload.length >= 9) {
      const charId = r.u32();
      const kind = r.u8();
      const val = r.u32();
      if (charId === this.activeCharIdNum) {
        if (kind === 0) this.events.onStatsSync?.({ maxHp: val });
        else if (kind === 1) this.events.onStatsSync?.({ maxMp: val });
        else if (kind === 2) this.events.onStatsSync?.({ maxSp: val });
      }
      return;
    }

    // 0x0526 TP_USER_STATUS (12 x u32 = 48B)
    if (opcode === OP_PLAYER_STATS && payload.length >= 48) {
      const str = r.u32();
      const rec = r.u32();
      const int = r.u32();
      const wis = r.u32();
      const dex = r.u32();
      const luc = r.u32();
      const atkMin = r.u32();
      const atkMax = r.u32();
      const magicMin = r.u32();
      const magicMax = r.u32();
      const def = r.u32();
      const resist = r.u32();
      this.events.onStatsSync?.({
        str,
        rec,
        int,
        wis,
        dex,
        luc,
        atkMin,
        atkMax,
        magicMin,
        magicMax,
        def,
        resist,
      });
      return;
    }

    if (opcode === OP_PLAYER_STATS && r.remaining >= 12) {
      const hp = r.u32();
      const mp = r.u32();
      const sp = r.u32();
      this.events.onStatsSync?.({ hp, mp, sp });
      return;
    }

    // Damage RX: 0x0502 / 0x0503 / 0x0605 / 0x0511 / 0x0517
    if ((opcode === OP_PLAYER_ATTACK || opcode === OP_PLAYER_ATTACK_PVP) && payload.length >= 15) {
      const atkType = r.u8();
      const attackerId = r.u32();
      const targetId = r.u32();
      const dmgHp = r.u16();
      const dmgSp = r.u16();
      const dmgMp = r.u16();
      void atkType;
      if (targetId === this.activeCharIdNum && attackerId !== this.activeCharIdNum && dmgHp + dmgMp + dmgSp > 0) {
        if (!this.duelStartedAnnounced && this.duelOpponentCharId === attackerId) {
          this.duelStartedAnnounced = true;
          this.events.onDuelState?.({
            status: 'active',
            opponentCharId: attackerId,
            opponentId: `srv-${attackerId}`,
            opponentName: this.remotePlayers.get(attackerId)?.name ?? this.duelOpponentName ?? this.lastOutgoingDuel?.targetName,
          });
        }
        this.events.onPlayerDamage?.(dmgHp, dmgMp, dmgSp);
      } else if (dmgHp > 0 && this.remotePlayers.has(targetId)) {
        const rp = this.remotePlayers.get(targetId)!;
        const nextHp = Math.max(0, rp.hp - dmgHp);
        this.remotePlayers.set(targetId, {
          ...rp,
          hp: nextHp,
          dead: nextHp <= 0,
        });
        this.emitRemotePlayers();
      }
      return;
    }

    if ((opcode === OP_PLAYER_SKILL || opcode === OP_PLAYER_SKILL_MOB) && payload.length >= 18) {
      const targetKind = r.u8();
      const attackerId = r.u32();
      const targetId = r.u32();
      const skillId = r.u16();
      const skillLv = r.u8();
      const dmgHp = r.u16();
      const dmgSp = r.u16();
      const dmgMp = r.u16();
      const toggle = r.remaining >= 1 ? r.u8() : 1;
      if (targetKind !== 0x0b && toggle === 1 && dmgHp > 0) {
        if (targetId === this.activeCharIdNum && attackerId !== this.activeCharIdNum) {
          if (!this.duelStartedAnnounced && this.duelOpponentCharId === attackerId) {
            this.duelStartedAnnounced = true;
            this.events.onDuelState?.({
              status: 'active',
              opponentCharId: attackerId,
              opponentId: `srv-${attackerId}`,
              opponentName: this.remotePlayers.get(attackerId)?.name ?? this.duelOpponentName ?? this.lastOutgoingDuel?.targetName,
            });
          }
          this.events.onPlayerDamage?.(dmgHp, dmgMp, dmgSp);
        } else if (this.remotePlayers.has(targetId)) {
          const rp = this.remotePlayers.get(targetId)!;
          const nextHp = Math.max(0, rp.hp - dmgHp);
          this.remotePlayers.set(targetId, {
            ...rp,
            hp: nextHp,
            dead: nextHp <= 0,
          });
          this.emitRemotePlayers();
        }
      } else {
        this.events.onSkillHealOrBuff?.({
          attackerId,
          targetId,
          skillId,
          skillLv,
          healHp: dmgHp,
          healMp: dmgMp,
          healSp: dmgSp,
        });
      }
      return;
    }

    // 0x050A GameCharItemUseOutgoing {objectId u32, bag u8, slot u8, type u8, typeId u8, count u8}
    if (opcode === OP_PLAYER_USE_ITEM && payload.length >= 9) {
      const objectId = r.u32();
      const bag = r.u8();
      const slot = r.u8();
      const type = r.u8();
      const typeId = r.u8();
      const count = r.u8();
      if (objectId === this.activeCharIdNum || objectId === 0) {
        this.events.onItemUsed?.({ objectId, bag, slot, type, typeId, count });
      }
      return;
    }

    // 0x0226 GameUserBodyChangeOutgoing {objectId u32, hair u8, face u8, size u8, sex u8}
    if (opcode === OP_USER_BODY_CHANGE && payload.length >= 8) {
      const objectId = r.u32();
      const hair = r.u8();
      const face = r.u8();
      const size = r.u8();
      const sex: 0 | 1 = r.u8() === 1 ? 1 : 0;
      logNet('BODY', `RX 0x0226 obj=${objectId} hair=${hair} face=${face} size=${size} sex=${sex}`);
      this.events.onBodyChange?.({ objectId, hair, face, size, sex });
      return;
    }

    // 0x050D / 0x050E / 0x050F Skill buff state packets
    if (opcode === OP_SKILL_SET && payload.length >= 7) {
      const objectId = r.u32();
      const skillId = r.u16();
      const skillLv = r.u8();
      this.events.onSkillBuffSync?.({ action: 'set', objectId, skillId, skillLv });
      return;
    }

    if (opcode === OP_SKILL_REMOVE && payload.length >= 4) {
      const objectId = r.u32();
      const skillId = r.remaining >= 2 ? r.u16() : undefined;
      this.events.onSkillBuffSync?.({ action: 'remove', objectId, skillId });
      return;
    }

    if (opcode === OP_SKILL_KEEP && payload.length >= 13) {
      const objectId = r.u32();
      const skillId = r.u16();
      const skillLv = r.u8();
      const health = r.u16();
      const mana = r.u16();
      const stamina = r.u16();
      this.events.onSkillBuffSync?.({
        action: 'keep',
        objectId,
        skillId,
        skillLv,
        health,
        mana,
        stamina,
      });
      return;
    }

    // 0x0507 GameCharEquipmentOutgoing {objectId u32, slot u8, type u8, typeId u8, enchantStep u8}
    if (opcode === OP_CHAR_EQUIPMENT && payload.length >= 8) {
      const objectId = r.u32();
      const slot = r.u8();
      const type = r.u8();
      const typeId = r.u8();
      const enchantStep = r.u8();
      if (objectId !== this.activeCharIdNum && this.remotePlayers.has(objectId)) {
        const rp = this.remotePlayers.get(objectId)!;
        const nextRp: PlayerNetState = { ...rp };
        if (slot === 5) {
          nextRp.weaponEnchantLevel = enchantStep;
        } else if (slot === 0) {
          nextRp.helmetEnabled = type > 0 && typeId > 0;
        } else if (slot === 16) {
          nextRp.wingsId = type === 121 && typeId > 0 ? (rp.wingsId ?? 'wings_angel') : null;
        } else if (slot === 13) {
          nextRp.mounted = type === 42 && typeId > 0;
        }
        this.remotePlayers.set(objectId, nextRp);
        this.emitRemotePlayers();
      }
      return;
    }

    if (opcode === OP_CHAR_WEAPON_STEP) {
      return;
    }

    // 0x0117 GameGuildCharNameOutgoing {objectId u32, charName String<21>}
    if (opcode === OP_GUILD_CHAR_NAME && payload.length >= 6) {
      const objectId = r.u32();
      const rawBytes = r.slice(Math.min(21, r.remaining));
      const zeroIdx = rawBytes.indexOf(0);
      const nameSlice = zeroIdx >= 0 ? rawBytes.subarray(0, zeroIdx) : rawBytes;
      const charName = this.decodeLatin1OrUtf8(nameSlice).trim();
      if (charName.length >= 2) {
        if (objectId === this.activeCharIdNum) {
          this.activeCharName = charName;
          const charIdx = this.charListBuffer.findIndex((c) => c.serverCharId === objectId);
          if (charIdx >= 0 && this.charListBuffer[charIdx].name !== charName) {
            this.upsertServerCharacter({ ...this.charListBuffer[charIdx], name: charName });
          }
          this.events.onStatsSync?.({ name: charName });
        } else if (this.remotePlayers.has(objectId)) {
          const rp = this.remotePlayers.get(objectId)!;
          this.remotePlayers.set(objectId, { ...rp, name: charName });
          this.emitRemotePlayers();
        }
      }
      return;
    }

    // 0x0522 GameUserKillInfoOutgoing {objectId u32, kills u32}
    if (opcode === OP_USER_KILL_INFO && payload.length >= 8) {
      const objectId = r.u32();
      const kills = r.u32();
      if (objectId === this.activeCharIdNum) {
        this.events.onStatsSync?.({ kill: kills });
      } else if (this.remotePlayers.has(objectId)) {
        const rp = this.remotePlayers.get(objectId)!;
        this.remotePlayers.set(objectId, { ...rp, kill: kills });
        this.emitRemotePlayers();
      }
      return;
    }

    // 0x020E GameUserKillCountOutgoing {byIndex u8, value u32}
    if (opcode === OP_KILL_COUNT && payload.length >= 5) {
      const byIndex = r.u8();
      const value = r.u32();
      if (byIndex === 0) this.events.onStatsSync?.({ kill: value });
      else if (byIndex === 1) this.events.onStatsSync?.({ death: value });
      else if (byIndex === 2) this.events.onStatsSync?.({ victory: value });
      else if (byIndex === 3) this.events.onStatsSync?.({ defeat: value });
      return;
    }

    // 0x0554 GameItemRepairOutgoing {bag u8, slot u8, money u32}
    if (opcode === OP_ITEM_REPAIR && payload.length >= 6) {
      const bag = r.u8();
      const slot = r.u8();
      const gold = r.u32();
      this.events.onStatsSync?.({ gold });
      this.events.onBlacksmithResult?.({ action: 'repair', ok: true, bag, slot, gold });
      return;
    }

    // 0x0702 / 0x0703 Shop Buy & Sell RX
    if (opcode === OP_MERCHANT_BUY && payload.length >= 1) {
      const res = r.u8();
      const ok = res === 0;
      if (ok && r.remaining >= 9) {
        const bag = r.u8();
        const slot = r.u8();
        const type = r.u8();
        const typeId = r.u8();
        const count = r.u8();
        const gold = r.u32();
        this.events.onStatsSync?.({ gold });
        const item =
          type > 0 && typeId > 0
            ? parseServerItemToInventory(bag, slot, type, typeId, count, 500, [0, 0, 0, 0, 0, 0], '')
            : undefined;
        if (item) this.events.onInventorySync?.([item], false);
        this.events.onShopResult?.({ action: 'buy', ok, bag, slot, type, typeId, count, item, gold });
      } else {
        this.events.onShopResult?.({ action: 'buy', ok });
      }
      return;
    }

    if (opcode === OP_MERCHANT_SELL && payload.length >= 1) {
      const res = r.u8();
      const ok = res === 0;
      if (r.remaining >= 9) {
        const bag = r.u8();
        const slot = r.u8();
        const type = r.u8();
        const typeId = r.u8();
        const count = r.u8();
        const gold = r.u32();
        this.events.onStatsSync?.({ gold });
        this.events.onShopResult?.({ action: 'sell', ok, bag, slot, type, typeId, count, gold });
      } else {
        this.events.onShopResult?.({ action: 'sell', ok });
      }
      return;
    }

    // 0x0801 / 0x0802 / 0x0805 / 0x0806 Blacksmith RX
    if (opcode === OP_LINK_LAPIS && payload.length >= 1) {
      const res = r.u8();
      const ok = res === 0 || res === 1;
      if (r.remaining >= 10) {
        const lapisBag = r.u8();
        const lapisSlot = r.u8();
        const lapisCount = r.u8();
        const matBag = r.u8();
        const matSlot = r.u8();
        const matCount = r.u8();
        const bag = r.u8();
        const slot = r.u8();
        const gold = r.remaining >= 4 ? r.u32() : undefined;
        const gems =
          r.remaining >= 6 ? [r.u8(), r.u8(), r.u8(), r.u8(), r.u8(), r.u8()] : undefined;
        if (typeof gold === 'number') this.events.onStatsSync?.({ gold });
        this.events.onBlacksmithResult?.({
          action: 'link',
          ok,
          bag,
          slot,
          gold,
          lapisBag,
          lapisSlot,
          lapisCount,
          matBag,
          matSlot,
          matCount,
          gems,
        });
      } else {
        this.events.onBlacksmithResult?.({ action: 'link', ok });
      }
      return;
    }

    if (opcode === OP_EXTRACT_LAPIS && payload.length >= 1) {
      const res = r.u8();
      const ok = res === 0 || res === 1;
      const bag = r.remaining >= 1 ? r.u8() : undefined;
      const slot = r.remaining >= 1 ? r.u8() : undefined;
      const gold = r.remaining >= 4 ? r.u32() : undefined;
      if (typeof gold === 'number') this.events.onStatsSync?.({ gold });
      this.events.onBlacksmithResult?.({ action: 'extract', ok, bag, slot, gold });
      return;
    }

    if (opcode === OP_ENCHANT_ITEM && payload.length >= 1) {
      const result = r.u8();
      const ok = result === 1;
      const lapisBag = r.remaining >= 1 ? r.u8() : undefined;
      const lapisSlot = r.remaining >= 1 ? r.u8() : undefined;
      const lapisCount = r.remaining >= 1 ? r.u8() : undefined;
      const matBag = r.remaining >= 1 ? r.u8() : undefined;
      const matSlot = r.remaining >= 1 ? r.u8() : undefined;
      const matCount = r.remaining >= 1 ? r.u8() : undefined;
      const bag = r.remaining >= 1 ? r.u8() : undefined;
      const slot = r.remaining >= 1 ? r.u8() : undefined;
      const gold = r.remaining >= 4 ? r.u32() : undefined;
      const craftName = r.remaining >= 21 ? r.fixedString(21).trim() : '';
      const parsedCraft = parseShaiyaCraftName(craftName);
      if (typeof gold === 'number') this.events.onStatsSync?.({ gold });
      this.events.onBlacksmithResult?.({
        action: 'enchant',
        ok,
        bag,
        slot,
        craftName,
        enchantLevel: parsedCraft.enchantLevel > 0 ? parsedCraft.enchantLevel : undefined,
        recreateBonus: parsedCraft.recreateBonus || undefined,
        gold,
        lapisBag,
        lapisSlot,
        lapisCount,
        matBag,
        matSlot,
        matCount,
      });
      return;
    }

    if (opcode === OP_ITEM_RECREATE && payload.length >= 1) {
      const result = r.u8();
      const ok = result === 0;
      const bag = r.remaining >= 1 ? r.u8() : undefined;
      const slot = r.remaining >= 1 ? r.u8() : undefined;
      const craftName = r.remaining >= 21 ? r.fixedString(21).trim() : '';
      const parsedCraft = parseShaiyaCraftName(craftName);
      this.events.onBlacksmithResult?.({
        action: 'recreate',
        ok,
        bag,
        slot,
        craftName,
        enchantLevel: parsedCraft.enchantLevel > 0 ? parsedCraft.enchantLevel : undefined,
        recreateBonus: parsedCraft.recreateBonus || undefined,
      });
      return;
    }

    // 0x0902 / 0x0903 Quest Start & End RX
    if (opcode === OP_QUEST_ACCEPT && payload.length >= 6) {
      const npcId = r.u32();
      const questId = r.u16();
      this.events.onQuestSync?.({ action: 'accept', npcId, questId, success: true });
      return;
    }

    if (opcode === OP_QUEST_FINISH && payload.length >= 8) {
      const npcId = r.u32();
      const questId = r.u16();
      const success = r.u8() === 1;
      r.u8(); // resultIndex
      const exp = r.remaining >= 4 ? r.u32() : undefined;
      const gold = r.remaining >= 4 ? r.u32() : undefined;
      if (typeof gold === 'number') this.events.onStatsSync?.({ gold });
      if (typeof exp === 'number' && exp > 0) this.events.onExpGain?.(exp, 0);
      this.events.onQuestSync?.({ action: 'finish', npcId, questId, success, exp, gold });
      return;
    }

    // 0x0907 GameQuestEndSelectOutgoing {questId u16}
    if (opcode === OP_QUEST_END_SELECT && payload.length >= 2) {
      const questId = r.u16();
      this.events.onQuestSync?.({ action: 'finish', npcId: 0, questId, success: true });
      return;
    }

    if (opcode === OP_SKILL_REJECT) {
      logNet('SKILL', '0x0527 skill rechazada por ps_game (estado/alcance/montura)');
      return;
    }

    if (opcode === OP_SKILL_DAMAGE && payload.length >= 15) {
      const isPlayerOrType = r.u8();
      const skillId = r.u16();
      const attackerId = r.u32();
      const targetId = r.u32();
      const dmgHp = r.u16();
      const dmgSp = r.remaining >= 2 ? r.u16() : 0;
      const dmgMp = r.remaining >= 2 ? r.u16() : 0;
      void isPlayerOrType; void skillId;
      if (targetId === this.activeCharIdNum && attackerId !== this.activeCharIdNum) {
        this.events.onPlayerDamage?.(dmgHp, dmgMp, dmgSp);
      }
      return;
    }

    // 0x0504 Player Death {objectId u32, killerType u8, killerId u32}
    if (opcode === OP_PLAYER_DEATH) {
      const deadObjId = r.remaining >= 4 ? r.u32() : this.activeCharIdNum;
      if (r.remaining >= 1) r.u8(); // killerType
      const killerId = r.remaining >= 4 ? r.u32() : undefined;
      if (deadObjId === this.activeCharIdNum || deadObjId === 0) {
        this.events.onPlayerDeath?.(killerId);
      } else if (this.remotePlayers.has(deadObjId)) {
        const rp = this.remotePlayers.get(deadObjId)!;
        this.remotePlayers.set(deadObjId, { ...rp, hp: 0, dead: true, anim: 'DIE_' });
        this.emitRemotePlayers();
      }
      return;
    }

    // 0x0505 Recover {id u32, hp u32, mp u32, sp u32} (16B) or {hp u32, mp u32, sp u32} (12B)
    if (opcode === OP_PLAYER_REVIVE && payload.length >= 12) {
      if (payload.length === 12) {
        const hp = r.u32();
        const mp = r.u32();
        const sp = r.u32();
        this.events.onStatsSync?.({ hp, mp, sp });
        return;
      }
      const charId = r.u32();
      if (payload.length === 16) {
        const hp = r.u32();
        const mp = r.u32();
        const sp = r.u32();
        if (charId === this.activeCharIdNum) {
          this.events.onStatsSync?.({ hp, mp, sp });
          if (hp > 0) this.events.onPlayerRevive?.(undefined);
        } else if (this.remotePlayers.has(charId)) {
          const rp = this.remotePlayers.get(charId)!;
          this.remotePlayers.set(charId, {
            ...rp,
            hp,
            dead: hp <= 0,
          });
          this.emitRemotePlayers();
        }
        return;
      }
      if (charId === this.activeCharIdNum) {
        let pos: { x: number; y: number; z: number } | undefined;
        if (r.remaining >= 12) {
          const rawX = r.f32();
          const y = r.f32();
          const rawZ = r.f32();
          if (
            Number.isFinite(rawX) &&
            Number.isFinite(y) &&
            Number.isFinite(rawZ) &&
            Math.abs(rawX) > 0.01 &&
            Math.abs(rawX) < 5000 &&
            Math.abs(rawZ) > 0.01 &&
            Math.abs(rawZ) < 5000
          ) {
            pos = {
              ...serverCoordsToCentered(this.activeMapIdNum, rawX, rawZ),
              y,
            };
          }
        }
        this.events.onPlayerRevive?.(pos);
      }
      return;
    }

    // 0x2605 Mall Points update
    if (opcode === OP_MALL_POINTS && payload.length >= 4) {
      const pts = r.u32();
      this.events.onMallPointsSync?.(pts);
      return;
    }

    // 0x2601 Item Mall List
    if (opcode === OP_MALL_LIST && payload.length >= 5) {
      const points = r.u32();
      const count = r.u8();
      const products: ServerMallProductInfo[] = [];
      const seenCodes = new Set<string>();
      // Parse standard TY* product codes cleanly from payload buffer even across EP5/EP6 struct variants
      const ascii = new TextDecoder('latin1').decode(payload.subarray(5));
      const codeMatches = ascii.matchAll(/([A-Z0-9]{2,6}_[A-Z0-9_]{2,14})/g);
      for (const m of codeMatches) {
        const code = m[1];
        if (seenCodes.has(code)) continue;
        seenCodes.add(code);
        const cat = SERVER_PRODUCTS_BY_CODE[code];
        if (cat) {
          products.push({
            code: cat.code,
            name: cat.name,
            price: cat.price,
            tab: cat.tab,
            reqLevel: cat.reqLevel,
            bundleItems: cat.bundleItems,
          });
        } else {
          products.push({
            code,
            name: code,
            price: 0,
            tab: 'Popular',
            reqLevel: 1,
            bundleItems: [],
          });
        }
        if (products.length >= count && count > 0) break;
      }
      this.events.onMallPointsSync?.(points);
      this.events.onMallCatalogSync?.(points, products);
      return;
    }

    // 0x2606 Itemmail / Gift Box stored items
    if (opcode === OP_ITEMMAIL_LIST && payload.length >= 1) {
      const count = r.u8();
      const stride = count > 0 && r.remaining >= count * 5 ? 5 : 4;
      const entries: ItemMailEntry[] = [];
      for (let i = 0; i < count && r.remaining >= 4; i++) {
        const slot = r.u8();
        const type = r.u8();
        const typeId = r.u8();
        const itemCount = r.u8();
        if (stride > 4 && r.remaining >= 1) r.skip(stride - 4);
        if (type === 0 && typeId === 0) continue;
        const meta = resolveShaiyaItemMeta(type, typeId);
        entries.push({
          slot,
          type,
          typeId,
          itemId: meta.id,
          count: Math.max(1, itemCount || 1),
          name: meta.name,
          spriteSheet: meta.sheet,
          spriteCell: meta.cell,
          accent: type === 30 ? '#38bdf8' : type === 95 ? '#f59e0b' : '#eab308',
        });
      }
      this.events.onItemMailSync?.(entries);
      return;
    }

    // 0x2607 Take Itemmail RX
    if (opcode === OP_ITEMMAIL_TAKE && payload.length >= 3) {
      const slot = r.u8();
      const bag = r.u8();
      const bagSlot = r.u8();
      this.events.onItemMailTaken?.(slot, bag, bagSlot);
      return;
    }

    // Duel packets (0x2401..0x2409)
    if (opcode === OP_DUEL_INVITE && payload.length >= 4) {
      const fromCharId = r.u32();
      logNet('DUEL', `RX 0x2401 duel invite fromCharId=${fromCharId}`);
      if (fromCharId > 0 && fromCharId !== this.activeCharIdNum) {
        const rp = this.remotePlayers.get(fromCharId);
        this.duelOpponentCharId = fromCharId;
        this.duelOpponentName = rp?.name || `#${fromCharId}`;
        this.events.onDuelInvite?.({
          fromCharId,
          fromId: `srv-${fromCharId}`,
          fromName: rp?.name || `#${fromCharId}`,
          fromFaction: rp?.faction ?? (this.factionState ?? 'luz'),
          fromLevel: rp?.level ?? 0,
          fromClass: rp?.className ?? 'Luchador',
        });
      }
      return;
    }

    if (opcode === OP_DUEL_RESPONSE) {
      let code = 0;
      let respOppId = this.duelOpponentCharId ?? this.lastOutgoingDuel?.targetCharId ?? undefined;
      if (payload.length >= 5) {
        const cid = r.u32();
        code = r.u8();
        if (cid > 0 && cid !== this.activeCharIdNum) respOppId = cid;
      } else if (payload.length >= 1) {
        code = r.u8();
      }
      const oppName =
        (respOppId ? this.remotePlayers.get(respOppId)?.name : undefined) ??
        this.duelOpponentName ??
        this.lastOutgoingDuel?.targetName;
      logNet('DUEL', `RX 0x2402 len=${payload.length} code=${code} opp=${respOppId ?? 0} hex=${bytesToHex(payload)}`);
      // Fix 2 y Fix 3: 1 = aceptar, 0/2/4 = rechazar
      if (code === 1) {
        if (respOppId && respOppId > 0) {
          this.duelOpponentCharId = respOppId;
          if (oppName) this.duelOpponentName = oppName;
        }
        // Invitación aceptada. Nota Fix 4: NO se envía 0x2409 aquí para evitar duplicado;
        // ambos jugadores enviarán 0x2409 al recibir OP_DUEL_WINDOW (0x2407).
        this.events.onDuelState?.({
          status: 'accepted',
          opponentCharId: respOppId,
          opponentId: respOppId ? `srv-${respOppId}` : undefined,
          opponentName: oppName,
          code,
        });
      } else {
        // Códigos 0, 2 o 4 indican rechazo
        this.lastOutgoingDuel = null;
        this.duelOpponentCharId = null;
        this.duelOpponentName = null;
        this.duelStartedAnnounced = false;
        this.events.onDuelState?.({
          status: 'declined',
          opponentCharId: respOppId,
          opponentId: respOppId ? `srv-${respOppId}` : undefined,
          opponentName: oppName,
          code,
        });
      }
      return;
    }

    if (opcode === OP_DUEL_WINDOW) {
      logNet('DUEL', `RX 0x2407 (OP_DUEL_WINDOW) len=${payload.length} hex=${bytesToHex(payload)}`);
      let respOppId = this.duelOpponentCharId ?? this.lastOutgoingDuel?.targetCharId ?? undefined;
      if (payload.length >= 8) {
        const id1 = r.u32();
        const id2 = r.u32();
        if (id1 > 0 && id1 !== this.activeCharIdNum) respOppId = id1;
        else if (id2 > 0 && id2 !== this.activeCharIdNum) respOppId = id2;
      } else if (payload.length >= 4) {
        const cid = r.u32();
        if (cid > 0 && cid !== this.activeCharIdNum && (this.remotePlayers.has(cid) || !respOppId)) {
          respOppId = cid;
        }
      }
      if (respOppId && respOppId > 0) {
        this.duelOpponentCharId = respOppId;
      }
      const oppName =
        (respOppId ? this.remotePlayers.get(respOppId)?.name : undefined) ??
        this.duelOpponentName ??
        this.lastOutgoingDuel?.targetName;
      if (oppName) this.duelOpponentName = oppName;
      this.duelStartedAnnounced = false;
      this.events.onDuelState?.({
        status: 'accepted',
        opponentCharId: respOppId,
        opponentId: respOppId ? `srv-${respOppId}` : undefined,
        opponentName: oppName,
      });
      // Fix 4: En el handler de OP_DUEL_WINDOW (0x2407) se llama a sendDuelReady() en los DOS lados
      this.sendDuelReady();
      return;
    }

    if (opcode === OP_DUEL_START) {
      logNet('DUEL', `RX 0x2403 (OP_DUEL_START) len=${payload.length} oppSaved=${this.duelOpponentCharId ?? 0} hex=${bytesToHex(payload)}`);
      let resolvedOpp = this.duelOpponentCharId ?? this.lastOutgoingDuel?.targetCharId ?? undefined;
      let secondsLeft = 5;
      if (payload.length >= 8) {
        const id1 = r.u32();
        const id2 = r.u32();
        if (id1 > 0 && id1 !== this.activeCharIdNum) resolvedOpp = id1;
        else if (id2 > 0 && id2 !== this.activeCharIdNum) resolvedOpp = id2;
      } else if (payload.length >= 4) {
        const val = r.u32();
        if (val > 0 && val !== this.activeCharIdNum && (this.remotePlayers.has(val) || (!resolvedOpp && val > 10))) {
          resolvedOpp = val;
        } else if (val <= 10 && resolvedOpp) {
          secondsLeft = val;
        }
      } else if (payload.length === 1) {
        const val = r.u8();
        if (val <= 10) secondsLeft = val;
      }
      if (resolvedOpp && resolvedOpp > 0) {
        this.duelOpponentCharId = resolvedOpp;
      }
      const oppName =
        (resolvedOpp ? this.remotePlayers.get(resolvedOpp)?.name : undefined) ??
        this.duelOpponentName ??
        this.lastOutgoingDuel?.targetName;
      this.duelStartedAnnounced = secondsLeft <= 0;
      // ps_game inicia cuenta atrás de 5s tras recibir ambos 0x2409
      this.events.onDuelState?.({
        status: secondsLeft > 0 ? 'countdown' : 'active',
        opponentCharId: resolvedOpp,
        opponentId: resolvedOpp ? `srv-${resolvedOpp}` : undefined,
        opponentName: oppName,
        secondsLeft,
      });
      return;
    }

    if (opcode === OP_DUEL_ABORT) {
      let abortCode = 0;
      if (payload.length >= 1) abortCode = r.u8();
      logNet('DUEL', `RX 0x2408 (OP_DUEL_ABORT) code=${abortCode} len=${payload.length} hex=${bytesToHex(payload)}`);
      // Fix 5: 0x2408 con code=0 llega justo antes de 0x2403 y NO es un aborto; solo log y return.
      if (abortCode === 0) {
        return;
      }
      this.lastOutgoingDuel = null;
      this.duelOpponentCharId = null;
      this.duelOpponentName = null;
      this.duelStartedAnnounced = false;
      this.events.onDuelState?.({
        status: 'ended',
        code: abortCode,
      });
      return;
    }

    if (opcode === OP_DUEL_RESULT) {
      logNet('DUEL', `RX 0x2405 (OP_DUEL_RESULT) len=${payload.length} hex=${bytesToHex(payload)}`);
      const savedOppId = this.duelOpponentCharId ?? this.lastOutgoingDuel?.targetCharId ?? undefined;
      const savedOppName =
        (savedOppId ? this.remotePlayers.get(savedOppId)?.name : undefined) ??
        this.duelOpponentName ??
        this.lastOutgoingDuel?.targetName;
      let winnerCharId: number | undefined;
      let loserCharId: number | undefined;
      let resultCode: number | undefined;
      if (payload.length >= 8) {
        winnerCharId = r.u32();
        loserCharId = r.u32();
      } else if (payload.length >= 4) {
        const val = r.u32();
        if (val > 0 && (this.remotePlayers.has(val) || val === this.activeCharIdNum)) {
          winnerCharId = val;
        } else {
          resultCode = val;
        }
      } else if (payload.length >= 1) {
        resultCode = r.u8();
      }
      this.lastOutgoingDuel = null;
      this.duelOpponentCharId = null;
      this.duelOpponentName = null;
      this.duelStartedAnnounced = false;
      this.events.onDuelState?.({
        status: 'ended',
        isResult: true,
        code: resultCode,
        opponentCharId: savedOppId,
        opponentId: savedOppId ? `srv-${savedOppId}` : undefined,
        opponentName: savedOppName,
        winnerCharId,
        loserCharId,
      });
      return;
    }

    if (opcode === OP_DUEL_END) {
      logNet('DUEL', `RX 0x2406 (OP_DUEL_END) len=${payload.length} hex=${bytesToHex(payload)}`);
      this.lastOutgoingDuel = null;
      this.duelOpponentCharId = null;
      this.duelOpponentName = null;
      this.duelStartedAnnounced = false;
      this.events.onDuelState?.({ status: 'ended' });
      return;
    }

    // Party & Alliance/Raid packets (0x0Bxx)
    if (opcode === OP_PARTY_INVITE && payload.length >= 4) {
      const fromCharId = r.u32();
      if (fromCharId > 0 && fromCharId !== this.activeCharIdNum) {
        const rp = this.remotePlayers.get(fromCharId);
        this.events.onPartyInvite?.({
          isAlliance: false,
          fromCharId,
          fromId: `srv-${fromCharId}`,
          fromName: rp?.name || `#${fromCharId}`,
          fromFaction: rp?.faction ?? (this.factionState ?? 'luz'),
          fromLevel: rp?.level ?? 0,
          fromClass: rp?.className ?? 'Luchador',
        });
      }
      return;
    }

    if (opcode === OP_PARTY_INVITE_NAME && payload.length >= 2) {
      const fromName = this.decodeLatin1OrUtf8(payload.subarray(0, Math.min(21, payload.length))).replace(/\0.*$/, '').trim();
      const matched = this.findRemoteByName(fromName);
      if (fromName) {
        this.events.onPartyInvite?.({
          isAlliance: false,
          fromCharId: matched?.charId ?? 0,
          fromId: matched?.player.id ?? `name-${fromName}`,
          fromName: matched?.player.name ?? fromName,
          fromFaction: matched?.player.faction ?? (this.factionState ?? 'luz'),
          fromLevel: matched?.player.level ?? 0,
          fromClass: matched?.player.className ?? 'Luchador',
        });
      }
      return;
    }

    if (opcode === OP_RAID_INVITE && payload.length >= 4) {
      const fromCharId = r.u32();
      if (fromCharId > 0 && fromCharId !== this.activeCharIdNum) {
        const rp = this.remotePlayers.get(fromCharId);
        this.events.onPartyInvite?.({
          isAlliance: true,
          fromCharId,
          fromId: `srv-${fromCharId}`,
          fromName: rp?.name || `#${fromCharId}`,
          fromFaction: rp?.faction ?? (this.factionState ?? 'luz'),
          fromLevel: rp?.level ?? 0,
          fromClass: rp?.className ?? 'Luchador',
        });
      }
      return;
    }

    if (opcode === OP_RAID_INVITE_NAME && payload.length >= 2) {
      const fromName = this.decodeLatin1OrUtf8(payload.subarray(0, Math.min(21, payload.length))).replace(/\0.*$/, '').trim();
      const matched = this.findRemoteByName(fromName);
      if (fromName) {
        this.events.onPartyInvite?.({
          isAlliance: true,
          fromCharId: matched?.charId ?? 0,
          fromId: matched?.player.id ?? `name-${fromName}`,
          fromName: matched?.player.name ?? fromName,
          fromFaction: matched?.player.faction ?? (this.factionState ?? 'luz'),
          fromLevel: matched?.player.level ?? 0,
          fromClass: matched?.player.className ?? 'Luchador',
        });
      }
      return;
    }

    if (opcode === OP_PARTY_RESPONSE || opcode === OP_RAID_RESPONSE) {
      const isAlliance = opcode === OP_RAID_RESPONSE;
      const code = payload.length >= 1 ? r.u8() : 0;
      logNet('PARTY', `RX 0x${opcode.toString(16).toUpperCase()} len=${payload.length} code=${code}`);
      if (payload.length === 1 && code === 0 && this.lastOutgoingParty) {
        this.pendingAutoAlliance = false;
        this.events.onPartySync?.({
          isAlliance: this.lastOutgoingParty.isAlliance || isAlliance,
          event: 'declined',
          actorCharId: this.lastOutgoingParty.targetCharId,
          actorName: this.lastOutgoingParty.targetName,
        });
        this.lastOutgoingParty = null;
      }
      return;
    }

    if (opcode === OP_PARTY_LIST || opcode === OP_RAID_LIST) {
      const isAlliance = opcode === OP_RAID_LIST;
      this.inServerParty = true;
      if (isAlliance) {
        this.inServerRaid = true;
        this.pendingAutoAlliance = false;
      }
      logNet('PARTY', `RX 0x${opcode.toString(16).toUpperCase()} len=${payload.length} alliance=${isAlliance}`);
      this.events.onPartySync?.({
        isAlliance: isAlliance || this.pendingAutoAlliance,
        event: 'joined',
      });
      return;
    }

    if (opcode === OP_PARTY_MEMBER_JOIN && payload.length >= 4) {
      this.inServerParty = true;
      const charId = r.u32();
      const rp = this.remotePlayers.get(charId);
      const actorName =
        rp?.name ??
        (payload.length >= 25
          ? this.decodeLatin1OrUtf8(payload.subarray(payload.length - 21)).replace(/\0.*$/, '').trim()
          : '');
      logNet('PARTY', `RX 0x0B04 member join charId=${charId} name=${actorName}`);
      this.events.onPartySync?.({
        isAlliance: this.inServerRaid || this.pendingAutoAlliance,
        event: 'member_joined',
        actorCharId: charId,
        actorId: `srv-${charId}`,
        actorName: actorName || `#${charId}`,
      });
      return;
    }

    if (opcode === OP_PARTY_LEAVE && payload.length >= 4) {
      const charId = r.u32();
      const rp = this.remotePlayers.get(charId);
      if (charId === this.activeCharIdNum) {
        this.inServerParty = false;
        this.inServerRaid = false;
        this.pendingAutoAlliance = false;
      }
      logNet('PARTY', `RX 0x0B05 leave charId=${charId}`);
      this.events.onPartySync?.({
        isAlliance: this.inServerRaid,
        event: charId === this.activeCharIdNum ? 'left' : 'member_left',
        actorCharId: charId,
        actorId: `srv-${charId}`,
        actorName: rp?.name,
      });
      return;
    }

    if (opcode === OP_PARTY_DISBAND) {
      this.inServerParty = false;
      this.inServerRaid = false;
      this.pendingAutoAlliance = false;
      logNet('PARTY', `RX 0x0B06 len=${payload.length}`);
      this.events.onPartySync?.({
        isAlliance: false,
        event: 'disbanded',
      });
      return;
    }

    // Chat RX (verified layouts against ps_game & WorldClient.java)
    if (opcode === OP_CHAT_ERROR && payload.length >= 1) {
      const errCode = r.u8();
      logNet('CHAT', `RX 0x1106 whisper/chat errCode=${errCode}`);
      if (errCode !== 0) {
        this.events.onChat?.('susurro', 'No se pudo entregar el susurro (personaje desconectado o no encontrado).');
      }
      return;
    }

    if (
      opcode === OP_CHAT_NORMAL ||
      opcode === OP_CHAT_WHISPER ||
      opcode === OP_CHAT_TRADE ||
      opcode === OP_CHAT_PARTY_ALT ||
      opcode === OP_CHAT_GUILD ||
      opcode === OP_CHAT_SYSTEM ||
      opcode === OP_CHAT_ZONE ||
      opcode === OP_CHAT_ALLIANCE
    ) {
      if (opcode === OP_CHAT_WHISPER && payload.length >= 22) {
        // EP5/EP6 ps_game sends {isToTarget: u8 (0|1), sender: char[21], len: u8, msg[]}
        // Classic EP4 sends {sender: char[21], len: u8, msg[]}
        const isEp5Layout = payload.length >= 24 && (payload[0] === 0 || payload[0] === 1) && payload[1] >= 32;
        const isToTargetEcho = isEp5Layout ? r.u8() === 1 : false;
        const sender = this.decodeLatin1OrUtf8(r.slice(21)).replace(/\0.*$/, '').trim();
        const len = r.u8();
        const msg =
          len > 0 && len <= r.remaining
            ? this.decodeLatin1OrUtf8(r.slice(len)).replace(/\0.*$/, '')
            : this.decodeLatin1OrUtf8(r.slice(r.remaining)).replace(/\0.*$/, '');
        logNet('CHAT', `RX 0x1102 ep5=${isEp5Layout} echo=${isToTargetEcho} from=${sender} len=${msg.length}`);
        if (msg && !isToTargetEcho && sender.toLowerCase() !== this.activeCharName.toLowerCase()) {
          if (this.events.onWhisper) {
            this.events.onWhisper({ fromName: sender || 'Jugador', text: msg });
          } else {
            this.events.onChat?.('susurro', msg, sender || undefined);
          }
        }
        return;
      }

      if (opcode === OP_CHAT_SYSTEM || opcode === OP_CHAT_ZONE) {
        const targetCh = opcode === OP_CHAT_ZONE ? 'zona' : 'sistema';
        if (payload.length >= 22) {
          const sender = this.decodeLatin1OrUtf8(r.slice(21)).replace(/\0.*$/, '').trim();
          const len = r.u8();
          const msg =
            len > 0 && len <= r.remaining
              ? this.decodeLatin1OrUtf8(r.slice(len)).replace(/\0.*$/, '')
              : this.decodeLatin1OrUtf8(r.slice(r.remaining)).replace(/\0.*$/, '');
          if (msg) {
            if (opcode === OP_CHAT_ZONE && sender.toLowerCase() === this.activeCharName.toLowerCase()) {
              return;
            }
            this.events.onChat?.(targetCh, msg, sender || undefined);
          }
        } else if (r.remaining >= 2) {
          r.skip(Math.min(4, r.remaining));
          const msg = this.decodeLatin1OrUtf8(r.slice(r.remaining)).replace(/\0.*$/, '').trim();
          if (msg) this.events.onChat?.(targetCh, msg);
        }
        return;
      }

      if (opcode === OP_CHAT_TRADE && payload.length >= 2) {
        // Standard ps_game GameChatTradeOutgoing: {senderName char[21], len u8, msg[len]}
        // Legacy fork layout: {len u8, msg[len]}
        const hasSenderHeader =
          payload.length >= 23 &&
          payload[21] > 0 &&
          22 + payload[21] <= payload.length + 1 &&
          payload[0] !== payload.length - 1;
        if (hasSenderHeader) {
          const sender = this.decodeLatin1OrUtf8(r.slice(21)).replace(/\0.*$/, '').trim();
          const len = r.u8();
          const msg =
            len > 0 && len <= r.remaining
              ? this.decodeLatin1OrUtf8(r.slice(len)).replace(/\0.*$/, '')
              : this.decodeLatin1OrUtf8(r.slice(r.remaining)).replace(/\0.*$/, '');
          if (msg) {
            if (sender.toLowerCase() === this.activeCharName.toLowerCase()) return;
            this.events.onChat?.('intercambio', msg, sender || undefined);
          }
        } else {
          const len = r.u8();
          const msg =
            len > 0 && len <= r.remaining
              ? this.decodeLatin1OrUtf8(r.slice(len)).replace(/\0.*$/, '')
              : this.decodeLatin1OrUtf8(r.slice(r.remaining)).replace(/\0.*$/, '');
          if (msg) this.events.onChat?.('intercambio', msg);
        }
        return;
      }

      // 0x1101 Normal, 0x1104 Guild, 0x1105 Party, 0x1112 Alliance: {senderId u32, len u8, msg[len]}
      if (payload.length >= 5) {
        const senderId = r.u32();
        const len = r.u8();
        const msg =
          len > 0 && len <= r.remaining
            ? this.decodeLatin1OrUtf8(r.slice(len)).replace(/\0.*$/, '')
            : this.decodeLatin1OrUtf8(r.slice(r.remaining)).replace(/\0.*$/, '');
        if (msg && senderId !== this.activeCharIdNum) {
          const senderName =
            this.remotePlayers.get(senderId)?.name ?? (senderId > 0 ? `#${senderId}` : undefined);
          const ch =
            opcode === OP_CHAT_PARTY_ALT || opcode === OP_CHAT_ALLIANCE
              ? 'grupo'
              : opcode === OP_CHAT_GUILD
                ? 'gremio'
                : 'normal';
          this.events.onChat?.(ch, msg, senderName);
        }
      }
      return;
    }

    // GM Command & Notice RX (0xF700..0xFAFF)
    if (opcode >= 0xf700 && opcode <= 0xfaff) {
      if (opcode === OP_CMD_GMNOTICE && payload.length >= 2) {
        const len = r.u8();
        const msg =
          len > 0 && len <= r.remaining
            ? this.decodeLatin1OrUtf8(r.slice(len)).replace(/\0.*$/, '').trim()
            : this.decodeLatin1OrUtf8(r.slice(r.remaining)).replace(/\0.*$/, '').trim();
        if (msg) {
          this.events.onStatusNotice?.(`[GM] ${msg}`);
        }
        return;
      }
      if (opcode === OP_CMD_NOTICE && payload.length >= 2) {
        if (payload.length >= 4 && payload[2] > 0 && payload[2] <= payload.length - 3) {
          r.u16();
        }
        const len = r.u8();
        const msg =
          len > 0 && len <= r.remaining
            ? this.decodeLatin1OrUtf8(r.slice(len)).replace(/\0.*$/, '').trim()
            : this.decodeLatin1OrUtf8(r.slice(r.remaining)).replace(/\0.*$/, '').trim();
        if (msg) {
          this.events.onStatusNotice?.(`[ANUNCIO GM] ${msg}`);
        }
        return;
      }
      logNet('GM', `RX 0x${opcode.toString(16).toUpperCase()} len=${payload.length} b0=${payload[0] ?? 'n/a'}`);
      if ((opcode === OP_CMD_ICLEAR || opcode === OP_CMD_ECLEAR) && payload.length >= 1 && payload.length <= 2) {
        const kind = opcode === OP_CMD_ICLEAR ? 'inventory' : 'equipment';
        const targetName = this.pendingGmClearTarget[kind] || this.activeCharName || '';
        this.pendingGmClearTarget[kind] = null;
        const ok = payload[0] === 0;
        this.events.onGmClearResult?.({ kind, ok, targetName, code: payload[0] });
        if (ok) {
          this.events.onStatusNotice?.(
            kind === 'inventory'
              ? `[GM] Inventario vaciado para ${targetName || 'el personaje'}.`
              : `[GM] Equipo vaciado para ${targetName || 'el personaje'}.`
          );
          return;
        }
      }
      if (payload.length >= 1 && payload[0] !== 0 && payload.length <= 2) {
        this.events.onStatusNotice?.(
          `[GM] El servidor rechazó 0x${opcode.toString(16).toUpperCase()} (código ${payload[0]}; verifica privilegio GM=${this.getPrivilege()}).`
        );
      } else if (payload.length > 2) {
        const readable = this.decodeLatin1OrUtf8(payload).replace(/\0/g, ' ').replace(/\s+/g, ' ').trim();
        if (readable.length >= 3 && /[\wáéíóúñ]/i.test(readable)) {
          this.events.onStatusNotice?.(`[GM] ${readable}`);
        }
      }
    }
  }

  private scheduleEmitServerNpcs(): void {
    if (this.serverNpcsEmitTimer !== null) return;
    this.serverNpcsEmitTimer = window.setTimeout(() => {
      this.serverNpcsEmitTimer = null;
      this.events.onServerNpcsSync?.([...this.serverNpcs.values()]);
    }, 80);
  }

  private clearServerNpcs(): void {
    if (this.serverNpcsEmitTimer !== null) {
      window.clearTimeout(this.serverNpcsEmitTimer);
      this.serverNpcsEmitTimer = null;
    }
    if (this.serverNpcs.size > 0) {
      this.serverNpcs.clear();
      this.events.onServerNpcsSync?.([]);
    }
    if (this.serverMobs.size > 0) {
      this.serverMobs.clear();
      this.events.onServerMobsSync?.([]);
    }
  }

  private clearRemotePlayers(): void {
    this.shapeAsked.clear();
    this.pendingShapeIds.clear();
    if (this.remotePlayers.size > 0) {
      this.remotePlayers.clear();
      this.emitRemotePlayers();
    }
  }

  private emitRemotePlayers(): void {
    this.events.onRemotePlayersSync?.([...this.remotePlayers.values()]);
  }

  private upsertRemotePosition(
    id: number,
    x: number,
    y: number,
    z: number,
    yaw: number,
    anim: PlayerNetState['anim']
  ): void {
    const existing = this.remotePlayers.get(id);
    if (existing) {
      this.remotePlayers.set(id, {
        ...existing,
        mapId: this.activeMapIdNum,
        x,
        y,
        z,
        yaw,
        anim,
      });
    } else {
      const defaultOpt = RACE_CLASS_OPTIONS.find((o) => o.faction === (this.factionState ?? 'luz')) ?? RACE_CLASS_OPTIONS[0];
      this.remotePlayers.set(id, {
        id: `srv-${id}`,
        name: `#${id}`,
        faction: defaultOpt.faction,
        className: defaultOpt.className,
        level: 0,
        prefix: defaultOpt.prefix,
        mapId: this.activeMapIdNum,
        x,
        y,
        z,
        yaw,
        anim,
        hp: 1500,
        maxHp: 1500,
        atkPower: 140,
        defPower: 110,
        weaponUrl: defaultOpt.weaponUrl,
        weaponClass: defaultOpt.weaponClass,
        shieldUrl: defaultOpt.shieldUrl,
        armorTier: defaultOpt.armorTier,
        helmetEnabled: false,
        dead: false,
      });
    }
    this.emitRemotePlayers();
  }

  private requestPlayerShape(id: number): void {
    if (!this.isOnline || this.worldPhase !== 'in_world' || id <= 0 || id === this.activeCharIdNum) return;
    if (this.shapeAsked.has(id)) return;
    // Per ps_game.exe (0x474940 / 0x456910): NEVER send 0x0303 in State 3 before 0x0201 is accepted (State 4).
    if (!this.zoneEntered || !this.zoneEnterConfirmed) {
      this.pendingShapeIds.add(id);
      return;
    }
    this.shapeAsked.add(id);
    const payload = new PacketWriter().u32(id).toUint8Array();
    void this.sendPacket('game', OP_PLAYER_SPAWN, payload, true).catch(() => {});
  }

  private confirmZoneState4(reason: string): void {
    if (!this.zoneEntered) this.zoneEntered = true;
    if (!this.zoneEnterConfirmed) {
      this.zoneEnterConfirmed = true;
      this.probeAckReceived = true;
      this.moveSuppressedUntil = 0;
      logNet('GAME', `Zone State 4 confirmed (${reason}); flushing ${this.pendingShapeIds.size} queued 0x0303`);
      if (this.pendingShapeIds.size > 0) {
        const queued = [...this.pendingShapeIds];
        this.pendingShapeIds.clear();
        for (const id of queued) {
          this.requestPlayerShape(id);
        }
      }
    }
  }

  private readCleanShapeNameAt(
    payload: Uint8Array,
    offset: number,
    maxLen = 21
  ): { name: string; cleanPad: boolean } {
    if (offset + 2 > payload.length) return { name: '', cleanPad: false };
    const limit = Math.min(payload.length, offset + maxLen);
    if (payload[offset] < 33 || payload[offset] > 254) return { name: '', cleanPad: false };
    let end = offset;
    while (end < limit && payload[end] !== 0) {
      if (payload[end] < 32 || payload[end] > 254) return { name: '', cleanPad: false };
      end++;
    }
    const len = end - offset;
    if (len < 2 || len > 20) return { name: '', cleanPad: false };
    let trailingNonZero = 0;
    for (let k = end + 1; k < limit; k++) {
      if (payload[k] !== 0) trailingNonZero++;
    }
    const candidate = this.decodeLatin1OrUtf8(payload.subarray(offset, end)).trim();
    if (candidate.length < 2) return { name: '', cleanPad: false };
    return { name: candidate, cleanPad: trailingNonZero === 0 };
  }

  private extractShapeInfo(payload: Uint8Array): { name: string; is17Slot: boolean } {
    const at43 = this.readCleanShapeNameAt(payload, 43, 21);
    const at70 = this.readCleanShapeNameAt(payload, 70, 21);
    // EP5 0x0303 (8 equipment items) has charName at @43 and guildName starting at @70 (max payload < 97 bytes).
    // EP6_4 0x0303 (17 equipment items) has charName at @70 and cloakInfo at @91..96 (min payload >= 97 bytes).
    if (payload.length < 97 && at43.name) {
      return { name: at43.name, is17Slot: false };
    }
    if (payload.length >= 97 && at70.name) {
      return { name: at70.name, is17Slot: true };
    }
    if (at43.name && (at43.cleanPad || !at70.name)) {
      return { name: at43.name, is17Slot: false };
    }
    if (at70.name) {
      return { name: at70.name, is17Slot: true };
    }
    const start = Math.min(payload.length, 43);
    for (let i = start; i < payload.length; i++) {
      let j = i;
      while (j < payload.length && payload[j] >= 32 && payload[j] <= 254 && payload[j] !== 0) {
        j++;
      }
      if (j - i >= 2 && j - i <= 21) {
        const candidate = this.decodeLatin1OrUtf8(payload.subarray(i, j)).trim();
        if (candidate.length >= 2) return { name: candidate, is17Slot: i >= 65 };
      }
      i = j;
    }
    return { name: '', is17Slot: payload.length >= 97 };
  }

  sendZoneEnter(): void {
    if (!this.isOnline || this.zoneEntered) return;
    this.zoneEntered = true;
    this.zoneEnterConfirmed = false;
    this.rxSinceZoneEnter = 0;
    this.probeAckReceived = false;
    void this.sendPacket('game', OP_ZONE_ENTER, new Uint8Array(0), true).catch(() => {});
    logNet('GAME', 'Sent single 0x0201 zone enter to ps_game');
  }

  private scheduleZoneEnter(initialDelayMs = 2400): void {
    const gen = ++this.zoneEnterGen;
    const myId = this.activeCharIdNum;
    const sleep = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));
    const isCancelled = () =>
      !this.isOnline || this.worldPhase !== 'in_world' || gen !== this.zoneEnterGen;

    void (async () => {
      // Wait for initial world-entry burst & 3D scene setup while server is in State 3
      await sleep(initialDelayMs);
      if (isCancelled() || this.zoneEnterConfirmed) return;

      // Per ps_game.exe (0x474940 / 0x456910): send 0x0201 ONCE to move State 3 -> State 4.
      // Never send 0x0303 in State 3 and never send 0x0201 again once sent.
      if (!this.zoneEntered) {
        this.zoneEntered = true;
        this.rxSinceZoneEnter = 0;
        this.probeAckReceived = false;
        await this.sendPacket('game', OP_ZONE_ENTER, new Uint8Array(0), true).catch(() => {});
        logNet('GAME', 'Initial enter: sent single 0x0201 (State 3 -> State 4)');
      }

      for (let i = 0; i < 12; i++) {
        await sleep(100);
        if (isCancelled()) return;
        if (this.zoneEnterConfirmed || this.rxSinceZoneEnter >= 1) {
          this.confirmZoneState4(`initial rx=${this.rxSinceZoneEnter}`);
          break;
        }
      }

      if (!isCancelled() && !this.zoneEnterConfirmed) {
        this.confirmZoneState4('initial settle');
      }

      if (!isCancelled() && myId > 0) {
        const probe = new PacketWriter().u32(myId).toUint8Array();
        await this.sendPacket('game', OP_PLAYER_SPAWN, probe, true).catch(() => {});
      }
    })();
  }

  private scheduleZoneReenter(newMapId: number): void {
    const gen = ++this.zoneEnterGen;
    const myId = this.activeCharIdNum;
    this.zoneEntered = false;
    this.zoneEnterConfirmed = false;
    this.rxSinceZoneEnter = 0;
    this.probeAckReceived = false;
    const sleep = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));
    const isCancelled = () =>
      !this.isOnline || this.worldPhase !== 'in_world' || gen !== this.zoneEnterGen;

    void (async () => {
      // 1. Wait for new map geometry/walk grid load after 0x020B before sending 0x0201
      await sleep(1300);
      if (isCancelled()) return;

      // 2. Send 0x0201 EXACTLY ONCE (State 3 -> State 4); never send 0x0303 prior to 0x0201
      this.zoneEntered = true;
      this.rxSinceZoneEnter = 0;
      this.probeAckReceived = false;
      await this.sendPacket('game', OP_ZONE_ENTER, new Uint8Array(0), true).catch(() => {});
      logNet('GAME', `Map ${newMapId}: sent single 0x0201 (State 3 -> State 4)`);

      // 3. Wait for State 4 confirmation from ps_game without resending 0x0201 or 0x0303
      for (let i = 0; i < 12; i++) {
        await sleep(100);
        if (isCancelled()) return;
        if (this.zoneEnterConfirmed || this.rxSinceZoneEnter >= 1) {
          this.confirmZoneState4(`map ${newMapId} rx=${this.rxSinceZoneEnter}`);
          break;
        }
      }

      // 4. Confirm State 4 & resume movement + flush queued 0x0303 shape requests
      if (!isCancelled() && !this.zoneEnterConfirmed) {
        this.confirmZoneState4(`map ${newMapId} settle`);
      }

      // 5. Request player shape data ONLY AFTER State 4 is active
      if (!isCancelled() && myId > 0) {
        const selfShape = new PacketWriter().u32(myId).toUint8Array();
        await this.sendPacket('game', OP_PLAYER_SPAWN, selfShape, true).catch(() => {});
      }
    })();
  }

  private parseCharacterListPayload(payload: Uint8Array): SavedCharacter[] {
    const r = new PacketReader(payload);
    if (r.remaining < 10) return [];
    const factionFallback: FactionId = this.factionState ?? 'luz';
    const results: SavedCharacter[] = [];

    const parseSlotEntry = (reader: PacketReader): SavedCharacter | null => {
      if (reader.remaining < 24) return null;
      const slot = reader.u8();
      const charId = reader.u32();
      const regDate = reader.u32();
      void regDate;
      if (charId === 0) return null;

      const level = reader.u16() || 1;
      const family = reader.u8();
      const grow = reader.u8();
      const hair = reader.u8();
      const face = reader.u8();
      const size = reader.u8();
      const job = reader.u8();
      const sex = reader.u8();
      const map = reader.u16();
      void hair; void face; void size;

      const decodeCStringAt = (start: number, maxBytes: number): string => {
        if (start < 0 || start >= payload.length) return '';
        const limit = Math.min(payload.length, start + maxBytes);
        let end = start;
        while (end < limit && payload[end] !== 0) end++;
        return this.decodeLatin1OrUtf8(payload.subarray(start, end))
          .replace(/[\u0000-\u001F\u007F]/g, '')
          .trim();
      };

      let charName = '';
      if (payload.length >= 98) {
        // CharacterList_EP6_4: deleted@91, String<19> charName@72..90
        if (payload[91] !== 0) {
          return null;
        }
        charName = decodeCStringAt(72, 19);
      } else if (payload.length >= 80) {
        // CharacterList_EP5: deleted@73, String<19> charName@54..72
        if (payload[73] !== 0) {
          return null;
        }
        charName = decodeCStringAt(54, 19);
      }

      if (!charName) {
        if (reader.remaining >= 18 + 21) {
          reader.skip(18);
        }
        const tail = reader.slice(reader.remaining);
        const candidateOffsets = [16, 34, 17, 24, Math.max(0, tail.length - 21)];
        for (const off of candidateOffsets) {
          if (off >= 0 && off + 2 <= tail.length) {
            const slice = tail.subarray(off, Math.min(tail.length, off + 21));
            const zeroIdx = slice.indexOf(0);
            const trimmed = zeroIdx >= 0 ? slice.subarray(0, zeroIdx) : slice;
            if (trimmed.length >= 2 && trimmed.every((b) => b >= 32 && b <= 254)) {
              charName = this.decodeLatin1OrUtf8(trimmed).trim();
              if (charName.length >= 2) break;
            }
          }
        }
        if (!charName) {
          for (let off = Math.max(0, tail.length - 27); off < tail.length; off++) {
            const b = tail[off];
            if (b >= 33 && b <= 254) {
              let end = off;
              while (end < tail.length && tail[end] >= 32 && tail[end] <= 254) end++;
              const cand = this.decodeLatin1OrUtf8(tail.subarray(off, end)).trim();
              if (cand.length >= 2 && cand.length <= 20) {
                charName = cand;
                break;
              }
              off = end;
            }
          }
        }
      }
      if (!charName) charName = `Pj_${charId}`;

      const opt = serverTupleToOption(family, job, factionFallback, sex);
      const modeNames = ['FÁCIL', 'NORMAL', 'DIFÍCIL', 'MAXIMO'];
      return {
        id: `srv-${charId}`,
        slot,
        serverCharId: charId,
        name: charName,
        faction: opt.faction,
        raceLabel: opt.resolvedRaceLabel,
        className: opt.className,
        mode: modeNames[grow] ?? 'MAXIMO',
        level,
        sex: opt.resolvedSex,
        prefix: opt.resolvedPrefix,
        weaponUrl: opt.weaponUrl,
        weaponClass: opt.weaponClass,
        shieldUrl: opt.shieldUrl,
        armorTier: opt.armorTier,
        helmetEnabled: false,
        mapId: map,
        optionId: opt.id,
      };
    };

    const parsed = parseSlotEntry(r);
    if (parsed) results.push(parsed);
    return results;
  }

  async connectAndLogin(
    username: string,
    password: string,
    endpointOverride?: ShaiyaEndpointConfig
  ): Promise<ShaiyaLoginSession> {
    return this.connectAndLoginInternal(username, password, endpointOverride, true);
  }

  private async connectAndLoginInternal(
    username: string,
    password: string,
    endpointOverride: ShaiyaEndpointConfig | undefined,
    allowRetryOn255: boolean
  ): Promise<ShaiyaLoginSession> {
    this.endpoint = endpointOverride ?? loadShaiyaEndpoint();
    this.lastCredentials = { username, password, endpoint: { ...this.endpoint } };
    this.loginEnc = null;
    this.loginDec = null;
    this.loginAesKey = null;
    this.loginAesIv = null;
    this.gameEnc = null;
    this.gameAesDec = null;
    this.gameXorDec = null;
    this.gameDec = null;
    this.gameCryptoMode = 0;
    this.gameRxUseXor = false;
    this.nativeGameManaged = false;
    this.isOnline = false;
    this.worldPhase = 'disconnected';
    this.inServerParty = false;
    this.inServerRaid = false;
    this.pendingAutoAlliance = false;
    this.stopHeartbeat();
    this.factionState = null;
    this.charListBuffer = [];
    this.occupiedCharSlots.clear();

    logNet('LOGIN', `Iniciando conexión a ${this.endpoint.host}:${this.endpoint.loginPort} (game:${this.endpoint.gamePort}) usuario=${username}`);
    const prevSuppress = this.suppressDisconnectNotice;
    this.suppressDisconnectNotice = true;
    try {
      await this.transport.disconnect();
    } finally {
      this.suppressDisconnectNotice = prevSuppress;
    }

    const native = this.transport.getNativePlugin();
    if (native) {
      await this.transport.ensureNativeListeners();
      await this.transport.connect('login', this.endpoint.host, this.endpoint.loginPort, 5500, true);

      const hs = await native.doHandshake({ channel: 'login' });
      const loginRes = await native.doLogin({ channel: 'login', username, password });
      if (loginRes.status !== 0) {
        await this.transport.disconnect('login');
        throw new Error(mapLoginStatusMessage(loginRes.status));
      }

      const selRes = await native.doServerSelect({
        channel: 'login',
        serverId: 1,
        clientVersion: 0,
      });
      if (selRes.status === 255 && allowRetryOn255) {
        logNet('SRV', '0xA202 status=255 (sesión anterior aún cerrándose); reintentando login en 1300ms...');
        await this.transport.disconnect('login').catch(() => {});
        await new Promise((r) => window.setTimeout(r, 1300));
        return this.connectAndLoginInternal(username, password, endpointOverride, false);
      }
      if (selRes.status !== 0 && selRes.status !== undefined) {
        logNet('SRV', `0xA202 status=${selRes.status}, intentando gamePort configurado`);
      }

      const resolvedGameHost = resolveCandidateGameHost(this.endpoint.host, selRes.gameIp);
      const resolvedGamePort =
        selRes.gamePort && selRes.gamePort >= 30000 && selRes.gamePort <= 32000
          ? selRes.gamePort
          : this.endpoint.gamePort;

      const gameHs = await native.doGameHandshake({
        channel: 'game',
        host: resolvedGameHost,
        port: resolvedGamePort,
        billingId: loginRes.billingId,
        sessionKey: loginRes.sessionKey,
        key: hs.key,
        iv: hs.iv,
      });

      if (gameHs.status !== 0) {
        await this.transport.disconnect('login');
        await this.transport.disconnect('game');
        throw new Error(`El servidor de juego rechazó la sesión (código ${gameHs.status}).`);
      }

      this.nativeGameManaged = true;
      this.gameCryptoMode = gameHs.encMode ?? 0;
      await native.setGameCrypto({
        channel: 'game',
        key: hs.key,
        iv: hs.iv,
        cryptoMode: 'aes',
        seed: gameHs.seed || undefined,
      });

      await new Promise((r) => window.setTimeout(r, 650));

      const identityBytes = base64ToBytes(loginRes.sessionKey);
      this.isOnline = true;
      this.worldPhase = 'char_select';
      this.startHeartbeat();
      this.session = {
        userUid: loginRes.billingId,
        username,
        privilege: loginRes.privilege,
        identity: identityBytes,
        faction: this.factionState,
        characters: [...this.charListBuffer],
        serverHost: resolvedGameHost,
        gamePort: resolvedGamePort,
      };
      return this.session;
    }

    // Web / PWA WS bridge path
    const handshakePromise = this.waitForPacket('login', [OP_LOGIN_HANDSHAKE], 6500);
    try {
      await this.transport.connect('login', this.endpoint.host, this.endpoint.loginPort, 5500, false);
    } catch (err) {
      this.handleChannelClose('login', err instanceof Error ? err.message : undefined);
      throw err;
    }

    const hsPkt = await handshakePromise;
    const hr = new PacketReader(hsPkt.payload);
    const encMode = hr.u8();
    void encMode;
    const expLen = hr.u8() || 64;
    const modLen = hr.u8() || 128;
    const isFixedFieldLayout = hr.remaining >= 192;
    const expRaw = isFixedFieldLayout ? hr.slice(64) : hr.slice(expLen);
    const modRaw = isFixedFieldLayout ? hr.slice(128) : hr.slice(modLen);
    const expLE = expRaw.subarray(0, Math.min(expLen, expRaw.length));
    const modLE = modRaw.subarray(0, Math.min(modLen, modRaw.length));

    if (modLE.length >= 64 && expLE.length >= 1) {
      const randSeed = randomBytes(modLE.length);
      randSeed[modLE.length - 1] &= 0x3f;
      const encryptedSeed = rsaEncryptRawLE(randSeed, expLE, modLE);

      const hsResp = new PacketWriter()
        .u8(encryptedSeed.length)
        .bytes(encryptedSeed)
        .toUint8Array();

      await this.sendPacket('login', OP_LOGIN_HANDSHAKE, hsResp, false);

      const digest = hmacSha256(randSeed, modLE);
      const aesKey = digest.subarray(0, 16);
      const aesIv = digest.subarray(16, 32);
      this.loginAesKey = new Uint8Array(aesKey);
      this.loginAesIv = new Uint8Array(aesIv);
      this.loginEnc = new Aes128CtrStream(aesKey, aesIv);
      this.loginDec = new Aes128CtrStream(aesKey, aesIv);
    }

    const authPayload = new PacketWriter()
      .fixedString(username, 32)
      .fixedString(password, 19)
      .toUint8Array();

    const authPromise = this.waitForPacket('login', [OP_LOGIN_AUTH], 5500);
    await this.sendPacket('login', OP_LOGIN_AUTH, authPayload, Boolean(this.loginEnc));
    const authResp = await authPromise;
    const ar = new PacketReader(authResp.payload);
    const status = ar.u8();
    if (status !== 0) {
      await this.transport.disconnect('login');
      throw new Error(mapLoginStatusMessage(status));
    }

    const userUid = ar.u32();
    const privilege = ar.u8();
    const identity = ar.slice(16);

    let serverId = 1;
    let resolvedGameHost = this.endpoint.host;
    let resolvedGamePort = this.endpoint.gamePort;

    try {
      const srvList = await this.waitForPacket('login', [OP_SERVER_LIST], 1800);
      const sr = new PacketReader(srvList.payload);
      const count = sr.u8();
      if (count > 0 && sr.remaining >= 4) {
        serverId = sr.u8();
      }
    } catch {
      // Optional server list
    }

    try {
      const selReq = new PacketWriter().u8(serverId).u32(0).toUint8Array();
      const selPromise = this.waitForPacket('login', [OP_SERVER_SELECT], 3000);
      await this.sendPacket('login', OP_SERVER_SELECT, selReq, Boolean(this.loginEnc));
      const selResp = await selPromise;
      const sr = new PacketReader(selResp.payload);
      const selStatus = sr.u8();
      if (selStatus === 255 && allowRetryOn255) {
        logNet('SRV', '0xA202 status=255 (sesión anterior aún cerrándose); reintentando login en 1300ms...');
        await this.transport.disconnect('login').catch(() => {});
        await new Promise((r) => window.setTimeout(r, 1300));
        return this.connectAndLoginInternal(username, password, endpointOverride, false);
      }
      if (selStatus === 0 && sr.remaining >= 4) {
        const ip0 = sr.u8();
        const ip1 = sr.u8();
        const ip2 = sr.u8();
        const ip3 = sr.u8();
        const candidateIp = `${ip0}.${ip1}.${ip2}.${ip3}`;
        resolvedGameHost = resolveCandidateGameHost(this.endpoint.host, candidateIp);
        if (sr.remaining === 2) {
          const maybePort = sr.u16();
          if (maybePort >= 30000 && maybePort <= 32000) {
            resolvedGamePort = maybePort;
          }
        }
      }
    } catch {
      // Fallback to configured gamePort
    }

    await this.transport.connect('game', resolvedGameHost, resolvedGamePort, 5500, false);

    const gameHsPayload = new PacketWriter()
      .u32(userUid)
      .bytes(identity.length === 16 ? identity : new Uint8Array(16))
      .toUint8Array();

    const gameHsPromise = this.waitForPacket('game', [OP_GAME_HANDSHAKE], 5500);
    await this.sendPacket('game', OP_GAME_HANDSHAKE, gameHsPayload, false);
    const gameHsResp = await gameHsPromise;

    const gr = new PacketReader(gameHsResp.payload);
    const gameStatus = gr.u8();
    if (gameStatus !== 0) {
      await this.transport.disconnect('login');
      await this.transport.disconnect('game');
      throw new Error(`El servidor de juego rechazó la sesión (código ${gameStatus}).`);
    }

    const respMode = gr.remaining >= 1 ? gr.u8() : 0;
    const respSeed = gr.remaining >= 16 ? gr.slice(16) : new Uint8Array(0);
    this.gameCryptoMode = respMode;
    this.gameRxUseXor = false;
    if (respMode === 2 && respSeed.length === 16) {
      this.gameXorDec = new ShaiyaXorCipher(respSeed);
    }
    if ((!this.gameEnc || !this.gameAesDec) && this.loginAesKey && this.loginAesIv) {
      const gameIv = sha256(this.loginAesIv).subarray(0, 16);
      if (!this.gameEnc) this.gameEnc = new Aes128CtrStream(this.loginAesKey, gameIv);
      if (!this.gameAesDec) this.gameAesDec = new Aes128CtrStream(this.loginAesKey, gameIv);
    }
    this.gameDec = this.gameAesDec;

    await new Promise((r) => window.setTimeout(r, 650));

    this.isOnline = true;
    this.worldPhase = 'char_select';
    this.startHeartbeat();
    this.session = {
      userUid,
      username,
      privilege,
      identity,
      faction: this.factionState,
      characters: [...this.charListBuffer],
      serverHost: resolvedGameHost,
      gamePort: resolvedGamePort,
    };
    return this.session;
  }

  async selectFaction(faction: FactionId): Promise<void> {
    if (!this.isOnline) {
      if (this.lastCredentials) {
        await this.reconnectToCharacterSelect();
      } else {
        throw new Error('No hay conexión activa con el servidor de juego.');
      }
    }
    const country = faction === 'luz' ? 0 : 1;
    const payload = new PacketWriter().u8(country).toUint8Array();
    const waitAck = this.waitForPacket('game', [OP_ACCOUNT_FACTION], 3500).catch(() => null);
    await this.sendPacket('game', OP_ACCOUNT_FACTION, payload, true);
    await waitAck;
    this.factionState = faction;
    if (this.session) this.session.faction = faction;
  }

  private getFreeSlot(preferredSlot?: number): number {
    const used = new Set<number>(this.occupiedCharSlots);
    for (const c of this.charListBuffer) {
      if (typeof c.slot === 'number' && c.slot >= 0 && c.slot <= 4) {
        used.add(c.slot);
      }
    }
    if (typeof preferredSlot === 'number' && preferredSlot >= 0 && preferredSlot <= 4 && !used.has(preferredSlot)) {
      return preferredSlot;
    }
    for (let s = 0; s < 5; s++) {
      if (!used.has(s)) return s;
    }
    return -1;
  }

  async createCharacter(
    preferredSlot: number,
    name: string,
    option: RaceClassOption,
    prefixOverride?: CharacterPrefix,
    sexOverride?: 0 | 1
  ): Promise<SavedCharacter> {
    if (!this.isOnline) {
      if (this.lastCredentials) {
        await this.reconnectToCharacterSelect();
      } else {
        throw new Error('No hay conexión activa con el servidor de juego.');
      }
    }
    const slot = this.getFreeSlot(preferredSlot);
    if (slot < 0) {
      throw new Error('Todos los espacios de personaje (0-4) están ocupados o pendientes de borrado en el servidor.');
    }
    logNet('GAME', `Creando personaje ${name} en slot=${slot}`);
    const { family, job, sex } = optionToServerTuple(option, prefixOverride, sexOverride);
    const growCandidates = [3, 2, 1];
    let lastCode = -1;

    for (const grow of growCandidates) {
      // Exact EP5/EP6 ps_game TP_CHAR_CREATE layout (29 bytes total = 2B opcode + 8B header + charName[19])
      const payload = new PacketWriter()
        .u8(slot)
        .u8(family)
        .u8(grow)
        .u8(1)
        .u8(1)
        .u8(1)
        .u8(job)
        .u8(sex)
        .fixedString(name, 19)
        .toUint8Array();

      const respPromise = this.waitForPacket('game', [OP_CHAR_CREATE], 4500);
      await this.sendPacket('game', OP_CHAR_CREATE, payload, true);
      const resp = await respPromise;
      const r = new PacketReader(resp.payload);
      const resCode = r.u8();
      lastCode = resCode;

      if (resCode === 0) {
        this.occupiedCharSlots.add(slot);
        let synced: SavedCharacter | undefined;
        for (let attempt = 0; attempt < 20; attempt++) {
          synced = this.charListBuffer.find(
            (c) => c.name.toLowerCase() === name.toLowerCase() || c.slot === slot
          );
          if (synced) break;
          await new Promise((res) => window.setTimeout(res, 80));
        }
        if (synced) return synced;

        const maybeCharId = r.remaining >= 4 ? r.u32() : 0;
        if (!maybeCharId) {
          throw new Error('El servidor creó el personaje pero aún no envió su CharID (0x0101).');
        }
        const modeNames = ['FÁCIL', 'NORMAL', 'DIFÍCIL', 'MAXIMO'];
        const resolvedSex = (sex === 1 ? 1 : 0) as 0 | 1;
        const created: SavedCharacter = {
          id: `srv-${maybeCharId}`,
          slot,
          serverCharId: maybeCharId,
          name,
          faction: option.faction,
          raceLabel: resolveRaceLabelForSex(option.family, resolvedSex),
          className: option.className,
          mode: modeNames[grow] ?? 'MAXIMO',
          level: 1,
          sex: resolvedSex,
          prefix: resolvePrefixForOption(option, resolvedSex),
          weaponUrl: option.weaponUrl,
          weaponClass: option.weaponClass,
          shieldUrl: option.shieldUrl,
          armorTier: option.armorTier,
          helmetEnabled: false,
          optionId: option.id,
        };
        this.upsertServerCharacter(created);
        return created;
      }

      if (resCode === 1) {
        throw new Error('Ese nombre de personaje ya existe en el servidor.');
      }
    }

    throw new Error(`El servidor rechazó crear el personaje (código ${lastCode}).`);
  }

  async deleteCharacter(charId: string, serverCharId?: number): Promise<void> {
    if (!this.isOnline) {
      if (this.lastCredentials) {
        await this.reconnectToCharacterSelect();
      } else {
        throw new Error('No hay conexión activa con el servidor de juego.');
      }
    }
    const found = this.charListBuffer.find((c) => c.id === charId);
    const numericId = serverCharId ?? found?.serverCharId ?? (Number(charId.replace(/\D+/g, '')) || 0);
    if (!numericId) {
      throw new Error('No se encontró el CharID real del servidor.');
    }
    const payload = new PacketWriter().u32(numericId).toUint8Array();
    const respPromise = this.waitForPacket('game', [OP_CHAR_DELETE], 4500);
    await this.sendPacket('game', OP_CHAR_DELETE, payload, true);
    const resp = await respPromise;
    const status = resp.payload.length > 0 ? resp.payload[0] : 0;
    if (status !== 0) {
      throw new Error(`No se pudo borrar el personaje en el servidor (código ${status}).`);
    }
    const deletedSlot = found?.slot;
    if (typeof deletedSlot === 'number' && deletedSlot >= 0 && deletedSlot <= 4) {
      // ps_game keeps deleted characters in pending-delete (Del=1) on that slot;
      // targeting it again with 0x0102 makes the server close the socket (Connection reset).
      this.occupiedCharSlots.add(deletedSlot);
    }
    this.charListBuffer = this.charListBuffer.filter((c) => c.serverCharId !== numericId && c.id !== charId);
    if (this.session) this.session.characters = [...this.charListBuffer];
    this.events.onCharactersSync?.([...this.charListBuffer]);
  }

  private async reconnectToCharacterSelect(): Promise<void> {
    const creds = this.lastCredentials;
    if (!creds) {
      throw new Error('No hay conexión activa con el servidor de juego.');
    }
    this.suppressDisconnectNotice = true;
    try {
      try {
        await this.transport.disconnect();
      } catch {
        // Ignore close errors while resetting stale session
      }
      // Allow ps_game/ps_login time to finish tearing down previous billing session
      await new Promise((r) => window.setTimeout(r, 1300));
      await this.connectAndLogin(creds.username, creds.password, creds.endpoint);
    } finally {
      this.suppressDisconnectNotice = false;
    }
  }

  async returnToCharacterSelect(wasDead = false): Promise<void> {
    if (this.returnSelectPromise) {
      return this.returnSelectPromise;
    }
    const task = (async () => {
      if (!this.isOnline) {
        if (this.lastCredentials) {
          await this.reconnectToCharacterSelect();
        }
        return;
      }
      if (this.worldPhase === 'char_select') return;
      this.zoneEnterGen++;
      this.zoneEntered = false;
      this.zoneEnterConfirmed = false;
      this.moveSuppressedUntil = 0;
      this.learnedSkills = [];
      this.lastOutgoingDuel = null;
      this.duelOpponentCharId = null;
      this.duelOpponentName = null;
      this.duelStartedAnnounced = false;
      this.activeCharIdNum = 0;
      this.activeCharName = '';
      this.clearRemotePlayers();
      this.clearServerNpcs();
      this.charListBuffer = [];
      this.occupiedCharSlots.clear();
      this.worldPhase = 'returning_to_select';
      try {
        // Send standard 0x0107 return-to-char-select and wait briefly for ack/char list.
        // If server is dead-locked, in combat, or imposes a 10s logout delay, reconnect cleanly.
        const ackPromise = this.waitForPacket('game', [OP_CHAR_RETURN_SELECT, OP_CHAR_LIST], wasDead ? 1100 : 1800);
        await this.sendPacket('game', OP_CHAR_RETURN_SELECT, new Uint8Array(0), true);
        const ack = await ackPromise;
        if (
          ack.opcode === OP_CHAR_RETURN_SELECT &&
          ack.payload.length >= 1 &&
          ack.payload.length !== 16 &&
          ack.payload[0] !== 0
        ) {
          throw new Error(`0x0107 status=${ack.payload[0]}`);
        }
        this.worldPhase = 'char_select';
        logNet('GAME', 'Returned to character select cleanly via 0x0107');
      } catch {
        if (this.lastCredentials) {
          logNet('GAME', '0x0107 no devolvió al selector a tiempo; reiniciando sesión TCP al selector de personaje');
          await this.reconnectToCharacterSelect();
        }
      }
    })();
    this.returnSelectPromise = task.finally(() => {
      this.returnSelectPromise = null;
    });
    return this.returnSelectPromise;
  }

  async enterWorld(charId: string, serverCharId?: number): Promise<void> {
    if (this.charListSyncTimer !== null) {
      window.clearTimeout(this.charListSyncTimer);
      this.charListSyncTimer = null;
    }
    if (this.returnSelectPromise) {
      await this.returnSelectPromise;
    }
    if (!this.isOnline || this.worldPhase === 'in_world' || this.worldPhase === 'returning_to_select') {
      if (this.lastCredentials) {
        logNet('GAME', `Refreshing game session before 0x0104 (online=${this.isOnline}, phase=${this.worldPhase})`);
        await this.reconnectToCharacterSelect();
      } else if (!this.isOnline) {
        throw new Error('No hay conexión activa con el servidor de juego.');
      }
    }

    const resolveNumericId = (): number => {
      const found = this.charListBuffer.find((c) => c.id === charId);
      return serverCharId ?? found?.serverCharId ?? (Number(charId.replace(/\D+/g, '')) || 0);
    };

    const sendSelectAndAwait = async (numericId: number) => {
      this.activeCharIdNum = numericId;
      const matchedChar = this.charListBuffer.find((c) => c.serverCharId === numericId);
      this.activeCharName = matchedChar?.name ?? '';
      if (matchedChar?.mapId !== undefined) {
        this.activeMapIdNum = matchedChar.mapId;
      } else if (this.factionState === 'furia') {
        this.activeMapIdNum = 2;
      } else {
        this.activeMapIdNum = 1;
      }
      this.clearRemotePlayers();
      this.clearServerNpcs();
      this.inServerParty = false;
      this.inServerRaid = false;
      this.pendingAutoAlliance = false;
      this.learnedSkills = [];
      this.zoneEnterGen++;
      this.zoneEntered = false;
      this.zoneEnterConfirmed = false;
      this.rxSinceZoneEnter = 0;
      this.probeAckReceived = false;
      const payload = new PacketWriter().u32(numericId).toUint8Array();
      const selectPromise = this.waitForPacket('game', [OP_CHAR_SELECT], 7500);
      const detailsPromise = this.waitForPacket('game', [OP_CHAR_DETAILS], 7500);
      await this.sendPacket('game', OP_CHAR_SELECT, payload, true);
      const selectResp = await selectPromise;
      const selectStatus = selectResp.payload.length > 0 ? selectResp.payload[0] : 0;
      if (selectStatus !== 0) {
        this.worldPhase = 'char_select';
        throw new Error(`El servidor rechazó entrar con este personaje (código ${selectStatus}).`);
      }
      return detailsPromise;
    };

    let numericId = resolveNumericId();
    if (!numericId) {
      throw new Error('El personaje seleccionado no tiene un CharID válido del servidor.');
    }

    try {
      await sendSelectAndAwait(numericId);
    } catch (firstErr) {
      // If 0x0104/0x0105 failed because ps_game rejected selection, surface it; on timeout retry once cleanly
      const isRejected = firstErr instanceof Error && firstErr.message.includes('rechazó entrar');
      if (!isRejected && this.lastCredentials) {
        logNet('GAME', 'Timeout esperando 0x0105; reconectando sesión y reintentando entrada al mundo');
        await this.reconnectToCharacterSelect();
        numericId = resolveNumericId();
        if (!numericId) {
          throw new Error('El personaje seleccionado no tiene un CharID válido del servidor.');
        }
        await sendSelectAndAwait(numericId);
      } else {
        throw firstErr;
      }
    }

    // Brief settle window so 0x0106 inventory, 0x0108 skills, 0x010B XOR switch, 0x0521 stats arrive cleanly
    await new Promise((r) => window.setTimeout(r, 450));

    this.worldPhase = 'in_world';
    // Schedule single 0x0201 -> State 4 confirmation -> 0x0303 flush.
    // Note: DO NOT send 0x2606 (S->C only) - ps_game pushes itemmail automatically during login burst.
    this.scheduleZoneEnter(2400);
  }

  sendMove(x: number, y: number, z: number, yaw: number, mapId?: number, motion: 0 | 1 = 1): void {
    if (
      !this.isOnline ||
      this.worldPhase !== 'in_world' ||
      !this.zoneEntered ||
      !this.zoneEnterConfirmed ||
      Date.now() < this.moveSuppressedUntil ||
      (typeof mapId === 'number' && mapId !== this.activeMapIdNum)
    ) {
      return;
    }
    const srv = centeredCoordsToServer(this.activeMapIdNum, x, z);
    const dir = Math.round((((yaw % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) * (360 / (Math.PI * 2))) % 360;
    this.lastMoveSentAt = Date.now();
    this.lastMovePayloadPos = { x: srv.x, y, z: srv.z, dir };
    const payload = new PacketWriter()
      .u8(motion)
      .u16(dir)
      .f32(srv.x)
      .f32(y)
      .f32(srv.z)
      .toUint8Array();
    void this.sendPacket('game', OP_PLAYER_MOVE, payload, true).catch(() => {});
  }

  getLearnedSkillIds(): number[] {
    return this.learnedSkills.map((s) => s.skillId);
  }

  getLearnedSkills(): Array<{ skillId: number; level: number; slot: number; cooldownSec: number }> {
    return [...this.learnedSkills];
  }

  getServerNpcObjectId(
    npcType?: number,
    npcTypeId?: number,
    nearX?: number,
    nearZ?: number
  ): number {
    let bestId = 0;
    let bestScore = -1;
    for (const npc of this.serverNpcs.values()) {
      let score = 0;
      if (typeof npcType === 'number' && npc.npcType === npcType) score += 100;
      if (typeof npcTypeId === 'number' && npc.npcTypeId === npcTypeId) score += 200;
      if (typeof nearX === 'number' && typeof nearZ === 'number') {
        const d = Math.hypot(npc.x - nearX, npc.z - nearZ);
        score += Math.max(0, 60 - d);
      }
      if (score > bestScore) {
        bestScore = score;
        bestId = npc.objectId;
      }
    }
    return bestId;
  }

  sendAttackOrSkill(
    skillId: string,
    targetNumId: number | null,
    isBasic: boolean,
    sqlSkillId?: number,
    targetType: 'mob' | 'player' = 'mob',
    fallbackSlotIndex?: number
  ): void {
    if (!this.isOnline || this.worldPhase !== 'in_world' || !this.zoneEntered || !this.zoneEnterConfirmed) return;
    if (isBasic) {
      if (!targetNumId || targetNumId <= 0) return;
      const op = targetType === 'player' ? OP_PLAYER_ATTACK_PVP : OP_PLAYER_ATTACK;
      const payload = new PacketWriter().u32(targetNumId).toUint8Array();
      void this.sendPacket('game', op, payload, true).catch(() => {});
      return;
    }
    // 192 = Town Recall -> use dedicated 0x0556 packet and lock movement 10.5s
    if (sqlSkillId === 192 || skillId === 'portal_ciudad') {
      this.sendTownRecall();
      return;
    }
    if (typeof sqlSkillId !== 'number' || sqlSkillId <= 0) return;
    const learned =
      this.learnedSkills.find((s) => s.skillId === sqlSkillId) ??
      (typeof fallbackSlotIndex === 'number' && fallbackSlotIndex >= 0 && fallbackSlotIndex < this.learnedSkills.length
        ? this.learnedSkills[fallbackSlotIndex]
        : undefined);
    if (!learned) {
      logNet('SKILL', `Skill sqlId=${sqlSkillId} (${skillId}) no está en la lista 0x0108 del personaje; omitiendo paquete.`);
      return;
    }
    const targetId = targetNumId && targetNumId > 0 ? targetNumId : this.activeCharIdNum;
    const op = targetType === 'mob' && targetNumId && targetNumId > 0 ? OP_PLAYER_SKILL_MOB : OP_PLAYER_SKILL;
    // Exact ps_game format (5 bytes): {slot u8, targetId u32}
    const payload = new PacketWriter()
      .u8(learned.slot & 0xff)
      .u32(targetId)
      .toUint8Array();
    void this.sendPacket('game', op, payload, true).catch(() => {});
  }

  sendTownRecall(): void {
    if (!this.isOnline || this.worldPhase !== 'in_world' || !this.zoneEnterConfirmed) return;
    this.suppressMoveFor(10500);
    void this.sendPacket('game', OP_TOWN_RECALL, new Uint8Array(0), true).catch(() => {});
  }

  sendPortalUse(portalIdx: number): boolean {
    if (!this.isOnline || this.worldPhase !== 'in_world' || !this.zoneEntered || !this.zoneEnterConfirmed) return false;
    this.suppressMoveFor(1800);
    const payload = new PacketWriter().u8(portalIdx & 0xff).toUint8Array();
    void this.sendPacket('game', OP_PORTAL_USE, payload, true).catch(() => {});
    return true;
  }

  sendGateKeeperTeleport(npcObjectId: number, origDestIdx: number): boolean {
    if (!this.isOnline || this.worldPhase !== 'in_world' || !this.zoneEntered || !this.zoneEnterConfirmed || !npcObjectId) {
      return false;
    }
    this.suppressMoveFor(1800);
    const payload = new PacketWriter().u32(npcObjectId).u8(origDestIdx & 0xff).toUint8Array();
    void this.sendPacket('game', OP_GATEKEEPER_TELEPORT, payload, true).catch(() => {});
    return true;
  }

  sendMoveItem(srcBag: number, srcSlot: number, dstBag: number, dstSlot: number): void {
    if (!this.isOnline) return;
    const payload = new PacketWriter()
      .u8(srcBag)
      .u8(srcSlot)
      .u8(dstBag)
      .u8(dstSlot)
      .toUint8Array();
    void this.sendPacket('game', OP_ITEM_MOVE, payload, true).catch(() => {});
  }

  async depositToWarehouse(
    srcBag: number,
    srcSlot: number,
    candidateDstSlots: number[]
  ): Promise<{ dstSlot: number }> {
    if (!this.isOnline) {
      throw new Error('Sin conexión activa.');
    }
    const slotsToTry = candidateDstSlots.length > 0 ? candidateDstSlots.slice(0, 6) : [0];
    for (const dstSlot of slotsToTry) {
      const payload = new PacketWriter()
        .u8(srcBag)
        .u8(srcSlot)
        .u8(100)
        .u8(dstSlot)
        .toUint8Array();
      const waitP = this.waitForPacket('game', [OP_ITEM_MOVE], 1500).catch(() => null);
      await this.sendPacket('game', OP_ITEM_MOVE, payload, true);
      const resp = await waitP;
      if (resp && resp.payload.length >= 68) {
        return { dstSlot };
      }
    }
    throw new Error('El almacén no confirmó el guardado (ranura ocupada o tiempo agotado).');
  }

  async withdrawFromWarehouse(srcSlot: number, dstBag: number, dstSlot: number): Promise<void> {
    if (!this.isOnline) return;
    const payload = new PacketWriter()
      .u8(100)
      .u8(srcSlot)
      .u8(dstBag)
      .u8(dstSlot)
      .toUint8Array();
    const waitP = this.waitForPacket('game', [OP_ITEM_MOVE], 1500).catch(() => null);
    await this.sendPacket('game', OP_ITEM_MOVE, payload, true);
    await waitP;
  }

  sendAllocateStats(deltas: {
    str?: number;
    dex?: number;
    rec?: number;
    int?: number;
    wis?: number;
    luc?: number;
  }): void {
    if (!this.isOnline) return;
    const payload = new PacketWriter()
      .u16(deltas.str ?? 0)
      .u16(deltas.dex ?? 0)
      .u16(deltas.rec ?? 0)
      .u16(deltas.int ?? 0)
      .u16(deltas.wis ?? 0)
      .u16(deltas.luc ?? 0)
      .toUint8Array();
    void this.sendPacket('game', OP_STAT_ALLOCATE, payload, true).catch(() => {});
  }

  sendUpgradeSkill(sqlSkillId: number, skillLevel: number): void {
    if (!this.isOnline) return;
    const payload = new PacketWriter()
      .u16(sqlSkillId)
      .u8(skillLevel)
      .toUint8Array();
    void this.sendPacket('game', OP_SKILL_UPGRADE, payload, true).catch(() => {});
  }

  sendUseItem(bag: number, slot: number): void {
    if (!this.isOnline || this.worldPhase !== 'in_world' || !this.zoneEntered || !this.zoneEnterConfirmed) return;
    if (bag < 1 || bag > 5 || slot < 0 || slot > 23) return;
    const payload = new PacketWriter()
      .u8(bag)
      .u8(slot)
      .toUint8Array();
    void this.sendPacket('game', OP_PLAYER_USE_ITEM, payload, true).catch(() => {});
  }

  sendBodyChange(
    bag: number,
    slot: number,
    hair: number,
    face: number,
    size: number,
    sex: 0 | 1
  ): boolean {
    if (!this.isOnline || this.worldPhase !== 'in_world' || !this.zoneEntered || !this.zoneEnterConfirmed) {
      return false;
    }
    if (bag < 1 || bag > 5 || slot < 0 || slot > 23) return false;
    const payload = new PacketWriter()
      .u8(bag & 0xff)
      .u8(slot & 0xff)
      .u8(Math.max(0, Math.min(20, hair)) & 0xff)
      .u8(Math.max(0, Math.min(20, face)) & 0xff)
      .u8(Math.max(0, Math.min(5, size)) & 0xff)
      .u8(sex === 1 ? 1 : 0)
      .toUint8Array();
    logNet('BODY', `TX 0x0226 bag=${bag} slot=${slot} hair=${hair} face=${face} size=${size} sex=${sex}`);
    void this.sendPacket('game', OP_USER_BODY_CHANGE, payload, true).catch(() => {});
    return true;
  }

  sendUseQuickPotion(_kind: 'hp' | 'mp', bag?: number, slot?: number): void {
    if (typeof bag === 'number' && typeof slot === 'number') {
      this.sendUseItem(bag, slot);
    }
  }

  sendPickupDrop(objectId: number): void {
    if (!this.isOnline || this.worldPhase !== 'in_world' || !this.zoneEntered || !this.zoneEnterConfirmed) return;
    if (!Number.isFinite(objectId) || objectId <= 0) return;
    const payload = new PacketWriter().u32(objectId >>> 0).toUint8Array();
    void this.sendPacket('game', OP_ITEM_GAIN, payload, true).catch(() => {});
  }

  sendDropItem(bag: number, slot: number, count = 1): void {
    if (!this.isOnline || this.worldPhase !== 'in_world' || !this.zoneEntered || !this.zoneEnterConfirmed) return;
    if (bag < 1 || bag > 5 || slot < 0 || slot > 23) return;
    const payload = new PacketWriter().u8(bag).u8(slot).u8(Math.max(1, Math.min(255, count))).toUint8Array();
    void this.sendPacket('game', OP_ITEM_DROP, payload, true).catch(() => {});
  }

  requestMobHealth(mobObjectId: number): void {
    if (!this.isOnline || this.worldPhase !== 'in_world' || !mobObjectId) return;
    const payload = new PacketWriter().u32(mobObjectId >>> 0).toUint8Array();
    void this.sendPacket('game', OP_MOB_HEALTH, payload, true).catch(() => {});
  }

  sendRebirthToTown(): void {
    if (!this.isOnline) return;
    const payload = new PacketWriter().u8(2).toUint8Array();
    void this.sendPacket('game', OP_PLAYER_REBIRTH, payload, true).catch(() => {});
  }

  sendUltimateReturnToCharSelect(): void {
    void this.returnToCharacterSelect(true).catch(() => {});
  }

  async openItemMall(): Promise<void> {
    if (!this.isOnline) return;
    // 0x2601 is S->C only; 0x2605 queries mall points validly (0x2601 catalog is pushed on enter)
    await this.sendPacket('game', OP_MALL_POINTS, new Uint8Array(0), true);
  }

  async buyMallProduct(code: string): Promise<{ points: number; count: number }> {
    if (!this.isOnline) throw new Error('No hay conexión activa con el servidor.');
    const payload = new PacketWriter().fixedString(code, 21).toUint8Array();
    const waitP = this.waitForPacket('game', [OP_MALL_BUY], 4500);
    await this.sendPacket('game', OP_MALL_BUY, payload, true);
    const resp = await waitP;
    const r = new PacketReader(resp.payload);
    const res = r.u8();
    const points = r.u32();
    this.events.onMallPointsSync?.(points);
    if (res !== 0) {
      throw new Error(`El servidor rechazó la compra (código ${res}).`);
    }
    r.skip(Math.min(29, r.remaining)); // log string / reserved
    const count = r.remaining >= 1 ? r.u8() : 0;
    const gained: InventoryItem[] = [];
    for (let i = 0; i < count && r.remaining >= 5; i++) {
      const bag = r.u8();
      const slot = r.u8();
      const type = r.u8();
      const typeId = r.u8();
      const qty = r.u8();
      if (r.remaining >= 8 && i + 1 < count) {
        // Optional EP6 item UID bounds (from/to u32)
        if (resp.payload.length >= 35 + count * 13) r.skip(8);
      }
      if (type > 0 && typeId > 0) {
        gained.push(parseServerItemToInventory(bag, slot, type, typeId, qty, 500, [0, 0, 0, 0, 0, 0], ''));
      }
    }
    if (gained.length > 0) this.events.onInventorySync?.(gained, false);
    return { points, count };
  }

  async giftMallProduct(code: string, targetName: string): Promise<void> {
    if (!this.isOnline) throw new Error('No hay conexión activa con el servidor.');
    const payload = new PacketWriter()
      .fixedString(code, 21)
      .fixedString(targetName, 21)
      .toUint8Array();
    const waitP = this.waitForPacket('game', [OP_MALL_GIFT], 4500).catch(() => null);
    await this.sendPacket('game', OP_MALL_GIFT, payload, true);
    const resp = await waitP;
    if (resp && resp.payload.length >= 5) {
      const r = new PacketReader(resp.payload);
      const res = r.u8();
      const pts = r.u32();
      this.events.onMallPointsSync?.(pts);
      if (res !== 0) throw new Error(`No se pudo enviar el regalo (código ${res}).`);
    }
  }

  async requestItemMail(): Promise<void> {
    // 0x2606 is S->C only on ps_game (pushed automatically during world entry); sending C->S 0x2606 disconnects!
    return;
  }

  async takeItemMail(slot: number): Promise<void> {
    if (!this.isOnline) return;
    const payload = new PacketWriter().u8(slot).toUint8Array();
    await this.sendPacket('game', OP_ITEMMAIL_TAKE, payload, true);
  }

  sendRepairItem(bag: number, slot: number, npcObjectId = 0): void {
    if (!this.isOnline) return;
    const npcId = npcObjectId || this.getServerNpcObjectId(3);
    const payload = new PacketWriter().u8(bag).u8(slot).u32(npcId).toUint8Array();
    void this.sendPacket('game', OP_ITEM_REPAIR, payload, true).catch(() => {});
  }

  sendLinkLapis(
    lapisBag: number,
    lapisSlot: number,
    itemBag: number,
    itemSlot: number,
    extraBag = 0xff,
    extraSlot = 0xff,
    npcObjectId = 0
  ): void {
    if (!this.isOnline) return;
    const npcId = npcObjectId || this.getServerNpcObjectId(3);
    const w = new PacketWriter()
      .u8(lapisBag)
      .u8(lapisSlot)
      .u8(itemBag)
      .u8(itemSlot)
      .u8(extraBag)
      .u8(extraSlot);
    if (npcId > 0) w.u32(npcId);
    void this.sendPacket('game', OP_LINK_LAPIS, w.toUint8Array(), true).catch(() => {});
  }

  sendExtractLapis(
    bag: number,
    slot: number,
    mode: 0 | 1,
    idx: number,
    extraBag = 0xff,
    extraSlot = 0xff,
    npcObjectId = 0
  ): void {
    if (!this.isOnline) return;
    const npcId = npcObjectId || this.getServerNpcObjectId(3);
    const w = new PacketWriter()
      .u8(bag)
      .u8(slot)
      .u8(mode)
      .u8(idx)
      .u8(extraBag)
      .u8(extraSlot);
    if (npcId > 0) w.u32(npcId);
    void this.sendPacket('game', OP_EXTRACT_LAPIS, w.toUint8Array(), true).catch(() => {});
  }

  sendEnchantItem(
    lapisiaBag: number,
    lapisiaSlot: number,
    matBag: number,
    matSlot: number,
    matCount: number,
    itemBag: number,
    itemSlot: number,
    itemProtect = false,
    npcObjectId = 0
  ): void {
    if (!this.isOnline) return;
    const npcId = npcObjectId || this.getServerNpcObjectId(3);
    const w = new PacketWriter()
      .u8(lapisiaBag)
      .u8(lapisiaSlot)
      .u8(matBag)
      .u8(matSlot)
      .u8(matCount)
      .u8(itemBag)
      .u8(itemSlot)
      .u8(itemProtect ? 1 : 0);
    if (npcId > 0) w.u32(npcId);
    void this.sendPacket('game', OP_ENCHANT_ITEM, w.toUint8Array(), true).catch(() => {});
  }

  sendRecreateItem(
    runeBag: number,
    runeSlot: number,
    itemBag: number,
    itemSlot: number,
    npcObjectId = 0
  ): void {
    if (!this.isOnline) return;
    const npcId = npcObjectId || this.getServerNpcObjectId(3);
    const w = new PacketWriter()
      .u8(runeBag)
      .u8(runeSlot)
      .u8(itemBag)
      .u8(itemSlot);
    if (npcId > 0) w.u32(npcId);
    void this.sendPacket('game', OP_ITEM_RECREATE, w.toUint8Array(), true).catch(() => {});
  }

  sendMerchantBuy(npcObjectId: number, itemSlot: number, count: number): void {
    if (!this.isOnline) return;
    const npcId = npcObjectId || this.getServerNpcObjectId(1);
    const payload = new PacketWriter()
      .u32(npcId)
      .u8(itemSlot)
      .u8(count)
      .toUint8Array();
    void this.sendPacket('game', OP_MERCHANT_BUY, payload, true).catch(() => {});
  }

  sendMerchantSell(bag: number, slot: number, count: number, npcObjectId = 0): void {
    if (!this.isOnline) return;
    const npcId = npcObjectId || this.getServerNpcObjectId(1) || this.getServerNpcObjectId(3);
    const payload = new PacketWriter()
      .u8(bag)
      .u8(slot)
      .u8(count)
      .u32(npcId)
      .toUint8Array();
    void this.sendPacket('game', OP_MERCHANT_SELL, payload, true).catch(() => {});
  }

  sendQuestAccept(npcObjectId: number, questId: number): void {
    if (!this.isOnline) return;
    const npcId = npcObjectId || this.getServerNpcObjectId(7);
    const payload = new PacketWriter().u32(npcId).u16(questId).toUint8Array();
    void this.sendPacket('game', OP_QUEST_ACCEPT, payload, true).catch(() => {});
  }

  sendQuestFinish(npcObjectId: number, questId: number): void {
    if (!this.isOnline) return;
    const npcId = npcObjectId || this.getServerNpcObjectId(7);
    const payload = new PacketWriter()
      .u32(npcId)
      .u16(questId)
      .toUint8Array();
    void this.sendPacket('game', OP_QUEST_FINISH, payload, true).catch(() => {});
  }

  sendQuestEndSelect(questId: number, resultIndex: number): void {
    if (!this.isOnline) return;
    const payload = new PacketWriter()
      .u16(questId)
      .u8(resultIndex & 0xff)
      .toUint8Array();
    void this.sendPacket('game', OP_QUEST_END_SELECT, payload, true).catch(() => {});
  }

  sendQuestQuit(questId: number): void {
    if (!this.isOnline) return;
    const payload = new PacketWriter().u16(questId).toUint8Array();
    void this.sendPacket('game', OP_QUEST_QUIT, payload, true).catch(() => {});
  }

  getServerNpcs(): ServerNpcState[] {
    return [...this.serverNpcs.values()];
  }

  private canSendGmPacket(cmdLabel: string): boolean {
    if (!this.isOnline || this.worldPhase !== 'in_world') {
      logNet('GM', `Blocked ${cmdLabel}: offline or not in_world (phase=${this.worldPhase})`);
      return false;
    }
    if (!this.zoneEntered) {
      logNet('GM', `Blocked ${cmdLabel}: zone not entered yet`);
      return false;
    }
    if (!this.zoneEnterConfirmed) {
      this.confirmZoneState4(`gm:${cmdLabel}`);
    }
    return true;
  }

  sendInstantClearInventory(targetName?: string): boolean {
    if (!this.canSendGmPacket('/iclear')) return false;
    const name = (targetName || this.activeCharName || '').trim().slice(0, 20);
    if (!name) return false;
    this.pendingGmClearTarget.inventory = name;
    const payload = new PacketWriter().fixedString(name, 21).toUint8Array();
    logNet('GM', `TX 0xF802 /iclear target=${name} priv=${this.getPrivilege()}`);
    void this.sendPacket('game', OP_CMD_ICLEAR, payload, true).catch(() => {});
    return true;
  }

  sendInstantClearEquipment(targetName?: string): boolean {
    if (!this.canSendGmPacket('/eclear')) return false;
    const name = (targetName || this.activeCharName || '').trim().slice(0, 20);
    if (!name) return false;
    this.pendingGmClearTarget.equipment = name;
    const payload = new PacketWriter().fixedString(name, 21).toUint8Array();
    logNet('GM', `TX 0xF803 /eclear target=${name} priv=${this.getPrivilege()}`);
    void this.sendPacket('game', OP_CMD_ECLEAR, payload, true).catch(() => {});
    return true;
  }

  sendGmXSet(targetName: string, attrIndex: number, value: number): boolean {
    if (!this.canSendGmPacket('/xset')) return false;
    const cleanTarget = (targetName || this.activeCharName || '').slice(0, 20);
    const payload = new PacketWriter()
      .u8(attrIndex & 0xff)
      .u32(Math.max(0, value >>> 0))
      .fixedString(cleanTarget, 21)
      .toUint8Array();
    logNet('GM', `TX 0xF701 /xset target=${cleanTarget} attr=${attrIndex} val=${value} priv=${this.getPrivilege()}`);
    void this.sendPacket('game', OP_CMD_XSET, payload, true).catch(() => {});
    return true;
  }

  sendGmXGetItem(type: number, typeId: number, count = 1): boolean {
    if (!this.canSendGmPacket('/xgetitem')) return false;
    const payload = new PacketWriter()
      .u8(Math.max(1, Math.min(255, type)))
      .u8(Math.max(1, Math.min(255, typeId)))
      .u8(Math.max(1, Math.min(255, count)))
      .toUint8Array();
    logNet('GM', `TX 0xF702 /xgetitem type=${type} id=${typeId} count=${count} priv=${this.getPrivilege()}`);
    void this.sendPacket('game', OP_CMD_XGETITEM, payload, true).catch(() => {});
    return true;
  }

  sendGmCMove(mapId: number): boolean {
    if (!this.canSendGmPacket('/cmove')) return false;
    const payload = new PacketWriter().u16(Math.max(0, mapId & 0xffff)).toUint8Array();
    logNet('GM', `TX 0xFA11 /cmove mapId=${mapId} priv=${this.getPrivilege()}`);
    void this.sendPacket('game', OP_CMD_CMOVE, payload, true).catch(() => {});
    return true;
  }

  sendGmCMoveByName(targetName: string): boolean {
    if (!this.canSendGmPacket('/cmove')) return false;
    const clean = targetName.trim().slice(0, 20);
    if (!clean) return false;
    const payload = new PacketWriter().fixedString(clean, 21).toUint8Array();
    logNet('GM', `TX 0xFA11 /cmove target=${clean} priv=${this.getPrivilege()}`);
    void this.sendPacket('game', OP_CMD_CMOVE, payload, true).catch(() => {});
    return true;
  }

  sendGmAMove(targetName: string): boolean {
    if (!this.canSendGmPacket('/amove')) return false;
    const clean = targetName.trim().slice(0, 20);
    if (!clean) return false;
    const payload = new PacketWriter().fixedString(clean, 21).toUint8Array();
    logNet('GM', `TX 0xFA11 /amove target=${clean} priv=${this.getPrivilege()}`);
    void this.sendPacket('game', OP_CMD_CMOVE, payload, true).catch(() => {});
    return true;
  }

  sendGmBMove(x: number, z: number, mapId?: number): boolean {
    if (!this.canSendGmPacket('/bmove')) return false;
    const targetMap = typeof mapId === 'number' ? mapId : this.activeMapIdNum;
    const srv = centeredCoordsToServer(targetMap, x, z);
    const w = new PacketWriter().f32(srv.x).f32(srv.z);
    if (typeof mapId === 'number') w.u16(mapId & 0xffff);
    logNet('GM', `TX 0xFA0A /bmove map=${targetMap} srv=(${srv.x.toFixed(1)},${srv.z.toFixed(1)}) priv=${this.getPrivilege()}`);
    void this.sendPacket('game', OP_CMD_BMOVE, w.toUint8Array(), true).catch(() => {});
    return true;
  }

  sendGmCure(targetName?: string): boolean {
    if (!this.canSendGmPacket('/xcure')) return false;
    const name = (targetName || this.activeCharName || '').slice(0, 20);
    const payload = new PacketWriter().fixedString(name, 21).toUint8Array();
    logNet('GM', `TX 0xF801 /xcure target=${name} priv=${this.getPrivilege()}`);
    void this.sendPacket('game', OP_CMD_XCURE, payload, true).catch(() => {});
    return true;
  }

  sendGmXCall(factionIndex: 0 | 1): boolean {
    if (!this.canSendGmPacket('/xcall')) return false;
    const payload = new PacketWriter().u8(factionIndex).toUint8Array();
    logNet('GM', `TX 0xFA18 /xcall faction=${factionIndex} priv=${this.getPrivilege()}`);
    void this.sendPacket('game', OP_CMD_XCALL, payload, true).catch(() => {});
    return true;
  }

  sendGmSummon(targetName: string): boolean {
    if (!this.canSendGmPacket('/asummon')) return false;
    const clean = targetName.trim().slice(0, 20);
    if (!clean) return false;
    const pl = new PacketWriter().fixedString(clean, 21).toUint8Array();
    logNet('GM', `TX 0xF904 /asummon target=${clean} priv=${this.getPrivilege()}`);
    void this.sendPacket('game', OP_CMD_SUMMON, pl, true).catch(() => {});
    return true;
  }

  sendGmNamedCommand(
    cmd: 'watch' | 'cwatch' | 'kick' | 'xbancan' | 'akick' | 'abancan' | 'quiry',
    targetName: string
  ): boolean {
    if (!this.canSendGmPacket(`/${cmd}`)) return false;
    const opMap = {
      watch: OP_CMD_WATCH,
      cwatch: OP_CMD_CWATCH,
      kick: OP_CMD_KICK,
      xbancan: OP_CMD_XBANCAN,
      akick: OP_CMD_AKICK,
      abancan: OP_CMD_ABANCAN,
      quiry: OP_CMD_QUIRY,
    } as const;
    const clean = targetName.trim().slice(0, 20);
    if (!clean) return false;
    const op = opMap[cmd];
    const pl = new PacketWriter().fixedString(clean, 21).toUint8Array();
    logNet('GM', `TX 0x${op.toString(16).toUpperCase()} /${cmd} target=${clean} priv=${this.getPrivilege()}`);
    void this.sendPacket('game', op, pl, true).catch(() => {});
    return true;
  }

  sendGmBan(kind: 'xban' | 'aban', durationCode: number, targetName: string): boolean {
    if (!this.canSendGmPacket(`/${kind}`)) return false;
    const clean = targetName.trim().slice(0, 20);
    if (!clean) return false;
    const op = kind === 'aban' ? OP_CMD_ABAN : OP_CMD_XBAN;
    const pl = new PacketWriter()
      .u16(Math.max(0, durationCode & 0xffff))
      .fixedString(clean, 21)
      .toUint8Array();
    logNet('GM', `TX 0x${op.toString(16).toUpperCase()} /${kind} days=${durationCode} target=${clean} priv=${this.getPrivilege()}`);
    void this.sendPacket('game', op, pl, true).catch(() => {});
    return true;
  }

  sendGmPvpToggle(enabled: boolean): boolean {
    if (!this.canSendGmPacket(enabled ? '/pvpon' : '/pvpoff')) return false;
    const op = enabled ? OP_CMD_PVPON : OP_CMD_PVPOFF;
    logNet('GM', `TX 0x${op.toString(16).toUpperCase()} ${enabled ? '/pvpon' : '/pvpoff'} priv=${this.getPrivilege()}`);
    void this.sendPacket('game', op, new Uint8Array(0), true).catch(() => {});
    return true;
  }

  sendGmNotice(text: string, global: boolean, durationCode = 0): boolean {
    if (!this.canSendGmPacket(global ? '/notice' : '/gmnotice')) return false;
    const clean = text.trim();
    if (!clean) return false;
    const encoded = this.encodeSingleByteText(clean, 120);
    const w = new PacketWriter();
    if (global) w.u16(Math.max(0, durationCode & 0xffff));
    w.u8(Math.min(255, encoded.length + 1)).bytes(encoded).u8(0);
    const op = global ? OP_CMD_NOTICE : OP_CMD_GMNOTICE;
    logNet('GM', `TX 0x${op.toString(16).toUpperCase()} len=${encoded.length} global=${global} priv=${this.getPrivilege()}`);
    void this.sendPacket('game', op, w.toUint8Array(), true).catch(() => {});
    return true;
  }

  private findRemoteByName(name: string): { charId: number; player: PlayerNetState } | null {
    const target = name.trim().toLowerCase();
    if (!target) return null;
    for (const [charId, player] of this.remotePlayers.entries()) {
      if (player.name.toLowerCase() === target) {
        return { charId, player };
      }
    }
    return null;
  }

  private encodeSingleByteText(text: string, maxLen: number): Uint8Array {
    const trimmed = text.slice(0, maxLen);
    const out = new Uint8Array(trimmed.length);
    for (let i = 0; i < trimmed.length; i++) {
      const code = trimmed.charCodeAt(i);
      out[i] = code <= 0xff ? code : 0x3f;
    }
    return out;
  }

  private decodeLatin1OrUtf8(bytes: Uint8Array): string {
    try {
      return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    } catch {
      return new TextDecoder('latin1').decode(bytes);
    }
  }

  sendWhisper(targetName: string, text: string): boolean {
    if (!this.isOnline || this.worldPhase !== 'in_world' || !this.zoneEntered || !this.zoneEnterConfirmed) return false;
    let cleanTarget = targetName.trim().slice(0, 20);
    if (cleanTarget.startsWith('#')) {
      const parsedId = Number(cleanTarget.slice(1));
      const resolvedName = Number.isFinite(parsedId) ? this.remotePlayers.get(parsedId)?.name : undefined;
      if (resolvedName && !resolvedName.startsWith('#')) {
        cleanTarget = resolvedName.trim().slice(0, 20);
      } else {
        logNet('CHAT', `TX 0x1102 skipped: unresolved name ${cleanTarget}`);
        return false;
      }
    }
    const cleanMsg = text.trim().slice(0, 127);
    if (!cleanTarget || !cleanMsg) return false;
    const msgBytes = this.encodeSingleByteText(cleanMsg, 127);
    const payload = new PacketWriter()
      .fixedString(cleanTarget, 21)
      .u8(Math.min(255, msgBytes.length + 1))
      .bytes(msgBytes)
      .u8(0)
      .toUint8Array();
    logNet('CHAT', `TX 0x1102 whisper to=${cleanTarget} len=${msgBytes.length}`);
    void this.sendPacket('game', OP_CHAT_WHISPER, payload, true).catch(() => {});
    return true;
  }

  sendPartyInvite(opts: { charId?: number; targetName?: string; isAlliance?: boolean }): boolean {
    if (!this.isOnline || this.worldPhase !== 'in_world' || !this.zoneEntered || !this.zoneEnterConfirmed) return false;
    const isAlliance = Boolean(opts.isAlliance);
    let charId = typeof opts.charId === 'number' && opts.charId > 0 ? opts.charId : 0;
    const rawName = (opts.targetName || '').trim().slice(0, 20);
    if (charId <= 0 && rawName.startsWith('#')) {
      const parsedId = Number(rawName.slice(1));
      if (Number.isFinite(parsedId) && parsedId > 0) charId = parsedId;
    }
    const cleanName = rawName.startsWith('#') ? '' : rawName;

    // In ps_game.exe (FUN_004752b0), 0x0B14/0x0B18 (Raid invite) is silently dropped unless
    // the sender is already in an active Raid. Send 0x0B02/0x0B09 first so the server delivers it.
    const useRaidOpcode = isAlliance && this.inServerRaid;
    if (isAlliance && !this.inServerRaid) {
      this.pendingAutoAlliance = true;
    }

    if (charId > 0 && charId !== this.activeCharIdNum) {
      this.lastOutgoingParty = {
        targetCharId: charId,
        targetName: cleanName || this.remotePlayers.get(charId)?.name || `#${charId}`,
        isAlliance,
        sentAt: Date.now(),
      };
      const op = useRaidOpcode ? OP_RAID_INVITE : OP_PARTY_INVITE;
      const payload = new PacketWriter().u32(charId).toUint8Array();
      logNet('PARTY', `TX 0x${op.toString(16).toUpperCase()} targetCharId=${charId} reqAlliance=${isAlliance}`);
      void this.sendPacket('game', op, payload, true).catch(() => {});
      return true;
    }
    if (cleanName) {
      this.lastOutgoingParty = {
        targetCharId: 0,
        targetName: cleanName,
        isAlliance,
        sentAt: Date.now(),
      };
      const op = useRaidOpcode ? OP_RAID_INVITE_NAME : OP_PARTY_INVITE_NAME;
      const payload = new PacketWriter().fixedString(cleanName, 21).toUint8Array();
      logNet('PARTY', `TX 0x${op.toString(16).toUpperCase()} targetName=${cleanName} reqAlliance=${isAlliance}`);
      void this.sendPacket('game', op, payload, true).catch(() => {});
      return true;
    }
    return false;
  }

  respondPartyInvite(isAlliance: boolean, accept: boolean): boolean {
    if (!this.isOnline || this.worldPhase !== 'in_world') return false;
    const op = isAlliance && this.inServerRaid ? OP_RAID_RESPONSE : OP_PARTY_RESPONSE;
    const payload = new Uint8Array([accept ? 0 : 1]);
    logNet('PARTY', `TX 0x${op.toString(16).toUpperCase()} accept=${accept}`);
    void this.sendPacket('game', op, payload, true).catch(() => {});
    return true;
  }

  sendPartyLeave(): boolean {
    this.inServerParty = false;
    this.inServerRaid = false;
    this.pendingAutoAlliance = false;
    if (!this.isOnline || this.worldPhase !== 'in_world') return false;
    logNet('PARTY', 'TX 0x0B05 leave party');
    void this.sendPacket('game', OP_PARTY_LEAVE, new Uint8Array(0), true).catch(() => {});
    return true;
  }

  sendDuelInvite(targetCharId: number, targetName?: string): boolean {
    if (
      !this.isOnline ||
      this.worldPhase !== 'in_world' ||
      !this.zoneEntered ||
      !this.zoneEnterConfirmed ||
      !targetCharId ||
      targetCharId <= 0 ||
      targetCharId === this.activeCharIdNum
    ) {
      return false;
    }
    const resolvedTargetName =
      targetName || this.remotePlayers.get(targetCharId)?.name || `#${targetCharId}`;
    this.duelOpponentCharId = targetCharId;
    this.duelOpponentName = resolvedTargetName;
    this.duelStartedAnnounced = false;
    this.lastOutgoingDuel = {
      targetCharId,
      targetName: resolvedTargetName,
      sentAt: Date.now(),
    };
    const payload = new PacketWriter().u32(targetCharId).toUint8Array();
    logNet('DUEL', `TX 0x2401 duel invite targetCharId=${targetCharId}`);
    void this.sendPacket('game', OP_DUEL_INVITE, payload, true).catch(() => {});
    return true;
  }

  respondDuelInvite(accept: boolean): boolean {
    if (!this.isOnline || this.worldPhase !== 'in_world') return false;
    if (!accept) {
      this.duelOpponentCharId = null;
      this.duelOpponentName = null;
      this.duelStartedAnnounced = false;
    }
    // Fix 2: El servidor entiende 1 = aceptar, 0 = rechazar
    const payload = new Uint8Array([accept ? 1 : 0]);
    logNet('DUEL', `TX 0x2402 duel response accept=${accept} (val=${accept ? 1 : 0})`);
    void this.sendPacket('game', OP_DUEL_RESPONSE, payload, true).catch(() => {});
    return true;
  }

  sendDuelReady(): boolean {
    if (!this.isOnline || this.worldPhase !== 'in_world') return false;
    logNet('DUEL', 'TX 0x2409 duel ready');
    void this.sendPacket('game', OP_DUEL_READY, new Uint8Array(0), true).catch(() => {});
    return true;
  }

  endDuel(): boolean {
    this.lastOutgoingDuel = null;
    this.duelOpponentCharId = null;
    this.duelOpponentName = null;
    this.duelStartedAnnounced = false;
    if (!this.isOnline || this.worldPhase !== 'in_world') return false;
    logNet('DUEL', 'TX 0x2406 duel end');
    void this.sendPacket('game', OP_DUEL_END, new Uint8Array(0), true).catch(() => {});
    return true;
  }

  sendChat(
    channel: 'normal' | 'zona' | 'intercambio' | 'grupo' | 'gremio' | 'sistema' | 'alianza',
    text: string
  ): void {
    if (!this.isOnline || !text.trim()) return;
    const op =
      channel === 'grupo'
        ? OP_CHAT_PARTY_ALT
        : channel === 'alianza'
          ? OP_CHAT_ALLIANCE
          : channel === 'gremio'
            ? OP_CHAT_GUILD
            : channel === 'zona'
              ? OP_CHAT_ZONE
              : channel === 'intercambio'
                ? OP_CHAT_TRADE
                : OP_CHAT_NORMAL;
    const encoded = this.encodeSingleByteText(text.trim(), 127);
    const payload = new PacketWriter()
      .u8(Math.min(255, encoded.length + 1))
      .bytes(encoded)
      .u8(0)
      .toUint8Array();
    void this.sendPacket('game', op, payload, true).catch(() => {});
  }

  async disconnect(): Promise<void> {
    this.suppressDisconnectNotice = true;
    if (this.charListSyncTimer !== null) {
      window.clearTimeout(this.charListSyncTimer);
      this.charListSyncTimer = null;
    }
    this.zoneEnterGen++;
    this.isOnline = false;
    this.worldPhase = 'disconnected';
    this.zoneEntered = false;
    this.zoneEnterConfirmed = false;
    this.moveSuppressedUntil = 0;
    this.inServerParty = false;
    this.inServerRaid = false;
    this.pendingAutoAlliance = false;
    this.lastOutgoingDuel = null;
    this.duelOpponentCharId = null;
    this.duelOpponentName = null;
    this.duelStartedAnnounced = false;
    this.learnedSkills = [];
    this.lastMovePayloadPos = null;
    this.returnSelectPromise = null;
    this.lastCredentials = null;
    this.nativeGameManaged = false;
    this.activeCharIdNum = 0;
    this.activeCharName = '';
    this.charListBuffer = [];
    this.occupiedCharSlots.clear();
    this.clearRemotePlayers();
    this.clearServerNpcs();
    this.stopHeartbeat();
    try {
      await this.transport.disconnect();
    } finally {
      this.suppressDisconnectNotice = false;
    }
  }
}

export const shaiyaClient = new ShaiyaNetworkClient();
