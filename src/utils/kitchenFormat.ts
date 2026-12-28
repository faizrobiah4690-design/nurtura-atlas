import type { Lang } from '../types/parenting';
import type { KitchenRecipe, RecipeIngredient } from '../data/kitchen/types';

export function getTikTokSearchUrl(query: string): string {
  return `https://www.tiktok.com/search?q=${encodeURIComponent(query.trim())}`;
}

export function getYouTubeShortsSearchUrl(query: string): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query.trim())}&sp=EgIYAQ%253D%253D`;
}

export function formatScaledNumber(value: number): string {
  if (!Number.isFinite(value)) return '';
  if (Math.abs(value) < 0.01) return '';
  const rounded = Math.round(value * 4) / 4;
  const whole = Math.floor(rounded);
  const frac = +(rounded - whole).toFixed(2);
  let fracStr = '';
  if (frac === 0.25) fracStr = '1/4';
  else if (frac === 0.5) fracStr = '1/2';
  else if (frac === 0.75) fracStr = '3/4';
  if (whole === 0 && fracStr) return fracStr;
  if (whole > 0 && fracStr) return `${whole} ${fracStr}`;
  return String(Math.round(rounded * 10) / 10);
}

export function formatIngredientLine(
  ing: RecipeIngredient,
  scale: number,
  lang: Lang
): string {
  const parts: string[] = [];
  if (ing.amount !== undefined) {
    const scaled = formatScaledNumber(ing.amount * scale);
    if (ing.amountMax !== undefined) {
      const scaledMax = formatScaledNumber(ing.amountMax * scale);
      parts.push(`${scaled}-${scaledMax}`);
    } else if (scaled) {
      parts.push(scaled);
    }
  }
  if (ing.unit) {
    parts.push(ing.unit[lang]);
  }
  parts.push(ing.item[lang]);
  let line = parts.join(' ').trim();
  if (ing.note) {
    line += ` (${ing.note[lang]})`;
  }
  return line;
}

export function buildRecipeWhatsAppText(
  recipe: KitchenRecipe,
  scale: number,
  lang: Lang
): string {
  const servings = Math.max(1, Math.round(recipe.baseServings * scale));
  const heading = recipe.title[lang];
  const sub = recipe.subtitle[lang];
  const timeLine =
    lang === 'bm'
      ? `Masa: ${recipe.totalMinutes} minit | Hidangan: ${servings} ${recipe.servingUnit.bm}`
      : `Time: ${recipe.totalMinutes} min | Yield: ${servings} ${recipe.servingUnit.en}`;
  const ingHeading = lang === 'bm' ? 'Bahan-bahan:' : 'Ingredients:';
  const ingLines = recipe.ingredients
    .map((ing) => `- ${formatIngredientLine(ing, scale, lang)}`)
    .join('\n');
  const stepHeading = lang === 'bm' ? 'Cara masak:' : 'Method:';
  const stepLines = recipe.steps
    .map((step, i) => `${i + 1}. ${step[lang]}`)
    .join('\n');
  const tipLabel = lang === 'bm' ? 'Rahsia lebih sedap' : 'Make it tastier';
  const primaryVideo = recipe.videos[0];
  const videoLines = recipe.videos.map((v) => {
    const url =
      v.format === 'short'
        ? `https://www.youtube.com/shorts/${v.youtubeId}`
        : `https://www.youtube.com/watch?v=${v.youtubeId}`;
    const originTag =
      v.origin === 'malaysia'
        ? 'Malaysia'
        : lang === 'bm'
          ? 'Luar Negara'
          : 'International';
    return `YouTube (${originTag} - ${v.channel}): ${url}`;
  });
  const shortsUrl = primaryVideo
    ? getYouTubeShortsSearchUrl(
        primaryVideo.youtubeShortsQuery ?? primaryVideo.tiktokSearchQuery
      )
    : '';
  const ttUrl = primaryVideo
    ? primaryVideo.tiktokUrl ?? getTikTokSearchUrl(primaryVideo.tiktokSearchQuery)
    : '';
  const videoLine = [
    ...videoLines,
    shortsUrl ? `YouTube Shorts: ${shortsUrl}` : '',
    ttUrl
      ? `${lang === 'bm' ? 'Klip TikTok' : 'TikTok Clips'}: ${ttUrl}`
      : '',
  ]
    .filter(Boolean)
    .join('\n');
  const footer = 'Nurtura Atlas: https://nurtura-atlas.myedulab.workers.dev/kitchen';

  return [
    `*${heading}*`,
    sub,
    timeLine,
    '',
    ingHeading,
    ingLines,
    '',
    stepHeading,
    stepLines,
    '',
    `${tipLabel}: ${recipe.makeItTastier[lang]}`,
    '',
    videoLine,
    footer,
  ].join('\n');
}
