export interface ShaiyaEndpointConfig {
  host: string;
  loginPort: number;
  gamePort: number;
}

const ENDPOINT_STORAGE_KEY = 'shaiya_server_endpoint_v1';

export const DEFAULT_SHAIYA_ENDPOINT: ShaiyaEndpointConfig = {
  host: (import.meta.env.VITE_SHAIYA_HOST || '100.100.143.4').trim(),
  loginPort: Number(import.meta.env.VITE_SHAIYA_LOGIN_PORT || 30800),
  gamePort: Number(import.meta.env.VITE_SHAIYA_GAME_PORT || 30810),
};

export function loadShaiyaEndpoint(): ShaiyaEndpointConfig {
  if (typeof window === 'undefined') {
    return { ...DEFAULT_SHAIYA_ENDPOINT };
  }
  try {
    const raw = window.localStorage.getItem(ENDPOINT_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SHAIYA_ENDPOINT };
    const parsed = JSON.parse(raw) as Partial<ShaiyaEndpointConfig>;
    const host =
      typeof parsed.host === 'string' && parsed.host.trim().length > 0
        ? parsed.host.trim()
        : DEFAULT_SHAIYA_ENDPOINT.host;
    const loginPort =
      typeof parsed.loginPort === 'number' && parsed.loginPort >= 1 && parsed.loginPort <= 65535
        ? parsed.loginPort
        : DEFAULT_SHAIYA_ENDPOINT.loginPort;
    const gamePort =
      typeof parsed.gamePort === 'number' && parsed.gamePort >= 1 && parsed.gamePort <= 65535
        ? parsed.gamePort
        : DEFAULT_SHAIYA_ENDPOINT.gamePort;
    return { host, loginPort, gamePort };
  } catch {
    return { ...DEFAULT_SHAIYA_ENDPOINT };
  }
}

export function saveShaiyaEndpoint(cfg: ShaiyaEndpointConfig): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(ENDPOINT_STORAGE_KEY, JSON.stringify(cfg));
  } catch {
    // ignore storage errors
  }
}

export function resolvePvpWsUrl(): string {
  const envUrl = (import.meta.env.VITE_PVP_WS_URL || '').trim();
  if (envUrl) return envUrl;
  if (typeof window === 'undefined') return 'ws://127.0.0.1:3000/api/pvp-ws';

  try {
    const stored = window.localStorage.getItem('shaiya_pvp_ws_url_v1');
    if (stored && stored.trim()) return stored.trim();
  } catch {
    // ignore storage errors
  }

  const isNative =
    Boolean((window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor?.isNativePlatform?.()) ||
    window.location.hostname === 'localhost' && window.location.protocol === 'https:' && !window.location.port;

  if (isNative) {
    const ep = loadShaiyaEndpoint();
    return `ws://${ep.host}:3000/api/pvp-ws`;
  }

  const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  return `${proto}//${window.location.host}/api/pvp-ws`;
}

export function resolveRelayHttpBaseUrl(): string {
  const wsUrl = resolvePvpWsUrl();
  try {
    const parsed = new URL(wsUrl);
    const proto = parsed.protocol === 'wss:' ? 'https:' : 'http:';
    return `${proto}//${parsed.host}`;
  } catch {
    if (typeof window !== 'undefined' && window.location?.origin && /^https?:\/\//i.test(window.location.origin)) {
      return window.location.origin;
    }
    const ep = loadShaiyaEndpoint();
    return `http://${ep.host}:3000`;
  }
}
