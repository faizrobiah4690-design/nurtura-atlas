import type {
  AbiUmmiSection,
  AgeStageGuide,
  BilingualText,
  BookEntry,
  ConvergenceLaw,
  CrisisPlaybook,
  CurriculumModule,
  LovePathwayComparison,
  NeurobiologyThinker,
  Pillar,
  SacredWisdomItem,
  SexEdStageGuide,
  SingleParentTrack,
} from '../types/parenting';
import type { InsightSpark } from './insightSparks';
import type { SpecialNeedsConditionGuide } from './specialNeeds/types';
import type {
  BrainStateZone,
  ScenarioDilemma,
  ScriptTranslationItem,
  TarbiyahWedge,
} from './interactiveLabs';
import type {
  StudioBrainZoneId,
  StudioNeuroSubView,
  StudioTranslatorCategory,
} from './videos/studioDeepLabVideos';
import type {
  StudioScenarioId,
  StudioTarbiyahId,
} from './videos/studioScenarioTarbiyahVideos';
import type { ParentsSubpage, ResetSubView } from '../utils/router';
import type { FlagshipTopicPoster } from './topicPosterArt';
import {
  AGE_COMPASS_OVERVIEW_TOPIC_META,
  AGE_STAGE_TOPIC_META,
  BOOK_POSTER_COPY,
  BOOK_POSTER_META,
  BRAIN_ZONE_TOPIC_META,
  CONVERGENCE_LAW_TOPIC_META,
  CONVERGENCE_OVERVIEW_TOPIC_META,
  CURRICULUM_OVERVIEW_TOPIC_META,
  CURRICULUM_STEP_TOPIC_META,
  LIBRARY_PILLAR_TOPIC_META,
  LOVE_PATHWAY_META,
  MALAYSIA_PATHWAY_TOPIC_META,
  NEURO_SUBVIEW_TOPIC_META,
  PARENTS_SUBPAGE_TOPIC_META,
  PLAYBOOK_POSTER_COPY,
  PLAYBOOK_POSTER_META,
  RESET_TOPIC_META,
  SCENARIO_TOPIC_META,
  SEX_ED_STAGE_META,
  SINGLE_PARENT_TRACK_TOPIC_META,
  SPARK_POSTER_COPY,
  SPARK_POSTER_META,
  SPECIAL_NEEDS_CONDITION_ART,
  SPECIAL_NEEDS_CONDITION_META,
  SPECIAL_NEEDS_OVERVIEW_TOPIC_META,
  TARBIYAH_TOPIC_META,
  THINKER_META,
  TRANSLATOR_CATEGORY_TOPIC_META,
  TRANSLATOR_ITEM_META,
  WISDOM_POSTER_COPY,
  WISDOM_POSTER_META,
  getBookInfographicArtPair,
  getLovePathwayArtPair,
  getPlaybookInfographicArtPair,
  getSexEdStageArtPair,
  getSparkInfographicArtPair,
  getThinkerArtPair,
  getTranslatorItemArtPair,
  getWisdomInfographicArtPair,
  type PosterArtId,
  type TopicInfographicMeta,
} from './posterCopy';

export type { PosterArtId };

export type PosterBackdropId =
  | 'courtyard-linen'
  | 'botanical-olive'
  | 'evening-lantern'
  | 'dawn-mist';

export type PosterAspect = 'feed-4x5' | 'story-9x16';
export type PosterKind = 'spark' | 'wisdom' | 'book' | 'script';
export type PosterLayoutMode =
  | 'infographic'
  | 'script-swap'
  | 'quote-card'
  | 'flagship-art';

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
  // Extended archival infographic metadata
  infographicArtSrc?: string;
  infographicArtSrcEn?: string;
  flagshipPosterSrc?: string;
  accentWord?: BilingualText;
  points?: BilingualText[];
  scriptSwap?: {
    insteadOf: BilingualText;
    trySaying: BilingualText;
  };
  defaultLayout?: PosterLayoutMode;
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

const SITE_URL = 'https://nurtura-atlas.myedulab.workers.dev';

function sanitizeText(raw: string): string {
  return raw
    .replace(/[\u2013\u2014]/g, ', ')
    .replace(/[#!]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function sanitizeMultiline(raw: string): string {
  return raw
    .split('\n')
    .map((line) => sanitizeText(line))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function sanitizeBilingual(text: BilingualText): BilingualText {
  return {
    en: sanitizeText(text.en),
    bm: sanitizeText(text.bm),
  };
}

function sanitizePoints(points: BilingualText[]): BilingualText[] {
  return points.map((p) => sanitizeBilingual(p));
}

function sanitizeSwap(swap: {
  insteadOf: BilingualText;
  trySaying: BilingualText;
}): { insteadOf: BilingualText; trySaying: BilingualText } {
  return {
    insteadOf: sanitizeBilingual(swap.insteadOf),
    trySaying: sanitizeBilingual(swap.trySaying),
  };
}

function artPairProps(pair: { bm: string; en?: string }): {
  infographicArtSrc: string;
  infographicArtSrcEn?: string;
} {
  return pair.en
    ? { infographicArtSrc: pair.bm, infographicArtSrcEn: pair.en }
    : { infographicArtSrc: pair.bm };
}

function metaArtProps(meta: TopicInfographicMeta): {
  infographicArtSrc: string;
  infographicArtSrcEn?: string;
} {
  return meta.infographicArtSrcEn
    ? {
        infographicArtSrc: meta.infographicArtSrc,
        infographicArtSrcEn: meta.infographicArtSrcEn,
      }
    : { infographicArtSrc: meta.infographicArtSrc };
}

function clampWords(raw: string, maxWords: number): string {
  const cleaned = sanitizeText(raw);
  const words = cleaned.split(' ').filter(Boolean);
  if (words.length <= maxWords) return cleaned;
  return finalizePointSentence(words.slice(0, maxWords).join(' '));
}

const DANGLING_END_WORDS = new Set([
  'a', 'an', 'the', 'and', 'or', 'but', 'to', 'of', 'in', 'on', 'at', 'by',
  'for', 'with', 'from', 'into', 'onto', 'upon', 'as', 'if', 'is', 'are',
  'was', 'were', 'be', 'been', 'that', 'this', 'which', 'who', 'whose',
  'when', 'while', 'where', 'once', 'before', 'after', 'until', 'without',
  'because', 'through', 'toward', 'towards', 'about', 'against', 'between',
  'their', 'your', 'our', 'his', 'her', 'its', 'my',
  'dan', 'atau', 'tetapi', 'ke', 'di', 'dari', 'daripada', 'kepada', 'untuk',
  'bagi', 'dengan', 'yang', 'jika', 'bila', 'apabila', 'sebelum', 'selepas',
  'hingga', 'sehingga', 'tanpa', 'kerana', 'melalui', 'terhadap', 'tentang',
  'antara', 'sambil', 'seperti', 'ialah', 'adalah', 'dalam', 'atas', 'pada',
  'oleh', 'agar', 'supaya', 'serta', 'namun', 'walaupun', 'tidak', 'bukan',
  'mengikut', 'merentas', 'sebagai', 'secara', 'selain', 'sepanjang', 'sekitar',
  'seorang', 'sebuah', 'lebih', 'paling',
  'sangat', 'amat', 'sudah', 'telah', 'sedang', 'akan', 'boleh', 'perlu',
  'mesti', 'hanya', 'terus', 'mula',
]);

function stripUnmatchedWrappers(text: string): string {
  let s = text.trim();
  const openCount = (s.match(/\(/g) || []).length;
  const closeCount = (s.match(/\)/g) || []).length;
  if (openCount > closeCount) {
    const idx = s.lastIndexOf('(');
    if (idx > 0) {
      s = s.slice(0, idx).trim();
    } else {
      s = s.replace(/\(/g, '');
    }
  } else if (closeCount > openCount) {
    s = s.replace(/\)/g, '');
  }
  const dqCount = (s.match(/"/g) || []).length;
  if (dqCount % 2 !== 0) {
    s = s.replace(/"/g, '');
  }
  return s.replace(/\s+/g, ' ').trim();
}

function finalizePointSentence(raw: string): string {
  let s = stripUnmatchedWrappers(raw).replace(/[\s,;:\u2026]+$/g, '').trim();
  s = s.replace(/\.{2,}$/g, '').trim();
  const words = s.split(' ').filter(Boolean);
  while (words.length > 4) {
    const lastClean = words[words.length - 1]
      .toLowerCase()
      .replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, '');
    if (DANGLING_END_WORDS.has(lastClean)) {
      words.pop();
    } else {
      break;
    }
  }
  s = words.join(' ').replace(/[\s,;:\u2026]+$/g, '').trim();
  s = stripUnmatchedWrappers(s).replace(/[\s,;:\u2026]+$/g, '').trim();
  if (!s) return '';
  if (/[.?]$/.test(s)) return s;
  return `${s}.`;
}

function splitSentencesRespectingQuotes(text: string): string[] {
  const sentences: string[] = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '"') inQuotes = !inQuotes;
    current += ch;
    if (!inQuotes && (ch === '.' || ch === '?')) {
      const next = text[i + 1];
      if (!next || next === ' ' || next === '\n') {
        if (current.trim()) sentences.push(current.trim());
        current = '';
      }
    }
  }
  if (current.trim()) sentences.push(current.trim());
  return sentences.length > 0 ? sentences : [text];
}

function concisePoint(raw: string, maxWords = 24): string {
  const cleaned = sanitizeText(raw)
    .replace(/\u2026/g, '')
    .replace(/\.{3,}/g, '')
    .trim();
  if (!cleaned) return '';

  const wordCount = (t: string) => t.split(/\s+/).filter(Boolean).length;
  if (wordCount(cleaned) <= maxWords) {
    return finalizePointSentence(cleaned);
  }

  const sentenceMatches = splitSentencesRespectingQuotes(cleaned);
  const firstSentence = (sentenceMatches[0] ?? '').trim();
  if (
    firstSentence &&
    wordCount(firstSentence) >= 4 &&
    wordCount(firstSentence) <= maxWords
  ) {
    return finalizePointSentence(firstSentence);
  }

  const clauseSource =
    wordCount(firstSentence) > maxWords ? firstSentence : cleaned;
  const clauses = clauseSource.split(/[;:]/).map((c) => c.trim()).filter(Boolean);
  if (clauses.length > 1) {
    let acc = clauses[0];
    if (wordCount(acc) >= 5 && wordCount(acc) <= maxWords) {
      for (let i = 1; i < clauses.length; i++) {
        const candidate = `${acc}; ${clauses[i]}`;
        if (wordCount(candidate) <= maxWords) {
          acc = candidate;
        } else {
          break;
        }
      }
      return finalizePointSentence(acc);
    }
  }

  const commaParts = clauseSource.split(',').map((c) => c.trim()).filter(Boolean);
  if (commaParts.length > 1) {
    let acc = '';
    for (const part of commaParts) {
      const candidate = acc ? `${acc}, ${part}` : part;
      if (wordCount(candidate) <= maxWords) {
        acc = candidate;
      } else {
        break;
      }
    }
    if (acc && wordCount(acc) >= 5) {
      return finalizePointSentence(acc);
    }
  }

  const words = clauseSource.split(/\s+/).filter(Boolean).slice(0, maxWords);
  return finalizePointSentence(words.join(' '));
}

function clampPoint(raw: BilingualText, maxWords = 18): BilingualText {
  return {
    en: concisePoint(raw.en, maxWords),
    bm: concisePoint(raw.bm, maxWords),
  };
}

function pickAccentPhrase(hook: BilingualText): BilingualText {
  const pick = (text: string) => {
    const firstChunk = sanitizeText(text)
      .split(/[,;:?]/)[0]
      .replace(/["()]/g, '')
      .trim();
    const words = firstChunk.split(/\s+/).filter(Boolean);
    if (words.length <= 2) return words.join(' ').replace(/\.$/, '');
    return words.slice(0, 2).join(' ').replace(/\.$/, '');
  };
  return {
    en: pick(hook.en),
    bm: pick(hook.bm),
  };
}

function ensureAccentMatch(
  hook: BilingualText,
  preferred?: BilingualText
): BilingualText {
  const fallback = pickAccentPhrase(hook);
  const pickSide = (h: string, pref: string | undefined, fb: string) => {
    const p = pref?.trim() ?? '';
    if (p && h.toLowerCase().includes(p.toLowerCase())) {
      return p;
    }
    return fb;
  };
  return {
    en: pickSide(hook.en, preferred?.en, fallback.en),
    bm: pickSide(hook.bm, preferred?.bm, fallback.bm),
  };
}

function buildShareCaption(
  hook: BilingualText,
  line: BilingualText,
  source: BilingualText,
  pathSuffix = ''
): BilingualText {
  const url = pathSuffix ? `${SITE_URL}${pathSuffix}` : SITE_URL;
  return {
    en: `${hook.en}\n\n${line.en}\n\n${source.en}\n\nMore calm guides: ${url}`,
    bm: `${hook.bm}\n\n${line.bm}\n\n${source.bm}\n\nPanduan tenang lain: ${url}`,
  };
}

function buildMetaPoints(
  meta: TopicInfographicMeta | undefined,
  fallback: BilingualText[]
): BilingualText[] {
  if (meta && meta.points.length > 0) {
    return meta.points.slice(0, 4).map((p) => clampPoint(p, 24));
  }
  return fallback.slice(0, 3).map((p) => clampPoint(p, 24));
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
  const meta = SPARK_POSTER_META[spark.id];
  const hook: BilingualText = meta?.hook
    ? sanitizeBilingual(meta.hook)
    : copy?.hook ?? {
        en: clampWords(spark.mythPrompt.en, 9),
        bm: clampWords(spark.mythPrompt.bm, 11),
      };
  const line: BilingualText = meta?.line
    ? sanitizeBilingual(meta.line)
    : copy?.line ?? {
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

  const points: BilingualText[] = meta?.points
    ? sanitizePoints(meta.points)
    : [
        clampPoint(spark.truthReveal, 16),
        clampPoint(spark.oneSentenceToday, 16),
        clampPoint(
          {
            en: 'Pause briefly and anchor warmth before correcting.',
            bm: 'Berhenti sejenak dan hadirkan kasih sebelum menegur.',
          },
          14
        ),
      ];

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
    shareCaption: buildShareCaption(hook, line, source, '/atlas/sparks'),
    defaultBackdrop: SPARK_BACKDROPS[spark.category],
    ...artPairProps(getSparkInfographicArtPair(spark.id)),
    accentWord: ensureAccentMatch(hook, meta?.accentWord),
    points,
    ...(meta?.scriptSwap ? { scriptSwap: sanitizeSwap(meta.scriptSwap) } : {}),
    defaultLayout: 'infographic',
  };
}

export function buildWisdomPoster(item: SacredWisdomItem): SharePosterPayload {
  const copy = WISDOM_POSTER_COPY[item.id];
  const meta = WISDOM_POSTER_META[item.id];
  const hook: BilingualText = meta?.hook
    ? sanitizeBilingual(meta.hook)
    : copy?.hook ?? {
        en: clampWords(item.title.en, 9),
        bm: clampWords(item.title.bm, 11),
      };
  const line: BilingualText = meta?.line
    ? sanitizeBilingual(meta.line)
    : copy?.line ?? {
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

  const points: BilingualText[] = meta?.points
    ? sanitizePoints(meta.points)
    : [
        clampPoint(item.title, 20),
        clampPoint(item.universalReflection, 24),
        clampPoint(item.scienceBridge, 24),
      ];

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
    shareCaption: buildShareCaption(hook, line, source, '/start/wisdom'),
    defaultBackdrop: item.category === 'dua' ? 'dawn-mist' : 'botanical-olive',
    ...artPairProps(getWisdomInfographicArtPair(item.id)),
    accentWord: ensureAccentMatch(hook, meta?.accentWord),
    points,
    ...(meta?.scriptSwap ? { scriptSwap: sanitizeSwap(meta.scriptSwap) } : {}),
    defaultLayout: 'infographic',
  };
}

export function buildBookPoster(book: BookEntry): SharePosterPayload {
  const pillarLabel: BilingualText =
    book.pillar === 'science'
      ? { en: `Book #${book.number} · Brain Science`, bm: `Buku #${book.number} · Sains Otak` }
      : book.pillar === 'practice'
        ? { en: `Book #${book.number} · Family Craft`, bm: `Buku #${book.number} · Amalan Keluarga` }
        : { en: `Book #${book.number} · Timeless Tarbiyah`, bm: `Buku #${book.number} · Tarbiyah Islami` };

  const firstScript = book.inTheMomentScripts[0];
  const rawScript = firstScript?.trySaying;
  const fallbackTakeaway = book.keyTakeaways[0] ?? book.oneLineEssence;
  const takeawaySource = rawScript ?? fallbackTakeaway;

  const copy = BOOK_POSTER_COPY[book.number];
  const meta = BOOK_POSTER_META[book.number];
  const hook: BilingualText = meta?.hook
    ? sanitizeBilingual(meta.hook)
    : copy?.hook ?? {
        en: clampWords(book.title, 9),
        bm: clampWords(book.malayTitle ?? book.title, 11),
      };
  const line: BilingualText = meta?.line
    ? sanitizeBilingual(meta.line)
    : copy?.line ?? {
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

  const points: BilingualText[] = meta?.points
    ? sanitizePoints(meta.points)
    : (book.keyTakeaways.length > 0 ? book.keyTakeaways : [book.oneLineEssence])
        .slice(0, 3)
        .map((item) => clampPoint(item, 24));

  const scriptSwap = meta?.scriptSwap
    ? sanitizeSwap(meta.scriptSwap)
    : firstScript
      ? {
          insteadOf: sanitizeBilingual(firstScript.insteadOf),
          trySaying: sanitizeBilingual(firstScript.trySaying),
        }
      : undefined;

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
    shareCaption: buildShareCaption(
      hook,
      line,
      source,
      `/library/book/${book.number}`
    ),
    defaultBackdrop:
      book.pillar === 'islamic'
        ? 'botanical-olive'
        : book.pillar === 'practice'
          ? 'courtyard-linen'
          : 'dawn-mist',
    ...artPairProps(getBookInfographicArtPair(book.number)),
    accentWord: ensureAccentMatch(hook, meta?.accentWord),
    points,
    scriptSwap,
    defaultLayout: 'infographic',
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
  const meta = PLAYBOOK_POSTER_META[playbook.id];
  const hook: BilingualText = meta?.hook
    ? sanitizeBilingual(meta.hook)
    : copy?.hook ?? {
        en: clampWords(playbook.title.en, 9),
        bm: clampWords(playbook.title.bm, 11),
      };
  const line: BilingualText = meta?.line
    ? sanitizeBilingual(meta.line)
    : copy?.line ?? {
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

  const points: BilingualText[] = meta?.points
    ? sanitizePoints(meta.points)
    : [
        clampPoint(playbook.step1RegulateParent, 17),
        clampPoint(playbook.step2BeneathBehavior, 17),
        clampPoint(playbook.longTermPrevention[0] ?? playbook.urgencyNote, 17),
      ];

  const scriptSwap =
    scriptIndex === 0 && meta?.scriptSwap
      ? sanitizeSwap(meta.scriptSwap)
      : chosenScript
        ? {
            insteadOf: sanitizeBilingual(chosenScript.insteadOf),
            trySaying: sanitizeBilingual(chosenScript.trySaying),
          }
        : undefined;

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
    shareCaption: buildShareCaption(
      hook,
      line,
      source,
      `/playbooks/${playbook.id}`
    ),
    defaultBackdrop: 'evening-lantern',
    ...artPairProps(getPlaybookInfographicArtPair(playbook.id)),
    accentWord: ensureAccentMatch(hook, meta?.accentWord),
    points,
    scriptSwap,
    defaultLayout: 'infographic',
  };
}

export function buildSpecialNeedsPoster(
  condition: SpecialNeedsConditionGuide
): SharePosterPayload {
  const meta = SPECIAL_NEEDS_CONDITION_META[condition.id];
  const kicker: BilingualText = {
    en: 'Special Needs & Neurodiversity',
    bm: 'Anak Istimewa & Neurodiversiti',
  };
  const hook: BilingualText = meta?.hook
    ? sanitizeBilingual(meta.hook)
    : sanitizeBilingual(condition.posterHook);
  const line: BilingualText = meta?.line
    ? sanitizeBilingual(meta.line)
    : sanitizeBilingual(condition.posterLine);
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

  const firstScript = condition.parentScripts[0];
  const points: BilingualText[] = meta?.points
    ? sanitizePoints(meta.points)
    : [
        clampPoint(condition.oneLineCompass, 17),
        clampPoint(
          condition.dailyHomeToolkit[0]?.steps[0] ??
            condition.hiddenStrengths[0] ??
            condition.oneLineCompass,
          17
        ),
        clampPoint(condition.islamicAndRahmahLens.principle, 17),
      ];

  const scriptSwap = meta?.scriptSwap
    ? sanitizeSwap(meta.scriptSwap)
    : firstScript
      ? {
          insteadOf: sanitizeBilingual(firstScript.insteadOf),
          trySaying: sanitizeBilingual(firstScript.trySaying),
        }
      : undefined;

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
    shareCaption: buildShareCaption(
      hook,
      line,
      source,
      `/special-needs/${condition.id}`
    ),
    defaultBackdrop: 'botanical-olive',
    infographicArtSrc: SPECIAL_NEEDS_CONDITION_ART[condition.id],
    accentWord: ensureAccentMatch(hook, meta?.accentWord),
    points,
    scriptSwap,
    defaultLayout: 'infographic',
  };
}

// ---------------------------------------------------------------------------
// New Topic Poster Builders
// ---------------------------------------------------------------------------

export function buildCurriculumOverviewPoster(): SharePosterPayload {
  const hook: BilingualText = {
    en: 'Start calm parenting with yourself first.',
    bm: 'Mulakan didikan tenang dengan diri dahulu.',
  };
  const line: BilingualText = {
    en: 'Seven calm steps moving from adult regulation to brain wisdom, warmth, boundaries, rhythm, resilience, and faith.',
    bm: 'Tujuh langkah tenang daripada kawalan diri ke sains otak, rasa selamat, sempadan, ritma, daya tahan, dan iman.',
  };
  const source: BilingualText = {
    en: 'Nurtura Atlas · 7-Step Curriculum',
    bm: 'Nurtura Atlas · Kurikulum 7 Langkah',
  };
  return {
    id: 'curriculum-overview',
    kind: 'spark',
    kicker: {
      en: 'Core Curriculum · 7 Steps',
      bm: 'Kurikulum Teras · 7 Langkah',
    },
    hook,
    line,
    artId: 'calm-eye-level',
    source,
    headline: hook,
    body: line,
    heartTakeaway: line,
    attribution: source,
    shareCaption: buildShareCaption(hook, line, source, '/start/curriculum'),
    defaultBackdrop: 'courtyard-linen',
    ...metaArtProps(CURRICULUM_OVERVIEW_TOPIC_META),
    accentWord: ensureAccentMatch(hook, CURRICULUM_OVERVIEW_TOPIC_META.accentWord),
    points: buildMetaPoints(CURRICULUM_OVERVIEW_TOPIC_META, []),
    defaultLayout: 'infographic',
  };
}

export function buildCurriculumStepPoster(
  mod: CurriculumModule
): SharePosterPayload {
  const meta = CURRICULUM_STEP_TOPIC_META[mod.stepNumber] ?? CURRICULUM_OVERVIEW_TOPIC_META;
  const hook: BilingualText = sanitizeBilingual(mod.title);
  const line: BilingualText = meta.line
    ? sanitizeBilingual(meta.line)
    : sanitizeBilingual(mod.newUnderstanding);
  const source: BilingualText = {
    en: `Curriculum Step ${mod.stepNumber} · ${mod.estimatedMinutes} min`,
    bm: `Langkah ${mod.stepNumber} Kurikulum · ${mod.estimatedMinutes} minit`,
  };
  return {
    id: `curriculum-step-${mod.stepNumber}`,
    kind: 'spark',
    kicker: {
      en: `Step ${mod.stepNumber} of 7 · Nurtura Atlas`,
      bm: `Langkah ${mod.stepNumber} daripada 7 · Nurtura Atlas`,
    },
    hook,
    line,
    artId: 'calm-eye-level',
    source,
    headline: hook,
    body: {
      en: clampWords(mod.newUnderstanding.en, 45),
      bm: clampWords(mod.newUnderstanding.bm, 45),
    },
    heartTakeaway: {
      en: clampWords(mod.universalReflection.en, 34),
      bm: clampWords(mod.universalReflection.bm, 34),
    },
    attribution: source,
    shareCaption: buildShareCaption(
      hook,
      line,
      source,
      `/start/curriculum/step-${mod.stepNumber}`
    ),
    defaultBackdrop: mod.stepNumber === 7 ? 'botanical-olive' : 'courtyard-linen',
    ...metaArtProps(meta),
    accentWord: ensureAccentMatch(hook, meta.accentWord),
    points: sanitizePoints(meta.points),
    defaultLayout: 'infographic',
  };
}

export function buildAgeCompassOverviewPoster(): SharePosterPayload {
  const hook: BilingualText = {
    en: 'Match guidance to your child’s real stage.',
    bm: 'Selaraskan bimbingan dengan fasa sebenar anak.',
  };
  const line: BilingualText = {
    en: 'From newborn safety to young adult consultation, every age brings a new brain task and calmer way to lead.',
    bm: 'Daripada keselamatan bayi hingga musyawarah anak dewasa, setiap usia membawa tugas otak dan cara bimbingan berbeza.',
  };
  const source: BilingualText = {
    en: 'Nurtura Atlas · 6-Stage Age Compass',
    bm: 'Nurtura Atlas · Kompas 6 Fasa Usia',
  };
  return {
    id: 'compass-overview',
    kind: 'spark',
    kicker: {
      en: 'Age Compass · 0 to 18+',
      bm: 'Kompas Usia · 0 hingga 18+',
    },
    hook,
    line,
    artId: 'toddler-wooden-blocks',
    source,
    headline: hook,
    body: line,
    heartTakeaway: line,
    attribution: source,
    shareCaption: buildShareCaption(hook, line, source, '/compass'),
    defaultBackdrop: 'courtyard-linen',
    ...metaArtProps(AGE_COMPASS_OVERVIEW_TOPIC_META),
    accentWord: ensureAccentMatch(hook, AGE_COMPASS_OVERVIEW_TOPIC_META.accentWord),
    points: sanitizePoints(AGE_COMPASS_OVERVIEW_TOPIC_META.points),
    defaultLayout: 'infographic',
  };
}

export function buildAgeStagePoster(stage: AgeStageGuide): SharePosterPayload {
  const meta = AGE_STAGE_TOPIC_META[stage.id] ?? AGE_COMPASS_OVERVIEW_TOPIC_META;
  const firstScript = stage.keyScripts[0];
  const hook: BilingualText = sanitizeBilingual(stage.title);
  const line: BilingualText = meta.line
    ? sanitizeBilingual(meta.line)
    : sanitizeBilingual(stage.headline);
  const source: BilingualText = {
    en: `Age Compass · ${sanitizeText(stage.ageRange.en)}`,
    bm: `Kompas Usia · ${sanitizeText(stage.ageRange.bm)}`,
  };
  const artMap: Record<AgeStageGuide['id'], PosterArtId> = {
    newborn: 'newborn-finger-grip',
    toddler: 'toddler-wooden-blocks',
    early: 'kampung-garden-run',
    middle: 'calm-eye-level',
    teen: 'porch-dusk-talk',
    adult: 'family-tea-table',
  };

  return {
    id: `stage-${stage.id}`,
    kind: 'spark',
    kicker: {
      en: `Age Stage · ${sanitizeText(stage.ageRange.en)}`,
      bm: `Fasa Usia · ${sanitizeText(stage.ageRange.bm)}`,
    },
    hook,
    line,
    artId: artMap[stage.id],
    source,
    headline: hook,
    body: {
      en: clampWords(stage.primaryDevelopmentalTask.en, 45),
      bm: clampWords(stage.primaryDevelopmentalTask.bm, 45),
    },
    heartTakeaway: line,
    attribution: source,
    shareCaption: buildShareCaption(
      hook,
      line,
      source,
      `/compass/${stage.id}`
    ),
    defaultBackdrop: stage.id === 'teen' ? 'evening-lantern' : 'courtyard-linen',
    ...metaArtProps(meta),
    accentWord: ensureAccentMatch(hook, meta.accentWord),
    points: sanitizePoints(meta.points),
    scriptSwap: firstScript
      ? {
          insteadOf: sanitizeBilingual(firstScript.insteadOf),
          trySaying: sanitizeBilingual(firstScript.trySaying),
        }
      : undefined,
    defaultLayout: 'infographic',
  };
}

export function buildConvergenceOverviewPoster(): SharePosterPayload {
  const hook: BilingualText = {
    en: 'Where science and wisdom share ten laws.',
    bm: 'Sepuluh hukum pertemuan sains dan hikmah.',
  };
  const line: BilingualText = {
    en: 'Across fifty foundational books, neuroscience, global family practice, and prophetic mercy converge on ten quiet habits.',
    bm: 'Merentas lima puluh buku induk, neurosains, amalan sejagat, dan rahmah Nabawi sepakat pada sepuluh tabiat harian.',
  };
  const source: BilingualText = {
    en: 'Nurtura Atlas · 10 Convergence Laws',
    bm: 'Nurtura Atlas · 10 Hukum Pertemuan',
  };
  return {
    id: 'convergence-overview',
    kind: 'spark',
    kicker: {
      en: 'Convergence Atlas · 3 Pillars',
      bm: 'Atlas Pertemuan · 3 Teras',
    },
    hook,
    line,
    artId: 'family-tea-table',
    source,
    headline: hook,
    body: line,
    heartTakeaway: line,
    attribution: source,
    shareCaption: buildShareCaption(hook, line, source, '/convergence'),
    defaultBackdrop: 'botanical-olive',
    ...metaArtProps(CONVERGENCE_OVERVIEW_TOPIC_META),
    accentWord: ensureAccentMatch(hook, CONVERGENCE_OVERVIEW_TOPIC_META.accentWord),
    points: sanitizePoints(CONVERGENCE_OVERVIEW_TOPIC_META.points),
    defaultLayout: 'infographic',
  };
}

export function buildConvergenceLawPoster(
  law: ConvergenceLaw,
  index: number
): SharePosterPayload {
  const num = index + 1;
  const meta = CONVERGENCE_LAW_TOPIC_META[law.id] ?? CONVERGENCE_OVERVIEW_TOPIC_META;
  const hook: BilingualText = sanitizeBilingual(law.title);
  const line: BilingualText = meta.line
    ? sanitizeBilingual(meta.line)
    : sanitizeBilingual(law.principle);
  const source: BilingualText = {
    en: `Convergence Law ${num} of 10 · Nurtura Atlas`,
    bm: `Hukum Pertemuan ${num} daripada 10 · Nurtura Atlas`,
  };
  return {
    id: law.id,
    kind: 'spark',
    kicker: {
      en: `Universal Law ${num} · Three Pillars`,
      bm: `Hukum Sejagat ${num} · Tiga Teras`,
    },
    hook,
    line,
    artId: 'misty-forest-path',
    source,
    headline: hook,
    body: {
      en: clampWords(law.principle.en, 45),
      bm: clampWords(law.principle.bm, 45),
    },
    heartTakeaway: {
      en: clampWords(law.dailyHabit.en, 34),
      bm: clampWords(law.dailyHabit.bm, 34),
    },
    attribution: source,
    shareCaption: buildShareCaption(
      hook,
      line,
      source,
      `/convergence/${law.id}`
    ),
    defaultBackdrop: 'botanical-olive',
    ...metaArtProps(meta),
    accentWord: ensureAccentMatch(hook, meta.accentWord),
    points: sanitizePoints(meta.points),
    defaultLayout: 'infographic',
  };
}

export function buildLibraryPillarPoster(
  pillar: Pillar | 'all'
): SharePosterPayload {
  const meta = LIBRARY_PILLAR_TOPIC_META[pillar];
  const copyMap: Record<
    Pillar | 'all',
    { hook: BilingualText; line: BilingualText; kicker: BilingualText; artId: PosterArtId; bg: PosterBackdropId }
  > = {
    all: {
      hook: {
        en: 'Fifty books, three pillars, one calm atlas.',
        bm: 'Lima puluh buku, tiga teras, satu atlas tenang.',
      },
      line: {
        en: 'Brain science, global family craft, and timeless Islamic wisdom distilled into daily scripts and simple habits.',
        bm: 'Sains otak, amalan keluarga sejagat, dan hikmah Islam disarikan kepada skrip harian dan tabiat mudah.',
      },
      kicker: { en: 'Nurtura Library · 50 Books', bm: 'Perpustakaan Nurtura · 50 Buku' },
      artId: 'family-tea-table',
      bg: 'courtyard-linen',
    },
    science: {
      hook: {
        en: 'Brain science explains what anger misreads.',
        bm: 'Sains otak menjelaskan apa yang kemarahan salah tafsir.',
      },
      line: {
        en: 'Twenty landmark books on attachment, emotion regulation, sleep, play, and the maturing prefrontal brain.',
        bm: 'Dua puluh karya induk tentang ikatan kasih, emosi, tidur, bermain, dan kematangan otak pemikir.',
      },
      kicker: { en: 'Pillar 1 · Brain Science', bm: 'Teras 1 · Sains Otak' },
      artId: 'calm-eye-level',
      bg: 'dawn-mist',
    },
    practice: {
      hook: {
        en: 'Shape the home rhythm before nagging kids.',
        bm: 'Susun ritma rumah sebelum menegur anak berulang.',
      },
      line: {
        en: 'Fifteen global parenting classics turning clutter, morning rush, and sibling rivalry into calm cooperation.',
        bm: 'Lima belas karya amalan sejagat menukar serabut, kelam-kabut pagi, dan pergaduhan kepada kerjasama.',
      },
      kicker: { en: 'Pillar 2 · Daily Practice', bm: 'Teras 2 · Amalan Harian' },
      artId: 'family-tea-table',
      bg: 'courtyard-linen',
    },
    islamic: {
      hook: {
        en: 'Timeless mercy builds stronger hearts than fear.',
        bm: 'Rahmah abadi membina jiwa lebih kukuh daripada takut.',
      },
      line: {
        en: 'Fifteen classical and modern Islamic works anchoring lived qudwah, dignity, privacy, and steadfast family dua.',
        bm: 'Lima belas karya klasik dan moden memancangkan teladan hidup, maruah, privasi, dan doa keluarga.',
      },
      kicker: { en: 'Pillar 3 · Islamic Tarbiyah', bm: 'Teras 3 · Tarbiyah Islami' },
      artId: 'quran-rehal-light',
      bg: 'botanical-olive',
    },
  };
  const cfg = copyMap[pillar];
  const source: BilingualText = {
    en: `Nurtura Atlas · ${cfg.kicker.en}`,
    bm: `Nurtura Atlas · ${cfg.kicker.bm}`,
  };
  return {
    id: `library-pillar-${pillar}`,
    kind: 'book',
    kicker: cfg.kicker,
    hook: cfg.hook,
    line: cfg.line,
    artId: cfg.artId,
    source,
    headline: cfg.hook,
    body: cfg.line,
    heartTakeaway: cfg.line,
    attribution: source,
    shareCaption: buildShareCaption(
      cfg.hook,
      cfg.line,
      source,
      pillar === 'all' ? '/library' : `/library/${pillar}`
    ),
    defaultBackdrop: cfg.bg,
    ...metaArtProps(meta),
    accentWord: ensureAccentMatch(cfg.hook, meta.accentWord),
    points: sanitizePoints(meta.points),
    defaultLayout: 'infographic',
  };
}

export function buildParentsSubpagePoster(
  subpage: Exclude<ParentsSubpage, 'single-parent'>,
  guide: AbiUmmiSection
): SharePosterPayload {
  const meta = PARENTS_SUBPAGE_TOPIC_META[subpage];
  const headerMap: Record<
    Exclude<ParentsSubpage, 'single-parent'>,
    { hook: BilingualText; line: BilingualText; kicker: BilingualText; swap?: { insteadOf: BilingualText; trySaying: BilingualText } }
  > = {
    all: {
      hook: {
        en: 'Strong families grow from teamwork and grace.',
        bm: 'Keluarga kukuh tumbuh daripada kerjasama dan rahmah.',
      },
      line: {
        en: 'Shared values, tag-team rest, sincere repair, weekly shura, and dignified support for solo households.',
        bm: 'Nilai bersama, giliran rehat, pembaikan ikhlas, syura mingguan, dan sokongan keluarga tunggal.',
      },
      kicker: { en: 'Parents Hub · Nurtura Atlas', bm: 'Ruang Ibu Bapa · Nurtura Atlas' },
    },
    pillars: {
      hook: {
        en: 'Gentle strength anchors both father and mother.',
        bm: 'Kekuatan lembut menjadi sauh ibu dan ayah.',
      },
      line: meta.line ?? (guide.fatherhoodPillars[0]?.summary ?? guide.motherhoodPillars[0].summary),
      kicker: { en: 'Parents Hub · Core Pillars', bm: 'Ruang Ibu Bapa · Teras Utama' },
    },
    'co-parenting': {
      hook: {
        en: 'Stay teammates, never opposing sides at home.',
        bm: 'Kekal rakan sepasukan, bukan saling menentang.',
      },
      line: {
        en: 'Back each other up before children, trade zero-shame rest breaks, and protect warm marriage talks.',
        bm: 'Saling menyokong di depan anak, bergilir rehat tanpa malu, dan jaga bualan mesra berdua.',
      },
      kicker: { en: 'Parents Hub · Co-Parenting', bm: 'Ruang Ibu Bapa · Kerjasama Pasangan' },
    },
    repair: {
      hook: {
        en: 'Sincere repair heals louder than perfection ever could.',
        bm: 'Maaf tulus menyembuh lebih dalam daripada kesempurnaan.',
      },
      line: {
        en: 'Own your reaction cleanly without blaming the child, listen openly, and rebuild trust before sleep.',
        bm: 'Akui reaksi diri tanpa menyalahkan anak, dengar perasaan mereka, dan pulihkan kasih sebelum tidur.',
      },
      kicker: { en: 'Parents Hub · Rupture & Repair', bm: 'Ruang Ibu Bapa · Seni Pembaikan' },
      swap: guide.ruptureRepairSteps[2]
        ? {
            insteadOf: {
              en: 'I yelled because you never listen to me.',
              bm: 'Saya jerit sebab awak tidak pernah dengar cakap.',
            },
            trySaying: sanitizeBilingual(guide.ruptureRepairSteps[2].script),
          }
        : undefined,
    },
    shura: {
      hook: {
        en: 'Turn weekly family shura into a warm ritual.',
        bm: 'Jadikan syura keluarga mingguan rutin yang hangat.',
      },
      line: {
        en: 'Fifteen calm minutes of gratitude, shared listening, fair chores, and closing dua unite the home.',
        bm: 'Lima belas minit penuh syukur, saling mendengar, agihan tugas adil, dan doa menyatukan keluarga.',
      },
      kicker: { en: 'Parents Hub · Family Shura', bm: 'Ruang Ibu Bapa · Syura Keluarga' },
    },
  };
  const cfg = headerMap[subpage];
  const lineSafe: BilingualText = sanitizeBilingual(cfg.line);
  const source: BilingualText = {
    en: `Nurtura Atlas · ${cfg.kicker.en}`,
    bm: `Nurtura Atlas · ${cfg.kicker.bm}`,
  };
  return {
    id: `parents-${subpage}`,
    kind: 'spark',
    kicker: cfg.kicker,
    hook: cfg.hook,
    line: lineSafe,
    artId: 'family-tea-table',
    source,
    headline: cfg.hook,
    body: lineSafe,
    heartTakeaway: lineSafe,
    attribution: source,
    shareCaption: buildShareCaption(
      cfg.hook,
      lineSafe,
      source,
      subpage === 'all' ? '/parents' : `/parents/${subpage}`
    ),
    defaultBackdrop: 'courtyard-linen',
    ...metaArtProps(meta),
    accentWord: ensureAccentMatch(cfg.hook, meta.accentWord),
    points: sanitizePoints(meta.points),
    scriptSwap: cfg.swap,
    defaultLayout: 'infographic',
  };
}

export function buildSingleParentTrackPoster(
  track: SingleParentTrack
): SharePosterPayload {
  const meta =
    SINGLE_PARENT_TRACK_TOPIC_META[track.id] ??
    SINGLE_PARENT_TRACK_TOPIC_META['solo-village'];
  const firstScript = track.scripts[0];
  const hook: BilingualText = sanitizeBilingual(track.title);
  const line: BilingualText = meta.line
    ? sanitizeBilingual(meta.line)
    : sanitizeBilingual(track.subtitle);
  const source: BilingualText = {
    en: 'Nurtura Atlas · Solo Parent Support',
    bm: 'Nurtura Atlas · Sokongan Ibu Bapa Tunggal',
  };
  return {
    id: `single-parent-${track.id}`,
    kind: 'spark',
    kicker: {
      en: 'Whole Home · Single Parent Guide',
      bm: 'Keluarga Utuh · Panduan Tunggal',
    },
    hook,
    line,
    artId: 'porch-dusk-talk',
    source,
    headline: hook,
    body: {
      en: clampWords(track.realityCheck.en, 45),
      bm: clampWords(track.realityCheck.bm, 45),
    },
    heartTakeaway: {
      en: clampWords(track.mentorVillagePlan.en, 34),
      bm: clampWords(track.mentorVillagePlan.bm, 34),
    },
    attribution: source,
    shareCaption: buildShareCaption(
      hook,
      line,
      source,
      `/parents/single-parent/${track.id}`
    ),
    defaultBackdrop: 'dawn-mist',
    ...metaArtProps(meta),
    accentWord: ensureAccentMatch(hook, meta.accentWord),
    points: sanitizePoints(meta.points),
    scriptSwap: firstScript
      ? {
          insteadOf: sanitizeBilingual(firstScript.insteadOf),
          trySaying: sanitizeBilingual(firstScript.trySaying),
        }
      : undefined,
    defaultLayout: 'infographic',
  };
}

export function buildSpecialNeedsOverviewPoster(): SharePosterPayload {
  const hook: BilingualText = {
    en: 'Different wiring, full human dignity always.',
    bm: 'Pendawaian berbeza, maruah insan tetap utuh.',
  };
  const line: BilingualText = {
    en: 'A calm compass for understanding attention, communication, sensory load, learning differences, and early support.',
    bm: 'Panduan tenang memahami tumpuan, komunikasi, beban deria, perbezaan belajar, dan sokongan awal.',
  };
  const source: BilingualText = {
    en: 'Nurtura Atlas · Special Needs Guide',
    bm: 'Nurtura Atlas · Panduan Anak Istimewa',
  };
  return {
    id: 'special-needs-overview',
    kind: 'spark',
    kicker: {
      en: 'Neurodiversity & Rahmah',
      bm: 'Neurodiversiti & Rahmah',
    },
    hook,
    line,
    artId: 'misty-forest-path',
    source,
    headline: hook,
    body: line,
    heartTakeaway: line,
    attribution: source,
    shareCaption: buildShareCaption(hook, line, source, '/special-needs'),
    defaultBackdrop: 'botanical-olive',
    ...metaArtProps(SPECIAL_NEEDS_OVERVIEW_TOPIC_META),
    accentWord: ensureAccentMatch(hook, SPECIAL_NEEDS_OVERVIEW_TOPIC_META.accentWord),
    points: sanitizePoints(SPECIAL_NEEDS_OVERVIEW_TOPIC_META.points),
    defaultLayout: 'infographic',
  };
}

export function buildMalaysiaPathwayPoster(): SharePosterPayload {
  const hook: BilingualText = {
    en: 'Five calm steps for special needs support.',
    bm: 'Lima langkah tenang sokongan anak istimewa.',
  };
  const lineSafe: BilingualText = {
    en: 'Follow KKM screening, specialist reports, JKM Kad OKU, KPM schooling, and trusted local PDK circles with clarity.',
    bm: 'Ikuti saringan KKM, laporan pakar, Kad OKU JKM, penempatan KPM, serta sokongan PDK tempatan dengan jelas.',
  };
  const source: BilingualText = {
    en: 'Nurtura Atlas · Malaysia Support Pathway',
    bm: 'Nurtura Atlas · Laluan Sokongan Malaysia',
  };
  return {
    id: 'malaysia-pathway',
    kind: 'spark',
    kicker: {
      en: 'Malaysia Pathway · KKM · JKM · KPM',
      bm: 'Laluan Malaysia · KKM · JKM · KPM',
    },
    hook,
    line: lineSafe,
    artId: 'calm-eye-level',
    source,
    headline: hook,
    body: lineSafe,
    heartTakeaway: lineSafe,
    attribution: source,
    shareCaption: buildShareCaption(
      hook,
      lineSafe,
      source,
      '/special-needs/malaysia-pathway'
    ),
    defaultBackdrop: 'botanical-olive',
    ...metaArtProps(MALAYSIA_PATHWAY_TOPIC_META),
    accentWord: ensureAccentMatch(hook, MALAYSIA_PATHWAY_TOPIC_META.accentWord),
    points: sanitizePoints(MALAYSIA_PATHWAY_TOPIC_META.points),
    defaultLayout: 'infographic',
  };
}

export function buildBrainZonePoster(
  zone: BrainStateZone
): SharePosterPayload {
  const meta = BRAIN_ZONE_TOPIC_META[zone.id as StudioBrainZoneId];
  const hook: BilingualText = sanitizeBilingual(zone.stateName);
  const line: BilingualText = meta.line
    ? sanitizeBilingual(meta.line)
    : sanitizeBilingual(zone.canReasonLabel);
  const source: BilingualText = {
    en: `Studio Brain Lab · ${sanitizeText(zone.brainLabel.en)}`,
    bm: `Makmal Otak · ${sanitizeText(zone.brainLabel.bm)}`,
  };
  return {
    id: `brain-zone-${zone.id}`,
    kind: 'script',
    kicker: {
      en: 'Interactive Studio · Brain Zones',
      bm: 'Studio Interaktif · Zon Otak',
    },
    hook,
    line,
    artId: zone.id === 'storm' || zone.id === 'flipping' ? 'rain-window-calm' : 'calm-eye-level',
    source,
    headline: hook,
    body: {
      en: clampWords(zone.explanation.en, 45),
      bm: clampWords(zone.explanation.bm, 45),
    },
    heartTakeaway: {
      en: clampWords(zone.trySaying.en, 34),
      bm: clampWords(zone.trySaying.bm, 34),
    },
    attribution: source,
    shareCaption: buildShareCaption(
      hook,
      line,
      source,
      `/studio/brain/${zone.id}`
    ),
    defaultBackdrop:
      zone.id === 'storm' || zone.id === 'flipping'
        ? 'evening-lantern'
        : 'courtyard-linen',
    ...metaArtProps(meta),
    accentWord: ensureAccentMatch(hook, meta.accentWord),
    points: sanitizePoints(meta.points),
    scriptSwap: {
      insteadOf: sanitizeBilingual(zone.insteadOf),
      trySaying: sanitizeBilingual(zone.trySaying),
    },
    defaultLayout: 'infographic',
  };
}

export function buildScenarioPoster(
  dilemma: ScenarioDilemma
): SharePosterPayload {
  const meta =
    SCENARIO_TOPIC_META[dilemma.id as StudioScenarioId] ??
    SCENARIO_TOPIC_META['toddler-dinner-throw'];
  const bestChoice =
    dilemma.choices.find((c) => c.tone === 'safety') ?? dilemma.choices[0];
  const threatChoice = dilemma.choices.find((c) => c.tone === 'threat');
  const hook: BilingualText = sanitizeBilingual(dilemma.title);
  const line: BilingualText = meta.line
    ? sanitizeBilingual(meta.line)
    : sanitizeBilingual(bestChoice?.repairScript.words ?? dilemma.context);
  const source: BilingualText = {
    en: `Studio Scenario · ${sanitizeText(dilemma.stageLabel.en)}`,
    bm: `Senario Studio · ${sanitizeText(dilemma.stageLabel.bm)}`,
  };
  return {
    id: `scenario-${dilemma.id}`,
    kind: 'script',
    kicker: {
      en: `Real-Life Dilemma · ${sanitizeText(dilemma.stageLabel.en)}`,
      bm: `Senario Sebenar · ${sanitizeText(dilemma.stageLabel.bm)}`,
    },
    hook,
    line,
    artId: 'calm-eye-level',
    source,
    headline: hook,
    body: {
      en: clampWords(dilemma.context.en, 45),
      bm: clampWords(dilemma.context.bm, 45),
    },
    heartTakeaway: line,
    attribution: source,
    shareCaption: buildShareCaption(
      hook,
      line,
      source,
      `/studio/scenario/${dilemma.id}`
    ),
    defaultBackdrop: 'courtyard-linen',
    ...metaArtProps(meta),
    accentWord: ensureAccentMatch(hook, meta.accentWord),
    points: sanitizePoints(meta.points),
    scriptSwap:
      threatChoice && bestChoice
        ? {
            insteadOf: sanitizeBilingual(threatChoice.parentLine),
            trySaying: sanitizeBilingual(bestChoice.parentLine),
          }
        : undefined,
    defaultLayout: 'infographic',
  };
}

export function buildTarbiyahWedgePoster(
  wedge: TarbiyahWedge
): SharePosterPayload {
  const meta =
    TARBIYAH_TOPIC_META[wedge.id as StudioTarbiyahId] ??
    TARBIYAH_TOPIC_META.iman;
  const hook: BilingualText = sanitizeBilingual(wedge.name);
  const line: BilingualText = meta.line
    ? sanitizeBilingual(meta.line)
    : sanitizeBilingual(wedge.essence);
  const source: BilingualText = {
    en: 'Nurtura Atlas · 7 Pillars of Tarbiyah',
    bm: 'Nurtura Atlas · 7 Teras Tarbiyah Ulwan',
  };
  return {
    id: `tarbiyah-${wedge.id}`,
    kind: 'wisdom',
    kicker: {
      en: `Tarbiyah Wheel · ${wedge.shortLabel.en}`,
      bm: `Roda Tarbiyah · ${wedge.shortLabel.bm}`,
    },
    arabicText: wedge.arabicTerm,
    hook,
    line,
    artId: 'quran-rehal-light',
    source,
    headline: hook,
    body: {
      en: clampWords(wedge.essence.en, 45),
      bm: clampWords(wedge.essence.bm, 45),
    },
    heartTakeaway: {
      en: clampWords(wedge.propheticAnchor.en, 34),
      bm: clampWords(wedge.propheticAnchor.bm, 34),
    },
    attribution: source,
    shareCaption: buildShareCaption(
      hook,
      line,
      source,
      `/studio/tarbiyah/${wedge.id}`
    ),
    defaultBackdrop: 'botanical-olive',
    ...metaArtProps(meta),
    accentWord: ensureAccentMatch(hook, meta.accentWord),
    points: sanitizePoints(meta.points),
    defaultLayout: 'infographic',
  };
}

export function buildScriptTranslatorPoster(
  item: ScriptTranslationItem
): SharePosterPayload {
  const meta = TRANSLATOR_ITEM_META[item.id];
  const hook: BilingualText = meta?.hook
    ? sanitizeBilingual(meta.hook)
    : {
        en: 'Trade reactive words for calm safety.',
        bm: 'Tukar ayat reaktif kepada rasa selamat.',
      };
  const line: BilingualText = meta?.line
    ? sanitizeBilingual(meta.line)
    : sanitizeBilingual(item.calmScript);
  const source: BilingualText = {
    en: `Script Translator · ${sanitizeText(item.ageLabel.en)}`,
    bm: `Penterjemah Skrip · ${sanitizeText(item.ageLabel.bm)}`,
  };
  const points: BilingualText[] = meta?.points
    ? sanitizePoints(meta.points)
    : [
        clampPoint(item.whatChildHears, 16),
        clampPoint(item.reframeExplanation, 16),
        clampPoint(item.calmScript, 16),
      ];
  const scriptSwap = meta?.scriptSwap
    ? sanitizeSwap(meta.scriptSwap)
    : {
        insteadOf: sanitizeBilingual(item.reactivePhrase),
        trySaying: sanitizeBilingual(item.calmScript),
      };
  return {
    id: `translator-${item.id}`,
    kind: 'script',
    kicker: {
      en: `Script Swap · ${sanitizeText(item.ageLabel.en)}`,
      bm: `Tukar Skrip · ${sanitizeText(item.ageLabel.bm)}`,
    },
    hook,
    line,
    artId: 'calm-eye-level',
    source,
    headline: hook,
    body: {
      en: clampWords(item.reframeExplanation.en, 45),
      bm: clampWords(item.reframeExplanation.bm, 45),
    },
    heartTakeaway: line,
    attribution: source,
    shareCaption: buildShareCaption(
      hook,
      line,
      source,
      `/studio/translator/${item.category}`
    ),
    defaultBackdrop: 'courtyard-linen',
    ...artPairProps(getTranslatorItemArtPair(item.id)),
    accentWord: ensureAccentMatch(hook, meta?.accentWord),
    points,
    scriptSwap,
    defaultLayout: 'script-swap',
  };
}

export function buildTranslatorCategoryPoster(
  category: 'all' | StudioTranslatorCategory
): SharePosterPayload {
  const meta = TRANSLATOR_CATEGORY_TOPIC_META[category];
  const titles: Record<'all' | StudioTranslatorCategory, BilingualText> = {
    all: { en: 'Say it calmly so kids listen.', bm: 'Ucap tenang agar anak sudi mendengar.' },
    calm: { en: 'Drop volume to raise cooperation.', bm: 'Rendahkan suara untuk tingkatkan kerjasama.' },
    emotions: { en: 'Validate tears before teaching rules.', bm: 'Iktiraf tangisan sebelum ajar peraturan.' },
    siblings: { en: 'Coach fairness without harsh sibling labels.', bm: 'Bimbing keadilan tanpa label kasar.' },
    faith: { en: 'Invite prayer through love, not fear.', bm: 'Ajak solat dengan cinta, bukan takut.' },
    screens: { en: 'Team up against addictive app design.', bm: 'Berganding bahu melawan tarikan skrin.' },
    teens: { en: 'Keep dignity high when stakes rise.', bm: 'Jaga maruah remaja ketika isu berat.' },
  };
  const hook = titles[category];
  const line: BilingualText = meta.line
    ? sanitizeBilingual(meta.line)
    : sanitizeBilingual(meta.points[0]);
  const source: BilingualText = {
    en: 'Nurtura Atlas · Script Translator',
    bm: 'Nurtura Atlas · Penterjemah Skrip',
  };
  return {
    id: `translator-cat-${category}`,
    kind: 'script',
    kicker: {
      en: 'Studio Lab · Script Translator',
      bm: 'Makmal Studio · Penterjemah Skrip',
    },
    hook,
    line,
    artId: 'calm-eye-level',
    source,
    headline: hook,
    body: line,
    heartTakeaway: line,
    attribution: source,
    shareCaption: buildShareCaption(
      hook,
      line,
      source,
      category === 'all' ? '/studio/translator' : `/studio/translator/${category}`
    ),
    defaultBackdrop: 'courtyard-linen',
    ...metaArtProps(meta),
    accentWord: ensureAccentMatch(hook, meta.accentWord),
    points: sanitizePoints(meta.points),
    defaultLayout: 'infographic',
  };
}

export function buildNeuroSubviewPoster(
  subview: StudioNeuroSubView
): SharePosterPayload {
  const meta = NEURO_SUBVIEW_TOPIC_META[subview];
  const info: Record<
    StudioNeuroSubView,
    { hook: BilingualText; line: BilingualText; kicker: BilingualText; bg: PosterBackdropId }
  > = {
    conflict: {
      hook: { en: 'Pause conflict until the brain cools.', bm: 'Tangguh konflik hingga otak kembali sejuk.' },
      line: { en: 'Angry refractory states filter out good intent; settle heart rate and body budget first.', bm: 'Tempoh refraktori menapis keluar niat baik; tenangkan nadi dan bajet tubuh dahulu.' },
      kicker: { en: 'Neurobiology Lab · Conflict', bm: 'Makmal Neurobiologi · Konflik' },
      bg: 'evening-lantern',
    },
    love: {
      hook: { en: 'Keep judgment awake before deep love.', bm: 'Kekalkan akal sedar sebelum cinta mendalam.' },
      line: { en: 'Early infatuation surges dopamine while damping prefrontal checks; covenant love protects clarity.', bm: 'Lamunan awal lonjak dopamin dan tumpulkan akal; cinta berakad menjaga kejernihan.' },
      kicker: { en: 'Neurobiology Lab · Biology of Love', bm: 'Makmal Neurobiologi · Biologi Cinta' },
      bg: 'evening-lantern',
    },
    sexed: {
      hook: { en: 'Teach bodily dignity before screens do.', bm: 'Ajar maruah tubuh sebelum skrin mengajar.' },
      line: { en: 'Stepwise privacy, honest puberty talks, and zero shame protect innocence across every stage.', bm: 'Privasi berperingkat, ilmu baligh jujur, dan tanpa malu melindungi fitrah anak.' },
      kicker: { en: 'Neurobiology Lab · Modesty & Safety', bm: 'Makmal Neurobiologi · Maruah & Haya' },
      bg: 'botanical-olive',
    },
    pioneers: {
      hook: { en: 'Know the brain before blaming will.', bm: 'Kenali otak sebelum menyalahkan kemahuan.' },
      line: { en: 'Insights from ten leading researchers on emotion, stress hormones, bias, and digital reward.', bm: 'Dapatan sepuluh tokoh sains tentang emosi, hormon stres, bias, dan dopamin digital.' },
      kicker: { en: 'Neurobiology Lab · Pioneers', bm: 'Makmal Neurobiologi · Tokoh Sains' },
      bg: 'courtyard-linen',
    },
  };
  const cfg = info[subview];
  const source: BilingualText = {
    en: `Nurtura Atlas · ${cfg.kicker.en}`,
    bm: `Nurtura Atlas · ${cfg.kicker.bm}`,
  };
  return {
    id: `neuro-${subview}`,
    kind: 'spark',
    kicker: cfg.kicker,
    hook: cfg.hook,
    line: cfg.line,
    artId: subview === 'sexed' ? 'quran-rehal-light' : 'porch-dusk-talk',
    source,
    headline: cfg.hook,
    body: cfg.line,
    heartTakeaway: cfg.line,
    attribution: source,
    shareCaption: buildShareCaption(
      cfg.hook,
      cfg.line,
      source,
      `/studio/neurobiology/${subview}`
    ),
    defaultBackdrop: cfg.bg,
    ...metaArtProps(meta),
    accentWord: ensureAccentMatch(cfg.hook, meta.accentWord),
    points: sanitizePoints(meta.points),
    defaultLayout: 'infographic',
  };
}

export function buildLovePathwayPoster(
  pathway: LovePathwayComparison
): SharePosterPayload {
  const meta = LOVE_PATHWAY_META[pathway.id];
  const hook: BilingualText = meta?.hook
    ? sanitizeBilingual(meta.hook)
    : sanitizeBilingual(pathway.title);
  const line: BilingualText = meta?.line
    ? sanitizeBilingual(meta.line)
    : sanitizeBilingual(pathway.subtitle);
  const source: BilingualText = {
    en: 'Nurtura Atlas · Biology of Love',
    bm: 'Nurtura Atlas · Biologi Cinta',
  };
  return {
    id: `love-pathway-${pathway.id}`,
    kind: 'spark',
    kicker: {
      en: 'Neurobiology · Two Pathways',
      bm: 'Neurobiologi · Dua Laluan Cinta',
    },
    hook,
    line,
    artId: 'embrace-from-behind',
    source,
    headline: hook,
    body: {
      en: clampWords(pathway.cognitiveAndSocialOutcome.en, 45),
      bm: clampWords(pathway.cognitiveAndSocialOutcome.bm, 45),
    },
    heartTakeaway: line,
    attribution: source,
    shareCaption: buildShareCaption(
      hook,
      line,
      source,
      '/studio/neurobiology/love'
    ),
    defaultBackdrop: 'evening-lantern',
    ...artPairProps(getLovePathwayArtPair(pathway.id)),
    accentWord: ensureAccentMatch(hook, meta?.accentWord),
    points: meta?.points
      ? sanitizePoints(meta.points)
      : buildMetaPoints(undefined, pathway.protectiveGuidance),
    defaultLayout: 'infographic',
  };
}

export function buildSexEdStagePoster(
  stage: SexEdStageGuide
): SharePosterPayload {
  const meta = SEX_ED_STAGE_META[stage.id];
  const hook: BilingualText = meta?.hook
    ? sanitizeBilingual(meta.hook)
    : sanitizeBilingual(stage.title);
  const line: BilingualText = meta?.line
    ? sanitizeBilingual(meta.line)
    : sanitizeBilingual(stage.coreTheme);
  const source: BilingualText = {
    en: `Modesty & Safety · ${sanitizeText(stage.ageRange.en)}`,
    bm: `Maruah & Haya · ${sanitizeText(stage.ageRange.bm)}`,
  };
  const scriptSwap = meta?.scriptSwap
    ? sanitizeSwap(meta.scriptSwap)
    : {
        insteadOf: sanitizeBilingual(stage.parentScript.insteadOf),
        trySaying: sanitizeBilingual(stage.parentScript.trySaying),
      };
  return {
    id: `sexed-${stage.id}`,
    kind: 'script',
    kicker: {
      en: `Body Safety & Haya · ${sanitizeText(stage.ageRange.en)}`,
      bm: `Keselamatan Tubuh & Haya · ${sanitizeText(stage.ageRange.bm)}`,
    },
    hook,
    line,
    artId: 'quran-rehal-light',
    source,
    headline: hook,
    body: {
      en: clampWords(stage.islamicAndUniversalAnchor.en, 45),
      bm: clampWords(stage.islamicAndUniversalAnchor.bm, 45),
    },
    heartTakeaway: line,
    attribution: source,
    shareCaption: buildShareCaption(
      hook,
      line,
      source,
      '/studio/neurobiology/sexed'
    ),
    defaultBackdrop: 'botanical-olive',
    ...artPairProps(getSexEdStageArtPair(stage.id)),
    accentWord: ensureAccentMatch(hook, meta?.accentWord),
    points: meta?.points
      ? sanitizePoints(meta.points)
      : buildMetaPoints(undefined, stage.whatToTeach),
    scriptSwap,
    defaultLayout: 'infographic',
  };
}

export function buildThinkerPoster(
  thinker: NeurobiologyThinker
): SharePosterPayload {
  const meta = THINKER_META[thinker.id];
  const hook: BilingualText = meta?.hook
    ? sanitizeBilingual(meta.hook)
    : sanitizeBilingual({
        en: `${thinker.name}: ${thinker.field.en}`,
        bm: `${thinker.name}: ${thinker.field.bm}`,
      });
  const line: BilingualText = meta?.line
    ? sanitizeBilingual(meta.line)
    : sanitizeBilingual(thinker.coreDiscovery);
  const source: BilingualText = {
    en: sanitizeText(thinker.landmarkWork),
    bm: sanitizeText(thinker.landmarkWork),
  };
  return {
    id: `thinker-${thinker.id}`,
    kind: 'book',
    kicker: {
      en: 'Neuroscience Pioneer',
      bm: 'Tokoh Sains Neurobiologi',
    },
    hook,
    line,
    artId: 'family-tea-table',
    source,
    headline: hook,
    body: {
      en: clampWords(thinker.coreDiscovery.en, 45),
      bm: clampWords(thinker.coreDiscovery.bm, 45),
    },
    heartTakeaway: {
      en: clampWords(thinker.forUnderstandingChildren.en, 34),
      bm: clampWords(thinker.forUnderstandingChildren.bm, 34),
    },
    attribution: source,
    shareCaption: buildShareCaption(
      hook,
      line,
      source,
      '/studio/neurobiology/pioneers'
    ),
    defaultBackdrop: 'courtyard-linen',
    ...artPairProps(getThinkerArtPair(thinker.id)),
    accentWord: ensureAccentMatch(hook, meta?.accentWord),
    points: meta?.points
      ? sanitizePoints(meta.points)
      : [
          clampPoint(thinker.coreDiscovery, 17),
          clampPoint(thinker.forParentsInConflict, 17),
          clampPoint(thinker.forUnderstandingChildren, 17),
        ],
    defaultLayout: 'infographic',
  };
}

export function buildResetPoster(subView: ResetSubView): SharePosterPayload {
  const meta = RESET_TOPIC_META[subView];
  const hook: BilingualText =
    subView === 'breath'
      ? { en: 'A longer exhale slows the storm.', bm: 'Hembusan panjang meredakan badai di dada.' }
      : { en: 'Quiet sound lowers the whole room.', bm: 'Suasana tenang merendahkan beban deria.' };
  const line: BilingualText =
    subView === 'breath'
      ? {
          en: 'Breathe in gently for four seconds and exhale slowly for six to eight before answering a stressed child.',
          bm: 'Tarik nafas empat saat dan hembus enam ke lapan saat sebelum membalas anak yang sedang tegang.',
        }
      : {
          en: 'Soft ambient rain, dim warm light, and calm presence reset tired family nervous systems together.',
          bm: 'Bunyi hujan lembut, cahaya redup, dan kehadiran tenang memulihkan saraf seisi keluarga.',
        };
  const source: BilingualText = {
    en: 'Nurtura Atlas · Calm Reset Lab',
    bm: 'Nurtura Atlas · Makmal Nafas Tenang',
  };
  return {
    id: `reset-${subView}`,
    kind: 'spark',
    kicker: {
      en: subView === 'breath' ? 'Parent Reset · Breathing' : 'Parent Reset · Soundscape',
      bm: subView === 'breath' ? 'Rehat Ibu Bapa · Pernafasan' : 'Rehat Ibu Bapa · Audio Tenang',
    },
    hook,
    line,
    artId: 'rain-window-calm',
    source,
    headline: hook,
    body: line,
    heartTakeaway: line,
    attribution: source,
    shareCaption: buildShareCaption(
      hook,
      line,
      source,
      subView === 'soundscape' ? '/studio/reset/soundscape' : '/studio/reset'
    ),
    defaultBackdrop: 'dawn-mist',
    ...metaArtProps(meta),
    accentWord: ensureAccentMatch(hook, meta.accentWord),
    points: sanitizePoints(meta.points),
    defaultLayout: 'infographic',
  };
}

export function buildFlagshipTopicPosterPayload(
  poster: FlagshipTopicPoster
): SharePosterPayload {
  const hook: BilingualText = {
    en: sanitizeText(poster.title.en),
    bm: sanitizeText(poster.title.bm),
  };
  const line: BilingualText = {
    en: sanitizeText(poster.subtitle.en),
    bm: sanitizeText(poster.subtitle.bm),
  };
  const source: BilingualText = {
    en: 'Nurtura Atlas · Flagship 2K Poster',
    bm: 'Nurtura Atlas · Poster Utama 2K',
  };
  return {
    id: poster.id,
    kind: 'spark',
    kicker: {
      en: 'Flagship Infographic · 2K HD',
      bm: 'Infografik Utama · 2K HD',
    },
    hook,
    line,
    artId: 'misty-forest-path',
    source,
    headline: hook,
    body: line,
    heartTakeaway: line,
    attribution: source,
    shareCaption: {
      en: sanitizeMultiline(poster.shareCaption.en),
      bm: sanitizeMultiline(poster.shareCaption.bm),
    },
    defaultBackdrop: 'courtyard-linen',
    infographicArtSrc: poster.imageSrc,
    flagshipPosterSrc: poster.imageSrc,
    accentWord: pickAccentPhrase(hook),
    points: poster.keyTakeaways.slice(0, 3).map((p) => clampPoint(p, 14)),
    defaultLayout: 'flagship-art',
  };
}
