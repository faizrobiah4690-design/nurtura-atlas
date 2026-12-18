import type { Lang } from '../types/parenting';
import {
  POSTER_BACKDROPS,
  type PosterAspect,
  type PosterBackdropId,
  type SharePosterPayload,
} from '../data/sharePosterCopy';

export interface RenderPosterOptions {
  lang: Lang;
  aspect: PosterAspect;
  backdropId: PosterBackdropId;
}

interface CanvasPalette {
  fallbackBgTop: string;
  fallbackBgBottom: string;
  veil: string;
  frameStroke: string;
  panelBg: string;
  panelBorder: string;
  kicker: string;
  inkPrimary: string;
  inkSecondary: string;
  inkMuted: string;
  accent: string;
  arabicBoxBg: string;
}

const LIGHT_PALETTE: CanvasPalette = {
  fallbackBgTop: '#F6F3EC',
  fallbackBgBottom: '#E7DFCE',
  veil: 'rgba(246, 243, 236, 0.80)',
  frameStroke: 'rgba(67, 77, 72, 0.24)',
  panelBg: 'rgba(253, 251, 247, 0.88)',
  panelBorder: 'rgba(197, 188, 168, 0.72)',
  kicker: '#A63F1E',
  inkPrimary: '#1A211E',
  inkSecondary: '#36403B',
  inkMuted: '#5C6661',
  accent: '#1E5A47',
  arabicBoxBg: 'rgba(237, 232, 220, 0.72)',
};

const DARK_PALETTE: CanvasPalette = {
  fallbackBgTop: '#1D211E',
  fallbackBgBottom: '#101311',
  veil: 'rgba(21, 24, 22, 0.76)',
  frameStroke: 'rgba(237, 233, 224, 0.24)',
  panelBg: 'rgba(29, 33, 30, 0.86)',
  panelBorder: 'rgba(92, 102, 97, 0.55)',
  kicker: '#E07A56',
  inkPrimary: '#F3EFE6',
  inkSecondary: '#D4CEC2',
  inkMuted: '#A7A195',
  accent: '#6EB89F',
  arabicBoxBg: 'rgba(36, 41, 37, 0.82)',
};

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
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

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  canvasW: number,
  canvasH: number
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
    offsetY = (canvasH - drawH) / 2;
  }

  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
}

async function renderPosterCanvas(
  payload: SharePosterPayload,
  options: RenderPosterOptions
): Promise<HTMLCanvasElement> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed cleanly if font API is restricted
    }
  }

  const width = 1080;
  const height = options.aspect === 'story-9x16' ? 1920 : 1350;
  const isStory = options.aspect === 'story-9x16';

  const backdrop =
    POSTER_BACKDROPS.find((b) => b.id === options.backdropId) ??
    POSTER_BACKDROPS[0];
  const palette = backdrop.darkBackdrop ? DARK_PALETTE : LIGHT_PALETTE;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  // 1. Backdrop image or archival gradient fallback
  const img = await loadImage(backdrop.src);
  if (img && img.naturalWidth > 0) {
    drawCoverImage(ctx, img, width, height);
  } else {
    const grad = ctx.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, palette.fallbackBgTop);
    grad.addColorStop(1, palette.fallbackBgBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
  }

  // 2. Soft readability veil
  ctx.fillStyle = palette.veil;
  ctx.fillRect(0, 0, width, height);

  // 3. Subtle inset editorial frame
  const outerPad = 56;
  ctx.strokeStyle = palette.frameStroke;
  ctx.lineWidth = 2;
  drawRoundedRect(
    ctx,
    outerPad,
    outerPad,
    width - outerPad * 2,
    height - outerPad * 2,
    24
  );
  ctx.stroke();

  const innerX = outerPad + 54;
  const innerW = width - innerX * 2;
  let cursorY = isStory ? 210 : 148;

  // 4. Kicker
  ctx.direction = 'ltr';
  ctx.textAlign = 'left';
  ctx.fillStyle = palette.kicker;
  ctx.font = '700 26px "Plus Jakarta Sans Variable", "Plus Jakarta Sans", system-ui, sans-serif';
  const kickerText = payload.kicker[options.lang].toUpperCase();
  const kickerLines = wrapLines(ctx, kickerText, innerW);
  for (const line of kickerLines.slice(0, 2)) {
    ctx.fillText(line, innerX, cursorY);
    cursorY += 36;
  }
  cursorY += isStory ? 28 : 16;

  // 5. Optional RTL Arabic block
  if (payload.arabicText) {
    const arabicSample = payload.arabicText.trim();
    const arabicFontSize = arabicSample.length > 160 ? 34 : 42;
    const arabicLineH = arabicFontSize + 18;

    ctx.save();
    ctx.direction = 'rtl';
    ctx.textAlign = 'right';
    ctx.font = `400 ${arabicFontSize}px "Amiri", Georgia, serif`;
    const arabicLines = wrapLines(ctx, arabicSample, innerW - 64).slice(0, 4);
    const boxH = arabicLines.length * arabicLineH + 44;

    ctx.fillStyle = palette.arabicBoxBg;
    ctx.strokeStyle = palette.panelBorder;
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, innerX, cursorY, innerW, boxH, 16);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = palette.inkPrimary;
    let ay = cursorY + 26 + arabicFontSize * 0.85;
    for (const line of arabicLines) {
      ctx.fillText(line, innerX + innerW - 32, ay);
      ay += arabicLineH;
    }
    ctx.restore();

    cursorY += boxH + (isStory ? 44 : 28);
  }

  // 6. Headline (serif display)
  ctx.direction = 'ltr';
  ctx.textAlign = 'left';
  ctx.fillStyle = palette.inkPrimary;
  const headlineSize = payload.arabicText ? (isStory ? 54 : 46) : isStory ? 64 : 54;
  const headlineLineH = headlineSize + 14;
  ctx.font = `600 ${headlineSize}px "Newsreader Variable", "Newsreader", Georgia, serif`;
  const headlineLines = wrapLines(ctx, payload.headline[options.lang], innerW).slice(0, 4);
  for (const line of headlineLines) {
    ctx.fillText(line, innerX, cursorY + headlineSize * 0.82);
    cursorY += headlineLineH;
  }
  cursorY += isStory ? 36 : 22;

  // 7. Body text
  ctx.fillStyle = palette.inkSecondary;
  const bodySize = isStory ? 34 : 30;
  const bodyLineH = bodySize + 16;
  ctx.font = `400 ${bodySize}px "Plus Jakarta Sans Variable", "Plus Jakarta Sans", system-ui, sans-serif`;
  const bodyLines = wrapLines(ctx, payload.body[options.lang], innerW).slice(0, 6);
  for (const line of bodyLines) {
    ctx.fillText(line, innerX, cursorY + bodySize * 0.82);
    cursorY += bodyLineH;
  }
  cursorY += isStory ? 48 : 30;

  // 8. Inset Heart Takeaway Box
  const takeawayLabel =
    options.lang === 'bm' ? 'PEGANGAN HATI HARI INI' : 'HEART TAKEAWAY FOR TODAY';
  const takeawaySize = isStory ? 32 : 28;
  const takeawayLineH = takeawaySize + 14;

  ctx.font = `500 ${takeawaySize}px "Newsreader Variable", "Newsreader", Georgia, serif`;
  const takeawayLines = wrapLines(
    ctx,
    payload.heartTakeaway[options.lang],
    innerW - 72
  ).slice(0, 4);

  const boxHeight = 64 + takeawayLines.length * takeawayLineH + 26;
  const maxBoxY = height - outerPad - 130 - boxHeight;
  const boxY = Math.min(cursorY, maxBoxY);

  ctx.fillStyle = palette.panelBg;
  ctx.strokeStyle = palette.panelBorder;
  ctx.lineWidth = 1.5;
  drawRoundedRect(ctx, innerX, boxY, innerW, boxHeight, 18);
  ctx.fill();
  ctx.stroke();

  // Left accent bar inside takeaway box
  ctx.fillStyle = palette.accent;
  drawRoundedRect(ctx, innerX, boxY, 8, boxHeight, 4);
  ctx.fill();

  ctx.fillStyle = palette.accent;
  ctx.font = '700 20px "Plus Jakarta Sans Variable", "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(takeawayLabel, innerX + 34, boxY + 42);

  ctx.fillStyle = palette.inkPrimary;
  ctx.font = `500 ${takeawaySize}px "Newsreader Variable", "Newsreader", Georgia, sans-serif`;
  let ty = boxY + 86;
  for (const line of takeawayLines) {
    ctx.fillText(line, innerX + 34, ty);
    ty += takeawayLineH;
  }

  // 9. Editorial Footer
  const footerY = height - outerPad - 46;
  ctx.strokeStyle = palette.frameStroke;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(innerX, footerY - 38);
  ctx.lineTo(innerX + innerW, footerY - 38);
  ctx.stroke();

  ctx.fillStyle = palette.inkMuted;
  ctx.font = '600 22px "Plus Jakarta Sans Variable", "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(payload.attribution[options.lang], innerX, footerY);

  ctx.fillStyle = palette.inkPrimary;
  ctx.font = '700 24px "Newsreader Variable", "Newsreader", Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('Nurtura Atlas', innerX + innerW, footerY);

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
