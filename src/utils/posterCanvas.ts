import type { Lang } from '../types/parenting';
import { POSTER_ART } from '../data/posterArt';
import type {
  PosterAspect,
  PosterBackdropId,
  SharePosterPayload,
} from '../data/sharePosterCopy';

export interface RenderPosterOptions {
  lang: Lang;
  aspect: PosterAspect;
  backdropId: PosterBackdropId;
}

export interface PosterLayoutMetrics {
  hookFontSize: number;
  hookLines: string[];
  lineLines: string[];
  arabicShown: boolean;
  textTop: number;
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

const REQUIRED_FONTS = [
  '600 96px "Newsreader Variable"',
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

  // Footer geometry anchored to bottom
  const brandBaselineY = height - bottomPad;
  const sourceBaselineY = brandBaselineY - 42;
  const dividerY = sourceBaselineY - 38;

  ctx.direction = 'ltr';
  ctx.textAlign = 'left';

  ctx.font = `500 22px ${BODY_FONT_STACK}`;
  const rawSource = (payload.source ?? payload.attribution)[options.lang];
  const sourceText = ellipsize(ctx, rawSource, innerW);

  // Line block (Plus Jakarta Sans 500, max 3 lines)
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

  // Hook block (Newsreader 600, max 3 lines, balanced wrapping)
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

  // Accent bar 64x4 above hook
  const accentBarY = hookTopY - 30 - 4;

  const topLimit = Math.max(height * 0.38, safeTop);
  const bottomLimit = height - safeBottom;

  // Optional RTL Arabic above accent bar for wisdom posters (never truncated)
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

async function renderPosterCanvas(
  payload: SharePosterPayload,
  options: RenderPosterOptions
): Promise<HTMLCanvasElement> {
  await ensureFontsLoaded();

  const width = 1080;
  const isStory = options.aspect === 'story-9x16';
  const height = isStory ? 1920 : 1350;

  const mood = MOOD_GRADES[options.backdropId] ?? MOOD_GRADES['courtyard-linen'];
  const art = POSTER_ART[payload.artId] ?? POSTER_ART['calm-eye-level'];

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  // 1. Art image cover-cropped with focusY, or mood gradient fallback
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

  // 2. Mood grade overlay
  ctx.fillStyle = mood.overlayTint;
  ctx.fillRect(0, 0, width, height);

  // Measure layout before painting scrim so optional Arabic gets clean contrast
  const layout = computePosterLayout(ctx, payload, options);

  // 3. Bottom scrim (lifted smoothly when Arabic verse sits above the hook)
  const scrimStartRatio = isStory ? 0.44 : 0.40;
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

  // 4. Optional RTL Arabic above accent bar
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

  // 5. Accent bar 64x4
  ctx.fillStyle = mood.accent;
  ctx.fillRect(layout.innerX, layout.accentBarY, 64, 4);

  // 6. Hook (Newsreader 600, balanced wrap)
  ctx.direction = 'ltr';
  ctx.textAlign = 'left';
  ctx.fillStyle = mood.inkPrimary;
  ctx.font = `600 ${layout.hookFontSize}px ${HOOK_FONT_STACK}`;
  let hy = layout.hookFirstBaselineY;
  for (const line of layout.hookLines) {
    ctx.fillText(line, layout.innerX, hy);
    hy += layout.hookLineH;
  }

  // 7. Line (Plus Jakarta Sans 500)
  ctx.fillStyle = mood.inkSecondary;
  ctx.font = `500 ${layout.lineFontSize}px ${BODY_FONT_STACK}`;
  let ly = layout.lineFirstBaselineY;
  for (const line of layout.lineLines) {
    ctx.fillText(line, layout.innerX, ly);
    ly += layout.lineLineH;
  }

  // 8. Footer: hairline divider, single-line source, wordmark + domain row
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
