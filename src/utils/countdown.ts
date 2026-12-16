/**
 * Exact unlock instant:
 * 17 December 2026 — 12:00 AM Asia/Baghdad (UTC+3)
 * Equivalent in UTC: 2026-12-16T21:00:00.000Z
 */
export const UNLOCK_ISO_UTC = '2026-12-16T21:00:00.000Z';
export const UNLOCK_TIMESTAMP_MS = Date.UTC(2026, 11, 16, 21, 0, 0, 0);

export interface CountdownBreakdown {
  isUnlocked: boolean;
  totalMs: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const MS_PER_SECOND = 1000;
const MS_PER_MINUTE = MS_PER_SECOND * 60;
const MS_PER_HOUR = MS_PER_MINUTE * 60;
const MS_PER_DAY = MS_PER_HOUR * 24;

/**
 * Computes remaining time using absolute UTC epoch timestamps so local device
 * timezone offsets never cause premature or delayed unlocking.
 */
export function getRemainingTime(
  nowMs: number,
  targetMs: number = UNLOCK_TIMESTAMP_MS,
): CountdownBreakdown {
  const diff = targetMs - nowMs;

  if (diff <= 0 || Number.isNaN(diff)) {
    return {
      isUnlocked: true,
      totalMs: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const days = Math.floor(diff / MS_PER_DAY);
  const hours = Math.floor((diff % MS_PER_DAY) / MS_PER_HOUR);
  const minutes = Math.floor((diff % MS_PER_HOUR) / MS_PER_MINUTE);
  const seconds = Math.floor((diff % MS_PER_MINUTE) / MS_PER_SECOND);

  return {
    isUnlocked: false,
    totalMs: diff,
    days,
    hours,
    minutes,
    seconds,
  };
}

export function formatTwoDigits(value: number): string {
  const safe = Math.max(0, Math.floor(value));
  return safe < 10 ? `0${safe}` : String(safe);
}

/**
 * Formats the unlock date clearly in Asia/Baghdad time for informational display.
 */
export function formatBaghdadUnlockLabel(): string {
  return '17 ديسمبر 2026 · 12:00 منتصف الليل (توقيت بغداد)';
}
