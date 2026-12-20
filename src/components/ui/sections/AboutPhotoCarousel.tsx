'use client';

import { useRef, useState } from 'react';
import type { FocusEvent, KeyboardEvent, PointerEvent } from 'react';
import Image from 'next/image';
import { Maximize2, Pause, Play, X } from 'lucide-react';
import type { AboutPhoto } from '@/data/about';
import { useBodyScrollLock } from '@/hooks/overlayHooks';
import { useAutoRotation } from '@/hooks/useAutoRotation';
import { en } from '@/language';
import { cn } from '@/lib/utils';

type AboutPhotoCarouselProps = {
  photos: readonly [AboutPhoto, ...AboutPhoto[]];
};

/** A pointer that moves less than this between down and up is a tap, not a drag. */
const TAP_SLOP_PX = 6;

// Frosted glass reads on both a bright and a dark photo, in either theme.
const overlayControlClass =
  'flex items-center justify-center rounded-full bg-neutral-950/40 text-neutral-50 ring-1 ring-white/25 backdrop-blur-md transition-[opacity,background-color] duration-150 hover:bg-neutral-950/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg-accent motion-reduce:transition-none';

/**
 * Shows one About photo at a time with drag, swipe and thumbnail navigation,
 * rotates through them on its own, and opens the current one full screen on a
 * tap. Rotation holds while a mouse rests on the photos, keyboard focus is
 * inside or the full-screen view is open, and stops only at the pause button.
 */
export function AboutPhotoCarousel({ photos }: AboutPhotoCarouselProps) {
  const [hovered, setHovered] = useState(false);
  const [keyboardFocused, setKeyboardFocused] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [dragOffset, setDragOffset] = useState<number | null>(null);
  const dragStart = useRef<{ pointerId: number; x: number } | null>(null);
  const lastGestureWasTap = useRef(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const {
    index: activeIndex,
    setIndex,
    paused,
    rotating,
    setPaused,
  } = useAutoRotation(photos.length, hovered || keyboardFocused || expanded);
  useBodyScrollLock(expanded, false);

  const hasMultiplePhotos = photos.length > 1;
  const activePhoto = photos[activeIndex];
  const labels = en.aboutSection.photoCarousel;

  // A new index restarts the rotation timer, so a chosen photo gets a full turn.
  function showPhoto(index: number) {
    setIndex(Math.max(0, Math.min(index, photos.length - 1)));
  }

  function expand() {
    setExpanded(true);
    dialogRef.current?.showModal();
  }

  // Rotation holds while keyboard focus is inside, as the APG carousel asks.
  // Focus from a click or tap does not count: Android focuses a tapped button
  // and keeps it focused, which would hold rotation indefinitely.
  function holdOnKeyboardFocus(event: FocusEvent<HTMLDivElement>) {
    if (event.target.matches(':focus-visible')) {
      setKeyboardFocused(true);
    }
  }

  function releaseOnFocusExit(event: FocusEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setKeyboardFocused(false);
    }
  }

  // A touch has no hover, and a phone does not always report the finger
  // leaving, so only a mouse or pen resting on the photos holds rotation.
  function trackHover(event: PointerEvent<HTMLDivElement>, isOver: boolean) {
    if (event.pointerType !== 'touch') {
      setHovered(isOver);
    }
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;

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
    if (event.type !== 'pointerup') return;

    const distance = event.clientX - start.x;
    const threshold = Math.min(62, event.currentTarget.clientWidth * 0.18);
    lastGestureWasTap.current = Math.abs(distance) < TAP_SLOP_PX;
    if (Math.abs(distance) >= threshold) {
      showPhoto(activeIndex - Math.sign(distance));
    }
  }

  // Opening waits for the click rather than pointerup. A touch sends its click
  // after pointerup, at the same spot, and an already open dialog would catch
  // it and close again at once.
  function expandOnTap() {
    if (lastGestureWasTap.current) {
      lastGestureWasTap.current = false;
      expand();
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;

    event.preventDefault();
    showPhoto(activeIndex + (event.key === 'ArrowLeft' ? -1 : 1));
  }

  return (
    <div
      onPointerEnter={(event) => trackHover(event, true)}
      onPointerLeave={(event) => trackHover(event, false)}
      onFocus={holdOnKeyboardFocus}
      onBlur={releaseOnFocusExit}
    >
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
        onClick={expandOnTap}
        className={cn(
          'group relative h-[300px] w-full cursor-zoom-in overflow-hidden rounded-lg md:aspect-[4/5] md:h-auto',
          hasMultiplePhotos &&
            'focus-visible:outline-fg-accent touch-pan-y select-none focus-visible:outline-2 focus-visible:outline-offset-2 active:cursor-grabbing'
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
        {/* A tap anywhere on the photo expands it. This button is the visible
            cue, and the route in for keyboard and screen reader users. */}
        <button
          type="button"
          aria-label={labels.expand}
          aria-haspopup="dialog"
          onPointerDown={(event) => event.stopPropagation()}
          onClick={expand}
          className={cn(
            overlayControlClass,
            'absolute top-3 right-3 size-8 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:focus-visible:opacity-100'
          )}
        >
          <Maximize2 aria-hidden className="size-3.5" />
        </button>
      </div>

      {hasMultiplePhotos && (
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span
            role="status"
            aria-live={rotating ? 'off' : 'polite'}
            className="sr-only"
          >
            {labels.status
              .replace('{{current}}', String(activeIndex + 1))
              .replace('{{total}}', String(photos.length))
              .replace('{{description}}', activePhoto.alt)}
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
          <button
            type="button"
            aria-label={paused ? labels.play : labels.pause}
            onClick={() => setPaused(!paused)}
            className="text-fg-muted hover:text-fg hover:bg-raised focus-visible:outline-fg-accent ml-auto flex size-10 cursor-pointer items-center justify-center rounded-full transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none"
          >
            {paused ? (
              <Play aria-hidden className="size-4 fill-current" />
            ) : (
              <Pause aria-hidden className="size-4 fill-current" />
            )}
          </button>
        </div>
      )}

      {/*
        The native dialog traps focus, closes on Escape and restores focus to
        the trigger. A tap anywhere inside closes it too, since the letterbox
        around a contained photo is the only "backdrop" a phone user can reach.
      */}
      <dialog
        ref={dialogRef}
        aria-label={activePhoto.alt}
        onClose={() => setExpanded(false)}
        onClick={() => dialogRef.current?.close()}
        className="m-0 h-dvh max-h-none w-dvw max-w-none bg-transparent p-4 backdrop:bg-neutral-950/90 open:flex open:items-center open:justify-center md:p-10"
      >
        {expanded && (
          <>
            <button
              type="button"
              aria-label={labels.close}
              className={cn(
                overlayControlClass,
                'absolute top-4 right-4 size-11'
              )}
            >
              <X aria-hidden className="size-5" />
            </button>
            <div className="relative h-full w-full">
              <Image
                src={activePhoto.image}
                alt={activePhoto.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
