import confetti from 'canvas-confetti';

const LUXURY_PINK_PALETTE = [
  '#F5C2D1',
  '#E39AB0',
  '#C96D86',
  '#FFF8FA',
  '#D9B89C',
];

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function triggerSoftCelebration(originY = 0.6): void {
  if (prefersReducedMotion()) {
    return;
  }
  try {
    confetti({
      particleCount: 48,
      spread: 68,
      startVelocity: 26,
      gravity: 0.72,
      scalar: 0.85,
      ticks: 180,
      origin: { x: 0.5, y: originY },
      colors: LUXURY_PINK_PALETTE,
      disableForReducedMotion: true,
    });
  } catch {
    // Graceful no-op in headless/canvas-less environments
  }
}

export function triggerGiftSparkle(): void {
  if (prefersReducedMotion()) {
    return;
  }
  try {
    confetti({
      particleCount: 24,
      spread: 52,
      startVelocity: 20,
      gravity: 0.8,
      scalar: 0.72,
      ticks: 130,
      origin: { x: 0.5, y: 0.62 },
      colors: LUXURY_PINK_PALETTE,
      disableForReducedMotion: true,
    });
  } catch {
    // Graceful no-op
  }
}

export function triggerFinaleShimmer(): void {
  if (prefersReducedMotion()) {
    return;
  }
  try {
    confetti({
      particleCount: 34,
      angle: 60,
      spread: 55,
      origin: { x: 0.15, y: 0.7 },
      colors: LUXURY_PINK_PALETTE,
      scalar: 0.8,
      disableForReducedMotion: true,
    });
    confetti({
      particleCount: 34,
      angle: 120,
      spread: 55,
      origin: { x: 0.85, y: 0.7 },
      colors: LUXURY_PINK_PALETTE,
      scalar: 0.8,
      disableForReducedMotion: true,
    });
  } catch {
    // Graceful no-op
  }
}
