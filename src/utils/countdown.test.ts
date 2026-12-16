import test from 'node:test';
import assert from 'node:assert/strict';
import {
  UNLOCK_ISO_UTC,
  UNLOCK_TIMESTAMP_MS,
  formatTwoDigits,
  getRemainingTime,
} from './countdown';

test('unlock timestamp matches 2026-12-16T21:00:00.000Z (midnight Dec 17 Baghdad)', () => {
  assert.equal(UNLOCK_TIMESTAMP_MS, Date.parse(UNLOCK_ISO_UTC));
  assert.equal(new Date(UNLOCK_TIMESTAMP_MS).toISOString(), '2026-12-16T21:00:00.000Z');
});

test('returns locked state and exact remaining breakdown before unlock', () => {
  // 2 days, 3 hours, 15 minutes, 42 seconds before unlock
  const delta =
    2 * 86_400_000 + 3 * 3_600_000 + 15 * 60_000 + 42 * 1000;
  const result = getRemainingTime(UNLOCK_TIMESTAMP_MS - delta);

  assert.equal(result.isUnlocked, false);
  assert.equal(result.days, 2);
  assert.equal(result.hours, 3);
  assert.equal(result.minutes, 15);
  assert.equal(result.seconds, 42);
});

test('returns 1 second remaining right before midnight Baghdad', () => {
  const result = getRemainingTime(UNLOCK_TIMESTAMP_MS - 1000);
  assert.equal(result.isUnlocked, false);
  assert.equal(result.days, 0);
  assert.equal(result.hours, 0);
  assert.equal(result.minutes, 0);
  assert.equal(result.seconds, 1);
});

test('unlocks exactly at target instant and stays unlocked afterwards', () => {
  const exact = getRemainingTime(UNLOCK_TIMESTAMP_MS);
  assert.equal(exact.isUnlocked, true);
  assert.equal(exact.totalMs, 0);
  assert.equal(exact.seconds, 0);

  const after = getRemainingTime(UNLOCK_TIMESTAMP_MS + 60_000);
  assert.equal(after.isUnlocked, true);
  assert.equal(after.totalMs, 0);
});

test('formatTwoDigits pads single-digit integers cleanly', () => {
  assert.equal(formatTwoDigits(0), '00');
  assert.equal(formatTwoDigits(7), '07');
  assert.equal(formatTwoDigits(20), '20');
  assert.equal(formatTwoDigits(-4), '00');
});
