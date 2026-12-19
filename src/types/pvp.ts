import { ArmorTier, CharacterPrefix, CostumeId, CustomGlbCostumeMeta, FactionId, MountId, WingsId } from './shaiya';

export interface PlayerNetState {
  id: string;
  name: string;
  faction: FactionId;
  className: string;
  level: number;
  prefix: CharacterPrefix;
  mapId: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  anim: 'IDLE' | 'RUN_' | 'ATK1' | 'DIE_';
  hp: number;
  maxHp: number;
  atkPower: number;
  defPower: number;
  weaponUrl: string;
  weaponClass: string;
  shieldUrl?: string;
  armorTier: ArmorTier;
  helmetEnabled: boolean;
  costumeId?: CostumeId | null;
  wingsId?: WingsId | null;
  mountId?: MountId | null;
  costumeGlbMeta?: CustomGlbCostumeMeta | null;
  mounted?: boolean;
  weaponEnchantLevel?: number;
  kill?: number;
  death?: number;
  dead: boolean;
}

export interface IncomingDuelInvite {
  duelId: string;
  fromId: string;
  fromName: string;
  fromFaction: FactionId;
  fromLevel: number;
  fromClass: string;
  expiresAt: number;
}

export interface ActiveDuelHudState {
  duelId: string;
  p1Id: string;
  p1Name: string;
  p1Faction: FactionId;
  p2Id: string;
  p2Name: string;
  p2Faction: FactionId;
  mapId: number;
  status: 'countdown' | 'active';
  secondsLeft: number;
}

export interface DuelEndSummary {
  duelId: string;
  winnerId: string;
  winnerName: string;
  loserId: string;
  loserName: string;
  reason: 'ko' | 'forfeit' | 'disconnect' | 'map_change';
}

export interface WorldRosterPlayer {
  id: string;
  name: string;
  faction: FactionId;
  className: string;
  level: number;
  mapId: number;
  x: number;
  y: number;
  z: number;
  hp: number;
  maxHp: number;
  dead: boolean;
  partyId?: string | null;
  isAlliance?: boolean;
}

export interface PartyMemberInfo {
  id: string;
  name: string;
  faction: FactionId;
  className: string;
  level: number;
  mapId: number;
  hp: number;
  maxHp: number;
  dead: boolean;
}

export interface PartyState {
  partyId: string;
  leaderId: string;
  isAlliance: boolean;
  maxMembers: number;
  members: PartyMemberInfo[];
}

export interface IncomingPartyInvite {
  inviteId: string;
  fromId: string;
  fromName: string;
  fromFaction: FactionId;
  fromLevel: number;
  fromClass: string;
  isAlliance?: boolean;
  expiresAt: number;
}

export interface ProjectedRemotePlayerTag {
  id: string;
  name: string;
  faction: FactionId;
  className: string;
  level: number;
  hp: number;
  maxHp: number;
  screenX: number;
  screenY: number;
  dist: number;
  visible: boolean;
  selected: boolean;
  inDuelWithMe: boolean;
  inMyParty: boolean;
  isEnemyFaction: boolean;
  dead: boolean;
  isMe?: boolean;
  kill?: number;
  death?: number;
}

export type PvpServerMessage =
  | {
      type: 'room_snapshot';
      players: PlayerNetState[];
      allPlayers?: WorldRosterPlayer[];
      activeDuels: ActiveDuelHudState[];
      myParty?: PartyState | null;
    }
  | { type: 'world_roster'; players: WorldRosterPlayer[] }
  | { type: 'player_joined'; player: PlayerNetState }
  | { type: 'player_updated'; player: PlayerNetState }
  | {
      type: 'player_moved';
      id: string;
      mapId: number;
      x: number;
      y: number;
      z: number;
      yaw: number;
      anim: PlayerNetState['anim'];
      mounted?: boolean;
    }
  | { type: 'player_left'; id: string }
  | { type: 'player_hp'; id: string; hp: number; maxHp: number; dead: boolean }
  | {
      type: 'pvp_hit';
      attackerId: string;
      attackerName: string;
      targetId: string;
      targetName: string;
      skillId: string;
      skillName: string;
      style: 'melee' | 'arrow' | 'magic';
      damage: number;
      targetHp: number;
      targetMaxHp: number;
      killed: boolean;
      isDuel: boolean;
    }
  | {
      type: 'ally_healed';
      healerId: string;
      healerName: string;
      targetId: string;
      targetName: string;
      amount: number;
      targetHp: number;
      targetMaxHp: number;
    }
  | {
      type: 'duel_invited';
      duelId: string;
      fromId: string;
      fromName: string;
      fromFaction: FactionId;
      fromLevel: number;
      fromClass: string;
      expiresAt: number;
    }
  | { type: 'duel_invite_sent'; duelId: string; targetId: string; targetName: string }
  | { type: 'duel_declined'; duelId: string; byId: string; byName: string }
  | { type: 'duel_expired'; duelId: string; fromId: string; toId: string }
  | { type: 'duel_cancelled'; duelId: string; fromId: string; toId: string }
  | {
      type: 'duel_countdown';
      duelId: string;
      p1Id: string;
      p1Name: string;
      p1Faction: FactionId;
      p2Id: string;
      p2Name: string;
      p2Faction: FactionId;
      mapId: number;
      secondsLeft: number;
    }
  | {
      type: 'duel_start';
      duelId: string;
      p1Id: string;
      p1Name: string;
      p1Faction: FactionId;
      p2Id: string;
      p2Name: string;
      p2Faction: FactionId;
      mapId: number;
    }
  | {
      type: 'duel_end';
      duelId: string;
      winnerId: string;
      winnerName: string;
      loserId: string;
      loserName: string;
      reason: 'ko' | 'forfeit' | 'disconnect' | 'map_change';
    }
  | {
      type: 'party_invited';
      inviteId: string;
      fromId: string;
      fromName: string;
      fromFaction: FactionId;
      fromLevel: number;
      fromClass: string;
      isAlliance?: boolean;
      expiresAt: number;
    }
  | { type: 'party_invite_sent'; inviteId: string; targetId: string; targetName: string }
  | { type: 'party_declined'; inviteId: string; byId: string; byName: string }
  | { type: 'party_invite_expired'; inviteId: string; fromId: string; toId: string }
  | { type: 'party_invite_cancelled'; inviteId: string; fromId: string; toId: string }
  | { type: 'party_state'; party: PartyState | null }
  | { type: 'party_chat_msg'; fromId: string; fromName: string; text: string }
  | {
      type: 'party_kill_xp';
      killerId: string;
      killerName: string;
      mobName: string;
      expShare: number;
    }
  | {
      type: 'world_chat_msg';
      fromId: string;
      fromName: string;
      faction: FactionId;
      channel: 'normal' | 'zona' | 'intercambio' | 'whisper';
      targetId?: string;
      targetName?: string;
      text: string;
    }
  | { type: 'player_emote'; id: string; name: string; emote: string }
  | { type: 'gm_notice'; fromName: string; text: string; global: boolean }
  | {
      type: 'gm_summon';
      fromName: string;
      mapId: number;
      x: number;
      z: number;
    }
  | { type: 'pvp_error'; message: string };
