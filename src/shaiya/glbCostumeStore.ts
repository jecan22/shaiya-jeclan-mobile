import { CapacitorHttp } from '@capacitor/core';
import { loadShaiyaEndpoint, resolveRelayHttpBaseUrl } from '../net/shaiyaConfig';
import { CustomGlbCostumeEntry, CustomGlbCostumeMeta } from '../types/shaiya';
import {
  decodeCapacitorBinary,
  downloadNativePatchGlb,
  isNativeApk,
  isValidGlbBuffer,
} from './patchMobileNative';

const DB_NAME = 'shaiya_custom_glb_costumes_v1';
const DB_VERSION = 1;
const STORE_NAME = 'costumes';
const ACTIVE_KEY = 'shaiya_active_custom_glb_id_v1';

const memoryBufferCache = new Map<string, ArrayBuffer>();

function stripBuffer(entry: CustomGlbCostumeEntry): CustomGlbCostumeMeta {
  const { buffer: _buf, ...meta } = entry;
  return meta;
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB no disponible en este navegador.'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('No se pudo abrir almacenamiento local de trajes GLB.'));
  });
}

export function getActiveCustomGlbId(): string | null {
  try {
    return localStorage.getItem(ACTIVE_KEY);
  } catch {
    return null;
  }
}

export function setActiveCustomGlbId(id: string | null): void {
  try {
    if (id) {
      localStorage.setItem(ACTIVE_KEY, id);
    } else {
      localStorage.removeItem(ACTIVE_KEY);
    }
  } catch {
    // ignore storage quota errors
  }
}

export async function listCustomGlbCostumes(): Promise<CustomGlbCostumeMeta[]> {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => {
        const rows = (req.result as CustomGlbCostumeEntry[] | undefined) ?? [];
        const MIGRATION_KEY = 'shaiya_glb_hidehead_default_v1';
        const LIGHT_MIGRATION_KEY = 'shaiya_glb_light_default_v2';
        let needsMigration = false;
        let needsLightMigration = false;
        try {
          needsMigration = typeof localStorage !== 'undefined' && !localStorage.getItem(MIGRATION_KEY);
          needsLightMigration = typeof localStorage !== 'undefined' && !localStorage.getItem(LIGHT_MIGRATION_KEY);
        } catch {
          needsMigration = false;
          needsLightMigration = false;
        }
        const migratedRows: CustomGlbCostumeEntry[] = [];
        for (const r of rows) {
          let dirty = false;
          if (needsMigration && r.hideHead === false) {
            r.hideHead = true;
            dirty = true;
          }
          if (
            needsLightMigration &&
            (r.faceLightIntensity === undefined || r.faceLightIntensity === 0) &&
            (r.glbBrightness === undefined || r.glbBrightness === 1)
          ) {
            r.faceLightIntensity = 1;
            r.glbBrightness = 1.5;
            dirty = true;
          }
          if (dirty) {
            migratedRows.push(r);
          }
          if (r.buffer) memoryBufferCache.set(r.id, r.buffer);
        }
        if (needsMigration) {
          try {
            localStorage.setItem(MIGRATION_KEY, '1');
          } catch {
            // ignore
          }
        }
        if (needsLightMigration) {
          try {
            localStorage.setItem(LIGHT_MIGRATION_KEY, '1');
          } catch {
            // ignore
          }
        }
        if ((needsMigration || needsLightMigration) && migratedRows.length > 0) {
          try {
            const wtx = db.transaction(STORE_NAME, 'readwrite');
            const wstore = wtx.objectStore(STORE_NAME);
            for (const mr of migratedRows) {
              wstore.put(mr);
            }
          } catch {
            // ignore write migration errors
          }
        }
        const metas = rows
          .map(stripBuffer)
          .sort((a, b) => b.createdAt - a.createdAt);
        resolve(metas);
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function getCustomGlbBuffer(id: string): Promise<ArrayBuffer | null> {
  const cached = memoryBufferCache.get(id);
  if (cached) return cached;
  try {
    const db = await openDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(id);
      req.onsuccess = () => {
        const entry = req.result as CustomGlbCostumeEntry | undefined;
        if (entry?.buffer) {
          memoryBufferCache.set(id, entry.buffer);
          resolve(entry.buffer);
        } else {
          resolve(null);
        }
      };
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

function cleanDisplayName(fileName: string): string {
  return fileName
    .replace(/\.(glb|gltf)$/i, '')
    .replace(/[_-]+/g, ' ')
    .trim()
    .slice(0, 36) || 'Traje GLB';
}

function validateGlbMagic(buf: ArrayBuffer, fileName: string): void {
  if (buf.byteLength < 12) {
    throw new Error(`El archivo "${fileName}" está vacío o corrupto.`);
  }
  const lower = fileName.toLowerCase();
  if (lower.endsWith('.glb')) {
    const dv = new DataView(buf, 0, 12);
    const magic = dv.getUint32(0, true);
    // 'glTF' ASCII little-endian = 0x46546C67
    if (magic !== 0x46546c67) {
      throw new Error(`"${fileName}" no tiene cabecera binaria .GLB válida.`);
    }
  }
}

export async function saveCustomGlbFile(file: File): Promise<CustomGlbCostumeMeta> {
  const buffer = await file.arrayBuffer();
  validateGlbMagic(buffer, file.name);
  const id = `glb_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const entry: CustomGlbCostumeEntry = {
    id,
    name: cleanDisplayName(file.name),
    fileName: file.name,
    sizeBytes: buffer.byteLength,
    scale: 1,
    offsetY: 0,
    rotYDeg: 0,
    rigMode: 'auto',
    hideBaseArmor: true,
    hideHead: true,
    weaponOffsetX: 0,
    weaponOffsetY: 0,
    weaponOffsetZ: 0,
    weaponRotX: 0,
    weaponRotY: 0,
    weaponRotZ: 0,
    weaponScale: 1,
    swapWeaponHand: false,
    shieldOffsetX: 0,
    shieldOffsetY: 0,
    shieldOffsetZ: 0,
    shieldRotX: 0,
    shieldRotY: 0,
    shieldRotZ: 0,
    shieldScale: 1,
    wingsOffsetX: 0,
    wingsOffsetY: 0,
    wingsOffsetZ: 0,
    wingsRotX: 0,
    wingsRotY: 0,
    wingsRotZ: 0,
    wingsScale: 1,
    faceLightIntensity: 1,
    faceLightY: 0,
    faceLightZ: -0.8,
    glbBrightness: 1.5,
    glbContrast: 1,
    glbSaturation: 1,
    glbColorHex: '#ffffff',
    createdAt: Date.now(),
    buffer,
  };
  memoryBufferCache.set(id, buffer);
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(entry);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error('Error guardando archivo .GLB en navegador.'));
  });
  return stripBuffer(entry);
}

export async function updateCustomGlbMeta(
  id: string,
  patch: Partial<Omit<CustomGlbCostumeMeta, 'id' | 'fileName' | 'sizeBytes' | 'createdAt'>>
): Promise<CustomGlbCostumeMeta | null> {
  const db = await openDb();
  return await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const getReq = store.get(id);
    getReq.onsuccess = () => {
      const existing = getReq.result as CustomGlbCostumeEntry | undefined;
      if (!existing) {
        resolve(null);
        return;
      }
      const updated: CustomGlbCostumeEntry = { ...existing, ...patch };
      store.put(updated);
      tx.oncomplete = () => resolve(stripBuffer(updated));
    };
    getReq.onerror = () => reject(getReq.error);
  });
}

export async function deleteCustomGlbCostume(id: string): Promise<void> {
  memoryBufferCache.delete(id);
  if (getActiveCustomGlbId() === id) {
    setActiveCustomGlbId(null);
  }
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function upsertPatchGlbBuffer(params: {
  id: string;
  fileName: string;
  buffer: ArrayBuffer;
  name?: string;
}): Promise<CustomGlbCostumeMeta> {
  validateGlbMagic(params.buffer, params.fileName);
  const db = await openDb();
  memoryBufferCache.set(params.id, params.buffer);
  return await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const getReq = store.get(params.id);
    getReq.onsuccess = () => {
      const existing = getReq.result as CustomGlbCostumeEntry | undefined;
      const entry: CustomGlbCostumeEntry = existing
        ? {
            ...existing,
            fileName: params.fileName,
            sizeBytes: params.buffer.byteLength,
            buffer: params.buffer,
          }
        : {
            id: params.id,
            name: params.name || cleanDisplayName(params.fileName),
            fileName: params.fileName,
            sizeBytes: params.buffer.byteLength,
            scale: 1,
            offsetY: 0,
            rotYDeg: 0,
            rigMode: 'auto',
            hideBaseArmor: true,
            hideHead: true,
            weaponOffsetX: 0,
            weaponOffsetY: 0,
            weaponOffsetZ: 0,
            weaponRotX: 0,
            weaponRotY: 0,
            weaponRotZ: 0,
            weaponScale: 1,
            swapWeaponHand: false,
            shieldOffsetX: 0,
            shieldOffsetY: 0,
            shieldOffsetZ: 0,
            shieldRotX: 0,
            shieldRotY: 0,
            shieldRotZ: 0,
            shieldScale: 1,
            wingsOffsetX: 0,
            wingsOffsetY: 0,
            wingsOffsetZ: 0,
            wingsRotX: 0,
            wingsRotY: 0,
            wingsRotZ: 0,
            wingsScale: 1,
            faceLightIntensity: 1,
            faceLightY: 0,
            faceLightZ: -0.8,
            glbBrightness: 1.5,
            glbContrast: 1,
            glbSaturation: 1,
            glbColorHex: '#ffffff',
            createdAt: Date.now(),
            buffer: params.buffer,
          };
      store.put(entry);
      tx.oncomplete = () => resolve(stripBuffer(entry));
    };
    getReq.onerror = () => reject(getReq.error);
  });
}

const publishedShareKeys = new Map<string, string>();
const inFlightPublish = new Map<string, Promise<string | null>>();

function publishFingerprint(meta: CustomGlbCostumeMeta): string {
  return `${meta.id}:${meta.sizeBytes}:${meta.fileName}`;
}

export function getPublishedGlbShareKey(meta: CustomGlbCostumeMeta | null | undefined): string | undefined {
  if (!meta) return undefined;
  return meta.shareKey || publishedShareKeys.get(publishFingerprint(meta));
}

export function attachPublishedGlbShareKey(meta: CustomGlbCostumeMeta | null | undefined): CustomGlbCostumeMeta | null {
  if (!meta) return null;
  const shareKey = getPublishedGlbShareKey(meta);
  if (shareKey && meta.shareKey !== shareKey) {
    return { ...meta, shareKey };
  }
  return meta;
}

function buildGlbShareEndpoint(pathAndQuery: string): string {
  if (isNativeApk()) {
    return `${resolveRelayHttpBaseUrl()}${pathAndQuery}`;
  }
  return pathAndQuery;
}

async function fetchGlbBinary(url: string): Promise<ArrayBuffer | null> {
  if (isNativeApk()) {
    try {
      const res = await CapacitorHttp.get({
        url,
        responseType: 'arraybuffer',
        connectTimeout: 8000,
        readTimeout: 30000,
      });
      if (res.status < 200 || res.status >= 300) return null;
      const buf = decodeCapacitorBinary(res.data);
      return buf && isValidGlbBuffer(buf) ? buf : null;
    } catch {
      return null;
    }
  }
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const buf = await res.arrayBuffer();
    return isValidGlbBuffer(buf) ? buf : null;
  } catch {
    return null;
  }
}

export async function publishSharedGlbBuffer(
  meta: CustomGlbCostumeMeta,
  explicitBuffer?: ArrayBuffer
): Promise<string | null> {
  const fp = publishFingerprint(meta);
  const existingKey = meta.shareKey || publishedShareKeys.get(fp);
  if (existingKey && !explicitBuffer) {
    return existingKey;
  }
  const active = inFlightPublish.get(fp);
  if (active && !explicitBuffer) {
    return active;
  }

  const task = (async (): Promise<string | null> => {
    try {
      const buf = explicitBuffer ?? (await getCustomGlbBuffer(meta.id));
      if (!buf || !isValidGlbBuffer(buf)) return null;
      const qs = `?fileName=${encodeURIComponent(meta.fileName || 'custom_outfit.glb')}`;
      const url = buildGlbShareEndpoint(`/api/glb-share${qs}`);
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/octet-stream',
          'x-glb-meta': encodeURIComponent(
            JSON.stringify({ id: meta.id, fileName: meta.fileName, name: meta.name })
          ),
        },
        body: buf,
      });
      if (!res.ok) return null;
      const json = (await res.json()) as { ok?: boolean; shareKey?: string };
      if (json?.ok && typeof json.shareKey === 'string' && json.shareKey.trim()) {
        const key = json.shareKey.trim();
        publishedShareKeys.set(fp, key);
        memoryBufferCache.set(`share:${key}`, buf);
        return key;
      }
      return null;
    } catch {
      return null;
    } finally {
      inFlightPublish.delete(fp);
    }
  })();

  if (!explicitBuffer) {
    inFlightPublish.set(fp, task);
  }
  return task;
}

export async function ensureSharedGlbBuffer(
  meta: CustomGlbCostumeMeta,
  hostHint?: string
): Promise<ArrayBuffer | null> {
  if (meta.shareKey) {
    const byShare = memoryBufferCache.get(`share:${meta.shareKey}`);
    if (byShare && isValidGlbBuffer(byShare)) return byShare;
  }

  const local = await getCustomGlbBuffer(meta.id);
  if (local && isValidGlbBuffer(local)) return local;

  const remember = (buf: ArrayBuffer): ArrayBuffer => {
    memoryBufferCache.set(meta.id, buf);
    if (meta.shareKey) {
      memoryBufferCache.set(`share:${meta.shareKey}`, buf);
    }
    return buf;
  };

  // 1. Prefer the relay server shareKey endpoint (works on both web and native APK)
  if (meta.shareKey) {
    const shareUrl = buildGlbShareEndpoint(`/api/glb-share/${encodeURIComponent(meta.shareKey)}`);
    const sharedBuf = await fetchGlbBinary(shareUrl);
    if (sharedBuf) return remember(sharedBuf);
  }

  const host = (hostHint || loadShaiyaEndpoint().host || '').trim() || '100.100.143.4';

  // 2. Fallback to the patch server HTTP directory
  if (isNativeApk()) {
    if (meta.fileName || meta.patchFileName) {
      const buf = await downloadNativePatchGlb(
        host,
        meta.patchFileName || meta.fileName,
        meta.patchFileName
      );
      if (buf && isValidGlbBuffer(buf)) return remember(buf);
    }
    return null;
  }

  const candidates: string[] = [];
  const pushRel = (raw?: string) => {
    if (!raw) return;
    const norm = raw.replace(/\\/g, '/').replace(/^\/+/, '').trim();
    if (!norm || norm.includes('..') || candidates.includes(norm)) return;
    candidates.push(norm);
  };
  pushRel(meta.patchFileName);
  pushRel(meta.fileName ? `glb/${meta.fileName}` : undefined);
  pushRel(meta.fileName);

  for (const rel of candidates) {
    const qs = new URLSearchParams({ file: rel, host }).toString();
    const buf = await fetchGlbBinary(`/api/patch-mobile/file?${qs}`);
    if (buf) return remember(buf);
  }

  return null;
}
