import {
  ArmorTier,
  CharacterPrefix,
  CostumeId,
  CustomGlbCostumeMeta,
  MountId,
  WingsId,
} from '../types/shaiya';
import { PlayerNetState, PvpServerMessage } from '../types/pvp';
import { resolvePvpWsUrl } from './shaiyaConfig';

type MessageListener = (msg: PvpServerMessage) => void;
type StatusListener = (connected: boolean) => void;

class PvpMultiplayerClient {
  private ws: WebSocket | null = null;
  private shouldStayConnected = false;
  private reconnectTimer: number | null = null;
  private reconnectDelayMs = 1200;
  private lastJoinPayload: PlayerNetState | null = null;
  private lastMoveSentAt = 0;
  private listeners = new Set<MessageListener>();
  private statusListeners = new Set<StatusListener>();

  public isConnected(): boolean {
    return this.ws !== null && this.ws.readyState === WebSocket.OPEN;
  }

  public onMessage(fn: MessageListener): () => void {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  public onStatus(fn: StatusListener): () => void {
    this.statusListeners.add(fn);
    return () => {
      this.statusListeners.delete(fn);
    };
  }

  private emitStatus(connected: boolean): void {
    for (const fn of this.statusListeners) {
      fn(connected);
    }
  }

  private emitMsg(msg: PvpServerMessage): void {
    for (const fn of this.listeners) {
      fn(msg);
    }
  }

  public connect(initialPlayer: PlayerNetState): void {
    this.lastJoinPayload = initialPlayer;
    this.shouldStayConnected = true;

    if (this.ws && (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING)) {
      if (this.ws.readyState === WebSocket.OPEN) {
        this.sendRaw({ type: 'join', player: initialPlayer });
      }
      return;
    }

    this.openSocket();
  }

  private openSocket(): void {
    if (!this.shouldStayConnected || typeof window === 'undefined') return;
    if (this.reconnectTimer !== null) {
      window.clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }

    const url = resolvePvpWsUrl();

    let sock: WebSocket;
    try {
      sock = new WebSocket(url);
    } catch {
      this.scheduleReconnect();
      return;
    }

    this.ws = sock;

    sock.onopen = () => {
      if (this.ws !== sock) return;
      this.reconnectDelayMs = 1200;
      this.emitStatus(true);
      if (this.lastJoinPayload) {
        this.sendRaw({ type: 'join', player: this.lastJoinPayload });
      }
    };

    sock.onmessage = (ev) => {
      if (this.ws !== sock || typeof ev.data !== 'string') return;
      try {
        const msg = JSON.parse(ev.data) as PvpServerMessage;
        this.emitMsg(msg);
      } catch {
        // ignore malformed frames
      }
    };

    sock.onclose = () => {
      if (this.ws !== sock) return;
      this.ws = null;
      this.emitStatus(false);
      this.scheduleReconnect();
    };

    sock.onerror = () => {
      if (this.ws !== sock) return;
      sock.close();
    };
  }

  private scheduleReconnect(): void {
    if (!this.shouldStayConnected || typeof window === 'undefined') return;
    if (this.reconnectTimer !== null) return;
    const delay = this.reconnectDelayMs;
    this.reconnectDelayMs = Math.min(8000, Math.round(this.reconnectDelayMs * 1.5));
    this.reconnectTimer = window.setTimeout(() => {
      this.reconnectTimer = null;
      this.openSocket();
    }, delay);
  }

  public disconnect(): void {
    this.shouldStayConnected = false;
    if (this.reconnectTimer !== null && typeof window !== 'undefined') {
      window.clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    if (this.ws) {
      const sock = this.ws;
      this.ws = null;
      sock.close();
    }
    this.emitStatus(false);
  }

  private sendRaw(payload: unknown): void {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
    this.ws.send(JSON.stringify(payload));
  }

  public syncJoin(player: PlayerNetState): void {
    this.lastJoinPayload = player;
    this.sendRaw({ type: 'join', player });
  }

  public sendMove(
    mapId: number,
    x: number,
    y: number,
    z: number,
    yaw: number,
    anim: PlayerNetState['anim'],
    mounted?: boolean,
    force = false
  ): void {
    if (this.lastJoinPayload) {
      this.lastJoinPayload = {
        ...this.lastJoinPayload,
        mapId,
        x,
        y,
        z,
        yaw,
        anim,
        mounted,
      };
    }
    const now = performance.now();
    if (!force && now - this.lastMoveSentAt < 75 && anim !== 'ATK1' && anim !== 'DIE_') {
      return;
    }
    this.lastMoveSentAt = now;
    this.sendRaw({ type: 'move', mapId, x, y, z, yaw, anim, mounted });
  }

  public sendDuelInvite(targetId: string): void {
    this.sendRaw({ type: 'duel_invite', targetId });
  }

  public sendDuelResponse(duelId: string, accept: boolean): void {
    this.sendRaw({ type: 'duel_response', duelId, accept });
  }

  public sendDuelCancel(targetId?: string): void {
    this.sendRaw({ type: 'duel_cancel', targetId });
  }

  public sendDuelForfeit(): void {
    this.sendRaw({ type: 'duel_forfeit' });
  }

  public sendPvpAttack(params: {
    targetId: string;
    skillId: string;
    skillName: string;
    style: 'melee' | 'arrow' | 'magic';
    rawDamage: number;
  }): void {
    this.sendRaw({ type: 'pvp_attack', ...params });
  }

  public sendHeal(hp: number): void {
    this.sendRaw({ type: 'pvp_heal', hp });
  }

  public sendAllyHeal(targetId: string, amount: number): void {
    this.sendRaw({ type: 'ally_heal', targetId, amount });
  }

  public sendRespawn(): void {
    this.sendRaw({ type: 'pvp_respawn' });
  }

  public sendPartyInvite(targetId: string, asAlliance = false): void {
    this.sendRaw({ type: 'party_invite', targetId, asAlliance });
  }

  public sendPartyResponse(inviteId: string, accept: boolean): void {
    this.sendRaw({ type: 'party_response', inviteId, accept });
  }

  public sendPartyInviteCancel(targetId?: string): void {
    this.sendRaw({ type: 'party_invite_cancel', targetId });
  }

  public sendPartyPromoteAlliance(isAlliance?: boolean): void {
    this.sendRaw({ type: 'party_promote_alliance', isAlliance });
  }

  public sendPartyLeave(): void {
    this.sendRaw({ type: 'party_leave' });
  }

  public sendPartyKick(targetId: string): void {
    this.sendRaw({ type: 'party_kick', targetId });
  }

  public sendPartyChat(text: string): void {
    this.sendRaw({ type: 'party_chat', text });
  }

  public sendPartyKillShare(mobName: string, expAmount: number): void {
    this.sendRaw({ type: 'party_kill_share', mobName, expAmount });
  }

  public sendWorldChat(
    channel: 'normal' | 'zona' | 'intercambio' | 'whisper',
    text: string,
    targetId?: string
  ): void {
    this.sendRaw({ type: 'world_chat', channel, text, targetId });
  }

  public sendEmote(emote: string): void {
    this.sendRaw({ type: 'player_emote', emote });
  }

  public sendGmNotice(text: string, global = true): void {
    this.sendRaw({ type: 'gm_notice', text, global });
  }

  public sendGmSummon(targetName: string, mapId: number, x: number, z: number): void {
    this.sendRaw({ type: 'gm_summon', targetName, mapId, x, z });
  }

  public sendGmFactionCall(faction: 'luz' | 'furia', mapId: number, x: number, z: number): void {
    this.sendRaw({ type: 'gm_xcall', faction, mapId, x, z });
  }

  public sendGmKick(targetName: string): void {
    this.sendRaw({ type: 'gm_kick', targetName });
  }

  public sendAppearanceUpdate(appearance: {
    prefix?: CharacterPrefix;
    armorTier?: ArmorTier;
    helmetEnabled?: boolean;
    costumeId?: CostumeId | null;
    wingsId?: WingsId | null;
    mountId?: MountId | null;
    weaponUrl?: string;
    weaponClass?: string;
    shieldUrl?: string | null;
    costumeGlbMeta?: CustomGlbCostumeMeta | null;
    weaponEnchantLevel?: number;
  }): void {
    if (this.lastJoinPayload) {
      this.lastJoinPayload = {
        ...this.lastJoinPayload,
        ...appearance,
        shieldUrl: appearance.shieldUrl === null ? undefined : (appearance.shieldUrl ?? this.lastJoinPayload.shieldUrl),
      };
    }
    this.sendRaw({ type: 'appearance_update', ...appearance });
  }
}

export const pvpClient = new PvpMultiplayerClient();
