import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { en } from '@/language';
import {
  ContributionTooltipPosition,
  getContributionTooltipPosition,
} from '@/lib/ui-logic';

export type TooltipData = {
  count: number;
  date: string;
  /** The day's horizontal centre and top edge, in the viewport. */
  day: { centre: number; top: number };
};

/** A calendar day reads as UTC midnight, so it is printed in UTC to stay that day. */
export function formatTooltipDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-GB', {
    timeZone: 'UTC',
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * What a day's tooltip says: its count, or that the day is still to come. Today
 * is read in UTC, as the calendar's own days are, and a counted day always
 * shows its count, since a visitor's day can start before the UTC one.
 */
export function getContributionText(
  count: number,
  date: string,
  now: Date = new Date()
): string {
  if (count === 0) {
    return date > now.toISOString().slice(0, 10)
      ? en.contributionsCalendar.dayToCome
      : en.contributionsCalendar.noContributions;
  }
  if (count === 1) return `1 ${en.contributionsCalendar.contributionsSingular}`;
  return `${count} ${en.contributionsCalendar.contributions}`;
}

/**
 * Manages the contribution tooltip. One delegated handler on the grid rather
 * than a listener per cell — the day is read off the cell's own dataset. The
 * tooltip is measured through `tooltipRef` once its text is in, and has no
 * `position` until then.
 */
export function useContributionTooltip() {
  const [tooltip, setTooltip] = useState<TooltipData | null>(null);
  const [position, setPosition] = useState<ContributionTooltipPosition | null>(
    null
  );
  const tooltipRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = tooltipRef.current;
    if (!tooltip || !element) {
      // A stale position would make the next tooltip slide in from the last.
      setPosition(null);
      return;
    }
    setPosition(
      getContributionTooltipPosition(
        tooltip.day,
        { width: element.offsetWidth, height: element.offsetHeight },
        document.documentElement.clientWidth
      )
    );
  }, [tooltip]);

  useEffect(() => {
    const dismiss = () => setTooltip(null);
    document.addEventListener('touchstart', dismiss, { passive: true });
    return () => document.removeEventListener('touchstart', dismiss);
  }, []);

  const handleMouseOver = (event: React.MouseEvent<HTMLElement>) => {
    const cell = (event.target as HTMLElement).closest<HTMLElement>(
      '[data-date]'
    );
    if (!cell) return;

    const rect = cell.getBoundingClientRect();
    setTooltip({
      count: Number(cell.dataset.count),
      date: cell.dataset.date as string,
      day: { centre: rect.left + rect.width / 2, top: rect.top },
    });
  };

  const handleMouseLeave = () => {
    setTooltip(null);
  };

  return {
    tooltip,
    tooltipRef,
    position,
    handleMouseOver,
    handleMouseLeave,
  };
}

/** Which edges of a horizontal scroller still have content beyond them. */
export type ScrollEdges = 'none' | 'start' | 'middle' | 'end';

/**
 * Reports scroll position as an edge state so CSS can fade the side that has
 * more behind it. This replaces the native scrollbar as the affordance: the
 * browser flashes an overlay scrollbar on load and fades it on interaction,
 * which is unstyleable and differs per platform.
 */
export function useScrollEdges<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [edges, setEdges] = useState<ScrollEdges>('none');

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const update = () => {
      const overflow = element.scrollWidth - element.clientWidth;
      // A sub-pixel container width leaves a fractional overflow that is not
      // really scrollable, so tolerate a pixel at each end.
      if (overflow <= 1) return setEdges('none');
      if (element.scrollLeft <= 1) return setEdges('start');
      if (element.scrollLeft >= overflow - 1) return setEdges('end');
      setEdges('middle');
    };

    update();
    element.addEventListener('scroll', update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(element);

    return () => {
      element.removeEventListener('scroll', update);
      observer.disconnect();
    };
  }, []);

  return { ref, edges };
}
