import fs from 'node:fs';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const SRC_DIR = path.join(ROOT, 'src');
const POSTER_ART_DIR = path.join(ROOT, 'public', 'media', 'poster-art');
const OUT_DIR = 'D:\\AntigravityStorage\\scratch\\poster-qc';

const args = new Set(process.argv.slice(2));
const DATA_ONLY = args.has('--data-only');

const PORT = 5175;
const BASE_URL = `http://127.0.0.1:${PORT}`;

const EXPECTED_SPARK_IDS = Array.from({ length: 24 }, (_, i) => `spark-${String(i + 1).padStart(2, '0')}`);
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
const BOOK_NUM_REGEX = /\b(Book|Buku)\s*#?\s*\d+\b/gi;
const PUNCT_DASH_REGEX = /(\s-\s|--|\u2014|\u2013)/g;
const RAW_HEX_REGEX =
  /(?<![&\w])#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})(?![0-9a-fA-F\w-])/g;

const ANCHORS = {
  book1: {
    hookEn: 'A meltdown is a flooded brain, not a bad child.',
    hookBm: 'Anak mengamuk bukan nakal. Otaknya sedang banjir.',
    lineEn: 'Connect first, then redirect. Calm the feeling before you teach the lesson.',
    lineBm: 'Hubungkan hati dahulu, baru beri arahan. Tenangkan perasaan sebelum mengajar.',
  },
  book42: {
    hookEn: 'Kids dare to be different when home feels safe.',
    hookBm: 'Anak berani berbeza bila rumah terasa selamat.',
  },
  playbookTantrums: {
    hookEn: 'Your calm is the first thing they borrow.',
    hookBm: 'Tenang anda yang pertama mereka pinjam.',
  },
};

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

function stripWhitelistedAbi(text) {
  let out = text;
  for (const ok of ARABIC_ABI_WHITELIST) {
    out = out.replaceAll(ok, '');
  }
  return out;
}

function countWords(text) {
  return String(text || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function normKey(text) {
  return String(text || '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function parseJpegDimensions(filePath) {
  const buf = fs.readFileSync(filePath);
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) {
    return null;
  }
  let offset = 2;
  while (offset + 3 < buf.length) {
    if (buf[offset] !== 0xff) {
      offset++;
      continue;
    }
    while (offset < buf.length && buf[offset] === 0xff) {
      offset++;
    }
    if (offset >= buf.length) break;
    const marker = buf[offset++];
    // Standalone markers without length field
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd9)) {
      if (marker === 0xd9) break; // EOI
      continue;
    }
    if (marker === 0xda) break; // SOS - image data follows
    if (offset + 1 >= buf.length) break;
    const segLen = buf.readUInt16BE(offset);
    if (segLen < 2 || offset + segLen > buf.length) break;
    // SOF0 (0xC0), SOF1 (0xC1), SOF2 (0xC2)
    if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
      if (offset + 7 > buf.length) return null;
      const height = buf.readUInt16BE(offset + 3);
      const width = buf.readUInt16BE(offset + 5);
      return { width, height, marker: `SOF${marker - 0xc0}` };
    }
    offset += segLen;
  }
  return null;
}

function checkStaticFiles() {
  console.log('\n--- 1. Static Source Rules (poster files) ---');
  const filesToCheck = [
    'src/data/posterCopy/types.ts',
    'src/data/posterCopy/books.ts',
    'src/data/posterCopy/guides.ts',
    'src/data/posterCopy/index.ts',
    'src/data/posterArt.ts',
    'src/data/sharePosterCopy.ts',
    'src/utils/posterCanvas.ts',
    'src/components/SharePosterModal.tsx',
  ];

  const existing = filesToCheck.filter((rel) => fs.existsSync(path.join(ROOT, rel)));
  if (existing.length === 0) {
    fail('No poster source files found');
    return;
  }

  let fileErrs = 0;
  for (const rel of existing) {
    const abs = path.join(ROOT, rel);
    const content = fs.readFileSync(abs, 'utf8');
    const lines = content.split(/\r?\n/);

    const emHits = [];
    const enHits = [];
    const abiHits = [];
    const indoHits = [];
    const hexHits = [];
    const transHits = [];

    lines.forEach((line, idx) => {
      const ln = idx + 1;
      if (line.includes('\u2014')) emHits.push(ln);
      if (line.includes('\u2013')) enHits.push(ln);

      const cleanedLine = stripWhitelistedAbi(
        line.replace(/['"`]abi-ummi[^'"`]*['"`]/gi, '').replace(/['"`](?:abi|ummi)['"`]/g, '')
      );
      if (/\b(Abi|Ummi)\b/.test(cleanedLine) && !/^\s*(\/\/|\*|\/\*)/.test(line)) {
        abiHits.push(ln);
      }

      const indo = line.match(INDONESIAN_REGEX);
      if (indo) indoHits.push(`${ln}(${indo.join(',')})`);

      if (rel.endsWith('.tsx')) {
        const hex = line.match(RAW_HEX_REGEX);
        if (hex) hexHits.push(`${ln}(${hex.join(',')})`);
        if (/\btransition-all\b/.test(line) || /transition\s*:\s*all\b/i.test(line)) {
          transHits.push(ln);
        }
      }
    });

    if (emHits.length) {
      fail(`${rel}: em-dash (\\u2014) at lines ${emHits.slice(0, 10).join(', ')}`);
      fileErrs++;
    }
    if (enHits.length) {
      fail(`${rel}: en-dash (\\u2013) at lines ${enHits.slice(0, 10).join(', ')}`);
      fileErrs++;
    }
    if (abiHits.length) {
      fail(`${rel}: Abi/Ummi reference at lines ${abiHits.slice(0, 10).join(', ')}`);
      fileErrs++;
    }
    if (indoHits.length) {
      fail(`${rel}: Indonesianisms at lines ${indoHits.slice(0, 10).join(', ')}`);
      fileErrs++;
    }
    if (hexHits.length) {
      fail(`${rel}: raw #hex color in TSX at lines ${hexHits.slice(0, 10).join(', ')}`);
      fileErrs++;
    }
    if (transHits.length) {
      fail(`${rel}: transition-all in TSX at lines ${transHits.slice(0, 10).join(', ')}`);
      fileErrs++;
    }
  }

  if (fileErrs === 0) {
    pass(`Static rules clean across ${existing.length} poster source files`);
  }
}

function buildHookLeakMatchers(allBooks) {
  const titleMatchers = [];
  const authorMatchers = [];
  const seenTitles = new Set();
  const seenAuthors = new Set();

  for (const b of allBooks || []) {
    const rawTitles = [b.title, b.malayTitle].filter(Boolean);
    for (const rawTitle of rawTitles) {
      const candidates = [rawTitle, rawTitle.split(':')[0].trim()];
      for (const c of candidates) {
        const key = c.toLowerCase();
        const words = countWords(c);
        // Require multi-word title (or >= 10 chars) to avoid false positives on generic single words like "Play" or "Whole"
        if (!seenTitles.has(key) && c.length >= 6 && (words >= 2 || c.length >= 10)) {
          seenTitles.add(key);
          titleMatchers.push({
            label: `book#${b.number} title "${c}"`,
            regex: new RegExp(`(?<![A-Za-z0-9])${escapeRegExp(c)}(?![A-Za-z0-9])`, 'i'),
          });
        }
      }
    }

    for (const author of b.authors || []) {
      const cleaned = String(author || '').trim();
      if (!cleaned) continue;
      const key = cleaned.toLowerCase();
      if (!seenAuthors.has(key)) {
        seenAuthors.add(key);
        authorMatchers.push({
          label: `author "${cleaned}"`,
          regex: new RegExp(`(?<![A-Za-z0-9])${escapeRegExp(cleaned)}(?![A-Za-z0-9])`, 'i'),
        });
      }
      // Also check distinctive last name if not a common English word
      const parts = cleaned.split(/\s+/).filter(Boolean);
      const last = parts[parts.length - 1]?.replace(/[.,]/g, '');
      const genericLastNames = new Set([
        'smith',
        'brown',
        'green',
        'white',
        'black',
        'young',
        'king',
        'hill',
        'wood',
        'stone',
        'love',
        'hope',
        'wise',
        'ali',
        'umar',
        'hasan',
        'husain',
        'ahmad',
        'malik',
        'amin',
        'karim',
        'salim',
        'nur',
        'omar',
        'imam',
        'ibn',
      ]);
      if (last && last.length >= 5 && !genericLastNames.has(last.toLowerCase())) {
        const lastKey = `last:${last.toLowerCase()}`;
        if (!seenAuthors.has(lastKey)) {
          seenAuthors.add(lastKey);
          authorMatchers.push({
            label: `author surname "${last}" (${cleaned})`,
            regex: new RegExp(`\\b${escapeRegExp(last)}\\b`, 'i'),
          });
        }
      }
    }
  }

  return { titleMatchers, authorMatchers };
}

function checkCopyEntry(ctx, entry, validArtIds, artCounts, seenHooksEn, seenHooksBm, leakMatchers, allowWordCapExceptions = new Set()) {
  let ok = true;
  if (!entry || typeof entry !== 'object') {
    fail(`${ctx}: missing PosterCopy object`);
    return false;
  }

  const checkField = (fieldName, lang, maxWords, isHook) => {
    const val = entry?.[fieldName]?.[lang];
    const fCtx = `${ctx}.${fieldName}.${lang}`;
    if (typeof val !== 'string' || !val.trim()) {
      fail(`${fCtx}: empty or non-string`);
      ok = false;
      return;
    }

    const wc = countWords(val);
    if (wc > maxWords) {
      if (allowWordCapExceptions.has(fCtx)) {
        warn(`${fCtx}: ${wc} words > max ${maxWords} (coordinator verbatim anchor) -> "${val}"`);
      } else {
        fail(`${fCtx}: ${wc} words > max ${maxWords} -> "${val}"`);
        ok = false;
      }
    }

    if (isHook && val.includes('?') && wc > 8) {
      fail(`${fCtx}: question hook has ${wc} words > max 8 -> "${val}"`);
      ok = false;
    }

    if (val.includes('\u2014') || val.includes('\u2013')) {
      fail(`${fCtx}: contains em/en dash -> "${val}"`);
      ok = false;
    }

    if (PUNCT_DASH_REGEX.test(val)) {
      PUNCT_DASH_REGEX.lastIndex = 0;
      fail(`${fCtx}: contains dash used as punctuation -> "${val}"`);
      ok = false;
    }
    PUNCT_DASH_REGEX.lastIndex = 0;

    const abiMatch = stripWhitelistedAbi(val).match(/\b(Abi|Ummi)\b/);
    if (abiMatch) {
      fail(`${fCtx}: contains banned word '${abiMatch[0]}' -> "${val}"`);
      ok = false;
    }

    const indoMatches = val.match(INDONESIAN_REGEX);
    if (indoMatches) {
      fail(`${fCtx}: Indonesianism '${indoMatches.join(', ')}' -> "${val}"`);
      ok = false;
    }

    const emojiMatches = val.match(EMOJI_REGEX);
    if (emojiMatches) {
      fail(`${fCtx}: contains emoji -> "${val}"`);
      ok = false;
    }

    if (val.includes('!')) {
      fail(`${fCtx}: contains '!' -> "${val}"`);
      ok = false;
    }

    if (val.includes('#')) {
      fail(`${fCtx}: contains '#' -> "${val}"`);
      ok = false;
    }

    const clicheMatches = val.match(CLICHE_REGEX);
    if (clicheMatches) {
      fail(`${fCtx}: cliché '${clicheMatches.join(', ')}' -> "${val}"`);
      ok = false;
    }

    if (isHook) {
      const bookNumMatches = val.match(BOOK_NUM_REGEX);
      if (bookNumMatches) {
        fail(`${fCtx}: contains "${bookNumMatches.join(', ')}" in hook -> "${val}"`);
        ok = false;
      }
      if (leakMatchers) {
        for (const m of leakMatchers.titleMatchers) {
          if (m.regex.test(val)) {
            fail(`${fCtx}: contains ${m.label} in hook -> "${val}"`);
            ok = false;
          }
        }
        for (const m of leakMatchers.authorMatchers) {
          if (m.regex.test(val)) {
            fail(`${fCtx}: contains ${m.label} in hook -> "${val}"`);
            ok = false;
          }
        }
      }

      const map = lang === 'en' ? seenHooksEn : seenHooksBm;
      const nk = normKey(val);
      if (map.has(nk)) {
        fail(`${fCtx}: duplicate hook (also in ${map.get(nk)}) -> "${val}"`);
        ok = false;
      } else {
        map.set(nk, ctx);
      }
    }
  };

  checkField('hook', 'en', 9, true);
  checkField('hook', 'bm', 11, true);
  checkField('line', 'en', 22, false);
  checkField('line', 'bm', 26, false);

  if (!validArtIds.has(entry.artId)) {
    fail(`${ctx}.artId: invalid artId "${entry.artId}"`);
    ok = false;
  } else {
    artCounts.set(entry.artId, (artCounts.get(entry.artId) || 0) + 1);
  }

  return ok;
}

async function runDataAndArtChecks() {
  console.log('\n--- 2. Data & Art Checks (vite ssrLoadModule) ---');
  const { createServer } = await import('vite');
  const vite = await createServer({
    root: ROOT,
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'silent',
  });

  try {
    const typesMod = await vite.ssrLoadModule('/src/data/posterCopy/types.ts');
    const POSTER_ART_IDS = typesMod.POSTER_ART_IDS;
    const validArtIds = new Set(POSTER_ART_IDS);
    if (!Array.isArray(POSTER_ART_IDS) || POSTER_ART_IDS.length !== 20) {
      fail(`POSTER_ART_IDS: expected 20 ids, got ${POSTER_ART_IDS?.length}`);
    } else {
      pass(`POSTER_ART_IDS has 20 entries`);
    }

    const { ALL_BOOKS } = await vite.ssrLoadModule('/src/data/books/index.ts');
    const { INSIGHT_SPARKS } = await vite.ssrLoadModule('/src/data/insightSparks.ts');
    const { SACRED_WISDOM } = await vite.ssrLoadModule('/src/data/sacredWisdom.ts');
    const { CRISIS_PLAYBOOKS } = await vite.ssrLoadModule('/src/data/playbooks.ts');

    const leakMatchers = buildHookLeakMatchers(ALL_BOOKS);

    let BOOK_POSTER_COPY = null;
    let SPARK_POSTER_COPY = null;
    let WISDOM_POSTER_COPY = null;
    let PLAYBOOK_POSTER_COPY = null;

    if (fs.existsSync(path.join(SRC_DIR, 'data/posterCopy/books.ts'))) {
      const booksCopyMod = await vite.ssrLoadModule('/src/data/posterCopy/books.ts');
      BOOK_POSTER_COPY = booksCopyMod.BOOK_POSTER_COPY;
    } else {
      fail('Missing src/data/posterCopy/books.ts');
    }

    if (fs.existsSync(path.join(SRC_DIR, 'data/posterCopy/guides.ts'))) {
      const guidesCopyMod = await vite.ssrLoadModule('/src/data/posterCopy/guides.ts');
      SPARK_POSTER_COPY = guidesCopyMod.SPARK_POSTER_COPY;
      WISDOM_POSTER_COPY = guidesCopyMod.WISDOM_POSTER_COPY;
      PLAYBOOK_POSTER_COPY = guidesCopyMod.PLAYBOOK_POSTER_COPY;
    } else {
      fail('Missing src/data/posterCopy/guides.ts');
    }

    const artCounts = new Map();
    for (const id of POSTER_ART_IDS) artCounts.set(id, 0);
    const seenHooksEn = new Map();
    const seenHooksBm = new Map();

    // Books: 50 keys (1..50)
    if (BOOK_POSTER_COPY && typeof BOOK_POSTER_COPY === 'object') {
      const keys = Object.keys(BOOK_POSTER_COPY);
      if (keys.length !== 50) {
        fail(`BOOK_POSTER_COPY: expected 50 keys, got ${keys.length}`);
      } else {
        pass('BOOK_POSTER_COPY has 50 keys');
      }
      let okCount = 0;
      for (let n = 1; n <= 50; n++) {
        if (!(String(n) in BOOK_POSTER_COPY)) {
          fail(`BOOK_POSTER_COPY: missing key ${n}`);
          continue;
        }
        if (
          checkCopyEntry(
            `book[${n}]`,
            BOOK_POSTER_COPY[n],
            validArtIds,
            artCounts,
            seenHooksEn,
            seenHooksBm,
            leakMatchers,
            n === 1 ? new Set(['book[1].hook.en']) : new Set()
          )
        ) {
          okCount++;
        }
      }
      if (okCount === 50) pass('All 50 BOOK_POSTER_COPY entries passed rubric checks');

      // Anchor checks for Book 1 & Book 42
      const b1 = BOOK_POSTER_COPY[1];
      if (b1) {
        const b1Ok =
          b1.hook?.en === ANCHORS.book1.hookEn &&
          b1.hook?.bm === ANCHORS.book1.hookBm &&
          b1.line?.en === ANCHORS.book1.lineEn &&
          b1.line?.bm === ANCHORS.book1.lineBm;
        if (b1Ok) pass('Book 1 verbatim anchor matches');
        else {
          fail(
            `Book 1 anchor mismatch:\n  hook.en: ${JSON.stringify(b1.hook?.en)}\n  hook.bm: ${JSON.stringify(b1.hook?.bm)}\n  line.en: ${JSON.stringify(b1.line?.en)}\n  line.bm: ${JSON.stringify(b1.line?.bm)}`
          );
        }
      }

      const b42 = BOOK_POSTER_COPY[42];
      if (b42) {
        const b42Ok =
          b42.hook?.en === ANCHORS.book42.hookEn &&
          b42.hook?.bm === ANCHORS.book42.hookBm;
        if (b42Ok) pass('Book 42 verbatim hook anchor matches');
        else {
          fail(
            `Book 42 hook anchor mismatch:\n  hook.en: ${JSON.stringify(b42.hook?.en)}\n  hook.bm: ${JSON.stringify(b42.hook?.bm)}`
          );
        }
      }
    }

    // Sparks: 24 keys (spark-01..spark-24)
    if (SPARK_POSTER_COPY && typeof SPARK_POSTER_COPY === 'object') {
      const keys = Object.keys(SPARK_POSTER_COPY);
      if (keys.length !== 24) {
        fail(`SPARK_POSTER_COPY: expected 24 keys, got ${keys.length}`);
      } else {
        pass('SPARK_POSTER_COPY has 24 keys');
      }
      const sourceIds = new Set((INSIGHT_SPARKS || []).map((s) => s.id));
      let okCount = 0;
      for (const sid of EXPECTED_SPARK_IDS) {
        if (!sourceIds.has(sid)) warn(`INSIGHT_SPARKS missing expected id ${sid}`);
        if (!(sid in SPARK_POSTER_COPY)) {
          fail(`SPARK_POSTER_COPY: missing key "${sid}"`);
          continue;
        }
        if (
          checkCopyEntry(
            `spark[${sid}]`,
            SPARK_POSTER_COPY[sid],
            validArtIds,
            artCounts,
            seenHooksEn,
            seenHooksBm,
            leakMatchers
          )
        ) {
          okCount++;
        }
      }
      if (okCount === 24) pass('All 24 SPARK_POSTER_COPY entries passed rubric checks');
    }

    // Wisdom: 13 keys matching all SACRED_WISDOM ids
    if (WISDOM_POSTER_COPY && typeof WISDOM_POSTER_COPY === 'object') {
      const expectedWisdomIds = (SACRED_WISDOM || []).map((w) => w.id);
      const keys = Object.keys(WISDOM_POSTER_COPY);
      if (keys.length !== 13 || expectedWisdomIds.length !== 13) {
        fail(`WISDOM_POSTER_COPY: expected 13 keys (SACRED_WISDOM=${expectedWisdomIds.length}), got ${keys.length}`);
      } else {
        pass('WISDOM_POSTER_COPY has 13 keys');
      }
      let okCount = 0;
      for (const wid of expectedWisdomIds) {
        if (!(wid in WISDOM_POSTER_COPY)) {
          fail(`WISDOM_POSTER_COPY: missing key "${wid}"`);
          continue;
        }
        if (
          checkCopyEntry(
            `wisdom[${wid}]`,
            WISDOM_POSTER_COPY[wid],
            validArtIds,
            artCounts,
            seenHooksEn,
            seenHooksBm,
            leakMatchers
          )
        ) {
          okCount++;
        }
      }
      for (const k of keys) {
        if (!expectedWisdomIds.includes(k)) fail(`WISDOM_POSTER_COPY: unexpected key "${k}"`);
      }
      if (okCount === expectedWisdomIds.length && expectedWisdomIds.length === 13) {
        pass('All 13 WISDOM_POSTER_COPY entries passed rubric checks');
      }
    }

    // Playbooks: 18 keys matching all CRISIS_PLAYBOOKS ids
    if (PLAYBOOK_POSTER_COPY && typeof PLAYBOOK_POSTER_COPY === 'object') {
      const expectedPbIds = (CRISIS_PLAYBOOKS || []).map((p) => p.id);
      const keys = Object.keys(PLAYBOOK_POSTER_COPY);
      if (keys.length !== 18 || expectedPbIds.length !== 18) {
        fail(`PLAYBOOK_POSTER_COPY: expected 18 keys (CRISIS_PLAYBOOKS=${expectedPbIds.length}), got ${keys.length}`);
      } else {
        pass('PLAYBOOK_POSTER_COPY has 18 keys');
      }
      let okCount = 0;
      for (const pid of expectedPbIds) {
        if (!(pid in PLAYBOOK_POSTER_COPY)) {
          fail(`PLAYBOOK_POSTER_COPY: missing key "${pid}"`);
          continue;
        }
        if (
          checkCopyEntry(
            `playbook[${pid}]`,
            PLAYBOOK_POSTER_COPY[pid],
            validArtIds,
            artCounts,
            seenHooksEn,
            seenHooksBm,
            leakMatchers
          )
        ) {
          okCount++;
        }
      }
      for (const k of keys) {
        if (!expectedPbIds.includes(k)) fail(`PLAYBOOK_POSTER_COPY: unexpected key "${k}"`);
      }
      if (okCount === expectedPbIds.length && expectedPbIds.length === 18) {
        pass('All 18 PLAYBOOK_POSTER_COPY entries passed rubric checks');
      }

      // Anchor check for Playbook tantrums-meltdowns
      const pbT = PLAYBOOK_POSTER_COPY['tantrums-meltdowns'];
      if (pbT) {
        const pbOk =
          pbT.hook?.en === ANCHORS.playbookTantrums.hookEn &&
          pbT.hook?.bm === ANCHORS.playbookTantrums.hookBm;
        if (pbOk) pass('Playbook tantrums-meltdowns verbatim hook anchor matches');
        else {
          fail(
            `Playbook tantrums-meltdowns hook anchor mismatch:\n  hook.en: ${JSON.stringify(pbT.hook?.en)}\n  hook.bm: ${JSON.stringify(pbT.hook?.bm)}`
          );
        }
      }
    }

    // Hook uniqueness summary
    if (seenHooksEn.size === 105 && seenHooksBm.size === 105) {
      pass('All 105 EN hooks and all 105 BM hooks are unique');
    } else if (BOOK_POSTER_COPY && SPARK_POSTER_COPY && WISDOM_POSTER_COPY && PLAYBOOK_POSTER_COPY) {
      warn(`Unique hook counts: EN=${seenHooksEn.size}/105, BM=${seenHooksBm.size}/105`);
    }

    // artId distribution (max 9 uses each)
    console.log('\nArt ID distribution across loaded posters:');
    let artDistOk = true;
    const distRows = [];
    for (const [id, count] of artCounts.entries()) {
      distRows.push(`  ${id.padEnd(26)} ${count}`);
      if (count > 9) {
        fail(`artId "${id}" used ${count} times (> max 9)`);
        artDistOk = false;
      }
    }
    console.log(distRows.join('\n'));
    if (artDistOk && seenHooksEn.size > 0) {
      pass('All artId usages are <= 9');
    }

    // POSTER_ART map check (if exists)
    if (fs.existsSync(path.join(SRC_DIR, 'data/posterArt.ts'))) {
      const posterArtMod = await vite.ssrLoadModule('/src/data/posterArt.ts');
      const POSTER_ART = posterArtMod.POSTER_ART;
      if (!POSTER_ART || typeof POSTER_ART !== 'object') {
        fail('src/data/posterArt.ts: missing POSTER_ART export');
      } else {
        let mapOk = true;
        for (const id of POSTER_ART_IDS) {
          const item = POSTER_ART[id];
          if (!item || item.src !== `/media/poster-art/${id}.jpg` || !['light', 'dark'].includes(item.tone)) {
            fail(`POSTER_ART["${id}"]: invalid entry ${JSON.stringify(item)}`);
            mapOk = false;
          }
          if (typeof item?.focusY !== 'number' || item.focusY < 0 || item.focusY > 1) {
            fail(`POSTER_ART["${id}"].focusY: expected number 0..1, got ${JSON.stringify(item?.focusY)}`);
            mapOk = false;
          }
        }
        if (mapOk) pass('POSTER_ART has all 20 valid entries');
      }
    } else if (!DATA_ONLY) {
      fail('Missing src/data/posterArt.ts');
    } else {
      warn('Skipping missing src/data/posterArt.ts (--data-only)');
    }

    // Art JPEG files on disk (skip failing in --data-only)
    if (DATA_ONLY) {
      console.log('\n--- 3. Art File Checks (skipped in --data-only) ---');
      warn('Art JPEG checks skipped due to --data-only');
    } else {
      console.log('\n--- 3. Art File Checks (20 JPEGs, 80-650 KB, >=1080x1920) ---');
      let artFilesOk = 0;
      for (const id of POSTER_ART_IDS) {
        const filePath = path.join(POSTER_ART_DIR, `${id}.jpg`);
        if (!fs.existsSync(filePath)) {
          fail(`Missing art file: public/media/poster-art/${id}.jpg`);
          continue;
        }
        const bytes = fs.statSync(filePath).size;
        const kb = bytes / 1024;
        const dims = parseJpegDimensions(filePath);
        let ok = true;
        if (kb < 80 || kb > 650) {
          fail(`Art ${id}.jpg size ${kb.toFixed(1)} KB out of range [80, 650] KB`);
          ok = false;
        }
        if (!dims) {
          fail(`Art ${id}.jpg: could not parse JPEG SOF0/SOF2 dimensions`);
          ok = false;
        } else if (dims.width < 1080 || dims.height < 1920) {
          fail(`Art ${id}.jpg: dimensions ${dims.width}x${dims.height} < 1080x1920 (${dims.marker})`);
          ok = false;
        }
        if (ok) {
          artFilesOk++;
        }
      }
      if (artFilesOk === POSTER_ART_IDS.length) {
        pass(`All ${artFilesOk} art JPEGs exist, 80-650 KB, >= 1080x1920`);
      } else {
        console.log(`Art JPEGs passing: ${artFilesOk}/${POSTER_ART_IDS.length}`);
      }
    }
  } finally {
    await vite.close();
  }
}

function findChromiumExecutable(chromium) {
  try {
    const defaultPath = chromium.executablePath();
    if (defaultPath && fs.existsSync(defaultPath)) return defaultPath;
  } catch {
    // fallback below
  }
  const roots = [
    process.env.PLAYWRIGHT_BROWSERS_PATH,
    process.env.LOCALAPPDATA ? path.join(process.env.LOCALAPPDATA, 'ms-playwright') : null,
    'D:/AntigravityStorage/caches/ms-playwright',
  ].filter(Boolean);

  for (const root of roots) {
    if (!fs.existsSync(root)) continue;
    const dirs = fs.readdirSync(root, { withFileTypes: true }).filter((d) => d.isDirectory());
    for (const d of dirs) {
      if (d.name.startsWith('chromium_headless_shell-')) {
        const candidate = path.join(root, d.name, 'chrome-headless-shell-win64', 'chrome-headless-shell.exe');
        if (fs.existsSync(candidate)) return candidate;
      }
    }
    for (const d of dirs) {
      if (d.name.startsWith('chromium-')) {
        const candidate = path.join(root, d.name, 'chrome-win64', 'chrome.exe');
        if (fs.existsSync(candidate)) return candidate;
      }
    }
  }
  return undefined;
}

async function waitForServer(url, timeoutMs = 25000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Timed out waiting for Vite server at ${url}`);
}

function killProcessTree(proc) {
  if (!proc || proc.killed || proc.exitCode !== null) return;
  try {
    if (process.platform === 'win32' && proc.pid) {
      spawnSync('taskkill', ['/pid', String(proc.pid), '/T', '/F'], { stdio: 'ignore' });
    } else {
      proc.kill('SIGTERM');
    }
  } catch {
    try {
      proc.kill();
    } catch {
      // ignore
    }
  }
}

async function runRenderChecks() {
  console.log('\n--- 4. Render & Layout Checks (Playwright, 420 layouts + 16 sample PNGs) ---');
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const { chromium } = await import('playwright');
  const executablePath = findChromiumExecutable(chromium);

  const viteProc = spawn('npx', ['vite', '--port', String(PORT), '--strictPort', '--host', '127.0.0.1'], {
    cwd: ROOT,
    env: {
      ...process.env,
      NODE_OPTIONS: process.env.NODE_OPTIONS || '--max-old-space-size=2048',
    },
    stdio: 'pipe',
    shell: true,
  });

  let viteStderr = '';
  viteProc.stderr?.on('data', (chunk) => {
    viteStderr += chunk.toString();
  });

  let browser;
  try {
    await waitForServer(BASE_URL, 30000);
    pass(`Vite dev server ready at ${BASE_URL}`);

    browser = await chromium.launch({
      headless: true,
      ...(executablePath ? { executablePath } : {}),
    });
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();

    const pageErrors = [];
    const consoleErrors = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);

    // Measure all 105 x 2 aspects x 2 langs = 420 layouts
    const result = await page.evaluate(async () => {
      const [
        booksMod,
        sparksMod,
        wisdomMod,
        playbooksMod,
        posterCopyMod,
        posterCanvasMod,
      ] = await Promise.all([
        import('/src/data/books/index.ts'),
        import('/src/data/insightSparks.ts'),
        import('/src/data/sacredWisdom.ts'),
        import('/src/data/playbooks.ts'),
        import('/src/data/sharePosterCopy.ts'),
        import('/src/utils/posterCanvas.ts'),
      ]);

      const { ALL_BOOKS } = booksMod;
      const { INSIGHT_SPARKS } = sparksMod;
      const { SACRED_WISDOM } = wisdomMod;
      const { CRISIS_PLAYBOOKS } = playbooksMod;
      const {
        buildBookPoster,
        buildSparkPoster,
        buildWisdomPoster,
        buildPlaybookPoster,
      } = posterCopyMod;
      const { measurePosterLayout, renderPosterToDataUrl } = posterCanvasMod;

      const allPayloads = [
        ...ALL_BOOKS.map((b) => ({ key: `book-${b.number}`, kind: 'book', payload: buildBookPoster(b) })),
        ...INSIGHT_SPARKS.map((s) => ({ key: s.id, kind: 'spark', payload: buildSparkPoster(s) })),
        ...SACRED_WISDOM.map((w) => ({ key: `wisdom-${w.id}`, kind: 'wisdom', payload: buildWisdomPoster(w) })),
        ...CRISIS_PLAYBOOKS.map((p) => ({ key: `playbook-${p.id}`, kind: 'playbook', payload: buildPlaybookPoster(p) })),
      ];

      const aspects = ['feed-4x5', 'story-9x16'];
      const langs = ['en', 'bm'];
      const overflowList = [];
      let totalMeasured = 0;
      let arabicShownCount = 0;
      let arabicSkippedCount = 0;

      for (const item of allPayloads) {
        for (const aspect of aspects) {
          for (const lang of langs) {
            const backdropId = item.payload.defaultBackdrop || 'courtyard-linen';
            const layout = await measurePosterLayout(item.payload, { lang, aspect, backdropId });
            totalMeasured++;
            if (item.kind === 'wisdom') {
              if (layout.arabicShown) arabicShownCount++;
              else arabicSkippedCount++;
            }
            if (layout.overflow) {
              overflowList.push({
                key: item.key,
                kind: item.kind,
                aspect,
                lang,
                hookFontSize: layout.hookFontSize,
                hookLines: layout.hookLines.length,
                lineLines: layout.lineLines.length,
                textTop: Math.round(layout.textTop),
                arabicShown: layout.arabicShown,
                hook: item.payload.hook[lang],
              });
            }
          }
        }
      }

      // Render 16 sample PNGs across all 4 kinds, 4 moods, 2 aspects, 2 langs
      const byKey = new Map(allPayloads.map((p) => [p.key, p]));
      const pick = (k) => byKey.get(k)?.payload;
      const sampleSpecs = [
        // 4 Books
        { name: '01-book1-feed-en-linen.png', payload: pick('book-1'), lang: 'en', aspect: 'feed-4x5', backdropId: 'courtyard-linen' },
        { name: '02-book1-story-bm-lantern.png', payload: pick('book-1'), lang: 'bm', aspect: 'story-9x16', backdropId: 'evening-lantern' },
        { name: '03-book42-feed-en-olive.png', payload: pick('book-42'), lang: 'en', aspect: 'feed-4x5', backdropId: 'botanical-olive' },
        { name: '04-book15-story-bm-mist.png', payload: pick('book-15'), lang: 'bm', aspect: 'story-9x16', backdropId: 'dawn-mist' },
        // 4 Sparks
        { name: '05-spark01-feed-en-linen.png', payload: pick('spark-01'), lang: 'en', aspect: 'feed-4x5', backdropId: 'courtyard-linen' },
        { name: '06-spark08-story-bm-olive.png', payload: pick('spark-08'), lang: 'bm', aspect: 'story-9x16', backdropId: 'botanical-olive' },
        { name: '07-spark16-feed-bm-mist.png', payload: pick('spark-16'), lang: 'bm', aspect: 'feed-4x5', backdropId: 'dawn-mist' },
        { name: '08-spark24-story-en-lantern.png', payload: pick('spark-24'), lang: 'en', aspect: 'story-9x16', backdropId: 'evening-lantern' },
        // 4 Wisdom
        { name: '09-wisdom-25-74-feed-en-olive.png', payload: pick('wisdom-quran-25-74'), lang: 'en', aspect: 'feed-4x5', backdropId: 'botanical-olive' },
        { name: '10-wisdom-25-74-story-bm-lantern.png', payload: pick('wisdom-quran-25-74'), lang: 'bm', aspect: 'story-9x16', backdropId: 'evening-lantern' },
        { name: '11-wisdom-bukhari-5997-feed-bm-mist.png', payload: pick('wisdom-prophetic-mercy-bukhari-5997'), lang: 'bm', aspect: 'feed-4x5', backdropId: 'dawn-mist' },
        { name: '12-wisdom-39-53-story-en-linen.png', payload: pick('wisdom-quran-39-53-mercy-taubah'), lang: 'en', aspect: 'story-9x16', backdropId: 'courtyard-linen' },
        // 4 Playbooks
        { name: '13-pb-tantrums-feed-en-lantern.png', payload: pick('playbook-tantrums-meltdowns'), lang: 'en', aspect: 'feed-4x5', backdropId: 'evening-lantern' },
        { name: '14-pb-tantrums-story-bm-linen.png', payload: pick('playbook-tantrums-meltdowns'), lang: 'bm', aspect: 'story-9x16', backdropId: 'courtyard-linen' },
        { name: '15-pb-explosive-feed-bm-olive.png', payload: pick(allPayloads.find((x) => x.kind === 'playbook' && x.key !== 'playbook-tantrums-meltdowns')?.key || 'playbook-tantrums-meltdowns'), lang: 'bm', aspect: 'feed-4x5', backdropId: 'botanical-olive' },
        { name: '16-pb-last-story-en-mist.png', payload: pick(allPayloads.filter((x) => x.kind === 'playbook').at(-1)?.key || 'playbook-tantrums-meltdowns'), lang: 'en', aspect: 'story-9x16', backdropId: 'dawn-mist' },
      ];

      const samples = [];
      for (const s of sampleSpecs) {
        if (!s.payload) continue;
        const dataUrl = await renderPosterToDataUrl(s.payload, {
          lang: s.lang,
          aspect: s.aspect,
          backdropId: s.backdropId,
        });
        samples.push({ name: s.name, dataUrl, aspect: s.aspect, lang: s.lang, mood: s.backdropId });
      }

      return {
        payloadCount: allPayloads.length,
        totalMeasured,
        overflowList,
        arabicShownCount,
        arabicSkippedCount,
        samples,
      };
    });

    if (result.payloadCount !== 105) {
      fail(`Expected 105 total payloads in browser, got ${result.payloadCount}`);
    } else {
      pass(`Loaded all 105 poster payloads in browser`);
    }

    if (result.totalMeasured !== 420) {
      fail(`Expected 420 measured layouts, got ${result.totalMeasured}`);
    } else {
      pass(`Measured all 420 layouts (105 × 2 aspects × 2 langs)`);
    }

    if (result.overflowList.length > 0) {
      fail(`${result.overflowList.length} layouts reported overflow === true`);
      for (const ov of result.overflowList.slice(0, 30)) {
        console.error(
          `  OVERFLOW: ${ov.key} [${ov.aspect}/${ov.lang}] hook=${ov.hookFontSize}px/${ov.hookLines}L line=${ov.lineLines}L textTop=${ov.textTop} arabic=${ov.arabicShown} "${ov.hook}"`
        );
      }
      if (result.overflowList.length > 30) {
        console.error(`  ... and ${result.overflowList.length - 30} more`);
      }
    } else {
      pass('Zero layout overflows across all 420 poster renders');
    }

    console.log(
      `Wisdom Arabic blocks: ${result.arabicShownCount} shown, ${result.arabicSkippedCount} skipped (of 52 wisdom layouts)`
    );

    // Save 16 sample PNGs
    let saved = 0;
    for (const s of result.samples) {
      const base64 = s.dataUrl.replace(/^data:image\/png;base64,/, '');
      const buf = Buffer.from(base64, 'base64');
      fs.writeFileSync(path.join(OUT_DIR, s.name), buf);
      saved++;
    }
    if (saved === 16) {
      pass(`Saved 16 sample PNGs to ${OUT_DIR}`);
    } else {
      fail(`Expected 16 sample PNGs, saved ${saved}`);
    }

    if (pageErrors.length) {
      fail(`Browser pageerrors: ${pageErrors.join(' | ')}`);
    } else {
      pass('Zero browser pageerrors');
    }
    if (consoleErrors.length) {
      warn(`Browser console errors (${consoleErrors.length}): ${consoleErrors.slice(0, 5).join(' | ')}`);
    }
  } catch (err) {
    fail(`Playwright render check failed: ${err?.message || err}${viteStderr ? `\nVite stderr: ${viteStderr.slice(-500)}` : ''}`);
  } finally {
    if (browser) {
      try {
        await browser.close();
      } catch {
        // ignore
      }
    }
    killProcessTree(viteProc);
  }
}

async function main() {
  console.log(`=== verify-posters.mjs (${DATA_ONLY ? 'DATA-ONLY' : 'FULL'}) ===`);
  checkStaticFiles();
  await runDataAndArtChecks();
  if (!DATA_ONLY) {
    await runRenderChecks();
  } else {
    console.log('\n--- 4. Render & Layout Checks (skipped in --data-only) ---');
  }

  console.log(`\n=== SUMMARY: ${passCount} PASS, ${failCount} FAIL, ${warnCount} WARN ===`);
  if (failCount > 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('Fatal error in verify-posters.mjs:', err);
  process.exit(1);
});
