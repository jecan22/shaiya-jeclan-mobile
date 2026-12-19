import { loadShaiyaEndpoint } from '../net/shaiyaConfig';
import { getCustomGlbBuffer, upsertPatchGlbBuffer } from './glbCostumeStore';
import {
  downloadNativePatchGlb,
  extractPatchBasename,
  fetchNativePatchManifest,
  isNativeApk,
} from './patchMobileNative';

export interface PatchMobileFileEntry {
  name: string;
  relPath?: string;
  size: number;
  mtime: number;
  source?: 'remote' | 'local';
}

export interface PatchMobileSyncResult {
  ok: boolean;
  host: string;
  remoteReachable: boolean;
  totalFiles: number;
  updatedFiles: string[];
  glbUpdated: string[];
  assetUpdated: string[];
  error?: string;
}

const PATCH_STATE_KEY = 'shaiya_patch_mobile_manifest_v1';

export function buildPatchGlbId(fileNameOrPath: string): string {
  const cleanName = extractPatchBasename(fileNameOrPath);
  return `patch_${cleanName.replace(/[^a-zA-Z0-9._-]/g, '_').toLowerCase()}`;
}

function loadCachedVersions(host: string): Record<string, string> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(`${PATCH_STATE_KEY}:${host}`);
    return raw ? (JSON.parse(raw) as Record<string, string>) : {};
  } catch {
    return {};
  }
}

function saveCachedVersions(host: string, data: Record<string, string>): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(`${PATCH_STATE_KEY}:${host}`, JSON.stringify(data));
  } catch {
    // ignore storage quota errors
  }
}

export async function syncPatchMobileFromServer(
  explicitHost?: string,
  onProgress?: (label: string, pct: number) => void
): Promise<PatchMobileSyncResult> {
  const host = (explicitHost || loadShaiyaEndpoint().host || '').trim() || '127.0.0.1';
  const nativeMode = isNativeApk();

  try {
    onProgress?.(`Conectando a patch_mobile (${host})...`, 5);

    let remoteReachable = false;
    let rawFiles: PatchMobileFileEntry[] = [];

    if (nativeMode) {
      const nativeMan = await fetchNativePatchManifest(host);
      if (!nativeMan.ok) {
        throw new Error(nativeMan.error || `Error conectando a http://${host}/shaiya/patch_mobile/`);
      }
      remoteReachable = nativeMan.remoteReachable;
      rawFiles = nativeMan.files;
    } else {
      const manRes = await fetch(`/api/patch-mobile/manifest?host=${encodeURIComponent(host)}`);
      if (!manRes.ok) {
        throw new Error(`HTTP ${manRes.status}`);
      }
      const manText = await manRes.text();
      let manData: {
        ok: boolean;
        host?: string;
        remoteReachable?: boolean;
        files?: PatchMobileFileEntry[];
        error?: string;
      };
      try {
        manData = JSON.parse(manText);
      } catch {
        throw new Error(`Respuesta no válida del servidor (no es JSON): ${manText.substring(0, 80)}`);
      }
      if (!manData.ok) {
        throw new Error(manData.error || 'Error leyendo patch_mobile');
      }
      remoteReachable = Boolean(manData.remoteReachable);
      rawFiles = Array.isArray(manData.files) ? manData.files : [];
    }

    const files = rawFiles.map((f) => {
      const cleanName = extractPatchBasename(f.name);
      return {
        ...f,
        name: cleanName,
        relPath: f.relPath || f.name,
      };
    });

    const prevVersions = loadCachedVersions(host);
    const nextVersions: Record<string, string> = { ...prevVersions };
    const updatedFiles: string[] = [];
    const glbUpdated: string[] = [];
    const assetUpdated: string[] = [];

    let cache: Cache | null = null;
    if (!nativeMode && typeof caches !== 'undefined') {
      try {
        cache = await caches.open('shaiya-patch-mobile-v1');
      } catch {
        cache = null;
      }
    }

    const missingGlbIds = new Set<string>();
    await Promise.all(
      files.map(async (f) => {
        if (!/\.glb$/i.test(f.name)) return;
        const id = buildPatchGlbId(f.name);
        const existingBuf = await getCustomGlbBuffer(id);
        if (!existingBuf || existingBuf.byteLength < 12) {
          missingGlbIds.add(id);
        }
      })
    );

    const toDownload = files.filter((f) => {
      if (nativeMode && !/\.glb$/i.test(f.name)) {
        return false;
      }
      const verKey = f.relPath || f.name;
      const sig = `${f.size}:${f.mtime}`;
      const recordedSig = prevVersions[verKey] ?? prevVersions[f.name];
      if (/\.glb$/i.test(f.name) && missingGlbIds.has(buildPatchGlbId(f.name))) {
        return true;
      }
      return recordedSig !== sig || f.size === 0;
    });

    if (toDownload.length === 0) {
      onProgress?.('Cliente actualizado (sin cambios)', 100);
      return {
        ok: true,
        host,
        remoteReachable,
        totalFiles: files.length,
        updatedFiles: [],
        glbUpdated: [],
        assetUpdated: [],
      };
    }

    for (let i = 0; i < toDownload.length; i++) {
      const f = toDownload[i];
      const pct = Math.round(((i + 1) / toDownload.length) * 95);
      onProgress?.(`Actualizando ${f.name} (${i + 1}/${toDownload.length})...`, pct);
      try {
        let buf: ArrayBuffer | null = null;
        let contentType = 'application/octet-stream';

        if (nativeMode) {
          buf = await downloadNativePatchGlb(host, f.name, f.relPath);
          contentType = 'model/gltf-binary';
        } else {
          const relQs = f.relPath && f.relPath !== f.name ? `&relPath=${encodeURIComponent(f.relPath)}` : '';
          const fUrl = `/api/patch-mobile/file/${encodeURIComponent(f.name)}?host=${encodeURIComponent(host)}${relQs}`;
          const fRes = await fetch(fUrl);
          if (!fRes.ok) continue;
          buf = await fRes.arrayBuffer();
          contentType = fRes.headers.get('content-type') || contentType;
        }

        if (!buf || buf.byteLength < 4) continue;

        if (/\.glb$/i.test(f.name)) {
          const id = buildPatchGlbId(f.name);
          await upsertPatchGlbBuffer({
            id,
            fileName: f.name,
            buffer: buf,
          });
          glbUpdated.push(f.name);
        } else {
          if (cache) {
            try {
              const resp = new Response(buf, {
                headers: {
                  'Content-Type': contentType,
                },
              });
              await cache.put(`/shaiya/${f.name}`, resp.clone());
              await cache.put(`/patch_mobile/${f.name}`, resp);
            } catch {
              // ignore cache API error
            }
          }
          assetUpdated.push(f.name);
        }
        const verKey = f.relPath || f.name;
        updatedFiles.push(f.name);
        nextVersions[verKey] = `${f.size || buf.byteLength}:${f.mtime}`;
      } catch {
        // continue downloading remaining patch files
      }
    }

    saveCachedVersions(host, nextVersions);
    onProgress?.(
      updatedFiles.length > 0
        ? `Actualizados ${updatedFiles.length} archivos (${glbUpdated.length} GLB)`
        : 'Actualización completada',
      100
    );

    return {
      ok: true,
      host,
      remoteReachable,
      totalFiles: files.length,
      updatedFiles,
      glbUpdated,
      assetUpdated,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Error de actualización';
    onProgress?.(msg, 0);
    return {
      ok: false,
      host,
      remoteReachable: false,
      totalFiles: 0,
      updatedFiles: [],
      glbUpdated: [],
      assetUpdated: [],
      error: msg,
    };
  }
}
