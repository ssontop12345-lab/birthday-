export interface StorageAdapter {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
}

export const GIFT_STORAGE_KEY = 'juman-20-opened-gifts';
export const CANDLE_STORAGE_KEY = 'juman-20-candles-blown';

function getBrowserStorage(): StorageAdapter | null {
  if (typeof window === 'undefined') {
    return null;
  }
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function loadOpenedGiftIds(
  storage: StorageAdapter | null = getBrowserStorage(),
): string[] {
  if (!storage) {
    return [];
  }
  try {
    const raw = storage.getItem(GIFT_STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter((item): item is string => typeof item === 'string');
  } catch {
    return [];
  }
}

export function saveOpenedGiftIds(
  ids: string[],
  storage: StorageAdapter | null = getBrowserStorage(),
): void {
  if (!storage) {
    return;
  }
  try {
    const unique = Array.from(new Set(ids));
    storage.setItem(GIFT_STORAGE_KEY, JSON.stringify(unique));
  } catch {
    // Ignore storage quota or private-mode restrictions gracefully
  }
}

export function markGiftOpened(
  currentIds: string[],
  giftId: string,
  storage: StorageAdapter | null = getBrowserStorage(),
): string[] {
  if (currentIds.includes(giftId)) {
    return currentIds;
  }
  const next = [...currentIds, giftId];
  saveOpenedGiftIds(next, storage);
  return next;
}

export function loadCandlesBlown(
  storage: StorageAdapter | null = getBrowserStorage(),
): boolean {
  if (!storage) {
    return false;
  }
  try {
    return storage.getItem(CANDLE_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function saveCandlesBlown(
  blown: boolean,
  storage: StorageAdapter | null = getBrowserStorage(),
): void {
  if (!storage) {
    return;
  }
  try {
    storage.setItem(CANDLE_STORAGE_KEY, blown ? 'true' : 'false');
  } catch {
    // Ignore storage errors gracefully
  }
}
