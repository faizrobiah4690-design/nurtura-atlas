import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import {
  renderAdabGeometricSvg,
  renderBookPillarEmblem,
  renderCompassRoseSvg,
  renderPlaybookMotifSvg,
  renderScienceDiagramSvg,
  renderSexEdRingsSvg,
  renderSoundscapeSvg,
  renderVillageMandalaSvg,
} from './lib/editorialPlateSvgs.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const require = createRequire(path.join(ROOT, 'package.json'));
const esbuild = require('esbuild');

const ART_DIR = path.join(ROOT, 'public', 'media', 'topic-posters', 'art');
const ART_EN_DIR = path.join(ART_DIR, 'en');
const SCRATCH_DIR = 'D:\\AntigravityStorage\\scratch\\visual-audit';

const W = 1152;
const H = 864;

const PILLAR_COLORS = {
  science: '#244C60',
  practice: '#8C511F',
  islamic: '#1E5A47',
};

const PILLAR_LABELS = {
  science: { bm: 'SAINS OTAK', en: 'BRAIN SCIENCE' },
  practice: { bm: 'AMALAN KELUARGA', en: 'FAMILY PRACTICE' },
  islamic: { bm: 'HIKMAH TARBIYAH', en: 'ISLAMIC TARBIYAH' },
};

function loadFontDataUri(relPath) {
  const full = path.join(ROOT, 'node_modules', relPath);
  return `data:font/woff2;base64,${fs.readFileSync(full).toString('base64')}`;
}

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function hasArabic(s) {
  return /[\u0600-\u06FF]/.test(String(s ?? ''));
}

function cleanText(raw) {
  return String(raw ?? '')
    .replace(/[\u2013\u2014]/g, ', ')
    .replace(/\.{2,}|\u2026/g, '')
    .replace(/\s+--\s+/g, ', ')
    .replace(/[#!]/g, '')
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function trimWords(raw, maxWords, ensurePeriod = false) {
  const s = cleanText(raw);
  const words = s.split(/\s+/).filter(Boolean);
  let out = words.length > maxWords ? words.slice(0, maxWords).join(' ') : s;
  out = out.replace(/[,;:\s]+$/, '');
  if (ensurePeriod && out && !/[.?]$/.test(out)) out += '.';
  return out;
}

function trimArabicClause(raw, maxWords = 10) {
  const s = String(raw ?? '').replace(/\s+/g, ' ').trim();
  const stopIdx = s.search(/[ۖۗۚۛۙ۔،.؟]/);
  const firstClause = stopIdx > 12 ? s.slice(0, stopIdx).trim() : s;
  const words = firstClause.split(/\s+/).filter(Boolean);
  return words.length > maxWords ? words.slice(0, maxWords).join(' ') : firstClause;
}

function checkGuardrails(id, lang, htmlText) {
  const plain = htmlText.replace(/<[^>]+>/g, ' ');
  const badIndo = /\b(kelekatan|perilaku|memicu|mengelola|kesadaran|berbeda|karena|orang tua|siklus|pemicu|memvalidasi)\b/i;
  const badBrand = /\b(abi|ummi)\b(?!\s+(dawud|hurairah|bakr|talib))/i;
  const issues = [];
  if (badIndo.test(plain)) issues.push(`Indonesianism: ${plain.match(badIndo)[0]}`);
  if (badBrand.test(plain)) issues.push(`Brand leak: ${plain.match(badBrand)[0]}`);
  if (/[\u2013\u2014]/.test(plain)) issues.push('em/en dash');
  if (/\.\.\.|\u2026/.test(plain)) issues.push('ellipsis');
  if (issues.length > 0) {
    throw new Error(`Guardrail failed on ${id} (${lang}): ${issues.join(', ')}`);
  }
}

async function bundleData() {
  fs.mkdirSync(SCRATCH_DIR, { recursive: true });
  const r = (p) => path.join(ROOT, p).replace(/\\/g, '/');
  const entry = `
    export { AGE_STAGES } from '${r('src/data/stages.ts')}';
    export { SCENARIO_DILEMMAS, TARBIYAH_WEDGES, SCRIPT_TRANSLATIONS } from '${r('src/data/interactiveLabs.ts')}';
    export { NEUROBIOLOGY_THINKERS, LOVE_PATHWAYS, SEX_ED_STAGES } from '${r('src/data/neurobiologyLove.ts')}';
    export { CRISIS_PLAYBOOKS } from '${r('src/data/playbooks.ts')}';
    export { INSIGHT_SPARKS } from '${r('src/data/insightSparks.ts')}';
    export { SACRED_WISDOM } from '${r('src/data/sacredWisdom.ts')}';
    export { ALL_BOOKS } from '${r('src/data/books/index.ts')}';
    export { PLAYBOOK_POSTER_META } from '${r('src/data/posterCopy/playbooksPoints.ts')}';
    export { SPARK_POSTER_META, WISDOM_POSTER_META } from '${r('src/data/posterCopy/sparksWisdomPoints.ts')}';
    export { BOOK_POSTER_META } from '${r('src/data/posterCopy/booksPoints.ts')}';
    export { TRANSLATOR_ITEM_META, LOVE_PATHWAY_META, SEX_ED_STAGE_META, THINKER_META } from '${r('src/data/posterCopy/labsMeta.ts')}';
    export { BOOK_POSTER_COPY } from '${r('src/data/posterCopy/books.ts')}';
    export { PLAYBOOK_POSTER_COPY, SPARK_POSTER_COPY, WISDOM_POSTER_COPY } from '${r('src/data/posterCopy/guides.ts')}';
  `;
  const tmpEntry = path.join(SCRATCH_DIR, 'render-plates-entry.ts');
  const tmpBundle = path.join(SCRATCH_DIR, 'render-plates-bundle.mjs');
  fs.writeFileSync(tmpEntry, entry, 'utf8');
  await esbuild.build({
    entryPoints: [tmpEntry],
    bundle: true,
    platform: 'node',
    format: 'esm',
    outfile: tmpBundle,
    logLevel: 'silent',
  });
  return import(`file://${tmpBundle.replace(/\\/g, '/')}`);
}

const PLAYBOOK_ID_TO_SLUG = {
  'pb-explosive-defiant': 'explosive-defiant-behavior',
  'pb-discipline-no-yell': 'discipline-without-yelling',
  'pb-academic-pressure': 'academic-pressure-failure',
  'pb-repair-temper': 'repairing-after-losing-temper',
  'pb-salah-adab': 'salah-quran-adab',
  'pb-muslim-identity': 'muslim-identity-peer-culture',
  'pb-vape-addiction': 'substance-vape-addiction',
  'pb-explicit-media': 'zina-explicit-media-crisis',
  'pb-stealing-return': 'stealing-property-accountability',
  'pb-chronic-lying': 'chronic-lying-deception',
  'pb-bullying-stand': 'bullying-aggressor-and-victim',
};

const SCENARIO_ID_TO_KEY = {
  'scenario-sibling-hitting': 'sibling-hitting',
  'scenario-age8-lying': 'age8-lying',
  'scenario-salah-refusal': 'salah-refusal',
};

const TRANSLATOR_CAT_LABELS = {
  calm: { bm: 'KATEGORI: TENANG', en: 'CATEGORY: CALM', desc: { bm: 'Nada perlahan sebelum arahkan langkah anak', en: 'Lower your pitch before guiding next steps' } },
  emotions: { bm: 'KATEGORI: EMOSI', en: 'CATEGORY: EMOTIONS', desc: { bm: 'Akui perasaan besar tanpa mengugut kasih', en: 'Validate big feelings without threatening love' } },
  siblings: { bm: 'KATEGORI: ADIK-BERADIK', en: 'CATEGORY: SIBLINGS', desc: { bm: 'Bebas peranan hakim, ajar empati & giliran', en: 'Step out of judge role, teach repair & turns' } },
  faith: { bm: 'KATEGORI: IMAN & SOLAT', en: 'CATEGORY: FAITH & SALAH', desc: { bm: 'Ajak dengan kasih sayang, bukan ketakutan', en: 'Invite worship through warmth, never threats' } },
  screens: { bm: 'KATEGORI: SKRIN', en: 'CATEGORY: SCREENS', desc: { bm: 'Sediakan sempadan sistem bersama tanpa syak', en: 'Build shared docking habits without shaming' } },
  teens: { bm: 'KATEGORI: REMAJA', en: 'CATEGORY: TEENS', desc: { bm: 'Dengar dengan maruah agar pintu kekal buka', en: 'Listen with dignity so doors remain open' } },
};

function buildShell(eyebrow, accentColor, innerHtml, footerLeft = 'NURTURA ATLAS', footerRight = 'ARCHIVAL PLATE') {
  return `
    <div class="plate">
      <svg class="grain" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">
        <filter id="rag"><feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
        <rect width="${W}" height="${H}" filter="url(#rag)" opacity="0.048"/>
      </svg>
      <div class="mat-outer">
        <div class="mat-inner">
          <div class="corner tl"></div><div class="corner tr"></div>
          <div class="corner bl"></div><div class="corner br"></div>
          <header class="top-bar">
            <span class="pill" style="color:${accentColor};border-color:${accentColor}44;background:${accentColor}0D">${esc(eyebrow)}</span>
            <span class="rule"></span>
            <span class="meta-dot" style="background:${accentColor}"></span>
          </header>
          <main class="body">${innerHtml}</main>
          <footer class="foot">
            <span>${esc(footerLeft)}</span>
            <span class="foot-mid" style="background:${accentColor}55"></span>
            <span>${esc(footerRight)}</span>
          </footer>
        </div>
      </div>
    </div>
  `;
}

// =========================================================================
// 7 ARCHETYPE BUILDERS
// =========================================================================
function buildPureIllustrationPlaybook(id, lang) {
  if (id === 'pb-explosive-defiant') {
    const caption = lang === 'en'
      ? 'Drop the rope. Let the storm cool before talking.'
      : 'Lepaskan tali perdebatan. Biarkan badai reda dahulu.';
    const svg = `
      <svg viewBox="0 0 920 560" width="920" height="560" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="">
        <!-- Soft organic cream backdrop washes -->
        <ellipse cx="460" cy="300" rx="390" ry="220" fill="#EFE9DC"/>
        <ellipse cx="235" cy="275" rx="145" ry="125" fill="#B83B1D" fill-opacity="0.09"/>
        <ellipse cx="685" cy="275" rx="150" ry="130" fill="#567D6B" fill-opacity="0.11"/>

        <!-- Ground shadow -->
        <ellipse cx="460" cy="456" rx="355" ry="18" fill="#1A211E" fill-opacity="0.06"/>

        <!-- Left: Tension storm cloud / jagged wave fading out -->
        <g transform="translate(150, 128)">
          <path d="M 18 82 C -2 82 -10 56 12 46 C 12 20 46 8 68 24 C 84 4 128 8 134 36 C 160 36 168 68 144 82 Z" fill="#EFE9DC" stroke="#1F2421" stroke-width="3" stroke-linejoin="round"/>
          <path d="M 52 94 L 40 120 L 60 116 L 46 144" fill="none" stroke="#B83B1D" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M 96 96 L 86 118 L 104 114 L 94 138" fill="none" stroke="#5B7F95" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M 156 54 Q 190 42 214 58" fill="none" stroke="#B83B1D" stroke-width="2.2" stroke-dasharray="6 7" stroke-linecap="round"/>
        </g>

        <!-- Dropped, uncoiled tug-of-war rope resting peacefully in the center (refusing the fight) -->
        <path d="M 176 378 C 245 362, 285 432, 360 416 C 425 402, 470 444, 540 418 C 598 396, 650 370, 742 384" fill="none" stroke="#1F2421" stroke-width="14" stroke-linecap="round"/>
        <path d="M 176 378 C 245 362, 285 432, 360 416 C 425 402, 470 444, 540 418 C 598 396, 650 370, 742 384" fill="none" stroke="#D99B48" stroke-width="8.5" stroke-linecap="round"/>
        <path d="M 220 374 L 234 388 M 280 400 L 296 410 M 356 410 L 370 420 M 440 422 L 456 432 M 526 416 L 540 424 M 618 386 L 632 396 M 694 374 L 708 384" stroke="#8C511F" stroke-width="2.2" stroke-linecap="round"/>
        <!-- Unknotted loose rope tassels -->
        <path d="M 172 378 L 146 370 M 172 378 L 144 384 M 172 378 L 152 396" stroke="#8C511F" stroke-width="3" stroke-linecap="round"/>
        <path d="M 744 384 L 772 376 M 744 384 L 774 390 M 744 384 L 764 402" stroke="#8C511F" stroke-width="3" stroke-linecap="round"/>

        <!-- Central glowing terracotta pause button / calm stone -->
        <g transform="translate(460, 268)">
          <circle cx="0" cy="0" r="108" fill="#B83B1D" fill-opacity="0.10"/>
          <circle cx="0" cy="0" r="82" fill="#F7F3EA" stroke="#1F2421" stroke-width="3.5"/>
          <circle cx="0" cy="0" r="68" fill="#B83B1D" fill-opacity="0.12" stroke="#B83B1D" stroke-width="2.5"/>
          <rect x="-24" y="-30" width="16" height="60" rx="6" fill="#B83B1D" stroke="#1F2421" stroke-width="2.5"/>
          <rect x="8" y="-30" width="16" height="60" rx="6" fill="#B83B1D" stroke="#1F2421" stroke-width="2.5"/>
        </g>

        <!-- Two warm stepping-stone arcs bridging left to right -->
        <path d="M 326 270 Q 350 250 366 266" fill="none" stroke="#5B7F95" stroke-width="2.5" stroke-dasharray="5 6" stroke-linecap="round"/>
        <path d="M 554 266 Q 574 250 598 270" fill="none" stroke="#1E5A47" stroke-width="2.5" stroke-dasharray="5 6" stroke-linecap="round"/>

        <!-- Right: Peaceful glowing teacup + blooming olive branch (calm connection after pause) -->
        <g transform="translate(620, 148)">
          <!-- Olive sprig -->
          <path d="M 10 156 C 48 118, 92 84, 142 36" fill="none" stroke="#1F2421" stroke-width="3" stroke-linecap="round"/>
          <ellipse cx="52" cy="96" rx="18" ry="8" transform="rotate(-38 52 96)" fill="#567D6B" stroke="#1F2421" stroke-width="2"/>
          <ellipse cx="88" cy="108" rx="18" ry="8" transform="rotate(14 88 108)" fill="#567D6B" stroke="#1F2421" stroke-width="2"/>
          <ellipse cx="92" cy="58" rx="17" ry="8" transform="rotate(-52 92 58)" fill="#567D6B" stroke="#1F2421" stroke-width="2"/>
          <ellipse cx="128" cy="70" rx="17" ry="7.5" transform="rotate(8 128 70)" fill="#567D6B" stroke="#1F2421" stroke-width="2"/>
          <circle cx="144" cy="34" r="6" fill="#D99B48" stroke="#1F2421" stroke-width="2"/>
          <!-- Warm tea cup -->
          <path d="M 38 158 L 122 158 L 114 202 C 112 210 104 214 96 214 L 64 214 C 56 214 48 210 46 202 Z" fill="#F7F3EA" stroke="#1F2421" stroke-width="3"/>
          <path d="M 120 166 C 142 166 142 194 118 194" fill="none" stroke="#1F2421" stroke-width="3" stroke-linecap="round"/>
          <ellipse cx="80" cy="158" rx="42" ry="7" fill="#D99B48" fill-opacity="0.55" stroke="#1F2421" stroke-width="2.2"/>
          <path d="M 64 140 Q 58 124 68 112 M 86 138 Q 80 120 90 108" fill="none" stroke="#567D6B" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>
        </g>

        <!-- Small calm grounded pebbles -->
        <ellipse cx="268" cy="436" rx="22" ry="10" fill="#5B7F95" stroke="#1F2421" stroke-width="2.2"/>
        <ellipse cx="642" cy="434" rx="26" ry="11" fill="#567D6B" stroke="#1F2421" stroke-width="2.2"/>
        <ellipse cx="678" cy="442" rx="14" ry="7" fill="#D99B48" stroke="#1F2421" stroke-width="2"/>
      </svg>
    `;
    return `
      <div class="pure-art-shell">
        ${svg}
        <p class="pure-art-cap">${esc(caption)}</p>
      </div>
    `;
  }

  // pb-academic-pressure: wooden desk separating exam paper from glowing heart/laurel worth
  const caption = lang === 'en'
    ? 'A test score measures one day, never your child’s whole worth.'
    : 'Markah ujian mengukur satu hari, bukan seluruh nilai anak.';
  const svg = `
    <svg viewBox="0 0 920 560" width="920" height="560" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="">
      <!-- Soft archival backdrop halos -->
      <ellipse cx="460" cy="296" rx="400" ry="225" fill="#EFE9DC"/>
      <ellipse cx="265" cy="260" rx="155" ry="135" fill="#5B7F95" fill-opacity="0.11"/>
      <ellipse cx="645" cy="252" rx="165" ry="145" fill="#D99B48" fill-opacity="0.14"/>

      <!-- Warm desk surface -->
      <rect x="76" y="408" width="768" height="24" rx="10" fill="#D99B48" fill-opacity="0.55" stroke="#1F2421" stroke-width="3"/>
      <rect x="128" y="432" width="26" height="44" rx="4" fill="#8C511F" stroke="#1F2421" stroke-width="2.5"/>
      <rect x="766" y="432" width="26" height="44" rx="4" fill="#8C511F" stroke="#1F2421" stroke-width="2.5"/>

      <!-- Vertical dotted gentle divider separating SCORE from WORTH -->
      <line x1="460" y1="86" x2="460" y2="394" stroke="#1F2421" stroke-width="2.5" stroke-dasharray="8 10" stroke-linecap="round" opacity="0.45"/>

      <!-- LEFT: Exam sheet + neat pencil + eraser (small, calm, non-threatening) -->
      <g transform="translate(152, 134)">
        <!-- Back shadow sheet -->
        <rect x="18" y="16" width="206" height="252" rx="8" fill="#5B7F95" fill-opacity="0.22" stroke="#1F2421" stroke-width="2.5" transform="rotate(-4 120 140)"/>
        <!-- Front exam sheet -->
        <rect x="8" y="8" width="206" height="252" rx="8" fill="#F7F3EA" stroke="#1F2421" stroke-width="3"/>
        <!-- Blank calm lines (no numbers/letters) -->
        <line x1="38" y1="54" x2="178" y2="54" stroke="#5B7F95" stroke-width="4" stroke-linecap="round" opacity="0.55"/>
        <line x1="38" y1="88" x2="152" y2="88" stroke="#1F2421" stroke-width="2.5" stroke-linecap="round" opacity="0.3"/>
        <line x1="38" y1="114" x2="178" y2="114" stroke="#1F2421" stroke-width="2.5" stroke-linecap="round" opacity="0.3"/>
        <line x1="38" y1="140" x2="140" y2="140" stroke="#1F2421" stroke-width="2.5" stroke-linecap="round" opacity="0.3"/>
        <line x1="38" y1="172" x2="176" y2="172" stroke="#1F2421" stroke-width="2.5" stroke-linecap="round" opacity="0.3"/>
        <line x1="38" y1="198" x2="160" y2="198" stroke="#1F2421" stroke-width="2.5" stroke-linecap="round" opacity="0.3"/>
        <!-- Soft circular mark placeholder (blank terracotta ring, no grade!) -->
        <circle cx="158" cy="218" r="24" fill="#B83B1D" fill-opacity="0.12" stroke="#B83B1D" stroke-width="2.8" stroke-dasharray="4 3"/>
        <path d="M 148 219 L 156 227 L 170 210" fill="none" stroke="#B83B1D" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Resting wooden pencil -->
        <g transform="translate(226, 178) rotate(32)">
          <rect x="0" y="0" width="18" height="106" rx="3" fill="#D99B48" stroke="#1F2421" stroke-width="2.5"/>
          <polygon points="0,106 18,106 9,128" fill="#EFE9DC" stroke="#1F2421" stroke-width="2.5" stroke-linejoin="round"/>
          <polygon points="6,120 12,120 9,128" fill="#1F2421"/>
          <rect x="0" y="-12" width="18" height="14" rx="4" fill="#B83B1D" stroke="#1F2421" stroke-width="2.5"/>
        </g>
      </g>

      <!-- RIGHT: Glowing child worth medallion (olive laurel + warm heart + calm study lamp) -->
      <g transform="translate(650, 232)">
        <!-- Radiant soft ochre rings -->
        <circle cx="0" cy="-12" r="126" fill="#D99B48" fill-opacity="0.14"/>
        <circle cx="0" cy="-12" r="96" fill="#F7F3EA" stroke="#1F2421" stroke-width="3"/>
        <circle cx="0" cy="-12" r="82" fill="#567D6B" fill-opacity="0.10" stroke="#1E5A47" stroke-width="2" stroke-dasharray="4 5"/>

        <!-- Botanical olive laurel arcs left & right -->
        <path d="M -56 54 C -96 18, -96 -42, -52 -78" fill="none" stroke="#1E5A47" stroke-width="3" stroke-linecap="round"/>
        <ellipse cx="-82" cy="-2" rx="14" ry="7" transform="rotate(-24 -82 -2)" fill="#567D6B" stroke="#1F2421" stroke-width="1.8"/>
        <ellipse cx="-78" cy="-34" rx="14" ry="6.5" transform="rotate(-50 -78 -34)" fill="#567D6B" stroke="#1F2421" stroke-width="1.8"/>
        <ellipse cx="-70" cy="28" rx="14" ry="6.5" transform="rotate(10 -70 28)" fill="#567D6B" stroke="#1F2421" stroke-width="1.8"/>

        <path d="M 56 54 C 96 18, 96 -42, 52 -78" fill="none" stroke="#1E5A47" stroke-width="3" stroke-linecap="round"/>
        <ellipse cx="82" cy="-2" rx="14" ry="7" transform="rotate(24 82 -2)" fill="#567D6B" stroke="#1F2421" stroke-width="1.8"/>
        <ellipse cx="78" cy="-34" rx="14" ry="6.5" transform="rotate(50 78 -34)" fill="#567D6B" stroke="#1F2421" stroke-width="1.8"/>
        <ellipse cx="70" cy="28" rx="14" ry="6.5" transform="rotate(-10 70 28)" fill="#567D6B" stroke="#1F2421" stroke-width="1.8"/>

        <!-- Warm terracotta heart -->
        <path d="M 0 30 C -44 -2, -58 -36, -34 -56 C -16 -70, -2 -56, 0 -42 C 2 -56, 16 -70, 34 -56 C 58 -36, 44 -2, 0 30 Z" fill="#B83B1D" stroke="#1F2421" stroke-width="3" stroke-linejoin="round"/>
        <!-- Subtle inner highlight -->
        <path d="M -26 -38 C -22 -48, -12 -50, -8 -44" fill="none" stroke="#F7F3EA" stroke-width="3" stroke-linecap="round" opacity="0.65"/>

        <!-- Tiny sprout rising above medallion -->
        <path d="M 0 -108 L 0 -132 M 0 -124 C -14 -138, -24 -128, -12 -118 M 0 -124 C 14 -138, 24 -128, 12 -118" fill="none" stroke="#1E5A47" stroke-width="3" stroke-linecap="round"/>
      </g>

      <!-- Warm comforting tea mug on right edge of desk -->
      <g transform="translate(736, 338)">
        <rect x="0" y="14" width="52" height="56" rx="8" fill="#567D6B" stroke="#1F2421" stroke-width="2.8"/>
        <path d="M 52 24 C 70 24, 70 54, 52 54" fill="none" stroke="#1F2421" stroke-width="2.8"/>
        <path d="M 16 4 Q 12 -10 20 -18 M 34 2 Q 30 -12 38 -20" fill="none" stroke="#D99B48" stroke-width="2.4" stroke-linecap="round"/>
      </g>

      <!-- Small ceramic flower pot on left edge of desk -->
      <g transform="translate(102, 342)">
        <polygon points="4,22 44,22 38,66 10,66" fill="#B83B1D" fill-opacity="0.82" stroke="#1F2421" stroke-width="2.5" stroke-linejoin="round"/>
        <rect x="0" y="14" width="48" height="10" rx="3" fill="#B83B1D" stroke="#1F2421" stroke-width="2.5"/>
        <path d="M 24 14 C 16 -4, 4 -12, 8 -22 C 18 -16, 22 -4, 24 14 Z" fill="#567D6B" stroke="#1F2421" stroke-width="2"/>
        <path d="M 24 14 C 32 -4, 44 -14, 40 -26 C 30 -18, 26 -4, 24 14 Z" fill="#567D6B" stroke="#1F2421" stroke-width="2"/>
      </g>
    </svg>
  `;
  return `
    <div class="pure-art-shell">
      ${svg}
      <p class="pure-art-cap">${esc(caption)}</p>
    </div>
  `;
}

function buildCrisisFlow(id, mod, lang) {
  if (id === 'pb-explosive-defiant' || id === 'pb-academic-pressure') {
    return buildPureIllustrationPlaybook(id, lang);
  }
  const slug = PLAYBOOK_ID_TO_SLUG[id];
  const pb = mod.CRISIS_PLAYBOOKS.find((p) => p.id === slug);
  const meta = mod.PLAYBOOK_POSTER_META[slug];
  const copy = mod.PLAYBOOK_POSTER_COPY[slug];
  const accent = id === 'pb-salah-adab' ? '#1E5A47' : id === 'pb-muslim-identity' ? '#1E5A47' : '#B83B1D';
  const eyebrow = lang === 'en' ? 'CRISIS PLAYBOOK · 3-STEP CALM MAP' : 'PELAN KRISIS · 3 LANGKAH TENANG';
  const stepLabels = lang === 'en' ? ['PAUSE SELF', 'READ NEED', 'GUIDE & REPAIR'] : ['REDAM DIRI', 'BACA KEPERLUAN', 'BIMBING & BAIKI'];
  const pts = meta.points.map((p) => trimWords(p[lang], 16, true));
  const swapSay = meta.scriptSwap ? trimWords(meta.scriptSwap.trySaying[lang], 20, true) : '';
  const swapLabel = lang === 'en' ? 'CALM SCRIPT ANCHOR' : 'SKRIP TENANG';

  const inner = `
    <div class="cf-head">
      <div class="cf-head-text">
        <h1 class="serif-title-md">${esc(cleanText(pb.title[lang]))}</h1>
        <p class="sub-hook" style="color:${accent}">${esc(cleanText(copy.hook[lang]))}</p>
      </div>
      <div class="cf-motif">${renderPlaybookMotifSvg(id)}</div>
    </div>
    <div class="cf-steps">
      ${pts.map((pt, i) => `
        <div class="cf-step" style="border-top-color:${[accent, '#244C60', '#1E5A47'][i]}">
          <div class="cf-step-num" style="color:${[accent, '#244C60', '#1E5A47'][i]}">0${i + 1} · ${stepLabels[i]}</div>
          <p class="cf-step-txt">${esc(pt)}</p>
        </div>
        ${i < 2 ? `<div class="cf-arrow" style="color:${accent}">&#8594;</div>` : ''}
      `).join('')}
    </div>
    ${swapSay ? `<div class="cf-footer-bar">
      <span class="cf-bar-lbl">${swapLabel}</span>
      <span class="cf-bar-txt">&ldquo;${esc(swapSay)}&rdquo;</span>
    </div>` : ''}
  `;
  return buildShell(eyebrow, accent, inner, 'NURTURA ATLAS', lang === 'en' ? 'PLAYBOOK PLATE' : 'PLAT PANDUAN');
}

function buildBookFramework(bookNum, mod, lang) {
  const book = mod.ALL_BOOKS.find((b) => b.number === bookNum);
  const meta = mod.BOOK_POSTER_META[bookNum];
  const color = PILLAR_COLORS[book.pillar] || '#244C60';
  const pLabel = PILLAR_LABELS[book.pillar][lang];
  const eyebrow = `${pLabel} · #${String(book.number).padStart(2, '0')}`;
  const fws = (book.signatureFrameworks || []).slice(0, 3);
  const nodes = fws.length > 0
    ? fws.map((fw, i) => ({
        title: trimWords(fw.name, 7),
        arabic: fw.arabicTerm || '',
        body: trimWords(fw.summary[lang], 15, true),
        num: `0${i + 1}`,
      }))
    : meta.points.slice(0, 3).map((pt, i) => ({
        title: lang === 'en' ? `Core Principle ${i + 1}` : `Prinsip Teras ${i + 1}`,
        arabic: '',
        body: trimWords(pt[lang], 16, true),
        num: `0${i + 1}`,
      }));

  const inner = `
    <div class="bk-top">
      <div class="bk-info">
        <h1 class="serif-title-book">${esc(cleanText(book.title))}</h1>
        <div class="bk-author">${esc((book.authors || []).join(', '))}</div>
        <p class="bk-essence">${esc(trimWords(book.oneLineEssence[lang], 22, true))}</p>
      </div>
      <div class="bk-emblem">${renderBookPillarEmblem(book.pillar, book.number)}</div>
    </div>
    <div class="bk-divider" style="background:${color}30">
      <span style="background:${color};color:#F7F3EA">${lang === 'en' ? 'FRAMEWORK ARCHITECTURE' : 'KERANGKA UTAMA'}</span>
    </div>
    <div class="bk-nodes bk-nodes-${nodes.length}">
      ${nodes.map((n) => `
        <div class="bk-node" style="border-left-color:${color}">
          <div class="bk-node-top">
            <span class="bk-node-num" style="color:${color}">${n.num}</span>
            ${n.arabic ? `<span class="${hasArabic(n.arabic) ? 'ar-term' : 'lat-term'}" ${hasArabic(n.arabic) ? 'dir="rtl"' : ''} style="color:${color}">${esc(cleanText(n.arabic))}</span>` : ''}
          </div>
          <div class="bk-node-title">${esc(cleanText(n.title))}</div>
          <p class="bk-node-body">${esc(n.body)}</p>
        </div>
      `).join('')}
    </div>
  `;
  return buildShell(eyebrow, color, inner, lang === 'en' ? 'NURTURA LIBRARY' : 'PERPUSTAKAAN NURTURA', lang === 'en' ? `BOOKPLATE ${book.number}` : `PLAT BUKU ${book.number}`);
}

function buildMythVsTruth(id, mod, lang) {
  const spark = mod.INSIGHT_SPARKS.find((s) => s.id === id);
  const copy = mod.SPARK_POSTER_COPY[id];
  const eyebrow = lang === 'en' ? `INSIGHT SPARK · ${spark.category.toUpperCase()}` : `PERCIKAN MINDA · ${spark.category.toUpperCase()}`;
  const mythLbl = lang === 'en' ? 'COMMON MYTH' : 'MITOS BIASA';
  const truthLbl = lang === 'en' ? 'CLEAR TRUTH' : 'HAKIKAT SEBENAR';
  const mythTxt = trimWords(cleanText(spark.mythPrompt[lang]).replace(/^(Myth|Mitos)\s*:\s*/i, ''), 20, true);
  const truthTxt = trimWords(spark.truthReveal[lang], 26, true);
  const actionTxt = trimWords(spark.oneSentenceToday[lang], 22, true);

  const inner = `
    <h1 class="serif-title-spark">${esc(cleanText(copy.hook[lang]))}</h1>
    <div class="mt-grid">
      <div class="mt-card mt-myth">
        <div class="mt-badge mt-badge-myth">
          <svg width="16" height="16" viewBox="0 0 16 16"><path d="M4 4l8 8M12 4l-8 8" stroke="#B83B1D" stroke-width="2.2" stroke-linecap="round"/></svg>
          <span>${mythLbl}</span>
        </div>
        <p class="mt-text mt-text-myth">${esc(mythTxt)}</p>
      </div>
      <div class="mt-shift">
        <svg viewBox="0 0 64 64" width="54" height="54">
          <defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#B83B1D"/><stop offset="100%" stop-color="#1E5A47"/></linearGradient></defs>
          <path d="M 10 32 Q 32 10, 50 32" fill="none" stroke="url(#sg)" stroke-width="3.5" stroke-linecap="round"/>
          <polygon points="56,34 44,24 46,38" fill="#1E5A47"/>
        </svg>
      </div>
      <div class="mt-card mt-truth">
        <div class="mt-badge mt-badge-truth">
          <svg width="16" height="16" viewBox="0 0 16 16"><path d="M3 8.5l3.2 3.2L13 4.8" fill="none" stroke="#1E5A47" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <span>${truthLbl}</span>
        </div>
        <p class="mt-text mt-text-truth">${esc(truthTxt)}</p>
      </div>
    </div>
    <div class="mt-action">
      <span class="mt-action-lbl">${lang === 'en' ? 'TODAY' : 'HARI INI'}</span>
      <span class="mt-action-txt">${esc(actionTxt)}</span>
    </div>
  `;
  return buildShell(eyebrow, '#B83B1D', inner, 'NURTURA ATLAS', lang === 'en' ? 'MINDSET SHIFT' : 'ANJAKAN MINDA');
}

const WISDOM_ID_MAP = {
  'wisdom-quran-31-13-19': 'quran-31-13-19',
  'wisdom-quran-17-23-24': 'quran-17-23-24',
  'wisdom-quran-14-40-41': 'quran-14-40-41',
  'wisdom-quran-3-159': 'quran-3-159',
  'wisdom-quran-46-15': 'quran-46-15',
  'wisdom-quran-19-13-14': 'quran-19-13-14',
  'wisdom-dua-protection': 'dua-protection-bukhari-3371',
  'wisdom-prophetic-mercy': 'prophetic-mercy-bukhari-5997',
  'wisdom-quran-30-21': 'quran-30-21',
  'wisdom-quran-24-58': 'quran-24-58',
  'wisdom-quran-39-53': 'quran-39-53-mercy-taubah',
};

function buildAdabGeometricPlate(id, mod, lang) {
  let eyebrow, title, arabic, body, subRef, accent;
  if (id.startsWith('tarbiyah-')) {
    const key = id.replace('tarbiyah-', '');
    const w = mod.TARBIYAH_WEDGES.find((x) => x.id === key);
    eyebrow = lang === 'en' ? '7 PILLARS OF TARBIYAH' : '7 TERAS TARBIYAH';
    title = cleanText(w.name[lang]);
    arabic = w.arabicTerm;
    body = trimWords(w.essence[lang], 24, true);
    subRef = trimWords(w.propheticAnchor[lang], 18, true);
    accent = '#1E5A47';
  } else {
    const key = WISDOM_ID_MAP[id];
    const w = mod.SACRED_WISDOM.find((x) => x.id === key);
    const meta = mod.WISDOM_POSTER_META[key];
    eyebrow = w.category === 'quran' ? (lang === 'en' ? 'QURANIC WISDOM' : 'HIKMAH AL-QURAN') : (lang === 'en' ? 'PROPHETIC WISDOM' : 'HIKMAH NABAWI');
    title = cleanText(w.title[lang]);
    arabic = w.arabic.trim();
    const arWords = arabic.split(/\s+/).filter(Boolean).length;
    const arSizeStyle = arWords > 22 ? 'font-size:21px;line-height:1.75;' : arWords > 14 ? 'font-size:25px;line-height:1.75;' : 'font-size:32px;line-height:1.7;';
    body = meta?.points?.[0]?.[lang] ? trimWords(meta.points[0][lang], 20, true) : trimWords(w.universalReflection[lang], 20, true);
    subRef = cleanText(w.sourceRef[lang]);
    accent = w.category === 'quran' ? '#1E5A47' : '#8C511F';
    const inner = `
      <div class="adab-grid">
        <div class="adab-art">${renderAdabGeometricSvg(id)}</div>
        <div class="adab-copy">
          <div class="adab-ar" dir="rtl" style="color:${accent};${arSizeStyle}">${esc(arabic)}</div>
          <div class="adab-rule" style="background:${accent}44"></div>
          <h1 class="serif-title-adab">${esc(title)}</h1>
          <p class="adab-body">${esc(body)}</p>
          <div class="adab-ref">${esc(subRef)}</div>
        </div>
      </div>
    `;
    return buildShell(eyebrow, accent, inner, 'NURTURA ATLAS', lang === 'en' ? 'ARCHIVAL ILLUMINATION' : 'ILUMINASI ARKIB');
  }

  const inner = `
    <div class="adab-grid">
      <div class="adab-art">${renderAdabGeometricSvg(id)}</div>
      <div class="adab-copy">
        <div class="adab-ar" dir="rtl" style="color:${accent}">${esc(arabic)}</div>
        <div class="adab-rule" style="background:${accent}44"></div>
        <h1 class="serif-title-adab">${esc(title)}</h1>
        <p class="adab-body">${esc(body)}</p>
        <div class="adab-ref">${esc(subRef)}</div>
      </div>
    </div>
  `;
  return buildShell(eyebrow, accent, inner, 'NURTURA ATLAS', lang === 'en' ? 'ARCHIVAL ILLUMINATION' : 'ILUMINASI ARCHIVAL');
}

function buildScienceDiagram(id, mod, lang) {
  let eyebrow, title, subtitle, points, accent = '#244C60';
  if (id.startsWith('thinker-')) {
    const slug = id.replace('thinker-', '');
    const t = mod.NEUROBIOLOGY_THINKERS.find((x) => x.id === slug);
    const meta = mod.THINKER_META[slug];
    eyebrow = `${lang === 'en' ? 'NEUROBIOLOGY MODEL' : 'MODEL NEUROBIOLOGI'} · ${cleanText(t.name).toUpperCase()}`;
    title = meta?.hook?.[lang] ? cleanText(meta.hook[lang]) : cleanText(t.field[lang]);
    subtitle = trimWords(t.landmarkWork, 12);
    points = (meta?.points || []).slice(0, 2).map((p) => trimWords(p[lang], 15, true));
  } else if (id.startsWith('love-')) {
    const slug = id.replace('love-', '');
    const l = mod.LOVE_PATHWAYS.find((x) => x.id === slug);
    const meta = mod.LOVE_PATHWAY_META[slug];
    accent = slug === 'unregulated-infatuation' ? '#B83B1D' : '#1E5A47';
    eyebrow = lang === 'en' ? 'NEUROBIOLOGY OF LOVE' : 'NEUROBIOLOGI KASIH';
    title = cleanText(l.title[lang]);
    subtitle = trimWords(l.subtitle[lang], 16);
    points = (meta?.points || []).slice(0, 2).map((p) => trimWords(p[lang], 15, true));
  } else if (id === 'neuro-conflict') {
    eyebrow = lang === 'en' ? 'CONFLICT REGULATION LAB' : 'MAKMAL KAWALAN KONFLIK';
    title = lang === 'en' ? 'Pause the Alarm Before Solving' : 'Redakan Penggera Sebelum Berbincang';
    subtitle = lang === 'en' ? 'Ten quiet minutes restore empathy and listening' : 'Sepuluh minit jeda memulihkan empati dan pendengaran';
    points = lang === 'en'
      ? ['Raised tone locks both nervous systems into defense.', 'Soft voice and steady breath open thinking pathways.']
      : ['Nada tinggi mengunci kedua-dua sistem saraf untuk bertahan.', 'Suara lembut dan nafas tenang membuka semula akal berfikir.'];
  } else {
    eyebrow = lang === 'en' ? 'INTERDISCIPLINARY MAP' : 'PETA PERINTIS SAINS';
    title = lang === 'en' ? 'Ten Lenses on the Developing Mind' : 'Sepuluh Lensa Memahami Minda Manusia';
    subtitle = lang === 'en' ? 'Affective science, stress biology, attachment, and digital wellbeing' : 'Sains emosi, biologi stres, kasih sayang, dan kesejahteraan digital';
    points = lang === 'en'
      ? ['Emotion shapes memory, judgment, and moral restraint.', 'Digital habits reshape developing dopamine circuits daily.']
      : ['Emosi membentuk ingatan, pertimbangan, dan kawalan diri.', 'Tabiat digital mencorak semula litar dopamin anak setiap hari.'];
  }

  const inner = `
    <div class="sci-head">
      <h1 class="serif-title-sci">${esc(title)}</h1>
      <div class="sci-sub">${esc(subtitle)}</div>
    </div>
    <div class="sci-chart">${renderScienceDiagramSvg(id, lang)}</div>
    <div class="sci-points">
      ${points.map((pt, i) => `
        <div class="sci-pt" style="border-left-color:${accent}">
          <span class="sci-pt-num" style="color:${accent}">0${i + 1}</span>
          <span>${esc(pt)}</span>
        </div>
      `).join('')}
    </div>
  `;
  return buildShell(eyebrow, accent, inner, 'NURTURA ATLAS', lang === 'en' ? 'SCIENCE DIAGRAM' : 'RAJAH SAINS');
}

function buildScriptShift(id, mod, lang) {
  let eyebrow, title, reactive, effect, calm, accent = '#5B7F95';
  if (id.startsWith('translator-st-')) {
    const stId = id.replace('translator-', '');
    const st = mod.SCRIPT_TRANSLATIONS.find((x) => x.id === stId);
    const meta = mod.TRANSLATOR_ITEM_META[stId];
    eyebrow = `${lang === 'en' ? 'SCRIPT TRANSLATOR' : 'PENTERJEMAH SKRIP'} · ${cleanText(st.ageLabel[lang]).toUpperCase()}`;
    title = cleanText(meta.hook[lang]);
    reactive = trimWords(st.reactivePhrase[lang].replace(/^"|"$/g, ''), 14, true);
    effect = trimWords(st.whatChildHears[lang], 16, true);
    calm = trimWords(st.calmScript[lang].replace(/^"|"$/g, ''), 22, true);
    accent = st.category === 'faith' ? '#1E5A47' : st.category === 'screens' ? '#244C60' : '#B83B1D';
  } else if (id.startsWith('translator-cat-')) {
    const cat = id.replace('translator-cat-', '');
    const info = TRANSLATOR_CAT_LABELS[cat];
    const sample = mod.SCRIPT_TRANSLATIONS.find((x) => x.category === cat) || mod.SCRIPT_TRANSLATIONS[0];
    eyebrow = info[lang];
    title = info.desc[lang];
    reactive = trimWords(sample.reactivePhrase[lang].replace(/^"|"$/g, ''), 14, true);
    effect = trimWords(sample.whatChildHears[lang], 16, true);
    calm = trimWords(sample.calmScript[lang].replace(/^"|"$/g, ''), 22, true);
    accent = cat === 'faith' ? '#1E5A47' : '#244C60';
  } else {
    const sKey = SCENARIO_ID_TO_KEY[id];
    const sc = mod.SCENARIO_DILEMMAS.find((x) => x.id === sKey);
    const bestChoice = sc.choices.find((c) => c.tone === 'safety') || sc.choices[sc.choices.length - 1];
    const harshChoice = sc.choices.find((c) => c.tone === 'threat') || sc.choices[0];
    eyebrow = `${lang === 'en' ? 'SCENARIO BRIDGE' : 'SIMULASI SITUASI'} · ${cleanText(sc.stageLabel[lang]).toUpperCase()}`;
    title = cleanText(sc.title[lang]);
    reactive = trimWords(harshChoice.parentLine[lang].replace(/^"|"$/g, ''), 16, true);
    effect = trimWords(harshChoice.childInternalReaction[lang], 18, true);
    calm = trimWords(bestChoice.parentLine[lang].replace(/^"|"$/g, ''), 20, true);
    accent = '#8C511F';
  }

  const inner = `
    <h1 class="serif-title-shift">${esc(title)}</h1>
    <div class="ss-flow">
      <div class="ss-box ss-reactive">
        <div class="ss-lbl" style="color:#B83B1D">${lang === 'en' ? 'REACTIVE HABIT' : 'AYAT REAKTIF'}</div>
        <p class="ss-txt">&ldquo;${esc(reactive)}&rdquo;</p>
      </div>
      <div class="ss-conn">&#8595;</div>
      <div class="ss-box ss-impact">
        <div class="ss-lbl" style="color:#244C60">${lang === 'en' ? 'WHAT YOUR CHILD HEARS' : 'KESAN PADA HATI ANAK'}</div>
        <p class="ss-txt">${esc(effect)}</p>
      </div>
      <div class="ss-conn" style="color:#1E5A47">&#8595;</div>
      <div class="ss-box ss-calm">
        <div class="ss-lbl" style="color:#1E5A47">${lang === 'en' ? 'CALM REFRAME' : 'AYAT TENANG'}</div>
        <p class="ss-txt ss-txt-calm">&ldquo;${esc(calm)}&rdquo;</p>
      </div>
    </div>
  `;
  return buildShell(eyebrow, accent, inner, 'NURTURA ATLAS', lang === 'en' ? 'DIALOGUE SHIFT' : 'ANJAKAN DIALOG');
}

function buildStageDignity(id, mod, lang) {
  if (id === 'reset-soundscape') {
    return `<div class="plate-full">${renderSoundscapeSvg()}</div>`;
  }
  if (id === 'compass-overview') {
    const labels = mod.AGE_STAGES.map((s) => ({
      age: cleanText(s.ageRange[lang] || s.id).replace(/Years|Tahun/gi, '').trim().slice(0, 8),
      word: cleanText(s.coreNeed?.[lang] || s.title[lang]).split(/\s+/)[0].toUpperCase(),
    }));
    const inner = `
      <div class="sd-grid">
        <div class="sd-visual">${renderCompassRoseSvg(labels)}</div>
        <div class="sd-copy">
          <h1 class="serif-title-adab">${lang === 'en' ? 'The Six-Stage Age Compass' : 'Kompas Enam Fasa Usia'}</h1>
          <p class="adab-body">${lang === 'en'
            ? 'Match expectations, boundaries, and daily talks to your child real brain readiness from newborn safety to young adult friendship.'
            : 'Selaraskan jangkaan, sempadan, dan dialog harian mengikut kematangan sebenar otak anak dari bayi hingga dewasa muda.'}</p>
          <div class="sd-list">
            ${mod.AGE_STAGES.map((s, i) => `<div class="sd-row"><span>0${i + 1}</span> ${esc(trimWords(s.title[lang], 6))}</div>`).join('')}
          </div>
        </div>
      </div>
    `;
    return buildShell(lang === 'en' ? 'DEVELOPMENTAL COMPASS' : 'KOMPAS PERKEMBANGAN', '#8C511F', inner, 'NURTURA ATLAS', lang === 'en' ? 'AGE ROADMAP' : 'PETA USIA');
  }
  if (id === 'single-parent-solo-village') {
    const ringLabels = lang === 'en'
      ? ['FAMILY', 'MENTORS', 'SCHOOL', 'COMMUNITY']
      : ['KELUARGA', 'MENTOR', 'SEKOLAH', 'KOMUNITI'];
    const inner = `
      <div class="sd-grid">
        <div class="sd-visual">${renderVillageMandalaSvg(ringLabels, lang === 'en' ? 'HOME CORE' : 'TERAS RUMAH')}</div>
        <div class="sd-copy">
          <h1 class="serif-title-adab">${lang === 'en' ? 'Steady Solo Home, Trusted Village' : 'Rumah Tunggal Teguh, Sokongan Amanah'}</h1>
          <p class="adab-body">${lang === 'en'
            ? 'A single parent stays whole by keeping calm predictable rhythm at home while weaving trusted grandparents, mentors, teachers, and neighbors around growing youth.'
            : 'Ibu bapa tunggal kekal utuh dengan ritma rumah yang tenang sambil merangkul datuk nenek, mentor, guru, dan jiran amanah di sekeliling anak.'}</p>
          <div class="sd-chip-row">
            <span>${lang === 'en' ? 'CALM RHYTHM' : 'RITMA TENANG'}</span>
            <span>${lang === 'en' ? 'CLEAR LIMITS' : 'BATAS JELAS'}</span>
            <span>${lang === 'en' ? 'TRUSTED ALLIES' : 'SAHABAT AMANAH'}</span>
          </div>
        </div>
      </div>
    `;
    return buildShell(lang === 'en' ? 'SOLO PARENT SUPPORT' : 'SOKONGAN IBU BAPA TUNGGAL', '#1E5A47', inner, 'NURTURA ATLAS', lang === 'en' ? 'VILLAGE MAP' : 'PETA SOKONGAN');
  }
  // SexEd / Haya stages
  const slug = id.replace('sexed-', '');
  const idx = mod.SEX_ED_STAGES.findIndex((s) => s.id === slug);
  const st = mod.SEX_ED_STAGES[idx];
  const meta = mod.SEX_ED_STAGE_META[slug];
  const inner = `
    <div class="sd-grid">
      <div class="sd-visual">${renderSexEdRingsSvg(idx)}</div>
      <div class="sd-copy">
        <div class="sd-age-badge">${esc(cleanText(st.ageRange[lang]))}</div>
        <h1 class="serif-title-adab">${esc(cleanText(st.title[lang]))}</h1>
        <p class="adab-body">${esc(trimWords(st.coreTheme[lang], 22, true))}</p>
        <div class="sd-list">
          ${(meta?.points || []).slice(0, 3).map((p, i) => `<div class="sd-row"><span>0${i + 1}</span> ${esc(trimWords(p[lang], 12, true))}</div>`).join('')}
        </div>
      </div>
    </div>
  `;
  return buildShell(lang === 'en' ? 'DIGNITY & PRIVACY ROADMAP' : 'PELAN MARUAH & HAYA', '#1E5A47', inner, 'NURTURA ATLAS', lang === 'en' ? `STAGE ${idx + 1}/6` : `FASA ${idx + 1}/6`);
}

function buildPlateList(mod) {
  const list = [];
  // 1. 11 Crisis Playbooks
  for (const id of Object.keys(PLAYBOOK_ID_TO_SLUG)) {
    list.push({ id, archetype: 'crisis_flow', bilingual: true, render: (lang) => buildCrisisFlow(id, mod, lang) });
  }
  // 2. 50 Books
  for (let n = 1; n <= 50; n += 1) {
    const id = `book-${String(n).padStart(2, '0')}`;
    list.push({ id, archetype: 'book_framework', bilingual: true, render: (lang) => buildBookFramework(n, mod, lang) });
  }
  // 3. 24 Sparks
  for (const sp of mod.INSIGHT_SPARKS) {
    list.push({ id: sp.id, archetype: 'myth_vs_truth', bilingual: true, render: (lang) => buildMythVsTruth(sp.id, mod, lang) });
  }
  // 4. 15 Adab-safe geometric plates (11 wisdom + 4 tarbiyah)
  const adabIds = [
    ...Object.keys(WISDOM_ID_MAP),
    'tarbiyah-jasmani', 'tarbiyah-aqli', 'tarbiyah-ijtimai', 'tarbiyah-haya',
  ];
  for (const id of adabIds) {
    list.push({ id, archetype: 'adab_geometric_plate', bilingual: true, render: (lang) => buildAdabGeometricPlate(id, mod, lang) });
  }
  // 5. 14 Science diagrams
  const sciIds = [
    ...mod.NEUROBIOLOGY_THINKERS.map((t) => `thinker-${t.id}`),
    'love-unregulated-infatuation', 'love-covenant-first-love',
    'neuro-conflict', 'neuro-pioneers',
  ];
  for (const id of sciIds) {
    list.push({ id, archetype: 'science_diagram', bilingual: true, render: (lang) => buildScienceDiagram(id, mod, lang) });
  }
  // 6. 21 Script shift diagrams
  const shiftIds = [
    ...Object.keys(TRANSLATOR_CAT_LABELS).map((c) => `translator-cat-${c}`),
    ...mod.SCRIPT_TRANSLATIONS.map((s) => `translator-${s.id}`),
    ...Object.keys(SCENARIO_ID_TO_KEY),
  ];
  for (const id of shiftIds) {
    list.push({ id, archetype: 'script_shift_diagram', bilingual: true, render: (lang) => buildScriptShift(id, mod, lang) });
  }
  // 7. 9 Stage / Dignity / Compass / Village / Soundscape
  const stageIds = [
    ...mod.SEX_ED_STAGES.map((s) => `sexed-${s.id}`),
    'compass-overview',
    'single-parent-solo-village',
    'reset-soundscape',
  ];
  for (const id of stageIds) {
    list.push({
      id,
      archetype: 'stage_dignity_plate',
      bilingual: id !== 'reset-soundscape',
      render: (lang) => buildStageDignity(id, mod, lang),
    });
  }
  return list;
}

function buildHtmlDoc(bodyContent, css) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${bodyContent}</body></html>`;
}

function buildCss() {
  const newsreader = loadFontDataUri('@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2');
  const newsreaderIt = loadFontDataUri('@fontsource-variable/newsreader/files/newsreader-latin-wght-italic.woff2');
  const jakarta = loadFontDataUri('@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2');
  const amiri = loadFontDataUri('@fontsource/amiri/files/amiri-arabic-400-normal.woff2');
  const amiriBold = loadFontDataUri('@fontsource/amiri/files/amiri-arabic-700-normal.woff2');

  return `
    @font-face { font-family:'Newsreader'; src:url('${newsreader}') format('woff2'); font-weight:200 800; font-style:normal; font-display:block; }
    @font-face { font-family:'Newsreader'; src:url('${newsreaderIt}') format('woff2'); font-weight:200 800; font-style:italic; font-display:block; }
    @font-face { font-family:'Plus Jakarta Sans'; src:url('${jakarta}') format('woff2'); font-weight:200 800; font-style:normal; font-display:block; }
    @font-face { font-family:'Amiri'; src:url('${amiri}') format('woff2'); font-weight:400; font-style:normal; font-display:block; }
    @font-face { font-family:'Amiri'; src:url('${amiriBold}') format('woff2'); font-weight:700; font-style:normal; font-display:block; }

    * { box-sizing:border-box; margin:0; padding:0; }
    html, body { width:${W}px; height:${H}px; overflow:hidden; background:#F7F3EA; color:#1A211E; font-family:'Plus Jakarta Sans', sans-serif; -webkit-font-smoothing:antialiased; }
    .plate-full { width:${W}px; height:${H}px; overflow:hidden; }
    .plate { position:relative; width:${W}px; height:${H}px; background:#F7F3EA; overflow:hidden; }
    .grain { position:absolute; inset:0; pointer-events:none; z-index:2; }
    .mat-outer { position:relative; z-index:3; width:100%; height:100%; padding:30px; }
    .mat-inner { position:relative; width:100%; height:100%; border:1.25px solid rgba(26,33,30,0.16); outline:1px solid rgba(26,33,30,0.07); outline-offset:6px; padding:34px 48px 28px; display:flex; flex-direction:column; justify-content:space-between; overflow:hidden; }
    .corner { position:absolute; width:9px; height:9px; border:1px solid rgba(26,33,30,0.28); transform:rotate(45deg); background:#F7F3EA; }
    .tl { top:-5px; left:-5px; } .tr { top:-5px; right:-5px; } .bl { bottom:-5px; left:-5px; } .br { bottom:-5px; right:-5px; }

    .top-bar { display:flex; align-items:center; gap:14px; flex:0 0 auto; }
    .pill { font-size:12px; font-weight:700; letter-spacing:1.6px; padding:6px 14px; border-radius:999px; border:1px solid; white-space:nowrap; }
    .rule { flex:1; height:1px; background:rgba(26,33,30,0.14); }
    .meta-dot { width:8px; height:8px; border-radius:999px; }

    .body { flex:1 1 auto; display:flex; flex-direction:column; justify-content:center; padding:18px 0; overflow:hidden; min-height:0; }

    .foot { flex:0 0 auto; display:flex; align-items:center; gap:16px; padding-top:14px; border-top:1px solid rgba(26,33,30,0.12); font-size:11px; font-weight:700; letter-spacing:2.2px; color:#5A635E; }
    .foot-mid { flex:1; height:1px; opacity:0.35; }

    .serif-title-md { font-family:'Newsreader', serif; font-size:44px; font-weight:600; line-height:1.12; letter-spacing:-0.6px; color:#1A211E; }
    .serif-title-book { font-family:'Newsreader', serif; font-size:42px; font-weight:600; line-height:1.12; letter-spacing:-0.6px; color:#1A211E; }
    .serif-title-spark { font-family:'Newsreader', serif; font-size:46px; font-weight:600; line-height:1.12; letter-spacing:-0.6px; text-align:center; margin-bottom:26px; }
    .serif-title-adab { font-family:'Newsreader', serif; font-size:38px; font-weight:600; line-height:1.16; letter-spacing:-0.4px; color:#1A211E; }
    .serif-title-sci { font-family:'Newsreader', serif; font-size:36px; font-weight:600; line-height:1.14; letter-spacing:-0.4px; color:#1A211E; text-align:center; }
    .serif-title-shift { font-family:'Newsreader', serif; font-size:38px; font-weight:600; line-height:1.16; letter-spacing:-0.4px; color:#1A211E; text-align:center; margin-bottom:24px; }

    /* Crisis Flow */
    .cf-head { display:flex; align-items:center; justify-content:space-between; gap:28px; margin-bottom:34px; }
    .cf-head-text { flex:1; }
    .sub-hook { font-family:'Newsreader', serif; font-style:italic; font-size:23px; margin-top:12px; line-height:1.35; }
    .cf-motif { flex:0 0 auto; }
    .cf-steps { display:flex; align-items:stretch; gap:14px; margin-bottom:30px; }
    .cf-step { flex:1; background:#EFE9DC; border-top:4px solid; border-radius:10px; padding:22px 20px; display:flex; flex-direction:column; gap:12px; }
    .cf-step-num { font-size:11.5px; font-weight:800; letter-spacing:1.3px; }
    .cf-step-txt { font-size:17.5px; line-height:1.48; color:#1A211E; font-weight:500; }
    .cf-arrow { display:flex; align-items:center; font-size:28px; font-weight:300; opacity:0.65; }
    .cf-footer-bar { background:#1E5A470E; border:1px solid #1E5A4733; border-radius:10px; padding:16px 24px; display:flex; align-items:center; gap:18px; }
    .cf-bar-lbl { font-size:10.5px; font-weight:800; letter-spacing:1.5px; color:#1E5A47; white-space:nowrap; }
    .cf-bar-txt { font-family:'Newsreader', serif; font-style:italic; font-size:20px; color:#1A211E; line-height:1.35; }

    /* Book Framework */
    .bk-top { display:flex; align-items:center; justify-content:space-between; gap:26px; margin-bottom:26px; }
    .bk-info { flex:1; }
    .bk-author { font-size:15px; font-weight:600; color:#5A635E; margin-top:10px; letter-spacing:0.3px; }
    .bk-essence { font-family:'Newsreader', serif; font-style:italic; font-size:21px; line-height:1.38; color:#2C3430; margin-top:14px; }
    .bk-emblem { flex:0 0 auto; }
    .bk-divider { height:1px; width:100%; position:relative; margin:16px 0 28px; display:flex; align-items:center; justify-content:center; }
    .bk-divider span { font-size:10.5px; font-weight:800; letter-spacing:1.8px; padding:5px 16px; border-radius:999px; }
    .bk-nodes { display:grid; gap:18px; }
    .bk-nodes-3 { grid-template-columns:repeat(3, 1fr); }
    .bk-nodes-2 { grid-template-columns:repeat(2, 1fr); }
    .bk-nodes-1 { grid-template-columns:1fr; }
    .bk-node { background:#EFE9DC; border-left:4px solid; border-radius:8px; padding:18px 20px; display:flex; flex-direction:column; gap:8px; }
    .bk-node-top { display:flex; justify-content:space-between; align-items:baseline; gap:10px; }
    .bk-node-num { font-size:12px; font-weight:800; letter-spacing:1px; }
    .ar-term { font-family:'Amiri', serif; font-size:18px; font-weight:700; }
    .lat-term { font-family:'Newsreader', serif; font-style:italic; font-size:14.5px; font-weight:600; }
    .bk-node-title { font-family:'Newsreader', serif; font-size:20px; font-weight:600; line-height:1.22; color:#1A211E; }
    .bk-node-body { font-size:14.5px; line-height:1.48; color:#3A423E; }

    /* Myth vs Truth */
    .mt-grid { display:flex; align-items:center; gap:18px; margin-bottom:26px; }
    .mt-card { flex:1; border-radius:14px; padding:28px 26px; display:flex; flex-direction:column; gap:16px; min-height:255px; justify-content:center; }
    .mt-myth { background:#EFE7DF; border:1.2px solid rgba(184,59,29,0.22); }
    .mt-truth { background:#E8EFEA; border:1.4px solid rgba(30,90,71,0.30); }
    .mt-badge { display:inline-flex; align-items:center; gap:8px; font-size:11.5px; font-weight:800; letter-spacing:1.6px; }
    .mt-badge-myth { color:#B83B1D; }
    .mt-badge-truth { color:#1E5A47; }
    .mt-text { font-size:20.5px; line-height:1.46; }
    .mt-text-myth { color:#5A4B45; text-decoration:line-through; text-decoration-color:rgba(184,59,29,0.38); text-decoration-thickness:1.5px; }
    .mt-text-truth { color:#1A211E; font-weight:600; }
    .mt-shift { flex:0 0 auto; display:flex; align-items:center; justify-content:center; }
    .mt-action { background:#EFE9DC; border-left:4px solid #1E5A47; border-radius:8px; padding:16px 22px; display:flex; align-items:center; gap:18px; }
    .mt-action-lbl { font-size:11px; font-weight:800; letter-spacing:1.6px; color:#1E5A47; white-space:nowrap; }
    .mt-action-txt { font-family:'Newsreader', serif; font-style:italic; font-size:20.5px; color:#1A211E; line-height:1.35; }

    /* Adab Geometric */
    .adab-grid { display:flex; align-items:center; gap:44px; height:100%; }
    .adab-art { flex:0 0 380px; display:flex; align-items:center; justify-content:center; }
    .adab-copy { flex:1; display:flex; flex-direction:column; gap:16px; justify-content:center; }
    .adab-ar { font-family:'Amiri', serif; font-size:34px; font-weight:700; line-height:1.7; text-align:right; }
    .adab-rule { height:2px; width:88px; }
    .adab-body { font-size:18.5px; line-height:1.56; color:#333B37; }
    .adab-ref { font-size:12px; font-weight:700; letter-spacing:1.4px; color:#6D665B; margin-top:4px; }

    /* Science Diagram */
    .sci-head { text-align:center; margin-bottom:14px; }
    .sci-sub { font-family:'Newsreader', serif; font-style:italic; font-size:19px; color:#5A635E; margin-top:6px; }
    .sci-chart { background:#EFE9DC66; border:1px solid rgba(26,33,30,0.09); border-radius:14px; padding:12px 18px; display:flex; align-items:center; justify-content:center; margin-bottom:20px; }
    .sci-points { display:grid; grid-template-columns:1fr 1fr; gap:18px; }
    .sci-pt { background:#EFE9DC; border-left:4px solid; border-radius:8px; padding:14px 18px; display:flex; gap:12px; align-items:baseline; font-size:15.5px; line-height:1.42; color:#1A211E; font-weight:500; }
    .sci-pt-num { font-size:12px; font-weight:800; letter-spacing:0.8px; }

    /* Script Shift */
    .ss-flow { display:flex; flex-direction:column; gap:8px; align-items:stretch; max-width:900px; margin:0 auto; width:100%; }
    .ss-box { border-radius:12px; padding:20px 26px; display:flex; flex-direction:column; gap:6px; }
    .ss-reactive { background:#F2E7E3; border:1.2px solid rgba(184,59,29,0.24); }
    .ss-impact { background:#E8EEF1; border:1.2px solid rgba(36,76,96,0.22); }
    .ss-calm { background:#E6EFEA; border:1.6px solid rgba(30,90,71,0.34); }
    .ss-lbl { font-size:11px; font-weight:800; letter-spacing:1.6px; }
    .ss-txt { font-size:19.5px; line-height:1.4; color:#232A27; }
    .ss-txt-calm { font-family:'Newsreader', serif; font-size:23px; font-weight:600; color:#143C2F; line-height:1.36; }
    .ss-conn { text-align:center; font-size:22px; color:#8C867B; line-height:1; }

    /* Stage / Dignity / Compass / Village */
    .pure-art-shell { width:${W}px; height:${H}px; background:#F7F3EA; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:32px 56px 26px; gap:10px; }
    .pure-art-shell svg { max-width:100%; height:auto; display:block; }
    .pure-art-cap { font-family:'Newsreader',Georgia,serif; font-style:italic; font-size:26px; line-height:1.3; color:#38403B; text-align:center; margin:0; max-width:780px; }
    .sd-grid { display:flex; align-items:center; gap:44px; height:100%; }
    .sd-visual { flex:0 0 380px; display:flex; align-items:center; justify-content:center; }
    .sd-copy { flex:1; display:flex; flex-direction:column; gap:14px; }
    .sd-age-badge { align-self:flex-start; background:#1E5A4718; color:#1E5A47; font-size:12px; font-weight:800; letter-spacing:1.5px; padding:5px 14px; border-radius:999px; }
    .sd-list { display:flex; flex-direction:column; gap:8px; margin-top:6px; }
    .sd-row { background:#EFE9DC; border-radius:8px; padding:10px 14px; font-size:15.5px; line-height:1.35; display:flex; gap:10px; align-items:baseline; }
    .sd-row span { font-size:11.5px; font-weight:800; color:#1E5A47; letter-spacing:0.8px; }
    .sd-chip-row { display:flex; flex-wrap:wrap; gap:10px; margin-top:8px; }
    .sd-chip-row span { background:#EFE9DC; border:1px solid rgba(30,90,71,0.28); color:#1E5A47; font-size:11.5px; font-weight:800; letter-spacing:1.2px; padding:8px 14px; border-radius:999px; }
  `;
}

function parseArgs(argv) {
  const only = [];
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--only' && i + 1 < argv.length) {
      argv[++i].split(',').forEach((s) => { if (s.trim()) only.push(s.trim()); });
    } else if (argv[i].startsWith('--only=')) {
      argv[i].slice(7).split(',').forEach((s) => { if (s.trim()) only.push(s.trim()); });
    }
  }
  return { only };
}

function hasJpegSoi(filePath) {
  const b = fs.readFileSync(filePath);
  return b.length > 2 && b[0] === 0xff && b[1] === 0xd8;
}

async function main() {
  const { only } = parseArgs(process.argv.slice(2));
  const mod = await bundleData();
  const plates = buildPlateList(mod);
  const selected = only.length > 0 ? plates.filter((p) => only.includes(p.id)) : plates;

  if (plates.length !== 144) {
    throw new Error(`Expected exactly 144 editorial plates, got ${plates.length}`);
  }
  const uniqueIds = new Set(plates.map((p) => p.id));
  if (uniqueIds.size !== 144) {
    throw new Error(`Duplicate plate IDs detected: ${uniqueIds.size}/144`);
  }

  fs.mkdirSync(ART_DIR, { recursive: true });
  fs.mkdirSync(ART_EN_DIR, { recursive: true });

  const css = buildCss();
  const candidatePaths = [
    'D:\\AntigravityStorage\\caches\\ms-playwright\\chromium_headless_shell-1255\\chrome-headless-shell-win64\\chrome-headless-shell.exe',
    'D:\\AntigravityStorage\\caches\\ms-playwright\\chromium-1255\\chrome-win64\\chrome.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  ];
  const executablePath = candidatePaths.find((p) => fs.existsSync(p));
  const browser = await chromium.launch({ headless: true, ...(executablePath ? { executablePath } : {}) });
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();

  const stats = { bm: 0, en: 0, overflows: [], smallFiles: [], largeFiles: [] };

  try {
    for (const plate of selected) {
      const langs = plate.bilingual ? ['bm', 'en'] : ['bm'];
      for (const lang of langs) {
        const inner = plate.render(lang);
        if (plate.id !== 'reset-soundscape') {
          checkGuardrails(plate.id, lang, inner);
        }
        await page.setContent(buildHtmlDoc(inner, css), { waitUntil: 'load' });
        await page.evaluate(() => document.fonts.ready);

        // Overflow check on mat-inner & body
        const overflow = await page.evaluate(() => {
          const el = document.querySelector('.mat-inner') || document.body;
          const bodyEl = document.querySelector('.body');
          return {
            docW: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
            docH: document.documentElement.scrollHeight > document.documentElement.clientHeight + 1,
            matH: el.scrollHeight > el.clientHeight + 2,
            matW: el.scrollWidth > el.clientWidth + 2,
            bodyH: bodyEl ? bodyEl.scrollHeight > bodyEl.clientHeight + 2 : false,
          };
        });
        if (Object.values(overflow).some(Boolean)) {
          stats.overflows.push({ id: plate.id, lang, overflow });
        }

        const outPath = lang === 'en' ? path.join(ART_EN_DIR, `${plate.id}.jpg`) : path.join(ART_DIR, `${plate.id}.jpg`);
        await page.screenshot({ path: outPath, type: 'jpeg', quality: 92, fullPage: false });
        let kb = fs.statSync(outPath).size / 1024;
        if (kb < 50) {
          await page.screenshot({ path: outPath, type: 'jpeg', quality: 98, fullPage: false });
          kb = fs.statSync(outPath).size / 1024;
        }
        if (kb > 650) {
          await page.screenshot({ path: outPath, type: 'jpeg', quality: 82, fullPage: false });
          kb = fs.statSync(outPath).size / 1024;
        }
        if (!hasJpegSoi(outPath)) {
          throw new Error(`Invalid JPEG SOI: ${outPath}`);
        }
        if (kb < 50) stats.smallFiles.push({ id: plate.id, lang, kb: +kb.toFixed(1) });
        if (kb > 650) stats.largeFiles.push({ id: plate.id, lang, kb: +kb.toFixed(1) });

        if (lang === 'en') stats.en += 1;
        else stats.bm += 1;
      }
      if ((stats.bm) % 24 === 0) {
        console.log(`[PROGRESS] ${stats.bm}/${selected.length} BM, ${stats.en} EN rendered...`);
      }
    }
  } finally {
    await ctx.close();
    await browser.close();
  }

  console.log('\n=== RENDER COMPLETE ===');
  console.log(JSON.stringify({
    bm: stats.bm,
    en: stats.en,
    overflows: stats.overflows.length,
    smallFiles: stats.smallFiles.length,
    largeFiles: stats.largeFiles.length,
  }, null, 2));
  if (stats.overflows.length > 0) console.log('OVERFLOWS:', JSON.stringify(stats.overflows.slice(0, 20), null, 2));
  if (stats.smallFiles.length > 0) console.log('SMALL (<50KB):', JSON.stringify(stats.smallFiles));
  if (stats.largeFiles.length > 0) console.log('LARGE (>650KB):', JSON.stringify(stats.largeFiles));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
