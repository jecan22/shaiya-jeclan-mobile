import { Capacitor, registerPlugin, type PluginListenerHandle } from '@capacitor/core';

export type TcpChannelName = 'login' | 'game';

export interface ShaiyaTcpNativePlugin {
  connect(opts: {
    channel: TcpChannelName;
    host: string;
    port: number;
    timeoutMs?: number;
    queueFrames?: boolean;
  }): Promise<{ connected: boolean; channel: string; host: string; port: number }>;
  send(opts: { channel: TcpChannelName; dataBase64: string }): Promise<void>;
  disconnect(opts: { channel?: TcpChannelName }): Promise<void>;
  doHandshake(opts: { channel: TcpChannelName }): Promise<{ key: string; iv: string }>;
  doLogin(opts: {
    channel: TcpChannelName;
    username: string;
    password: string;
  }): Promise<{ status: number; billingId: number; privilege: number; sessionKey: string }>;
  doServerSelect(opts: {
    channel: TcpChannelName;
    serverId: number;
    clientVersion?: number;
  }): Promise<{ status: number; gameIp: string; gamePort?: number }>;
  doGameHandshake(opts: {
    channel: TcpChannelName;
    billingId: number;
    sessionKey: string;
    host: string;
    port: number;
    key?: string;
    iv?: string;
  }): Promise<{ status: number; encMode?: number; seed?: string; usedAes?: boolean }>;
  setGameCrypto(opts: {
    channel: TcpChannelName;
    key?: string;
    iv?: string;
    cryptoMode?: 'aes' | 'xor';
    seed?: string;
  }): Promise<void>;
  sendGamePacket(opts: {
    channel: TcpChannelName;
    opcode: number;
    payload?: string;
  }): Promise<void>;
  appendLog(opts: { source: string; message: string }): Promise<void>;
  getLogs(): Promise<{ text: string; filePath: string }>;
  clearLogs(): Promise<void>;
  saveLogToDownloads(opts: {
    filename: string;
    content: string;
  }): Promise<{ saved: boolean; path: string }>;
  shareLogFile(opts: {
    filename: string;
    content: string;
  }): Promise<{ shared: boolean; path: string }>;
  setScreenOrientation(opts: {
    orientation: 'landscape' | 'portrait';
  }): Promise<void>;
  addListener(
    eventName: 'tcpData' | 'tcpClose' | 'tcpError',
    listenerFunc: (data: {
      channel: string;
      dataBase64?: string;
      message?: string;
      reason?: string;
    }) => void
  ): Promise<PluginListenerHandle>;
}

const ShaiyaTcp = registerPlugin<ShaiyaTcpNativePlugin>('ShaiyaTcp');

export function getShaiyaTcpPlugin(): ShaiyaTcpNativePlugin | null {
  if (!Capacitor.isNativePlatform()) return null;
  return ShaiyaTcp;
}

export function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export function base64ToBytes(b64: string): Uint8Array {
  if (!b64) return new Uint8Array(0);
  const binary = atob(b64);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

export interface FramedPacket {
  opcode: number;
  payload: Uint8Array;
  rawBody: Uint8Array;
}

export interface TransportCallbacks {
  onPacket: (channel: TcpChannelName, rawBody: Uint8Array) => void;
  onClose: (channel: TcpChannelName, reason?: string) => void;
  onError: (channel: TcpChannelName, message: string) => void;
}

export class ShaiyaTransport {
  private callbacks: TransportCallbacks;
  private buffers: Record<TcpChannelName, Uint8Array> = {
    login: new Uint8Array(0),
    game: new Uint8Array(0),
  };
  private websockets: Partial<Record<TcpChannelName, WebSocket>> = {};
  private nativeListeners: PluginListenerHandle[] = [];
  private nativeListenerInitPromise: Promise<void> | null = null;

  constructor(callbacks: TransportCallbacks) {
    this.callbacks = callbacks;
  }

  getNativePlugin(): ShaiyaTcpNativePlugin | null {
    return getShaiyaTcpPlugin();
  }

  async ensureNativeListeners(): Promise<void> {
    const plugin = this.getNativePlugin();
    if (!plugin) return;
    if (this.nativeListenerInitPromise) {
      await this.nativeListenerInitPromise;
      return;
    }

    this.nativeListenerInitPromise = (async () => {
      const l1 = await plugin.addListener('tcpData', (ev) => {
        const ch = (ev.channel === 'game' ? 'game' : 'login') as TcpChannelName;
        if (ev.dataBase64) {
          this.feedBytes(ch, base64ToBytes(ev.dataBase64));
        }
      });
      const l2 = await plugin.addListener('tcpClose', (ev) => {
        const ch = (ev.channel === 'game' ? 'game' : 'login') as TcpChannelName;
        this.buffers[ch] = new Uint8Array(0);
        this.callbacks.onClose(ch, ev.reason || 'Conexión TCP cerrada');
      });
      const l3 = await plugin.addListener('tcpError', (ev) => {
        const ch = (ev.channel === 'game' ? 'game' : 'login') as TcpChannelName;
        this.callbacks.onError(ch, ev.message || 'Error de socket TCP');
      });
      this.nativeListeners.push(l1, l2, l3);
    })().catch((err) => {
      this.nativeListenerInitPromise = null;
      throw err;
    });

    await this.nativeListenerInitPromise;
  }

  private feedBytes(channel: TcpChannelName, incoming: Uint8Array): void {
    const prev = this.buffers[channel];
    const combined = new Uint8Array(prev.length + incoming.length);
    combined.set(prev, 0);
    combined.set(incoming, prev.length);

    let offset = 0;
    while (offset + 2 <= combined.length) {
      const totalLen = combined[offset] | (combined[offset + 1] << 8);
      if (totalLen < 4 || totalLen > 32768) {
        offset = combined.length;
        break;
      }
      if (offset + totalLen > combined.length) {
        break;
      }
      const rawBody = combined.slice(offset + 2, offset + totalLen);
      offset += totalLen;
      this.callbacks.onPacket(channel, rawBody);
    }

    this.buffers[channel] = combined.slice(offset);
  }

  async connect(
    channel: TcpChannelName,
    host: string,
    port: number,
    timeoutMs = 5500,
    queueFrames = false
  ): Promise<void> {
    this.buffers[channel] = new Uint8Array(0);
    const native = this.getNativePlugin();

    if (native) {
      await this.ensureNativeListeners();
      await native.connect({ channel, host, port, timeoutMs, queueFrames });
      return;
    }

    // Browser / PWA mode: connect through local Express /api/shaiya-ws TCP bridge
    this.closeWebSocket(channel);

    const wsProto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${wsProto}//${window.location.host}/api/shaiya-ws?host=${encodeURIComponent(
      host
    )}&port=${encodeURIComponent(String(port))}`;

    await new Promise<void>((resolve, reject) => {
      let settled = false;
      const ws = new WebSocket(wsUrl);
      ws.binaryType = 'arraybuffer';
      this.websockets[channel] = ws;

      const timer = window.setTimeout(() => {
        if (settled) return;
        settled = true;
        try {
          ws.close();
        } catch {
          // ignore
        }
        reject(new Error(`Tiempo agotado conectando a ${host}:${port}`));
      }, timeoutMs);

      let firstDataOrReady = false;
      const markReady = () => {
        if (settled) return;
        settled = true;
        firstDataOrReady = true;
        window.clearTimeout(timer);
        resolve();
      };

      ws.onopen = () => {
        window.setTimeout(() => {
          if (!settled && ws.readyState === WebSocket.OPEN) {
            markReady();
          }
        }, 120);
      };

      ws.onmessage = (ev) => {
        if (!firstDataOrReady) markReady();
        const bytes =
          ev.data instanceof ArrayBuffer
            ? new Uint8Array(ev.data)
            : new Uint8Array(0);
        if (bytes.length > 0) {
          this.feedBytes(channel, bytes);
        }
      };

      ws.onerror = () => {
        window.clearTimeout(timer);
        if (!settled) {
          settled = true;
          reject(new Error(`No se pudo abrir puente TCP hacia ${host}:${port}`));
        } else if (this.websockets[channel] === ws) {
          this.callbacks.onError(channel, `Error de conexión con ${host}:${port}`);
        }
      };

      ws.onclose = (ev) => {
        window.clearTimeout(timer);
        const isCurrent = this.websockets[channel] === ws;
        if (isCurrent) {
          delete this.websockets[channel];
        }
        if (!settled) {
          settled = true;
          const rawReason = ev.reason || `Sin respuesta de ${host}:${port}`;
          const isPrivateCgnat = /^100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\./.test(host);
          const isRemoteCloud =
            typeof window !== 'undefined' &&
            !['localhost', '127.0.0.1'].includes(window.location.hostname);
          if (isPrivateCgnat && isRemoteCloud && rawReason.includes('ETIMEDOUT')) {
            reject(
              new Error(
                `No hay conexión desde este navegador en la nube hacia la IP privada de Tailscale ${host}:${port}. Para conectarte al servidor real, abre el juego desde la APK en tu móvil conectado a Tailscale o ejecuta el puente local en tu PC.`
              )
            );
            return;
          }
          reject(new Error(rawReason));
        } else if (isCurrent) {
          this.callbacks.onClose(channel, ev.reason || 'Conexión cerrada');
        }
      };
    });
  }

  async sendFrame(channel: TcpChannelName, rawBody: Uint8Array): Promise<void> {
    const totalLen = rawBody.length + 2;
    const framed = new Uint8Array(totalLen);
    framed[0] = totalLen & 0xff;
    framed[1] = (totalLen >>> 8) & 0xff;
    framed.set(rawBody, 2);

    const native = this.getNativePlugin();
    if (native) {
      await native.send({ channel, dataBase64: bytesToBase64(framed) });
      return;
    }

    const ws = this.websockets[channel];
    if (!ws || ws.readyState !== WebSocket.OPEN) {
      throw new Error(`Canal ${channel} no está conectado.`);
    }
    ws.send(framed);
  }

  private closeWebSocket(channel: TcpChannelName): void {
    const ws = this.websockets[channel];
    if (ws) {
      delete this.websockets[channel];
      ws.onopen = null;
      ws.onmessage = null;
      ws.onerror = null;
      ws.onclose = null;
      try {
        ws.close();
      } catch {
        // ignore
      }
    }
  }

  async disconnect(channel?: TcpChannelName): Promise<void> {
    const targets: TcpChannelName[] = channel ? [channel] : ['login', 'game'];
    const native = this.getNativePlugin();
    for (const ch of targets) {
      this.buffers[ch] = new Uint8Array(0);
      if (native) {
        try {
          await native.disconnect({ channel: ch });
        } catch {
          // ignore
        }
      } else {
        this.closeWebSocket(ch);
      }
    }
  }

  dispose(): void {
    void this.disconnect();
    for (const l of this.nativeListeners) {
      void l.remove();
    }
    this.nativeListeners = [];
    this.nativeListenerInitPromise = null;
  }
}
