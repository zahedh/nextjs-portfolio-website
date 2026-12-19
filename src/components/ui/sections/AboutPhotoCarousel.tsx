'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TertiaryButton } from '@/components/ui/buttons/TertiaryButton';
import type { AboutPhoto } from '@/data/about';
import { en } from '@/language';
import styles from './AboutSection.module.css';

type AboutPhotoCarouselProps = {
  photos: readonly [AboutPhoto, ...AboutPhoto[]];
};

const photoButtonClass =
  'size-11 shrink-0 p-0 focus-visible:ring-fg-accent focus-visible:ring-offset-page focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none motion-reduce:transition-none';

/** Shows the portrait and provides manual navigation when more photos exist. */
export function AboutPhotoCarousel({ photos }: AboutPhotoCarouselProps) {
  const [index, setIndex] = useState(0);
  const photo = photos[index];
  const hasMultiplePhotos = photos.length > 1;
  const labels = en.aboutSection.photoCarousel;

  const move = (step: -1 | 1) => {
    setIndex((current) => (current + step + photos.length) % photos.length);
  };

  return (
    <div
      role={hasMultiplePhotos ? 'group' : undefined}
      aria-roledescription={
        hasMultiplePhotos ? labels.roleDescription : undefined
      }
      aria-label={hasMultiplePhotos ? labels.label : undefined}
    >
      <div className="relative h-[300px] w-full md:aspect-[4/5] md:h-auto">
        {/* Request a source twice the frame width to keep the portrait sharp. */}
        <Image
          key={photo.image.src}
          src={photo.image}
          alt={photo.alt}
          placeholder={photo.image.blurDataURL ? 'blur' : 'empty'}
          fill
          sizes="(min-width: 48rem) 640px, 704px"
          className="rounded-lg object-cover object-[50%_35%]"
        />
        {photo.stickers && (
          <ul
            className={`${styles.stickers} pointer-events-none absolute inset-0`}
          >
            {photo.stickers.map((sticker) => (
              <li
                key={sticker}
                className="font-display text-body lg:text-title-sm absolute rounded-full px-3 py-1.5 font-bold whitespace-nowrap text-neutral-900 shadow-lg shadow-black/35 lg:px-4 lg:py-2"
              >
                {sticker}
              </li>
            ))}
          </ul>
        )}
      </div>
      {hasMultiplePhotos && (
        <div className="mt-6 flex items-center justify-between gap-3">
          <div role="status" className="text-fg-secondary min-w-0">
            <span className="sr-only">
              {labels.status
                .replace('{{current}}', String(index + 1))
                .replace('{{total}}', String(photos.length))
                .replace('{{description}}', photo.alt)}
            </span>
            <span aria-hidden className="text-meta font-mono">
              {index + 1} / {photos.length}
            </span>
            {photo.caption && <p className="text-body-sm">{photo.caption}</p>}
          </div>
          <div className="flex shrink-0 gap-2">
            <TertiaryButton
              aria-label={labels.previous}
              className={photoButtonClass}
              onClick={() => move(-1)}
            >
              <ChevronLeft aria-hidden className="size-4" />
            </TertiaryButton>
            <TertiaryButton
              aria-label={labels.next}
              className={photoButtonClass}
              onClick={() => move(1)}
            >
              <ChevronRight aria-hidden className="size-4" />
            </TertiaryButton>
          </div>
        </div>
      )}
    </div>
  );
}
