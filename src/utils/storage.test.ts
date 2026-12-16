import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GIFT_STORAGE_KEY,
  loadCandlesBlown,
  loadOpenedGiftIds,
  markGiftOpened,
  saveCandlesBlown,
  type StorageAdapter,
} from './storage';

function createMemoryStorage(): StorageAdapter {
  const map = new Map<string, string>();
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => {
      map.set(key, value);
    },
  };
}

test('loads empty array when storage is empty or corrupted', () => {
  const storage = createMemoryStorage();
  assert.deepEqual(loadOpenedGiftIds(storage), []);

  storage.setItem(GIFT_STORAGE_KEY, 'not-valid-json');
  assert.deepEqual(loadOpenedGiftIds(storage), []);

  storage.setItem(GIFT_STORAGE_KEY, JSON.stringify({ wrong: true }));
  assert.deepEqual(loadOpenedGiftIds(storage), []);
});

test('marks gifts opened without duplicates and persists across reads', () => {
  const storage = createMemoryStorage();
  let opened = loadOpenedGiftIds(storage);

  opened = markGiftOpened(opened, 'gift-1', storage);
  opened = markGiftOpened(opened, 'gift-1', storage);
  opened = markGiftOpened(opened, 'gift-3', storage);

  assert.deepEqual(opened, ['gift-1', 'gift-3']);
  assert.deepEqual(loadOpenedGiftIds(storage), ['gift-1', 'gift-3']);
});

test('persists candle blown state safely', () => {
  const storage = createMemoryStorage();
  assert.equal(loadCandlesBlown(storage), false);
  saveCandlesBlown(true, storage);
  assert.equal(loadCandlesBlown(storage), true);
});
