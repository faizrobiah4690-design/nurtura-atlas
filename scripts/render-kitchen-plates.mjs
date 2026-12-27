import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'public', 'media', 'kitchen');

const PAPER = '#F7F3EA';
const PAPER_DEEP = '#EFE9DC';
const INK = '#1F2421';
const INK_SOFT = '#454C47';
const TERRA = '#C84B2A';
const TERRA_SOFT = '#DF8565';
const SAGE = '#567D6B';
const SAGE_SOFT = '#93B2A2';
const SLATE = '#5B7F95';
const SLATE_SOFT = '#9CB6C7';
const OCHRE = '#D99B48';
const OCHRE_SOFT = '#EBC484';
const CREAM = '#FDFBF7';
const BROWN = '#7C5338';
const BROWN_SOFT = '#B38E72';

function wrapHtml(w, h, innerSvg) {
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: ${w}px; height: ${h}px; overflow: hidden; background: ${PAPER}; }
  svg { display: block; width: ${w}px; height: ${h}px; }
</style>
</head>
<body>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
  <defs>
    <filter id="paperGrain" x="0%" y="0%" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="3" seed="11" result="noise" />
      <feColorMatrix type="saturate" values="0" in="noise" result="gray" />
      <feComponentTransfer in="gray" result="soft">
        <feFuncA type="linear" slope="0.035" />
      </feComponentTransfer>
      <feBlend in="SourceGraphic" in2="soft" mode="multiply" />
    </filter>
  </defs>
  <rect width="${w}" height="${h}" fill="${PAPER}" />
  <rect width="${w}" height="${h}" fill="${PAPER}" filter="url(#paperGrain)" />
  <ellipse cx="${w * 0.5}" cy="${h * 0.84}" rx="${w * 0.37}" ry="${h * 0.065}" fill="${PAPER_DEEP}" opacity="0.85" />
  ${innerSvg}
</svg>
</body>
</html>`;
}

// Reusable hand-drawn vector helper motifs (zero text anywhere!)
const broccoli = (x, y, s = 1) => `
  <g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round">
    <path d="M-8,18 L-10,40 Q0,44 10,40 L8,18 Z" fill="${SAGE_SOFT}" />
    <circle cx="-18" cy="4" r="16" fill="${SAGE}" />
    <circle cx="18" cy="4" r="16" fill="${SAGE}" />
    <circle cx="0" cy="-12" r="20" fill="${SAGE}" />
    <circle cx="-8" cy="-4" r="11" fill="${SAGE_SOFT}" stroke="none" opacity="0.45" />
  </g>
`;

const carrot = (x, y, rot = 0, s = 1) => `
  <g transform="translate(${x},${y}) rotate(${rot}) scale(${s})" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
    <path d="M-12,-28 C-16,-48 -4,-52 0,-36 C4,-54 16,-48 12,-28" fill="none" stroke="${SAGE}" stroke-width="4" />
    <path d="M-16,-24 C-18,10 -6,42 0,52 C6,42 18,10 16,-24 Q0,-32 -16,-24 Z" fill="${OCHRE}" />
    <line x1="-8" y1="-8" x2="2" y2="-8" stroke="${TERRA}" stroke-width="2.4" />
    <line x1="-2" y1="10" x2="8" y2="10" stroke="${TERRA}" stroke-width="2.4" />
    <line x1="-5" y1="26" x2="3" y2="26" stroke="${TERRA}" stroke-width="2.4" />
  </g>
`;

const eggHalf = (x, y, rot = 0, s = 1) => `
  <g transform="translate(${x},${y}) rotate(${rot}) scale(${s})" stroke="${INK}" stroke-width="3" stroke-linejoin="round">
    <ellipse cx="0" cy="0" rx="28" ry="34" fill="${CREAM}" />
    <circle cx="0" cy="7" r="15" fill="${OCHRE}" />
    <circle cx="-4" cy="2" r="4.5" fill="${CREAM}" stroke="none" opacity="0.65" />
  </g>
`;

const limeWedge = (x, y, rot = 0, s = 1) => `
  <g transform="translate(${x},${y}) rotate(${rot}) scale(${s})" stroke="${INK}" stroke-width="3" stroke-linejoin="round">
    <path d="M-32,0 A32,32 0 0,0 32,0 Z" fill="${SAGE}" />
    <path d="M-25,0 A25,25 0 0,0 25,0 Z" fill="${CREAM}" />
    <path d="M-20,2 A20,20 0 0,0 20,2 Z" fill="${SAGE_SOFT}" />
    <line x1="0" y1="0" x2="0" y2="22" stroke="${CREAM}" stroke-width="2.5" />
    <line x1="0" y1="0" x2="-14" y2="15" stroke="${CREAM}" stroke-width="2.5" />
    <line x1="0" y1="0" x2="14" y2="15" stroke="${CREAM}" stroke-width="2.5" />
  </g>
`;

const steamCurls = (x, y, color = SLATE) => `
  <g stroke="${color}" stroke-width="3.2" fill="none" stroke-linecap="round" opacity="0.58">
    <path d="M${x - 28},${y} C${x - 36},${y - 24} ${x - 18},${y - 36} ${x - 26},${y - 62}" />
    <path d="M${x},${y + 6} C${x - 10},${y - 20} ${x + 12},${y - 38} ${x + 2},${y - 72}" />
    <path d="M${x + 28},${y} C${x + 18},${y - 24} ${x + 36},${y - 38} ${x + 26},${y - 58}" />
  </g>
`;

const herbSprig = (x, y, rot = 0, s = 1) => `
  <g transform="translate(${x},${y}) rotate(${rot}) scale(${s})" stroke="${INK}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M0,26 Q-4,0 0,-28" fill="none" stroke="${SAGE}" stroke-width="3" />
    <ellipse cx="-11" cy="6" rx="10" ry="6" transform="rotate(-24 -11 6)" fill="${SAGE_SOFT}" />
    <ellipse cx="11" cy="0" rx="10" ry="6" transform="rotate(24 11 0)" fill="${SAGE}" />
    <ellipse cx="-9" cy="-12" rx="9" ry="5.5" transform="rotate(-28 -9 -12)" fill="${SAGE}" />
    <ellipse cx="9" cy="-18" rx="8" ry="5" transform="rotate(28 9 -18)" fill="${SAGE_SOFT}" />
  </g>
`;

const garlic = (x, y, s = 1) => `
  <g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round">
    <path d="M0,-30 C8,-12 24,-4 24,14 C24,28 12,32 0,32 C-12,32 -24,28 -24,14 C-24,-4 -8,-12 0,-30 Z" fill="${CREAM}" />
    <path d="M-8,-14 Q-12,12 -8,31" fill="none" stroke="${INK_SOFT}" stroke-width="2" />
    <path d="M8,-14 Q12,12 8,31" fill="none" stroke="${INK_SOFT}" stroke-width="2" />
  </g>
`;

const PLATES = [
  {
    name: 'kitchen-hero.jpg',
    w: 1280,
    h: 720,
    svg: `
      <!-- Warm wooden table plank -->
      <rect x="130" y="470" width="1020" height="46" rx="14" fill="${BROWN_SOFT}" stroke="${INK}" stroke-width="4" />
      <rect x="170" y="516" width="940" height="20" rx="6" fill="${BROWN}" stroke="${INK}" stroke-width="3.5" />
      <!-- Cutting board on left -->
      <g stroke="${INK}" stroke-width="3.5" stroke-linejoin="round">
        <path d="M180,456 L420,456 Q442,456 446,442 L430,420 Q426,412 412,412 L205,412 Q192,412 186,422 L170,444 Q166,456 180,456 Z" fill="${OCHRE_SOFT}" />
      </g>
      ${carrot(275, 422, 82, 0.9)}
      ${garlic(360, 404, 0.85)}
      ${herbSprig(230, 405, -28, 0.9)}
      <!-- Center terracotta Dutch oven pot -->
      ${steamCurls(640, 260, SLATE)}
      <g stroke="${INK}" stroke-width="4.2" stroke-linejoin="round" stroke-linecap="round">
        <rect x="462" y="348" width="38" height="24" rx="10" fill="${TERRA}" />
        <rect x="780" y="348" width="38" height="24" rx="10" fill="${TERRA}" />
        <path d="M492,318 L788,318 L774,458 Q768,476 742,476 L538,476 Q512,476 506,458 Z" fill="${TERRA}" />
        <ellipse cx="640" cy="318" rx="148" ry="28" fill="${TERRA_SOFT}" />
        <ellipse cx="640" cy="318" rx="134" ry="20" fill="${OCHRE_SOFT}" />
        <!-- Bubbling herbs & stew hints -->
        <circle cx="595" cy="316" r="9" fill="${SAGE}" stroke="none" />
        <circle cx="660" cy="313" r="11" fill="${OCHRE}" stroke="none" />
        <circle cx="628" cy="322" r="7" fill="${TERRA}" stroke="none" />
        <circle cx="696" cy="320" r="8" fill="${SAGE_SOFT}" stroke="none" />
        <!-- Tilted lid leaning behind -->
        <path d="M498,274 C530,224 716,220 760,268 Z" fill="${TERRA}" opacity="0.22" stroke="none" />
        <!-- Wooden ladle rising from pot -->
        <path d="M708,320 L768,200" stroke="${BROWN}" stroke-width="11" stroke-linecap="round" />
        <path d="M708,320 L768,200" stroke="${INK}" stroke-width="3.2" stroke-linecap="round" fill="none" />
      </g>
      <!-- Bowl of steaming rice right -->
      <g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
        <path d="M880,418 Q888,478 965,478 Q1042,478 1050,418 Z" fill="${SLATE_SOFT}" />
        <ellipse cx="965" cy="418" rx="85" ry="22" fill="${CREAM}" />
        <path d="M906,412 Q965,368 1024,412" fill="${CREAM}" stroke="${INK}" stroke-width="3.5" />
        <path d="M930,398 Q965,380 1002,400" fill="none" stroke="${PAPER_DEEP}" stroke-width="4" />
      </g>
      <!-- Fresh ingredients foreground right & left -->
      ${broccoli(1062, 430, 0.92)}
      ${limeWedge(850, 464, 18, 0.85)}
      ${eggHalf(434, 460, -14, 0.65)}
      <!-- Decorative olive branch / leaf accents -->
      ${herbSprig(145, 310, -25, 1.35)}
      ${herbSprig(1125, 295, 22, 1.25)}
      <!-- Soft arched backdrop halo -->
      <path d="M360,470 A280,260 0 0,1 920,470" fill="none" stroke="${SAGE_SOFT}" stroke-width="2.5" stroke-dasharray="10 10" opacity="0.5" />
      <!-- Golden olive oil bottle -->
      <g transform="translate(866,305)" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round">
        <rect x="-12" y="-58" width="24" height="36" rx="5" fill="${OCHRE_SOFT}" />
        <rect x="-14" y="-68" width="28" height="12" rx="4" fill="${BROWN}" />
        <path d="M-12,-22 C-28,-8 -30,20 -30,72 L-30,110 Q0,118 30,110 L30,72 C30,20 28,-8 12,-22 Z" fill="${OCHRE}" opacity="0.88" />
        <rect x="-22" y="20" width="44" height="46" rx="4" fill="${CREAM}" opacity="0.92" />
      </g>
    `,
  },
  {
    name: 'stage-baby.jpg',
    w: 1152,
    h: 864,
    svg: `
      <!-- Soft sage linen mat -->
      <rect x="170" y="185" width="812" height="515" rx="44" fill="${SAGE_SOFT}" opacity="0.45" stroke="${SAGE}" stroke-width="3" />
      <!-- Top-left ceramic bowl: golden sweet potato oat puree -->
      <g transform="translate(385,355)" stroke="${INK}" stroke-width="4">
        <circle r="128" fill="${CREAM}" />
        <circle r="102" fill="${OCHRE}" />
        <path d="M-54,-22 C-20,-52 38,-48 56,-10 C28,12 -32,16 -54,-22 Z" fill="${OCHRE_SOFT}" stroke="none" opacity="0.7" />
        <path d="M-40,26 Q0,54 44,24" fill="none" stroke="${TERRA}" stroke-width="4" stroke-linecap="round" opacity="0.55" />
      </g>
      <!-- Top-right ceramic bowl: pumpkin avocado mash -->
      <g transform="translate(755,355)" stroke="${INK}" stroke-width="4">
        <circle r="128" fill="${CREAM}" />
        <circle r="102" fill="${SAGE}" />
        <path d="M-50,-28 C-14,-56 44,-44 60,-6 C30,14 -26,18 -50,-28 Z" fill="${SAGE_SOFT}" stroke="none" opacity="0.6" />
        <circle cx="-22" cy="18" r="14" fill="${OCHRE_SOFT}" stroke="none" opacity="0.8" />
        <circle cx="24" cy="28" r="10" fill="${OCHRE_SOFT}" stroke="none" opacity="0.8" />
      </g>
      <!-- Bottom-center larger bowl: chicken carrot porridge -->
      <g transform="translate(565,595)" stroke="${INK}" stroke-width="4">
        <circle r="136" fill="${SLATE_SOFT}" />
        <circle r="110" fill="${CREAM}" />
        <circle cx="-36" cy="-18" r="16" fill="${OCHRE}" stroke-width="2.5" />
        <circle cx="28" cy="-32" r="12" fill="${TERRA_SOFT}" stroke-width="2.5" />
        <circle cx="42" cy="22" r="15" fill="${OCHRE}" stroke-width="2.5" />
        <circle cx="-14" cy="36" r="14" fill="${SAGE_SOFT}" stroke-width="2.5" />
        <circle cx="0" cy="-2" r="9" fill="${SAGE}" stroke="none" />
      </g>
      <!-- Soft steamed broccoli florets -->
      ${broccoli(265, 585, 1.05)}
      ${broccoli(880, 560, 0.92)}
      <!-- Wooden baby spoon -->
      <g transform="translate(860,645) rotate(-32)" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round">
        <rect x="-12" y="-120" width="24" height="175" rx="12" fill="${BROWN_SOFT}" />
        <ellipse cx="0" cy="-145" rx="34" ry="44" fill="${BROWN_SOFT}" />
        <ellipse cx="0" cy="-145" rx="22" ry="30" fill="${OCHRE_SOFT}" stroke="none" opacity="0.55" />
      </g>
      ${herbSprig(575, 210, 88, 0.95)}
    `,
  },
  {
    name: 'stage-toddler.jpg',
    w: 1152,
    h: 864,
    svg: `
      <!-- Divided toddler ceramic plate -->
      <g stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
        <circle cx="535" cy="450" r="275" fill="${CREAM}" />
        <circle cx="535" cy="450" r="250" fill="${PAPER}" stroke="${SLATE_SOFT}" stroke-width="5" />
        <!-- Divider lines -->
        <line x1="290" y1="450" x2="780" y2="450" stroke="${SLATE_SOFT}" stroke-width="8" />
        <line x1="535" y1="205" x2="535" y2="450" stroke="${SLATE_SOFT}" stroke-width="8" />
      </g>
      <!-- Top-left: veggie egg fried rice scoop -->
      <g stroke="${INK}" stroke-width="3.2">
        <circle cx="425" cy="340" r="88" fill="${OCHRE_SOFT}" />
        <circle cx="395" cy="316" r="10" fill="${SAGE}" stroke="none" />
        <circle cx="452" cy="328" r="11" fill="${TERRA_SOFT}" stroke="none" />
        <circle cx="424" cy="368" r="12" fill="${OCHRE}" stroke="none" />
        <circle cx="392" cy="356" r="8" fill="${CREAM}" stroke="none" />
        <circle cx="458" cy="356" r="8" fill="${SAGE_SOFT}" stroke="none" />
      </g>
      <!-- Top-right: soft steamed carrot batons & quartered grapes -->
      <g stroke="${INK}" stroke-width="3" stroke-linejoin="round">
        <rect x="572" y="276" width="96" height="24" rx="10" transform="rotate(-14 620 288)" fill="${OCHRE}" />
        <rect x="580" y="314" width="98" height="24" rx="10" transform="rotate(6 629 326)" fill="${TERRA_SOFT}" />
        <rect x="574" y="352" width="90" height="22" rx="9" transform="rotate(-8 619 363)" fill="${OCHRE}" />
        <!-- Quartered grapes (long thin ovals) -->
        <ellipse cx="645" cy="404" rx="10" ry="20" transform="rotate(28 645 404)" fill="${SAGE_SOFT}" />
        <ellipse cx="688" cy="396" rx="10" ry="20" transform="rotate(-18 688 396)" fill="${SAGE}" />
        <ellipse cx="602" cy="408" rx="9" ry="18" transform="rotate(65 602 408)" fill="${SAGE_SOFT}" />
      </g>
      <!-- Bottom: crispy oat chicken strips -->
      <g stroke="${INK}" stroke-width="3.6" stroke-linejoin="round">
        <rect x="348" y="492" width="175" height="52" rx="22" transform="rotate(-10 435 518)" fill="${OCHRE}" />
        <rect x="445" y="535" width="182" height="54" rx="22" transform="rotate(8 536 562)" fill="${TERRA_SOFT}" />
        <rect x="372" y="582" width="168" height="50" rx="22" transform="rotate(-4 456 607)" fill="${OCHRE}" />
        <!-- Oat crust dots -->
        <circle cx="400" cy="512" r="4" fill="${CREAM}" stroke="none" />
        <circle cx="472" cy="508" r="4" fill="${CREAM}" stroke="none" />
        <circle cx="520" cy="558" r="4.5" fill="${CREAM}" stroke="none" />
        <circle cx="575" cy="566" r="4" fill="${CREAM}" stroke="none" />
        <circle cx="430" cy="605" r="4" fill="${CREAM}" stroke="none" />
      </g>
      <!-- Small open water cup -->
      <g transform="translate(915,310)" stroke="${INK}" stroke-width="4" stroke-linejoin="round">
        <ellipse cx="0" cy="0" rx="68" ry="68" fill="${SLATE}" />
        <circle cx="0" cy="0" r="52" fill="${SLATE_SOFT}" />
        <circle cx="-12" cy="-14" r="14" fill="${CREAM}" stroke="none" opacity="0.55" />
      </g>
      <!-- Kid spoon & fork on left -->
      <g transform="translate(175,445)" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round">
        <rect x="-12" y="-30" width="24" height="190" rx="12" fill="${TERRA_SOFT}" />
        <ellipse cx="0" cy="-64" rx="34" ry="48" fill="${SLATE_SOFT}" />
      </g>
      <g transform="translate(905,545)" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round">
        <rect x="-12" y="-20" width="24" height="150" rx="12" fill="${SAGE_SOFT}" />
        <path d="M-24,-20 L-24,-85 M-8,-20 L-8,-90 M8,-20 L8,-90 M24,-20 L24,-85 M-24,-20 Q0,-8 24,-20" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" />
      </g>
    `,
  },
  {
    name: 'stage-early.jpg',
    w: 1152,
    h: 864,
    svg: `
      <!-- Open bento bekal lunchbox -->
      <g stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
        <rect x="190" y="185" width="772" height="515" rx="44" fill="${SLATE}" />
        <rect x="218" y="213" width="716" height="459" rx="32" fill="${CREAM}" />
        <!-- Compartment dividers -->
        <line x1="590" y1="213" x2="590" y2="672" stroke="${SLATE_SOFT}" stroke-width="10" />
        <line x1="590" y1="452" x2="934" y2="452" stroke="${SLATE_SOFT}" stroke-width="10" />
      </g>
      <!-- Left: Two halved chicken veggie wraps -->
      <g transform="translate(396,355)" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round">
        <rect x="-130" y="-82" width="260" height="122" rx="42" fill="${OCHRE_SOFT}" />
        <ellipse cx="105" cy="-21" rx="32" ry="56" fill="${CREAM}" />
        <circle cx="102" cy="-36" r="16" fill="${SAGE}" stroke="none" />
        <circle cx="108" cy="-4" r="15" fill="${TERRA_SOFT}" stroke="none" />
        <circle cx="96" cy="-16" r="10" fill="${OCHRE}" stroke="none" />
      </g>
      <g transform="translate(396,520)" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round">
        <rect x="-130" y="-62" width="260" height="122" rx="42" fill="${OCHRE_SOFT}" />
        <ellipse cx="105" cy="-1" rx="32" ry="56" fill="${CREAM}" />
        <circle cx="102" cy="-16" r="16" fill="${SAGE}" stroke="none" />
        <circle cx="108" cy="14" r="15" fill="${TERRA_SOFT}" stroke="none" />
        <circle cx="96" cy="2" r="10" fill="${OCHRE}" stroke="none" />
      </g>
      <!-- Top-right: Broccoli cheese egg muffins + egg half -->
      <g stroke="${INK}" stroke-width="3.6">
        <circle cx="695" cy="332" r="64" fill="${OCHRE}" />
        <circle cx="678" cy="316" r="16" fill="${SAGE}" stroke="none" />
        <circle cx="716" cy="346" r="14" fill="${SAGE_SOFT}" stroke="none" />
        <circle cx="712" cy="310" r="10" fill="${TERRA_SOFT}" stroke="none" />
        <circle cx="835" cy="332" r="62" fill="${OCHRE_SOFT}" />
        <circle cx="822" cy="322" r="15" fill="${SAGE}" stroke="none" />
        <circle cx="852" cy="346" r="14" fill="${SAGE_SOFT}" stroke="none" />
      </g>
      <!-- Bottom-right: Orange slices & cucumber ribbons -->
      <g stroke="${INK}" stroke-width="3.5" stroke-linejoin="round">
        <path d="M630,575 A74,74 0 0,0 778,575 Z" fill="${TERRA}" />
        <path d="M642,575 A62,62 0 0,0 766,575 Z" fill="${OCHRE}" />
        <line x1="704" y1="575" x2="704" y2="635" stroke="${CREAM}" stroke-width="3.5" />
        <line x1="704" y1="575" x2="660" y2="618" stroke="${CREAM}" stroke-width="3.5" />
        <line x1="704" y1="575" x2="748" y2="618" stroke="${CREAM}" stroke-width="3.5" />
      </g>
      ${eggHalf(852, 558, 12, 1.3)}
      ${herbSprig(145, 290, -24, 1.15)}
    `,
  },
  {
    name: 'stage-middle.jpg',
    w: 1152,
    h: 864,
    svg: `
      ${steamCurls(470, 260, SLATE)}
      <!-- Main Hainanese chicken rice bowl -->
      <g transform="translate(470,490)" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
        <circle r="196" fill="${CREAM}" />
        <circle r="168" fill="${OCHRE_SOFT}" />
        <!-- Cucumber slices -->
        <circle cx="-112" cy="-58" r="34" fill="${SAGE}" />
        <circle cx="-112" cy="-58" r="24" fill="${SAGE_SOFT}" stroke="none" />
        <circle cx="-122" cy="8" r="34" fill="${SAGE}" />
        <circle cx="-122" cy="8" r="24" fill="${SAGE_SOFT}" stroke="none" />
        <!-- Steamed chicken slices -->
        <rect x="-24" y="-92" width="128" height="36" rx="14" transform="rotate(-10 40 -74)" fill="${CREAM}" />
        <rect x="-12" y="-42" width="134" height="38" rx="14" transform="rotate(-8 55 -23)" fill="${CREAM}" />
        <rect x="-4" y="10" width="126" height="38" rx="14" transform="rotate(-6 59 29)" fill="${CREAM}" />
        <path d="M-20,-74 L98,-82" stroke="${OCHRE}" stroke-width="6" stroke-linecap="round" opacity="0.6" />
        <path d="M-8,-22 L114,-30" stroke="${OCHRE}" stroke-width="6" stroke-linecap="round" opacity="0.6" />
        <circle cx="48" cy="96" r="22" fill="${SAGE}" opacity="0.85" />
      </g>
      <!-- Clear greens soup bowl -->
      <g transform="translate(835,340)" stroke="${INK}" stroke-width="4">
        <circle r="110" fill="${SLATE_SOFT}" />
        <circle r="86" fill="${OCHRE_SOFT}" opacity="0.82" />
        <ellipse cx="-24" cy="-16" rx="26" ry="14" transform="rotate(-24 -24 -16)" fill="${SAGE}" stroke-width="2.6" />
        <ellipse cx="26" cy="20" rx="28" ry="15" transform="rotate(18 26 20)" fill="${SAGE}" stroke-width="2.6" />
        <circle cx="24" cy="-28" r="10" fill="${CREAM}" stroke="none" />
      </g>
      <!-- Date banana oat smoothie glass -->
      <g transform="translate(845,610)" stroke="${INK}" stroke-width="4" stroke-linejoin="round">
        <rect x="-56" y="-82" width="112" height="175" rx="24" fill="${OCHRE}" />
        <ellipse cx="0" cy="-78" rx="56" ry="18" fill="${CREAM}" />
        <line x1="16" y1="-150" x2="2" y2="-65" stroke="${TERRA}" stroke-width="11" stroke-linecap="round" />
        <line x1="16" y1="-150" x2="2" y2="-65" stroke="${INK}" stroke-width="2.8" stroke-linecap="round" />
        <ellipse cx="-22" cy="18" rx="14" ry="38" fill="${CREAM}" stroke="none" opacity="0.35" />
      </g>
      <!-- Small ginger garlic saucer -->
      <g transform="translate(220,300)" stroke="${INK}" stroke-width="3.6">
        <circle r="54" fill="${CREAM}" />
        <circle r="38" fill="${TERRA_SOFT}" />
      </g>
    `,
  },
  {
    name: 'stage-teen.jpg',
    w: 1152,
    h: 864,
    svg: `
      ${steamCurls(540, 215, SLATE)}
      <!-- Cast-iron skillet handle + body -->
      <g stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
        <path d="M770,425 L995,382 Q1028,376 1030,406 Q1032,434 998,442 L772,482 Z" fill="${INK_SOFT}" />
        <circle cx="992" cy="412" r="10" fill="${PAPER}" />
        <circle cx="540" cy="462" r="268" fill="${INK_SOFT}" />
        <circle cx="540" cy="462" r="236" fill="${PAPER_DEEP}" />
      </g>
      <!-- Fluffy steamed rice half -->
      <g stroke="${INK}" stroke-width="3.2">
        <path d="M325,490 A218,218 0 0,0 740,565 L540,462 Z" fill="${CREAM}" />
      </g>
      <!-- Glossy teriyaki chicken pieces -->
      <g stroke="${INK}" stroke-width="3.6" stroke-linejoin="round">
        <rect x="360" y="290" width="150" height="72" rx="26" transform="rotate(-14 435 326)" fill="${TERRA}" />
        <rect x="485" y="268" width="162" height="78" rx="28" transform="rotate(8 566 307)" fill="${BROWN}" />
        <rect x="425" y="362" width="175" height="76" rx="26" transform="rotate(-4 512 400)" fill="${TERRA}" />
        <rect x="556" y="352" width="142" height="68" rx="24" transform="rotate(14 627 386)" fill="${BROWN}" />
        <!-- Toasted sesame seeds -->
        <ellipse cx="425" cy="316" rx="5" ry="3" fill="${CREAM}" stroke="none" />
        <ellipse cx="470" cy="328" rx="5" ry="3" fill="${CREAM}" stroke="none" />
        <ellipse cx="555" cy="304" rx="5" ry="3" fill="${CREAM}" stroke="none" />
        <ellipse cx="510" cy="396" rx="5" ry="3" fill="${CREAM}" stroke="none" />
        <ellipse cx="622" cy="382" rx="5" ry="3" fill="${CREAM}" stroke="none" />
      </g>
      <!-- Crisp long beans & baby spinach -->
      <g stroke="${INK}" stroke-width="3.2" stroke-linecap="round">
        <line x1="340" y1="452" x2="462" y2="548" stroke="${SAGE}" stroke-width="18" />
        <line x1="372" y1="432" x2="496" y2="528" stroke="${SAGE_SOFT}" stroke-width="16" />
        <ellipse cx="385" cy="540" rx="42" ry="26" transform="rotate(-22 385 540)" fill="${SAGE}" />
        <ellipse cx="445" cy="596" rx="38" ry="24" transform="rotate(16 445 596)" fill="${SAGE_SOFT}" />
      </g>
      <!-- Soft-boiled egg halves -->
      ${eggHalf(620, 560, 14, 1.45)}
      ${eggHalf(695, 480, -24, 1.35)}
      <!-- Folded slate napkin -->
      <g transform="translate(880,620) rotate(-10)" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round">
        <rect x="-85" y="-56" width="170" height="112" rx="14" fill="${SLATE_SOFT}" />
        <line x1="-85" y1="0" x2="85" y2="0" stroke="${SLATE}" stroke-width="4" />
      </g>
    `,
  },
  {
    name: 'stage-adult.jpg',
    w: 1152,
    h: 864,
    svg: `
      <!-- Center rice clay bowl -->
      <g transform="translate(576,438)" stroke="${INK}" stroke-width="4.2">
        <circle r="136" fill="${TERRA_SOFT}" />
        <circle r="112" fill="${CREAM}" />
        <path d="M-56,-20 Q0,-64 56,-20" fill="none" stroke="${PAPER_DEEP}" stroke-width="8" stroke-linecap="round" />
      </g>
      <!-- Top-left clay bowl: Ginger scallion chicken -->
      <g transform="translate(320,275)" stroke="${INK}" stroke-width="4">
        <circle r="118" fill="${TERRA}" />
        <circle r="94" fill="${OCHRE_SOFT}" />
        <circle cx="-24" cy="-16" r="24" fill="${BROWN_SOFT}" stroke-width="2.6" />
        <circle cx="28" cy="-10" r="22" fill="${BROWN_SOFT}" stroke-width="2.6" />
        <circle cx="2" cy="28" r="25" fill="${OCHRE}" stroke-width="2.6" />
        <line x1="-38" y1="22" x2="-10" y2="2" stroke="${SAGE}" stroke-width="6" stroke-linecap="round" />
        <line x1="20" y1="12" x2="48" y2="30" stroke="${SAGE}" stroke-width="6" stroke-linecap="round" />
      </g>
      <!-- Top-right clay bowl: Golden lentil dalca -->
      <g transform="translate(835,285)" stroke="${INK}" stroke-width="4">
        <circle r="118" fill="${SLATE}" />
        <circle r="94" fill="${OCHRE}" />
        <circle cx="-28" cy="-16" r="18" fill="${TERRA_SOFT}" stroke-width="2.5" />
        <circle cx="28" cy="18" r="18" fill="${SAGE}" stroke-width="2.5" />
        <circle cx="20" cy="-28" r="14" fill="${CREAM}" stroke-width="2.5" />
        <circle cx="-18" cy="28" r="16" fill="${OCHRE_SOFT}" stroke-width="2.5" />
      </g>
      <!-- Bottom-left oval plate: Grilled mackerel fish + lime + ulam -->
      <g transform="translate(355,610) rotate(-6)" stroke="${INK}" stroke-width="4" stroke-linejoin="round">
        <ellipse rx="164" ry="88" fill="${CREAM}" />
        <path d="M-112,0 C-68,-44 48,-48 92,0 L124,-24 L124,24 L92,0 C48,48 -68,44 -112,0 Z" fill="${SLATE}" />
        <line x1="-68" y1="-16" x2="-60" y2="16" stroke="${CREAM}" stroke-width="3" />
        <line x1="-24" y1="-22" x2="-16" y2="22" stroke="${CREAM}" stroke-width="3" />
        <line x1="20" y1="-20" x2="28" y2="20" stroke="${CREAM}" stroke-width="3" />
      </g>
      ${limeWedge(535, 650, -14, 1.05)}
      <!-- Bottom-right: Fresh ulam plate & soy saucer -->
      <g transform="translate(820,595)" stroke="${INK}" stroke-width="4">
        <circle r="108" fill="${CREAM}" />
        <circle cx="-30" cy="-24" r="32" fill="${SAGE}" />
        <circle cx="-30" cy="-24" r="22" fill="${SAGE_SOFT}" stroke="none" />
        <circle cx="32" cy="-14" r="30" fill="${SAGE}" />
        <circle cx="32" cy="-14" r="20" fill="${SAGE_SOFT}" stroke="none" />
        <ellipse cx="4" cy="36" rx="44" ry="18" fill="${SAGE}" />
      </g>
      <g transform="translate(970,458)" stroke="${INK}" stroke-width="3.6">
        <circle r="46" fill="${CREAM}" />
        <circle r="31" fill="${BROWN}" />
      </g>
      ${herbSprig(575, 195, 90, 1.1)}
    `,
  },
  {
    name: 'guide-flavor.jpg',
    w: 1152,
    h: 864,
    svg: `
      <!-- Stone mortar & pestle -->
      <g transform="translate(520,450)" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
        <!-- Pestle -->
        <path d="M22,-18 L128,-178 Q154,-204 176,-184 Q196,-166 172,-140 L74,10 Z" fill="${SLATE_SOFT}" />
        <!-- Mortar body -->
        <path d="M-168,-58 L168,-58 Q160,118 84,158 L-84,158 Q-160,118 -168,-58 Z" fill="${SLATE}" />
        <rect x="-98" y="154" width="196" height="32" rx="12" fill="${INK_SOFT}" />
        <ellipse cx="0" cy="-58" rx="168" ry="42" fill="${CREAM}" />
        <ellipse cx="0" cy="-56" rx="140" ry="30" fill="${OCHRE_SOFT}" />
      </g>
      <!-- Garlic bulbs -->
      ${garlic(275, 580, 1.65)}
      ${garlic(330, 625, 1.2)}
      <!-- Purple-terracotta shallots -->
      <g transform="translate(230,385)" stroke="${INK}" stroke-width="3.6">
        <ellipse cx="0" cy="0" rx="44" ry="52" fill="${TERRA_SOFT}" />
        <path d="M-12,-48 Q0,-72 12,-48" fill="none" stroke="${TERRA}" stroke-width="4" />
        <ellipse cx="62" cy="40" rx="34" ry="40" fill="${TERRA}" />
      </g>
      <!-- Ginger root & lemongrass stalks -->
      <g stroke="${INK}" stroke-width="3.8" stroke-linecap="round">
        <path d="M770,220 L920,510" stroke="${SAGE_SOFT}" stroke-width="24" />
        <path d="M815,205 L965,495" stroke="${SAGE}" stroke-width="20" />
      </g>
      <!-- Kalamansi limes -->
      ${limeWedge(765, 610, -18, 1.35)}
      ${limeWedge(855, 645, 22, 1.1)}
      <!-- Olive oil bottle -->
      <g transform="translate(930,340)" stroke="${INK}" stroke-width="4" stroke-linejoin="round">
        <rect x="-16" y="-82" width="32" height="52" rx="6" fill="${OCHRE_SOFT}" />
        <rect x="-20" y="-96" width="40" height="16" rx="4" fill="${BROWN}" />
        <path d="M-16,-30 C-42,-8 -48,28 -48,100 L-48,158 Q0,172 48,158 L48,100 C48,28 42,-8 16,-30 Z" fill="${OCHRE}" />
        <rect x="-32" y="34" width="64" height="62" rx="6" fill="${CREAM}" opacity="0.92" />
      </g>
      <!-- Toasted anchovies / ikan bilis bowl -->
      <g transform="translate(275,215)" stroke="${INK}" stroke-width="3.5">
        <circle r="76" fill="${CREAM}" />
        <ellipse cx="-24" cy="-12" rx="22" ry="7" transform="rotate(-18 -24 -12)" fill="${SLATE}" />
        <ellipse cx="18" cy="14" rx="22" ry="7" transform="rotate(24 18 14)" fill="${SLATE_SOFT}" />
        <ellipse cx="-4" cy="24" rx="20" ry="6.5" transform="rotate(-8 -4 24)" fill="${INK_SOFT}" />
      </g>
      ${herbSprig(535, 190, 4, 1.45)}
    `,
  },
  {
    name: 'guide-speed-gear.jpg',
    w: 1152,
    h: 864,
    svg: `
      <!-- Air fryer (left, matte sage) -->
      <g transform="translate(290,465)" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
        <rect x="-112" y="-175" width="224" height="310" rx="54" fill="${SAGE}" />
        <rect x="-92" y="-42" width="184" height="156" rx="28" fill="${SAGE_SOFT}" />
        <rect x="-18" y="-12" width="36" height="96" rx="14" fill="${INK_SOFT}" />
        <circle cx="-38" cy="-108" r="22" fill="${CREAM}" />
        <circle cx="38" cy="-108" r="22" fill="${OCHRE}" />
        <line x1="-112" y1="-48" x2="112" y2="-48" stroke="${INK}" stroke-width="4" />
      </g>
      <!-- Rice cooker (center, warm cream) -->
      ${steamCurls(585, 240, SLATE)}
      <g transform="translate(585,480)" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
        <rect x="-124" y="-84" width="248" height="206" rx="58" fill="${CREAM}" />
        <path d="M-124,-78 C-108,-168 108,-168 124,-78 Z" fill="${OCHRE_SOFT}" />
        <rect x="-42" y="-176" width="84" height="28" rx="12" fill="${BROWN_SOFT}" />
        <circle cx="0" cy="24" r="32" fill="${TERRA_SOFT}" />
        <circle cx="0" cy="24" r="14" fill="${TERRA}" />
      </g>
      <!-- Terracotta one-pot Dutch oven (right) -->
      <g transform="translate(885,505)" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
        <rect x="-132" y="-36" width="32" height="24" rx="10" fill="${TERRA}" />
        <rect x="100" y="-36" width="32" height="24" rx="10" fill="${TERRA}" />
        <path d="M-108,-68 L108,-68 L98,74 Q92,98 62,98 L-62,98 Q-92,98 -98,74 Z" fill="${TERRA}" />
        <path d="M-112,-68 C-92,-124 92,-124 112,-68 Z" fill="${TERRA_SOFT}" />
        <circle cx="0" cy="-124" r="18" fill="${OCHRE}" />
      </g>
      <!-- 3 glass prep sauce jars in foreground -->
      <g transform="translate(415,675)" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round">
        <rect x="-40" y="-66" width="80" height="92" rx="14" fill="${OCHRE}" />
        <rect x="-32" y="-84" width="64" height="20" rx="6" fill="${BROWN}" />
      </g>
      <g transform="translate(576,685)" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round">
        <rect x="-40" y="-66" width="80" height="92" rx="14" fill="${TERRA_SOFT}" />
        <rect x="-32" y="-84" width="64" height="20" rx="6" fill="${BROWN}" />
      </g>
      <g transform="translate(736,675)" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round">
        <rect x="-40" y="-66" width="80" height="92" rx="14" fill="${SAGE_SOFT}" />
        <rect x="-32" y="-84" width="64" height="20" rx="6" fill="${BROWN}" />
      </g>
    `,
  },
  {
    name: 'guide-pantry-prep.jpg',
    w: 1152,
    h: 864,
    svg: `
      <!-- Top row: 3 tall glass pantry jars (oats, orange lentils, brown dates) -->
      <g transform="translate(300,290)" stroke="${INK}" stroke-width="4" stroke-linejoin="round">
        <rect x="-68" y="-110" width="136" height="210" rx="22" fill="${CREAM}" />
        <rect x="-60" y="-10" width="120" height="102" rx="14" fill="${OCHRE_SOFT}" stroke="none" />
        <rect x="-54" y="-134" width="108" height="26" rx="8" fill="${BROWN_SOFT}" />
      </g>
      <g transform="translate(576,290)" stroke="${INK}" stroke-width="4" stroke-linejoin="round">
        <rect x="-68" y="-110" width="136" height="210" rx="22" fill="${CREAM}" />
        <rect x="-60" y="-42" width="120" height="134" rx="14" fill="${TERRA_SOFT}" stroke="none" />
        <rect x="-54" y="-134" width="108" height="26" rx="8" fill="${BROWN_SOFT}" />
      </g>
      <g transform="translate(852,290)" stroke="${INK}" stroke-width="4" stroke-linejoin="round">
        <rect x="-68" y="-110" width="136" height="210" rx="22" fill="${CREAM}" />
        <ellipse cx="-24" cy="36" rx="24" ry="18" fill="${BROWN}" />
        <ellipse cx="22" cy="48" rx="24" ry="18" fill="${BROWN}" />
        <ellipse cx="0" cy="4" rx="24" ry="18" fill="${BROWN_SOFT}" />
        <rect x="-54" y="-134" width="108" height="26" rx="8" fill="${BROWN_SOFT}" />
      </g>
      <!-- Bottom row: Organized glass meal-prep containers -->
      <g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
        <!-- Container 1: greens & broccoli -->
        <rect x="190" y="485" width="236" height="190" rx="26" fill="${SLATE_SOFT}" opacity="0.55" />
        <rect x="206" y="502" width="204" height="156" rx="18" fill="${CREAM}" />
      </g>
      ${broccoli(270, 580, 0.95)}
      ${broccoli(346, 592, 0.85)}
      <g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
        <!-- Container 2: marinated chicken pieces -->
        <rect x="458" y="485" width="236" height="190" rx="26" fill="${SLATE_SOFT}" opacity="0.55" />
        <rect x="474" y="502" width="204" height="156" rx="18" fill="${CREAM}" />
        <rect x="498" y="528" width="84" height="44" rx="18" fill="${TERRA}" />
        <rect x="572" y="568" width="84" height="46" rx="18" fill="${OCHRE}" />
        <rect x="502" y="586" width="82" height="42" rx="18" fill="${TERRA_SOFT}" />
        <!-- Container 3: sliced carrots -->
        <rect x="726" y="485" width="236" height="190" rx="26" fill="${SLATE_SOFT}" opacity="0.55" />
        <rect x="742" y="502" width="204" height="156" rx="18" fill="${CREAM}" />
        <rect x="768" y="528" width="142" height="24" rx="10" fill="${OCHRE}" />
        <rect x="768" y="568" width="150" height="24" rx="10" fill="${TERRA_SOFT}" />
        <rect x="768" y="608" width="132" height="24" rx="10" fill="${OCHRE}" />
      </g>
    `,
  },
  {
    name: 'guide-safety-cuts.jpg',
    w: 1152,
    h: 864,
    svg: `
      <!-- Wooden cutting board -->
      <g stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
        <rect x="130" y="135" width="892" height="600" rx="44" fill="${OCHRE_SOFT}" />
        <rect x="165" y="170" width="822" height="530" rx="28" fill="${PAPER}" />
        <!-- Mid dividing hairline -->
        <line x1="210" y1="435" x2="942" y2="435" stroke="${BROWN_SOFT}" stroke-width="4" stroke-dasharray="12 10" />
      </g>

      <!-- TOP ROW: WHOLE ROUND CHOKING HAZARDS (with clean terracotta X circle cue, zero text!) -->
      <g stroke="${INK}" stroke-width="4">
        <!-- Whole grape -->
        <circle cx="320" cy="300" r="64" fill="${SAGE}" />
        <!-- Whole cherry tomato -->
        <circle cx="576" cy="300" r="66" fill="${TERRA}" />
        <!-- Thick carrot coin -->
        <circle cx="832" cy="300" r="62" fill="${OCHRE}" />
      </g>
      <!-- Subtle caution diagonal slashes -->
      <g stroke="${TERRA}" stroke-width="9" stroke-linecap="round">
        <line x1="248" y1="228" x2="392" y2="372" opacity="0.88" />
        <line x1="504" y1="228" x2="648" y2="372" opacity="0.88" />
        <line x1="760" y1="228" x2="904" y2="372" opacity="0.88" />
      </g>

      <!-- BOTTOM ROW: SAFE CUT SHAPES (lengthwise quarters & soft strips) -->
      <g stroke="${INK}" stroke-width="3.6" stroke-linejoin="round">
        <!-- Quartered grape lengthwise (4 slim arcs) -->
        <path d="M250,565 A24,58 0 0,1 286,565 Z" fill="${SAGE}" transform="rotate(-14 268 565)" />
        <path d="M294,572 A24,58 0 0,1 330,572 Z" fill="${SAGE_SOFT}" transform="rotate(10 312 572)" />
        <path d="M338,566 A24,58 0 0,1 374,566 Z" fill="${SAGE}" transform="rotate(24 356 566)" />

        <!-- Quartered cherry tomato -->
        <path d="M510,582 A56,56 0 0,1 564,522 L564,582 Z" fill="${TERRA}" />
        <path d="M582,582 L582,522 A56,56 0 0,1 638,582 Z" fill="${TERRA_SOFT}" />
        <path d="M524,606 A52,40 0 0,0 622,606 Z" fill="${TERRA}" />

        <!-- Thin soft steamed carrot strips -->
        <rect x="760" y="514" width="144" height="24" rx="11" transform="rotate(-8 832 526)" fill="${OCHRE}" />
        <rect x="766" y="556" width="146" height="24" rx="11" transform="rotate(4 839 568)" fill="${OCHRE}" />
        <rect x="758" y="598" width="138" height="24" rx="11" transform="rotate(-3 827 610)" fill="${OCHRE_SOFT}" />
      </g>

      <!-- Small sage checkmarks in bottom corner of safe row -->
      <g stroke="${SAGE}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <path d="M388,638 L402,652 L428,622" />
        <path d="M642,638 L656,652 L682,622" />
        <path d="M896,638 L910,652 L936,622" />
      </g>
    `,
  },
];

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const candidates = [
    'D:\\AntigravityStorage\\caches\\ms-playwright\\chromium_headless_shell-1255\\chrome-headless-shell-win64\\chrome-headless-shell.exe',
    'D:\\AntigravityStorage\\caches\\ms-playwright\\chromium-1255\\chrome-win64\\chrome.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  ];
  const executablePath = candidates.find((p) => fs.existsSync(p));
  const browser = await chromium.launch({
    headless: true,
    ...(executablePath ? { executablePath } : {}),
  });
  const ctx = await browser.newContext();
  const page = await ctx.newPage();

  for (const plate of PLATES) {
    await page.setViewportSize({ width: plate.w, height: plate.h });
    const html = wrapHtml(plate.w, plate.h, plate.svg);
    await page.setContent(html, { waitUntil: 'load' });
    const outPath = path.join(OUT_DIR, plate.name);
    await page.screenshot({ path: outPath, type: 'jpeg', quality: 90 });
    const kb = (fs.statSync(outPath).size / 1024).toFixed(1);
    console.log(`[OK] ${plate.name} (${plate.w}x${plate.h}, ${kb} KB)`);
  }

  await browser.close();
  console.log(`\nRendered ${PLATES.length} archival editorial culinary plates to ${OUT_DIR}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
