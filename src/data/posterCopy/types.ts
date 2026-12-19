import type { BilingualText } from '../../types/parenting';

export type PosterArtId =
  | 'calm-eye-level'
  | 'porch-dusk-talk'
  | 'dawn-prayer-mat'
  | 'quran-rehal-light'
  | 'family-tea-table'
  | 'newborn-finger-grip'
  | 'toddler-wooden-blocks'
  | 'kampung-garden-run'
  | 'bedtime-picture-book'
  | 'shoes-at-doorstep'
  | 'father-shoulders-sunset'
  | 'embrace-from-behind'
  | 'rain-window-calm'
  | 'siblings-on-stairs'
  | 'teen-study-lamp'
  | 'phone-face-down'
  | 'hands-held-walk'
  | 'dua-hands-light'
  | 'misty-forest-path'
  | 'kitchen-dough-together';

export const POSTER_ART_IDS: PosterArtId[] = [
  'calm-eye-level',
  'porch-dusk-talk',
  'dawn-prayer-mat',
  'quran-rehal-light',
  'family-tea-table',
  'newborn-finger-grip',
  'toddler-wooden-blocks',
  'kampung-garden-run',
  'bedtime-picture-book',
  'shoes-at-doorstep',
  'father-shoulders-sunset',
  'embrace-from-behind',
  'rain-window-calm',
  'siblings-on-stairs',
  'teen-study-lamp',
  'phone-face-down',
  'hands-held-walk',
  'dua-hands-light',
  'misty-forest-path',
  'kitchen-dough-together',
];

export interface PosterCopy {
  hook: BilingualText;
  line: BilingualText;
  artId: PosterArtId;
}
