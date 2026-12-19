import type { StaticImageData } from 'next/image';
import { aboutPhoto } from '@/images';
import { en } from '@/language';

/** A photo and its text in the About carousel. */
export type AboutPhoto = {
  image: StaticImageData;
  alt: string;
  caption?: string;
  stickers?: readonly string[];
};

/** Ordered photos, starting with the portrait shown on arrival. */
export const aboutPhotos: readonly [AboutPhoto, ...AboutPhoto[]] = [
  {
    image: aboutPhoto,
    alt: en.aboutSection.photoAlt,
    stickers: en.aboutSection.stickers,
  },
];

/** Single-line credential facts for the About section rail (quiet, text-led). */
export const aboutCredentialLines = [
  'First-class degree in CS',
  'Conference speaker',
  "Champions my team's AI adoption",
  'Apps shipped on iOS & Android',
  'Web and mobile from one codebase',
  'Designs what I build',
];
