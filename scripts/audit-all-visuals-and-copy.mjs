import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const OUT_SCRATCH = 'D:\\AntigravityStorage\\scratch\\visual-audit\\final-rendered';
const BUNDLE_PATH = path.join(OUT_SCRATCH, '_audit-bundle.mjs');

let passCount = 0;
let failCount = 0;
let warnCount = 0;
const failures = [];

function pass(msg) {
  passCount++;
  console.log(`[PASS] ${msg}`);
}

function fail(msg) {
  failCount++;
  failures.push(msg);
  console.error(`[FAIL] ${msg}`);
}

function warn(msg) {
  warnCount++;
  console.warn(`[WARN] ${msg}`);
}

const ARABIC_ABI_WHITELIST = [
  'Abi Talib',
  'Abi Dawud',
  'Abi Hurairah',
  'Abi Bakr',
  'Ibn Abi',
  'ibn Abi',
  'bin Abi',
  'Abi Waqqas',
  'Abi Salamah',
  'Abi Shaybah',
  'Abi al-Dunya',
  'Abi Hatim',
  'Abi Zar',
  'Abi Dharr',
  'Abi Umamah',
  'Abi Qatadah',
  'Abi Said',
  "Abi Sa'id",
  'Abi Musa',
];

const INDONESIAN_REGEX =
  /\b(kelekatan|perilaku|memicu|mengelola|kesadaran|berbeda|karena|orang tua|siklus|pemicu|memvalidasi)\b/gi;
const CLICHE_REGEX = /\b(journey|unlock|empower|holistic|game-changer|navigate)\b/gi;
const EMOJI_REGEX = /\p{Extended_Pictographic}/gu;
const RAW_HEX_REGEX =
  /(?<![&\w])#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})(?![0-9a-fA-F\w-])/g;

// Trailing prepositions / broken endings that should never terminate a poster bullet/line/hook
const BROKEN_ENDING_REGEX =
  /(?:^|\s)(?:atau nilai|double)\.\s*$|(?:\b(?:dan|atau|yang|untuk|dengan|dari|pada|ke|di|sebagai|kerana|bagi|tanpa|hingga|antara|seperti|and|or|the|of|to|for|with|in|on|at|from|by|as|into|without|until|between|when|that|which)\s*[.,;:]?\s*$)/i;

const DANGLING_NOUN_ENDINGS_BM = [
  /\b(?:di|pada|ke|untuk|dengan|dari|atau)\s+(?:hari|suasana|kehidupan|nilai)\.\s*$/i,
  /\batau nilai\.\s*$/i,
  /\bdouble\.\s*$/i,
];

function stripWhitelistedAbiAndInternals(line) {
  let out = String(line || '');
  for (const ok of ARABIC_ABI_WHITELIST) {
    out = out.replaceAll(ok, '');
  }
  out = out.replace(
    /\b(AbiUmmi[A-Za-z0-9_]*|ABI_UMMI[A-Za-z0-9_]*|abiUmmi[A-Za-z0-9_]*|abi-ummi[A-Za-z0-9_-]*)\b/g,
    ''
  );
  out = out.replace(/['"`](?:abi|ummi)['"`]/g, '');
  out = out.replace(/\/(abi-ummi|AbiUmmi)[^'"`\s]*/g, '');
  out = out.replace(/https?:\/\/abi-ummi[^\s]*/gi, '');
  out = out.replace(/abiummi\.[a-z]+/gi, '');
  return out;
}

function normText(s) {
  return String(s || '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

function isJpegSoiValid(filePath) {
  const fd = fs.openSync(filePath, 'r');
  try {
    const header = Buffer.alloc(2);
    const bytesRead = fs.readSync(fd, header, 0, 2, 0);
    return bytesRead === 2 && header[0] === 0xff && header[1] === 0xd8;
  } finally {
    fs.closeSync(fd);
  }
}

function parseJpegDimensions(filePath) {
  const buf = fs.readFileSync(filePath);
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 3 < buf.length) {
    if (buf[offset] !== 0xff) {
      offset++;
      continue;
    }
    while (offset < buf.length && buf[offset] === 0xff) offset++;
    if (offset >= buf.length) break;
    const marker = buf[offset++];
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd9)) {
      if (marker === 0xd9) break;
      continue;
    }
    if (marker === 0xda) break;
    if (offset + 1 >= buf.length) break;
    const segLen = buf.readUInt16BE(offset);
    if (segLen < 2 || offset + segLen > buf.length) break;
    if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
      if (offset + 7 > buf.length) return null;
      return {
        height: buf.readUInt16BE(offset + 3),
        width: buf.readUInt16BE(offset + 5),
        marker: `SOF${marker - 0xc0}`,
      };
    }
    offset += segLen;
  }
  return null;
}

function checkJpegDir(label, dirPath, expectedCount, opts) {
  if (!fs.existsSync(dirPath)) {
    fail(`${label}: directory missing (${dirPath})`);
    return [];
  }
  const files = fs.readdirSync(dirPath).filter((f) => f.toLowerCase().endsWith('.jpg')).sort();
  if (files.length !== expectedCount) {
    fail(`${label}: expected ${expectedCount} JPEGs, found ${files.length}`);
  }
  let okCount = 0;
  let totalBytes = 0;
  const minW = opts.minW;
  const minH = opts.minH;
  const minKB = opts.minKB;
  const maxKB = opts.maxKB;
  const failMsgs = [];

  for (const file of files) {
    const fp = path.join(dirPath, file);
    const size = fs.statSync(fp).size;
    const kb = size / 1024;
    totalBytes += size;
    const soiOk = isJpegSoiValid(fp);
    const dims = parseJpegDimensions(fp);
    let ok = true;
    if (!soiOk) {
      failMsgs.push(`${file}: invalid JPEG SOI`);
      ok = false;
    }
    if (kb < minKB || kb > maxKB) {
      failMsgs.push(`${file}: size ${kb.toFixed(1)} KB outside [${minKB}, ${maxKB}] KB`);
      ok = false;
    }
    if (!dims) {
      failMsgs.push(`${file}: unreadable SOF dimensions`);
      ok = false;
    } else if (dims.width < minW || dims.height < minH) {
      failMsgs.push(`${file}: dims ${dims.width}x${dims.height} < ${minW}x${minH}`);
      ok = false;
    }
    if (ok) okCount++;
  }

  if (failMsgs.length > 0) {
    for (const m of failMsgs.slice(0, 20)) fail(`${label} ${m}`);
    if (failMsgs.length > 20) fail(`${label} ... and ${failMsgs.length - 20} more JPEG errors`);
  }
  if (okCount === expectedCount && files.length === expectedCount) {
    pass(
      `${label}: ${okCount}/${expectedCount} valid JPEGs (>=${minW}x${minH}, ${minKB}-${maxKB} KB, total ${(totalBytes / 1024 / 1024).toFixed(2)} MB)`
    );
  }
  return files;
}

function hasUnmatchedDelimiters(str) {
  const issues = [];
  const s = String(str || '');
  // Parentheses
  let p = 0;
  for (const ch of s) {
    if (ch === '(') p++;
    else if (ch === ')') p--;
    if (p < 0) {
      issues.push('extra ")"');
      break;
    }
  }
  if (p > 0) issues.push('unclosed "("');

  // Straight double quotes
  const dq = (s.match(/"/g) || []).length;
  if (dq % 2 !== 0) issues.push(`odd double quotes (${dq})`);

  // Curly double quotes
  const ldq = (s.match(/\u201c/g) || []).length;
  const rdq = (s.match(/\u201d/g) || []).length;
  if (ldq !== rdq) issues.push(`unmatched curly double quotes (${ldq}/${rdq})`);

  return issues;
}

function checkCopyStringRules(ctx, val, { allowBang = false, allowHash = false, checkDangling = true, isCaption = false } = {}) {
  const s = String(val || '');
  if (!s.trim()) {
    fail(`${ctx}: empty string`);
    return;
  }
  if (s.includes('...') || s.includes('\u2026')) {
    fail(`${ctx}: contains ellipsis -> "${s.slice(0, 90)}"`);
  }
  if (s.includes('\u2014') || s.includes('\u2013')) {
    fail(`${ctx}: contains em/en-dash -> "${s.slice(0, 90)}"`);
  }
  const indo = s.match(INDONESIAN_REGEX);
  if (indo) {
    fail(`${ctx}: Indonesianism [${[...new Set(indo)].join(', ')}] -> "${s.slice(0, 90)}"`);
  }
  const abiCleaned = stripWhitelistedAbiAndInternals(s);
  const abiHit = abiCleaned.match(/\b(Abi|Ummi)\b/);
  if (abiHit) {
    fail(`${ctx}: forbidden "${abiHit[0]}" -> "${s.slice(0, 90)}"`);
  }
  const cliche = s.match(CLICHE_REGEX);
  if (cliche) {
    fail(`${ctx}: cliché [${[...new Set(cliche)].join(', ')}] -> "${s.slice(0, 90)}"`);
  }
  const emoji = s.match(EMOJI_REGEX);
  if (emoji) {
    fail(`${ctx}: contains emoji [${emoji.join('')}] -> "${s.slice(0, 90)}"`);
  }
  if (!allowBang && s.includes('!')) {
    fail(`${ctx}: contains "!" -> "${s.slice(0, 90)}"`);
  }
  if (!allowHash && s.includes('#')) {
    fail(`${ctx}: contains "#" -> "${s.slice(0, 90)}"`);
  }
  const delimIssues = hasUnmatchedDelimiters(s);
  if (delimIssues.length > 0) {
    fail(`${ctx}: unmatched delimiter (${delimIssues.join(', ')}) -> "${s.slice(0, 90)}"`);
  }
  if (checkDangling && !isCaption) {
    const trimmed = s.trim();
    if (BROKEN_ENDING_REGEX.test(trimmed)) {
      fail(`${ctx}: broken/dangling ending -> "${trimmed}"`);
    } else if (ctx.endsWith('.bm') || ctx.includes('.bm[')) {
      for (const re of DANGLING_NOUN_ENDINGS_BM) {
        if (re.test(trimmed)) {
          // Only flag suspicious sentence fragments, log full text for inspection
          fail(`${ctx}: suspicious BM dangling ending (${re}) -> "${trimmed}"`);
          break;
        }
      }
    }
  }
}

function checkStaticFile(rel) {
  const abs = path.join(ROOT, rel);
  if (!fs.existsSync(abs)) {
    fail(`Static check: missing file ${rel}`);
    return;
  }
  const lines = fs.readFileSync(abs, 'utf8').split(/\r?\n/);
  const errs = [];
  lines.forEach((line, idx) => {
    const ln = idx + 1;
    const isComment = /^\s*(\/\/|\*|\/\*)/.test(line);
    if (line.includes('\u2014')) errs.push(`L${ln} em-dash`);
    if (line.includes('\u2013')) errs.push(`L${ln} en-dash`);
    if (/\b100vw\b/i.test(line)) errs.push(`L${ln} 100vw`);
    const indo = line.match(INDONESIAN_REGEX);
    if (indo) errs.push(`L${ln} Indonesianism(${indo.join(',')})`);
    if (!isComment && !/^\s*import\s/.test(line)) {
      const cleaned = stripWhitelistedAbiAndInternals(line);
      if (/\b(Abi|Ummi)\b/.test(cleaned)) errs.push(`L${ln} Abi/Ummi`);
    }
    if (rel.endsWith('.tsx')) {
      const hex = line.match(RAW_HEX_REGEX);
      if (hex) errs.push(`L${ln} raw-hex(${hex.join(',')})`);
      if (/\btransition-all\b/.test(line) || /transition\s*:\s*all\b/i.test(line)) {
        errs.push(`L${ln} transition-all`);
      }
    }
  });
  if (errs.length > 0) {
    fail(`${rel}: ${errs.slice(0, 10).join(' | ')}${errs.length > 10 ? ` (+${errs.length - 10} more)` : ''}`);
  } else {
    pass(`Static hygiene clean: ${rel}`);
  }
}

async function bundleData() {
  fs.mkdirSync(OUT_SCRATCH, { recursive: true });
  const entryCode = `
    export { CURRICULUM_MODULES } from './src/data/curriculum.ts';
    export { AGE_STAGES } from './src/data/stages.ts';
    export { CONVERGENCE_LAWS } from './src/data/convergence.ts';
    export { ABI_UMMI_GUIDE } from './src/data/abiUmmi.ts';
    export { SPECIAL_NEEDS_CONDITIONS } from './src/data/specialNeeds/index.ts';
    export { BRAIN_STATE_ZONES, SCENARIO_DILEMMAS, TARBIYAH_WEDGES, SCRIPT_TRANSLATIONS } from './src/data/interactiveLabs.ts';
    export { LOVE_PATHWAYS, SEX_ED_STAGES, NEUROBIOLOGY_THINKERS } from './src/data/neurobiologyLove.ts';
    export { CRISIS_PLAYBOOKS } from './src/data/playbooks.ts';
    export { ALL_BOOKS } from './src/data/books/index.ts';
    export { INSIGHT_SPARKS } from './src/data/insightSparks.ts';
    export { SACRED_WISDOM } from './src/data/sacredWisdom.ts';
    export { TOPIC_ART_IDS, TOPIC_ART_PATHS, FLAGSHIP_TOPIC_POSTERS, getAllFlagshipPosters } from './src/data/topicPosterArt.ts';
    export { MICRO_HABITS, FLAGSHIP_INFOGRAPHICS } from './src/data/microHabits.ts';
    export * as shareCopy from './src/data/sharePosterCopy.ts';
  `;
  await esbuild.build({
    stdin: {
      contents: entryCode,
      resolveDir: ROOT,
      loader: 'ts',
    },
    bundle: true,
    format: 'esm',
    platform: 'node',
    outfile: BUNDLE_PATH,
    logLevel: 'silent',
  });
  return import(`${pathToFileURL(BUNDLE_PATH).href}?t=${Date.now()}`);
}

async function main() {
  console.log('=== audit-all-visuals-and-copy.mjs (238 posters + 401 JPEGs) ===');

  // 1. On-disk JPEG integrity checks across all 6 media directories
  console.log('\n--- 1. On-Disk JPEG Integrity (401 files across 6 directories) ---');
  checkJpegDir(
    'topic-posters/art (BM)',
    path.join(PUBLIC_DIR, 'media/topic-posters/art'),
    211,
    { minW: 1000, minH: 750, minKB: 50, maxKB: 650 }
  );
  checkJpegDir(
    'topic-posters/art/en (EN)',
    path.join(PUBLIC_DIR, 'media/topic-posters/art/en'),
    143,
    { minW: 1000, minH: 750, minKB: 50, maxKB: 650 }
  );
  checkJpegDir(
    'topic-posters/flagship (9)',
    path.join(PUBLIC_DIR, 'media/topic-posters/flagship'),
    9,
    { minW: 1080, minH: 1350, minKB: 100, maxKB: 950 }
  );
  checkJpegDir(
    'micro-habits/art (12)',
    path.join(PUBLIC_DIR, 'media/micro-habits/art'),
    12,
    { minW: 1000, minH: 750, minKB: 50, maxKB: 650 }
  );
  checkJpegDir(
    'micro-habits/infographics (6)',
    path.join(PUBLIC_DIR, 'media/micro-habits/infographics'),
    6,
    { minW: 1080, minH: 1350, minKB: 100, maxKB: 950 }
  );
  checkJpegDir(
    'poster-art (20)',
    path.join(PUBLIC_DIR, 'media/poster-art'),
    20,
    { minW: 1080, minH: 1920, minKB: 80, maxKB: 650 }
  );

  // 2. Static file hygiene checks
  console.log('\n--- 2. Static Hygiene Rules (poster, micro-habits, SpecialNeedsInfographics) ---');
  const staticFiles = [
    'src/data/topicPosterArt.ts',
    'src/data/sharePosterCopy.ts',
    'src/data/microHabits.ts',
    'src/utils/posterCanvas.ts',
    'src/utils/microPosterCanvas.ts',
    'src/components/SharePosterModal.tsx',
    'src/components/MicroPosterModal.tsx',
    'src/components/specialNeeds/SpecialNeedsInfographics.tsx',
    'src/components/BookDossierView.tsx',
    'src/data/posterCopy/index.ts',
    'src/data/posterCopy/books.ts',
    'src/data/posterCopy/guides.ts',
    'src/data/posterCopy/topics.ts',
    'src/data/posterCopy/types.ts',
  ];
  for (const rel of staticFiles) {
    if (fs.existsSync(path.join(ROOT, rel))) checkStaticFile(rel);
  }

  // Also scan SpecialNeedsInfographics.tsx for duplicate literal EN/BM strings? Just verify no copy collisions inside posterCopy & microHabits
  // 3. Bundle all data & build all 238 posters
  console.log('\n--- 3. Bundle & Audit ALL 238 Posters (226 SharePosterPayload + 12 MicroHabitGuide) ---');
  const mod = await bundleData();
  const {
    CURRICULUM_MODULES,
    AGE_STAGES,
    CONVERGENCE_LAWS,
    ABI_UMMI_GUIDE,
    SPECIAL_NEEDS_CONDITIONS,
    BRAIN_STATE_ZONES,
    SCENARIO_DILEMMAS,
    TARBIYAH_WEDGES,
    SCRIPT_TRANSLATIONS,
    LOVE_PATHWAYS,
    SEX_ED_STAGES,
    NEUROBIOLOGY_THINKERS,
    CRISIS_PLAYBOOKS,
    ALL_BOOKS,
    INSIGHT_SPARKS,
    SACRED_WISDOM,
    TOPIC_ART_IDS,
    getAllFlagshipPosters,
    MICRO_HABITS,
    shareCopy,
  } = mod;

  if (TOPIC_ART_IDS.length !== 211) {
    fail(`TOPIC_ART_IDS: expected 211, got ${TOPIC_ART_IDS.length}`);
  } else {
    pass(`TOPIC_ART_IDS has exactly 211 entries (unique set: ${new Set(TOPIC_ART_IDS).size})`);
  }

  const shareEntries = [];
  const add = (key, group, payload) => shareEntries.push({ key, group, payload });

  add('curriculum-overview', 'curriculum', shareCopy.buildCurriculumOverviewPoster());
  for (const m of CURRICULUM_MODULES) {
    add(`curriculum-step-${m.stepNumber}`, 'curriculum', shareCopy.buildCurriculumStepPoster(m));
  }
  add('compass-overview', 'stages', shareCopy.buildAgeCompassOverviewPoster());
  for (const st of AGE_STAGES) {
    add(`stage-${st.id}`, 'stages', shareCopy.buildAgeStagePoster(st));
  }
  add('convergence-overview', 'convergence', shareCopy.buildConvergenceOverviewPoster());
  CONVERGENCE_LAWS.forEach((law, idx) => {
    add(`law-${idx + 1}`, 'convergence', shareCopy.buildConvergenceLawPoster(law, idx));
  });
  for (const p of ['all', 'science', 'practice', 'islamic']) {
    add(`library-pillar-${p}`, 'library-pillars', shareCopy.buildLibraryPillarPoster(p));
  }
  for (const sub of ['all', 'pillars', 'co-parenting', 'repair', 'shura']) {
    add(`parents-${sub}`, 'parents', shareCopy.buildParentsSubpagePoster(sub, ABI_UMMI_GUIDE));
  }
  for (const track of ABI_UMMI_GUIDE.singleParentGuide.tracks) {
    add(`single-parent-${track.id}`, 'parents', shareCopy.buildSingleParentTrackPoster(track));
  }
  add('sn-overview', 'special-needs', shareCopy.buildSpecialNeedsOverviewPoster());
  add('sn-malaysia', 'special-needs', shareCopy.buildMalaysiaPathwayPoster());
  for (const c of SPECIAL_NEEDS_CONDITIONS) {
    add(`sn-${c.id}`, 'special-needs', shareCopy.buildSpecialNeedsPoster(c));
  }
  for (const z of BRAIN_STATE_ZONES) {
    add(`brain-${z.id}`, 'brain', shareCopy.buildBrainZonePoster(z));
  }
  for (const sc of SCENARIO_DILEMMAS) {
    add(`scenario-${sc.id}`, 'scenario', shareCopy.buildScenarioPoster(sc));
  }
  for (const w of TARBIYAH_WEDGES) {
    add(`tarbiyah-${w.id}`, 'tarbiyah', shareCopy.buildTarbiyahWedgePoster(w));
  }
  for (const cat of ['all', 'calm', 'emotions', 'siblings', 'faith', 'screens', 'teens']) {
    add(`translator-cat-${cat}`, 'translator-cat', shareCopy.buildTranslatorCategoryPoster(cat));
  }
  for (const item of SCRIPT_TRANSLATIONS) {
    add(`translator-item-${item.id}`, 'translator-item', shareCopy.buildScriptTranslatorPoster(item));
  }
  for (const sv of ['conflict', 'love', 'sexed', 'pioneers']) {
    add(`neuro-subview-${sv}`, 'neuro', shareCopy.buildNeuroSubviewPoster(sv));
  }
  for (const lp of LOVE_PATHWAYS) {
    add(`love-${lp.id}`, 'neuro', shareCopy.buildLovePathwayPoster(lp));
  }
  for (const sx of SEX_ED_STAGES) {
    add(`sexed-${sx.id}`, 'neuro', shareCopy.buildSexEdStagePoster(sx));
  }
  for (const th of NEUROBIOLOGY_THINKERS) {
    add(`thinker-${th.id}`, 'neuro', shareCopy.buildThinkerPoster(th));
  }
  for (const rv of ['breath', 'soundscape']) {
    add(`reset-${rv}`, 'reset', shareCopy.buildResetPoster(rv));
  }
  for (const pb of CRISIS_PLAYBOOKS) {
    add(`playbook-${pb.id}`, 'playbooks', shareCopy.buildPlaybookPoster(pb));
  }
  for (const bk of ALL_BOOKS) {
    add(`book-${bk.number}`, 'books', shareCopy.buildBookPoster(bk));
  }
  for (const sp of INSIGHT_SPARKS) {
    add(`spark-${sp.id}`, 'sparks', shareCopy.buildSparkPoster(sp));
  }
  for (const wi of SACRED_WISDOM) {
    add(`wisdom-${wi.id}`, 'wisdom', shareCopy.buildWisdomPoster(wi));
  }
  const allFlagships = getAllFlagshipPosters();
  for (const fp of allFlagships) {
    add(`flagship-${fp.id}`, 'flagships', shareCopy.buildFlagshipTopicPosterPayload(fp));
  }

  if (shareEntries.length !== 226) {
    fail(`SharePosterPayload count: expected 226, got ${shareEntries.length}`);
  } else {
    pass(`SharePosterPayload count = 226`);
  }
  if (MICRO_HABITS.length !== 12) {
    fail(`MICRO_HABITS count: expected 12, got ${MICRO_HABITS.length}`);
  } else {
    pass(`MICRO_HABITS count = 12 (total = ${shareEntries.length + MICRO_HABITS.length} posters)`);
  }

  // 4. Image Path Uniqueness & Existence
  console.log('\n--- 4. Art Path Uniqueness & Coverage ---');
  const bmArtSeen = new Map(); // path -> key
  const enArtSeen = new Map(); // path -> key
  const flagshipSeen = new Map(); // path -> key
  let nonFlagshipBmCount = 0;
  let nonFlagshipFlagshipSrc = 0;
  let flagshipSrcCount = 0;

  for (const e of shareEntries) {
    const p = e.payload;
    const isFlagship = e.group === 'flagships';

    if (isFlagship) {
      if (!p.flagshipPosterSrc) {
        fail(`${e.key}: flagship missing flagshipPosterSrc`);
      } else {
        flagshipSrcCount++;
        if (flagshipSeen.has(p.flagshipPosterSrc)) {
          fail(`Duplicate flagshipPosterSrc "${p.flagshipPosterSrc}" on ${e.key} and ${flagshipSeen.get(p.flagshipPosterSrc)}`);
        } else {
          flagshipSeen.set(p.flagshipPosterSrc, e.key);
        }
        const disk = path.join(PUBLIC_DIR, p.flagshipPosterSrc.replace(/^\/+/, ''));
        if (!fs.existsSync(disk)) fail(`${e.key}: flagshipPosterSrc missing on disk (${p.flagshipPosterSrc})`);
      }
      if (p.infographicArtSrc) {
        warn(`${e.key}: flagship also sets infographicArtSrc="${p.infographicArtSrc}"`);
      }
    } else {
      if (p.flagshipPosterSrc) {
        nonFlagshipFlagshipSrc++;
        fail(`${e.key}: non-flagship unexpectedly sets flagshipPosterSrc="${p.flagshipPosterSrc}"`);
      }
      if (!p.infographicArtSrc) {
        fail(`${e.key}: non-flagship missing infographicArtSrc`);
      } else {
        nonFlagshipBmCount++;
        if (bmArtSeen.has(p.infographicArtSrc)) {
          fail(`Duplicate infographicArtSrc "${p.infographicArtSrc}" on ${e.key} and ${bmArtSeen.get(p.infographicArtSrc)}`);
        } else {
          bmArtSeen.set(p.infographicArtSrc, e.key);
        }
        const disk = path.join(PUBLIC_DIR, p.infographicArtSrc.replace(/^\/+/, ''));
        if (!fs.existsSync(disk)) fail(`${e.key}: infographicArtSrc missing on disk (${p.infographicArtSrc})`);
      }
    }

    if (p.infographicArtSrcEn) {
      if (enArtSeen.has(p.infographicArtSrcEn)) {
        fail(`Duplicate infographicArtSrcEn "${p.infographicArtSrcEn}" on ${e.key} and ${enArtSeen.get(p.infographicArtSrcEn)}`);
      } else {
        enArtSeen.set(p.infographicArtSrcEn, e.key);
      }
      const disk = path.join(PUBLIC_DIR, p.infographicArtSrcEn.replace(/^\/+/, ''));
      if (!fs.existsSync(disk)) fail(`${e.key}: infographicArtSrcEn missing on disk (${p.infographicArtSrcEn})`);
    }
  }

  for (const h of MICRO_HABITS) {
    const key = `micro-${h.id}`;
    if (!h.artSrc) {
      fail(`${key}: missing artSrc`);
    } else {
      if (bmArtSeen.has(h.artSrc)) {
        fail(`Duplicate artSrc "${h.artSrc}" on ${key} and ${bmArtSeen.get(h.artSrc)}`);
      } else {
        bmArtSeen.set(h.artSrc, key);
      }
      const disk = path.join(PUBLIC_DIR, h.artSrc.replace(/^\/+/, ''));
      if (!fs.existsSync(disk)) fail(`${key}: artSrc missing on disk (${h.artSrc})`);
    }
  }

  if (nonFlagshipBmCount === 211 && bmArtSeen.size === 223) {
    pass(`211 non-flagship BM infographicArtSrc + 12 MicroHabit artSrc = 223 UNIQUE illustration paths (0 collisions)`);
  } else {
    fail(`Expected 211 non-flagship BM + 12 micro = 223 unique, got nonFlagship=${nonFlagshipBmCount}, totalUnique=${bmArtSeen.size}`);
  }
  if (enArtSeen.size === 143) {
    pass(`143 UNIQUE EN plate paths (infographicArtSrcEn, 0 collisions)`);
  } else {
    fail(`Expected 143 unique infographicArtSrcEn paths, got ${enArtSeen.size}`);
  }
  if (nonFlagshipFlagshipSrc === 0 && flagshipSrcCount === 15 && flagshipSeen.size === 15) {
    pass(`0 non-flagship flagshipPosterSrc; 15/15 UNIQUE flagshipPosterSrc on flagships`);
  } else {
    fail(`flagshipPosterSrc check failed: nonFlagship=${nonFlagshipFlagshipSrc}, flagshipCount=${flagshipSrcCount}, unique=${flagshipSeen.size}`);
  }

  // Verify every on-disk BM art & EN art file is actually referenced
  const diskBm = new Set(
    fs.readdirSync(path.join(PUBLIC_DIR, 'media/topic-posters/art'))
      .filter((f) => f.endsWith('.jpg'))
      .map((f) => `/media/topic-posters/art/${f}`)
  );
  const orphanBm = [...diskBm].filter((p) => !bmArtSeen.has(p));
  if (orphanBm.length > 0) warn(`Unreferenced BM art JPEGs on disk (${orphanBm.length}): ${orphanBm.slice(0, 5).join(', ')}`);
  else pass(`All 211 BM art JPEGs on disk are referenced`);

  const diskEn = new Set(
    fs.readdirSync(path.join(PUBLIC_DIR, 'media/topic-posters/art/en'))
      .filter((f) => f.endsWith('.jpg'))
      .map((f) => `/media/topic-posters/art/en/${f}`)
  );
  const orphanEn = [...diskEn].filter((p) => !enArtSeen.has(p));
  if (orphanEn.length > 0) warn(`Unreferenced EN art JPEGs on disk (${orphanEn.length}): ${orphanEn.slice(0, 5).join(', ')}`);
  else pass(`All 143 EN art JPEGs on disk are referenced`);

  // 5. Copy Uniqueness & Linguistic Integrity Across ALL 238 Posters
  console.log('\n--- 5. Copy Uniqueness & Guardrails Across ALL 238 Posters (BM + EN) ---');
  const seenHook = { bm: new Map(), en: new Map() };
  const seenLine = { bm: new Map(), en: new Map() };
  const seenPoint = { bm: new Map(), en: new Map() };
  const seenInstead = { bm: new Map(), en: new Map() };
  const seenTry = { bm: new Map(), en: new Map() };
  const seenCaption = { bm: new Map(), en: new Map() };

  let accentFail = 0;

  const trackUnique = (map, lang, val, key, field) => {
    const n = normText(val);
    if (!n) return;
    const prev = map[lang].get(n);
    if (prev && prev !== key) {
      fail(`Duplicate ${field}.${lang} between ${prev} and ${key}: "${String(val).slice(0, 80)}"`);
    } else {
      map[lang].set(n, key);
    }
  };

  for (const e of shareEntries) {
    const p = e.payload;
    for (const lang of ['bm', 'en']) {
      const hookVal = p.hook?.[lang];
      const lineVal = p.line?.[lang];
      const capVal = p.shareCaption?.[lang];

      trackUnique(seenHook, lang, hookVal, e.key, 'hook');
      trackUnique(seenLine, lang, lineVal, e.key, 'line');
      trackUnique(seenCaption, lang, capVal, e.key, 'shareCaption');

      checkCopyStringRules(`${e.key}.hook.${lang}`, hookVal, { checkDangling: true });
      checkCopyStringRules(`${e.key}.line.${lang}`, lineVal, { checkDangling: true });
      // Captions may contain URLs or newlines; still forbid ellipsis, dashes, Indonesianisms, emojis, clichés, !, #
      checkCopyStringRules(`${e.key}.shareCaption.${lang}`, capVal, {
        allowHash: false,
        allowBang: false,
        checkDangling: false,
        isCaption: true,
      });

      const aw = String(p.accentWord?.[lang] || '').trim();
      const targetHeadline = String((p.headline || p.hook)?.[lang] || '');
      if (aw) {
        if (!targetHeadline.toLowerCase().includes(aw.toLowerCase())) {
          accentFail++;
          fail(`${e.key}.accentWord.${lang}: "${aw}" not found inside "${targetHeadline}"`);
        }
      }

      if (Array.isArray(p.points)) {
        p.points.forEach((pt, idx) => {
          const pv = pt?.[lang];
          trackUnique(seenPoint, lang, pv, e.key, `points[${idx}]`);
          checkCopyStringRules(`${e.key}.points[${idx}].${lang}`, pv, { checkDangling: true });
        });
      }

      if (p.scriptSwap) {
        const inv = p.scriptSwap.insteadOf?.[lang];
        const trv = p.scriptSwap.trySaying?.[lang];
        trackUnique(seenInstead, lang, inv, e.key, 'scriptSwap.insteadOf');
        trackUnique(seenTry, lang, trv, e.key, 'scriptSwap.trySaying');
        checkCopyStringRules(`${e.key}.scriptSwap.insteadOf.${lang}`, inv, { checkDangling: false });
        checkCopyStringRules(`${e.key}.scriptSwap.trySaying.${lang}`, trv, { checkDangling: false });
      }
    }
  }

  for (const h of MICRO_HABITS) {
    const key = `micro-${h.id}`;
    for (const lang of ['bm', 'en']) {
      const hookVal = h.posterHeadline?.[lang];
      const capVal = h.shareCaption?.[lang];
      trackUnique(seenHook, lang, hookVal, key, 'posterHeadline');
      trackUnique(seenCaption, lang, capVal, key, 'shareCaption');

      checkCopyStringRules(`${key}.posterHeadline.${lang}`, hookVal, { checkDangling: true });
      checkCopyStringRules(`${key}.shareCaption.${lang}`, capVal, {
        allowHash: false,
        allowBang: false,
        checkDangling: false,
        isCaption: true,
      });

      const aw = String(h.posterAccentWord?.[lang] || '').trim();
      if (!aw || !String(hookVal || '').toLowerCase().includes(aw.toLowerCase())) {
        accentFail++;
        fail(`${key}.posterAccentWord.${lang}: "${aw}" not found inside "${hookVal}"`);
      }

      if (Array.isArray(h.posterPoints)) {
        h.posterPoints.forEach((pt, idx) => {
          const pv = pt?.[lang];
          trackUnique(seenPoint, lang, pv, key, `posterPoints[${idx}]`);
          checkCopyStringRules(`${key}.posterPoints[${idx}].${lang}`, pv, { checkDangling: true });
        });
      }
    }
  }

  if (accentFail === 0) {
    pass(`100% accentWord substring match across all 238 posters (BM & EN)`);
  }
  console.log(
    `  Unique totals -> hooks(BM:${seenHook.bm.size}, EN:${seenHook.en.size}), lines(BM:${seenLine.bm.size}, EN:${seenLine.en.size}), points(BM:${seenPoint.bm.size}, EN:${seenPoint.en.size}), insteadOf(BM:${seenInstead.bm.size}, EN:${seenInstead.en.size}), trySaying(BM:${seenTry.bm.size}, EN:${seenTry.en.size}), captions(BM:${seenCaption.bm.size}, EN:${seenCaption.en.size})`
  );

  // Clean up temp bundle
  try {
    fs.unlinkSync(BUNDLE_PATH);
  } catch {
    // ignore
  }

  console.log(`\n=== AUDIT SUMMARY: ${passCount} PASS, ${failCount} FAIL, ${warnCount} WARN ===`);
  if (failures.length > 0) {
    console.error('\nFirst 50 failures:');
    for (const f of failures.slice(0, 50)) console.error(`  - ${f}`);
    if (failures.length > 50) console.error(`  ... and ${failures.length - 50} more`);
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('Fatal error in audit-all-visuals-and-copy.mjs:', err);
  process.exit(1);
});
