import type { PosterArtId } from './posterCopy/types';

export interface PosterArtEntry {
  src: string;
  focusY: number;
  tone: 'light' | 'dark';
}

export const POSTER_ART: Record<PosterArtId, PosterArtEntry> = {
  'calm-eye-level': {
    src: '/media/poster-art/calm-eye-level.jpg',
    focusY: 0.42,
    tone: 'light',
  },
  'porch-dusk-talk': {
    src: '/media/poster-art/porch-dusk-talk.jpg',
    focusY: 0.4,
    tone: 'dark',
  },
  'dawn-prayer-mat': {
    src: '/media/poster-art/dawn-prayer-mat.jpg',
    focusY: 0.38,
    tone: 'light',
  },
  'quran-rehal-light': {
    src: '/media/poster-art/quran-rehal-light.jpg',
    focusY: 0.4,
    tone: 'light',
  },
  'family-tea-table': {
    src: '/media/poster-art/family-tea-table.jpg',
    focusY: 0.32,
    tone: 'light',
  },
  'newborn-finger-grip': {
    src: '/media/poster-art/newborn-finger-grip.jpg',
    focusY: 0.4,
    tone: 'light',
  },
  'toddler-wooden-blocks': {
    src: '/media/poster-art/toddler-wooden-blocks.jpg',
    focusY: 0.38,
    tone: 'light',
  },
  'kampung-garden-run': {
    src: '/media/poster-art/kampung-garden-run.jpg',
    focusY: 0.42,
    tone: 'light',
  },
  'bedtime-picture-book': {
    src: '/media/poster-art/bedtime-picture-book.jpg',
    focusY: 0.32,
    tone: 'light',
  },
  'shoes-at-doorstep': {
    src: '/media/poster-art/shoes-at-doorstep.jpg',
    focusY: 0.48,
    tone: 'light',
  },
  'father-shoulders-sunset': {
    src: '/media/poster-art/father-shoulders-sunset.jpg',
    focusY: 0.42,
    tone: 'light',
  },
  'embrace-from-behind': {
    src: '/media/poster-art/embrace-from-behind.jpg',
    focusY: 0.38,
    tone: 'light',
  },
  'rain-window-calm': {
    src: '/media/poster-art/rain-window-calm.jpg',
    focusY: 0.51,
    tone: 'light',
  },
  'siblings-on-stairs': {
    src: '/media/poster-art/siblings-on-stairs.jpg',
    focusY: 0.39,
    tone: 'light',
  },
  'teen-study-lamp': {
    src: '/media/poster-art/teen-study-lamp.jpg',
    focusY: 0.4,
    tone: 'dark',
  },
  'phone-face-down': {
    src: '/media/poster-art/phone-face-down.jpg',
    focusY: 0.38,
    tone: 'light',
  },
  'hands-held-walk': {
    src: '/media/poster-art/hands-held-walk.jpg',
    focusY: 0.35,
    tone: 'light',
  },
  'dua-hands-light': {
    src: '/media/poster-art/dua-hands-light.jpg',
    focusY: 0.42,
    tone: 'dark',
  },
  'misty-forest-path': {
    src: '/media/poster-art/misty-forest-path.jpg',
    focusY: 0.42,
    tone: 'dark',
  },
  'kitchen-dough-together': {
    src: '/media/poster-art/kitchen-dough-together.jpg',
    focusY: 0.42,
    tone: 'light',
  },
};
