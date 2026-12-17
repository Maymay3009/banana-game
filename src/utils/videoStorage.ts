export type CustomVideoSource =
  | {
      kind: 'file';
      stageId: number;
      fileName: string;
      mimeType: string;
      blob: Blob;
      updatedAt: number;
      persisted: boolean;
    }
  | {
      kind: 'url';
      stageId: number;
      url: string;
      updatedAt: number;
    };

export interface ParsedVideoPlayback {
  mode: 'video' | 'iframe';
  src: string;
}

const DB_NAME = 'banana_honey_adventure_videos';
const STORE_NAME = 'cutscenes';
const DB_VERSION = 1;
const URL_STORAGE_KEY = 'banana_honey_cutscene_urls_v1';

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB not supported'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'stageId' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('IndexedDB open error'));
    request.onblocked = () => reject(new Error('IndexedDB blocked'));
  });
}

export async function saveStageVideoFile(
  stageId: number,
  file: File
): Promise<CustomVideoSource> {
  const mimeType = file.type || 'video/mp4';
  const safeBlob = file.slice(0, file.size, mimeType);
  const baseEntry = {
    stageId,
    fileName: file.name,
    mimeType,
    blob: safeBlob,
    updatedAt: Date.now(),
  };

  // Clear any saved URL for this stage when switching to a file
  removeStageVideoUrl(stageId);

  let persisted = false;
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(baseEntry);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error || new Error('Transaction aborted'));
    });
    db.close();
    persisted = true;
  } catch {
    // Still works in memory for the active session even if IndexedDB is blocked in iframe
    persisted = false;
  }

  return {
    kind: 'file',
    ...baseEntry,
    persisted,
  };
}

function readStoredUrls(): Record<number, string> {
  try {
    const raw = localStorage.getItem(URL_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<number, string>;
  } catch {
    return {};
  }
}

function writeStoredUrls(map: Record<number, string>) {
  try {
    localStorage.setItem(URL_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage restriction
  }
}

function removeStageVideoUrl(stageId: number) {
  const map = readStoredUrls();
  if (map[stageId] !== undefined) {
    delete map[stageId];
    writeStoredUrls(map);
  }
}

export async function saveStageVideoUrl(
  stageId: number,
  url: string
): Promise<CustomVideoSource> {
  const trimmed = url.trim();
  const map = readStoredUrls();
  map[stageId] = trimmed;
  writeStoredUrls(map);

  // Also clear file from IndexedDB if one existed
  try {
    const db = await openDB();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(stageId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
    db.close();
  } catch {
    // ignore
  }

  return {
    kind: 'url',
    stageId,
    url: trimmed,
    updatedAt: Date.now(),
  };
}

export async function deleteStageVideo(stageId: number): Promise<void> {
  removeStageVideoUrl(stageId);
  try {
    const db = await openDB();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(stageId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
    db.close();
  } catch {
    // ignore
  }
}

export async function getAllStageVideos(): Promise<Record<number, CustomVideoSource>> {
  const result: Record<number, CustomVideoSource> = {};

  // 1. Load URLs from localStorage
  const urls = readStoredUrls();
  for (const [idStr, url] of Object.entries(urls)) {
    if (url) {
      const id = Number(idStr);
      result[id] = {
        kind: 'url',
        stageId: id,
        url,
        updatedAt: Date.now(),
      };
    }
  }

  // 2. Load file blobs from IndexedDB
  try {
    const db = await openDB();
    const rows = await new Promise<
      Array<{
        stageId: number;
        fileName: string;
        mimeType: string;
        blob: Blob;
        updatedAt: number;
      }>
    >((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
    db.close();

    for (const item of rows) {
      if (item && item.blob) {
        result[item.stageId] = {
          kind: 'file',
          stageId: item.stageId,
          fileName: item.fileName,
          mimeType: item.mimeType,
          blob: item.blob,
          updatedAt: item.updatedAt,
          persisted: true,
        };
      }
    }
  } catch {
    // Fallback to URLs only if IndexedDB is unavailable
  }

  return result;
}

export function parseVideoPlayback(
  source: CustomVideoSource,
  objectUrl?: string
): ParsedVideoPlayback | null {
  if (source.kind === 'file') {
    if (!objectUrl) return null;
    return { mode: 'video', src: objectUrl };
  }

  const raw = source.url.trim();
  if (!raw) return null;

  // YouTube
  const ytMatch =
    raw.match(/youtube\.com\/watch\?v=([A-Za-z0-9_-]+)/i) ||
    raw.match(/youtu\.be\/([A-Za-z0-9_-]+)/i) ||
    raw.match(/youtube\.com\/shorts\/([A-Za-z0-9_-]+)/i) ||
    raw.match(/youtube\.com\/embed\/([A-Za-z0-9_-]+)/i);
  if (ytMatch) {
    return {
      mode: 'iframe',
      src: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0`,
    };
  }

  // Google Drive
  const driveMatch =
    raw.match(/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/i) ||
    raw.match(/drive\.google\.com\/open\?id=([A-Za-z0-9_-]+)/i);
  if (driveMatch) {
    return {
      mode: 'iframe',
      src: `https://drive.google.com/file/d/${driveMatch[1]}/preview`,
    };
  }

  // Canva share link
  if (/canva\.com\/design\//i.test(raw)) {
    const cleanUrl = raw.split('?')[0];
    return {
      mode: 'iframe',
      src: `${cleanUrl}?embed`,
    };
  }

  return { mode: 'video', src: raw };
}
