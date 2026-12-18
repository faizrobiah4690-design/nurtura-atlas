import type {
  BilingualText,
  BookEntry,
  CrisisPlaybook,
  SacredWisdomItem,
} from '../types/parenting';
import type { InsightSpark } from './insightSparks';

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
    .replace(/\u2014/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

function clampWords(raw: string, maxWords: number): string {
  const cleaned = sanitizeText(raw);
  const words = cleaned.split(' ');
  if (words.length <= maxWords) return cleaned;
  return `${words.slice(0, maxWords).join(' ').replace(/[,;:]$/, '')}...`;
}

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

export function buildSparkPoster(spark: InsightSpark): SharePosterPayload {
  const headline: BilingualText = {
    en: clampWords(spark.mythPrompt.en, 24),
    bm: clampWords(spark.mythPrompt.bm, 24),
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

  const shareCaption: BilingualText = {
    en: `A gentle parenting reminder for today:\n\n${sanitizeText(spark.truthReveal.en)}\n\n${sanitizeText(spark.oneSentenceToday.en)}\n\nFrom Nurtura Atlas`,
    bm: `Peringatan lembut buat hati kita sebagai ibu dan ayah hari ini:\n\n${sanitizeText(spark.truthReveal.bm)}\n\n${sanitizeText(spark.oneSentenceToday.bm)}\n\nDaripada Nurtura Atlas`,
  };

  return {
    id: `poster-${spark.id}`,
    kind: 'spark',
    kicker: SPARK_KICKERS[spark.category],
    headline,
    body,
    heartTakeaway,
    attribution,
    shareCaption,
    defaultBackdrop: SPARK_BACKDROPS[spark.category],
  };
}

export function buildWisdomPoster(item: SacredWisdomItem): SharePosterPayload {
  const headline: BilingualText = {
    en: clampWords(item.title.en, 24),
    bm: clampWords(item.title.bm, 24),
  };
  const body: BilingualText = {
    en: clampWords(item.translation.en, 45),
    bm: clampWords(item.translation.bm, 45),
  };
  const heartTakeaway: BilingualText = {
    en: clampWords(item.universalReflection.en, 34),
    bm: clampWords(item.universalReflection.bm, 34),
  };

  const shareCaption: BilingualText = {
    en: `${sanitizeText(item.sourceRef.en)}: ${sanitizeText(item.title.en)}\n\n"${sanitizeText(item.translation.en)}"\n\n${sanitizeText(item.universalReflection.en)}\n\nShared from Nurtura Atlas`,
    bm: `${sanitizeText(item.sourceRef.bm)}: ${sanitizeText(item.title.bm)}\n\n"${sanitizeText(item.translation.bm)}"\n\n${sanitizeText(item.universalReflection.bm)}\n\nDikongsi daripada Nurtura Atlas`,
  };

  return {
    id: `poster-${item.id}`,
    kind: 'wisdom',
    kicker: item.sourceRef,
    arabicText: item.arabic,
    headline,
    body,
    heartTakeaway,
    attribution: item.sourceRef,
    shareCaption,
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

  const headline: BilingualText = {
    en: clampWords(book.title, 24),
    bm: clampWords(book.malayTitle ?? book.title, 24),
  };
  const body: BilingualText = {
    en: clampWords(book.oneLineEssence.en, 45),
    bm: clampWords(book.oneLineEssence.bm, 45),
  };
  const heartTakeaway: BilingualText = {
    en: clampWords(takeawaySource.en, 34),
    bm: clampWords(takeawaySource.bm, 34),
  };

  const authorText = book.authors.slice(0, 2).join(', ');
  const attribution: BilingualText = {
    en: `${authorText} · Book #${book.number}`,
    bm: `${authorText} · Buku #${book.number}`,
  };

  const shareCaption: BilingualText = {
    en: `Key wisdom from "${sanitizeText(book.title)}" (${authorText}):\n\n${sanitizeText(book.oneLineEssence.en)}\n\nWords to try: ${sanitizeText(takeawaySource.en)}\n\nFrom Nurtura Atlas`,
    bm: `Intipati tenang daripada "${sanitizeText(book.malayTitle ?? book.title)}" (${authorText}):\n\n${sanitizeText(book.oneLineEssence.bm)}\n\nKata untuk dicuba: ${sanitizeText(takeawaySource.bm)}\n\nDaripada Nurtura Atlas`,
  };

  return {
    id: `poster-${book.id}`,
    kind: 'book',
    kicker: pillarLabel,
    headline,
    body,
    heartTakeaway,
    attribution,
    shareCaption,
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

  const headline: BilingualText = {
    en: clampWords(playbook.title.en, 24),
    bm: clampWords(playbook.title.bm, 24),
  };
  const body: BilingualText = {
    en: clampWords(playbook.step1RegulateParent.en, 45),
    bm: clampWords(playbook.step1RegulateParent.bm, 45),
  };
  const heartTakeaway: BilingualText = {
    en: clampWords(takeawaySource.en, 34),
    bm: clampWords(takeawaySource.bm, 34),
  };

  const shareCaption: BilingualText = {
    en: `For tough moments (${sanitizeText(playbook.title.en)}):\n\nFirst, steady yourself: ${sanitizeText(playbook.step1RegulateParent.en)}\n\nWords to say: ${sanitizeText(takeawaySource.en)}\n\nFrom Nurtura Atlas`,
    bm: `Buat saat sukar di rumah (${sanitizeText(playbook.title.bm)}):\n\nTenangkan diri dahulu: ${sanitizeText(playbook.step1RegulateParent.bm)}\n\nSkrip lembut: ${sanitizeText(takeawaySource.bm)}\n\nDaripada Nurtura Atlas`,
  };

  return {
    id: `poster-pb-${playbook.id}`,
    kind: 'script',
    kicker,
    headline,
    body,
    heartTakeaway,
    attribution: {
      en: 'Crisis Playbook Guide',
      bm: 'Panduan Saat Genting',
    },
    shareCaption,
    defaultBackdrop: 'evening-lantern',
  };
}
