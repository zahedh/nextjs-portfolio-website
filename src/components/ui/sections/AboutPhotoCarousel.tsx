'use client';

import { useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import Image from 'next/image';
import type { AboutPhoto } from '@/data/about';
import { en } from '@/language';
import { cn } from '@/lib/utils';

type AboutPhotoCarouselProps = {
  photos: readonly [AboutPhoto, ...AboutPhoto[]];
};

/** Shows one About photo at a time with drag, swipe and thumbnail navigation. */
export function AboutPhotoCarousel({ photos }: AboutPhotoCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState<number | null>(null);
  const dragStart = useRef<{ pointerId: number; x: number } | null>(null);
  const hasMultiplePhotos = photos.length > 1;
  const labels = en.aboutSection.photoCarousel;

  function showPhoto(index: number) {
    setActiveIndex(Math.max(0, Math.min(index, photos.length - 1)));
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!hasMultiplePhotos || !event.isPrimary || event.button !== 0) return;

    dragStart.current = { pointerId: event.pointerId, x: event.clientX };
    setDragOffset(0);
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const start = dragStart.current;
    if (start?.pointerId !== event.pointerId) return;

    const width = event.currentTarget.clientWidth;
    const min = activeIndex === photos.length - 1 ? 0 : -width;
    const max = activeIndex === 0 ? 0 : width;
    setDragOffset(Math.max(min, Math.min(event.clientX - start.x, max)));
  }

  function finishDrag(event: PointerEvent<HTMLDivElement>) {
    const start = dragStart.current;
    if (start?.pointerId !== event.pointerId) return;

    dragStart.current = null;
    setDragOffset(null);

    const distance = event.clientX - start.x;
    const threshold = Math.min(62, event.currentTarget.clientWidth * 0.18);
    if (event.type === 'pointerup' && Math.abs(distance) >= threshold) {
      showPhoto(activeIndex - Math.sign(distance));
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;

    event.preventDefault();
    showPhoto(activeIndex + (event.key === 'ArrowLeft' ? -1 : 1));
  }

  return (
    <div>
      <div
        role="group"
        aria-label={labels.label}
        tabIndex={hasMultiplePhotos ? 0 : undefined}
        onKeyDown={hasMultiplePhotos ? handleKeyDown : undefined}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onLostPointerCapture={finishDrag}
        className={cn(
          'h-[300px] w-full overflow-hidden rounded-lg md:aspect-[4/5] md:h-auto',
          hasMultiplePhotos &&
            'focus-visible:outline-fg-accent cursor-grab touch-pan-y select-none focus-visible:outline-2 focus-visible:outline-offset-2 active:cursor-grabbing'
        )}
      >
        <div
          className={cn(
            'flex h-full',
            dragOffset === null &&
              'transition-transform duration-200 ease-out motion-reduce:transition-none'
          )}
          style={{
            transform: `translateX(calc(${-100 * activeIndex}% + ${dragOffset ?? 0}px))`,
          }}
        >
          {photos.map((photo, index) => (
            <div
              key={photo.image.src}
              aria-hidden={index !== activeIndex}
              className="relative h-full w-full shrink-0"
            >
              <Image
                src={photo.image}
                alt={photo.alt}
                placeholder={photo.image.blurDataURL ? 'blur' : 'empty'}
                fill
                draggable={false}
                sizes="(min-width: 48rem) 640px, 704px"
                className="pointer-events-none object-cover object-[50%_35%]"
              />
            </div>
          ))}
        </div>
      </div>

      {hasMultiplePhotos && (
        <div className="mt-2 flex flex-wrap gap-2">
          <span role="status" className="sr-only">
            {labels.status
              .replace('{{current}}', String(activeIndex + 1))
              .replace('{{total}}', String(photos.length))
              .replace('{{description}}', photos[activeIndex].alt)}
          </span>
          {photos.map((photo, index) => (
            <button
              key={photo.image.src}
              type="button"
              aria-label={labels.show.replace('{{description}}', photo.alt)}
              aria-pressed={index === activeIndex}
              onClick={() => showPhoto(index)}
              className="border-line hover:border-line-strong focus-visible:outline-fg-accent aria-pressed:border-fg-accent aria-pressed:ring-fg-accent size-13 cursor-pointer rounded-md border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 aria-pressed:ring-1"
            >
              <Image
                src={photo.image}
                alt=""
                width={52}
                height={52}
                draggable={false}
                className="size-full rounded-sm object-cover object-[50%_35%]"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
