import type {
  BilingualText,
  BookEntry,
  CrisisPlaybook,
  SacredWisdomItem,
} from '../types/parenting';
import type { InsightSpark } from './insightSparks';
import type { SpecialNeedsConditionGuide } from './specialNeeds/types';
import {
  BOOK_POSTER_COPY,
  PLAYBOOK_POSTER_COPY,
  SPARK_POSTER_COPY,
  WISDOM_POSTER_COPY,
  type PosterArtId,
} from './posterCopy';

export type { PosterArtId };

export type PosterBackdropId =
  | 'courtyard-linen'
  | 'botanical-olive'
  | 'evening-lantern'
  | 'dawn-mist';

export type PosterAspect = 'feed-4x5' | 'story-9x16';
export type PosterKind = 'spark' | 'wisdom' | 'book' | 'script';

export interface PosterBackdropOption {
  id: PosterBackdropId;
  label: BilingualText;
  src: string;
  darkBackdrop: boolean;
}

export interface SharePosterPayload {
  id: string;
  kind: PosterKind;
  kicker: BilingualText;
  arabicText?: string;
  hook: BilingualText;
  line: BilingualText;
  artId: PosterArtId;
  source: BilingualText;
  headline: BilingualText;
  body: BilingualText;
  heartTakeaway: BilingualText;
  attribution: BilingualText;
  shareCaption: BilingualText;
  defaultBackdrop: PosterBackdropId;
}

export const POSTER_BACKDROPS: PosterBackdropOption[] = [
  {
    id: 'courtyard-linen',
    label: { en: 'Courtyard Linen', bm: 'Linen Halaman' },
    src: '/media/poster-bg/courtyard-linen.jpg',
    darkBackdrop: false,
  },
  {
    id: 'botanical-olive',
    label: { en: 'Botanical Olive', bm: 'Zaitun Tenang' },
    src: '/media/poster-bg/botanical-olive.jpg',
    darkBackdrop: false,
  },
  {
    id: 'evening-lantern',
    label: { en: 'Evening Lantern', bm: 'Lampu Malam' },
    src: '/media/poster-bg/evening-lantern.jpg',
    darkBackdrop: true,
  },
  {
    id: 'dawn-mist',
    label: { en: 'Dawn Mist', bm: 'Embun Subuh' },
    src: '/media/poster-bg/dawn-mist.jpg',
    darkBackdrop: false,
  },
];

function sanitizeText(raw: string): string {
  return raw
    .replace(/[\u2013\u2014]/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

function clampWords(raw: string, maxWords: number): string {
  const cleaned = sanitizeText(raw);
  const words = cleaned.split(' ');
  if (words.length <= maxWords) return cleaned;
  return `${words.slice(0, maxWords).join(' ').replace(/[,;:]$/, '')}...`;
}

function buildShareCaption(
  hook: BilingualText,
  line: BilingualText,
  source: BilingualText
): BilingualText {
  return {
    en: `${hook.en}\n\n${line.en}\n\n${source.en}\n\nMore calm guides: https://nurtura-atlas.myedulab.workers.dev`,
    bm: `${hook.bm}\n\n${line.bm}\n\n${source.bm}\n\nPanduan tenang lain: https://nurtura-atlas.myedulab.workers.dev`,
  };
}

const SPARK_CATEGORY_LABELS: Record<InsightSpark['category'], BilingualText> = {
  brain: { en: 'Brain Science', bm: 'Sains Otak' },
  emotion: { en: 'Emotion & Calm', bm: 'Emosi & Tenang' },
  love: { en: 'Biology of Love', bm: 'Biologi Cinta' },
  discipline: { en: 'Calm Boundaries', bm: 'Sempadan Tenang' },
  tarbiyah: { en: 'Timeless Tarbiyah', bm: 'Tarbiyah & Fitrah' },
};

const SPARK_KICKERS: Record<InsightSpark['category'], BilingualText> = {
  brain: {
    en: 'Daily Insight · Brain Science',
    bm: 'Hikmah Harian · Sains Otak',
  },
  emotion: {
    en: 'Daily Insight · Emotion & Calm',
    bm: 'Hikmah Harian · Emosi & Tenang',
  },
  love: {
    en: 'Daily Insight · Biology of Love',
    bm: 'Hikmah Harian · Biologi Cinta',
  },
  discipline: {
    en: 'Daily Insight · Calm Boundaries',
    bm: 'Hikmah Harian · Sempadan Tenang',
  },
  tarbiyah: {
    en: 'Daily Insight · Timeless Tarbiyah',
    bm: 'Hikmah Harian · Tarbiyah & Fitrah',
  },
};

const SPARK_BACKDROPS: Record<InsightSpark['category'], PosterBackdropId> = {
  brain: 'courtyard-linen',
  emotion: 'dawn-mist',
  love: 'evening-lantern',
  discipline: 'courtyard-linen',
  tarbiyah: 'botanical-olive',
};

const SPARK_DEFAULT_ART: Record<InsightSpark['category'], PosterArtId> = {
  brain: 'toddler-wooden-blocks',
  emotion: 'rain-window-calm',
  love: 'embrace-from-behind',
  discipline: 'calm-eye-level',
  tarbiyah: 'dawn-prayer-mat',
};

export function buildSparkPoster(spark: InsightSpark): SharePosterPayload {
  const copy = SPARK_POSTER_COPY[spark.id];
  const hook: BilingualText = copy?.hook ?? {
    en: clampWords(spark.mythPrompt.en, 9),
    bm: clampWords(spark.mythPrompt.bm, 11),
  };
  const line: BilingualText = copy?.line ?? {
    en: clampWords(spark.oneSentenceToday.en, 22),
    bm: clampWords(spark.oneSentenceToday.bm, 26),
  };
  const artId: PosterArtId = copy?.artId ?? SPARK_DEFAULT_ART[spark.category];

  const catLabel = SPARK_CATEGORY_LABELS[spark.category];
  const source: BilingualText = {
    en: `Nurtura Atlas · ${catLabel.en}`,
    bm: `Nurtura Atlas · ${catLabel.bm}`,
  };

  const body: BilingualText = {
    en: clampWords(spark.truthReveal.en, 45),
    bm: clampWords(spark.truthReveal.bm, 45),
  };
  const heartTakeaway: BilingualText = {
    en: clampWords(spark.oneSentenceToday.en, 34),
    bm: clampWords(spark.oneSentenceToday.bm, 34),
  };
  const attribution: BilingualText = spark.bookNumber
    ? {
        en: `Book #${spark.bookNumber} Synthesis`,
        bm: `Sintesis Buku #${spark.bookNumber}`,
      }
    : {
        en: 'Parenting Science & Wisdom',
        bm: 'Sains & Hikmah Keibubapaan',
      };

  return {
    id: `poster-${spark.id}`,
    kind: 'spark',
    kicker: SPARK_KICKERS[spark.category],
    hook,
    line,
    artId,
    source,
    headline: hook,
    body,
    heartTakeaway,
    attribution,
    shareCaption: buildShareCaption(hook, line, source),
    defaultBackdrop: SPARK_BACKDROPS[spark.category],
  };
}

export function buildWisdomPoster(item: SacredWisdomItem): SharePosterPayload {
  const copy = WISDOM_POSTER_COPY[item.id];
  const hook: BilingualText = copy?.hook ?? {
    en: clampWords(item.title.en, 9),
    bm: clampWords(item.title.bm, 11),
  };
  const line: BilingualText = copy?.line ?? {
    en: clampWords(item.universalReflection.en, 22),
    bm: clampWords(item.universalReflection.bm, 26),
  };
  const artId: PosterArtId =
    copy?.artId ??
    (item.category === 'dua' ? 'dua-hands-light' : 'quran-rehal-light');
  const source: BilingualText = item.sourceRef;

  const body: BilingualText = {
    en: clampWords(item.translation.en, 45),
    bm: clampWords(item.translation.bm, 45),
  };
  const heartTakeaway: BilingualText = {
    en: clampWords(item.universalReflection.en, 34),
    bm: clampWords(item.universalReflection.bm, 34),
  };

  return {
    id: `poster-${item.id}`,
    kind: 'wisdom',
    kicker: item.sourceRef,
    arabicText: item.arabic,
    hook,
    line,
    artId,
    source,
    headline: hook,
    body,
    heartTakeaway,
    attribution: item.sourceRef,
    shareCaption: buildShareCaption(hook, line, source),
    defaultBackdrop: item.category === 'dua' ? 'dawn-mist' : 'botanical-olive',
  };
}

export function buildBookPoster(book: BookEntry): SharePosterPayload {
  const pillarLabel: BilingualText =
    book.pillar === 'science'
      ? { en: `Book #${book.number} · Brain Science`, bm: `Buku #${book.number} · Sains Otak` }
      : book.pillar === 'practice'
        ? { en: `Book #${book.number} · Family Craft`, bm: `Buku #${book.number} · Amalan Keluarga` }
        : { en: `Book #${book.number} · Timeless Tarbiyah`, bm: `Buku #${book.number} · Tarbiyah Islami` };

  const rawScript = book.inTheMomentScripts[0]?.trySaying;
  const fallbackTakeaway = book.keyTakeaways[0] ?? book.oneLineEssence;
  const takeawaySource = rawScript ?? fallbackTakeaway;

  const copy = BOOK_POSTER_COPY[book.number];
  const hook: BilingualText = copy?.hook ?? {
    en: clampWords(book.title, 9),
    bm: clampWords(book.malayTitle ?? book.title, 11),
  };
  const line: BilingualText = copy?.line ?? {
    en: clampWords(takeawaySource.en, 22),
    bm: clampWords(takeawaySource.bm, 26),
  };
  const artId: PosterArtId =
    copy?.artId ??
    (book.pillar === 'islamic'
      ? 'quran-rehal-light'
      : book.pillar === 'practice'
        ? 'family-tea-table'
        : 'calm-eye-level');

  const authorText = book.authors.slice(0, 2).join(', ');
  const sourceText = `${sanitizeText(book.title)} · ${authorText}`;
  const source: BilingualText = {
    en: sourceText,
    bm: sourceText,
  };

  const body: BilingualText = {
    en: clampWords(book.oneLineEssence.en, 45),
    bm: clampWords(book.oneLineEssence.bm, 45),
  };
  const heartTakeaway: BilingualText = {
    en: clampWords(takeawaySource.en, 34),
    bm: clampWords(takeawaySource.bm, 34),
  };
  const attribution: BilingualText = {
    en: `${authorText} · Book #${book.number}`,
    bm: `${authorText} · Buku #${book.number}`,
  };

  return {
    id: `poster-${book.id}`,
    kind: 'book',
    kicker: pillarLabel,
    hook,
    line,
    artId,
    source,
    headline: hook,
    body,
    heartTakeaway,
    attribution,
    shareCaption: buildShareCaption(hook, line, source),
    defaultBackdrop:
      book.pillar === 'islamic'
        ? 'botanical-olive'
        : book.pillar === 'practice'
          ? 'courtyard-linen'
          : 'dawn-mist',
  };
}

export function buildPlaybookPoster(
  playbook: CrisisPlaybook,
  scriptIndex = 0
): SharePosterPayload {
  const chosenScript = playbook.scripts[scriptIndex] ?? playbook.scripts[0];
  const takeawaySource = chosenScript?.trySaying ?? playbook.urgencyNote;

  const kicker: BilingualText =
    playbook.severity === 'high-stakes'
      ? { en: 'Steady Ground · High-Stakes Support', bm: 'Pegangan Tenang · Krisis Kritikal' }
      : { en: 'In-the-Moment Parent Guide', bm: 'Panduan Saat Genting di Rumah' };

  const copy = PLAYBOOK_POSTER_COPY[playbook.id];
  const hook: BilingualText = copy?.hook ?? {
    en: clampWords(playbook.title.en, 9),
    bm: clampWords(playbook.title.bm, 11),
  };
  const line: BilingualText = copy?.line ?? {
    en: clampWords(takeawaySource.en, 22),
    bm: clampWords(takeawaySource.bm, 26),
  };
  const artId: PosterArtId = copy?.artId ?? 'rain-window-calm';

  const source: BilingualText = {
    en: `Crisis Guide: ${sanitizeText(playbook.title.en)}`,
    bm: `Panduan Saat Genting: ${sanitizeText(playbook.title.bm)}`,
  };

  const body: BilingualText = {
    en: clampWords(playbook.step1RegulateParent.en, 45),
    bm: clampWords(playbook.step1RegulateParent.bm, 45),
  };
  const heartTakeaway: BilingualText = {
    en: clampWords(takeawaySource.en, 34),
    bm: clampWords(takeawaySource.bm, 34),
  };

  return {
    id: `poster-pb-${playbook.id}`,
    kind: 'script',
    kicker,
    hook,
    line,
    artId,
    source,
    headline: hook,
    body,
    heartTakeaway,
    attribution: {
      en: 'Crisis Playbook Guide',
      bm: 'Panduan Saat Genting',
    },
    shareCaption: buildShareCaption(hook, line, source),
    defaultBackdrop: 'evening-lantern',
  };
}

export function buildSpecialNeedsPoster(
  condition: SpecialNeedsConditionGuide
): SharePosterPayload {
  const kicker: BilingualText = {
    en: 'Special Needs & Neurodiversity',
    bm: 'Anak Istimewa & Neurodiversiti',
  };
  const hook: BilingualText = {
    en: sanitizeText(condition.posterHook.en),
    bm: sanitizeText(condition.posterHook.bm),
  };
  const line: BilingualText = {
    en: sanitizeText(condition.posterLine.en),
    bm: sanitizeText(condition.posterLine.bm),
  };
  const source: BilingualText = {
    en: `Nurtura Atlas · ${sanitizeText(condition.shortLabel.en)}`,
    bm: `Nurtura Atlas · ${sanitizeText(condition.shortLabel.bm)}`,
  };
  const body: BilingualText = {
    en: clampWords(condition.oneLineCompass.en, 45),
    bm: clampWords(condition.oneLineCompass.bm, 45),
  };
  const heartTakeaway: BilingualText = {
    en: clampWords(condition.islamicAndRahmahLens.principle.en, 34),
    bm: clampWords(condition.islamicAndRahmahLens.principle.bm, 34),
  };

  return {
    id: `poster-sn-${condition.id}`,
    kind: 'spark',
    kicker,
    hook,
    line,
    artId: condition.posterArtId,
    source,
    headline: hook,
    body,
    heartTakeaway,
    attribution: {
      en: sanitizeText(condition.title.en),
      bm: sanitizeText(condition.title.bm),
    },
    shareCaption: buildShareCaption(hook, line, source),
    defaultBackdrop: 'botanical-olive',
  };
}
