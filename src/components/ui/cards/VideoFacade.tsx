'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';

/**
 * Props for {@link VideoFacade}.
 *
 * - `videoId` - the YouTube video. Its poster is `public/images/talks/<id>.jpg`.
 * - `title` - the iframe's accessible name.
 * - `playLabel` - the play button's accessible name.
 */
interface VideoFacadeProps {
  videoId: string;
  title: string;
  playLabel: string;
}

/**
 * A YouTube recording that loads nothing from YouTube until it is played: a
 * local poster and a play button, swapped for the privacy-enhanced player on
 * click. Accepts {@link VideoFacadeProps}.
 */
export function VideoFacade({ videoId, title, playLabel }: VideoFacadeProps) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        // The button that had focus is gone, so focus moves to the player.
        ref={(frame) => frame?.focus()}
        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        // YouTube refuses embeds that send no referrer.
        referrerPolicy="strict-origin-when-cross-origin"
        className="aspect-video w-full rounded-md"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={playLabel}
      className="group focus-visible:ring-brand-600 relative block aspect-video w-full cursor-pointer overflow-hidden rounded-md bg-neutral-950 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none dark:focus-visible:ring-offset-neutral-900"
    >
      <Image
        src={`/images/talks/${videoId}.jpg`}
        alt=""
        fill
        sizes="(min-width: 640px) 480px, 100vw"
        className="object-cover"
      />
      <span className="absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-neutral-950/80 transition-colors group-hover:bg-neutral-950">
        <Play aria-hidden className="fill-accent text-accent ml-1 size-7" />
      </span>
    </button>
  );
}
