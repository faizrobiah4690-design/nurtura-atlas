import fs from 'node:fs';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const ART_DIR = path.join(PUBLIC_DIR, 'media', 'micro-habits', 'art');
const INFOGRAPHICS_DIR = path.join(PUBLIC_DIR, 'media', 'micro-habits', 'infographics');
const OUT_DIR = 'D:\\AntigravityStorage\\scratch\\quick-guide-qc';

const args = new Set(process.argv.slice(2));
const DATA_ONLY = args.has('--data-only');

const PORT = 5176;
const BASE_URL = `http://127.0.0.1:${PORT}`;

const EXPECTED_ART_IDS = [
  'eye-level-touch',
  'whisper-reset',
  'impatience-anxiety',
  'validate-desire-not-whine',
  'two-minute-transition',
  'visual-routine-wheel',
  'say-what-to-do',
  'calm-no-no-lecture',
  'nine-minute-anchors',
  'usefulness-real-skill',
  'roughhouse-emotional-toolbox',
  'silent-bedtime-repair',
];

const EXPECTED_INFOGRAPHIC_IDS = [
  'infographic-01-teori-9-minit',
  'infographic-02-ketidaksabaran-kerisauan',
  'infographic-03-roda-rutin-anak',
  'infographic-04-langkah-tenang-karenah',
  'infographic-05-rasa-berguna',
  'infographic-06-tukar-ayat-jangan',
];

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
const RAW_HEX_REGEX =
  /(?<![&\w])#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})(?![0-9a-fA-F\w-])/g;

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
      const height = buf.readUInt16BE(offset + 3);
      const width = buf.readUInt16BE(offset + 5);
      return { width, height, marker: `SOF${marker - 0xc0}` };
    }
    offset += segLen;
  }
  return null;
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

function checkStaticHygiene() {
  console.log('\n--- 1. Static Hygiene Checks (Quick Guide files) ---');
  const filesToCheck = [
    'src/data/microHabits.ts',
    'src/utils/microPosterCanvas.ts',
    'src/components/MicroPosterModal.tsx',
    'src/pages/QuickGuidePage.tsx',
  ];

  let fileErrs = 0;
  let checked = 0;
  for (const rel of filesToCheck) {
    const abs = path.join(ROOT, rel);
    if (!fs.existsSync(abs)) {
      fail(`Missing expected file: ${rel}`);
      fileErrs++;
      continue;
    }
    checked++;
    const content = fs.readFileSync(abs, 'utf8');
    const lines = content.split(/\r?\n/);

    const emHits = [];
    const enHits = [];
    const abiHits = [];
    const indoHits = [];
    const hexHits = [];
    const transHits = [];
    const vwHits = [];

    lines.forEach((line, idx) => {
      const ln = idx + 1;
      if (line.includes('\u2014')) emHits.push(ln);
      if (line.includes('\u2013')) enHits.push(ln);
      if (/\b100vw\b/i.test(line)) vwHits.push(ln);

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
    if (vwHits.length) {
      fail(`${rel}: 100vw found at lines ${vwHits.slice(0, 10).join(', ')}`);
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

  if (fileErrs === 0 && checked === filesToCheck.length) {
    pass(`Static hygiene clean across all ${checked} Quick Guide source files`);
  }
}

function checkAssets() {
  console.log('\n--- 2. Asset Integrity Checks (18 Nano Banana 3 JPEGs) ---');

  let artOk = 0;
  for (const id of EXPECTED_ART_IDS) {
    const filePath = path.join(ART_DIR, `${id}.jpg`);
    if (!fs.existsSync(filePath)) {
      fail(`Missing illustration: public/media/micro-habits/art/${id}.jpg`);
      continue;
    }
    const kb = fs.statSync(filePath).size / 1024;
    const soiOk = isJpegSoiValid(filePath);
    const dims = parseJpegDimensions(filePath);
    let ok = true;

    if (!soiOk) {
      fail(`Illustration ${id}.jpg: invalid JPEG SOI (expected 0xFF 0xD8)`);
      ok = false;
    }
    if (kb < 40 || kb > 950) {
      fail(`Illustration ${id}.jpg: size ${kb.toFixed(1)} KB out of range [40, 950] KB`);
      ok = false;
    }
    if (!dims) {
      fail(`Illustration ${id}.jpg: could not parse JPEG SOF dimensions`);
      ok = false;
    } else if (dims.width < 900 || dims.height < 650) {
      fail(`Illustration ${id}.jpg: dimensions ${dims.width}x${dims.height} < 900x650 (${dims.marker})`);
      ok = false;
    }
    if (ok) artOk++;
  }
  if (artOk === EXPECTED_ART_IDS.length) {
    pass(`All ${artOk} micro-habit illustrations valid JPEG, >=900x650, 40-950 KB`);
  } else {
    console.log(`Illustrations passing: ${artOk}/${EXPECTED_ART_IDS.length}`);
  }

  let infoOk = 0;
  for (const id of EXPECTED_INFOGRAPHIC_IDS) {
    const filePath = path.join(INFOGRAPHICS_DIR, `${id}.jpg`);
    if (!fs.existsSync(filePath)) {
      fail(`Missing infographic: public/media/micro-habits/infographics/${id}.jpg`);
      continue;
    }
    const kb = fs.statSync(filePath).size / 1024;
    const soiOk = isJpegSoiValid(filePath);
    const dims = parseJpegDimensions(filePath);
    let ok = true;

    if (!soiOk) {
      fail(`Infographic ${id}.jpg: invalid JPEG SOI (expected 0xFF 0xD8)`);
      ok = false;
    }
    if (kb < 100 || kb > 2048) {
      fail(`Infographic ${id}.jpg: size ${kb.toFixed(1)} KB out of range [100, 2048] KB`);
      ok = false;
    }
    if (!dims) {
      fail(`Infographic ${id}.jpg: could not parse JPEG SOF dimensions`);
      ok = false;
    } else {
      const ratio = dims.width / dims.height;
      const targetRatio = 4 / 5;
      if (dims.width < 1080 || dims.height < 1350) {
        fail(`Infographic ${id}.jpg: dimensions ${dims.width}x${dims.height} < 1080x1350 (${dims.marker})`);
        ok = false;
      }
      if (Math.abs(ratio - targetRatio) > 0.06) {
        fail(`Infographic ${id}.jpg: aspect ratio ${ratio.toFixed(3)} out of 4:5 +/- 0.06 (${dims.width}x${dims.height})`);
        ok = false;
      }
    }
    if (ok) infoOk++;
  }
  if (infoOk === EXPECTED_INFOGRAPHIC_IDS.length) {
    pass(`All ${infoOk} flagship infographics valid JPEG, >=1080x1350, ~4:5, 100-2048 KB`);
  } else {
    console.log(`Infographics passing: ${infoOk}/${EXPECTED_INFOGRAPHIC_IDS.length}`);
  }
}

async function checkDataIntegrity() {
  console.log('\n--- 3. Data Integrity Checks (vite ssrLoadModule) ---');
  const { createServer } = await import('vite');
  const vite = await createServer({
    root: ROOT,
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'silent',
  });

  try {
    const microMod = await vite.ssrLoadModule('/src/data/microHabits.ts');
    const { CRISIS_PLAYBOOKS } = await vite.ssrLoadModule('/src/data/playbooks.ts');
    const { ALL_BOOKS } = await vite.ssrLoadModule('/src/data/books/index.ts');

    const {
      MICRO_HABITS,
      FLAGSHIP_INFOGRAPHICS,
      KARENAH_QUICK_PROMPTS,
      MICRO_HABIT_CATEGORIES,
    } = microMod;

    if (!Array.isArray(MICRO_HABITS) || MICRO_HABITS.length !== 12) {
      fail(`MICRO_HABITS: expected 12, got ${MICRO_HABITS?.length}`);
    } else {
      pass('MICRO_HABITS has 12 entries');
    }

    if (!Array.isArray(FLAGSHIP_INFOGRAPHICS) || FLAGSHIP_INFOGRAPHICS.length !== 6) {
      fail(`FLAGSHIP_INFOGRAPHICS: expected 6, got ${FLAGSHIP_INFOGRAPHICS?.length}`);
    } else {
      pass('FLAGSHIP_INFOGRAPHICS has 6 entries');
    }

    if (!Array.isArray(KARENAH_QUICK_PROMPTS) || KARENAH_QUICK_PROMPTS.length !== 6) {
      fail(`KARENAH_QUICK_PROMPTS: expected 6, got ${KARENAH_QUICK_PROMPTS?.length}`);
    } else {
      pass('KARENAH_QUICK_PROMPTS has 6 entries');
    }

    if (!Array.isArray(MICRO_HABIT_CATEGORIES) || MICRO_HABIT_CATEGORIES.length !== 3) {
      fail(`MICRO_HABIT_CATEGORIES: expected 3, got ${MICRO_HABIT_CATEGORIES?.length}`);
    } else {
      pass('MICRO_HABIT_CATEGORIES has 3 entries');
    }

    const validPlaybookIds = new Set((CRISIS_PLAYBOOKS || []).map((p) => p.id));
    const validBookNums = new Set((ALL_BOOKS || []).map((b) => b.number));
    const validHabitIds = new Set((MICRO_HABITS || []).map((h) => h.id));

    let habitChecksOk = 0;
    for (const h of MICRO_HABITS || []) {
      let ok = true;
      if (!Array.isArray(h.relatedBookNumbers) || h.relatedBookNumbers.length === 0) {
        fail(`habit[${h.id}].relatedBookNumbers: expected non-empty array`);
        ok = false;
      } else {
        for (const n of h.relatedBookNumbers) {
          if (!Number.isInteger(n) || n < 1 || n > 50 || !validBookNums.has(n)) {
            fail(`habit[${h.id}].relatedBookNumbers: invalid book number ${JSON.stringify(n)}`);
            ok = false;
          }
        }
      }

      if (!validPlaybookIds.has(h.relatedPlaybookId)) {
        fail(`habit[${h.id}].relatedPlaybookId: "${h.relatedPlaybookId}" not found in CRISIS_PLAYBOOKS`);
        ok = false;
      }

      for (const lang of ['en', 'bm']) {
        const headline = String(h.posterHeadline?.[lang] || '');
        const accent = String(h.posterAccentWord?.[lang] || '');
        if (!headline || !accent) {
          fail(`habit[${h.id}].posterHeadline/posterAccentWord.${lang}: empty`);
          ok = false;
        } else if (!headline.toLowerCase().includes(accent.toLowerCase())) {
          fail(`habit[${h.id}].posterAccentWord.${lang} "${accent}" is not a substring of posterHeadline.${lang} "${headline}"`);
          ok = false;
        }
      }

      const artDiskPath = path.join(PUBLIC_DIR, String(h.artSrc || '').replace(/^\/+/, ''));
      if (!h.artSrc || !fs.existsSync(artDiskPath)) {
        fail(`habit[${h.id}].artSrc: "${h.artSrc}" does not exist on disk`);
        ok = false;
      }

      if (ok) habitChecksOk++;
    }
    if (habitChecksOk === 12) {
      pass('All 12 MICRO_HABITS passed book, playbook, accent substring, and artSrc checks');
    }

    let infoChecksOk = 0;
    for (const p of FLAGSHIP_INFOGRAPHICS || []) {
      let ok = true;
      const diskPath = path.join(PUBLIC_DIR, String(p.imageSrc || '').replace(/^\/+/, ''));
      if (!p.imageSrc || !fs.existsSync(diskPath)) {
        fail(`infographic[${p.id}].imageSrc: "${p.imageSrc}" does not exist on disk`);
        ok = false;
      }
      if (!validHabitIds.has(p.relatedHabitId)) {
        fail(`infographic[${p.id}].relatedHabitId: "${p.relatedHabitId}" not found in MICRO_HABITS`);
        ok = false;
      }
      if (ok) infoChecksOk++;
    }
    if (infoChecksOk === 6) {
      pass('All 6 FLAGSHIP_INFOGRAPHICS passed imageSrc and relatedHabitId checks');
    }

    let promptChecksOk = 0;
    for (const q of KARENAH_QUICK_PROMPTS || []) {
      if (!validHabitIds.has(q.habitId)) {
        fail(`quickPrompt[${q.id}].habitId: "${q.habitId}" not found in MICRO_HABITS`);
      } else {
        promptChecksOk++;
      }
    }
    if (promptChecksOk === 6) {
      pass('All 6 KARENAH_QUICK_PROMPTS map to valid MICRO_HABITS');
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
  throw new Error(`Timed out waiting for preview server at ${url}`);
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

async function ensureImagesDecoded(page, selector) {
  await page.evaluate(async (sel) => {
    const imgs = Array.from(document.querySelectorAll(sel));
    for (const img of imgs) {
      img.scrollIntoView({ block: 'center', behavior: 'instant' });
      if (!img.complete) {
        await new Promise((resolve) => {
          const done = () => resolve();
          img.addEventListener('load', done, { once: true });
          img.addEventListener('error', done, { once: true });
          setTimeout(done, 5000);
        });
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, selector);

  return page.evaluate((sel) => {
    const imgs = Array.from(document.querySelectorAll(sel));
    return imgs.map((img) => ({
      src: img.getAttribute('src') || '',
      complete: img.complete,
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight,
    }));
  }, selector);
}

async function setLang(page, targetLang) {
  const expectedDocLang = targetLang === 'bm' ? 'ms' : 'en';
  const current = await page.evaluate(() => document.documentElement.lang);
  if (current === expectedDocLang) return;
  const btn = page.locator(
    targetLang === 'bm'
      ? 'header button[aria-label*="Bahasa Melayu"]'
      : 'header button[aria-label*="English"]'
  ).first();
  await btn.click();
  await page.waitForFunction((exp) => document.documentElement.lang === exp, expectedDocLang, { timeout: 5000 });
}

async function setTheme(page, targetTheme) {
  const isEvening = await page.evaluate(() => document.documentElement.getAttribute('data-theme') === 'evening');
  const wantEvening = targetTheme === 'evening';
  if (isEvening === wantEvening) return;
  const btn = page.locator(
    wantEvening
      ? 'header button[aria-label*="Evening"], header button[aria-label*="Mod Malam"], header button[aria-label*="Malam"]'
      : 'header button[aria-label*="Daylight"], header button[aria-label*="Mod Siang"], header button[aria-label*="Siang"]'
  ).first();
  await btn.click();
  await page.waitForFunction(
    (exp) => (document.documentElement.getAttribute('data-theme') === 'evening') === exp,
    wantEvening,
    { timeout: 5000 }
  );
  await page.waitForTimeout(150);
}

function saveDataUrlPng(dataUrl, fileName) {
  const base64 = dataUrl.replace(/^data:image\/png;base64,/, '');
  const outPath = path.join(OUT_DIR, fileName);
  fs.writeFileSync(outPath, Buffer.from(base64, 'base64'));
  return outPath;
}

async function runAxeAudit(page, AxeBuilder, label) {
  const axeRes = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  const bad = axeRes.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious');
  if (bad.length > 0) {
    for (const v of bad) {
      const sampleNodes = v.nodes
        .slice(0, 3)
        .map((n) => `${n.target.join(' ')} :: ${n.failureSummary}`)
        .join(' | ');
      fail(`${label} axe [${v.impact}] ${v.id}: ${v.help} -> ${sampleNodes}`);
    }
  } else {
    pass(`${label}: 0 critical/serious axe WCAG 2.2 AA violations`);
  }
}

async function runPlaywrightAudit() {
  console.log('\n--- 4. Live 1-Tab Playwright + axe-core Audit (port 5176) ---');
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const { chromium } = await import('playwright');
  const { default: AxeBuilder } = await import('@axe-core/playwright');
  const executablePath = findChromiumExecutable(chromium);

  const previewProc = spawn(
    'npx',
    ['vite', 'preview', '--port', String(PORT), '--strictPort', '--host', '127.0.0.1'],
    {
      cwd: ROOT,
      env: {
        ...process.env,
        NODE_OPTIONS: process.env.NODE_OPTIONS || '--max-old-space-size=2048',
      },
      stdio: 'pipe',
      shell: true,
    }
  );

  let previewStderr = '';
  previewProc.stderr?.on('data', (chunk) => {
    previewStderr += chunk.toString();
  });

  let browser;
  try {
    await waitForServer(BASE_URL, 25000);
    pass(`Preview server ready at ${BASE_URL}`);

    browser = await chromium.launch({
      headless: true,
      ...(executablePath ? { executablePath } : {}),
    });
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();

    const consoleErrors = [];
    const pageErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => pageErrors.push(String(err)));

    // 4a. /quick-guide (Daylight, BM, 1440x900)
    await page.goto(`${BASE_URL}/quick-guide`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await setLang(page, 'bm');
    await setTheme(page, 'daylight');
    await page.waitForSelector('[data-quick-guide-grid]', { timeout: 10000 });

    const habitCardCount = await page.locator('[data-quick-guide-grid] article').count();
    if (habitCardCount !== 12) {
      fail(`/quick-guide: expected 12 habit cards in [data-quick-guide-grid], got ${habitCardCount}`);
    } else {
      pass('/quick-guide: 12 habit cards rendered in [data-quick-guide-grid]');
    }

    const habitImgs = await ensureImagesDecoded(page, '[data-quick-guide-grid] article img');
    const brokenHabitImgs = habitImgs.filter((i) => !i.complete || i.naturalWidth <= 0);
    if (habitImgs.length !== 12 || brokenHabitImgs.length > 0) {
      fail(`/quick-guide: expected 12 loaded illustrations, got ${habitImgs.length} (${brokenHabitImgs.length} broken: ${JSON.stringify(brokenHabitImgs.slice(0, 3))})`);
    } else {
      pass('/quick-guide: all 12 Nano Banana 3 illustrations loaded (naturalWidth > 0)');
    }

    await page.waitForTimeout(200);
    await page.screenshot({
      path: path.join(OUT_DIR, 'desktop-quick-guide-daylight-bm.png'),
      fullPage: false,
    });
    pass('Saved desktop-quick-guide-daylight-bm.png');

    await runAxeAudit(page, AxeBuilder, '/quick-guide (Daylight, BM)');

    // 4b. Instant Karenah Matcher click + Category tab filter
    const matcherBtn = page.locator('section button').filter({ hasText: /mengamuk|berhenti main|merengek|dengar|kelam-kabut|pendiam|meltdown/i }).first();
    if ((await matcherBtn.count()) > 0) {
      await matcherBtn.click();
      await page.waitForTimeout(250);
      const expandedOrScrolled = await page.evaluate(() => {
        const articles = Array.from(document.querySelectorAll('[data-quick-guide-grid] article'));
        return articles.some((a) => {
          const btn = a.querySelector('button[aria-expanded="true"]');
          return Boolean(btn);
        });
      });
      if (expandedOrScrolled) {
        pass('Instant Karenah Matcher click expanded target habit card');
      } else {
        warn('Instant Karenah Matcher clicked, but no article button showed aria-expanded="true"');
      }
    } else {
      fail('Instant Karenah Matcher quick-prompt button not found on /quick-guide');
    }

    const calmTabBtn = page.locator('button[aria-pressed]').filter({ hasText: /Urus Karenah|Calm Karenah|Handling Daily/i }).first();
    if ((await calmTabBtn.count()) > 0) {
      await calmTabBtn.click();
      await page.waitForTimeout(250);
      const currentUrl = page.url();
      const calmCount = await page.locator('[data-quick-guide-grid] article').count();
      if (!currentUrl.includes('/quick-guide/calm-karenah')) {
        fail(`Category tab filter: expected URL containing /quick-guide/calm-karenah, got ${currentUrl}`);
      } else if (calmCount !== 4) {
        fail(`Category tab filter (calm-karenah): expected 4 cards, got ${calmCount}`);
      } else {
        pass('Category tab filter calm-karenah updated URL and filtered to 4 cards');
      }
    } else {
      fail('Category tab button for calm-karenah not found');
    }

    // 4c. /quick-guide (Evening, EN, 1440x900) + axe-core
    await page.goto(`${BASE_URL}/quick-guide`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await setLang(page, 'en');
    await setTheme(page, 'evening');
    await page.waitForSelector('[data-quick-guide-grid]', { timeout: 10000 });
    await ensureImagesDecoded(page, '[data-quick-guide-grid] article img');
    await page.waitForTimeout(200);
    await page.screenshot({
      path: path.join(OUT_DIR, 'desktop-quick-guide-evening-en.png'),
      fullPage: false,
    });
    pass('Saved desktop-quick-guide-evening-en.png');

    await runAxeAudit(page, AxeBuilder, '/quick-guide (Evening, EN)');

    // 4d. /quick-guide/posters (Daylight, BM, 1440x900) + Lightbox test
    await setTheme(page, 'daylight');
    await setLang(page, 'bm');
    await page.goto(`${BASE_URL}/quick-guide/posters`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForSelector('[data-infographic-gallery]', { timeout: 10000 });

    const posterImgs = await ensureImagesDecoded(page, '[data-infographic-gallery] img');
    const brokenPosters = posterImgs.filter((i) => !i.complete || i.naturalWidth <= 0);
    if (posterImgs.length !== 6 || brokenPosters.length > 0) {
      fail(`/quick-guide/posters: expected 6 loaded infographics, got ${posterImgs.length} (${brokenPosters.length} broken)`);
    } else {
      pass('/quick-guide/posters: all 6 Flagship Infographic Posters loaded (naturalWidth > 0)');
    }

    await page.waitForTimeout(200);
    await page.screenshot({
      path: path.join(OUT_DIR, 'desktop-quick-guide-posters.png'),
      fullPage: false,
    });
    pass('Saved desktop-quick-guide-posters.png');

    // Click first poster to open Lightbox dialog, then close with Escape
    const firstPosterTrigger = page.locator('[data-infographic-gallery] button:has(img), [data-infographic-gallery] img').first();
    await firstPosterTrigger.click();
    await page.locator('[role="dialog"]').waitFor({ state: 'visible', timeout: 5000 });
    pass('Infographic Lightbox dialog opened');
    await page.keyboard.press('Escape');
    await page.locator('[role="dialog"]').waitFor({ state: 'hidden', timeout: 5000 });
    pass('Infographic Lightbox dialog closed with Escape');

    // 4e. MicroPosterModal from first habit card
    await page.goto(`${BASE_URL}/quick-guide`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await setLang(page, 'bm');
    await setTheme(page, 'daylight');
    await page.waitForSelector('[data-quick-guide-grid] article', { timeout: 10000 });

    const openPosterBtn = page
      .locator('[data-quick-guide-grid] article')
      .first()
      .locator('button')
      .filter({ hasText: /Cipta Poster|Create.*Poster|Poster HD/i })
      .first();
    await openPosterBtn.click();

    const modal = page.locator('[role="dialog"]');
    await modal.waitFor({ state: 'visible', timeout: 5000 });
    const previewImg = modal.locator('img[src^="data:image/png;base64,"]').first();
    await previewImg.waitFor({ state: 'visible', timeout: 10000 });

    const waitForPreviewSize = async (w, h, prevSrc = '') => {
      await page.waitForFunction(
        ({ targetW, targetH, oldSrc }) => {
          const img = document.querySelector('[role="dialog"] img[src^="data:image/png;base64,"]');
          if (!img || !img.complete) return false;
          if (oldSrc && img.src === oldSrc) return false;
          return img.naturalWidth === targetW && img.naturalHeight === targetH;
        },
        { targetW: w, targetH: h, oldSrc: prevSrc },
        { timeout: 12000 }
      );
      return modal.locator('img[src^="data:image/png;base64,"]').first().evaluate((img) => ({
        src: img.src,
        width: img.naturalWidth,
        height: img.naturalHeight,
      }));
    };

    const feedBm = await waitForPreviewSize(1080, 1350);
    saveDataUrlPng(feedBm.src, 'sample-poster-feed-bm.png');
    pass(`MicroPosterModal rendered feed-4x5 BM poster at ${feedBm.width}x${feedBm.height}, saved sample-poster-feed-bm.png`);

    await page.screenshot({
      path: path.join(OUT_DIR, 'desktop-micro-poster-modal.png'),
      fullPage: false,
    });
    pass('Saved desktop-micro-poster-modal.png');

    // Switch to Story (9:16)
    const storyBtn = modal.locator('button').filter({ hasText: /Story\s*\(9:16\)|9:16/i }).first();
    await storyBtn.click();
    const storyBm = await waitForPreviewSize(1080, 1920, feedBm.src);
    pass(`MicroPosterModal switched to Story (9:16) at ${storyBm.width}x${storyBm.height}`);

    // Switch to EN
    const enBtn = modal.locator('button').filter({ hasText: /^EN$/i }).first();
    await enBtn.click();
    const storyEn = await waitForPreviewSize(1080, 1920, storyBm.src);

    // Switch to Script Swap
    const swapBtn = modal.locator('button').filter({ hasText: /Script Swap|Tukar Skrip/i }).first();
    await swapBtn.click();
    const storyEnSwap = await waitForPreviewSize(1080, 1920, storyEn.src);
    saveDataUrlPng(storyEnSwap.src, 'sample-poster-story-en-swap.png');
    pass(`MicroPosterModal rendered story-9x16 EN Script Swap at ${storyEnSwap.width}x${storyEnSwap.height}, saved sample-poster-story-en-swap.png`);

    await page.keyboard.press('Escape');
    await modal.waitFor({ state: 'hidden', timeout: 5000 });
    pass('MicroPosterModal closed with Escape');

    // 4f. Atlas page showcase [data-atlas-quick-guide]
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const atlasSection = page.locator('[data-atlas-quick-guide]');
    await atlasSection.waitFor({ state: 'attached', timeout: 10000 });
    await atlasSection.scrollIntoViewIfNeeded();
    await ensureImagesDecoded(page, '[data-atlas-quick-guide] img');
    await atlasSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    await page.screenshot({
      path: path.join(OUT_DIR, 'desktop-atlas-quick-guide.png'),
      fullPage: false,
    });
    pass('Saved desktop-atlas-quick-guide.png');

    // 4g. Mobile 390x844 checks
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${BASE_URL}/quick-guide`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForSelector('[data-quick-guide-grid]', { timeout: 10000 });
    await ensureImagesDecoded(page, '[data-quick-guide-grid] article img');
    await page.waitForTimeout(200);
    const mobileQgOverflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    if (mobileQgOverflow.scrollWidth > mobileQgOverflow.clientWidth) {
      fail(`Mobile /quick-guide horizontal overflow: scrollWidth=${mobileQgOverflow.scrollWidth} > clientWidth=${mobileQgOverflow.clientWidth}`);
    } else {
      pass(`Mobile /quick-guide zero horizontal overflow (${mobileQgOverflow.scrollWidth} <= ${mobileQgOverflow.clientWidth})`);
    }
    await page.screenshot({
      path: path.join(OUT_DIR, 'mobile-390-quick-guide.png'),
      fullPage: false,
    });
    pass('Saved mobile-390-quick-guide.png');

    await page.goto(`${BASE_URL}/quick-guide/posters`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const mobileGallery = page.locator('[data-infographic-gallery]');
    await mobileGallery.waitFor({ state: 'visible', timeout: 10000 });
    await ensureImagesDecoded(page, '[data-infographic-gallery] img');
    await mobileGallery.scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    const mobilePostersOverflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    if (mobilePostersOverflow.scrollWidth > mobilePostersOverflow.clientWidth) {
      fail(`Mobile /quick-guide/posters horizontal overflow: scrollWidth=${mobilePostersOverflow.scrollWidth} > clientWidth=${mobilePostersOverflow.clientWidth}`);
    } else {
      pass(`Mobile /quick-guide/posters zero horizontal overflow (${mobilePostersOverflow.scrollWidth} <= ${mobilePostersOverflow.clientWidth})`);
    }
    await page.screenshot({
      path: path.join(OUT_DIR, 'mobile-390-posters.png'),
      fullPage: false,
    });
    pass('Saved mobile-390-posters.png');

    // Error checks
    if (pageErrors.length > 0) {
      fail(`Browser pageerrors (${pageErrors.length}): ${pageErrors.join(' | ')}`);
    } else {
      pass('Zero browser pageerrors');
    }
    if (consoleErrors.length > 0) {
      fail(`Browser console errors (${consoleErrors.length}): ${consoleErrors.join(' | ')}`);
    } else {
      pass('Zero browser console errors');
    }
  } catch (err) {
    fail(
      `Playwright audit failed: ${err?.message || err}${
        previewStderr ? `\nPreview stderr: ${previewStderr.slice(-500)}` : ''
      }`
    );
  } finally {
    if (browser) {
      try {
        await browser.close();
      } catch {
        // ignore
      }
    }
    killProcessTree(previewProc);
  }
}

async function main() {
  console.log(`=== verify-quick-guide.mjs (${DATA_ONLY ? 'DATA-ONLY' : 'FULL'}) ===`);
  checkStaticHygiene();
  checkAssets();
  await checkDataIntegrity();
  if (!DATA_ONLY) {
    await runPlaywrightAudit();
  } else {
    console.log('\n--- 4. Live Playwright Audit (skipped in --data-only) ---');
  }

  console.log(`\n=== SUMMARY: ${passCount} PASS, ${failCount} FAIL, ${warnCount} WARN ===`);
  if (failCount > 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('Fatal error in verify-quick-guide.mjs:', err);
  process.exit(1);
});
