import type { Lang } from '../types/parenting';
import type { KitchenRecipe } from '../data/kitchen/types';
import { formatIngredientLine } from './kitchenFormat';

export type RecipePosterTheme =
  | 'cream-editorial'
  | 'botanical-sage'
  | 'evening-ink';

export type RecipePosterAspect = 'feed-4x5' | 'story-9x16';

export interface RecipePosterOptions {
  lang: Lang;
  aspect: RecipePosterAspect;
  theme: RecipePosterTheme;
}

interface Palette {
  bg: string;
  surface: string;
  ink: string;
  inkSecondary: string;
  inkMuted: string;
  accent: string;
  hairline: string;
  sage: string;
}

const PALETTES: Record<RecipePosterTheme, Palette> = {
  'cream-editorial': {
    bg: '#F7F3EA',
    surface: '#EFE9DC',
    ink: '#1A211E',
    inkSecondary: '#38403B',
    inkMuted: '#5B625D',
    accent: '#A63F1E',
    hairline: 'rgba(26, 33, 30, 0.16)',
    sage: '#1E5A47',
  },
  'botanical-sage': {
    bg: '#EFF3EC',
    surface: '#E4EBE0',
    ink: '#19221C',
    inkSecondary: '#334037',
    inkMuted: '#556359',
    accent: '#A63F1E',
    hairline: 'rgba(25, 34, 28, 0.16)',
    sage: '#2D5D48',
  },
  'evening-ink': {
    bg: '#1A1E1B',
    surface: '#232824',
    ink: '#F4EFE4',
    inkSecondary: '#D8D1C4',
    inkMuted: '#A8A194',
    accent: '#E07A56',
    hairline: 'rgba(244, 239, 228, 0.18)',
    sage: '#6EB89F',
  },
};

const DISPLAY_FONT = '"Newsreader Variable", "Newsreader", Georgia, serif';
const BODY_FONT = '"Plus Jakarta Sans Variable", "Plus Jakarta Sans", system-ui, sans-serif';

const STAGE_BADGE: Record<KitchenRecipe['stage'], { bm: string; en: string }> = {
  newborn: { bm: 'BAYI 6-12 BULAN', en: 'BABY 6-12 MONTHS' },
  toddler: { bm: 'ANAK KECIL 1-3 TAHUN', en: 'TODDLER 1-3 YEARS' },
  early: { bm: 'AWAL KANAK-KANAK 4-6 TAHUN', en: 'EARLY CHILDHOOD 4-6 YEARS' },
  middle: { bm: 'SEKOLAH 7-12 TAHUN', en: 'SCHOOL KIDS 7-12 YEARS' },
  teen: { bm: 'REMAJA 13-17 TAHUN', en: 'TEENS 13-17 YEARS' },
  adult: { bm: 'DEWASA & KELUARGA 18+', en: 'ADULT & FAMILY 18+' },
};

const imgCache = new Map<string, Promise<HTMLImageElement | null>>();

function loadImg(src: string): Promise<HTMLImageElement | null> {
  if (typeof Image === 'undefined') return Promise.resolve(null);
  const existing = imgCache.get(src);
  if (existing) return existing;
  const p = new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
  imgCache.set(src, p);
  return p;
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width <= maxWidth) {
      line = test;
    } else {
      if (line) lines.push(line);
      line = w;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (line && lines.length < maxLines) lines.push(line);
  return lines;
}

async function renderCanvas(
  recipe: KitchenRecipe,
  opts: RecipePosterOptions
): Promise<HTMLCanvasElement> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with fallback fonts
    }
  }
  const width = 1080;
  const height = opts.aspect === 'story-9x16' ? 1920 : 1350;
  const palette = PALETTES[opts.theme];
  const pad = 76;
  const innerW = width - pad * 2;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  ctx.fillStyle = palette.bg;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = palette.hairline;
  ctx.lineWidth = 2;
  ctx.strokeRect(32, 32, width - 64, height - 64);

  let y = opts.aspect === 'story-9x16' ? 110 : 84;

  // Stage & metadata line
  ctx.fillStyle = palette.accent;
  ctx.font = `700 22px ${BODY_FONT}`;
  const stageText = `${STAGE_BADGE[recipe.stage][opts.lang]}  ·  ${recipe.totalMinutes} ${opts.lang === 'bm' ? 'MINIT' : 'MIN'}  ·  ${recipe.baseServings} ${recipe.servingUnit[opts.lang].toUpperCase()}`;
  ctx.fillText(stageText, pad, y);
  y += 48;

  // Title
  ctx.fillStyle = palette.ink;
  ctx.font = `700 58px ${DISPLAY_FONT}`;
  const titleLines = wrapText(ctx, recipe.title[opts.lang], innerW, 2);
  for (const line of titleLines) {
    ctx.fillText(line, pad, y);
    y += 66;
  }

  // Subtitle
  ctx.fillStyle = palette.inkSecondary;
  ctx.font = `400 26px ${BODY_FONT}`;
  const subLines = wrapText(ctx, recipe.subtitle[opts.lang], innerW, 2);
  y += 6;
  for (const line of subLines) {
    ctx.fillText(line, pad, y);
    y += 34;
  }
  y += 22;

  // Illustration plate
  const artH = opts.aspect === 'story-9x16' ? 540 : 410;
  ctx.fillStyle = palette.surface;
  ctx.fillRect(pad, y, innerW, artH);
  const img = await loadImg(recipe.artSrc);
  if (img) {
    const scale = Math.min(innerW / img.width, artH / img.height);
    const drawW = img.width * scale;
    const drawH = img.height * scale;
    const drawX = pad + (innerW - drawW) / 2;
    const drawY = y + (artH - drawH) / 2;
    ctx.drawImage(img, drawX, drawY, drawW, drawH);
  }
  y += artH + 40;

  // Ingredients
  ctx.fillStyle = palette.sage;
  ctx.font = `700 22px ${BODY_FONT}`;
  ctx.fillText(opts.lang === 'bm' ? 'BAHAN UTAMA' : 'KEY INGREDIENTS', pad, y);
  y += 34;

  ctx.fillStyle = palette.ink;
  ctx.font = `500 24px ${BODY_FONT}`;
  const maxIng = opts.aspect === 'story-9x16' ? 8 : 6;
  const shownIng = recipe.ingredients.slice(0, maxIng);
  for (const ing of shownIng) {
    const text = `•  ${formatIngredientLine(ing, 1, opts.lang)}`;
    const wrapped = wrapText(ctx, text, innerW, 1);
    ctx.fillText(wrapped[0] ?? text, pad, y);
    y += 35;
  }
  if (recipe.ingredients.length > maxIng) {
    ctx.fillStyle = palette.inkMuted;
    ctx.font = `400 22px ${BODY_FONT}`;
    ctx.fillText(
      opts.lang === 'bm'
        ? `+ ${recipe.ingredients.length - maxIng} bahan lagi di aplikasi`
        : `+ ${recipe.ingredients.length - maxIng} more ingredients in app`,
      pad,
      y
    );
    y += 36;
  }

  y += 18;

  // Make it tastier callout
  ctx.fillStyle = palette.surface;
  const tipBoxH = opts.aspect === 'story-9x16' ? 210 : 155;
  ctx.fillRect(pad, y, innerW, tipBoxH);
  ctx.fillStyle = palette.accent;
  ctx.fillRect(pad, y, 6, tipBoxH);

  ctx.font = `700 21px ${BODY_FONT}`;
  ctx.fillText(
    opts.lang === 'bm' ? 'RAHSIA LEBIH SEDAP' : 'MAKE IT TASTIER',
    pad + 28,
    y + 42
  );
  ctx.fillStyle = palette.inkSecondary;
  ctx.font = `400 24px ${BODY_FONT}`;
  const tipLines = wrapText(
    ctx,
    recipe.makeItTastier[opts.lang],
    innerW - 56,
    opts.aspect === 'story-9x16' ? 4 : 3
  );
  let ty = y + 78;
  for (const line of tipLines) {
    ctx.fillText(line, pad + 28, ty);
    ty += 32;
  }

  // Footer
  const footerY = height - 68;
  ctx.strokeStyle = palette.hairline;
  ctx.beginPath();
  ctx.moveTo(pad, footerY - 38);
  ctx.lineTo(width - pad, footerY - 38);
  ctx.stroke();

  ctx.fillStyle = palette.ink;
  ctx.font = `700 26px ${DISPLAY_FONT}`;
  ctx.fillText('Nurtura Atlas · Dapur Keluarga', pad, footerY);
  ctx.fillStyle = palette.inkMuted;
  ctx.font = `500 20px ${BODY_FONT}`;
  const site = 'nurtura-atlas.myedulab.workers.dev/kitchen';
  const siteW = ctx.measureText(site).width;
  ctx.fillText(site, width - pad - siteW, footerY);

  return canvas;
}

export async function renderRecipePosterToDataUrl(
  recipe: KitchenRecipe,
  opts: RecipePosterOptions
): Promise<string> {
  const canvas = await renderCanvas(recipe, opts);
  return canvas.toDataURL('image/png');
}

export async function renderRecipePosterToBlob(
  recipe: KitchenRecipe,
  opts: RecipePosterOptions
): Promise<Blob | null> {
  const canvas = await renderCanvas(recipe, opts);
  return new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
}
