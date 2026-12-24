import fs from 'node:fs';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const FLAGSHIP_DIR = path.join(PUBLIC_DIR, 'media', 'topic-posters', 'flagship');
const ART_DIR = path.join(PUBLIC_DIR, 'media', 'topic-posters', 'art');
const ART_EN_DIR = path.join(ART_DIR, 'en');
const OUT_DIR = 'D:\\AntigravityStorage\\scratch\\visual-audit\\final-rendered\\verify-topic-posters';
const RENDERED_DIR = path.join(OUT_DIR, 'rendered');

const args = new Set(process.argv.slice(2));
const SKIP_ASSETS = args.has('--skip-assets');
const STATIC_ONLY = args.has('--static-only');

const PORT = 5177;
const BASE_URL = `http://127.0.0.1:${PORT}`;

const EXPECTED_FLAGSHIP_IDS = [
  'flagship-kurikulum-7-langkah',
  'flagship-kompas-6-fasa-usia',
  'flagship-4-zon-otak-anak',
  'flagship-roda-7-teras-tarbiyah',
  'flagship-peta-tenang-krisis',
  'flagship-3-teras-50-buku',
  'flagship-pasukan-ibu-ayah',
  'flagship-10-hukum-pertemuan',
  'flagship-laluan-anak-istimewa-my',
];

function readExpectedArtIdsFromSource() {
  const srcPath = path.join(ROOT, 'src', 'data', 'topicPosterArt.ts');
  const text = fs.readFileSync(srcPath, 'utf8');
  const m = text.match(/export const TOPIC_ART_IDS\s*=\s*\[([\s\S]*?)\]\s*as const;/);
  if (!m) throw new Error('Could not parse TOPIC_ART_IDS from src/data/topicPosterArt.ts');
  const ids = [];
  for (const hit of m[1].matchAll(/'([^']+)'/g)) {
    ids.push(hit[1]);
  }
  return ids;
}

const EXPECTED_ART_IDS = readExpectedArtIdsFromSource();

const STATIC_CHECK_FILES = [
  'src/data/topicPosterArt.ts',
  'src/data/posterCopy/topics.ts',
  'src/data/posterCopy/index.ts',
  'src/data/sharePosterCopy.ts',
  'src/utils/posterCanvas.ts',
  'src/components/SharePosterModal.tsx',
  'src/pages/StudioPage.tsx',
  'src/components/interactive/BrainStateLab.tsx',
  'src/components/interactive/ScenarioSimulatorLab.tsx',
  'src/components/interactive/TarbiyahWheelLab.tsx',
  'src/components/interactive/ScriptTranslatorLab.tsx',
  'src/components/interactive/LoveEmotionLab.tsx',
  'src/components/BreathingResetWidget.tsx',
  'src/pages/AtlasPage.tsx',
  'src/pages/StartHerePage.tsx',
  'src/pages/CompassPage.tsx',
  'src/pages/ConvergencePage.tsx',
  'src/pages/LibraryPage.tsx',
  'src/pages/AbiUmmiPage.tsx',
  'src/pages/SpecialNeedsPage.tsx',
  'src/pages/PlaybooksPage.tsx',
  'src/data/uiCopy.ts',
  'src/App.tsx',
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

const ALL_VIEW_ROUTES = [
  { view: 'atlas', path: '/', label: 'Atlas (Home)' },
  { view: 'start', path: '/start', label: 'Start Here' },
  { view: 'compass', path: '/compass', label: 'Age Compass' },
  { view: 'convergence', path: '/convergence', label: 'Convergence' },
  { view: 'library', path: '/library', label: 'Library' },
  { view: 'abi-ummi', path: '/parents', label: 'Parents Hub' },
  { view: 'special-needs', path: '/special-needs', label: 'Special Needs' },
  { view: 'playbooks', path: '/playbooks', label: 'Playbooks' },
  { view: 'studio', path: '/studio', label: 'Studio' },
  { view: 'quick-guide', path: '/quick-guide', label: 'Quick Guide' },
];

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

function stripWhitelistedAbiAndInternals(line) {
  let out = line;
  for (const ok of ARABIC_ABI_WHITELIST) {
    out = out.replaceAll(ok, '');
  }
  // Ignore internal routes, imports, symbol identifiers, and route keys
  out = out.replace(/\b(AbiUmmi[A-Za-z0-9_]*|ABI_UMMI[A-Za-z0-9_]*|abiUmmi[A-Za-z0-9_]*|abi-ummi[A-Za-z0-9_-]*)\b/g, '');
  out = out.replace(/['"`](?:abi|ummi)['"`]/g, '');
  out = out.replace(/\/(abi-ummi|AbiUmmi)[^'"`\s]*/g, '');
  return out;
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

function checkStaticRules() {
  console.log('\n--- 1. Static Hygiene Rules (23 new/modified poster files) ---');
  let fileErrs = 0;
  let checked = 0;

  for (const rel of STATIC_CHECK_FILES) {
    const abs = path.join(ROOT, rel);
    if (!fs.existsSync(abs)) {
      fail(`Missing expected source file: ${rel}`);
      fileErrs++;
      continue;
    }
    checked++;
    const lines = fs.readFileSync(abs, 'utf8').split(/\r?\n/);

    const emHits = [];
    const enHits = [];
    const indoHits = [];
    const abiHits = [];
    const hexHits = [];
    const transHits = [];
    const vwHits = [];

    lines.forEach((line, idx) => {
      const ln = idx + 1;
      const isComment = /^\s*(\/\/|\*|\/\*)/.test(line);

      if (line.includes('\u2014')) emHits.push(ln);
      if (line.includes('\u2013')) enHits.push(ln);
      if (/\b100vw\b/i.test(line)) vwHits.push(ln);

      const indo = line.match(INDONESIAN_REGEX);
      if (indo) indoHits.push(`${ln}(${indo.join(',')})`);

      if (!isComment && !/^\s*import\s/.test(line)) {
        const cleaned = stripWhitelistedAbiAndInternals(line);
        if (/\b(Abi|Ummi)\b/.test(cleaned)) {
          abiHits.push(`${ln}:${line.trim().slice(0, 70)}`);
        }
      }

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
    if (indoHits.length) {
      fail(`${rel}: Indonesianisms at lines ${indoHits.slice(0, 10).join(', ')}`);
      fileErrs++;
    }
    if (abiHits.length) {
      fail(`${rel}: user-facing Abi/Ummi literal at ${abiHits.slice(0, 5).join(' | ')}`);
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
    if (vwHits.length) {
      fail(`${rel}: 100vw found at lines ${vwHits.slice(0, 10).join(', ')}`);
      fileErrs++;
    }
  }

  if (fileErrs === 0 && checked === STATIC_CHECK_FILES.length) {
    pass(`Static rules clean across all ${checked} topic-poster source files`);
  }
}

function checkDiskAssets() {
  console.log('\n--- 2. Disk Asset Integrity Checks (211 BM Art + 143 EN Art + 9 Flagship = 363 JPEGs) ---');
  if (SKIP_ASSETS) {
    warn('Disk asset checks skipped via --skip-assets');
    return;
  }

  let flagshipOk = 0;
  let flagshipTotalKB = 0;
  for (const id of EXPECTED_FLAGSHIP_IDS) {
    const filePath = path.join(FLAGSHIP_DIR, `${id}.jpg`);
    if (!fs.existsSync(filePath)) {
      fail(`Missing flagship JPEG: public/media/topic-posters/flagship/${id}.jpg`);
      continue;
    }
    const kb = fs.statSync(filePath).size / 1024;
    flagshipTotalKB += kb;
    const soiOk = isJpegSoiValid(filePath);
    const dims = parseJpegDimensions(filePath);
    let ok = true;
    if (!soiOk) {
      fail(`Flagship ${id}.jpg: invalid JPEG SOI (expected 0xFF 0xD8)`);
      ok = false;
    }
    if (kb < 100 || kb > 950) {
      fail(`Flagship ${id}.jpg: size ${kb.toFixed(1)} KB out of range [100, 950] KB`);
      ok = false;
    }
    if (!dims) {
      fail(`Flagship ${id}.jpg: could not parse JPEG SOF dimensions`);
      ok = false;
    } else if (dims.width < 1080 || dims.height < 1350) {
      fail(`Flagship ${id}.jpg: dims ${dims.width}x${dims.height} < 1080x1350 (${dims.marker})`);
      ok = false;
    }
    if (ok) flagshipOk++;
  }
  if (flagshipOk === EXPECTED_FLAGSHIP_IDS.length) {
    pass(`All ${flagshipOk}/9 flagship 2K JPEGs valid (>=1080x1350, 100-950 KB, total ${(flagshipTotalKB / 1024).toFixed(2)} MB)`);
  } else {
    console.log(`Flagship JPEGs passing: ${flagshipOk}/${EXPECTED_FLAGSHIP_IDS.length}`);
  }

  let artOk = 0;
  let artTotalKB = 0;
  for (const id of EXPECTED_ART_IDS) {
    const filePath = path.join(ART_DIR, `${id}.jpg`);
    if (!fs.existsSync(filePath)) {
      fail(`Missing editorial art JPEG: public/media/topic-posters/art/${id}.jpg`);
      continue;
    }
    const kb = fs.statSync(filePath).size / 1024;
    artTotalKB += kb;
    const soiOk = isJpegSoiValid(filePath);
    const dims = parseJpegDimensions(filePath);
    let ok = true;
    if (!soiOk) {
      fail(`Art ${id}.jpg: invalid JPEG SOI (expected 0xFF 0xD8)`);
      ok = false;
    }
    if (kb < 50 || kb > 650) {
      fail(`Art ${id}.jpg: size ${kb.toFixed(1)} KB out of range [50, 650] KB`);
      ok = false;
    }
    if (!dims) {
      fail(`Art ${id}.jpg: could not parse JPEG SOF dimensions`);
      ok = false;
    } else if (dims.width < 1000 || dims.height < 750) {
      fail(`Art ${id}.jpg: dims ${dims.width}x${dims.height} < 1000x750 (${dims.marker})`);
      ok = false;
    }
    if (ok) artOk++;
  }
  if (artOk === EXPECTED_ART_IDS.length) {
    pass(`All ${artOk}/${EXPECTED_ART_IDS.length} BM editorial art JPEGs valid (>=1000x750, 50-650 KB, total ${(artTotalKB / 1024).toFixed(2)} MB)`);
  } else {
    console.log(`Editorial art JPEGs passing: ${artOk}/${EXPECTED_ART_IDS.length}`);
  }

  let enOk = 0;
  let enTotalKB = 0;
  const enFiles = fs.existsSync(ART_EN_DIR)
    ? fs.readdirSync(ART_EN_DIR).filter((f) => f.endsWith('.jpg')).sort()
    : [];
  for (const file of enFiles) {
    const filePath = path.join(ART_EN_DIR, file);
    const kb = fs.statSync(filePath).size / 1024;
    enTotalKB += kb;
    const soiOk = isJpegSoiValid(filePath);
    const dims = parseJpegDimensions(filePath);
    let ok = true;
    if (!soiOk) {
      fail(`EN Art ${file}: invalid JPEG SOI (expected 0xFF 0xD8)`);
      ok = false;
    }
    if (kb < 50 || kb > 650) {
      fail(`EN Art ${file}: size ${kb.toFixed(1)} KB out of range [50, 650] KB`);
      ok = false;
    }
    if (!dims || dims.width < 1000 || dims.height < 750) {
      fail(`EN Art ${file}: invalid dims ${dims ? `${dims.width}x${dims.height}` : 'unreadable'}`);
      ok = false;
    }
    if (ok) enOk++;
  }
  if (enFiles.length !== 143 || enOk !== 143) {
    fail(`EN editorial art JPEGs expected 143/143 valid, got ${enOk}/${enFiles.length}`);
  } else {
    pass(`All ${enOk}/143 EN editorial art JPEGs valid (>=1000x750, 50-650 KB, total ${(enTotalKB / 1024).toFixed(2)} MB)`);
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

async function waitForServer(url, timeoutMs = 30000) {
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

function isIgnorableConsoleError(text) {
  if (SKIP_ASSETS && /\/media\/topic-posters\//.test(text) && /404|Failed to load resource/.test(text)) {
    return true;
  }
  return false;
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

async function verifyModalAndLayouts(page, label, triggerLocator, expectedLayouts = []) {
  await triggerLocator.scrollIntoViewIfNeeded();
  await triggerLocator.click();
  const modal = page.locator('[role="dialog"]');
  await modal.waitFor({ state: 'visible', timeout: 7000 });

  const waitForPreviewNonBlank = async (prevSrc = '') => {
    await page.waitForFunction(
      (oldSrc) => {
        const img = document.querySelector('[role="dialog"] img[src^="data:image/png;base64,"]');
        if (!img || !img.complete || img.naturalWidth <= 0 || img.naturalHeight <= 0) return false;
        if (oldSrc && img.src === oldSrc) return false;
        return img.src.length > 15000;
      },
      prevSrc,
      { timeout: 15000 }
    );
    return modal.locator('img[src^="data:image/png;base64,"]').first().evaluate((img) => ({
      src: img.src,
      w: img.naturalWidth,
      h: img.naturalHeight,
      bytes: Math.round((img.src.length * 3) / 4),
    }));
  };

  let lastSrc = '';
  const initial = await waitForPreviewNonBlank('');
  lastSrc = initial.src;
  pass(`${label}: modal preview rendered (${initial.w}x${initial.h}, ~${Math.round(initial.bytes / 1024)} KB)`);

  for (const layoutPattern of expectedLayouts) {
    const btn = modal.locator('button').filter({ hasText: layoutPattern }).first();
    if ((await btn.count()) === 0) {
      fail(`${label}: expected layout button matching ${layoutPattern} not found in SharePosterModal`);
      continue;
    }
    const isPressed = (await btn.getAttribute('aria-pressed')) === 'true';
    await btn.click();
    if (isPressed) {
      await page.waitForTimeout(150);
    } else {
      const rendered = await waitForPreviewNonBlank(lastSrc);
      lastSrc = rendered.src;
      pass(`${label} toggle ${layoutPattern}: non-blank PNG (${rendered.w}x${rendered.h}, ~${Math.round(rendered.bytes / 1024)} KB)`);
    }
  }

  // Verify WhatsApp link exists
  const waHref = await modal.locator('a[href^="https://wa.me/"]').first().getAttribute('href').catch(() => null);
  if (!waHref) {
    fail(`${label}: missing WhatsApp share link inside SharePosterModal`);
  }

  // Close cleanly with Escape
  await page.keyboard.press('Escape');
  await modal.waitFor({ state: 'hidden', timeout: 5000 });
}

async function runPlaywrightChecks() {
  console.log('\n--- 3. Playwright Comprehensive Audit (1 tab, port 5177) ---');
  fs.mkdirSync(RENDERED_DIR, { recursive: true });

  const { chromium } = await import('playwright');
  const { default: AxeBuilder } = await import('@axe-core/playwright');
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
      if (msg.type() === 'error') {
        const txt = msg.text();
        if (!isIgnorableConsoleError(txt)) consoleErrors.push(txt);
      }
    });

    await page.goto(BASE_URL, { waitUntil: 'load', timeout: 60000 });
    await page.waitForLoadState('networkidle', { timeout: 25000 }).catch(() => {});
    await page.evaluate(() => document.fonts.ready);

    // 3a. Measure ALL new & upgraded topic/subtopic builders in both aspects & both langs
    console.log('\n  [3a] Measuring infographic & script-swap layouts across ALL builders...');
    const layoutReport = await page.evaluate(async () => {
      const [
        curriculumMod,
        stagesMod,
        convergenceMod,
        abiUmmiMod,
        specialNeedsMod,
        labsMod,
        neuroMod,
        playbooksMod,
        booksMod,
        sparksMod,
        wisdomMod,
        topicArtMod,
        shareCopyMod,
        posterCanvasMod,
      ] = await Promise.all([
        import('/src/data/curriculum.ts'),
        import('/src/data/stages.ts'),
        import('/src/data/convergence.ts'),
        import('/src/data/abiUmmi.ts'),
        import('/src/data/specialNeeds/index.ts'),
        import('/src/data/interactiveLabs.ts'),
        import('/src/data/neurobiologyLove.ts'),
        import('/src/data/playbooks.ts'),
        import('/src/data/books/index.ts'),
        import('/src/data/insightSparks.ts'),
        import('/src/data/sacredWisdom.ts'),
        import('/src/data/topicPosterArt.ts'),
        import('/src/data/sharePosterCopy.ts'),
        import('/src/utils/posterCanvas.ts'),
      ]);

      const { CURRICULUM_MODULES } = curriculumMod;
      const { AGE_STAGES } = stagesMod;
      const { CONVERGENCE_LAWS } = convergenceMod;
      const { ABI_UMMI_GUIDE } = abiUmmiMod;
      const { SPECIAL_NEEDS_CONDITIONS } = specialNeedsMod;
      const { BRAIN_STATE_ZONES, SCENARIO_DILEMMAS, TARBIYAH_WEDGES, SCRIPT_TRANSLATIONS } = labsMod;
      const { LOVE_PATHWAYS, SEX_ED_STAGES, NEUROBIOLOGY_THINKERS } = neuroMod;
      const { CRISIS_PLAYBOOKS } = playbooksMod;
      const { ALL_BOOKS } = booksMod;
      const { INSIGHT_SPARKS } = sparksMod;
      const { SACRED_WISDOM } = wisdomMod;
      const { getAllFlagshipPosters } = topicArtMod;
      const { measureInfographicLayout, renderPosterToDataUrl } = posterCanvasMod;

      const entries = [];
      const add = (key, group, payload) => entries.push({ key, group, payload });

      // 1. Curriculum (overview + 7)
      add('curriculum-overview', 'curriculum', shareCopyMod.buildCurriculumOverviewPoster());
      for (const mod of CURRICULUM_MODULES) {
        add(`curriculum-step-${mod.stepNumber}`, 'curriculum', shareCopyMod.buildCurriculumStepPoster(mod));
      }

      // 2. Age Compass (overview + 6)
      add('compass-overview', 'stages', shareCopyMod.buildAgeCompassOverviewPoster());
      for (const st of AGE_STAGES) {
        add(`stage-${st.id}`, 'stages', shareCopyMod.buildAgeStagePoster(st));
      }

      // 3. Convergence (overview + 10)
      add('convergence-overview', 'convergence', shareCopyMod.buildConvergenceOverviewPoster());
      CONVERGENCE_LAWS.forEach((law, idx) => {
        add(`law-${idx + 1}`, 'convergence', shareCopyMod.buildConvergenceLawPoster(law, idx));
      });

      // 4. Library Pillars (4)
      for (const p of ['all', 'science', 'practice', 'islamic']) {
        add(`library-pillar-${p}`, 'library-pillars', shareCopyMod.buildLibraryPillarPoster(p));
      }

      // 5. Parents Hub (5) + 3 Single-Parent Tracks
      for (const sub of ['all', 'pillars', 'co-parenting', 'repair', 'shura']) {
        add(`parents-${sub}`, 'parents', shareCopyMod.buildParentsSubpagePoster(sub, ABI_UMMI_GUIDE));
      }
      for (const track of ABI_UMMI_GUIDE.singleParentGuide.tracks) {
        add(`single-parent-${track.id}`, 'parents', shareCopyMod.buildSingleParentTrackPoster(track));
      }

      // 6. Special Needs (overview + Malaysia + 6 conditions)
      add('sn-overview', 'special-needs', shareCopyMod.buildSpecialNeedsOverviewPoster());
      add('sn-malaysia', 'special-needs', shareCopyMod.buildMalaysiaPathwayPoster());
      for (const c of SPECIAL_NEEDS_CONDITIONS) {
        add(`sn-${c.id}`, 'special-needs', shareCopyMod.buildSpecialNeedsPoster(c));
      }

      // 7. Brain Zones (4)
      for (const z of BRAIN_STATE_ZONES) {
        add(`brain-${z.id}`, 'brain', shareCopyMod.buildBrainZonePoster(z));
      }

      // 8. Scenarios (6)
      for (const sc of SCENARIO_DILEMMAS) {
        add(`scenario-${sc.id}`, 'scenario', shareCopyMod.buildScenarioPoster(sc));
      }

      // 9. Tarbiyah Wedges (7)
      for (const w of TARBIYAH_WEDGES) {
        add(`tarbiyah-${w.id}`, 'tarbiyah', shareCopyMod.buildTarbiyahWedgePoster(w));
      }

      // 10. Translator Categories (7) + ALL Items
      for (const cat of ['all', 'calm', 'emotions', 'siblings', 'faith', 'screens', 'teens']) {
        add(`translator-cat-${cat}`, 'translator-cat', shareCopyMod.buildTranslatorCategoryPoster(cat));
      }
      for (const item of SCRIPT_TRANSLATIONS) {
        add(`translator-item-${item.id}`, 'translator-item', shareCopyMod.buildScriptTranslatorPoster(item));
      }

      // 11. Neurobiology Subviews (4) + Love + SexEd + Thinkers
      for (const sv of ['conflict', 'love', 'sexed', 'pioneers']) {
        add(`neuro-subview-${sv}`, 'neuro', shareCopyMod.buildNeuroSubviewPoster(sv));
      }
      for (const lp of LOVE_PATHWAYS) {
        add(`love-${lp.id}`, 'neuro', shareCopyMod.buildLovePathwayPoster(lp));
      }
      for (const sx of SEX_ED_STAGES) {
        add(`sexed-${sx.id}`, 'neuro', shareCopyMod.buildSexEdStagePoster(sx));
      }
      for (const th of NEUROBIOLOGY_THINKERS) {
        add(`thinker-${th.id}`, 'neuro', shareCopyMod.buildThinkerPoster(th));
      }

      // 12. Reset Subviews (2)
      for (const rv of ['breath', 'soundscape']) {
        add(`reset-${rv}`, 'reset', shareCopyMod.buildResetPoster(rv));
      }

      // 13. 18 Playbooks
      for (const pb of CRISIS_PLAYBOOKS) {
        add(`playbook-${pb.id}`, 'playbooks', shareCopyMod.buildPlaybookPoster(pb));
      }

      // 14. 50 Books
      for (const bk of ALL_BOOKS) {
        add(`book-${bk.number}`, 'books', shareCopyMod.buildBookPoster(bk));
      }

      // 15. 24 Sparks
      for (const sp of INSIGHT_SPARKS) {
        add(`spark-${sp.id}`, 'sparks', shareCopyMod.buildSparkPoster(sp));
      }

      // 16. 13 Wisdom
      for (const wi of SACRED_WISDOM) {
        add(`wisdom-${wi.id}`, 'wisdom', shareCopyMod.buildWisdomPoster(wi));
      }

      // 17. 15 Flagships
      const allFlagships = getAllFlagshipPosters();
      for (const fp of allFlagships) {
        add(`flagship-${fp.id}`, 'flagships', shareCopyMod.buildFlagshipTopicPosterPayload(fp));
      }

      const aspects = ['feed-4x5', 'story-9x16'];
      const langs = ['bm', 'en'];
      const groupCounts = {};
      const issues = [];
      const ellipsisIssues = [];
      const accentIssues = [];
      let totalMeasured = 0;
      let scriptSwapMeasured = 0;
      let minArtHeight = Infinity;

      for (const e of entries) {
        groupCounts[e.group] = (groupCounts[e.group] || 0) + 1;
        for (const lang of langs) {
          for (const pt of e.payload.points || []) {
            const txt = String(pt?.[lang] || '');
            if (txt.includes('...') || txt.includes('\u2026')) {
              ellipsisIssues.push(`${e.key}[${lang}]: "${txt}"`);
            }
          }
          const aw = String(e.payload.accentWord?.[lang] || '').trim();
          const hl = String((e.payload.headline || e.payload.hook)?.[lang] || '');
          if (aw && !hl.toLowerCase().includes(aw.toLowerCase())) {
            accentIssues.push(`${e.key}[${lang}]: accent "${aw}" not in "${hl}"`);
          }
        }
        for (const aspect of aspects) {
          for (const lang of langs) {
            const backdropId = e.payload.defaultBackdrop || 'courtyard-linen';
            const m = await measureInfographicLayout(e.payload, {
              lang,
              aspect,
              backdropId,
              layout: 'infographic',
            });
            totalMeasured++;
            if (m.artAvailHeight < minArtHeight) minArtHeight = m.artAvailHeight;
            if (m.overflow || m.artAvailHeight < 200) {
              issues.push({
                key: e.key,
                group: e.group,
                layout: 'infographic',
                aspect,
                lang,
                overflow: m.overflow,
                artAvailHeight: Math.round(m.artAvailHeight),
                headlineFontSize: m.headlineFontSize,
                headlineLines: m.headlineLines.length,
                pointsCount: m.pointsCount,
              });
            }

            if (e.payload.scriptSwap) {
              const ms = await measureInfographicLayout(e.payload, {
                lang,
                aspect,
                backdropId,
                layout: 'script-swap',
              });
              scriptSwapMeasured++;
              if (ms.artAvailHeight < minArtHeight) minArtHeight = ms.artAvailHeight;
              if (ms.overflow || ms.artAvailHeight < 200) {
                issues.push({
                  key: e.key,
                  group: e.group,
                  layout: 'script-swap',
                  aspect,
                  lang,
                  overflow: ms.overflow,
                  artAvailHeight: Math.round(ms.artAvailHeight),
                  headlineFontSize: ms.headlineFontSize,
                  headlineLines: ms.headlineLines.length,
                  pointsCount: ms.pointsCount,
                });
              }
            }
          }
        }
      }

      // Render 16 representative sample HD PNGs
      const byKey = new Map(entries.map((e) => [e.key, e.payload]));
      const pick = (k) => byKey.get(k);
      const firstScriptItem = entries.find((e) => e.group === 'translator-item')?.key;
      const firstThinker = entries.find((e) => e.key.startsWith('thinker-'))?.key;
      const firstSexEd = entries.find((e) => e.key.startsWith('sexed-'))?.key;
      const firstScenario = entries.find((e) => e.group === 'scenario')?.key;

      const sampleSpecs = [
        { name: '01-curriculum-step1-feed-bm.png', payload: pick('curriculum-step-1'), lang: 'bm', aspect: 'feed-4x5', backdropId: 'courtyard-linen', layout: 'infographic' },
        { name: '02-stage-toddler-story-en.png', payload: pick('stage-toddler'), lang: 'en', aspect: 'story-9x16', backdropId: 'botanical-olive', layout: 'infographic' },
        { name: '03-convergence-law1-feed-bm.png', payload: pick('law-1'), lang: 'bm', aspect: 'feed-4x5', backdropId: 'dawn-mist', layout: 'infographic' },
        { name: '04-library-pillar-islamic-feed-bm.png', payload: pick('library-pillar-islamic'), lang: 'bm', aspect: 'feed-4x5', backdropId: 'botanical-olive', layout: 'infographic' },
        { name: '05-book-1-feed-bm-linen.png', payload: pick('book-1'), lang: 'bm', aspect: 'feed-4x5', backdropId: 'courtyard-linen', layout: 'infographic' },
        { name: '06-parents-repair-story-en.png', payload: pick('parents-repair'), lang: 'en', aspect: 'story-9x16', backdropId: 'dawn-mist', layout: 'infographic' },
        { name: '07-single-mother-feed-bm.png', payload: pick('single-parent-single-mother-son'), lang: 'bm', aspect: 'feed-4x5', backdropId: 'courtyard-linen', layout: 'infographic' },
        { name: '08-sn-malaysia-story-bm.png', payload: pick('sn-malaysia'), lang: 'bm', aspect: 'story-9x16', backdropId: 'botanical-olive', layout: 'infographic' },
        { name: '09-brain-storm-feed-bm-lantern.png', payload: pick('brain-storm'), lang: 'bm', aspect: 'feed-4x5', backdropId: 'evening-lantern', layout: 'infographic' },
        { name: '10-tarbiyah-iman-feed-bm.png', payload: pick('tarbiyah-iman'), lang: 'bm', aspect: 'feed-4x5', backdropId: 'botanical-olive', layout: 'infographic' },
        { name: '11-translator-swap-feed-bm.png', payload: pick(firstScriptItem), lang: 'bm', aspect: 'feed-4x5', backdropId: 'courtyard-linen', layout: 'script-swap' },
        { name: '12-scenario-feed-en.png', payload: pick(firstScenario), lang: 'en', aspect: 'feed-4x5', backdropId: 'dawn-mist', layout: 'infographic' },
        { name: '13-neuro-sexed-feed-bm.png', payload: pick(firstSexEd), lang: 'bm', aspect: 'feed-4x5', backdropId: 'courtyard-linen', layout: 'infographic' },
        { name: '14-thinker-feed-en-lantern.png', payload: pick(firstThinker), lang: 'en', aspect: 'feed-4x5', backdropId: 'evening-lantern', layout: 'infographic' },
        { name: '15-wisdom-arabic-feed-bm.png', payload: pick('wisdom-quran-25-74'), lang: 'bm', aspect: 'feed-4x5', backdropId: 'botanical-olive', layout: 'infographic' },
        { name: '16-playbook-tantrums-story-bm.png', payload: pick('playbook-tantrums-meltdowns'), lang: 'bm', aspect: 'story-9x16', backdropId: 'courtyard-linen', layout: 'infographic' },
      ];

      const samples = [];
      for (const s of sampleSpecs) {
        if (!s.payload) continue;
        const dataUrl = await renderPosterToDataUrl(s.payload, {
          lang: s.lang,
          aspect: s.aspect,
          backdropId: s.backdropId,
          layout: s.layout,
        });
        samples.push({ name: s.name, dataUrl });
      }

      return {
        payloadCount: entries.length,
        groupCounts,
        totalMeasured,
        scriptSwapMeasured,
        minArtHeight: Math.round(minArtHeight),
        issues,
        ellipsisIssues,
        accentIssues,
        sexEdNewbornArt: pick('sexed-newborn')?.infographicArtSrc || '',
        samples,
        flagshipCount: allFlagships.length,
      };
    });

    console.log('  Builder group counts:', JSON.stringify(layoutReport.groupCounts));
    if (layoutReport.flagshipCount !== 15) {
      fail(`Expected 15 total flagships from getAllFlagshipPosters(), got ${layoutReport.flagshipCount}`);
    } else {
      pass('getAllFlagshipPosters() returned all 15 flagship posters (9 topic + 6 quick-guide)');
    }
    pass(
      `Measured ${layoutReport.totalMeasured} infographic + ${layoutReport.scriptSwapMeasured} script-swap layouts across ${layoutReport.payloadCount} builders (min artAvailHeight=${layoutReport.minArtHeight}px)`
    );

    if (layoutReport.ellipsisIssues.length > 0) {
      fail(`${layoutReport.ellipsisIssues.length} points contain trailing ellipsis (...): ${layoutReport.ellipsisIssues.slice(0, 5).join(' | ')}`);
    } else {
      pass('ZERO ellipsis (...) truncation in points across all 226 builders');
    }

    if (layoutReport.accentIssues.length > 0) {
      fail(`${layoutReport.accentIssues.length} accentWord mismatches: ${layoutReport.accentIssues.slice(0, 5).join(' | ')}`);
    } else {
      pass('ZERO accentWord substring mismatches across all 226 builders');
    }

    if (layoutReport.sexEdNewbornArt.includes('sexed-newborn.jpg')) {
      pass(`buildSexEdStagePoster(newborn) uses dedicated unique art (${layoutReport.sexEdNewbornArt})`);
    } else {
      fail(`buildSexEdStagePoster(newborn) expected sexed-newborn.jpg, got "${layoutReport.sexEdNewbornArt}"`);
    }

    if (layoutReport.issues.length > 0) {
      fail(`${layoutReport.issues.length} infographic/script-swap layouts failed overflow or artAvailHeight >= 200`);
      for (const iss of layoutReport.issues.slice(0, 25)) {
        console.error(
          `  ISSUE: ${iss.key} [${iss.layout}/${iss.aspect}/${iss.lang}] overflow=${iss.overflow} artAvailH=${iss.artAvailHeight}px headline=${iss.headlineFontSize}px/${iss.headlineLines}L pts=${iss.pointsCount}`
        );
      }
      if (layoutReport.issues.length > 25) {
        console.error(`  ... and ${layoutReport.issues.length - 25} more`);
      }
    } else {
      pass('ZERO overflow and ALL artAvailHeight >= 200px across 100% of topic/subtopic poster builders');
    }

    let saved = 0;
    for (const s of layoutReport.samples) {
      const base64 = s.dataUrl.replace(/^data:image\/png;base64,/, '');
      fs.writeFileSync(path.join(RENDERED_DIR, s.name), Buffer.from(base64, 'base64'));
      saved++;
    }
    if (saved === 16) {
      pass(`Rendered and saved 16 sample HD infographic PNGs to ${RENDERED_DIR}`);
    } else {
      fail(`Expected 16 sample HD PNGs, saved ${saved}`);
    }

    // 3b. Navigate ALL 10 app views at Desktop (1280x900)
    console.log('\n  [3b] Desktop (1280x900) navigation + overflow + modal toggle audit...');
    await page.setViewportSize({ width: 1280, height: 900 });
    for (const r of ALL_VIEW_ROUTES) {
      await page.goto(`${BASE_URL}${r.path}`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(200);
      const ov = await page.evaluate(() => ({
        scrollW: document.documentElement.scrollWidth,
        clientW: document.documentElement.clientWidth,
      }));
      if (ov.scrollW > ov.clientW + 1) {
        fail(`Desktop horizontal overflow on ${r.path}: scrollWidth=${ov.scrollW} > clientWidth=${ov.clientW}`);
      } else {
        pass(`Desktop ${r.path} (${r.label}): no horizontal overflow (${ov.scrollW}/${ov.clientW})`);
      }
    }

    // Test Atlas 15-poster flagship gallery + modal layout toggles
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
    await page.waitForSelector('[data-atlas-flagship-gallery]', { timeout: 10000 });
    const galleryCount = await page.locator('[data-atlas-flagship-gallery] article').count();
    if (galleryCount !== 15) {
      fail(`Atlas flagship gallery: expected 15 poster cards, got ${galleryCount}`);
    } else {
      pass('Atlas flagship gallery renders all 15 poster cards');
    }

    const atlasPosterTrigger = page.locator('[data-atlas-flagship-gallery] article button').filter({ hasText: /Buka|Open/i }).first();
    await verifyModalAndLayouts(page, 'Atlas Flagship Modal', atlasPosterTrigger, [
      /Poster 2K|2K Poster/i,
      /Infografik HD|Infographic HD/i,
      /Kad Klasik|Classic Card/i,
    ]);
    await runAxeAudit(page, AxeBuilder, 'Atlas (Desktop)');

    // StartHere: Curriculum Overview poster modal + axe
    await page.goto(`${BASE_URL}/start`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(250);
    const startTrigger = page.locator('button').filter({ hasText: /Poster Infografik|Infographic Poster/i }).first();
    await verifyModalAndLayouts(page, 'StartHere Curriculum Modal', startTrigger, [
      /Infografik HD|Infographic HD/i,
      /Kad Klasik|Classic Card/i,
    ]);
    await runAxeAudit(page, AxeBuilder, 'StartHere (Desktop)');

    // Compass: Overview or Stage poster modal
    await page.goto(`${BASE_URL}/compass`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(250);
    const compassTrigger = page.locator('button').filter({ hasText: /Poster 6 Fasa|Poster Infografik|Infographic Poster/i }).first();
    await verifyModalAndLayouts(page, 'Compass Modal', compassTrigger, [
      /Infografik HD|Infographic HD/i,
      /Kad Klasik|Classic Card/i,
    ]);

    // Convergence: Overview poster modal
    await page.goto(`${BASE_URL}/convergence`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(250);
    const convTrigger = page.locator('button').filter({ hasText: /Poster Infografik|Infographic Poster/i }).first();
    await verifyModalAndLayouts(page, 'Convergence Modal', convTrigger, [
      /Infografik HD|Infographic HD/i,
      /Kad Klasik|Classic Card/i,
    ]);

    // Studio: Brain + Translator (tests Tukar Skrip toggle!)
    await page.goto(`${BASE_URL}/studio`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(250);
    const studioBrainTrigger = page.locator('button').filter({ hasText: /Poster Infografik|Infographic Poster/i }).first();
    await verifyModalAndLayouts(page, 'Studio BrainZone Modal', studioBrainTrigger, [
      /Infografik HD|Infographic HD/i,
      /Kad Klasik|Classic Card/i,
    ]);
    await runAxeAudit(page, AxeBuilder, 'Studio (Desktop)');

    await page.goto(`${BASE_URL}/studio/translator`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(250);
    const transItemBtn = page.locator('main button').filter({ hasText: /^Poster$/i }).first();
    if ((await transItemBtn.count()) > 0) {
      await verifyModalAndLayouts(page, 'Studio Translator Script-Swap Modal', transItemBtn, [
        /Tukar Skrip|Script Swap/i,
        /Infografik HD|Infographic HD/i,
        /Kad Klasik|Classic Card/i,
      ]);
    } else {
      const anyTransBtn = page.locator('button').filter({ hasText: /Poster Infografik|Poster/i }).first();
      await verifyModalAndLayouts(page, 'Studio Translator Modal', anyTransBtn, [
        /Infografik HD|Infographic HD/i,
        /Kad Klasik|Classic Card/i,
      ]);
    }

    // AbiUmmi / Parents Hub
    await page.goto(`${BASE_URL}/parents/single-parent`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(250);
    const parentsTrigger = page.locator('button').filter({ hasText: /Poster Infografik|Infographic Poster/i }).first();
    await verifyModalAndLayouts(page, 'Parents Hub Single-Parent Modal', parentsTrigger, [
      /Infografik HD|Infographic HD/i,
      /Kad Klasik|Classic Card/i,
    ]);

    // Special Needs Overview + Malaysia Pathway
    await page.goto(`${BASE_URL}/special-needs`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(250);
    const snTrigger = page.locator('button').filter({ hasText: /Poster Infografik|Infographic Poster/i }).first();
    await verifyModalAndLayouts(page, 'SpecialNeeds Overview Modal', snTrigger, [
      /Infografik HD|Infographic HD/i,
      /Kad Klasik|Classic Card/i,
    ]);
    await runAxeAudit(page, AxeBuilder, 'SpecialNeeds (Desktop)');

    // 3c. Navigate ALL 10 app views at Mobile (390x844)
    console.log('\n  [3c] Mobile (390x844) horizontal overflow & modal sanity...');
    await page.setViewportSize({ width: 390, height: 844 });
    for (const r of ALL_VIEW_ROUTES) {
      await page.goto(`${BASE_URL}${r.path}`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(200);
      const ov = await page.evaluate(() => ({
        scrollW: document.documentElement.scrollWidth,
        clientW: document.documentElement.clientWidth,
      }));
      if (ov.scrollW > ov.clientW + 1) {
        fail(`Mobile horizontal overflow on ${r.path}: scrollWidth=${ov.scrollW} > clientWidth=${ov.clientW}`);
      } else {
        pass(`Mobile ${r.path} (${r.label}): no horizontal overflow (${ov.scrollW}/${ov.clientW})`);
      }
    }

    // Check modal works cleanly at mobile width too
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
    await page.waitForSelector('[data-atlas-flagship-gallery]', { timeout: 10000 });
    const mobilePosterBtn = page.locator('[data-atlas-flagship-gallery] article button').filter({ hasText: /Buka|Open/i }).first();
    await verifyModalAndLayouts(page, 'Mobile Atlas Modal', mobilePosterBtn, [
      /Poster 2K|2K Poster/i,
      /Infografik HD|Infographic HD/i,
    ]);

    if (pageErrors.length > 0) {
      fail(`Browser pageerrors (${pageErrors.length}): ${pageErrors.slice(0, 5).join(' | ')}`);
    } else {
      pass('Zero browser pageerrors');
    }

    if (consoleErrors.length > 0) {
      fail(`Browser console errors (${consoleErrors.length}): ${consoleErrors.slice(0, 5).join(' | ')}`);
    } else {
      pass('Zero browser console errors');
    }
  } catch (err) {
    fail(`Playwright check failed: ${err?.message || err}${pageErrors.length ? `\nPage errors: ${pageErrors.join(' | ')}` : ''}${consoleErrors.length ? `\nConsole errors: ${consoleErrors.slice(0, 5).join(' | ')}` : ''}${viteStderr ? `\nVite stderr: ${viteStderr.slice(-500)}` : ''}`);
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
  console.log(`=== verify-all-topic-posters.mjs (${STATIC_ONLY ? 'STATIC-ONLY' : SKIP_ASSETS ? 'SKIP-ASSETS' : 'FULL'}) ===`);
  checkStaticRules();
  if (!STATIC_ONLY) {
    checkDiskAssets();
    await runPlaywrightChecks();
  }

  console.log(`\n=== SUMMARY: ${passCount} PASS, ${failCount} FAIL, ${warnCount} WARN ===`);
  if (failures.length > 0) {
    console.error('\nFailures:');
    for (const f of failures.slice(0, 40)) console.error(`  - ${f}`);
  }
  if (failCount > 0) process.exitCode = 1;
}

main().catch((err) => {
  console.error('Fatal error in verify-all-topic-posters.mjs:', err);
  process.exit(1);
});
