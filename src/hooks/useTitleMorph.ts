'use client';

import { useRouter } from 'next/navigation';
import { useRef } from 'react';
import {
  canMorph,
  morphInto,
  PROJECT_TITLE_SELECTOR,
} from '@/lib/viewTransition';

/**
 * Carries a card's title into the heading of the page it links to. A modified
 * click, a browser without the API and a reader who asked for less motion all
 * fall through to the link's own navigation, so the card is a link first and
 * animates second.
 */
export function useTitleMorph(href: string) {
  const router = useRouter();
  const titleRef = useRef<HTMLSpanElement>(null);

  const openPage = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      !titleRef.current ||
      !canMorph()
    ) {
      return;
    }

    event.preventDefault();
    morphInto(titleRef.current, PROJECT_TITLE_SELECTOR, () =>
      router.push(href)
    );
  };

  return { titleRef, openPage };
}
