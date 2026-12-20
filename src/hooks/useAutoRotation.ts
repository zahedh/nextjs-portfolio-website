'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';

/** How long each photo stays before the carousel moves on. */
const ROTATION_DELAY_MS = 4000;

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

// jsdom has no matchMedia, so a missing one reads as "no preference".
function subscribeToReducedMotion(onChange: () => void): () => void {
  const media = window.matchMedia?.(REDUCED_MOTION_QUERY);
  media?.addEventListener('change', onChange);
  return () => media?.removeEventListener('change', onChange);
}

const readReducedMotion = (): boolean =>
  window.matchMedia?.(REDUCED_MOTION_QUERY).matches ?? false;

/**
 * Current index for a carousel that moves on by itself, wrapping from the
 * last photo back to the first.
 *
 * Pausing stops rotation until the visitor presses play again, while `held`
 * (a hovering mouse, keyboard focus, an open full-screen view) stops it only
 * for as long as it lasts.
 * Reduced motion starts the carousel paused, but play still works, because
 * pressing it is an explicit request for movement.
 */
export function useAutoRotation(count: number, held: boolean) {
  const [index, setIndex] = useState(0);
  const [pausedChoice, setPausedChoice] = useState<boolean | null>(null);
  // The server snapshot is false, so the first client render matches the HTML.
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    readReducedMotion,
    () => false
  );

  const paused = pausedChoice ?? prefersReducedMotion;
  const rotating = count > 1 && !paused && !held;

  // Keyed on the index, so each new photo gets the full delay.
  useEffect(() => {
    if (!rotating) {
      return;
    }

    const timer = window.setTimeout(
      () => setIndex((current) => (current + 1) % count),
      ROTATION_DELAY_MS
    );
    return () => window.clearTimeout(timer);
  }, [rotating, index, count]);

  return { index, setIndex, paused, rotating, setPaused: setPausedChoice };
}
