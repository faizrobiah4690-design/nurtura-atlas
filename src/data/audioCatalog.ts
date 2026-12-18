import type { Lang } from '../types/parenting';

const AUDIO_CACHE_VERSION = 'sadaltager3';

export const AUDIO_TRACK_URLS: Record<string, { en: string; bm: string }> = {
  'family-brief': {
    en: '/media/audio/family-brief-en.mp3',
    bm: '/media/audio/family-brief-bm.mp3',
  },
  'curriculum-module-step-1-understand-yourself-first': {
    en: '/media/audio/curriculum-module-step-1-understand-yourself-first-en.mp3',
    bm: '/media/audio/curriculum-module-step-1-understand-yourself-first-bm.mp3',
  },
  'curriculum-module-step-2-child-brain-and-heart': {
    en: '/media/audio/curriculum-module-step-2-child-brain-and-heart-en.mp3',
    bm: '/media/audio/curriculum-module-step-2-child-brain-and-heart-bm.mp3',
  },
  'curriculum-module-step-3-unshakable-security-warmth': {
    en: '/media/audio/curriculum-module-step-3-unshakable-security-warmth-en.mp3',
    bm: '/media/audio/curriculum-module-step-3-unshakable-security-warmth-bm.mp3',
  },
  'curriculum-module-step-4-boundaries-without-yelling': {
    en: '/media/audio/curriculum-module-step-4-boundaries-without-yelling-en.mp3',
    bm: '/media/audio/curriculum-module-step-4-boundaries-without-yelling-bm.mp3',
  },
  'curriculum-module-step-5-rhythm-sleep-play-environment': {
    en: '/media/audio/curriculum-module-step-5-rhythm-sleep-play-environment-en.mp3',
    bm: '/media/audio/curriculum-module-step-5-rhythm-sleep-play-environment-bm.mp3',
  },
  'curriculum-module-step-6-resilient-honest-capable-humans': {
    en: '/media/audio/curriculum-module-step-6-resilient-honest-capable-humans-en.mp3',
    bm: '/media/audio/curriculum-module-step-6-resilient-honest-capable-humans-bm.mp3',
  },
  'curriculum-module-step-7-character-purpose-timeless-wisdom': {
    en: '/media/audio/curriculum-module-step-7-character-purpose-timeless-wisdom-en.mp3',
    bm: '/media/audio/curriculum-module-step-7-character-purpose-timeless-wisdom-bm.mp3',
  },
  'wisdom-audio-quran-25-74': {
    en: '/media/audio/wisdom-audio-quran-25-74-en.mp3',
    bm: '/media/audio/wisdom-audio-quran-25-74-bm.mp3',
  },
  'wisdom-audio-quran-31-13-19': {
    en: '/media/audio/wisdom-audio-quran-31-13-19-en.mp3',
    bm: '/media/audio/wisdom-audio-quran-31-13-19-bm.mp3',
  },
  'wisdom-audio-quran-17-23-24': {
    en: '/media/audio/wisdom-audio-quran-17-23-24-en.mp3',
    bm: '/media/audio/wisdom-audio-quran-17-23-24-bm.mp3',
  },
  'wisdom-audio-quran-14-40-41': {
    en: '/media/audio/wisdom-audio-quran-14-40-41-en.mp3',
    bm: '/media/audio/wisdom-audio-quran-14-40-41-bm.mp3',
  },
  'wisdom-audio-quran-3-159': {
    en: '/media/audio/wisdom-audio-quran-3-159-en.mp3',
    bm: '/media/audio/wisdom-audio-quran-3-159-bm.mp3',
  },
  'wisdom-audio-quran-46-15': {
    en: '/media/audio/wisdom-audio-quran-46-15-en.mp3',
    bm: '/media/audio/wisdom-audio-quran-46-15-bm.mp3',
  },
  'wisdom-audio-quran-19-13-14': {
    en: '/media/audio/wisdom-audio-quran-19-13-14-en.mp3',
    bm: '/media/audio/wisdom-audio-quran-19-13-14-bm.mp3',
  },
  'wisdom-audio-dua-protection-bukhari-3371': {
    en: '/media/audio/wisdom-audio-dua-protection-bukhari-3371-en.mp3',
    bm: '/media/audio/wisdom-audio-dua-protection-bukhari-3371-bm.mp3',
  },
  'wisdom-audio-dua-calmness-bukhari-6369': {
    en: '/media/audio/wisdom-audio-dua-calmness-bukhari-6369-en.mp3',
    bm: '/media/audio/wisdom-audio-dua-calmness-bukhari-6369-bm.mp3',
  },
  'wisdom-audio-prophetic-mercy-bukhari-5997': {
    en: '/media/audio/wisdom-audio-prophetic-mercy-bukhari-5997-en.mp3',
    bm: '/media/audio/wisdom-audio-prophetic-mercy-bukhari-5997-bm.mp3',
  },
  'wisdom-audio-quran-30-21': {
    en: '/media/audio/wisdom-audio-quran-30-21-en.mp3',
    bm: '/media/audio/wisdom-audio-quran-30-21-bm.mp3',
  },
  'wisdom-audio-quran-24-58': {
    en: '/media/audio/wisdom-audio-quran-24-58-en.mp3',
    bm: '/media/audio/wisdom-audio-quran-24-58-bm.mp3',
  },
  'wisdom-audio-quran-39-53-mercy-taubah': {
    en: '/media/audio/wisdom-audio-quran-39-53-mercy-taubah-en.mp3',
    bm: '/media/audio/wisdom-audio-quran-39-53-mercy-taubah-bm.mp3',
  },
  'playbook-tantrums-meltdowns': {
    en: '/media/audio/playbook-tantrums-meltdowns-en.mp3',
    bm: '/media/audio/playbook-tantrums-meltdowns-bm.mp3',
  },
  'playbook-sleep-exhaustion': {
    en: '/media/audio/playbook-sleep-exhaustion-en.mp3',
    bm: '/media/audio/playbook-sleep-exhaustion-bm.mp3',
  },
  'playbook-discipline-without-yelling': {
    en: '/media/audio/playbook-discipline-without-yelling-en.mp3',
    bm: '/media/audio/playbook-discipline-without-yelling-bm.mp3',
  },
  'playbook-substance-vape-addiction': {
    en: '/media/audio/playbook-substance-vape-addiction-en.mp3',
    bm: '/media/audio/playbook-substance-vape-addiction-bm.mp3',
  },
  'playbook-bullying-aggressor-and-victim': {
    en: '/media/audio/playbook-bullying-aggressor-and-victim-en.mp3',
    bm: '/media/audio/playbook-bullying-aggressor-and-victim-bm.mp3',
  },
  'playbook-repairing-after-losing-temper': {
    en: '/media/audio/playbook-repairing-after-losing-temper-en.mp3',
    bm: '/media/audio/playbook-repairing-after-losing-temper-bm.mp3',
  },
  'single-parent-single-mother-son': {
    en: '/media/audio/single-parent-single-mother-son-en.mp3',
    bm: '/media/audio/single-parent-single-mother-son-bm.mp3',
  },
  'single-parent-single-father-daughter': {
    en: '/media/audio/single-parent-single-father-daughter-en.mp3',
    bm: '/media/audio/single-parent-single-father-daughter-bm.mp3',
  },
  'single-parent-solo-village': {
    en: '/media/audio/single-parent-solo-village-en.mp3',
    bm: '/media/audio/single-parent-solo-village-bm.mp3',
  },
};

const PLAYBOOK_STAGE_SUFFIX_RE = /-(all|newborn|toddler|early|middle|teen|adult)$/;

export function getPreRenderedAudioUrl(trackId: string, lang: Lang): string | null {
  let rawUrl: string | null = null;
  if (AUDIO_TRACK_URLS[trackId]) {
    rawUrl = AUDIO_TRACK_URLS[trackId][lang];
  } else if (trackId.startsWith('family-brief-') && AUDIO_TRACK_URLS['family-brief']) {
    rawUrl = AUDIO_TRACK_URLS['family-brief'][lang];
  } else if (
    trackId === 'playbook-repair-after-yelling' &&
    AUDIO_TRACK_URLS['playbook-repairing-after-losing-temper']
  ) {
    rawUrl = AUDIO_TRACK_URLS['playbook-repairing-after-losing-temper'][lang];
  } else if (trackId.startsWith('playbook-audio-')) {
    const baseId = trackId.slice('playbook-audio-'.length).replace(PLAYBOOK_STAGE_SUFFIX_RE, '');
    const key = `playbook-${baseId}`;
    if (AUDIO_TRACK_URLS[key]) {
      rawUrl = AUDIO_TRACK_URLS[key][lang];
    }
  } else if (trackId.startsWith('playbook-')) {
    const stripped = trackId.replace(PLAYBOOK_STAGE_SUFFIX_RE, '');
    if (AUDIO_TRACK_URLS[stripped]) {
      rawUrl = AUDIO_TRACK_URLS[stripped][lang];
    }
  }
  return rawUrl ? `${rawUrl}?v=${AUDIO_CACHE_VERSION}` : null;
}
