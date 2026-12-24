import type { Lang } from '../types/parenting';
import { POSTER_ART } from '../data/posterArt';
import type {
  PosterAspect,
  PosterBackdropId,
  PosterLayoutMode,
  SharePosterPayload,
} from '../data/sharePosterCopy';

export type { PosterLayoutMode };

export interface RenderPosterOptions {
  lang: Lang;
  aspect: PosterAspect;
  backdropId: PosterBackdropId;
  layout?: PosterLayoutMode;
}

export interface PosterLayoutMetrics {
  hookFontSize: number;
  hookLines: string[];
  lineLines: string[];
  arabicShown: boolean;
  textTop: number;
  overflow: boolean;
}

export interface InfographicLayoutMetrics {
  headlineFontSize: number;
  headlineLines: string[];
  pointsCount: number;
  artAvailHeight: number;
  overflow: boolean;
}

interface MoodGrade {
  fallbackBgTop: string;
  fallbackBgBottom: string;
  overlayTint: string;
  scrimRgb: string;
  inkPrimary: string;
  inkSecondary: string;
  inkMuted: string;
  divider: string;
  accent: string;
}

interface ArchivalPalette {
  bg: string;
  surface: string;
  ink: string;
  inkSecondary: string;
  inkMuted: string;
  accent: string;
  accentSoft: string;
  hairline: string;
  outerBorder: string;
  sage: string;
  artMatBg: string;
  isDark: boolean;
}

const MOOD_GRADES: Record<PosterBackdropId, MoodGrade> = {
  'courtyard-linen': {
    fallbackBgTop: '#F4EEE2',
    fallbackBgBottom: '#DFD5C2',
    overlayTint: 'rgba(246, 240, 228, 0.16)',
    scrimRgb: '246, 241, 232',
    inkPrimary: '#1C1F1B',
    inkSecondary: '#383E38',
    inkMuted: '#5B615A',
    divider: 'rgba(28, 31, 27, 0.16)',
    accent: '#A63F1E',
  },
  'botanical-olive': {
    fallbackBgTop: '#EEF0E6',
    fallbackBgBottom: '#D4D9C7',
    overlayTint: 'rgba(116, 129, 96, 0.16)',
    scrimRgb: '244, 242, 232',
    inkPrimary: '#1A211C',
    inkSecondary: '#343F37',
    inkMuted: '#576359',
    divider: 'rgba(26, 33, 28, 0.16)',
    accent: '#1E5A47',
  },
  'dawn-mist': {
    fallbackBgTop: '#F5ECEA',
    fallbackBgBottom: '#E4D5D1',
    overlayTint: 'rgba(218, 178, 172, 0.16)',
    scrimRgb: '248, 242, 237',
    inkPrimary: '#1E1D1E',
    inkSecondary: '#3C383B',
    inkMuted: '#625C60',
    divider: 'rgba(30, 29, 30, 0.16)',
    accent: '#9E4438',
  },
  'evening-lantern': {
    fallbackBgTop: '#1F2421',
    fallbackBgBottom: '#111412',
    overlayTint: 'rgba(14, 17, 15, 0.38)',
    scrimRgb: '19, 22, 20',
    inkPrimary: '#F5F1E8',
    inkSecondary: '#DAD4C8',
    inkMuted: '#ABA497',
    divider: 'rgba(245, 241, 232, 0.22)',
    accent: '#E07A56',
  },
};

const ARCHIVAL_PALETTES: Record<PosterBackdropId, ArchivalPalette> = {
  'courtyard-linen': {
    bg: '#F7F3EA',
    surface: '#EFE9DC',
    ink: '#1A211E',
    inkSecondary: '#38403B',
    inkMuted: '#5B625D',
    accent: '#B83B1D',
    accentSoft: 'rgba(184, 59, 29, 0.11)',
    hairline: 'rgba(26, 33, 30, 0.14)',
    outerBorder: 'rgba(26, 33, 30, 0.18)',
    sage: '#3A6653',
    artMatBg: '#F7F3EA',
    isDark: false,
  },
  'botanical-olive': {
    bg: '#EFF3EC',
    surface: '#E4EBE0',
    ink: '#19221C',
    inkSecondary: '#334037',
    inkMuted: '#556359',
    accent: '#A63F1E',
    accentSoft: 'rgba(166, 63, 30, 0.11)',
    hairline: 'rgba(25, 34, 28, 0.14)',
    outerBorder: 'rgba(25, 34, 28, 0.18)',
    sage: '#2D5D48',
    artMatBg: '#EFF3EC',
    isDark: false,
  },
  'dawn-mist': {
    bg: '#F7F0ED',
    surface: '#EFE5E1',
    ink: '#1E1D1E',
    inkSecondary: '#3C383B',
    inkMuted: '#625C60',
    accent: '#9E4438',
    accentSoft: 'rgba(158, 68, 56, 0.11)',
    hairline: 'rgba(30, 29, 30, 0.14)',
    outerBorder: 'rgba(30, 29, 30, 0.18)',
    sage: '#4D6B59',
    artMatBg: '#F7F0ED',
    isDark: false,
  },
  'evening-lantern': {
    bg: '#1A1E1B',
    surface: '#232824',
    ink: '#F4EFE4',
    inkSecondary: '#D8D1C4',
    inkMuted: '#A8A194',
    accent: '#E07A56',
    accentSoft: 'rgba(224, 122, 86, 0.16)',
    hairline: 'rgba(244, 239, 228, 0.16)',
    outerBorder: 'rgba(244, 239, 228, 0.22)',
    sage: '#77B398',
    artMatBg: '#F7F3EA',
    isDark: true,
  },
};

const REQUIRED_FONTS = [
  '700 84px "Newsreader Variable"',
  '600 96px "Newsreader Variable"',
  '700 26px "Plus Jakarta Sans Variable"',
  '600 32px "Plus Jakarta Sans Variable"',
  '500 34px "Plus Jakarta Sans Variable"',
  '400 44px "Amiri"',
];

const HOOK_FONT_STACK = '"Newsreader Variable", "Newsreader", Georgia, serif';
const BODY_FONT_STACK =
  '"Plus Jakarta Sans Variable", "Plus Jakarta Sans", system-ui, sans-serif';
const ARABIC_FONT_STACK = '"Amiri", Georgia, serif';
const WORDMARK = 'Nurtura Atlas';
const SITE_URL = 'nurtura-atlas.myedulab.workers.dev';

const imageCache = new Map<string, Promise<HTMLImageElement | null>>();

function loadImage(src: string): Promise<HTMLImageElement | null> {
  if (typeof Image === 'undefined') return Promise.resolve(null);
  const existing = imageCache.get(src);
  if (existing) return existing;

  const promise = new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });

  imageCache.set(src, promise);
  return promise;
}

async function ensureFontsLoaded(): Promise<void> {
  if (typeof document === 'undefined' || !document.fonts) return;
  try {
    await Promise.allSettled(
      REQUIRED_FONTS.map((spec) => document.fonts.load(spec))
    );
    if (document.fonts.ready) {
      await document.fonts.ready;
    }
  } catch {
    // Proceed cleanly if font API is restricted
  }
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = words[0];

  for (let i = 1; i < words.length; i++) {
    const testLine = `${current} ${words[i]}`;
    if (ctx.measureText(testLine).width <= maxWidth) {
      current = testLine;
    } else {
      lines.push(current);
      current = words[i];
    }
  }
  lines.push(current);
  return lines;
}

function wrapLinesBalanced(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const initial = wrapLines(ctx, text, maxWidth);
  if (initial.length <= 1) return initial;
  const targetCount = initial.length;

  let low = maxWidth * 0.45;
  let high = maxWidth;
  let best = initial;

  for (let i = 0; i < 12; i++) {
    const mid = (low + high) / 2;
    const candidate = wrapLines(ctx, text, mid);
    if (candidate.length === targetCount) {
      best = candidate;
      high = mid;
    } else {
      low = mid;
    }
  }

  return best;
}

function fitArabicLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  startSize: number,
  minSize: number,
  maxLines: number
): { fontSize: number; lineH: number; lines: string[] } {
  const cleaned = text.trim();
  if (!cleaned) {
    return { fontSize: startSize, lineH: startSize * 1.62, lines: [] };
  }
  ctx.save();
  ctx.direction = 'rtl';
  let chosenSize = minSize;
  let chosenLines: string[] = [];
  for (let size = startSize; size >= minSize; size -= 2) {
    ctx.font = `400 ${size}px ${ARABIC_FONT_STACK}`;
    const raw = wrapLines(ctx, cleaned, maxWidth);
    chosenSize = size;
    if (raw.length <= maxLines) {
      chosenLines = wrapLinesBalanced(ctx, cleaned, maxWidth);
      break;
    }
    chosenLines = wrapLinesBalanced(ctx, cleaned, maxWidth);
  }
  // Never silently truncate Quranic verses: avoid single-word orphans if re-wrapping fits cleanly
  if (
    chosenLines.length >= 2 &&
    chosenLines[chosenLines.length - 1].split(/\s+/).length === 1 &&
    chosenSize > minSize
  ) {
    const smaller = Math.max(minSize, chosenSize - 4);
    ctx.font = `400 ${smaller}px ${ARABIC_FONT_STACK}`;
    const alt = wrapLinesBalanced(ctx, cleaned, maxWidth);
    if (alt.length < chosenLines.length || alt[alt.length - 1].split(/\s+/).length > 1) {
      chosenSize = smaller;
      chosenLines = alt;
    }
  }
  ctx.restore();
  return {
    fontSize: chosenSize,
    lineH: chosenSize * 1.58,
    lines: chosenLines,
  };
}

function ellipsize(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string {
  const trimmed = text.trim();
  if (ctx.measureText(trimmed).width <= maxWidth) return trimmed;
  const ellipsis = '...';
  let result = trimmed;
  while (
    result.length > 1 &&
    ctx.measureText(`${result}${ellipsis}`).width > maxWidth
  ) {
    result = result.slice(0, -1).trimEnd();
  }
  return `${result}${ellipsis}`;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  canvasW: number,
  canvasH: number,
  focusY: number
) {
  const imgRatio = img.naturalWidth / Math.max(1, img.naturalHeight);
  const canvasRatio = canvasW / canvasH;

  let drawW = canvasW;
  let drawH = canvasH;
  let offsetX = 0;
  let offsetY = 0;

  if (imgRatio > canvasRatio) {
    drawH = canvasH;
    drawW = canvasH * imgRatio;
    offsetX = (canvasW - drawW) / 2;
  } else {
    drawW = canvasW;
    drawH = canvasW / imgRatio;
    const clampedFocus = Math.max(0, Math.min(1, focusY));
    offsetY = (canvasH - drawH) * clampedFocus;
    const minY = canvasH - drawH;
    offsetY = Math.max(minY, Math.min(0, offsetY));
  }

  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
}

function drawHeadlineWithAccent(
  ctx: CanvasRenderingContext2D,
  lines: string[],
  accentWord: string,
  fullText: string,
  centerX: number,
  firstBaselineY: number,
  lineHeight: number,
  normalColor: string,
  accentColor: string
) {
  const needle = accentWord.trim().toLowerCase();
  const haystack = fullText.trim().toLowerCase();
  const matchStart = needle ? haystack.indexOf(needle) : -1;
  const matchEnd = matchStart >= 0 ? matchStart + needle.length : -1;

  const normalizedLines = lines.map((l) => l.trim());
  const joinedNormalized = normalizedLines.join(' ').toLowerCase();
  const effectiveStart =
    needle && matchStart >= 0 ? joinedNormalized.indexOf(needle) : -1;
  const effectiveEnd =
    effectiveStart >= 0 ? effectiveStart + needle.length : matchEnd;

  let cursor = 0;
  let y = firstBaselineY;

  ctx.textAlign = 'left';

  for (const line of normalizedLines) {
    const lineLen = line.length;
    const lineStart = cursor;
    const lineEnd = cursor + lineLen;
    const totalW = ctx.measureText(line).width;
    let x = centerX - totalW / 2;

    if (
      effectiveStart < 0 ||
      effectiveEnd <= lineStart ||
      effectiveStart >= lineEnd
    ) {
      ctx.fillStyle = normalColor;
      ctx.fillText(line, x, y);
    } else {
      const localStart = Math.max(0, effectiveStart - lineStart);
      const localEnd = Math.min(lineLen, effectiveEnd - lineStart);

      const before = line.slice(0, localStart);
      const accented = line.slice(localStart, localEnd);
      const after = line.slice(localEnd);

      if (before) {
        ctx.fillStyle = normalColor;
        ctx.fillText(before, x, y);
        x += ctx.measureText(before).width;
      }
      if (accented) {
        ctx.fillStyle = accentColor;
        ctx.fillText(accented, x, y);
        x += ctx.measureText(accented).width;
      }
      if (after) {
        ctx.fillStyle = normalColor;
        ctx.fillText(after, x, y);
      }
    }

    cursor = lineEnd + 1;
    y += lineHeight;
  }
}

function drawVectorCheckBadge(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  strokeColor: string,
  fillColor: string
) {
  ctx.save();
  ctx.fillStyle = fillColor;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - radius * 0.42, cy + radius * 0.02);
  ctx.lineTo(cx - radius * 0.1, cy + radius * 0.34);
  ctx.lineTo(cx + radius * 0.44, cy - radius * 0.28);
  ctx.stroke();
  ctx.restore();
}

function drawArchivalFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  isStory: boolean,
  palette: ArchivalPalette
) {
  ctx.fillStyle = palette.bg;
  ctx.fillRect(0, 0, width, height);

  const frameInset = isStory ? 46 : 38;
  ctx.strokeStyle = palette.outerBorder;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(
    frameInset,
    frameInset,
    width - frameInset * 2,
    height - frameInset * 2
  );

  ctx.strokeStyle = palette.hairline;
  ctx.lineWidth = 1;
  ctx.strokeRect(
    frameInset + 10,
    frameInset + 10,
    width - (frameInset + 10) * 2,
    height - (frameInset + 10) * 2
  );
}

function drawFallbackArtFrame(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  palette: ArchivalPalette,
  lang: Lang
) {
  ctx.save();
  drawRoundedRect(ctx, x, y, w, h, 24);
  ctx.fillStyle = palette.surface;
  ctx.fill();
  ctx.strokeStyle = palette.hairline;
  ctx.lineWidth = 2;
  ctx.stroke();

  const cx = x + w / 2;
  const cy = y + h / 2;
  const r = Math.min(w, h) * 0.18;

  ctx.strokeStyle = palette.accent;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(cx, cy - 10, r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = palette.sage;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy - 10, r * 0.62, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = palette.accent;
  ctx.beginPath();
  ctx.arc(cx, cy - 10, r * 0.16, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = palette.inkMuted;
  ctx.font = `500 22px ${BODY_FONT_STACK}`;
  ctx.textAlign = 'center';
  ctx.fillText(
    lang === 'bm' ? 'Ilustrasi Panduan Ringkas' : 'Editorial Guide Illustration',
    cx,
    cy + r + 34
  );
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Classic Quote Card Layout (Default for verify-posters.mjs compatibility)
// ---------------------------------------------------------------------------
interface ComputedPosterLayout {
  width: number;
  height: number;
  isStory: boolean;
  innerX: number;
  innerW: number;
  brandBaselineY: number;
  sourceBaselineY: number;
  dividerY: number;
  sourceText: string;
  lineFontSize: number;
  lineLineH: number;
  lineLines: string[];
  lineFirstBaselineY: number;
  hookFontSize: number;
  hookLineH: number;
  hookLines: string[];
  hookFirstBaselineY: number;
  accentBarY: number;
  arabicShown: boolean;
  arabicFontSize: number;
  arabicLineH: number;
  arabicLines: string[];
  arabicFirstBaselineY: number;
  textTop: number;
  overflow: boolean;
}

function computePosterLayout(
  ctx: CanvasRenderingContext2D,
  payload: SharePosterPayload,
  options: RenderPosterOptions
): ComputedPosterLayout {
  const width = 1080;
  const isStory = options.aspect === 'story-9x16';
  const height = isStory ? 1920 : 1350;

  const sideMargin = isStory ? 96 : 84;
  const innerX = sideMargin;
  const innerW = width - sideMargin * 2;
  const safeTop = isStory ? 220 : 0;
  const safeBottom = isStory ? 260 : 0;
  const bottomPad = isStory ? 276 : 76;

  const brandBaselineY = height - bottomPad;
  const sourceBaselineY = brandBaselineY - 42;
  const dividerY = sourceBaselineY - 38;

  ctx.direction = 'ltr';
  ctx.textAlign = 'left';

  ctx.font = `500 22px ${BODY_FONT_STACK}`;
  const rawSource = (payload.source ?? payload.attribution)[options.lang];
  const sourceText = ellipsize(ctx, rawSource, innerW);

  const rawLine = (payload.line ?? payload.heartTakeaway)[options.lang].trim();
  const lineStartSize = isStory ? 38 : 34;
  const lineMinSize = 30;
  let lineFontSize = lineMinSize;
  let lineLines: string[] = [];

  for (let size = lineStartSize; size >= lineMinSize; size -= 2) {
    ctx.font = `500 ${size}px ${BODY_FONT_STACK}`;
    const candidate = wrapLines(ctx, rawLine, innerW);
    lineFontSize = size;
    lineLines = candidate;
    if (candidate.length <= 3) break;
  }

  const lineLineH = lineFontSize * 1.35;
  const lineLastBaselineY = dividerY - 36;
  const lineFirstBaselineY =
    lineLastBaselineY - (Math.max(1, lineLines.length) - 1) * lineLineH;
  const lineTopY = lineFirstBaselineY - lineFontSize * 0.8;

  const rawHook = (payload.hook ?? payload.headline)[options.lang].trim();
  const hookStartSize = isStory ? 104 : 92;
  const hookMinSize = 58;
  let hookFontSize = hookMinSize;
  let hookLines: string[] = [];

  for (let size = hookStartSize; size >= hookMinSize; size -= 2) {
    ctx.font = `600 ${size}px ${HOOK_FONT_STACK}`;
    const rawWrap = wrapLines(ctx, rawHook, innerW);
    hookFontSize = size;
    if (rawWrap.length <= 3) {
      hookLines = wrapLinesBalanced(ctx, rawHook, innerW);
      break;
    }
    hookLines = rawWrap;
  }

  const hookLineH = hookFontSize * 1.08;
  const hookGapBelow = 28;
  const hookBottomY = lineTopY - hookGapBelow;
  const hookLastBaselineY = hookBottomY - hookFontSize * 0.14;
  const hookFirstBaselineY =
    hookLastBaselineY - (Math.max(1, hookLines.length) - 1) * hookLineH;
  const hookTopY = hookFirstBaselineY - hookFontSize * 0.78;

  const accentBarY = hookTopY - 30 - 4;

  const topLimit = Math.max(height * 0.38, safeTop);
  const bottomLimit = height - safeBottom;

  let arabicShown = false;
  let arabicFontSize = 44;
  let arabicLineH = arabicFontSize * 1.65;
  let arabicLines: string[] = [];
  let arabicFirstBaselineY = accentBarY;
  let textTop = accentBarY;

  const arabicText = payload.arabicText?.trim();
  if (arabicText) {
    ctx.save();
    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    const startArabic = isStory ? 48 : 44;
    for (let size = startArabic; size >= 40; size -= 2) {
      ctx.font = `400 ${size}px ${ARABIC_FONT_STACK}`;
      const candidate = wrapLines(ctx, arabicText, innerW - 36);
      if (candidate.length <= 3) {
        const lineH = size * 1.65;
        const lastBaseline = accentBarY - 40 - size * 0.3;
        const firstBaseline = lastBaseline - (candidate.length - 1) * lineH;
        const candidateTop = firstBaseline - size * 0.85;
        if (candidateTop >= topLimit) {
          arabicShown = true;
          arabicFontSize = size;
          arabicLineH = lineH;
          arabicLines = candidate;
          arabicFirstBaselineY = firstBaseline;
          textTop = candidateTop;
          break;
        }
      }
    }
    ctx.restore();
  }

  const textBottom = brandBaselineY + 8;
  const overflow =
    hookLines.length > 3 ||
    lineLines.length > 3 ||
    textTop < topLimit ||
    textBottom > bottomLimit;

  return {
    width,
    height,
    isStory,
    innerX,
    innerW,
    brandBaselineY,
    sourceBaselineY,
    dividerY,
    sourceText,
    lineFontSize,
    lineLineH,
    lineLines,
    lineFirstBaselineY,
    hookFontSize,
    hookLineH,
    hookLines,
    hookFirstBaselineY,
    accentBarY,
    arabicShown,
    arabicFontSize,
    arabicLineH,
    arabicLines,
    arabicFirstBaselineY,
    textTop,
    overflow,
  };
}

export async function measurePosterLayout(
  payload: SharePosterPayload,
  options: RenderPosterOptions
): Promise<PosterLayoutMetrics> {
  await ensureFontsLoaded();
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = options.aspect === 'story-9x16' ? 1920 : 1350;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return {
      hookFontSize: 58,
      hookLines: [],
      lineLines: [],
      arabicShown: false,
      textTop: 0,
      overflow: true,
    };
  }
  const layout = computePosterLayout(ctx, payload, options);
  return {
    hookFontSize: layout.hookFontSize,
    hookLines: layout.hookLines,
    lineLines: layout.lineLines,
    arabicShown: layout.arabicShown,
    textTop: Math.round(layout.textTop),
    overflow: layout.overflow,
  };
}

// ---------------------------------------------------------------------------
// Archival Infographic & Script-Swap Measurement & Rendering
// ---------------------------------------------------------------------------
interface ComputedInfographicLayout {
  width: number;
  height: number;
  isStory: boolean;
  sidePad: number;
  innerW: number;
  centerX: number;
  kickerY: number;
  kickerText: string;
  headlineFontSize: number;
  headlineLineH: number;
  headlineLines: string[];
  headlineFirstY: number;
  arabicLines: string[];
  arabicFontSize: number;
  arabicLineH: number;
  arabicFirstY: number;
  dividerY: number;
  valueStartY: number;
  artTopY: number;
  sourceBaselineY: number;
  footerRuleY: number;
  footerBaselineY: number;
  artAvailHeight: number;
  pointsCount: number;
  overflow: boolean;
}

function computeInfographicLayout(
  ctx: CanvasRenderingContext2D,
  payload: SharePosterPayload,
  options: RenderPosterOptions,
  effectiveMode: 'infographic' | 'script-swap'
): ComputedInfographicLayout {
  const { lang, aspect } = options;
  const isStory = aspect === 'story-9x16';
  const width = 1080;
  const height = isStory ? 1920 : 1350;
  const sidePad = isStory ? 100 : 90;
  const innerW = width - sidePad * 2;
  const centerX = width / 2;

  const kickerText = payload.kicker[lang].trim().toUpperCase();
  let cursorY = isStory ? 146 : 94;
  const kickerY = cursorY;
  cursorY += 18 + (isStory ? 96 : 68);

  const headlineText = (payload.hook ?? payload.headline)[lang].trim();
  const startSize = isStory ? 76 : 68;
  const minSize = 44;
  let headlineFontSize = minSize;
  let headlineLines: string[] = [];

  for (let size = startSize; size >= minSize; size -= 2) {
    ctx.font = `700 ${size}px ${HOOK_FONT_STACK}`;
    const rawWrap = wrapLines(ctx, headlineText, innerW);
    headlineFontSize = size;
    if (rawWrap.length <= 3) {
      headlineLines = wrapLinesBalanced(ctx, headlineText, innerW);
      break;
    }
    headlineLines = rawWrap;
  }

  const headlineLineH = headlineFontSize * 1.1;
  const headlineFirstY = cursorY;
  cursorY +=
    Math.max(1, headlineLines.length - 1) * headlineLineH +
    (isStory ? 46 : 24);

  // Optional RTL Arabic verse block (never truncate Quranic verses mid-ayah)
  const arabicText = payload.arabicText?.trim();
  let arabicLines: string[] = [];
  let arabicFontSize = isStory ? 42 : 36;
  let arabicLineH = arabicFontSize * 1.58;
  let arabicFirstY = cursorY;
  if (arabicText) {
    cursorY += isStory ? 26 : 20;
    const fitted = fitArabicLines(
      ctx,
      arabicText,
      innerW - 24,
      isStory ? 42 : 36,
      isStory ? 26 : 22,
      isStory ? 3 : 2
    );
    arabicFontSize = fitted.fontSize;
    arabicLineH = fitted.lineH;
    arabicLines = fitted.lines;
    if (arabicLines.length > 0) {
      arabicFirstY = cursorY + arabicFontSize * 0.72;
      cursorY += arabicLines.length * arabicLineH + (isStory ? 18 : 10);
    }
  }

  const dividerY = cursorY + (isStory ? 20 : 10);
  const valueStartY = dividerY + (isStory ? 52 : 30);

  let valueCursorY = valueStartY;
  let pointsCount = 0;

  if (effectiveMode === 'infographic') {
    const rawPoints =
      payload.points && payload.points.length > 0
        ? payload.points
        : [payload.line ?? payload.heartTakeaway];
    const points = rawPoints.slice(0, 4).map((p) => p[lang].trim());
    pointsCount = points.length;

    const pointFontSize = isStory ? 32 : 27;
    const pointLineH = pointFontSize * 1.3;
    const badgeRadius = isStory ? 17 : 15;
    const textMaxW = width - sidePad - (sidePad + badgeRadius * 2 + 26);

    ctx.font = `600 ${pointFontSize}px ${BODY_FONT_STACK}`;
    for (let i = 0; i < points.length; i++) {
      const lines = wrapLines(ctx, points[i], textMaxW).slice(0, 3);
      valueCursorY += lines.length * pointLineH + (isStory ? 28 : 16);
    }
    valueCursorY += isStory ? 26 : 8;
  } else {
    const swap = payload.scriptSwap ?? {
      insteadOf: payload.body,
      trySaying: payload.line,
    };
    const labelFontSize = isStory ? 21 : 18;
    const quoteFontSize = isStory ? 32 : 27;
    const quoteLineH = quoteFontSize * 1.3;
    const rowPadX = 32;
    const rowPadY = isStory ? 24 : 18;
    const rowMaxTextW = innerW - rowPadX * 2 - 10;

    ctx.font = `600 ${quoteFontSize}px ${HOOK_FONT_STACK}`;
    const insteadLines = wrapLines(ctx, swap.insteadOf[lang].trim(), rowMaxTextW).slice(0, 3);
    const tryLines = wrapLines(ctx, swap.trySaying[lang].trim(), rowMaxTextW).slice(0, 3);

    const h1 = rowPadY * 2 + labelFontSize + 12 + insteadLines.length * quoteLineH;
    const h2 = rowPadY * 2 + labelFontSize + 12 + tryLines.length * quoteLineH;
    valueCursorY += h1 + (isStory ? 26 : 16) + h2 + (isStory ? 26 : 10);
    pointsCount = 2;
  }

  const footerBaselineY = height - (isStory ? 96 : 66);
  const footerRuleY = footerBaselineY - (isStory ? 46 : 38);
  const sourceBaselineY = footerRuleY - (isStory ? 24 : 18);
  const artTopY = valueCursorY + 8;
  const artBottomLimit = sourceBaselineY - (isStory ? 46 : 34);
  const artAvailHeight = Math.round(artBottomLimit - artTopY);

  const overflow = headlineLines.length > 3 || artAvailHeight < 200;

  return {
    width,
    height,
    isStory,
    sidePad,
    innerW,
    centerX,
    kickerY,
    kickerText,
    headlineFontSize,
    headlineLineH,
    headlineLines,
    headlineFirstY,
    arabicLines,
    arabicFontSize,
    arabicLineH,
    arabicFirstY,
    dividerY,
    valueStartY,
    artTopY,
    sourceBaselineY,
    footerRuleY,
    footerBaselineY,
    artAvailHeight,
    pointsCount,
    overflow,
  };
}

export async function measureInfographicLayout(
  payload: SharePosterPayload,
  options: RenderPosterOptions
): Promise<InfographicLayoutMetrics> {
  await ensureFontsLoaded();
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = options.aspect === 'story-9x16' ? 1920 : 1350;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return {
      headlineFontSize: 44,
      headlineLines: [],
      pointsCount: 0,
      artAvailHeight: 0,
      overflow: true,
    };
  }
  const effectiveMode: 'infographic' | 'script-swap' =
    options.layout === 'script-swap' && payload.scriptSwap
      ? 'script-swap'
      : 'infographic';
  const layout = computeInfographicLayout(ctx, payload, options, effectiveMode);
  return {
    headlineFontSize: layout.headlineFontSize,
    headlineLines: layout.headlineLines,
    pointsCount: layout.pointsCount,
    artAvailHeight: layout.artAvailHeight,
    overflow: layout.overflow,
  };
}

export function resolveInfographicArtSrc(
  payload: SharePosterPayload,
  lang: Lang
): string {
  if (lang === 'en' && payload.infographicArtSrcEn) {
    return payload.infographicArtSrcEn;
  }
  return (
    payload.infographicArtSrc ??
    POSTER_ART[payload.artId]?.src ??
    '/media/poster-art/calm-eye-level.jpg'
  );
}

async function renderQuoteCardCanvas(
  payload: SharePosterPayload,
  options: RenderPosterOptions
): Promise<HTMLCanvasElement> {
  const { lang, aspect, backdropId } = options;
  const width = 1080;
  const isStory = aspect === 'story-9x16';
  const height = isStory ? 1920 : 1350;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  // Upgraded archival editorial quote card when a bespoke illustration is present
  if (payload.infographicArtSrc) {
    const palette =
      ARCHIVAL_PALETTES[backdropId] ?? ARCHIVAL_PALETTES['courtyard-linen'];
    drawArchivalFrame(ctx, width, height, isStory, palette);

    const sidePad = isStory ? 96 : 86;
    const innerW = width - sidePad * 2;
    const centerX = width / 2;

    const footerBaselineY = height - (isStory ? 96 : 66);
    const footerRuleY = footerBaselineY - (isStory ? 46 : 38);
    const sourceBaselineY = footerRuleY - (isStory ? 24 : 18);

    // Measure text block bottom-up so the upper bookplate receives maximum room
    const rawLine = (payload.line ?? payload.heartTakeaway)[lang].trim();
    const lineStartSize = isStory ? 34 : 29;
    let lineFontSize = isStory ? 28 : 25;
    let lineLines: string[] = [];
    for (let size = lineStartSize; size >= (isStory ? 28 : 25); size -= 2) {
      ctx.font = `500 ${size}px ${BODY_FONT_STACK}`;
      const candidate = wrapLinesBalanced(ctx, rawLine, innerW - 24);
      lineFontSize = size;
      lineLines = candidate;
      if (candidate.length <= 3) break;
    }
    lineLines = lineLines.slice(0, 3);
    const lineLineH = lineFontSize * 1.36;
    const lineLastBaselineY = sourceBaselineY - (isStory ? 56 : 42);
    const lineFirstBaselineY =
      lineLastBaselineY - (Math.max(1, lineLines.length) - 1) * lineLineH;
    const lineTopY = lineFirstBaselineY - lineFontSize * 0.82;

    const rawHook = (payload.hook ?? payload.headline)[lang].trim();
    const hookStartSize = isStory ? 68 : 58;
    const hookMinSize = isStory ? 46 : 40;
    let hookFontSize = hookMinSize;
    let hookLines: string[] = [];
    for (let size = hookStartSize; size >= hookMinSize; size -= 2) {
      ctx.font = `600 ${size}px ${HOOK_FONT_STACK}`;
      const rawWrap = wrapLines(ctx, rawHook, innerW);
      hookFontSize = size;
      if (rawWrap.length <= 3) {
        hookLines = wrapLinesBalanced(ctx, rawHook, innerW);
        break;
      }
      hookLines = rawWrap;
    }
    hookLines = hookLines.slice(0, 3);
    const hookLineH = hookFontSize * 1.12;
    const hookBottomY = lineTopY - (isStory ? 30 : 22);
    const hookLastBaselineY = hookBottomY - hookFontSize * 0.14;
    const hookFirstBaselineY =
      hookLastBaselineY - (Math.max(1, hookLines.length) - 1) * hookLineH;
    const hookTopY = hookFirstBaselineY - hookFontSize * 0.78;

    const accentBarY = hookTopY - (isStory ? 30 : 24);

    let arabicLines: string[] = [];
    let arabicFontSize = isStory ? 42 : 34;
    let arabicLineH = arabicFontSize * 1.58;
    let arabicFirstBaselineY = accentBarY;
    let textBlockTopY = accentBarY;

    const arabicText = payload.arabicText?.trim();
    if (arabicText) {
      const fitted = fitArabicLines(
        ctx,
        arabicText,
        innerW - 24,
        isStory ? 42 : 34,
        isStory ? 24 : 22,
        isStory ? 3 : 2
      );
      arabicFontSize = fitted.fontSize;
      arabicLineH = fitted.lineH;
      arabicLines = fitted.lines;
      if (arabicLines.length > 0) {
        const arabicLastBaselineY = accentBarY - (isStory ? 28 : 22);
        arabicFirstBaselineY =
          arabicLastBaselineY - (arabicLines.length - 1) * arabicLineH;
        textBlockTopY = arabicFirstBaselineY - arabicFontSize * 0.84;
      }
    }

    const artTopY = isStory ? 116 : 84;
    const artBottomLimit = textBlockTopY - (isStory ? 42 : 30);
    const availH = Math.max(240, artBottomLimit - artTopY);
    const availW = innerW;

    const artSrc = resolveInfographicArtSrc(payload, lang);
    const img = await loadImage(artSrc);
    if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
      const padMat = palette.isDark ? 16 : 12;
      const targetW = availW - padMat * 2;
      const targetH = availH - padMat * 2;
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const boxRatio = targetW / targetH;
      let drawW = targetW;
      let drawH = targetH;
      if (imgRatio > boxRatio) {
        drawH = targetW / imgRatio;
      } else {
        drawW = targetH * imgRatio;
      }
      const drawX = sidePad + (availW - drawW) / 2;
      const drawY = artTopY + (availH - drawH) / 2;

      ctx.save();
      drawRoundedRect(
        ctx,
        drawX - padMat,
        drawY - padMat,
        drawW + padMat * 2,
        drawH + padMat * 2,
        18
      );
      ctx.fillStyle = palette.artMatBg;
      ctx.fill();
      ctx.strokeStyle = palette.isDark ? palette.outerBorder : palette.hairline;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.globalCompositeOperation = 'source-over';
      drawRoundedRect(ctx, drawX, drawY, drawW, drawH, 12);
      ctx.clip();
      ctx.drawImage(img, drawX, drawY, drawW, drawH);
      ctx.restore();
    } else {
      drawFallbackArtFrame(
        ctx,
        sidePad,
        artTopY,
        availW,
        availH,
        palette,
        lang
      );
    }

    // Optional hairline rule below art
    const upperRuleY = artBottomLimit + (isStory ? 12 : 8);
    if (arabicLines.length === 0) {
      ctx.strokeStyle = palette.hairline;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(sidePad + 64, upperRuleY);
      ctx.lineTo(width - sidePad - 64, upperRuleY);
      ctx.stroke();
    }

    // Optional RTL Arabic verse
    if (arabicLines.length > 0) {
      ctx.save();
      ctx.direction = 'rtl';
      ctx.textAlign = 'center';
      ctx.fillStyle = palette.inkSecondary;
      ctx.font = `400 ${arabicFontSize}px ${ARABIC_FONT_STACK}`;
      let ay = arabicFirstBaselineY;
      for (const line of arabicLines) {
        ctx.fillText(line, centerX, ay, innerW - 24);
        ay += arabicLineH;
      }
      ctx.restore();
    }

    // Centered accent bar
    ctx.fillStyle = palette.accent;
    ctx.fillRect(centerX - 34, accentBarY, 68, 3);

    // Newsreader serif hook with accentWord
    ctx.direction = 'ltr';
    ctx.font = `600 ${hookFontSize}px ${HOOK_FONT_STACK}`;
    drawHeadlineWithAccent(
      ctx,
      hookLines,
      payload.accentWord?.[lang]?.trim() ?? '',
      rawHook,
      centerX,
      hookFirstBaselineY,
      hookLineH,
      palette.ink,
      palette.accent
    );

    // Crisp body line
    ctx.textAlign = 'center';
    ctx.fillStyle = palette.inkSecondary;
    ctx.font = `500 ${lineFontSize}px ${BODY_FONT_STACK}`;
    let ly = lineFirstBaselineY;
    for (const line of lineLines) {
      ctx.fillText(line, centerX, ly, innerW);
      ly += lineLineH;
    }

    // Single-line source above footer divider
    const rawSource = (payload.source ?? payload.attribution)[lang];
    ctx.fillStyle = palette.inkMuted;
    ctx.font = `500 ${isStory ? 21 : 19}px ${BODY_FONT_STACK}`;
    ctx.textAlign = 'center';
    ctx.fillText(ellipsize(ctx, rawSource, innerW), centerX, sourceBaselineY);

    // Footer rule + wordmark + URL
    ctx.strokeStyle = palette.hairline;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(sidePad, footerRuleY);
    ctx.lineTo(width - sidePad, footerRuleY);
    ctx.stroke();

    ctx.fillStyle = palette.ink;
    ctx.font = `700 ${isStory ? 28 : 26}px ${HOOK_FONT_STACK}`;
    ctx.textAlign = 'left';
    ctx.fillText(WORDMARK, sidePad, footerBaselineY);

    ctx.fillStyle = palette.inkMuted;
    ctx.font = `500 ${isStory ? 20 : 18}px ${BODY_FONT_STACK}`;
    ctx.textAlign = 'right';
    ctx.fillText(SITE_URL, width - sidePad, footerBaselineY);

    return canvas;
  }

  const mood = MOOD_GRADES[options.backdropId] ?? MOOD_GRADES['courtyard-linen'];
  const art = POSTER_ART[payload.artId] ?? POSTER_ART['calm-eye-level'];

  const img = await loadImage(art.src);
  if (img && img.naturalWidth > 0) {
    drawCoverImage(ctx, img, width, height, art.focusY);
  } else {
    const grad = ctx.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, mood.fallbackBgTop);
    grad.addColorStop(1, mood.fallbackBgBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
  }

  ctx.fillStyle = mood.overlayTint;
  ctx.fillRect(0, 0, width, height);

  const layout = computePosterLayout(ctx, payload, options);

  const scrimStartRatio = isStory ? 0.44 : 0.4;
  let scrimStartY = height * scrimStartRatio;
  const scrim = (() => {
    if (layout.arabicShown) {
      const fadeLead = isStory ? 220 : 180;
      scrimStartY = Math.max(0, Math.min(scrimStartY, layout.textTop - fadeLead));
      const span = Math.max(1, height - scrimStartY);
      const stop = (y: number) => Math.max(0, Math.min(1, (y - scrimStartY) / span));
      const grad = ctx.createLinearGradient(0, scrimStartY, 0, height);
      const topArabicStop = stop(layout.textTop - 16);
      const accentStop = Math.max(topArabicStop, stop(layout.accentBarY));
      const solidStop = Math.max(accentStop, stop(height * 0.86));
      grad.addColorStop(0, `rgba(${mood.scrimRgb}, 0)`);
      grad.addColorStop(topArabicStop * 0.48, `rgba(${mood.scrimRgb}, 0.40)`);
      grad.addColorStop(topArabicStop, `rgba(${mood.scrimRgb}, 0.84)`);
      grad.addColorStop(accentStop, `rgba(${mood.scrimRgb}, 0.94)`);
      grad.addColorStop(solidStop, `rgba(${mood.scrimRgb}, 1)`);
      grad.addColorStop(1, `rgba(${mood.scrimRgb}, 1)`);
      return grad;
    }
    const span = Math.max(1, height - scrimStartY);
    const stopAt68 = Math.max(0, Math.min(1, (height * 0.68 - scrimStartY) / span));
    const stopMid = stopAt68 * 0.5;
    const stopSolid = Math.max(stopAt68, Math.min(1, (height * 0.86 - scrimStartY) / span));
    const grad = ctx.createLinearGradient(0, scrimStartY, 0, height);
    grad.addColorStop(0, `rgba(${mood.scrimRgb}, 0)`);
    grad.addColorStop(stopMid, `rgba(${mood.scrimRgb}, 0.42)`);
    grad.addColorStop(stopAt68, `rgba(${mood.scrimRgb}, 0.90)`);
    grad.addColorStop(stopSolid, `rgba(${mood.scrimRgb}, 1)`);
    grad.addColorStop(1, `rgba(${mood.scrimRgb}, 1)`);
    return grad;
  })();
  ctx.fillStyle = scrim;
  ctx.fillRect(0, scrimStartY, width, height - scrimStartY);

  if (layout.arabicShown) {
    ctx.save();
    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    ctx.fillStyle = mood.inkPrimary;
    ctx.font = `400 ${layout.arabicFontSize}px ${ARABIC_FONT_STACK}`;
    let ay = layout.arabicFirstBaselineY;
    for (const line of layout.arabicLines) {
      ctx.fillText(line, width / 2, ay, layout.innerW);
      ay += layout.arabicLineH;
    }
    ctx.restore();
  }

  ctx.fillStyle = mood.accent;
  ctx.fillRect(layout.innerX, layout.accentBarY, 64, 4);

  ctx.direction = 'ltr';
  ctx.textAlign = 'left';
  ctx.fillStyle = mood.inkPrimary;
  ctx.font = `600 ${layout.hookFontSize}px ${HOOK_FONT_STACK}`;
  let hy = layout.hookFirstBaselineY;
  for (const line of layout.hookLines) {
    ctx.fillText(line, layout.innerX, hy);
    hy += layout.hookLineH;
  }

  ctx.fillStyle = mood.inkSecondary;
  ctx.font = `500 ${layout.lineFontSize}px ${BODY_FONT_STACK}`;
  let ly = layout.lineFirstBaselineY;
  for (const line of layout.lineLines) {
    ctx.fillText(line, layout.innerX, ly);
    ly += layout.lineLineH;
  }

  ctx.strokeStyle = mood.divider;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(layout.innerX, layout.dividerY);
  ctx.lineTo(layout.innerX + layout.innerW, layout.dividerY);
  ctx.stroke();

  ctx.fillStyle = mood.inkMuted;
  ctx.font = `500 22px ${BODY_FONT_STACK}`;
  ctx.textAlign = 'left';
  ctx.fillText(layout.sourceText, layout.innerX, layout.sourceBaselineY);

  ctx.fillStyle = mood.inkPrimary;
  ctx.font = `700 26px ${HOOK_FONT_STACK}`;
  ctx.textAlign = 'left';
  ctx.fillText(WORDMARK, layout.innerX, layout.brandBaselineY);

  ctx.fillStyle = mood.inkMuted;
  ctx.font = `500 18px ${BODY_FONT_STACK}`;
  ctx.textAlign = 'right';
  ctx.fillText(SITE_URL, layout.innerX + layout.innerW, layout.brandBaselineY);

  return canvas;
}

async function renderInfographicCanvas(
  payload: SharePosterPayload,
  options: RenderPosterOptions,
  effectiveMode: 'infographic' | 'script-swap'
): Promise<HTMLCanvasElement> {
  const { lang, aspect, backdropId } = options;
  const palette =
    ARCHIVAL_PALETTES[backdropId] ?? ARCHIVAL_PALETTES['courtyard-linen'];
  const isStory = aspect === 'story-9x16';
  const width = 1080;
  const height = isStory ? 1920 : 1350;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  drawArchivalFrame(ctx, width, height, isStory, palette);

  const layout = computeInfographicLayout(ctx, payload, options, effectiveMode);

  // Kicker + terracotta bar
  ctx.direction = 'ltr';
  ctx.textAlign = 'center';
  ctx.fillStyle = palette.accent;
  ctx.font = `700 ${isStory ? 21 : 19}px ${BODY_FONT_STACK}`;
  ctx.fillText(
    ellipsize(ctx, layout.kickerText, layout.innerW),
    layout.centerX,
    layout.kickerY
  );
  ctx.fillRect(layout.centerX - 34, layout.kickerY + 16, 68, 3);

  // Balanced Newsreader headline with accentWord
  const headlineText = (payload.hook ?? payload.headline)[lang].trim();
  const accentText = payload.accentWord?.[lang]?.trim() ?? '';
  ctx.font = `700 ${layout.headlineFontSize}px ${HOOK_FONT_STACK}`;
  drawHeadlineWithAccent(
    ctx,
    layout.headlineLines,
    accentText,
    headlineText,
    layout.centerX,
    layout.headlineFirstY,
    layout.headlineLineH,
    palette.ink,
    palette.accent
  );

  // Optional RTL Arabic verse block
  if (layout.arabicLines.length > 0) {
    ctx.save();
    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    ctx.fillStyle = palette.inkSecondary;
    ctx.font = `400 ${layout.arabicFontSize}px ${ARABIC_FONT_STACK}`;
    let ay = layout.arabicFirstY;
    for (const line of layout.arabicLines) {
      ctx.fillText(line, layout.centerX, ay, layout.innerW - 24);
      ay += layout.arabicLineH;
    }
    ctx.restore();
  }

  // Divider above middle value block
  ctx.strokeStyle = palette.hairline;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(layout.sidePad + 36, layout.dividerY);
  ctx.lineTo(width - layout.sidePad - 36, layout.dividerY);
  ctx.stroke();

  // Middle value block
  let cursorY = layout.valueStartY;
  if (effectiveMode === 'infographic') {
    const rawPoints =
      payload.points && payload.points.length > 0
        ? payload.points
        : [payload.line ?? payload.heartTakeaway];
    const points = rawPoints.slice(0, 4).map((p) => p[lang].trim());
    const pointFontSize = isStory ? 32 : 27;
    const pointLineH = pointFontSize * 1.3;
    const badgeRadius = isStory ? 17 : 15;
    const textX = layout.sidePad + badgeRadius * 2 + 26;
    const textMaxW = width - layout.sidePad - textX;

    ctx.font = `600 ${pointFontSize}px ${BODY_FONT_STACK}`;
    ctx.textAlign = 'left';

    for (let i = 0; i < points.length; i++) {
      const lines = wrapLines(ctx, points[i], textMaxW).slice(0, 3);
      const badgeCy = cursorY + pointFontSize * 0.42;

      drawVectorCheckBadge(
        ctx,
        layout.sidePad + badgeRadius,
        badgeCy,
        badgeRadius,
        i % 2 === 0 ? palette.accent : palette.sage,
        palette.accentSoft
      );

      ctx.fillStyle = palette.inkSecondary;
      let py = cursorY + pointFontSize * 0.76;
      for (const line of lines) {
        ctx.fillText(line, textX, py);
        py += pointLineH;
      }

      cursorY += lines.length * pointLineH + (isStory ? 28 : 16);
    }
  } else {
    const swap = payload.scriptSwap ?? {
      insteadOf: payload.body,
      trySaying: payload.line,
    };
    const labelFontSize = isStory ? 21 : 18;
    const quoteFontSize = isStory ? 32 : 27;
    const quoteLineH = quoteFontSize * 1.3;
    const rowPadX = 32;
    const rowPadY = isStory ? 24 : 18;
    const rowMaxTextW = layout.innerW - rowPadX * 2 - 10;

    const rows = [
      {
        label: lang === 'bm' ? 'DARIPADA' : 'INSTEAD OF',
        quote: swap.insteadOf[lang].trim(),
        barColor: palette.inkMuted,
        labelColor: palette.inkMuted,
        quoteColor: palette.inkSecondary,
        bg: palette.surface,
      },
      {
        label: lang === 'bm' ? 'CUBA INI' : 'TRY SAYING',
        quote: swap.trySaying[lang].trim(),
        barColor: palette.accent,
        labelColor: palette.accent,
        quoteColor: palette.ink,
        bg: palette.accentSoft,
      },
    ];

    for (const row of rows) {
      ctx.font = `600 ${quoteFontSize}px ${HOOK_FONT_STACK}`;
      const wrapped = wrapLines(ctx, row.quote, rowMaxTextW).slice(0, 3);
      const blockH =
        rowPadY * 2 + labelFontSize + 12 + wrapped.length * quoteLineH;

      drawRoundedRect(ctx, layout.sidePad, cursorY, layout.innerW, blockH, 14);
      ctx.fillStyle = row.bg;
      ctx.fill();

      drawRoundedRect(ctx, layout.sidePad, cursorY, 8, blockH, 4);
      ctx.fillStyle = row.barColor;
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.fillStyle = row.labelColor;
      ctx.font = `700 ${labelFontSize}px ${BODY_FONT_STACK}`;
      ctx.fillText(
        row.label,
        layout.sidePad + rowPadX,
        cursorY + rowPadY + labelFontSize * 0.8
      );

      ctx.fillStyle = row.quoteColor;
      ctx.font = `600 ${quoteFontSize}px ${HOOK_FONT_STACK}`;
      let qy = cursorY + rowPadY + labelFontSize + 12 + quoteFontSize * 0.82;
      for (const line of wrapped) {
        ctx.fillText(line, layout.sidePad + rowPadX, qy);
        qy += quoteLineH;
      }

      cursorY += blockH + (isStory ? 26 : 16);
    }
  }

  // Lower contain-framed Nano Banana 3 illustration
  const artSrc = resolveInfographicArtSrc(payload, lang);
  const availH = Math.max(200, layout.artAvailHeight);
  const availW = layout.innerW;

  const img = await loadImage(artSrc);
  if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
    const padMat = palette.isDark ? 16 : 10;
    const targetW = availW - padMat * 2;
    const targetH = availH - padMat * 2;
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const boxRatio = targetW / targetH;

    let drawW = targetW;
    let drawH = targetH;
    if (imgRatio > boxRatio) {
      drawH = targetW / imgRatio;
    } else {
      drawW = targetH * imgRatio;
    }

    const drawX = layout.sidePad + (availW - drawW) / 2;
    const drawY = layout.artTopY + (availH - drawH) / 2;

    // Archival rounded bookplate frame across both light and dark papers (clean source-over)
    ctx.save();
    drawRoundedRect(
      ctx,
      drawX - padMat,
      drawY - padMat,
      drawW + padMat * 2,
      drawH + padMat * 2,
      18
    );
    ctx.fillStyle = palette.artMatBg;
    ctx.fill();
    ctx.strokeStyle = palette.isDark ? palette.outerBorder : palette.hairline;
    ctx.lineWidth = palette.isDark ? 2 : 1.5;
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.globalCompositeOperation = 'source-over';
    drawRoundedRect(ctx, drawX, drawY, drawW, drawH, 12);
    ctx.clip();
    ctx.drawImage(img, drawX, drawY, drawW, drawH);
    ctx.restore();
  } else {
    drawFallbackArtFrame(
      ctx,
      layout.sidePad,
      layout.artTopY,
      availW,
      availH,
      palette,
      lang
    );
  }

  // Single-line source above footer divider
  const rawSource = (payload.source ?? payload.attribution)[lang];
  ctx.fillStyle = palette.inkMuted;
  ctx.font = `500 ${isStory ? 21 : 19}px ${BODY_FONT_STACK}`;
  ctx.textAlign = 'center';
  ctx.fillText(
    ellipsize(ctx, rawSource, layout.innerW),
    layout.centerX,
    layout.sourceBaselineY
  );

  // Footer rule + wordmark + URL
  ctx.strokeStyle = palette.hairline;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(layout.sidePad, layout.footerRuleY);
  ctx.lineTo(width - layout.sidePad, layout.footerRuleY);
  ctx.stroke();

  ctx.fillStyle = palette.ink;
  ctx.font = `700 ${isStory ? 28 : 26}px ${HOOK_FONT_STACK}`;
  ctx.textAlign = 'left';
  ctx.fillText(WORDMARK, layout.sidePad, layout.footerBaselineY);

  ctx.fillStyle = palette.inkMuted;
  ctx.font = `500 ${isStory ? 20 : 18}px ${BODY_FONT_STACK}`;
  ctx.textAlign = 'right';
  ctx.fillText(SITE_URL, width - layout.sidePad, layout.footerBaselineY);

  return canvas;
}

async function renderFlagshipArtCanvas(
  payload: SharePosterPayload,
  options: RenderPosterOptions
): Promise<HTMLCanvasElement> {
  const { lang, aspect, backdropId } = options;
  const palette =
    ARCHIVAL_PALETTES[backdropId] ?? ARCHIVAL_PALETTES['courtyard-linen'];
  const isStory = aspect === 'story-9x16';
  const width = 1080;
  const height = isStory ? 1920 : 1350;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const src =
    payload.flagshipPosterSrc ?? resolveInfographicArtSrc(payload, lang);
  const img = await loadImage(src);

  if (!isStory) {
    // Full-bleed 4:5 flagship art
    ctx.fillStyle = palette.bg;
    ctx.fillRect(0, 0, width, height);
    if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const boxRatio = width / height;
      if (Math.abs(imgRatio - boxRatio) < 0.08) {
        drawCoverImage(ctx, img, width, height, 0.5);
      } else {
        let drawW = width;
        let drawH = height;
        if (imgRatio > boxRatio) {
          drawH = width / imgRatio;
        } else {
          drawW = height * imgRatio;
        }
        ctx.drawImage(img, (width - drawW) / 2, (height - drawH) / 2, drawW, drawH);
      }
      return canvas;
    }
    return renderInfographicCanvas(payload, options, 'infographic');
  }

  // Story 9:16: archival border, kicker + title, framed 2K poster, footer
  drawArchivalFrame(ctx, width, height, true, palette);
  const sidePad = 82;
  const innerW = width - sidePad * 2;
  const centerX = width / 2;

  ctx.direction = 'ltr';
  ctx.textAlign = 'center';
  ctx.fillStyle = palette.accent;
  ctx.font = `700 22px ${BODY_FONT_STACK}`;
  ctx.fillText(
    ellipsize(ctx, payload.kicker[lang].toUpperCase(), innerW),
    centerX,
    134
  );
  ctx.fillRect(centerX - 34, 152, 68, 3);

  ctx.font = `700 52px ${HOOK_FONT_STACK}`;
  ctx.fillStyle = palette.ink;
  const titleLines = wrapLinesBalanced(ctx, payload.hook[lang].trim(), innerW).slice(0, 2);
  let ty = 224;
  for (const line of titleLines) {
    ctx.fillText(line, centerX, ty);
    ty += 58;
  }

  const artTopY = ty + 28;
  const footerBaselineY = height - 92;
  const footerRuleY = footerBaselineY - 46;
  const availH = Math.max(400, footerRuleY - 44 - artTopY);
  const availW = innerW;

  if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const boxRatio = availW / availH;
    let drawW = availW;
    let drawH = availH;
    if (imgRatio > boxRatio) {
      drawH = availW / imgRatio;
    } else {
      drawW = availH * imgRatio;
    }
    const drawX = sidePad + (availW - drawW) / 2;
    const drawY = artTopY + (availH - drawH) / 2;

    ctx.save();
    drawRoundedRect(ctx, drawX - 10, drawY - 10, drawW + 20, drawH + 20, 18);
    ctx.fillStyle = palette.artMatBg;
    ctx.fill();
    ctx.strokeStyle = palette.outerBorder;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    ctx.save();
    drawRoundedRect(ctx, drawX, drawY, drawW, drawH, 10);
    ctx.clip();
    ctx.drawImage(img, drawX, drawY, drawW, drawH);
    ctx.restore();
  } else {
    drawFallbackArtFrame(ctx, sidePad, artTopY, availW, availH, palette, lang);
  }

  ctx.strokeStyle = palette.hairline;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(sidePad, footerRuleY);
  ctx.lineTo(width - sidePad, footerRuleY);
  ctx.stroke();

  ctx.fillStyle = palette.ink;
  ctx.font = `700 28px ${HOOK_FONT_STACK}`;
  ctx.textAlign = 'left';
  ctx.fillText(WORDMARK, sidePad, footerBaselineY);

  ctx.fillStyle = palette.inkMuted;
  ctx.font = `500 20px ${BODY_FONT_STACK}`;
  ctx.textAlign = 'right';
  ctx.fillText(SITE_URL, width - sidePad, footerBaselineY);

  return canvas;
}

async function renderPosterCanvas(
  payload: SharePosterPayload,
  options: RenderPosterOptions
): Promise<HTMLCanvasElement> {
  await ensureFontsLoaded();

  const layout = options.layout ?? 'quote-card';
  if (layout === 'flagship-art' && (payload.flagshipPosterSrc || payload.infographicArtSrc)) {
    return renderFlagshipArtCanvas(payload, options);
  }
  if (layout === 'script-swap' && payload.scriptSwap) {
    return renderInfographicCanvas(payload, options, 'script-swap');
  }
  if (layout === 'infographic') {
    return renderInfographicCanvas(payload, options, 'infographic');
  }
  return renderQuoteCardCanvas(payload, options);
}

export async function renderPosterToDataUrl(
  payload: SharePosterPayload,
  options: RenderPosterOptions
): Promise<string> {
  const canvas = await renderPosterCanvas(payload, options);
  return canvas.toDataURL('image/png');
}

export async function renderPosterToBlob(
  payload: SharePosterPayload,
  options: RenderPosterOptions
): Promise<Blob> {
  const canvas = await renderPosterCanvas(payload, options);
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob);
      } else {
        reject(new Error('Could not export PNG blob'));
      }
    }, 'image/png');
  });
}
