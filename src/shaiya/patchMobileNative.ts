import { Capacitor, CapacitorHttp } from '@capacitor/core';

export interface NativePatchManifestEntry {
  name: string;
  relPath: string;
  size: number;
  mtime: number;
  source: 'remote';
}

export interface NativePatchManifestResponse {
  ok: boolean;
  host: string;
  remoteReachable: boolean;
  files: NativePatchManifestEntry[];
  error?: string;
}

const GLB_MAGIC_LE = 0x46546c67; // "glTF"
const SAFE_HOST_RE = /^[a-zA-Z0-9._:-]+$/;

export function isNativeApk(): boolean {
  try {
    return Boolean(Capacitor.isNativePlatform());
  } catch {
    return false;
  }
}

export function sanitizePatchHost(rawHost: string): string {
  const cleaned = String(rawHost || '').trim();
  if (!cleaned || !SAFE_HOST_RE.test(cleaned)) {
    return '100.100.143.4';
  }
  return cleaned;
}

/**
 * Allows filenames with spaces (e.g. "aliena santa .glb") while blocking
 * path traversal, directory separators, control chars, and invalid OS chars.
 */
export function isSafePatchFileName(name: string): boolean {
  if (typeof name !== 'string') return false;
  if (!name || name.trim().length === 0 || name.length > 180) return false;
  if (name === '.' || name === '..' || name.includes('..')) return false;
  if (name.includes('/') || name.includes('\\')) return false;
  if (/[<>:"|?*\x00-\x1f]/.test(name)) return false;
  return true;
}

/**
 * Allows either "<fileName>" or "glb/<fileName>".
 */
export function normalizeSafeRelPath(rawPath: string): string | null {
  if (typeof rawPath !== 'string') return null;
  const trimmed = rawPath.replace(/^\/+/, '').trim();
  if (!trimmed || trimmed.includes('..') || trimmed.includes('\\')) return null;
  const parts = trimmed.split('/').filter((p) => p.length > 0);
  if (parts.length === 1) {
    return isSafePatchFileName(parts[0]) ? parts[0] : null;
  }
  if (parts.length === 2 && parts[0].toLowerCase() === 'glb') {
    return isSafePatchFileName(parts[1]) ? `glb/${parts[1]}` : null;
  }
  return null;
}

export function extractPatchBasename(nameOrPath: string): string {
  const parts = String(nameOrPath || '').split(/[\\/]/);
  return parts[parts.length - 1] || '';
}

export function encodeRelPatchUrl(baseUrl: string, relPath: string): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const encodedSegments = relPath
    .split('/')
    .filter((seg) => seg.length > 0)
    .map((seg) => encodeURIComponent(seg));
  return `${cleanBase}/${encodedSegments.join('/')}`;
}

export function isValidGlbBuffer(buf: ArrayBuffer): boolean {
  if (!buf || buf.byteLength < 12) return false;
  const dv = new DataView(buf, 0, 4);
  return dv.getUint32(0, true) === GLB_MAGIC_LE;
}

export function decodeCapacitorBinary(data: unknown): ArrayBuffer | null {
  if (!data) return null;
  if (data instanceof ArrayBuffer) {
    return data;
  }
  if (ArrayBuffer.isView(data)) {
    const view = new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
    const out = new Uint8Array(view.byteLength);
    out.set(view);
    return out.buffer;
  }
  if (Array.isArray(data)) {
    const u8 = new Uint8Array(data.length);
    for (let i = 0; i < data.length; i++) {
      u8[i] = Number(data[i]) & 0xff;
    }
    return u8.buffer;
  }
  if (typeof data === 'string') {
    let b64 = data.trim();
    const commaIdx = b64.indexOf(',');
    if (b64.startsWith('data:') && commaIdx !== -1) {
      b64 = b64.slice(commaIdx + 1);
    }
    b64 = b64.replace(/[\r\n\s]+/g, '');
    if (!b64) return null;
    try {
      const binaryStr = atob(b64);
      const len = binaryStr.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binaryStr.charCodeAt(i);
      }
      return bytes.buffer;
    } catch {
      return null;
    }
  }
  return null;
}

interface ParsedApacheListing {
  files: string[];
  subdirs: string[];
}

function parseApacheDirectoryHtml(html: string, dirPrefix: string): ParsedApacheListing {
  const files = new Set<string>();
  const subdirs = new Set<string>();
  const hrefRe = /href=["']([^"'?#]+)["']/gi;
  let match: RegExpExecArray | null;

  while ((match = hrefRe.exec(html)) !== null) {
    let rawHref = match[1];
    if (!rawHref) continue;
    if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(rawHref)) continue; // external scheme

    if (rawHref.startsWith('/')) {
      if (!rawHref.startsWith(dirPrefix)) {
        continue; // parent directory or outside scope
      }
      rawHref = rawHref.slice(dirPrefix.length);
    }

    if (!rawHref || rawHref === '.' || rawHref === './' || rawHref.startsWith('..')) {
      continue;
    }

    const isDir = rawHref.endsWith('/');
    const trimmed = isDir ? rawHref.slice(0, -1) : rawHref;
    if (!trimmed || trimmed.includes('/')) continue;

    let decoded = trimmed;
    try {
      decoded = decodeURIComponent(trimmed);
    } catch {
      // keep raw
    }

    if (isDir) {
      if (decoded.toLowerCase() === 'glb') {
        subdirs.add('glb');
      }
      continue;
    }

    if (isSafePatchFileName(decoded) && /\.glb$/i.test(decoded)) {
      files.add(decoded);
    }
  }

  return {
    files: Array.from(files),
    subdirs: Array.from(subdirs),
  };
}

function getHeaderCaseInsensitive(headers: Record<string, string> | undefined, target: string): string | undefined {
  if (!headers) return undefined;
  const lower = target.toLowerCase();
  for (const [k, v] of Object.entries(headers)) {
    if (k.toLowerCase() === lower) return v;
  }
  return undefined;
}

async function fetchNativeHeadMeta(url: string): Promise<{ size: number; mtime: number }> {
  try {
    const res = await CapacitorHttp.request({
      url,
      method: 'HEAD',
      connectTimeout: 3000,
      readTimeout: 4000,
    });
    if (res.status >= 200 && res.status < 300) {
      const lenStr = getHeaderCaseInsensitive(res.headers, 'content-length');
      const lmStr = getHeaderCaseInsensitive(res.headers, 'last-modified');
      return {
        size: lenStr ? Number(lenStr) || 0 : 0,
        mtime: lmStr ? Date.parse(lmStr) || 0 : 0,
      };
    }
  } catch {
    // keep defaults
  }
  return { size: 0, mtime: 0 };
}

async function scanNativeApacheDir(
  baseUrl: string,
  subDir: '' | 'glb'
): Promise<{ reachable: boolean; entries: Array<{ name: string; relPath: string }>; hasGlbSubdir: boolean }> {
  const dirPrefix = subDir ? `/shaiya/patch_mobile/${subDir}/` : '/shaiya/patch_mobile/';
  const targetUrl = subDir ? `${baseUrl}/${subDir}/` : `${baseUrl}/`;
  try {
    const res = await CapacitorHttp.get({
      url: targetUrl,
      responseType: 'text',
      connectTimeout: 5000,
      readTimeout: 8000,
    });
    if (res.status < 200 || res.status >= 300 || typeof res.data !== 'string') {
      return { reachable: false, entries: [], hasGlbSubdir: false };
    }
    const parsed = parseApacheDirectoryHtml(res.data, dirPrefix);
    return {
      reachable: true,
      hasGlbSubdir: parsed.subdirs.includes('glb'),
      entries: parsed.files.map((name) => ({
        name,
        relPath: subDir ? `${subDir}/${name}` : name,
      })),
    };
  } catch {
    return { reachable: false, entries: [], hasGlbSubdir: false };
  }
}

export async function fetchNativePatchManifest(rawHost: string): Promise<NativePatchManifestResponse> {
  const host = sanitizePatchHost(rawHost);
  const baseUrl = `http://${host}/shaiya/patch_mobile`;
  const byRelPath = new Map<string, NativePatchManifestEntry>();
  let remoteReachable = false;

  // 1. Optional manifest.json support
  try {
    const mRes = await CapacitorHttp.get({
      url: `${baseUrl}/manifest.json`,
      responseType: 'json',
      connectTimeout: 4000,
      readTimeout: 6000,
    });
    if (mRes.status >= 200 && mRes.status < 300 && mRes.data) {
      const parsed =
        typeof mRes.data === 'string'
          ? (JSON.parse(mRes.data) as { files?: Array<{ name?: string; relPath?: string; size?: number; mtime?: number }> })
          : (mRes.data as { files?: Array<{ name?: string; relPath?: string; size?: number; mtime?: number }> });
      if (Array.isArray(parsed?.files)) {
        remoteReachable = true;
        for (const f of parsed.files) {
          const candidate = typeof f.relPath === 'string' ? f.relPath : typeof f.name === 'string' ? f.name : '';
          const relPath = normalizeSafeRelPath(candidate);
          if (!relPath || !/\.glb$/i.test(relPath)) continue;
          const name = extractPatchBasename(relPath);
          byRelPath.set(relPath, {
            name,
            relPath,
            size: Number(f.size) || 0,
            mtime: Number(f.mtime) || 0,
            source: 'remote',
          });
        }
      }
    }
  } catch {
    // fall through to Apache directory listing
  }

  // 2. Scan Apache directory listing on patch_mobile/ and patch_mobile/glb/
  const [rootScan, glbScan] = await Promise.all([
    scanNativeApacheDir(baseUrl, ''),
    scanNativeApacheDir(baseUrl, 'glb'),
  ]);

  if (rootScan.reachable || glbScan.reachable) {
    remoteReachable = true;
  }

  const discovered: Array<{ name: string; relPath: string }> = [];
  for (const item of [...rootScan.entries, ...glbScan.entries]) {
    if (!byRelPath.has(item.relPath)) {
      discovered.push(item);
    }
  }

  const capped = discovered.slice(0, 256);
  const CONCURRENCY = 6;
  for (let i = 0; i < capped.length; i += CONCURRENCY) {
    const batch = capped.slice(i, i + CONCURRENCY);
    await Promise.all(
      batch.map(async (item) => {
        const meta = await fetchNativeHeadMeta(encodeRelPatchUrl(baseUrl, item.relPath));
        byRelPath.set(item.relPath, {
          name: item.name,
          relPath: item.relPath,
          size: meta.size,
          mtime: meta.mtime,
          source: 'remote',
        });
      })
    );
  }

  const files = Array.from(byRelPath.values()).sort((a, b) => a.name.localeCompare(b.name));
  if (!remoteReachable && files.length === 0) {
    return {
      ok: false,
      host,
      remoteReachable: false,
      files: [],
      error: `No se pudo conectar a http://${host}/shaiya/patch_mobile/`,
    };
  }

  return {
    ok: true,
    host,
    remoteReachable,
    files,
  };
}

export async function downloadNativePatchGlb(
  rawHost: string,
  fileNameOrPath: string,
  explicitRelPath?: string
): Promise<ArrayBuffer | null> {
  const host = sanitizePatchHost(rawHost);
  const baseUrl = `http://${host}/shaiya/patch_mobile`;
  const cleanName = extractPatchBasename(fileNameOrPath);
  if (!isSafePatchFileName(cleanName)) return null;

  const candidates: string[] = [];
  const pushCandidate = (raw: string | undefined) => {
    if (!raw) return;
    const norm = normalizeSafeRelPath(raw);
    if (norm && !candidates.includes(norm)) {
      candidates.push(norm);
    }
  };

  pushCandidate(explicitRelPath);
  pushCandidate(fileNameOrPath);
  pushCandidate(`glb/${cleanName}`);
  pushCandidate(cleanName);

  for (const relPath of candidates) {
    try {
      const url = encodeRelPatchUrl(baseUrl, relPath);
      const res = await CapacitorHttp.get({
        url,
        responseType: 'arraybuffer',
        connectTimeout: 8000,
        readTimeout: 30000,
      });
      if (res.status < 200 || res.status >= 300) continue;
      const buf = decodeCapacitorBinary(res.data);
      if (buf && isValidGlbBuffer(buf)) {
        return buf;
      }
    } catch {
      // try next candidate path
    }
  }

  return null;
}
