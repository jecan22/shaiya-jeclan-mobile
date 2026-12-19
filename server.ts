import 'dotenv/config';
import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import http from 'node:http';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { WebSocketServer, type RawData, type WebSocket } from 'ws';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const DEFAULT_SHAIYA_HOST = (process.env.VITE_SHAIYA_HOST || '100.100.143.4').trim();
const DEFAULT_LOGIN_PORT = Number(process.env.VITE_SHAIYA_LOGIN_PORT || 30800);
const DEFAULT_GAME_PORT = Number(process.env.VITE_SHAIYA_GAME_PORT || 30810);

function sanitizeHost(raw: unknown): string {
  const s = typeof raw === 'string' ? raw.trim() : '';
  if (!s || s.length > 255) return DEFAULT_SHAIYA_HOST;
  // Allow IPv4, IPv6, or valid hostnames only
  if (!/^[a-zA-Z0-9.:-]+$/.test(s)) return DEFAULT_SHAIYA_HOST;
  return s;
}

function sanitizePort(raw: unknown, fallback = DEFAULT_LOGIN_PORT): number {
  const n = Number(raw);
  if (!Number.isInteger(n) || n < 1 || n > 65535) return fallback;
  return n;
}

function probeTcpEndpoint(
  host: string,
  port: number,
  timeoutMs = 2800
): Promise<{ reachable: boolean; latencyMs: number; error?: string; code?: string }> {
  return new Promise((resolve) => {
    const start = Date.now();
    let settled = false;
    const sock = net.createConnection({ host, port });

    const done = (result: { reachable: boolean; latencyMs: number; error?: string; code?: string }) => {
      if (settled) return;
      settled = true;
      sock.destroy();
      resolve(result);
    };

    sock.setTimeout(timeoutMs);
    sock.on('connect', () => {
      done({ reachable: true, latencyMs: Date.now() - start });
    });
    sock.on('timeout', () => {
      done({
        reachable: false,
        latencyMs: Date.now() - start,
        error: `Tiempo agotado conectando a ${host}:${port}`,
        code: 'ETIMEDOUT',
      });
    });
    sock.on('error', (err: NodeJS.ErrnoException) => {
      done({
        reachable: false,
        latencyMs: Date.now() - start,
        error: err.message || `Error conectando a ${host}:${port}`,
        code: err.code || 'ECONNERR',
      });
    });
  });
}

async function startServer() {
  const app = express();
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      defaultHost: DEFAULT_SHAIYA_HOST,
      loginPort: DEFAULT_LOGIN_PORT,
      gamePort: DEFAULT_GAME_PORT,
    });
  });

  app.get('/api/shaiya-probe', async (req, res) => {
    const host = sanitizeHost(req.query.host);
    const loginPort = sanitizePort(req.query.loginPort ?? req.query.port, DEFAULT_LOGIN_PORT);
    const gamePort = sanitizePort(req.query.gamePort, DEFAULT_GAME_PORT);

    const [loginResult, gameResult] = await Promise.all([
      probeTcpEndpoint(host, loginPort, 2600),
      probeTcpEndpoint(host, gamePort, 2600),
    ]);

    res.json({
      host,
      loginPort,
      gamePort,
      login: loginResult,
      game: gameResult,
      reachable: loginResult.reachable || gameResult.reachable,
    });
  });

  // ---- Mobile Patch Updater (XAMPP /shaiya/patch_mobile + local fallback) ----
  const DEFAULT_PATCH_BASE_URL = (
    process.env.VITE_SHAIYA_PATCH_URL || `http://${DEFAULT_SHAIYA_HOST}/shaiya/patch_mobile`
  )
    .trim()
    .replace(/\/+$/, '');

  function sanitizePatchBaseUrl(raw: unknown): string {
    const s = typeof raw === 'string' ? raw.trim() : '';
    if (!s) return DEFAULT_PATCH_BASE_URL;
    try {
      const parsed = new URL(s);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        return DEFAULT_PATCH_BASE_URL;
      }
      return parsed.toString().replace(/\/+$/, '');
    } catch {
      return DEFAULT_PATCH_BASE_URL;
    }
  }

  function classifyPatchFile(filePath: string): 'glb' | 'map' | 'audio' | 'asset' {
    const lower = filePath.toLowerCase();
    if (lower.endsWith('.glb') || lower.endsWith('.gltf')) return 'glb';
    if (lower.endsWith('.mp3') || lower.endsWith('.ogg') || lower.endsWith('.wav') || lower.endsWith('.m4a')) {
      return 'audio';
    }
    if (
      lower.endsWith('.svmap') ||
      lower.endsWith('.wld') ||
      lower.endsWith('.obj') ||
      lower.endsWith('.mtl') ||
      lower.includes('maps/') ||
      lower.includes('world/')
    ) {
      return 'map';
    }
    return 'asset';
  }

  function encodePatchPathSegments(relPath: string): string {
    return relPath
      .replace(/\\/g, '/')
      .replace(/^\/+/, '')
      .split('/')
      .filter((seg) => seg.length > 0 && seg !== '.' && seg !== '..')
      .map((seg) => encodeURIComponent(seg))
      .join('/');
  }

  function parseHttpDirectoryLinks(html: string, baseUrl: string, currentSubDir = ''): string[] {
    const links: string[] = [];
    const seen = new Set<string>();
    let basePathname = '';
    try {
      basePathname = new URL(baseUrl).pathname.replace(/\/+$/, '');
    } catch {
      basePathname = '';
    }
    const cleanSub = currentSubDir.replace(/^\/+|\/+$/g, '');
    const currentDirPathname = cleanSub ? `${basePathname}/${cleanSub}/` : `${basePathname}/`;

    const regex = /href\s*=\s*["']([^"']+)["']/gi;
    let m: RegExpExecArray | null;
    while ((m = regex.exec(html)) !== null) {
      const rawHref = m[1].replace(/[\r\n]/g, '');
      if (
        !rawHref ||
        rawHref.startsWith('?') ||
        rawHref.startsWith('#') ||
        rawHref === './' ||
        rawHref === '../' ||
        rawHref === '/' ||
        /^(https?:|mailto:|javascript:|data:)/i.test(rawHref)
      ) {
        continue;
      }

      const noQuery = rawHref.split('?')[0].split('#')[0];
      if (!noQuery || noQuery === '../' || noQuery === './' || noQuery === '/') continue;

      let decoded = noQuery;
      try {
        decoded = decodeURIComponent(noQuery);
      } catch {
        decoded = noQuery;
      }

      let relative = decoded;
      if (decoded.startsWith('/')) {
        if (basePathname && decoded.startsWith(currentDirPathname)) {
          relative = decoded.slice(currentDirPathname.length);
        } else if (basePathname && decoded.startsWith(`${basePathname}/`)) {
          relative = decoded.slice(basePathname.length + 1);
        } else {
          continue;
        }
      }

      relative = relative.replace(/^\/+/, '');
      if (!relative || relative === '.' || relative === '..' || relative.includes('../')) {
        continue;
      }
      if (!seen.has(relative)) {
        seen.add(relative);
        links.push(relative);
      }
    }
    return links;
  }

  async function scanLocalPatchDir(): Promise<Array<{ path: string; fileName: string; kind: 'glb' | 'map' | 'audio' | 'asset'; sizeBytes: number; version: string }>> {
    const localRoot = path.resolve(__dirname, 'public', 'shaiya', 'patch_mobile');
    const out: Array<{ path: string; fileName: string; kind: 'glb' | 'map' | 'audio' | 'asset'; sizeBytes: number; version: string }> = [];
    async function walk(dir: string, prefix = '') {
      let entries;
      try {
        entries = await fs.readdir(dir, { withFileTypes: true });
      } catch {
        return;
      }
      for (const ent of entries) {
        if (ent.name.startsWith('.')) continue;
        const full = path.join(dir, ent.name);
        const rel = prefix ? `${prefix}/${ent.name}` : ent.name;
        if (ent.isDirectory()) {
          await walk(full, rel);
        } else if (ent.isFile()) {
          try {
            const st = await fs.stat(full);
            out.push({
              path: rel,
              fileName: ent.name,
              kind: classifyPatchFile(rel),
              sizeBytes: st.size,
              version: `local_${st.size}_${Math.round(st.mtimeMs)}`,
            });
          } catch {
            // ignore
          }
        }
      }
    }
    await walk(localRoot);
    return out;
  }

  async function fetchWithTimeout(url: string, timeoutMs = 4500): Promise<Response> {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      return await fetch(url, { signal: ctrl.signal, redirect: 'follow' });
    } finally {
      clearTimeout(timer);
    }
  }

  const handlePatchManifest = async (req: express.Request, res: express.Response) => {
    const baseUrl = sanitizePatchBaseUrl(req.query.baseUrl);
    const localFiles = await scanLocalPatchDir();
    const mergedMap = new Map<string, { path: string; fileName: string; kind: 'glb' | 'map' | 'audio' | 'asset'; sizeBytes?: number; version?: string }>();
    for (const lf of localFiles) {
      mergedMap.set(lf.path, lf);
    }

    let remoteSource = '';
    let remoteError = '';

    // 1. Try patch_manifest.json on XAMPP server
    try {
      const mRes = await fetchWithTimeout(`${baseUrl}/patch_manifest.json`, 3500);
      if (mRes.ok) {
        const json = (await mRes.json()) as { version?: string; files?: Array<Record<string, unknown> | string> };
        const rawList = Array.isArray(json.files) ? json.files : Array.isArray(json) ? (json as Array<Record<string, unknown> | string>) : [];
        for (const item of rawList) {
          const p = typeof item === 'string' ? item : String(item?.path || item?.fileName || '');
          const clean = p.replace(/\\/g, '/').replace(/^\/+/, '');
          if (!clean || clean.includes('..')) continue;
          const fileName = clean.split('/').pop() || clean;
          const rawKind = typeof item === 'object' ? item?.kind : undefined;
          const kind =
            rawKind === 'glb' || rawKind === 'map' || rawKind === 'audio' || rawKind === 'asset'
              ? rawKind
              : classifyPatchFile(clean);
          mergedMap.set(clean, {
            path: clean,
            fileName,
            kind,
            sizeBytes: typeof item === 'object' && typeof item?.sizeBytes === 'number' ? item.sizeBytes : undefined,
            version:
              typeof item === 'object' && typeof item?.version === 'string'
                ? item.version
                : typeof json.version === 'string'
                  ? json.version
                  : undefined,
          });
        }
        remoteSource = 'remote-manifest';
      }
    } catch {
      // fall through to Apache autoindex scan
    }

    // 2. Fallback / supplement: Apache/XAMPP directory autoindex HTML scan (root + glb/ + costumes/, depth 2)
    if (!remoteSource) {
      const scannedDirs = new Set<string>();
      const scanQueue: Array<{ subDir: string; depth: number }> = [{ subDir: '', depth: 0 }];
      const enqueueSubDir = (subDir: string, depth: number) => {
        const clean = subDir.replace(/^\/+|\/+$/g, '');
        if (!clean || clean.includes('..') || scannedDirs.has(clean) || depth > 2) return;
        scanQueue.push({ subDir: clean, depth });
      };

      let anyDirOk = false;
      while (scanQueue.length > 0) {
        const current = scanQueue.shift()!;
        const cleanSub = current.subDir.replace(/^\/+|\/+$/g, '');
        if (scannedDirs.has(cleanSub)) continue;
        scannedDirs.add(cleanSub);

        const encodedSub = cleanSub ? `${encodePatchPathSegments(cleanSub)}/` : '';
        try {
          const idxRes = await fetchWithTimeout(`${baseUrl}/${encodedSub}`, 3500);
          if (idxRes.ok) {
            anyDirOk = true;
            const html = await idxRes.text();
            const links = parseHttpDirectoryLinks(html, baseUrl, cleanSub);
            for (const href of links) {
              if (href.endsWith('/')) {
                const nextSub = cleanSub ? `${cleanSub}/${href.slice(0, -1)}` : href.slice(0, -1);
                enqueueSubDir(nextSub, current.depth + 1);
                continue;
              }
              const rel = cleanSub && !href.startsWith(`${cleanSub}/`) ? `${cleanSub}/${href}` : href;
              if (!rel || rel.includes('..')) continue;
              mergedMap.set(rel, {
                path: rel,
                fileName: rel.split('/').pop() || rel,
                kind: classifyPatchFile(rel),
              });
            }
          } else if (cleanSub === '') {
            remoteError = `HTTP ${idxRes.status} en ${baseUrl}`;
          }
        } catch (err) {
          if (cleanSub === '') {
            remoteError = err instanceof Error ? err.message : `No se pudo conectar a ${baseUrl}`;
          }
        }

        if (cleanSub === '') {
          enqueueSubDir('glb', 1);
          enqueueSubDir('costumes', 1);
        }
      }

      if (anyDirOk) {
        remoteSource = 'remote-autoindex';
      }
    }

    const files = Array.from(mergedMap.values());
    res.json({
      ok: Boolean(remoteSource) || files.length > 0,
      source: remoteSource || (files.length > 0 ? 'local-patch-dir' : 'none'),
      baseUrl,
      files,
      error: !remoteSource && files.length === 0 ? remoteError : undefined,
    });
  };

  app.get('/api/patch/manifest', handlePatchManifest);
  app.get('/api/patch-mobile/manifest', handlePatchManifest);

  const handlePatchFile = async (req: express.Request, res: express.Response) => {
    const hostParam = typeof req.query.host === 'string' && req.query.host.trim()
      ? `http://${sanitizeHost(req.query.host)}/shaiya/patch_mobile`
      : '';
    const baseUrl = sanitizePatchBaseUrl(req.query.baseUrl || hostParam);
    const rawRel = typeof req.query.file === 'string' ? req.query.file.replace(/\\/g, '/').replace(/^\/+/, '') : '';
    const normRel = path.posix.normalize(rawRel);
    if (!normRel || normRel === '.' || normRel.startsWith('..') || normRel.includes('/../')) {
      res.status(400).json({ ok: false, error: 'Ruta de archivo inválida.' });
      return;
    }

    // Try remote XAMPP HTTP first
    try {
      const encodedRel = encodePatchPathSegments(normRel);
      const remoteRes = await fetchWithTimeout(`${baseUrl}/${encodedRel}`, 15000);
      if (remoteRes.ok) {
        const arrBuf = await remoteRes.arrayBuffer();
        const contentType =
          remoteRes.headers.get('content-type') ||
          (normRel.toLowerCase().endsWith('.glb') ? 'model/gltf-binary' : 'application/octet-stream');
        res.setHeader('Content-Type', contentType);
        res.setHeader('Cache-Control', 'no-store');
        res.send(Buffer.from(arrBuf));
        return;
      }
    } catch {
      // fall back to local public/shaiya/patch_mobile if present
    }

    const localRoot = path.resolve(__dirname, 'public', 'shaiya', 'patch_mobile');
    const localFile = path.resolve(localRoot, normRel);
    if (localFile.startsWith(localRoot + path.sep)) {
      try {
        const data = await fs.readFile(localFile);
        res.setHeader(
          'Content-Type',
          normRel.toLowerCase().endsWith('.glb') ? 'model/gltf-binary' : 'application/octet-stream'
        );
        res.send(data);
        return;
      } catch {
        // not found locally either
      }
    }

    res.status(404).json({ ok: false, error: `Archivo no encontrado: ${normRel}` });
  };

  app.get('/api/patch/file', handlePatchFile);
  app.get('/api/patch-mobile/file', handlePatchFile);

  // Relay cache (RAM + disk) for custom user-uploaded .GLB outfits so peers see each other
  const sharedGlbRelayCache = new Map<string, { fileName: string; buffer: Buffer; updatedAt: number }>();
  const MAX_SHARED_GLB_ENTRIES = 48;
  const SHARED_GLB_DISK_DIR = path.resolve(__dirname, '.cache', 'shared_glb');
  const SAFE_SHARE_KEY_RE = /^[a-f0-9]{8,40}$/i;

  app.use('/api/glb-share', (req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-glb-meta');
    if (req.method === 'OPTIONS') {
      res.status(204).end();
      return;
    }
    next();
  });

  app.post(
    '/api/glb-share',
    express.raw({ type: ['application/octet-stream', 'model/gltf-binary'], limit: '16mb' }),
    async (req, res) => {
      const bodyBuf = Buffer.isBuffer(req.body) ? req.body : null;
      if (!bodyBuf || bodyBuf.byteLength < 12) {
        res.status(400).json({ ok: false, error: 'Buffer .GLB inválido.' });
        return;
      }
      // Verify glTF binary magic ("glTF" = 0x46546C67 LE)
      if (bodyBuf.readUInt32LE(0) !== 0x46546c67) {
        res.status(400).json({ ok: false, error: 'Cabecera binaria .GLB inválida.' });
        return;
      }
      let fileName =
        typeof req.query.fileName === 'string' && req.query.fileName.trim()
          ? req.query.fileName.trim().slice(0, 96)
          : '';
      if (!fileName) {
        const metaHdr = req.headers['x-glb-meta'];
        if (typeof metaHdr === 'string' && metaHdr.trim()) {
          try {
            const parsed = JSON.parse(decodeURIComponent(metaHdr)) as { fileName?: unknown };
            if (typeof parsed.fileName === 'string' && parsed.fileName.trim()) {
              fileName = parsed.fileName.trim().slice(0, 96);
            }
          } catch {
            // ignore malformed header
          }
        }
      }
      if (!fileName) fileName = 'custom_outfit.glb';

      const shareKey = crypto.createHash('sha1').update(bodyBuf).digest('hex').slice(0, 20);
      if (sharedGlbRelayCache.size >= MAX_SHARED_GLB_ENTRIES && !sharedGlbRelayCache.has(shareKey)) {
        const oldestKey = sharedGlbRelayCache.keys().next().value;
        if (oldestKey) sharedGlbRelayCache.delete(oldestKey);
      }
      sharedGlbRelayCache.set(shareKey, {
        fileName,
        buffer: bodyBuf,
        updatedAt: Date.now(),
      });
      try {
        await fs.mkdir(SHARED_GLB_DISK_DIR, { recursive: true });
        await fs.writeFile(path.join(SHARED_GLB_DISK_DIR, `${shareKey}.glb`), bodyBuf);
      } catch {
        // non-fatal: RAM cache still serves peers
      }
      res.json({ ok: true, shareKey, sizeBytes: bodyBuf.byteLength });
    }
  );

  app.get('/api/glb-share/:key', async (req, res) => {
    const key = typeof req.params.key === 'string' ? req.params.key.trim() : '';
    if (!SAFE_SHARE_KEY_RE.test(key)) {
      res.status(400).json({ ok: false, error: 'Clave de GLB inválida.' });
      return;
    }
    let hit = sharedGlbRelayCache.get(key);
    if (!hit) {
      const diskPath = path.join(SHARED_GLB_DISK_DIR, `${key}.glb`);
      try {
        const diskBuf = await fs.readFile(diskPath);
        if (diskBuf.byteLength >= 12 && diskBuf.readUInt32LE(0) === 0x46546c67) {
          hit = { fileName: `${key}.glb`, buffer: diskBuf, updatedAt: Date.now() };
          if (sharedGlbRelayCache.size >= MAX_SHARED_GLB_ENTRIES) {
            const oldestKey = sharedGlbRelayCache.keys().next().value;
            if (oldestKey) sharedGlbRelayCache.delete(oldestKey);
          }
          sharedGlbRelayCache.set(key, hit);
        }
      } catch {
        // not cached on disk either
      }
    }
    if (!hit) {
      res.status(404).json({ ok: false, error: 'GLB compartido expirado o no encontrado.' });
      return;
    }
    res.setHeader('Content-Type', 'model/gltf-binary');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.send(hit.buffer);
  });


  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  const server = http.createServer(app);
  const wss = new WebSocketServer({ noServer: true });
  const pvpWss = new WebSocketServer({ noServer: true });

  interface ServerPvpPlayer {
    id: string;
    name: string;
    faction: 'luz' | 'furia';
    className: string;
    level: number;
    prefix: string;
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
    armorTier: string;
    helmetEnabled: boolean;
    costumeId?: string | null;
    costumeGlbMeta?: Record<string, unknown> | null;
    weaponEnchantLevel?: number;
    wingsId?: string | null;
    mountId?: string | null;
    mounted?: boolean;
    dead: boolean;
    ws: WebSocket;
    lastAttackAt: number;
    lastSeenAt: number;
  }

  function sanitizeCustomGlbAspect(raw: unknown): Record<string, unknown> | null {
    if (!raw || typeof raw !== 'object') return null;
    const obj = raw as Record<string, unknown>;
    const id = typeof obj.id === 'string' ? obj.id.slice(0, 120) : '';
    const fileName = typeof obj.fileName === 'string' ? obj.fileName.slice(0, 140) : '';
    if (!id || !fileName) return null;

    const num = (v: unknown, def: number) => (typeof v === 'number' && Number.isFinite(v) ? v : def);
    const optNum = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : undefined);

    return {
      id,
      name: typeof obj.name === 'string' ? obj.name.slice(0, 48) : fileName,
      fileName,
      sizeBytes: num(obj.sizeBytes, 0),
      scale: num(obj.scale, 1),
      offsetY: num(obj.offsetY, 0),
      rotYDeg: num(obj.rotYDeg, 0),
      rigMode: obj.rigMode === 'rigid' ? 'rigid' : 'auto',
      hideBaseArmor: obj.hideBaseArmor !== false,
      hideHead: obj.hideHead !== false,
      weaponOffsetX: optNum(obj.weaponOffsetX),
      weaponOffsetY: optNum(obj.weaponOffsetY),
      weaponOffsetZ: optNum(obj.weaponOffsetZ),
      weaponRotX: optNum(obj.weaponRotX),
      weaponRotY: optNum(obj.weaponRotY),
      weaponRotZ: optNum(obj.weaponRotZ),
      weaponScale: optNum(obj.weaponScale),
      swapWeaponHand: typeof obj.swapWeaponHand === 'boolean' ? obj.swapWeaponHand : undefined,
      shieldOffsetX: optNum(obj.shieldOffsetX),
      shieldOffsetY: optNum(obj.shieldOffsetY),
      shieldOffsetZ: optNum(obj.shieldOffsetZ),
      shieldRotX: optNum(obj.shieldRotX),
      shieldRotY: optNum(obj.shieldRotY),
      shieldRotZ: optNum(obj.shieldRotZ),
      shieldScale: optNum(obj.shieldScale),
      swapShieldHand: typeof obj.swapShieldHand === 'boolean' ? obj.swapShieldHand : undefined,
      wingsOffsetX: optNum(obj.wingsOffsetX),
      wingsOffsetY: optNum(obj.wingsOffsetY),
      wingsOffsetZ: optNum(obj.wingsOffsetZ),
      wingsRotX: optNum(obj.wingsRotX),
      wingsRotY: optNum(obj.wingsRotY),
      wingsRotZ: optNum(obj.wingsRotZ),
      wingsScale: optNum(obj.wingsScale),
      faceLightIntensity: optNum(obj.faceLightIntensity),
      faceLightY: optNum(obj.faceLightY),
      faceLightZ: optNum(obj.faceLightZ),
      glbBrightness: optNum(obj.glbBrightness),
      glbContrast: optNum(obj.glbContrast),
      glbSaturation: optNum(obj.glbSaturation),
      glbColorHex: typeof obj.glbColorHex === 'string' ? obj.glbColorHex.slice(0, 16) : undefined,
      patchFileName: typeof obj.patchFileName === 'string' ? obj.patchFileName.slice(0, 140) : undefined,
      shareKey: typeof obj.shareKey === 'string' && SAFE_SHARE_KEY_RE.test(obj.shareKey.trim()) ? obj.shareKey.trim().slice(0, 40) : undefined,
      createdAt: num(obj.createdAt, Date.now()),
    };
  }

  interface ServerPendingInvite {
    duelId: string;
    fromId: string;
    toId: string;
    mapId: number;
    expiresAt: number;
    timer: NodeJS.Timeout;
  }

  interface ServerActiveDuel {
    duelId: string;
    p1Id: string;
    p1Name: string;
    p1Faction: 'luz' | 'furia';
    p2Id: string;
    p2Name: string;
    p2Faction: 'luz' | 'furia';
    mapId: number;
    status: 'countdown' | 'active';
    secondsLeft: number;
    interval: NodeJS.Timeout | null;
  }

  interface ServerParty {
    partyId: string;
    leaderId: string;
    isAlliance: boolean;
    memberIds: string[];
  }

  interface ServerPendingPartyInvite {
    inviteId: string;
    fromId: string;
    toId: string;
    isAlliance: boolean;
    expiresAt: number;
    timer: NodeJS.Timeout;
  }

  const FREE_PVP_ARENA_MAPS = new Set<number>([25, 39, 40, 50, 60]);
  const pvpPlayers = new Map<string, ServerPvpPlayer>();
  const socketToPlayerId = new Map<WebSocket, string>();
  const pendingInvites = new Map<string, ServerPendingInvite>();
  const activeDuels = new Map<string, ServerActiveDuel>();
  const parties = new Map<string, ServerParty>();
  const playerPartyId = new Map<string, string>();
  const pendingPartyInvites = new Map<string, ServerPendingPartyInvite>();

  const toPublicPlayer = (p: ServerPvpPlayer) => {
    const { ws: _ws, lastAttackAt: _atk, lastSeenAt: _seen, ...pub } = p;
    return pub;
  };

  const toRosterPlayer = (p: ServerPvpPlayer) => {
    const pid = playerPartyId.get(p.id) ?? null;
    const party = pid ? parties.get(pid) : undefined;
    return {
      id: p.id,
      name: p.name,
      faction: p.faction,
      className: p.className,
      level: p.level,
      mapId: p.mapId,
      x: p.x,
      y: p.y,
      z: p.z,
      hp: p.hp,
      maxHp: p.maxHp,
      dead: p.dead,
      partyId: pid,
      isAlliance: party?.isAlliance ?? false,
    };
  };

  const toPublicDuel = (d: ServerActiveDuel) => ({
    duelId: d.duelId,
    p1Id: d.p1Id,
    p1Name: d.p1Name,
    p1Faction: d.p1Faction,
    p2Id: d.p2Id,
    p2Name: d.p2Name,
    p2Faction: d.p2Faction,
    mapId: d.mapId,
    status: d.status,
    secondsLeft: d.secondsLeft,
  });

  const sendJson = (ws: WebSocket, payload: unknown) => {
    if (ws.readyState === ws.OPEN) {
      ws.send(JSON.stringify(payload));
    }
  };

  const buildPartyPayload = (party: ServerParty) => ({
    partyId: party.partyId,
    leaderId: party.leaderId,
    isAlliance: party.isAlliance,
    maxMembers: party.isAlliance ? 30 : 7,
    members: party.memberIds
      .map((id) => pvpPlayers.get(id))
      .filter((p): p is ServerPvpPlayer => Boolean(p))
      .map((p) => ({
        id: p.id,
        name: p.name,
        faction: p.faction,
        className: p.className,
        level: p.level,
        mapId: p.mapId,
        hp: p.hp,
        maxHp: p.maxHp,
        dead: p.dead,
      })),
  });

  let rosterBroadcastTimer: NodeJS.Timeout | null = null;
  const broadcastRosterNow = () => {
    if (rosterBroadcastTimer) {
      clearTimeout(rosterBroadcastTimer);
      rosterBroadcastTimer = null;
    }
    const roster = Array.from(pvpPlayers.values()).map(toRosterPlayer);
    const raw = JSON.stringify({ type: 'world_roster', players: roster });
    for (const p of pvpPlayers.values()) {
      if (p.ws.readyState === p.ws.OPEN) {
        p.ws.send(raw);
      }
    }
  };

  const scheduleRosterBroadcast = (immediate = false) => {
    if (immediate) {
      broadcastRosterNow();
      return;
    }
    if (rosterBroadcastTimer) return;
    rosterBroadcastTimer = setTimeout(() => {
      rosterBroadcastTimer = null;
      broadcastRosterNow();
    }, 450);
  };

  const broadcastPartyState = (party: ServerParty) => {
    const payload = { type: 'party_state', party: buildPartyPayload(party) };
    for (const mid of party.memberIds) {
      const m = pvpPlayers.get(mid);
      if (m) sendJson(m.ws, payload);
    }
  };

  const syncPlayerPartyState = (playerId: string) => {
    const pid = playerPartyId.get(playerId);
    if (!pid) return;
    const party = parties.get(pid);
    if (party) broadcastPartyState(party);
  };

  const removePlayerFromParty = (playerId: string) => {
    const pid = playerPartyId.get(playerId);
    if (!pid) return;
    playerPartyId.delete(playerId);
    const party = parties.get(pid);
    if (!party) return;
    party.memberIds = party.memberIds.filter((id) => id !== playerId);
    const departing = pvpPlayers.get(playerId);
    if (departing) {
      sendJson(departing.ws, { type: 'party_state', party: null });
    }
    if (party.memberIds.length < 2) {
      parties.delete(pid);
      for (const remId of party.memberIds) {
        playerPartyId.delete(remId);
        const rem = pvpPlayers.get(remId);
        if (rem) sendJson(rem.ws, { type: 'party_state', party: null });
      }
      scheduleRosterBroadcast(true);
      return;
    }
    if (party.leaderId === playerId) {
      party.leaderId = party.memberIds[0];
    }
    broadcastPartyState(party);
    scheduleRosterBroadcast(true);
  };

  const broadcastMap = (mapId: number, payload: unknown, excludeId?: string) => {
    const raw = JSON.stringify(payload);
    for (const p of pvpPlayers.values()) {
      if (p.mapId === mapId && p.id !== excludeId && p.ws.readyState === p.ws.OPEN) {
        p.ws.send(raw);
      }
    }
  };

  const findActiveDuelForPlayer = (playerId: string): ServerActiveDuel | undefined => {
    for (const d of activeDuels.values()) {
      if (d.p1Id === playerId || d.p2Id === playerId) return d;
    }
    return undefined;
  };

  const findActiveDuelBetween = (aId: string, bId: string): ServerActiveDuel | undefined => {
    for (const d of activeDuels.values()) {
      if ((d.p1Id === aId && d.p2Id === bId) || (d.p1Id === bId && d.p2Id === aId)) {
        return d;
      }
    }
    return undefined;
  };

  const clearPendingDuelInvitesFor = (playerId: string) => {
    for (const [duelId, inv] of pendingInvites.entries()) {
      if (inv.fromId === playerId || inv.toId === playerId) {
        clearTimeout(inv.timer);
        pendingInvites.delete(duelId);
        const cancelMsg = {
          type: 'duel_cancelled',
          duelId,
          fromId: inv.fromId,
          toId: inv.toId,
        };
        const fromP = pvpPlayers.get(inv.fromId);
        const toP = pvpPlayers.get(inv.toId);
        if (fromP) sendJson(fromP.ws, cancelMsg);
        if (toP) sendJson(toP.ws, cancelMsg);
      }
    }
  };

  const clearPendingInvitesFor = (playerId: string) => {
    clearPendingDuelInvitesFor(playerId);
    for (const [inviteId, inv] of pendingPartyInvites.entries()) {
      if (inv.fromId === playerId || inv.toId === playerId) {
        clearTimeout(inv.timer);
        pendingPartyInvites.delete(inviteId);
        const cancelMsg = {
          type: 'party_invite_cancelled',
          inviteId,
          fromId: inv.fromId,
          toId: inv.toId,
        };
        const fromP = pvpPlayers.get(inv.fromId);
        const toP = pvpPlayers.get(inv.toId);
        if (fromP) sendJson(fromP.ws, cancelMsg);
        if (toP) sendJson(toP.ws, cancelMsg);
      }
    }
  };

  const endDuel = (
    duel: ServerActiveDuel,
    winnerId: string,
    loserId: string,
    reason: 'ko' | 'forfeit' | 'disconnect' | 'map_change'
  ) => {
    if (!activeDuels.has(duel.duelId)) return;
    if (duel.interval) {
      clearInterval(duel.interval);
      duel.interval = null;
    }
    activeDuels.delete(duel.duelId);

    const winner = pvpPlayers.get(winnerId);
    const loser = pvpPlayers.get(loserId);
    const winnerName =
      winner?.name ?? (winnerId === duel.p1Id ? duel.p1Name : duel.p2Name);
    const loserName =
      loser?.name ?? (loserId === duel.p1Id ? duel.p1Name : duel.p2Name);

    const endMsg = {
      type: 'duel_end',
      duelId: duel.duelId,
      winnerId,
      winnerName,
      loserId,
      loserName,
      reason,
    };

    if (winner) sendJson(winner.ws, endMsg);
    if (loser) sendJson(loser.ws, endMsg);
    broadcastMap(duel.mapId, endMsg);

    // Restore duelists after a brief pause just like original Shaiya duels
    setTimeout(() => {
      for (const pid of [duel.p1Id, duel.p2Id]) {
        const pl = pvpPlayers.get(pid);
        if (!pl) continue;
        pl.dead = false;
        pl.hp = pl.maxHp;
        pl.anim = 'IDLE';
        broadcastMap(pl.mapId, {
          type: 'player_hp',
          id: pl.id,
          hp: pl.hp,
          maxHp: pl.maxHp,
          dead: false,
        });
        syncPlayerPartyState(pl.id);
      }
    }, 2400);
  };

  const removePvpPlayer = (playerId: string) => {
    const existing = pvpPlayers.get(playerId);
    if (!existing) return;
    clearPendingInvitesFor(playerId);
    removePlayerFromParty(playerId);
    const duel = findActiveDuelForPlayer(playerId);
    if (duel) {
      const winnerId = duel.p1Id === playerId ? duel.p2Id : duel.p1Id;
      endDuel(duel, winnerId, playerId, 'disconnect');
    }
    pvpPlayers.delete(playerId);
    broadcastMap(existing.mapId, { type: 'player_left', id: playerId }, playerId);
    scheduleRosterBroadcast(true);
  };

  setInterval(() => {
    let cleaned = false;
    for (const [id, p] of pvpPlayers.entries()) {
      if (p.ws.readyState !== p.ws.OPEN) {
        removePvpPlayer(id);
        cleaned = true;
      }
    }
    if (cleaned) scheduleRosterBroadcast(true);
  }, 20_000);

  pvpWss.on('connection', (ws: WebSocket) => {
    ws.on('message', (raw: RawData) => {
      let msg: Record<string, unknown>;
      try {
        const text = Array.isArray(raw)
          ? Buffer.concat(raw).toString('utf8')
          : Buffer.isBuffer(raw)
            ? raw.toString('utf8')
            : Buffer.from(raw).toString('utf8');
        msg = JSON.parse(text) as Record<string, unknown>;
      } catch {
        return;
      }

      const kind = typeof msg.type === 'string' ? msg.type : '';
      const now = Date.now();

      if (kind === 'join') {
        const rawP = (msg.player ?? {}) as Record<string, unknown>;
        const id = typeof rawP.id === 'string' ? rawP.id.trim().slice(0, 64) : '';
        if (!id) return;

        const prevId = socketToPlayerId.get(ws);
        if (prevId && prevId !== id) {
          removePvpPlayer(prevId);
        }
        const prevById = pvpPlayers.get(id);
        const prevMapId = prevById?.mapId;
        const mapId = Number(rawP.mapId) || 1;

        if (prevById && prevMapId !== undefined && prevMapId !== mapId) {
          broadcastMap(prevMapId, { type: 'player_left', id }, id);
          const duel = findActiveDuelForPlayer(id);
          if (duel) {
            const winnerId = duel.p1Id === id ? duel.p2Id : duel.p1Id;
            endDuel(duel, winnerId, id, 'map_change');
          }
          clearPendingDuelInvitesFor(id);
        }

        const maxHp = Math.max(100, Number(rawP.maxHp) || 500);
        const incomingY = Number(rawP.y) || 0;
        const resolvedY =
          prevById && prevMapId === mapId && incomingY === 0 && prevById.y !== 0
            ? prevById.y
            : incomingY;
        const playerRecord: ServerPvpPlayer = {
          id,
          name: String(rawP.name || 'Aventurero').slice(0, 32),
          faction: rawP.faction === 'furia' ? 'furia' : 'luz',
          className: String(rawP.className || 'Guerrero').slice(0, 32),
          level: Math.max(1, Number(rawP.level) || 1),
          prefix: String(rawP.prefix || 'hu_ma').slice(0, 16),
          mapId,
          x: Number(rawP.x) || 0,
          y: resolvedY,
          z: Number(rawP.z) || 0,
          yaw: Number(rawP.yaw) || 0,
          anim: (rawP.anim as ServerPvpPlayer['anim']) || 'IDLE',
          hp: prevById ? Math.min(maxHp, prevById.hp) : Math.min(maxHp, Math.max(0, Number(rawP.hp) || maxHp)),
          maxHp,
          atkPower: Math.max(10, Number(rawP.atkPower) || 40),
          defPower: Math.max(0, Number(rawP.defPower) || 15),
          weaponUrl: String(rawP.weaponUrl || '/shaiya/item_01_01111_01111.bin'),
          weaponClass: String(rawP.weaponClass || '01'),
          shieldUrl: typeof rawP.shieldUrl === 'string' ? rawP.shieldUrl : undefined,
          armorTier: String(rawP.armorTier || '1'),
          helmetEnabled: Boolean(rawP.helmetEnabled),
          costumeId: typeof rawP.costumeId === 'string' ? rawP.costumeId : null,
          costumeGlbMeta: sanitizeCustomGlbAspect(
            rawP.costumeGlbMeta !== undefined ? rawP.costumeGlbMeta : rawP.customGlb
          ),
          weaponEnchantLevel: Math.max(0, Number(rawP.weaponEnchantLevel) || 0),
          wingsId: typeof rawP.wingsId === 'string' ? rawP.wingsId : null,
          mountId: typeof rawP.mountId === 'string' ? rawP.mountId : null,
          mounted: Boolean(rawP.mounted),
          dead: prevById ? prevById.dead : Boolean(rawP.dead),
          ws,
          lastAttackAt: prevById?.lastAttackAt ?? 0,
          lastSeenAt: now,
        };

        pvpPlayers.set(id, playerRecord);
        socketToPlayerId.set(ws, id);

        const peers = Array.from(pvpPlayers.values())
          .filter((p) => p.mapId === mapId && p.id !== id)
          .map(toPublicPlayer);
        const allRoster = Array.from(pvpPlayers.values()).map(toRosterPlayer);
        const mapDuels = Array.from(activeDuels.values())
          .filter((d) => d.mapId === mapId)
          .map(toPublicDuel);
        const curPartyId = playerPartyId.get(id);
        const curParty = curPartyId ? parties.get(curPartyId) : undefined;

        sendJson(ws, {
          type: 'room_snapshot',
          players: peers,
          allPlayers: allRoster,
          activeDuels: mapDuels,
          myParty: curParty ? buildPartyPayload(curParty) : null,
        });
        broadcastMap(
          mapId,
          { type: prevById && prevMapId === mapId ? 'player_updated' : 'player_joined', player: toPublicPlayer(playerRecord) },
          id
        );
        syncPlayerPartyState(id);
        scheduleRosterBroadcast(true);
        return;
      }

      const pid = socketToPlayerId.get(ws);
      if (!pid) return;
      const actor = pvpPlayers.get(pid);
      if (!actor) return;
      actor.lastSeenAt = now;

      if (kind === 'move') {
        const nextMap = Number(msg.mapId) || actor.mapId;
        const mapChanged = nextMap !== actor.mapId;
        if (mapChanged) {
          broadcastMap(actor.mapId, { type: 'player_left', id: actor.id }, actor.id);
          const duel = findActiveDuelForPlayer(actor.id);
          if (duel) {
            const winnerId = duel.p1Id === actor.id ? duel.p2Id : duel.p1Id;
            endDuel(duel, winnerId, actor.id, 'map_change');
          }
          clearPendingDuelInvitesFor(actor.id);
          actor.mapId = nextMap;
        }
        actor.x = Number(msg.x) || 0;
        actor.y = Number(msg.y) || 0;
        actor.z = Number(msg.z) || 0;
        actor.yaw = Number(msg.yaw) || 0;
        if (msg.anim === 'IDLE' || msg.anim === 'RUN_' || msg.anim === 'ATK1' || msg.anim === 'DIE_') {
          actor.anim = msg.anim;
        }
        if (typeof msg.mounted === 'boolean') actor.mounted = msg.mounted;
        if (mapChanged) {
          const peers = Array.from(pvpPlayers.values())
            .filter((p) => p.mapId === actor.mapId && p.id !== actor.id)
            .map(toPublicPlayer);
          const allRoster = Array.from(pvpPlayers.values()).map(toRosterPlayer);
          const mapDuels = Array.from(activeDuels.values())
            .filter((d) => d.mapId === actor.mapId)
            .map(toPublicDuel);
          const curPartyId = playerPartyId.get(actor.id);
          const curParty = curPartyId ? parties.get(curPartyId) : undefined;
          sendJson(ws, {
            type: 'room_snapshot',
            players: peers,
            allPlayers: allRoster,
            activeDuels: mapDuels,
            myParty: curParty ? buildPartyPayload(curParty) : null,
          });
          broadcastMap(actor.mapId, { type: 'player_joined', player: toPublicPlayer(actor) }, actor.id);
          syncPlayerPartyState(actor.id);
          scheduleRosterBroadcast(true);
        } else {
          broadcastMap(
            actor.mapId,
            {
              type: 'player_moved',
              id: actor.id,
              mapId: actor.mapId,
              x: actor.x,
              y: actor.y,
              z: actor.z,
              yaw: actor.yaw,
              anim: actor.anim,
              mounted: actor.mounted,
            },
            actor.id
          );
          scheduleRosterBroadcast(false);
        }
        return;
      }

      if (kind === 'appearance_update' || kind === 'update_appearance') {
        if (typeof msg.prefix === 'string' && msg.prefix) actor.prefix = msg.prefix.slice(0, 16);
        if (typeof msg.weaponUrl === 'string' && msg.weaponUrl) actor.weaponUrl = msg.weaponUrl;
        if (typeof msg.weaponClass === 'string' && msg.weaponClass) actor.weaponClass = msg.weaponClass;
        if (typeof msg.shieldUrl === 'string') actor.shieldUrl = msg.shieldUrl || undefined;
        else if (msg.shieldUrl === null) actor.shieldUrl = undefined;
        if (typeof msg.armorTier === 'string' && msg.armorTier) actor.armorTier = msg.armorTier;
        if (typeof msg.helmetEnabled === 'boolean') actor.helmetEnabled = msg.helmetEnabled;
        if (msg.costumeId === null || typeof msg.costumeId === 'string') actor.costumeId = msg.costumeId;
        const rawGlb = msg.costumeGlbMeta !== undefined ? msg.costumeGlbMeta : msg.customGlb;
        if (rawGlb !== undefined) actor.costumeGlbMeta = sanitizeCustomGlbAspect(rawGlb);
        if (typeof msg.weaponEnchantLevel === 'number' && Number.isFinite(msg.weaponEnchantLevel)) {
          actor.weaponEnchantLevel = Math.max(0, Math.round(msg.weaponEnchantLevel));
        }
        if (msg.wingsId === null || typeof msg.wingsId === 'string') actor.wingsId = msg.wingsId;
        if (msg.mountId === null || typeof msg.mountId === 'string') actor.mountId = msg.mountId;
        if (typeof msg.mounted === 'boolean') actor.mounted = msg.mounted;
        broadcastMap(
          actor.mapId,
          { type: 'player_updated', player: toPublicPlayer(actor) },
          actor.id
        );
        return;
      }

      if (kind === 'pvp_heal') {
        const nextHp = Math.min(actor.maxHp, Math.max(0, Number(msg.hp) || actor.hp));
        actor.hp = nextHp;
        if (nextHp > 0) actor.dead = false;
        broadcastMap(actor.mapId, {
          type: 'player_hp',
          id: actor.id,
          hp: actor.hp,
          maxHp: actor.maxHp,
          dead: actor.dead,
        });
        syncPlayerPartyState(actor.id);
        return;
      }

      if (kind === 'ally_heal') {
        const targetId = typeof msg.targetId === 'string' ? msg.targetId : '';
        const target = pvpPlayers.get(targetId);
        if (!target || target.mapId !== actor.mapId || target.dead) return;
        const actorParty = playerPartyId.get(actor.id);
        const sameParty = Boolean(actorParty && actorParty === playerPartyId.get(target.id));
        const sameFaction = actor.faction === target.faction;
        if (!sameParty && !sameFaction) {
          sendJson(ws, { type: 'pvp_error', message: 'Solo puedes curar aliados o miembros de tu grupo.' });
          return;
        }
        const rawHeal = Math.max(10, Math.min(2500, Math.round(Number(msg.amount) || 120)));
        const beforeHp = target.hp;
        target.hp = Math.min(target.maxHp, target.hp + rawHeal);
        const healedAmount = Math.max(0, target.hp - beforeHp);
        broadcastMap(actor.mapId, {
          type: 'player_hp',
          id: target.id,
          hp: target.hp,
          maxHp: target.maxHp,
          dead: false,
        });
        const healMsg = {
          type: 'ally_healed',
          healerId: actor.id,
          healerName: actor.name,
          targetId: target.id,
          targetName: target.name,
          amount: healedAmount > 0 ? healedAmount : rawHeal,
          targetHp: target.hp,
          targetMaxHp: target.maxHp,
        };
        sendJson(ws, healMsg);
        if (target.id !== actor.id) sendJson(target.ws, healMsg);
        syncPlayerPartyState(target.id);
        return;
      }

      if (kind === 'pvp_respawn') {
        actor.dead = false;
        actor.hp = actor.maxHp;
        actor.anim = 'IDLE';
        broadcastMap(actor.mapId, {
          type: 'player_hp',
          id: actor.id,
          hp: actor.hp,
          maxHp: actor.maxHp,
          dead: false,
        });
        syncPlayerPartyState(actor.id);
        return;
      }

      if (kind === 'duel_invite') {
        const targetId = typeof msg.targetId === 'string' ? msg.targetId : '';
        const target = pvpPlayers.get(targetId);
        if (!target || target.id === actor.id) {
          sendJson(ws, { type: 'pvp_error', message: 'Jugador objetivo no disponible.' });
          return;
        }
        if (target.mapId !== actor.mapId) {
          sendJson(ws, { type: 'pvp_error', message: 'El jugador debe estar en el mismo mapa.' });
          return;
        }
        if (actor.dead || target.dead) {
          sendJson(ws, { type: 'pvp_error', message: 'Ambos combatientes deben estar vivos.' });
          return;
        }
        if (findActiveDuelForPlayer(actor.id) || findActiveDuelForPlayer(target.id)) {
          sendJson(ws, { type: 'pvp_error', message: 'Uno de los jugadores ya está en un duelo.' });
          return;
        }
        for (const inv of pendingInvites.values()) {
          if (
            (inv.fromId === actor.id && inv.toId === target.id) ||
            (inv.toId === target.id) ||
            (inv.fromId === actor.id)
          ) {
            sendJson(ws, { type: 'pvp_error', message: 'Ya hay una invitación de duelo pendiente.' });
            return;
          }
        }

        const duelId = `duel_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
        const expiresAt = now + 30_000;
        const timer = setTimeout(() => {
          if (!pendingInvites.has(duelId)) return;
          pendingInvites.delete(duelId);
          const expMsg = { type: 'duel_expired', duelId, fromId: actor.id, toId: target.id };
          const fromP = pvpPlayers.get(actor.id);
          const toP = pvpPlayers.get(target.id);
          if (fromP) sendJson(fromP.ws, expMsg);
          if (toP) sendJson(toP.ws, expMsg);
        }, 30_000);
        pendingInvites.set(duelId, {
          duelId,
          fromId: actor.id,
          toId: target.id,
          mapId: actor.mapId,
          expiresAt,
          timer,
        });

        sendJson(target.ws, {
          type: 'duel_invited',
          duelId,
          fromId: actor.id,
          fromName: actor.name,
          fromFaction: actor.faction,
          fromLevel: actor.level,
          fromClass: actor.className,
          expiresAt,
        });
        sendJson(ws, {
          type: 'duel_invite_sent',
          duelId,
          targetId: target.id,
          targetName: target.name,
        });
        return;
      }

      if (kind === 'duel_cancel') {
        const targetId = typeof msg.targetId === 'string' ? msg.targetId : '';
        for (const [duelId, inv] of pendingInvites.entries()) {
          if (inv.fromId === actor.id && (!targetId || inv.toId === targetId)) {
            clearTimeout(inv.timer);
            pendingInvites.delete(duelId);
            const cancelMsg = {
              type: 'duel_cancelled',
              duelId,
              fromId: inv.fromId,
              toId: inv.toId,
            };
            sendJson(ws, cancelMsg);
            const toP = pvpPlayers.get(inv.toId);
            if (toP) sendJson(toP.ws, cancelMsg);
          }
        }
        return;
      }

      if (kind === 'duel_response') {
        const duelId = typeof msg.duelId === 'string' ? msg.duelId : '';
        const accept = Boolean(msg.accept);
        const inv = pendingInvites.get(duelId);
        if (!inv || inv.toId !== actor.id) {
          return;
        }
        clearTimeout(inv.timer);
        pendingInvites.delete(duelId);

        const challenger = pvpPlayers.get(inv.fromId);
        if (!challenger) {
          sendJson(ws, { type: 'pvp_error', message: 'El retador ya no está conectado.' });
          return;
        }
        if (!accept) {
          sendJson(challenger.ws, {
            type: 'duel_declined',
            duelId,
            byId: actor.id,
            byName: actor.name,
          });
          return;
        }
        if (challenger.mapId !== actor.mapId || challenger.dead || actor.dead) {
          sendJson(ws, { type: 'pvp_error', message: 'No se pudo iniciar el duelo en este momento.' });
          sendJson(challenger.ws, { type: 'pvp_error', message: 'No se pudo iniciar el duelo en este momento.' });
          return;
        }

        // Restore HP on duel acceptance so fight starts cleanly after the 20s countdown
        challenger.hp = challenger.maxHp;
        actor.hp = actor.maxHp;
        broadcastMap(actor.mapId, { type: 'player_hp', id: challenger.id, hp: challenger.hp, maxHp: challenger.maxHp, dead: false });
        broadcastMap(actor.mapId, { type: 'player_hp', id: actor.id, hp: actor.hp, maxHp: actor.maxHp, dead: false });

        const duel: ServerActiveDuel = {
          duelId,
          p1Id: challenger.id,
          p1Name: challenger.name,
          p1Faction: challenger.faction,
          p2Id: actor.id,
          p2Name: actor.name,
          p2Faction: actor.faction,
          mapId: actor.mapId,
          status: 'countdown',
          secondsLeft: 5,
          interval: null,
        };
        activeDuels.set(duelId, duel);

        const emitCountdown = () => {
          const payload = {
            type: 'duel_countdown',
            duelId: duel.duelId,
            p1Id: duel.p1Id,
            p1Name: duel.p1Name,
            p1Faction: duel.p1Faction,
            p2Id: duel.p2Id,
            p2Name: duel.p2Name,
            p2Faction: duel.p2Faction,
            mapId: duel.mapId,
            secondsLeft: duel.secondsLeft,
          };
          broadcastMap(duel.mapId, payload);
        };

        emitCountdown();

        duel.interval = setInterval(() => {
          const cur = activeDuels.get(duelId);
          if (!cur) return;
          const p1 = pvpPlayers.get(cur.p1Id);
          const p2 = pvpPlayers.get(cur.p2Id);
          if (!p1 || !p2 || p1.mapId !== cur.mapId || p2.mapId !== cur.mapId) {
            const winId = p1 && p1.mapId === cur.mapId ? cur.p1Id : cur.p2Id;
            const loseId = winId === cur.p1Id ? cur.p2Id : cur.p1Id;
            endDuel(cur, winId, loseId, 'map_change');
            return;
          }

          cur.secondsLeft -= 1;
          if (cur.secondsLeft > 0) {
            emitCountdown();
            return;
          }

          if (cur.interval) {
            clearInterval(cur.interval);
            cur.interval = null;
          }
          cur.secondsLeft = 0;
          cur.status = 'active';
          p1.hp = p1.maxHp;
          p2.hp = p2.maxHp;
          broadcastMap(cur.mapId, { type: 'player_hp', id: p1.id, hp: p1.hp, maxHp: p1.maxHp, dead: false });
          broadcastMap(cur.mapId, { type: 'player_hp', id: p2.id, hp: p2.hp, maxHp: p2.maxHp, dead: false });
          broadcastMap(cur.mapId, {
            type: 'duel_start',
            duelId: cur.duelId,
            p1Id: cur.p1Id,
            p1Name: cur.p1Name,
            p1Faction: cur.p1Faction,
            p2Id: cur.p2Id,
            p2Name: cur.p2Name,
            p2Faction: cur.p2Faction,
            mapId: cur.mapId,
          });
        }, 1000);
        return;
      }

      if (kind === 'duel_forfeit') {
        const duel = findActiveDuelForPlayer(actor.id);
        if (!duel) return;
        const winnerId = duel.p1Id === actor.id ? duel.p2Id : duel.p1Id;
        endDuel(duel, winnerId, actor.id, 'forfeit');
        return;
      }

      if (kind === 'pvp_attack') {
        const targetId = typeof msg.targetId === 'string' ? msg.targetId : '';
        const target = pvpPlayers.get(targetId);
        if (!target || target.id === actor.id) return;
        if (target.mapId !== actor.mapId) return;
        if (actor.dead || target.dead) return;
        if (now - actor.lastAttackAt < 420) return;

        const style: 'melee' | 'arrow' | 'magic' =
          msg.style === 'arrow' ? 'arrow' : msg.style === 'magic' ? 'magic' : 'melee';
        const dist = Math.hypot(target.x - actor.x, target.z - actor.z);
        const maxRange = style === 'melee' ? 8.5 : 34.0;
        if (dist > maxRange) {
          sendJson(ws, { type: 'pvp_error', message: 'Objetivo fuera de alcance.' });
          return;
        }

        const duelBetween = findActiveDuelBetween(actor.id, target.id);
        const actorParty = playerPartyId.get(actor.id);
        const sameParty = Boolean(actorParty && actorParty === playerPartyId.get(target.id));
        const isEnemyFaction = actor.faction !== target.faction;
        const inFreePvpArena = FREE_PVP_ARENA_MAPS.has(actor.mapId);
        let isDuelHit = false;

        if (duelBetween) {
          if (duelBetween.status === 'countdown') {
            sendJson(ws, {
              type: 'pvp_error',
              message: `El combate comienza en ${duelBetween.secondsLeft}s.`,
            });
            return;
          }
          isDuelHit = true;
        } else if (sameParty) {
          sendJson(ws, {
            type: 'pvp_error',
            message: 'Ese jugador está en tu grupo/alianza. Usa "Invitar a combate" para duelos amistosos.',
          });
          return;
        } else if (!isEnemyFaction && !inFreePvpArena) {
          sendJson(ws, {
            type: 'pvp_error',
            message: 'Misma facción: invita al jugador a combate (Duelo) o entren a una Arena PvP (Mapa 25/39/40/50/60).',
          });
          return;
        }

        actor.lastAttackAt = now;
        const rawSkillDmg = Math.max(12, Math.min(2500, Number(msg.rawDamage) || actor.atkPower));
        const variance = 0.88 + Math.random() * 0.24;
        const mitigated = Math.max(
          8,
          Math.round((rawSkillDmg + actor.atkPower * 0.35) * variance - target.defPower * 0.28)
        );
        target.hp = Math.max(0, target.hp - mitigated);
        const killed = target.hp <= 0;
        if (killed) {
          target.dead = true;
          target.anim = 'DIE_';
        }

        broadcastMap(actor.mapId, {
          type: 'pvp_hit',
          attackerId: actor.id,
          attackerName: actor.name,
          targetId: target.id,
          targetName: target.name,
          skillId: String(msg.skillId || 'basic'),
          skillName: String(msg.skillName || 'Ataque'),
          style,
          damage: mitigated,
          targetHp: target.hp,
          targetMaxHp: target.maxHp,
          killed,
          isDuel: isDuelHit,
        });
        syncPlayerPartyState(target.id);

        if (killed && duelBetween) {
          endDuel(duelBetween, actor.id, target.id, 'ko');
        }
        return;
      }

      if (kind === 'party_invite') {
        const targetId = typeof msg.targetId === 'string' ? msg.targetId : '';
        const target = pvpPlayers.get(targetId);
        if (!target || target.id === actor.id) {
          sendJson(ws, { type: 'pvp_error', message: 'Jugador no disponible para invitar a grupo/alianza.' });
          return;
        }
        const actorPid = playerPartyId.get(actor.id);
        let curParty: ServerParty | undefined;
        if (actorPid) {
          curParty = parties.get(actorPid);
          if (curParty) {
            if (curParty.leaderId !== actor.id) {
              sendJson(ws, { type: 'pvp_error', message: 'Solo el líder puede invitar nuevos miembros.' });
              return;
            }
            const maxMembers = curParty.isAlliance ? 30 : 7;
            if (curParty.memberIds.length >= maxMembers) {
              sendJson(ws, {
                type: 'pvp_error',
                message: curParty.isAlliance
                  ? 'La alianza está llena (máximo 30 jugadores).'
                  : 'El grupo está lleno (7/7). Conviértelo en Alianza para aceptar hasta 30 miembros.',
              });
              return;
            }
            if (curParty.memberIds.includes(target.id)) {
              sendJson(ws, { type: 'pvp_error', message: 'Ese jugador ya está en tu grupo/alianza.' });
              return;
            }
          }
        }
        if (playerPartyId.has(target.id)) {
          sendJson(ws, { type: 'pvp_error', message: `${target.name} ya pertenece a otro grupo o alianza.` });
          return;
        }
        for (const inv of pendingPartyInvites.values()) {
          if (inv.fromId === actor.id && inv.toId === target.id) {
            sendJson(ws, { type: 'pvp_error', message: `Ya enviaste una invitación a ${target.name}.` });
            return;
          }
          if (inv.toId === target.id) {
            sendJson(ws, { type: 'pvp_error', message: `${target.name} ya tiene una invitación pendiente.` });
            return;
          }
        }

        const asAlliance = Boolean(msg.asAlliance);
        const effectiveAlliance = Boolean(curParty?.isAlliance || asAlliance);
        const inviteId = `partyinv_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
        const expiresAt = now + 30_000;
        const timer = setTimeout(() => {
          if (!pendingPartyInvites.has(inviteId)) return;
          pendingPartyInvites.delete(inviteId);
          const expMsg = { type: 'party_invite_expired', inviteId, fromId: actor.id, toId: target.id };
          const fromP = pvpPlayers.get(actor.id);
          const toP = pvpPlayers.get(target.id);
          if (fromP) sendJson(fromP.ws, expMsg);
          if (toP) sendJson(toP.ws, expMsg);
        }, 30_000);
        pendingPartyInvites.set(inviteId, {
          inviteId,
          fromId: actor.id,
          toId: target.id,
          isAlliance: effectiveAlliance,
          expiresAt,
          timer,
        });

        sendJson(target.ws, {
          type: 'party_invited',
          inviteId,
          fromId: actor.id,
          fromName: actor.name,
          fromFaction: actor.faction,
          fromLevel: actor.level,
          fromClass: actor.className,
          isAlliance: effectiveAlliance,
          expiresAt,
        });
        sendJson(ws, {
          type: 'party_invite_sent',
          inviteId,
          targetId: target.id,
          targetName: target.name,
        });
        return;
      }

      if (kind === 'party_invite_cancel') {
        const targetId = typeof msg.targetId === 'string' ? msg.targetId : '';
        for (const [inviteId, inv] of pendingPartyInvites.entries()) {
          if (inv.fromId === actor.id && (!targetId || inv.toId === targetId)) {
            clearTimeout(inv.timer);
            pendingPartyInvites.delete(inviteId);
            const cancelMsg = {
              type: 'party_invite_cancelled',
              inviteId,
              fromId: inv.fromId,
              toId: inv.toId,
            };
            sendJson(ws, cancelMsg);
            const toP = pvpPlayers.get(inv.toId);
            if (toP) sendJson(toP.ws, cancelMsg);
          }
        }
        return;
      }

      if (kind === 'party_response') {
        const inviteId = typeof msg.inviteId === 'string' ? msg.inviteId : '';
        const accept = Boolean(msg.accept);
        const inv = pendingPartyInvites.get(inviteId);
        if (!inv || inv.toId !== actor.id) return;
        clearTimeout(inv.timer);
        pendingPartyInvites.delete(inviteId);

        const inviter = pvpPlayers.get(inv.fromId);
        if (!inviter) {
          sendJson(ws, { type: 'pvp_error', message: 'El jugador que te invitó ya no está conectado.' });
          return;
        }
        if (!accept) {
          sendJson(inviter.ws, {
            type: 'party_declined',
            inviteId,
            byId: actor.id,
            byName: actor.name,
          });
          return;
        }
        if (playerPartyId.has(actor.id)) {
          sendJson(ws, { type: 'pvp_error', message: 'Ya perteneces a un grupo o alianza.' });
          return;
        }

        const existingPid = playerPartyId.get(inviter.id);
        let party = existingPid ? parties.get(existingPid) : undefined;
        if (party) {
          if (inv.isAlliance && !party.isAlliance) {
            party.isAlliance = true;
          }
          const maxMembers = party.isAlliance ? 30 : 7;
          if (party.memberIds.length >= maxMembers) {
            sendJson(ws, {
              type: 'pvp_error',
              message: party.isAlliance
                ? 'La alianza ya alcanzó el máximo de 30 jugadores.'
                : 'El grupo ya alcanzó el máximo de 7 jugadores.',
            });
            return;
          }
          party.memberIds.push(actor.id);
          playerPartyId.set(actor.id, party.partyId);
        } else {
          const partyId = `party_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
          party = {
            partyId,
            leaderId: inviter.id,
            isAlliance: inv.isAlliance,
            memberIds: [inviter.id, actor.id],
          };
          parties.set(partyId, party);
          playerPartyId.set(inviter.id, partyId);
          playerPartyId.set(actor.id, partyId);
        }
        broadcastPartyState(party);
        scheduleRosterBroadcast(true);
        return;
      }

      if (kind === 'party_promote_alliance') {
        const pid = playerPartyId.get(actor.id);
        const party = pid ? parties.get(pid) : undefined;
        if (!party) {
          sendJson(ws, { type: 'pvp_error', message: 'Debes estar en un grupo para formar una Alianza.' });
          return;
        }
        if (party.leaderId !== actor.id) {
          sendJson(ws, { type: 'pvp_error', message: 'Solo el líder puede convertir el grupo en Alianza.' });
          return;
        }
        const nextAlliance = typeof msg.isAlliance === 'boolean' ? msg.isAlliance : !party.isAlliance;
        if (!nextAlliance && party.memberIds.length > 7) {
          sendJson(ws, { type: 'pvp_error', message: 'No puedes volver a grupo normal con más de 7 miembros.' });
          return;
        }
        party.isAlliance = nextAlliance;
        broadcastPartyState(party);
        const sysMsg = {
          type: 'party_chat_msg',
          fromId: actor.id,
          fromName: 'Sistema',
          text: nextAlliance
            ? `${actor.name} convirtió el grupo en Alianza (hasta 30 miembros).`
            : `${actor.name} cambió la formación a Grupo estándar (7 miembros).`,
        };
        for (const mid of party.memberIds) {
          const m = pvpPlayers.get(mid);
          if (m) sendJson(m.ws, sysMsg);
        }
        scheduleRosterBroadcast(true);
        return;
      }

      if (kind === 'party_leave') {
        removePlayerFromParty(actor.id);
        return;
      }

      if (kind === 'party_kick') {
        const targetId = typeof msg.targetId === 'string' ? msg.targetId : '';
        const pid = playerPartyId.get(actor.id);
        if (!pid) return;
        const party = parties.get(pid);
        if (!party || party.leaderId !== actor.id || targetId === actor.id) return;
        if (!party.memberIds.includes(targetId)) return;
        removePlayerFromParty(targetId);
        return;
      }

      if (kind === 'party_chat') {
        const text = typeof msg.text === 'string' ? msg.text.trim().slice(0, 240) : '';
        if (!text) return;
        const pid = playerPartyId.get(actor.id);
        const party = pid ? parties.get(pid) : undefined;
        if (!party) {
          sendJson(ws, { type: 'pvp_error', message: 'No estás en ningún grupo.' });
          return;
        }
        const chatMsg = {
          type: 'party_chat_msg',
          fromId: actor.id,
          fromName: actor.name,
          text,
        };
        for (const mid of party.memberIds) {
          const m = pvpPlayers.get(mid);
          if (m) sendJson(m.ws, chatMsg);
        }
        return;
      }

      if (kind === 'party_kill_share') {
        const pid = playerPartyId.get(actor.id);
        const party = pid ? parties.get(pid) : undefined;
        if (!party) return;
        const mobName = typeof msg.mobName === 'string' ? msg.mobName.slice(0, 48) : 'Enemigo';
        const rawExp = Math.max(10, Math.min(250000, Math.round(Number(msg.expAmount) || 0)));
        if (rawExp <= 0) return;
        const nearbyAllies = party.memberIds
          .map((id) => pvpPlayers.get(id))
          .filter(
            (m): m is ServerPvpPlayer =>
              Boolean(m) &&
              m!.id !== actor.id &&
              m!.mapId === actor.mapId &&
              !m!.dead &&
              Math.hypot(m!.x - actor.x, m!.z - actor.z) <= 180
          );
        if (nearbyAllies.length === 0) return;
        const share = Math.max(10, Math.round((rawExp * 0.65) / Math.max(1, nearbyAllies.length)));
        for (const ally of nearbyAllies) {
          sendJson(ally.ws, {
            type: 'party_kill_xp',
            killerId: actor.id,
            killerName: actor.name,
            mobName,
            expShare: share,
          });
        }
        return;
      }

      if (kind === 'world_chat') {
        const text = typeof msg.text === 'string' ? msg.text.trim().slice(0, 240) : '';
        if (!text) return;
        const rawCh = typeof msg.channel === 'string' ? msg.channel : 'normal';
        const channel =
          rawCh === 'whisper' || rawCh === 'zona' || rawCh === 'intercambio'
            ? rawCh
            : 'normal';
        if (channel === 'whisper') {
          const targetId = typeof msg.targetId === 'string' ? msg.targetId : '';
          const target = pvpPlayers.get(targetId);
          if (!target) {
            sendJson(ws, { type: 'pvp_error', message: 'El destinatario del susurro no está conectado.' });
            return;
          }
          const payload = {
            type: 'world_chat_msg',
            fromId: actor.id,
            fromName: actor.name,
            faction: actor.faction,
            channel: 'whisper',
            targetId: target.id,
            targetName: target.name,
            text,
          };
          sendJson(ws, payload);
          if (target.id !== actor.id) sendJson(target.ws, payload);
        } else if (channel === 'intercambio') {
          // Trade chat reaches all online players (same faction/world)
          for (const p of pvpPlayers.values()) {
            if (p.id === actor.id) continue;
            if (p.faction !== actor.faction) continue;
            sendJson(p.ws, {
              type: 'world_chat_msg',
              fromId: actor.id,
              fromName: actor.name,
              faction: actor.faction,
              channel: 'intercambio',
              text,
            });
          }
        } else {
          broadcastMap(
            actor.mapId,
            {
              type: 'world_chat_msg',
              fromId: actor.id,
              fromName: actor.name,
              faction: actor.faction,
              channel,
              text,
            },
            actor.id
          );
        }
        return;
      }

      if (kind === 'player_emote') {
        const emote = typeof msg.emote === 'string' ? msg.emote.slice(0, 24) : '';
        if (!emote) return;
        broadcastMap(
          actor.mapId,
          {
            type: 'player_emote',
            id: actor.id,
            name: actor.name,
            emote,
          },
          actor.id
        );
        return;
      }

      if (kind === 'gm_notice') {
        const text = typeof msg.text === 'string' ? msg.text.trim().slice(0, 240) : '';
        if (!text) return;
        const global = msg.global !== false;
        const noticeMsg = {
          type: 'gm_notice',
          fromName: actor.name,
          text,
          global,
        };
        if (global) {
          for (const p of pvpPlayers.values()) {
            sendJson(p.ws, noticeMsg);
          }
        } else {
          broadcastMap(actor.mapId, noticeMsg);
        }
        return;
      }

      if (kind === 'gm_summon') {
        const targetName = typeof msg.targetName === 'string' ? msg.targetName.trim().toLowerCase() : '';
        const mapId = Math.max(0, Math.round(Number(msg.mapId) || actor.mapId));
        const x = Number.isFinite(Number(msg.x)) ? Number(msg.x) : actor.x;
        const z = Number.isFinite(Number(msg.z)) ? Number(msg.z) : actor.z;
        const target = [...pvpPlayers.values()].find((p) => p.name.toLowerCase() === targetName);
        if (!target) {
          sendJson(ws, { type: 'pvp_error', message: `Jugador '${msg.targetName ?? ''}' no encontrado en línea.` });
          return;
        }
        sendJson(target.ws, {
          type: 'gm_summon',
          fromName: actor.name,
          mapId,
          x,
          z,
        });
        return;
      }

      if (kind === 'gm_xcall') {
        const faction = msg.faction === 'furia' ? 'furia' : 'luz';
        const mapId = Math.max(0, Math.round(Number(msg.mapId) || actor.mapId));
        const x = Number.isFinite(Number(msg.x)) ? Number(msg.x) : actor.x;
        const z = Number.isFinite(Number(msg.z)) ? Number(msg.z) : actor.z;
        for (const p of pvpPlayers.values()) {
          if (p.id !== actor.id && p.faction === faction) {
            sendJson(p.ws, {
              type: 'gm_summon',
              fromName: actor.name,
              mapId,
              x,
              z,
            });
          }
        }
        return;
      }

      if (kind === 'gm_kick') {
        const targetName = typeof msg.targetName === 'string' ? msg.targetName.trim().toLowerCase() : '';
        const target = [...pvpPlayers.values()].find((p) => p.name.toLowerCase() === targetName);
        if (!target) {
          sendJson(ws, { type: 'pvp_error', message: `Jugador '${msg.targetName ?? ''}' no encontrado en línea.` });
          return;
        }
        sendJson(target.ws, {
          type: 'gm_notice',
          fromName: actor.name,
          text: `Has sido desconectado por el GM ${actor.name}.`,
          global: false,
        });
        target.ws.close();
        return;
      }
    });

    ws.on('close', () => {
      const pid = socketToPlayerId.get(ws);
      socketToPlayerId.delete(ws);
      if (pid) {
        const cur = pvpPlayers.get(pid);
        if (cur && cur.ws === ws) {
          removePvpPlayer(pid);
        }
      }
    });
  });

  function attachBridge(
    ws: WebSocket,
    tcpSocket: net.Socket | null,
    earlyChunks: Buffer[],
    connectErrorReason?: string
  ) {
    if (!tcpSocket || connectErrorReason) {
      if (ws.readyState === ws.OPEN) {
        ws.close(4002, (connectErrorReason || 'TCP connect failed').slice(0, 118));
      }
      return;
    }

    while (earlyChunks.length > 0 && ws.readyState === ws.OPEN) {
      const chunk = earlyChunks.shift();
      if (chunk) ws.send(chunk, { binary: true });
    }

    tcpSocket.on('data', (chunk: Buffer) => {
      if (ws.readyState === ws.OPEN) {
        ws.send(chunk, { binary: true });
      }
    });

    tcpSocket.on('error', (err: NodeJS.ErrnoException) => {
      const reason = `${err.code || 'TCP_ERR'}: ${err.message}`.slice(0, 118);
      if (ws.readyState === ws.OPEN) {
        ws.close(4002, reason);
      }
    });

    tcpSocket.on('close', () => {
      if (ws.readyState === ws.OPEN) {
        ws.close(1000, 'TCP closed');
      }
    });

    ws.on('message', (data: RawData) => {
      const buf = Array.isArray(data)
        ? Buffer.concat(data)
        : Buffer.isBuffer(data)
          ? data
          : Buffer.from(data);
      if (!tcpSocket.destroyed) {
        tcpSocket.write(buf);
      }
    });

    ws.on('close', () => {
      tcpSocket.destroy();
    });

    ws.on('error', () => {
      tcpSocket.destroy();
    });
  }

  server.on('upgrade', (req, socket, head) => {
    const pathname = (req.url || '').split('?')[0];
    if (pathname === '/api/pvp-ws') {
      pvpWss.handleUpgrade(req, socket, head, (ws) => {
        pvpWss.emit('connection', ws, req);
      });
      return;
    }
    if (pathname !== '/api/shaiya-ws') return;

    const url = new URL(req.url || '/api/shaiya-ws', `http://${req.headers.host || 'localhost'}`);
    const targetHost = sanitizeHost(url.searchParams.get('host'));
    const targetPort = sanitizePort(url.searchParams.get('port'), DEFAULT_LOGIN_PORT);

    const tcpSocket = new net.Socket();
    tcpSocket.setNoDelay(true);
    tcpSocket.setKeepAlive(true, 15000);

    const earlyChunks: Buffer[] = [];
    let upgraded = false;

    const finishUpgrade = (errReason?: string) => {
      if (upgraded) return;
      upgraded = true;
      clearTimeout(connectTimer);
      tcpSocket.removeAllListeners('timeout');
      if (errReason) {
        tcpSocket.destroy();
      }
      if (socket.destroyed) {
        tcpSocket.destroy();
        return;
      }
      wss.handleUpgrade(req, socket, head, (ws) => {
        attachBridge(ws, errReason ? null : tcpSocket, earlyChunks, errReason);
      });
    };

    const connectTimer = setTimeout(() => {
      finishUpgrade(`ETIMEDOUT: Tiempo agotado conectando a ${targetHost}:${targetPort}`);
    }, 4500);

    tcpSocket.on('data', (chunk: Buffer) => {
      if (!upgraded) earlyChunks.push(chunk);
    });

    tcpSocket.once('connect', () => {
      finishUpgrade();
    });

    tcpSocket.once('error', (err: NodeJS.ErrnoException) => {
      finishUpgrade(`${err.code || 'TCP_ERR'}: ${err.message}`);
    });

    tcpSocket.connect(targetPort, targetHost);
  });

  server.listen(PORT, '0.0.0.0', () => {
    console.log(
      `[Shaiya Server Bridge] http://0.0.0.0:${PORT} -> target ${DEFAULT_SHAIYA_HOST}:${DEFAULT_LOGIN_PORT}/${DEFAULT_GAME_PORT}`
    );
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
