'use client';

import { useEffect } from 'react';

/**
 * Locks document scroll while active. By default it reserves the scrollbar's
 * width so the page does not shift. A full-screen modal passes
 * `reserveGutter: false`: its backdrop cannot paint over the reserved strip,
 * which would show as a bar of page colour beside it.
 */
export function useBodyScrollLock(active: boolean, reserveGutter = true) {
  useEffect(() => {
    if (!active) {
      return;
    }

    document.documentElement.style.overflow = 'hidden';
    if (reserveGutter) {
      document.documentElement.style.scrollbarGutter = 'stable';
    }

    return () => {
      document.documentElement.style.overflow = '';
      document.documentElement.style.scrollbarGutter = '';
    };
  }, [active, reserveGutter]);
}
