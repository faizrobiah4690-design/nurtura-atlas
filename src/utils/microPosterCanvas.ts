import type { Lang } from '../types/parenting';
import {
  MICRO_HABIT_CATEGORIES,
  type MicroHabitGuide,
} from '../data/microHabits';

export type MicroPosterTheme =
  | 'cream-editorial'
  | 'botanical-sage'
  | 'evening-ink';

export type MicroPosterLayout = 'editorial-infographic' | 'script-swap';

export type MicroPosterAspect = 'feed-4x5' | 'story-9x16';

export interface MicroPosterOptions {
  lang: Lang;
  aspect: MicroPosterAspect;
  layout: MicroPosterLayout;
  theme: MicroPosterTheme;
}

export interface MicroPosterLayoutMetrics {
  headlineFontSize: number;
  headlineLines: string[];
  overflow: boolean;
}

interface PosterPalette {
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

const PALETTES: Record<MicroPosterTheme, PosterPalette> = {
  'cream-editorial': {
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
  'botanical-sage': {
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
  'evening-ink': {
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
  '600 72px "Newsreader Variable"',
  '700 28px "Plus Jakarta Sans Variable"',
  '500 32px "Plus Jakarta Sans Variable"',
];

const DISPLAY_FONT_STACK = '"Newsreader Variable", "Newsreader", Georgia, serif';
const BODY_FONT_STACK =
  '"Plus Jakarta Sans Variable", "Plus Jakarta Sans", system-ui, sans-serif';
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
    // Proceed cleanly with fallback fonts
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
    const candidate = `${current} ${words[i]}`;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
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

  // Map each wrapped line to character range within the normalized joined text
  const normalizedLines = lines.map((l) => l.trim());
  const joinedNormalized = normalizedLines.join(' ').toLowerCase();
  const effectiveStart =
    needle && matchStart >= 0
      ? joinedNormalized.indexOf(needle)
      : -1;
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

    if (effectiveStart < 0 || effectiveEnd <= lineStart || effectiveStart >= lineEnd) {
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

function drawFallbackArtFrame(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  palette: PosterPalette,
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
    lang === 'bm' ? 'Ilustrasi Panduan Ringkas' : 'Quick Guide Illustration',
    cx,
    cy + r + 34
  );
  ctx.restore();
}

function computeHeadlineLayout(
  ctx: CanvasRenderingContext2D,
  headline: string,
  maxWidth: number,
  isStory: boolean
): { fontSize: number; lineHeight: number; lines: string[]; overflow: boolean } {
  const startSize = isStory ? 84 : 74;
  const minSize = 48;
  let fontSize = minSize;
  let lines: string[] = [];

  for (let size = startSize; size >= minSize; size -= 2) {
    ctx.font = `700 ${size}px ${DISPLAY_FONT_STACK}`;
    const rawWrap = wrapLines(ctx, headline, maxWidth);
    fontSize = size;
    if (rawWrap.length <= 3) {
      lines = wrapLinesBalanced(ctx, headline, maxWidth);
      break;
    }
    lines = rawWrap;
  }

  return {
    fontSize,
    lineHeight: fontSize * 1.12,
    lines,
    overflow: lines.length > 3,
  };
}

export async function measureMicroPosterLayout(
  habit: MicroHabitGuide,
  options: MicroPosterOptions
): Promise<MicroPosterLayoutMetrics> {
  await ensureFontsLoaded();
  const isStory = options.aspect === 'story-9x16';
  const width = 1080;
  const height = isStory ? 1920 : 1350;
  const padX = isStory ? 96 : 86;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return { headlineFontSize: 48, headlineLines: [], overflow: true };
  }

  const headline = habit.posterHeadline[options.lang].trim();
  const measured = computeHeadlineLayout(ctx, headline, width - padX * 2, isStory);

  return {
    headlineFontSize: measured.fontSize,
    headlineLines: measured.lines,
    overflow: measured.overflow,
  };
}

async function renderMicroPosterCanvas(
  habit: MicroHabitGuide,
  options: MicroPosterOptions
): Promise<HTMLCanvasElement> {
  await ensureFontsLoaded();

  const { lang, aspect, layout, theme } = options;
  const isStory = aspect === 'story-9x16';
  const width = 1080;
  const height = isStory ? 1920 : 1350;
  const palette = PALETTES[theme] ?? PALETTES['cream-editorial'];

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  // 1. Warm paper background
  ctx.fillStyle = palette.bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle top paper grain line accent + inner editorial hairline frame
  const frameInset = isStory ? 46 : 38;
  ctx.strokeStyle = palette.outerBorder;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(
    frameInset,
    frameInset,
    width - frameInset * 2,
    height - frameInset * 2
  );

  // Fine inner double rule corners
  ctx.strokeStyle = palette.hairline;
  ctx.lineWidth = 1;
  ctx.strokeRect(
    frameInset + 10,
    frameInset + 10,
    width - (frameInset + 10) * 2,
    height - (frameInset + 10) * 2
  );

  const sidePad = isStory ? 102 : 92;
  const innerW = width - sidePad * 2;
  const centerX = width / 2;

  // 2. Top category label (plain editorial text, NO pill box)
  const categoryMeta = MICRO_HABIT_CATEGORIES.find(
    (cat) => cat.id === habit.category
  );
  const categoryText = (
    categoryMeta?.label[lang] ??
    (lang === 'bm' ? 'Panduan Ringkas Harian' : 'Daily Micro-Habit')
  ).toUpperCase();

  let cursorY = isStory ? 132 : 98;
  ctx.direction = 'ltr';
  ctx.textAlign = 'center';
  ctx.fillStyle = palette.accent;
  ctx.font = `700 ${isStory ? 22 : 20}px ${BODY_FONT_STACK}`;
  ctx.fillText(categoryText, centerX, cursorY);

  // Delicate horizontal rule below category label
  cursorY += 18;
  ctx.fillStyle = palette.accent;
  ctx.fillRect(centerX - 34, cursorY, 68, 3);

  // 3. Bold balanced display headline with exact posterAccentWord highlighted
  const headlineText = habit.posterHeadline[lang].trim();
  const accentWord = habit.posterAccentWord[lang].trim();
  const headlineInfo = computeHeadlineLayout(ctx, headlineText, innerW, isStory);

  cursorY += isStory ? 96 : 78;
  ctx.font = `700 ${headlineInfo.fontSize}px ${DISPLAY_FONT_STACK}`;
  drawHeadlineWithAccent(
    ctx,
    headlineInfo.lines,
    accentWord,
    headlineText,
    centerX,
    cursorY,
    headlineInfo.lineHeight,
    palette.ink,
    palette.accent
  );

  cursorY +=
    Math.max(1, headlineInfo.lines.length - 1) * headlineInfo.lineHeight +
    (isStory ? 54 : 38);

  // Thin editorial divider between headline and middle value block
  ctx.strokeStyle = palette.hairline;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(sidePad + 40, cursorY);
  ctx.lineTo(width - sidePad - 40, cursorY);
  ctx.stroke();

  cursorY += isStory ? 46 : 32;

  // Footer anchor reserved at bottom
  const footerBaselineY = height - (isStory ? 98 : 74);
  const footerRuleY = footerBaselineY - (isStory ? 46 : 40);

  // 4. Middle value block
  if (layout === 'editorial-infographic') {
    const points = habit.posterPoints.slice(0, 4).map((p) => p[lang].trim());
    const pointFontSize = isStory ? 34 : 29;
    const pointLineH = pointFontSize * 1.32;
    const badgeRadius = isStory ? 18 : 16;
    const textX = sidePad + badgeRadius * 2 + 28;
    const textMaxW = width - sidePad - textX;

    ctx.font = `600 ${pointFontSize}px ${BODY_FONT_STACK}`;
    ctx.textAlign = 'left';

    for (let i = 0; i < points.length; i++) {
      const lines = wrapLines(ctx, points[i], textMaxW).slice(0, 2);
      const badgeCy = cursorY + pointFontSize * 0.42;

      drawVectorCheckBadge(
        ctx,
        sidePad + badgeRadius,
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

      cursorY +=
        lines.length * pointLineH + (isStory ? 26 : 18);
    }

    cursorY += isStory ? 26 : 14;
  } else {
    // script-swap layout: clean 2-row contrast block
    const labelFontSize = isStory ? 22 : 19;
    const quoteFontSize = isStory ? 34 : 29;
    const quoteLineH = quoteFontSize * 1.32;
    const rowPadX = 34;
    const rowPadY = isStory ? 28 : 22;
    const rowMaxTextW = innerW - rowPadX * 2 - 10;

    const rows = [
      {
        label: lang === 'bm' ? 'DARIPADA' : 'INSTEAD OF',
        quote: habit.script.insteadOf[lang].trim(),
        barColor: palette.inkMuted,
        labelColor: palette.inkMuted,
        quoteColor: palette.inkSecondary,
        bg: palette.surface,
      },
      {
        label: lang === 'bm' ? 'CUBA INI' : 'TRY SAYING',
        quote: habit.script.trySaying[lang].trim(),
        barColor: palette.accent,
        labelColor: palette.accent,
        quoteColor: palette.ink,
        bg: palette.accentSoft,
      },
    ];

    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      ctx.font = `600 ${quoteFontSize}px ${DISPLAY_FONT_STACK}`;
      const wrapped = wrapLines(ctx, row.quote, rowMaxTextW).slice(0, 3);
      const blockH =
        rowPadY * 2 +
        labelFontSize +
        14 +
        wrapped.length * quoteLineH;

      drawRoundedRect(ctx, sidePad, cursorY, innerW, blockH, 14);
      ctx.fillStyle = row.bg;
      ctx.fill();

      // Left vertical accent bar
      drawRoundedRect(ctx, sidePad, cursorY, 8, blockH, 4);
      ctx.fillStyle = row.barColor;
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.fillStyle = row.labelColor;
      ctx.font = `700 ${labelFontSize}px ${BODY_FONT_STACK}`;
      ctx.fillText(row.label, sidePad + rowPadX, cursorY + rowPadY + labelFontSize * 0.8);

      ctx.fillStyle = row.quoteColor;
      ctx.font = `600 ${quoteFontSize}px ${DISPLAY_FONT_STACK}`;
      let qy = cursorY + rowPadY + labelFontSize + 14 + quoteFontSize * 0.82;
      for (const line of wrapped) {
        ctx.fillText(line, sidePad + rowPadX, qy);
        qy += quoteLineH;
      }

      cursorY += blockH + (isStory ? 26 : 18);
    }

    cursorY += isStory ? 12 : 8;
  }

  // 5. Lower visual block (contain framing so limbs & details never crop)
  const artTopY = cursorY + 8;
  const artBottomLimit = footerRuleY - (isStory ? 34 : 26);
  const availH = Math.max(220, artBottomLimit - artTopY);
  const availW = innerW;

  const img = await loadImage(habit.artSrc);
  if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
    const padMat = palette.isDark ? 20 : 0;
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

    if (palette.isDark) {
      const matX = drawX - padMat;
      const matY = drawY - padMat;
      const matW = drawW + padMat * 2;
      const matH = drawH + padMat * 2;
      ctx.save();
      drawRoundedRect(ctx, matX, matY, matW, matH, 22);
      ctx.fillStyle = palette.artMatBg;
      ctx.fill();
      ctx.strokeStyle = palette.outerBorder;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();

      ctx.save();
      drawRoundedRect(ctx, drawX, drawY, drawW, drawH, 12);
      ctx.clip();
      ctx.drawImage(img, drawX, drawY, drawW, drawH);
      ctx.restore();
    } else {
      ctx.save();
      if (theme === 'botanical-sage') {
        ctx.globalCompositeOperation = 'multiply';
      }
      ctx.drawImage(img, drawX, drawY, drawW, drawH);
      ctx.restore();
    }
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

  // 6. Bottom footer: hairline rule, wordmark left, site URL right
  ctx.strokeStyle = palette.hairline;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(sidePad, footerRuleY);
  ctx.lineTo(width - sidePad, footerRuleY);
  ctx.stroke();

  ctx.fillStyle = palette.ink;
  ctx.font = `700 ${isStory ? 28 : 26}px ${DISPLAY_FONT_STACK}`;
  ctx.textAlign = 'left';
  ctx.fillText(WORDMARK, sidePad, footerBaselineY);

  ctx.fillStyle = palette.inkMuted;
  ctx.font = `500 ${isStory ? 20 : 18}px ${BODY_FONT_STACK}`;
  ctx.textAlign = 'right';
  ctx.fillText(SITE_URL, width - sidePad, footerBaselineY);

  return canvas;
}

export async function renderMicroPosterToDataUrl(
  habit: MicroHabitGuide,
  options: MicroPosterOptions
): Promise<string> {
  const canvas = await renderMicroPosterCanvas(habit, options);
  return canvas.toDataURL('image/png');
}

export async function renderMicroPosterToBlob(
  habit: MicroHabitGuide,
  options: MicroPosterOptions
): Promise<Blob> {
  const canvas = await renderMicroPosterCanvas(habit, options);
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
