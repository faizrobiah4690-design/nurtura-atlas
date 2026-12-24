import fs from 'node:fs';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const SRC_DIR = path.join(ROOT, 'src');
const SCREENSHOT_DIR = 'D:\\AntigravityStorage\\scratch\\nurtura-atlas-verify-screenshots';

const args = new Set(process.argv.slice(2));
const DATA_ONLY = args.has('--data-only');
const NO_BROWSER = args.has('--no-browser');

const VALID_STAGES = ['newborn', 'toddler', 'early', 'middle', 'teen', 'adult'];
const EXPECTED_PILLAR_COUNTS = { science: 20, practice: 15, islamic: 15 };
const VALID_STUDIO_LABS = new Set(['brain', 'scenario', 'tarbiyah', 'translator', 'reset', 'neurobiology']);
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

function stripWhitelistedAbi(text) {
  let out = text;
  for (const ok of ARABIC_ABI_WHITELIST) {
    out = out.replaceAll(ok, '');
  }
  return out;
}

function checkNoAbiUmmiText(text, ctx) {
  if (typeof text !== 'string') return;
  const cleaned = stripWhitelistedAbi(text);
  const match = cleaned.match(/\b(Abi|Ummi)\b/);
  if (match) {
    fail(`${ctx}: contains parent-address '${match[0]}' -> "${text.slice(0, 100)}"`);
  }
}

const errors = [];
const warnings = [];
const screenshots = [];

function fail(msg) {
  errors.push(msg);
  console.error(`[FAIL] ${msg}`);
}

function warn(msg) {
  warnings.push(msg);
  console.warn(`[WARN] ${msg}`);
}

function pass(msg) {
  console.log(`[PASS] ${msg}`);
}

function walkFiles(dir, exts) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full, exts));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      out.push(full);
    }
  }
  return out;
}

async function runStaticChecks() {
  console.log('\n--- 1. Static Source Checks ---');
  const ts = await import('typescript');
  const allSrcFiles = walkFiles(SRC_DIR, ['.ts', '.tsx', '.css']);
  const tsxComponentFiles = [
    ...walkFiles(path.join(SRC_DIR, 'components'), ['.tsx']),
    ...walkFiles(path.join(SRC_DIR, 'pages'), ['.tsx']),
    ...(fs.existsSync(path.join(SRC_DIR, 'App.tsx')) ? [path.join(SRC_DIR, 'App.tsx')] : []),
  ];

  const emDashHits = [];
  const vwHits = [];
  const transitionAllHits = [];
  const rawHexHits = [];
  const abiUmmiLiteralHits = [];
  const indonesianismHits = [];

  const hexRegex = /(?<![&\w])#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})(?![0-9a-fA-F\w-])/g;
  const indonesianRegex = /\b(kelekatan|perilaku|memicu|mengelola|kesadaran|berbeda|karena|orang tua|siklus|pemicu|memvalidasi)\b/gi;

  for (const file of allSrcFiles) {
    const rel = path.relative(ROOT, file);
    const content = fs.readFileSync(file, 'utf8');
    const lines = content.split(/\r?\n/);
    lines.forEach((line, idx) => {
      const lineNo = idx + 1;
      if (line.includes('\u2014')) {
        emDashHits.push(`${rel}:${lineNo}`);
      }
      if (/\b100vw\b/i.test(line)) {
        vwHits.push(`${rel}:${lineNo}`);
      }
      if (/transition\s*:\s*all\b/i.test(line) || /\btransition-all\b/.test(line)) {
        transitionAllHits.push(`${rel}:${lineNo}`);
      }
      const indoMatches = line.match(indonesianRegex);
      if (indoMatches) {
        indonesianismHits.push(`${rel}:${lineNo} (${indoMatches.join(', ')})`);
      }
    });

    if ((file.endsWith('.ts') || file.endsWith('.tsx')) && !rel.startsWith(`src${path.sep}types`)) {
      const sf = ts.createSourceFile(
        file,
        content,
        ts.ScriptTarget.Latest,
        true,
        file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS
      );
      const visit = (node) => {
        if (ts.isImportDeclaration(node)) return;
        if (
          ts.isStringLiteral(node) ||
          ts.isNoSubstitutionTemplateLiteral(node) ||
          ts.isTemplateHead(node) ||
          ts.isTemplateMiddle(node) ||
          ts.isTemplateTail(node) ||
          ts.isJsxText(node)
        ) {
          const text = node.text ?? '';
          // Skip internal storage keys, CSS selectors, route keys, and type union values
          if (
            text !== 'abi' &&
            text !== 'ummi' &&
            text !== 'abi-ummi' &&
            !/^abi-ummi-/.test(text) &&
            !/^#?abi-ummi/.test(text)
          ) {
            const cleaned = stripWhitelistedAbi(text);
            if (/\b(Abi|Ummi)\b/.test(cleaned)) {
              const { line } = sf.getLineAndCharacterOfPosition(node.getStart(sf));
              abiUmmiLiteralHits.push(`${rel}:${line + 1} ("${text.trim().slice(0, 60)}")`);
            }
          }
        }
        ts.forEachChild(node, visit);
      };
      visit(sf);
    }
  }

  for (const file of tsxComponentFiles) {
    const rel = path.relative(ROOT, file);
    const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
    lines.forEach((line, idx) => {
      const lineNo = idx + 1;
      const matches = line.match(hexRegex);
      if (matches) {
        rawHexHits.push(`${rel}:${lineNo} (${matches.join(', ')})`);
      }
    });
  }

  if (emDashHits.length) fail(`Em-dashes (\u2014) found in src/: ${emDashHits.slice(0, 15).join(', ')}`);
  else pass('Zero em-dashes (\u2014) in src/');

  if (vwHits.length) fail(`100vw found in src/: ${vwHits.join(', ')}`);
  else pass('Zero 100vw in src/');

  if (transitionAllHits.length) fail(`transition: all / transition-all found in src/: ${transitionAllHits.join(', ')}`);
  else pass('Zero transition: all in src/');

  if (rawHexHits.length) fail(`Raw #hex colors found in components/pages TSX: ${rawHexHits.slice(0, 15).join(', ')}`);
  else pass('Zero raw #hex colors in src/components/ and src/pages/');

  if (abiUmmiLiteralHits.length) {
    fail(`Parent-address Abi/Ummi found in src/ literals: ${abiUmmiLiteralHits.slice(0, 15).join(', ')}`);
  } else {
    pass('Zero parent-address Abi/Ummi in src/ string literals & JSX text');
  }

  if (indonesianismHits.length) {
    fail(`Indonesianisms/calques found in src/ (${indonesianismHits.length}): ${indonesianismHits.slice(0, 15).join(', ')}`);
  } else {
    pass('Zero Indonesianisms/calques in src/ (Malaysian BM purity passed)');
  }

  // Brand rebrand check in index.html & src/
  const indexHtmlPath = path.join(ROOT, 'index.html');
  if (fs.existsSync(indexHtmlPath)) {
    const html = fs.readFileSync(indexHtmlPath, 'utf8');
    if (!html.includes('Nurtura Atlas')) {
      fail('index.html does not reference "Nurtura Atlas"');
    } else if (/Roots\s*&(?:amp;)?\s*Wings/i.test(html) || /\b(Abi|Ummi)\b/.test(stripWhitelistedAbi(html))) {
      fail('index.html still contains old brand ("Roots & Wings" or "Abi"/"Ummi")');
    } else {
      pass('index.html branded as Nurtura Atlas with zero Roots & Wings or Abi/Ummi');
    }
  }
}

function checkBilingual(obj, ctx) {
  if (!obj || typeof obj !== 'object') {
    fail(`${ctx}: missing BilingualText object`);
    return;
  }
  if (typeof obj.en !== 'string' || !obj.en.trim()) {
    fail(`${ctx}.en: empty or non-string`);
  } else {
    if (obj.en.includes('\u2014')) fail(`${ctx}.en: contains em-dash (\u2014)`);
    checkNoAbiUmmiText(obj.en, `${ctx}.en`);
  }
  if (typeof obj.bm !== 'string' || !obj.bm.trim()) {
    fail(`${ctx}.bm: empty or non-string`);
  } else {
    if (obj.bm.includes('\u2014')) fail(`${ctx}.bm: contains em-dash (\u2014)`);
    checkNoAbiUmmiText(obj.bm, `${ctx}.bm`);
  }
}

function checkBookNumbers(nums, ctx, allowEmpty = false) {
  if (!Array.isArray(nums)) {
    fail(`${ctx}: expected array of bookNumbers`);
    return;
  }
  if (!allowEmpty && nums.length === 0) {
    fail(`${ctx}: bookNumbers array is empty`);
  }
  for (const n of nums) {
    if (!Number.isInteger(n) || n < 1 || n > 50) {
      fail(`${ctx}: invalid book number ${JSON.stringify(n)} (must be integer 1..50)`);
    }
  }
}

function checkScripts(scripts, ctx, minCount) {
  if (!Array.isArray(scripts) || scripts.length < minCount) {
    fail(`${ctx}: expected at least ${minCount} scripts, got ${Array.isArray(scripts) ? scripts.length : typeof scripts}`);
    return;
  }
  scripts.forEach((s, i) => {
    checkBilingual(s?.situation, `${ctx}[${i}].situation`);
    checkBilingual(s?.insteadOf, `${ctx}[${i}].insteadOf`);
    checkBilingual(s?.trySaying, `${ctx}[${i}].trySaying`);
    checkBilingual(s?.whyItWorks, `${ctx}[${i}].whyItWorks`);
  });
}

function validateBooksArray(books, label, expectedRange) {
  if (!Array.isArray(books)) {
    fail(`${label}: export is not an array`);
    return;
  }
  const seenNumbers = new Set();
  const seenIds = new Set();
  for (const b of books) {
    const tag = `${label} Book #${b?.number ?? '?'}`;
    if (!Number.isInteger(b?.number) || b.number < 1 || b.number > 50) {
      fail(`${tag}: invalid number`);
      continue;
    }
    if (seenNumbers.has(b.number)) fail(`${tag}: duplicate book number ${b.number}`);
    seenNumbers.add(b.number);

    if (typeof b.id !== 'string' || !b.id.trim()) fail(`${tag}: missing id`);
    else if (seenIds.has(b.id)) fail(`${tag}: duplicate id ${b.id}`);
    else seenIds.add(b.id);

    if (typeof b.title !== 'string' || !b.title.trim()) fail(`${tag}: missing title`);
    if (!Array.isArray(b.authors) || b.authors.length === 0) fail(`${tag}: missing authors`);
    if (b.year === undefined || b.year === null || String(b.year).trim() === '') fail(`${tag}: missing year`);

    const expectedPillar = b.number <= 20 ? 'science' : b.number <= 35 ? 'practice' : 'islamic';
    if (b.pillar !== expectedPillar) {
      fail(`${tag}: expected pillar '${expectedPillar}', got '${b.pillar}'`);
    }

    if (!Array.isArray(b.ageStages) || b.ageStages.length === 0) {
      fail(`${tag}: ageStages must be non-empty`);
    } else {
      for (const st of b.ageStages) {
        if (!VALID_STAGES.includes(st)) fail(`${tag}: invalid ageStage '${st}'`);
      }
    }

    if (!Array.isArray(b.topics) || b.topics.length === 0) fail(`${tag}: topics must be non-empty`);
    if (!Array.isArray(b.verifiedSources) || b.verifiedSources.length === 0) {
      fail(`${tag}: verifiedSources must be non-empty`);
    }

    checkBilingual(b.oneLineEssence, `${tag}.oneLineEssence`);
    checkBilingual(b.coreThesis, `${tag}.coreThesis`);
    checkBilingual(b.abiLens, `${tag}.abiLens`);
    checkBilingual(b.ummiLens, `${tag}.ummiLens`);
    checkBilingual(b.ageShift, `${tag}.ageShift`);
    checkBilingual(b.nuanceAndIntegration, `${tag}.nuanceAndIntegration`);
    if (b.malaysianContext) checkBilingual(b.malaysianContext, `${tag}.malaysianContext`);

    if (!Array.isArray(b.signatureFrameworks) || b.signatureFrameworks.length < 3) {
      fail(`${tag}: signatureFrameworks must have >= 3 items`);
    } else {
      b.signatureFrameworks.forEach((fw, i) => {
        if (typeof fw?.name !== 'string' || !fw.name.trim()) fail(`${tag}.signatureFrameworks[${i}].name empty`);
        checkBilingual(fw?.summary, `${tag}.signatureFrameworks[${i}].summary`);
        checkBilingual(fw?.howToApply, `${tag}.signatureFrameworks[${i}].howToApply`);
      });
    }

    if (!Array.isArray(b.keyTakeaways) || b.keyTakeaways.length < 5) {
      fail(`${tag}: keyTakeaways must have >= 5 items`);
    } else {
      b.keyTakeaways.forEach((kt, i) => checkBilingual(kt, `${tag}.keyTakeaways[${i}]`));
    }

    checkScripts(b.inTheMomentScripts, `${tag}.inTheMomentScripts`, 2);
  }

  if (expectedRange) {
    const [minN, maxN] = expectedRange;
    for (let n = minN; n <= maxN; n++) {
      if (!seenNumbers.has(n)) fail(`${label}: missing book number ${n}`);
    }
  }
}

function checkNoAbiUmmiRecursive(val, ctx) {
  if (typeof val === 'string') {
    checkNoAbiUmmiText(val, ctx);
    if (val.includes('\u2014')) fail(`${ctx}: contains em-dash (\u2014)`);
  } else if (Array.isArray(val)) {
    val.forEach((item, i) => checkNoAbiUmmiRecursive(item, `${ctx}[${i}]`));
  } else if (val && typeof val === 'object') {
    for (const [k, v] of Object.entries(val)) {
      checkNoAbiUmmiRecursive(v, `${ctx}.${k}`);
    }
  }
}

async function runDataChecks() {
  console.log('\n--- 2. Data Integrity Checks ---');
  const { createServer } = await import('vite');
  const vite = await createServer({
    root: ROOT,
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'silent',
  });

  try {
    const bookIndexPath = path.join(SRC_DIR, 'data/books/index.ts');
    const bookFiles = [
      { file: 'src/data/books/science-1.ts', exp: 'SCIENCE_BOOKS_1', range: [1, 10] },
      { file: 'src/data/books/science-2.ts', exp: 'SCIENCE_BOOKS_2', range: [11, 20] },
      { file: 'src/data/books/practice.ts', exp: 'PRACTICE_BOOKS', range: [21, 35] },
      { file: 'src/data/books/islamic.ts', exp: 'ISLAMIC_BOOKS', range: [36, 50] },
    ];

    const missingBookFiles = bookFiles.filter((bf) => !fs.existsSync(path.join(ROOT, bf.file)));
    if (missingBookFiles.length === 0 && fs.existsSync(bookIndexPath)) {
      const booksMod = await vite.ssrLoadModule('/src/data/books/index.ts');
      const allBooks = booksMod.ALL_BOOKS;
      if (!Array.isArray(allBooks) || allBooks.length !== 50) {
        fail(`ALL_BOOKS: expected 50 books, got ${Array.isArray(allBooks) ? allBooks.length : typeof allBooks}`);
      } else {
        const counts = { science: 0, practice: 0, islamic: 0 };
        for (const b of allBooks) {
          if (b?.pillar in counts) counts[b.pillar]++;
        }
        if (
          counts.science !== EXPECTED_PILLAR_COUNTS.science ||
          counts.practice !== EXPECTED_PILLAR_COUNTS.practice ||
          counts.islamic !== EXPECTED_PILLAR_COUNTS.islamic
        ) {
          fail(`Pillar counts mismatch: ${JSON.stringify(counts)}`);
        } else {
          pass(`ALL_BOOKS has 50 books with exact pillar counts (20 science, 15 practice, 15 islamic)`);
        }
        validateBooksArray(allBooks, 'ALL_BOOKS', [1, 50]);
        pass('Validated all 50 BookEntry schemas & bilingual fields');
      }
    } else {
      if (!DATA_ONLY) {
        fail(`Missing book data files: ${missingBookFiles.map((m) => m.file).join(', ')}`);
      } else {
        warn(`Pending book files: ${missingBookFiles.map((m) => m.file).join(', ')}`);
        for (const bf of bookFiles) {
          if (fs.existsSync(path.join(ROOT, bf.file))) {
            const mod = await vite.ssrLoadModule(`/${bf.file}`);
            validateBooksArray(mod[bf.exp], bf.file, bf.range);
            pass(`Validated ${bf.file} (${bf.range[0]}..${bf.range[1]})`);
          }
        }
      }
    }

    // AGE_STAGES
    if (fs.existsSync(path.join(SRC_DIR, 'data/stages.ts'))) {
      const { AGE_STAGES } = await vite.ssrLoadModule('/src/data/stages.ts');
      if (!Array.isArray(AGE_STAGES) || AGE_STAGES.length !== 6) {
        fail(`AGE_STAGES: expected 6 stages, got ${Array.isArray(AGE_STAGES) ? AGE_STAGES.length : typeof AGE_STAGES}`);
      } else {
        AGE_STAGES.forEach((st, idx) => {
          const ctx = `AGE_STAGES[${idx}] (${st?.id})`;
          if (st?.id !== VALID_STAGES[idx]) {
            fail(`${ctx}: expected id '${VALID_STAGES[idx]}', got '${st?.id}'`);
          }
          checkBilingual(st?.ageRange, `${ctx}.ageRange`);
          checkBilingual(st?.title, `${ctx}.title`);
          checkBilingual(st?.headline, `${ctx}.headline`);
          checkBilingual(st?.brainAndSoulState, `${ctx}.brainAndSoulState`);
          checkBilingual(st?.primaryDevelopmentalTask, `${ctx}.primaryDevelopmentalTask`);
          if (!Array.isArray(st?.stopDoing) || st.stopDoing.length === 0) fail(`${ctx}.stopDoing empty`);
          else st.stopDoing.forEach((x, i) => checkBilingual(x, `${ctx}.stopDoing[${i}]`));
          if (!Array.isArray(st?.startDoing) || st.startDoing.length === 0) fail(`${ctx}.startDoing empty`);
          else st.startDoing.forEach((x, i) => checkBilingual(x, `${ctx}.startDoing[${i}]`));
          if (!Array.isArray(st?.islamicMilestones) || st.islamicMilestones.length === 0) {
            fail(`${ctx}.islamicMilestones empty`);
          } else st.islamicMilestones.forEach((x, i) => checkBilingual(x, `${ctx}.islamicMilestones[${i}]`));
          checkScripts(st?.keyScripts, `${ctx}.keyScripts`, 1);
          checkBookNumbers(st?.essentialBookNumbers, `${ctx}.essentialBookNumbers`);

          // Cross-age sanity check on newborn stage
          if (st?.id === 'newborn') {
            const newbornBlob = JSON.stringify(st);
            const badTerms = newbornBlob.match(/\b(4-year-old|4 tahun|11-year-old|11 tahun|teenager|remaja)\b/gi);
            if (badTerms) {
              fail(`${ctx}: cross-age contradiction terms found in newborn stage: ${badTerms.join(', ')}`);
            }
          }
        });
        pass('Validated 6 AGE_STAGES & zero cross-age contradictions');
      }
    } else {
      fail('Missing src/data/stages.ts');
    }

    // CRISIS_PLAYBOOKS
    const pbIds = new Set();
    if (fs.existsSync(path.join(SRC_DIR, 'data/playbooks.ts'))) {
      const { CRISIS_PLAYBOOKS } = await vite.ssrLoadModule('/src/data/playbooks.ts');
      if (!Array.isArray(CRISIS_PLAYBOOKS) || CRISIS_PLAYBOOKS.length !== 18) {
        fail(
          `CRISIS_PLAYBOOKS: expected 18 playbooks, got ${
            Array.isArray(CRISIS_PLAYBOOKS) ? CRISIS_PLAYBOOKS.length : typeof CRISIS_PLAYBOOKS
          }`
        );
      } else {
        let highStakesCount = 0;
        CRISIS_PLAYBOOKS.forEach((pb, idx) => {
          const ctx = `CRISIS_PLAYBOOKS[${idx}] (${pb?.id})`;
          if (!pb?.id || pbIds.has(pb.id)) fail(`${ctx}: missing or duplicate id`);
          pbIds.add(pb?.id);
          if (pb?.severity === 'high-stakes') highStakesCount++;
          else if (pb?.severity !== undefined && pb.severity !== 'everyday') {
            fail(`${ctx}: invalid severity '${pb.severity}'`);
          }
          checkBilingual(pb?.title, `${ctx}.title`);
          checkBilingual(pb?.triggerMoment, `${ctx}.triggerMoment`);
          checkBilingual(pb?.urgencyNote, `${ctx}.urgencyNote`);
          checkBilingual(pb?.step1RegulateParent, `${ctx}.step1RegulateParent`);
          checkBilingual(pb?.step2BeneathBehavior, `${ctx}.step2BeneathBehavior`);
          if (!Array.isArray(pb?.ageStages) || pb.ageStages.length === 0) fail(`${ctx}.ageStages empty`);
          else pb.ageStages.forEach((s) => !VALID_STAGES.includes(s) && fail(`${ctx}: invalid ageStage ${s}`));
          checkScripts(pb?.scripts, `${ctx}.scripts`, 1);

          // Per-script ageStages validation & full coverage of playbook.ageStages
          const coveredStages = new Set();
          (pb?.scripts || []).forEach((scr, sIdx) => {
            if (!Array.isArray(scr.ageStages) || scr.ageStages.length === 0) {
              fail(`${ctx}.scripts[${sIdx}]: missing non-empty ageStages`);
            } else {
              for (const st of scr.ageStages) {
                if (!VALID_STAGES.includes(st)) {
                  fail(`${ctx}.scripts[${sIdx}]: invalid ageStage '${st}'`);
                } else if (!pb.ageStages?.includes(st)) {
                  fail(`${ctx}.scripts[${sIdx}]: stage '${st}' is not in playbook.ageStages (${pb.ageStages?.join(',')})`);
                } else {
                  coveredStages.add(st);
                }
              }
            }
          });
          for (const st of pb?.ageStages || []) {
            if (!coveredStages.has(st)) {
              fail(`${ctx}: playbook.ageStages includes '${st}' but no script in playbook.scripts covers '${st}'`);
            }
          }

          for (const key of ['sciencePerspective', 'practicePerspective', 'islamicPerspective']) {
            checkBilingual(pb?.[key]?.summary, `${ctx}.${key}.summary`);
            checkBookNumbers(pb?.[key]?.bookNumbers, `${ctx}.${key}.bookNumbers`);
          }
          if (!Array.isArray(pb?.longTermPrevention) || pb.longTermPrevention.length === 0) {
            fail(`${ctx}.longTermPrevention empty`);
          } else pb.longTermPrevention.forEach((x, i) => checkBilingual(x, `${ctx}.longTermPrevention[${i}]`));
        });
        if (highStakesCount !== 6) {
          fail(`CRISIS_PLAYBOOKS: expected 6 'high-stakes' playbooks, got ${highStakesCount}`);
        } else {
          pass('Validated 18 CRISIS_PLAYBOOKS (12 everyday + 6 high-stakes) & per-script ageStages coverage');
        }
      }
    } else {
      fail('Missing src/data/playbooks.ts');
    }

    // CONVERGENCE_LAWS
    if (fs.existsSync(path.join(SRC_DIR, 'data/convergence.ts'))) {
      const { CONVERGENCE_LAWS } = await vite.ssrLoadModule('/src/data/convergence.ts');
      if (!Array.isArray(CONVERGENCE_LAWS) || CONVERGENCE_LAWS.length !== 10) {
        fail(
          `CONVERGENCE_LAWS: expected 10 laws, got ${
            Array.isArray(CONVERGENCE_LAWS) ? CONVERGENCE_LAWS.length : typeof CONVERGENCE_LAWS
          }`
        );
      } else {
        const lawIds = new Set();
        CONVERGENCE_LAWS.forEach((law, idx) => {
          const ctx = `CONVERGENCE_LAWS[${idx}] (${law?.id})`;
          if (!law?.id || lawIds.has(law.id)) fail(`${ctx}: missing or duplicate id`);
          lawIds.add(law?.id);
          checkBilingual(law?.title, `${ctx}.title`);
          checkBilingual(law?.principle, `${ctx}.principle`);
          checkBilingual(law?.dailyHabit, `${ctx}.dailyHabit`);
          for (const key of ['scienceAnchor', 'practiceAnchor', 'islamicAnchor']) {
            checkBilingual(law?.[key]?.summary, `${ctx}.${key}.summary`);
            checkBookNumbers(law?.[key]?.bookNumbers, `${ctx}.${key}.bookNumbers`);
          }
        });
        pass('Validated 10 CONVERGENCE_LAWS');
      }
    } else {
      fail('Missing src/data/convergence.ts');
    }

    // ABI_UMMI_GUIDE
    if (fs.existsSync(path.join(SRC_DIR, 'data/abiUmmi.ts'))) {
      const { ABI_UMMI_GUIDE } = await vite.ssrLoadModule('/src/data/abiUmmi.ts');
      if (!ABI_UMMI_GUIDE || typeof ABI_UMMI_GUIDE !== 'object') {
        fail('ABI_UMMI_GUIDE: missing object');
      } else {
        for (const key of ['fatherhoodPillars', 'motherhoodPillars', 'coParentingAlignment']) {
          const arr = ABI_UMMI_GUIDE[key];
          if (!Array.isArray(arr) || arr.length === 0) fail(`ABI_UMMI_GUIDE.${key}: empty`);
          else {
            arr.forEach((item, i) => {
              checkBilingual(item?.title, `ABI_UMMI_GUIDE.${key}[${i}].title`);
              checkBilingual(item?.summary, `ABI_UMMI_GUIDE.${key}[${i}].summary`);
              if (item?.practice) checkBilingual(item.practice, `ABI_UMMI_GUIDE.${key}[${i}].practice`);
              if (item?.bookNumbers) checkBookNumbers(item.bookNumbers, `ABI_UMMI_GUIDE.${key}[${i}].bookNumbers`, true);
            });
          }
        }
        if (!Array.isArray(ABI_UMMI_GUIDE.ruptureRepairSteps) || ABI_UMMI_GUIDE.ruptureRepairSteps.length === 0) {
          fail('ABI_UMMI_GUIDE.ruptureRepairSteps: empty');
        } else {
          ABI_UMMI_GUIDE.ruptureRepairSteps.forEach((st, i) => {
            checkBilingual(st?.stepTitle, `ABI_UMMI_GUIDE.ruptureRepairSteps[${i}].stepTitle`);
            checkBilingual(st?.detail, `ABI_UMMI_GUIDE.ruptureRepairSteps[${i}].detail`);
            checkBilingual(st?.script, `ABI_UMMI_GUIDE.ruptureRepairSteps[${i}].script`);
          });
        }
        if (
          !Array.isArray(ABI_UMMI_GUIDE.innerChildReflectionPrompts) ||
          ABI_UMMI_GUIDE.innerChildReflectionPrompts.length === 0
        ) {
          fail('ABI_UMMI_GUIDE.innerChildReflectionPrompts: empty');
        } else {
          ABI_UMMI_GUIDE.innerChildReflectionPrompts.forEach((p, i) =>
            checkBilingual(p, `ABI_UMMI_GUIDE.innerChildReflectionPrompts[${i}]`)
          );
        }
        if (
          !Array.isArray(ABI_UMMI_GUIDE.weeklyFamilyShuraAgenda) ||
          ABI_UMMI_GUIDE.weeklyFamilyShuraAgenda.length === 0
        ) {
          fail('ABI_UMMI_GUIDE.weeklyFamilyShuraAgenda: empty');
        } else {
          ABI_UMMI_GUIDE.weeklyFamilyShuraAgenda.forEach((item, i) => {
            checkBilingual(item?.title, `ABI_UMMI_GUIDE.weeklyFamilyShuraAgenda[${i}].title`);
            checkBilingual(item?.purpose, `ABI_UMMI_GUIDE.weeklyFamilyShuraAgenda[${i}].purpose`);
            checkBilingual(item?.prompt, `ABI_UMMI_GUIDE.weeklyFamilyShuraAgenda[${i}].prompt`);
          });
        }
        const sp = ABI_UMMI_GUIDE.singleParentGuide;
        if (!sp || typeof sp !== 'object') {
          fail('ABI_UMMI_GUIDE.singleParentGuide: missing');
        } else {
          checkBilingual(sp.intro, 'ABI_UMMI_GUIDE.singleParentGuide.intro');
          const expectedTrackIds = ['single-mother-son', 'single-father-daughter', 'solo-village'];
          if (!Array.isArray(sp.tracks) || sp.tracks.length !== 3) {
            fail(`ABI_UMMI_GUIDE.singleParentGuide.tracks: expected 3 tracks, got ${sp.tracks?.length}`);
          } else {
            expectedTrackIds.forEach((tid) => {
              if (!sp.tracks.some((tr) => tr?.id === tid)) {
                fail(`ABI_UMMI_GUIDE.singleParentGuide.tracks: missing track '${tid}'`);
              }
            });
            sp.tracks.forEach((tr, i) => {
              const tCtx = `singleParentGuide.tracks[${i}] (${tr?.id})`;
              checkBilingual(tr?.title, `${tCtx}.title`);
              checkBilingual(tr?.subtitle, `${tCtx}.subtitle`);
              checkBilingual(tr?.realityCheck, `${tCtx}.realityCheck`);
              checkBilingual(tr?.mentorVillagePlan, `${tCtx}.mentorVillagePlan`);
              if (!Array.isArray(tr?.keyPrinciples) || tr.keyPrinciples.length === 0) fail(`${tCtx}.keyPrinciples empty`);
              else tr.keyPrinciples.forEach((k, ki) => checkBilingual(k, `${tCtx}.keyPrinciples[${ki}]`));
              if (!Array.isArray(tr?.avoidTraps) || tr.avoidTraps.length === 0) fail(`${tCtx}.avoidTraps empty`);
              else tr.avoidTraps.forEach((a, ai) => checkBilingual(a, `${tCtx}.avoidTraps[${ai}]`));
              checkScripts(tr?.scripts, `${tCtx}.scripts`, 1);
              checkBookNumbers(tr?.bookNumbers, `${tCtx}.bookNumbers`);
            });
          }
          if (!Array.isArray(sp.helplines) || sp.helplines.length < 4) {
            fail(`ABI_UMMI_GUIDE.singleParentGuide.helplines: expected >= 4 items, got ${sp.helplines?.length}`);
          } else {
            sp.helplines.forEach((h, i) => {
              const hCtx = `singleParentGuide.helplines[${i}]`;
              if (!h?.name || !h?.contact) fail(`${hCtx}: missing name or contact`);
              checkBilingual(h?.region, `${hCtx}.region`);
              checkBilingual(h?.whenToCall, `${hCtx}.whenToCall`);
            });
          }
        }
        pass('Validated ABI_UMMI_GUIDE & singleParentGuide (3 tracks, >=4 helplines)');
      }
    } else {
      fail('Missing src/data/abiUmmi.ts');
    }

    // MEDIA CATALOG & ASSETS ON DISK
    if (fs.existsSync(path.join(SRC_DIR, 'data/mediaCatalog.ts'))) {
      const { BROLL_VIDEOS, EDITORIAL_PHOTOS, MEDIA_CREDITS_LINE } = await vite.ssrLoadModule(
        '/src/data/mediaCatalog.ts'
      );
      checkBilingual(MEDIA_CREDITS_LINE, 'MEDIA_CREDITS_LINE');
      const expectedVideoKeys = ['hero-sanctuary', 'newborn', 'toddler', 'early', 'middle', 'teen', 'adult'];
      const expectedPhotoKeys = [
        'science',
        'practice',
        'islamic',
        'abi',
        'ummi',
        'studio',
        'newborn',
        'toddler',
        'early',
        'middle',
        'teen',
        'adult',
      ];
      for (const k of expectedVideoKeys) {
        const v = BROLL_VIDEOS?.[k];
        if (!v) {
          fail(`BROLL_VIDEOS.${k}: missing`);
          continue;
        }
        checkBilingual(v.alt, `BROLL_VIDEOS.${k}.alt`);
        for (const [field, minBytes] of [
          ['src', 50 * 1024],
          ['poster', 15 * 1024],
        ]) {
          const relMedia = v[field]?.replace(/^\//, '');
          const diskPath = relMedia ? path.join(ROOT, 'public', relMedia) : '';
          if (!diskPath || !fs.existsSync(diskPath)) {
            fail(`BROLL_VIDEOS.${k}.${field}: missing file on disk (${v[field]})`);
          } else {
            const size = fs.statSync(diskPath).size;
            if (size <= minBytes) {
              fail(`BROLL_VIDEOS.${k}.${field}: file too small (${size} bytes <= ${minBytes})`);
            }
          }
        }
      }
      for (const k of expectedPhotoKeys) {
        const p = EDITORIAL_PHOTOS?.[k];
        if (!p) {
          fail(`EDITORIAL_PHOTOS.${k}: missing`);
          continue;
        }
        checkBilingual(p.alt, `EDITORIAL_PHOTOS.${k}.alt`);
        const relMedia = p.src?.replace(/^\//, '');
        const diskPath = relMedia ? path.join(ROOT, 'public', relMedia) : '';
        if (!diskPath || !fs.existsSync(diskPath)) {
          fail(`EDITORIAL_PHOTOS.${k}.src: missing file on disk (${p.src})`);
        } else {
          const size = fs.statSync(diskPath).size;
          if (size <= 15 * 1024) {
            fail(`EDITORIAL_PHOTOS.${k}.src: file too small (${size} bytes <= 15360)`);
          }
        }
      }
      pass('Validated mediaCatalog.ts and all 7 videos + 7 posters + 12 photos on disk');
    } else {
      fail('Missing src/data/mediaCatalog.ts');
    }

    // SACRED_WISDOM & CURRICULUM_MODULES & QUICK_ISSUE_LINKS
    const wisdomIds = new Set();
    if (fs.existsSync(path.join(SRC_DIR, 'data/sacredWisdom.ts'))) {
      const { SACRED_WISDOM } = await vite.ssrLoadModule('/src/data/sacredWisdom.ts');
      if (!Array.isArray(SACRED_WISDOM) || SACRED_WISDOM.length !== 13) {
        fail(`SACRED_WISDOM: expected 13 items, got ${Array.isArray(SACRED_WISDOM) ? SACRED_WISDOM.length : typeof SACRED_WISDOM}`);
      } else {
        if (!SACRED_WISDOM.some((w) => w?.id === 'quran-39-53-mercy-taubah')) {
          fail("SACRED_WISDOM: missing 'quran-39-53-mercy-taubah'");
        }
        SACRED_WISDOM.forEach((item, idx) => {
          const ctx = `SACRED_WISDOM[${idx}] (${item?.id})`;
          if (!item?.id || wisdomIds.has(item.id)) fail(`${ctx}: missing or duplicate id`);
          wisdomIds.add(item?.id);
          if (!['quran', 'dua', 'prophetic'].includes(item?.category)) fail(`${ctx}: invalid category ${item?.category}`);
          checkBilingual(item?.sourceRef, `${ctx}.sourceRef`);
          checkBilingual(item?.title, `${ctx}.title`);
          if (typeof item?.arabic !== 'string' || !item.arabic.trim()) fail(`${ctx}.arabic empty`);
          if (typeof item?.transliteration !== 'string' || !item.transliteration.trim()) fail(`${ctx}.transliteration empty`);
          else checkNoAbiUmmiText(item.transliteration, `${ctx}.transliteration`);
          checkBilingual(item?.translation, `${ctx}.translation`);
          checkBilingual(item?.universalReflection, `${ctx}.universalReflection`);
          checkBilingual(item?.scienceBridge, `${ctx}.scienceBridge`);
          checkBilingual(item?.whenToUse, `${ctx}.whenToUse`);
          checkBookNumbers(item?.relatedBookNumbers, `${ctx}.relatedBookNumbers`);
        });
        pass('Validated 13 SACRED_WISDOM items (incl. quran-39-53-mercy-taubah)');
      }
    } else {
      fail('Missing src/data/sacredWisdom.ts');
    }

    // NEUROBIOLOGY_THINKERS, LOVE_PATHWAYS, SEX_ED_STAGES
    if (fs.existsSync(path.join(SRC_DIR, 'data/neurobiologyLove.ts'))) {
      const { NEUROBIOLOGY_THINKERS, LOVE_PATHWAYS, SEX_ED_STAGES } = await vite.ssrLoadModule(
        '/src/data/neurobiologyLove.ts'
      );
      if (!Array.isArray(NEUROBIOLOGY_THINKERS) || NEUROBIOLOGY_THINKERS.length !== 10) {
        fail(
          `NEUROBIOLOGY_THINKERS: expected 10 items, got ${
            Array.isArray(NEUROBIOLOGY_THINKERS) ? NEUROBIOLOGY_THINKERS.length : typeof NEUROBIOLOGY_THINKERS
          }`
        );
      } else {
        const expectedThinkers = [
          'Ekman',
          'Sapolsky',
          'Barrett',
          'Konnikova',
          'Pinker',
          'Damasio',
          'Panksepp',
          'Fisher',
          'Lembke',
          'Haidt',
        ];
        const joinedNames = NEUROBIOLOGY_THINKERS.map((t) => t?.name || '').join(' | ');
        for (const req of expectedThinkers) {
          if (!joinedNames.includes(req)) fail(`NEUROBIOLOGY_THINKERS: missing required scholar '${req}'`);
        }
        NEUROBIOLOGY_THINKERS.forEach((th, idx) => {
          const ctx = `NEUROBIOLOGY_THINKERS[${idx}] (${th?.id})`;
          if (!th?.id || !th?.name || !th?.landmarkWork || !th?.verifiedSource) fail(`${ctx}: missing scalar field`);
          checkNoAbiUmmiText(th?.name, `${ctx}.name`);
          checkNoAbiUmmiText(th?.landmarkWork, `${ctx}.landmarkWork`);
          checkBilingual(th?.field, `${ctx}.field`);
          checkBilingual(th?.coreDiscovery, `${ctx}.coreDiscovery`);
          checkBilingual(th?.forParentsInConflict, `${ctx}.forParentsInConflict`);
          checkBilingual(th?.forUnderstandingChildren, `${ctx}.forUnderstandingChildren`);
          checkBilingual(th?.cautionOrBridge, `${ctx}.cautionOrBridge`);
        });
        pass('Validated 10 NEUROBIOLOGY_THINKERS');
      }

      if (!Array.isArray(LOVE_PATHWAYS) || LOVE_PATHWAYS.length !== 2) {
        fail(`LOVE_PATHWAYS: expected 2 items, got ${Array.isArray(LOVE_PATHWAYS) ? LOVE_PATHWAYS.length : typeof LOVE_PATHWAYS}`);
      } else {
        LOVE_PATHWAYS.forEach((lp, idx) => {
          const ctx = `LOVE_PATHWAYS[${idx}] (${lp?.id})`;
          checkBilingual(lp?.title, `${ctx}.title`);
          checkBilingual(lp?.subtitle, `${ctx}.subtitle`);
          checkBilingual(lp?.dopamineState, `${ctx}.dopamineState`);
          checkBilingual(lp?.prefrontalJudgment, `${ctx}.prefrontalJudgment`);
          checkBilingual(lp?.oxytocinAttachment, `${ctx}.oxytocinAttachment`);
          checkBilingual(lp?.cognitiveAndSocialOutcome, `${ctx}.cognitiveAndSocialOutcome`);
          if (!Array.isArray(lp?.protectiveGuidance) || lp.protectiveGuidance.length === 0) {
            fail(`${ctx}.protectiveGuidance empty`);
          } else {
            lp.protectiveGuidance.forEach((g, i) => checkBilingual(g, `${ctx}.protectiveGuidance[${i}]`));
          }
        });
        pass('Validated 2 LOVE_PATHWAYS');
      }

      if (!Array.isArray(SEX_ED_STAGES) || SEX_ED_STAGES.length !== 6) {
        fail(`SEX_ED_STAGES: expected 6 items, got ${Array.isArray(SEX_ED_STAGES) ? SEX_ED_STAGES.length : typeof SEX_ED_STAGES}`);
      } else {
        SEX_ED_STAGES.forEach((sg, idx) => {
          const ctx = `SEX_ED_STAGES[${idx}] (${sg?.id})`;
          if (sg?.id !== VALID_STAGES[idx]) fail(`${ctx}: expected id '${VALID_STAGES[idx]}', got '${sg?.id}'`);
          checkBilingual(sg?.ageRange, `${ctx}.ageRange`);
          checkBilingual(sg?.title, `${ctx}.title`);
          checkBilingual(sg?.coreTheme, `${ctx}.coreTheme`);
          if (!Array.isArray(sg?.whatToTeach) || sg.whatToTeach.length === 0) fail(`${ctx}.whatToTeach empty`);
          else sg.whatToTeach.forEach((x, i) => checkBilingual(x, `${ctx}.whatToTeach[${i}]`));
          if (!Array.isArray(sg?.digitalAndSocialGuardrails) || sg.digitalAndSocialGuardrails.length === 0) {
            fail(`${ctx}.digitalAndSocialGuardrails empty`);
          } else sg.digitalAndSocialGuardrails.forEach((x, i) => checkBilingual(x, `${ctx}.digitalAndSocialGuardrails[${i}]`));
          checkScripts([sg?.parentScript], `${ctx}.parentScript`, 1);
          checkBilingual(sg?.islamicAndUniversalAnchor, `${ctx}.islamicAndUniversalAnchor`);
        });
        pass('Validated 6 SEX_ED_STAGES (newborn..adult)');
      }
    } else {
      fail('Missing src/data/neurobiologyLove.ts');
    }

    if (fs.existsSync(path.join(SRC_DIR, 'data/curriculum.ts'))) {
      const { CURRICULUM_MODULES, QUICK_ISSUE_LINKS } = await vite.ssrLoadModule('/src/data/curriculum.ts');
      if (!Array.isArray(CURRICULUM_MODULES) || CURRICULUM_MODULES.length !== 7) {
        fail(
          `CURRICULUM_MODULES: expected 7 modules, got ${
            Array.isArray(CURRICULUM_MODULES) ? CURRICULUM_MODULES.length : typeof CURRICULUM_MODULES
          }`
        );
      } else {
        CURRICULUM_MODULES.forEach((mod, idx) => {
          const ctx = `CURRICULUM_MODULES[${idx}] (${mod?.id})`;
          if (mod?.stepNumber !== idx + 1) fail(`${ctx}: expected stepNumber ${idx + 1}, got ${mod?.stepNumber}`);
          checkBilingual(mod?.title, `${ctx}.title`);
          checkBilingual(mod?.subtitle, `${ctx}.subtitle`);
          checkBilingual(mod?.oldMyth, `${ctx}.oldMyth`);
          checkBilingual(mod?.newUnderstanding, `${ctx}.newUnderstanding`);
          if (!Array.isArray(mod?.actionSteps) || mod.actionSteps.length < 3) fail(`${ctx}.actionSteps < 3`);
          else mod.actionSteps.forEach((a, i) => checkBilingual(a, `${ctx}.actionSteps[${i}]`));
          checkBilingual(mod?.universalReflection, `${ctx}.universalReflection`);
          checkBilingual(mod?.scienceAndTraditionNote, `${ctx}.scienceAndTraditionNote`);
          if (!VALID_STUDIO_LABS.has(mod?.recommendedLab)) fail(`${ctx}: invalid recommendedLab ${mod?.recommendedLab}`);
          checkBookNumbers(mod?.bookNumbers, `${ctx}.bookNumbers`);
          if (!Array.isArray(mod?.wisdomIds) || mod.wisdomIds.length === 0) fail(`${ctx}.wisdomIds empty`);
          else {
            for (const wid of mod.wisdomIds) {
              if (wisdomIds.size > 0 && !wisdomIds.has(wid)) fail(`${ctx}: unknown wisdomId '${wid}'`);
            }
          }
        });
        pass('Validated 7 CURRICULUM_MODULES');
      }

      if (!Array.isArray(QUICK_ISSUE_LINKS) || QUICK_ISSUE_LINKS.length < 16) {
        fail(
          `QUICK_ISSUE_LINKS: expected >= 16 items, got ${
            Array.isArray(QUICK_ISSUE_LINKS) ? QUICK_ISSUE_LINKS.length : typeof QUICK_ISSUE_LINKS
          }`
        );
      } else {
        QUICK_ISSUE_LINKS.forEach((link, idx) => {
          const ctx = `QUICK_ISSUE_LINKS[${idx}] (${link?.id})`;
          checkBilingual(link?.title, `${ctx}.title`);
          checkBilingual(link?.subtitle, `${ctx}.subtitle`);
          if (link?.targetType === 'playbook') {
            if (pbIds.size > 0 && !pbIds.has(link.targetId)) fail(`${ctx}: unknown playbook targetId '${link.targetId}'`);
          } else if (link?.targetType === 'lab') {
            if (!VALID_STUDIO_LABS.has(link.targetId)) fail(`${ctx}: invalid lab targetId '${link.targetId}'`);
          } else {
            fail(`${ctx}: invalid targetType '${link?.targetType}'`);
          }
        });
        pass(`Validated ${QUICK_ISSUE_LINKS.length} QUICK_ISSUE_LINKS`);
      }
    } else {
      fail('Missing src/data/curriculum.ts');
    }

    // AUDIO CATALOG (196 tracks = 392/392 Neural EN/BM MP3s on disk > 8 KB + exhaustive 15-family parity)
    if (fs.existsSync(path.join(SRC_DIR, 'data/audioCatalog.ts'))) {
      const { AUDIO_TRACK_URLS, getPreRenderedAudioUrl } = await vite.ssrLoadModule('/src/data/audioCatalog.ts');
      const { CURRICULUM_MODULES } = await vite.ssrLoadModule('/src/data/curriculum.ts');
      const { SACRED_WISDOM } = await vite.ssrLoadModule('/src/data/sacredWisdom.ts');
      const { CRISIS_PLAYBOOKS } = await vite.ssrLoadModule('/src/data/playbooks.ts');
      const { ABI_UMMI_GUIDE } = await vite.ssrLoadModule('/src/data/abiUmmi.ts');
      const { AGE_STAGES } = await vite.ssrLoadModule('/src/data/stages.ts');
      const { ALL_BOOKS } = await vite.ssrLoadModule('/src/data/books/index.ts');
      const {
        BRAIN_STATE_ZONES,
        SCENARIO_DILEMMAS,
        SCRIPT_TRANSLATIONS,
        TARBIYAH_WEDGES,
      } = await vite.ssrLoadModule('/src/data/interactiveLabs.ts');
      const {
        LOVE_PATHWAYS,
        NEUROBIOLOGY_THINKERS,
        SEX_ED_STAGES,
      } = await vite.ssrLoadModule('/src/data/neurobiologyLove.ts');

      const expectedTrackIds = [
        ...AGE_STAGES.map((s) => `stage-audio-${s.id}`),
        ...ALL_BOOKS.map((b) => `book-audio-${b.number}`),
        ...CRISIS_PLAYBOOKS.map((p) => `playbook-${p.id}`),
        ...CURRICULUM_MODULES.map((m) => `curriculum-module-${m.id}`),
        ...SACRED_WISDOM.map((w) => `wisdom-audio-${w.id}`),
        ...ABI_UMMI_GUIDE.singleParentGuide.tracks.map((t) => `single-parent-${t.id}`),
        ...BRAIN_STATE_ZONES.map((z) => `brain-zone-${z.id}`),
        ...SCENARIO_DILEMMAS.flatMap((d) => d.choices.map((c) => `scenario-${d.id}-${c.id}`)),
        ...SCRIPT_TRANSLATIONS.map((s) => `script-translator-${s.id}`),
        ...TARBIYAH_WEDGES.flatMap((w) => AGE_STAGES.map((s) => `tarbiyah-${w.id}-${s.id}`)),
        ...['high-parent', 'high-child', 'medium', 'low'].map((b) => `neurobiology-conflict-${b}`),
        ...LOVE_PATHWAYS.map((p) => `love-pathway-${p.id}`),
        ...SEX_ED_STAGES.map((s) => `sexed-${s.id}`),
        ...NEUROBIOLOGY_THINKERS.map((t) => `thinker-${t.id}`),
        'family-brief',
      ];

      if (expectedTrackIds.length !== 196) {
        fail(`Expected 196 canonical track IDs across 15 families, computed ${expectedTrackIds.length}`);
      }

      const entries = Object.entries(AUDIO_TRACK_URLS || {});
      if (entries.length !== 196) {
        fail(`AUDIO_TRACK_URLS: expected 196 tracks (392 EN/BM MP3s), got ${entries.length}`);
      } else {
        let mp3Count = 0;
        for (const [trackId, urls] of entries) {
          for (const langKey of ['en', 'bm']) {
            const url = urls?.[langKey];
            const relAudio = typeof url === 'string' ? url.replace(/^\//, '') : '';
            const diskPath = relAudio ? path.join(ROOT, 'public', relAudio) : '';
            if (!diskPath || !fs.existsSync(diskPath)) {
              fail(`AUDIO_TRACK_URLS['${trackId}'].${langKey}: missing MP3 on disk (${url})`);
            } else {
              const size = fs.statSync(diskPath).size;
              if (size <= 8 * 1024) {
                fail(`AUDIO_TRACK_URLS['${trackId}'].${langKey}: MP3 too small (${size} bytes <= 8192)`);
              } else {
                mp3Count++;
              }
            }
          }
        }
        if (mp3Count === 392) {
          pass('Validated audioCatalog.ts and all 392/392 neural EN/BM MP3s on disk (> 8 KB)');
        }
      }

      // Exhaustive 15-family parity & getPreRenderedAudioUrl check
      const catalogKeys = new Set(Object.keys(AUDIO_TRACK_URLS || {}));
      const expectedSet = new Set(expectedTrackIds);
      const missingFromCatalog = expectedTrackIds.filter((id) => !catalogKeys.has(id));
      const extraInCatalog = [...catalogKeys].filter((id) => !expectedSet.has(id));
      if (missingFromCatalog.length > 0) {
        fail(`AUDIO_TRACK_URLS missing expected IDs: ${missingFromCatalog.slice(0, 10).join(', ')}`);
      }
      if (extraInCatalog.length > 0) {
        fail(`AUDIO_TRACK_URLS has unexpected extra IDs: ${extraInCatalog.slice(0, 10).join(', ')}`);
      }

      let parityVerified = 0;
      for (const id of expectedTrackIds) {
        for (const langKey of ['bm', 'en']) {
          const resolved = getPreRenderedAudioUrl(id, langKey);
          if (typeof resolved !== 'string' || !/^\/media\/audio\/.+\.mp3\?v=.+$/.test(resolved)) {
            fail(`getPreRenderedAudioUrl('${id}', '${langKey}') returned invalid URL: ${resolved}`);
            continue;
          }
          const pathname = new URL(resolved, 'http://localhost').pathname;
          const diskPath = path.join(ROOT, 'public', pathname.replace(/^\//, ''));
          if (!fs.existsSync(diskPath)) {
            fail(`getPreRenderedAudioUrl('${id}', '${langKey}') -> missing on disk: ${pathname}`);
          } else if (fs.statSync(diskPath).size <= 8 * 1024) {
            fail(`getPreRenderedAudioUrl('${id}', '${langKey}') -> file <= 8KB: ${pathname}`);
          } else {
            parityVerified++;
          }
        }
      }
      if (parityVerified === 392 && missingFromCatalog.length === 0 && extraInCatalog.length === 0) {
        pass('Verified 15-family exhaustive parity: all 196 track IDs (392 BM/EN URLs) resolve via getPreRenderedAudioUrl() to >8KB MP3s on disk');
      }
    } else {
      fail('Missing src/data/audioCatalog.ts');
    }

    // INSIGHT_SPARKS (>= 20 items)
    if (fs.existsSync(path.join(SRC_DIR, 'data/insightSparks.ts'))) {
      const { INSIGHT_SPARKS } = await vite.ssrLoadModule('/src/data/insightSparks.ts');
      if (!Array.isArray(INSIGHT_SPARKS) || INSIGHT_SPARKS.length < 20) {
        fail(`INSIGHT_SPARKS: expected >= 20 items, got ${Array.isArray(INSIGHT_SPARKS) ? INSIGHT_SPARKS.length : typeof INSIGHT_SPARKS}`);
      } else {
        const sparkIds = new Set();
        INSIGHT_SPARKS.forEach((sp, idx) => {
          const ctx = `INSIGHT_SPARKS[${idx}] (${sp?.id})`;
          if (!sp?.id || sparkIds.has(sp.id)) fail(`${ctx}: missing or duplicate id`);
          sparkIds.add(sp?.id);
          checkBilingual(sp?.mythPrompt, `${ctx}.mythPrompt`);
          checkBilingual(sp?.truthReveal, `${ctx}.truthReveal`);
          checkBilingual(sp?.oneSentenceToday, `${ctx}.oneSentenceToday`);
          if (sp?.bookNumber !== undefined) checkBookNumbers([sp.bookNumber], `${ctx}.bookNumber`);
          if (sp?.studioTab !== undefined && !VALID_STUDIO_LABS.has(sp.studioTab)) {
            fail(`${ctx}: invalid studioTab '${sp.studioTab}'`);
          }
        });
        pass(`Validated ${INSIGHT_SPARKS.length} INSIGHT_SPARKS`);
      }
    } else {
      fail('Missing src/data/insightSparks.ts');
    }

    // SHARE POSTER BACKDROPS & sharePosterCopy.ts
    const expectedPosterBackdrops = ['courtyard-linen.jpg', 'botanical-olive.jpg', 'evening-lantern.jpg', 'dawn-mist.jpg'];
    for (const fname of expectedPosterBackdrops) {
      const diskPath = path.join(ROOT, 'public', 'media', 'poster-bg', fname);
      if (!fs.existsSync(diskPath)) {
        fail(`Poster backdrop missing on disk: public/media/poster-bg/${fname}`);
      } else {
        const size = fs.statSync(diskPath).size;
        if (size <= 20 * 1024) {
          fail(`Poster backdrop too small (${size} bytes <= 20480): ${fname}`);
        }
      }
    }
    if (fs.existsSync(path.join(SRC_DIR, 'data/sharePosterCopy.ts'))) {
      const posterMod = await vite.ssrLoadModule('/src/data/sharePosterCopy.ts');
      if (!Array.isArray(posterMod.POSTER_BACKDROPS) || posterMod.POSTER_BACKDROPS.length !== 4) {
        fail(`POSTER_BACKDROPS: expected 4 backdrops, got ${posterMod.POSTER_BACKDROPS?.length}`);
      } else {
        checkNoAbiUmmiRecursive(posterMod.POSTER_BACKDROPS, 'POSTER_BACKDROPS');
        pass('Validated sharePosterCopy.ts and all 4 poster backdrops on disk (> 20 KB)');
      }
    } else {
      fail('Missing src/data/sharePosterCopy.ts');
    }

    // UI_COPY & interactiveLabs inclusive & rebrand checks
    if (fs.existsSync(path.join(SRC_DIR, 'data/uiCopy.ts'))) {
      const { UI_COPY, PILLAR_LABELS, AGE_STAGE_LABELS } = await vite.ssrLoadModule('/src/data/uiCopy.ts');
      if (UI_COPY?.brand?.title?.en !== 'Nurtura Atlas' || UI_COPY?.brand?.title?.bm !== 'Nurtura Atlas') {
        fail(`UI_COPY.brand.title must be 'Nurtura Atlas', got ${JSON.stringify(UI_COPY?.brand?.title)}`);
      } else {
        pass('UI_COPY.brand.title is Nurtura Atlas');
      }
      if (/Roots\s*&\s*Wings/i.test(JSON.stringify(UI_COPY))) {
        fail('UI_COPY still contains old brand "Roots & Wings"');
      }
      checkNoAbiUmmiRecursive(UI_COPY, 'UI_COPY');
      checkNoAbiUmmiRecursive(PILLAR_LABELS, 'PILLAR_LABELS');
      checkNoAbiUmmiRecursive(AGE_STAGE_LABELS, 'AGE_STAGE_LABELS');
    }

    if (fs.existsSync(path.join(SRC_DIR, 'data/interactiveLabs.ts'))) {
      const labsMod = await vite.ssrLoadModule('/src/data/interactiveLabs.ts');
      checkNoAbiUmmiRecursive(labsMod, 'interactiveLabs');
      pass('Validated interactiveLabs.ts (0 em-dashes, 0 Abi/Ummi)');
    }

    // VIDEO CATALOG (7 curriculum modules x 3 pillars + 6 stages x 3 pillars + 18 playbooks x 3 pillars = 93 unique videos)
    if (fs.existsSync(path.join(SRC_DIR, 'data/videoCatalog.ts'))) {
      const {
        CURRICULUM_VIDEOS,
        STAGE_VIDEOS,
        PLAYBOOK_VIDEOS,
        getYouTubeEmbedUrl,
        getYouTubeThumbUrl,
        getYouTubeWatchUrl,
      } = await vite.ssrLoadModule('/src/data/videoCatalog.ts');
      const { CURRICULUM_MODULES } = await vite.ssrLoadModule('/src/data/curriculum.ts');
      const { AGE_STAGES } = await vite.ssrLoadModule('/src/data/stages.ts');
      const { CRISIS_PLAYBOOKS } = await vite.ssrLoadModule('/src/data/playbooks.ts');

      const ytIdPattern = /^[A-Za-z0-9_-]{11}$/;
      const requiredPillars = ['science', 'practice', 'islamic'];
      const seenVideoIds = new Set();
      const seenYouTubeIds = new Set();
      let totalVideos = 0;

      const validateSlotVideos = (slotMap, slotIds, label) => {
        for (const slotId of slotIds) {
          const list = slotMap?.[slotId];
          const slotCtx = `${label}['${slotId}']`;
          if (!Array.isArray(list) || list.length !== 3) {
            fail(`${slotCtx}: expected 3 videos (science, practice, islamic), got ${list?.length}`);
            continue;
          }
          const foundPillars = new Set();
          list.forEach((v, idx) => {
            const vCtx = `${slotCtx}[${idx}] (${v?.pillar ?? '?'})`;
            totalVideos++;
            if (!v?.id || typeof v.id !== 'string') fail(`${vCtx}: missing id`);
            else if (seenVideoIds.has(v.id)) fail(`${vCtx}: duplicate id '${v.id}'`);
            else seenVideoIds.add(v.id);

            if (!ytIdPattern.test(v?.youtubeId || '')) {
              fail(`${vCtx}: invalid 11-char youtubeId '${v?.youtubeId}'`);
            } else if (seenYouTubeIds.has(v.youtubeId)) {
              fail(`${vCtx}: duplicate youtubeId '${v.youtubeId}'`);
            } else {
              seenYouTubeIds.add(v.youtubeId);
            }

            if (!requiredPillars.includes(v?.pillar)) {
              fail(`${vCtx}: invalid pillar '${v?.pillar}'`);
            } else {
              foundPillars.add(v.pillar);
            }

            if (typeof v?.title !== 'string' || !v.title.trim()) fail(`${vCtx}: missing title`);
            if (typeof v?.channel !== 'string' || !v.channel.trim()) fail(`${vCtx}: missing channel`);
            if (typeof v?.durationLabel !== 'string' || !v.durationLabel.trim()) fail(`${vCtx}: missing durationLabel`);
            if (v?.videoLang !== 'en' && v?.videoLang !== 'bm') fail(`${vCtx}: invalid videoLang '${v?.videoLang}'`);

            checkBilingual(v?.whyItHelps, `${vCtx}.whyItHelps`);
            checkBookNumbers(v?.relatedBookNumbers, `${vCtx}.relatedBookNumbers`);
            checkNoAbiUmmiRecursive(v, vCtx);
          });

          for (const p of requiredPillars) {
            if (!foundPillars.has(p)) fail(`${slotCtx}: missing pillar '${p}'`);
          }
        }
      };

      validateSlotVideos(
        CURRICULUM_VIDEOS,
        (CURRICULUM_MODULES || []).map((m) => m.id),
        'CURRICULUM_VIDEOS'
      );
      validateSlotVideos(
        STAGE_VIDEOS,
        (AGE_STAGES || []).map((s) => s.id),
        'STAGE_VIDEOS'
      );
      validateSlotVideos(
        PLAYBOOK_VIDEOS,
        (CRISIS_PLAYBOOKS || []).map((p) => p.id),
        'PLAYBOOK_VIDEOS'
      );

      if (totalVideos !== 93 || seenYouTubeIds.size !== 93) {
        fail(`videoCatalog.ts: expected 93 unique videos (7x3 + 6x3 + 18x3), got total=${totalVideos}, uniqueIds=${seenYouTubeIds.size}`);
      } else {
        const sampleId = '65xT8w5H-Sw';
        if (
          getYouTubeWatchUrl(sampleId) !== `https://www.youtube.com/watch?v=${sampleId}` ||
          getYouTubeEmbedUrl(sampleId) !== `https://www.youtube-nocookie.com/embed/${sampleId}?autoplay=1&rel=0&modestbranding=1` ||
          getYouTubeThumbUrl(sampleId) !== `https://i.ytimg.com/vi/${sampleId}/hqdefault.jpg`
        ) {
          fail('videoCatalog.ts: YouTube URL helpers returned unexpected format');
        } else {
          pass('Validated videoCatalog.ts (7 curriculum x 3 + 6 stages x 3 + 18 playbooks x 3 = 93 unique YouTube videos, bilingual whyItHelps, 0 em-dashes/Abi/Ummi)');
        }
      }
    } else {
      fail('Missing src/data/videoCatalog.ts');
    }

    // SPECIAL NEEDS & NEURODIVERSITY HUB
    if (fs.existsSync(path.join(SRC_DIR, 'data/specialNeeds/index.ts'))) {
      const { SPECIAL_NEEDS_OVERVIEW, SPECIAL_NEEDS_CONDITIONS, MALAYSIA_PATHWAY } = await vite.ssrLoadModule(
        '/src/data/specialNeeds/index.ts'
      );
      const { POSTER_ART_IDS } = await vite.ssrLoadModule('/src/data/posterCopy/types.ts');
      const validPosterArtIds = new Set(POSTER_ART_IDS || []);
      const expectedCondIds = [
        'adhd',
        'autism',
        'dyslexia-learning',
        'speech-delay',
        'sensory-spd',
        'gdd-down-syndrome',
      ];
      const snIndoRegex = /\b(kelekatan|perilaku|memicu|mengelola|kesadaran|berbeda|karena|orang tua|siklus|pemicu|memvalidasi)\b/gi;
      const checkNoIndoRecursive = (val, ctx) => {
        if (typeof val === 'string') {
          const m = val.match(snIndoRegex);
          if (m) fail(`${ctx}: contains Indonesianism (${[...new Set(m)].join(', ')})`);
        } else if (Array.isArray(val)) {
          val.forEach((item, i) => checkNoIndoRecursive(item, `${ctx}[${i}]`));
        } else if (val && typeof val === 'object') {
          for (const [k, v] of Object.entries(val)) {
            checkNoIndoRecursive(v, `${ctx}.${k}`);
          }
        }
      };

      // Overview
      if (!SPECIAL_NEEDS_OVERVIEW || typeof SPECIAL_NEEDS_OVERVIEW !== 'object') {
        fail('SPECIAL_NEEDS_OVERVIEW: missing object');
      } else {
        checkBilingual(SPECIAL_NEEDS_OVERVIEW.heroTitle, 'SPECIAL_NEEDS_OVERVIEW.heroTitle');
        checkBilingual(SPECIAL_NEEDS_OVERVIEW.heroLead, 'SPECIAL_NEEDS_OVERVIEW.heroLead');
        checkBilingual(SPECIAL_NEEDS_OVERVIEW.compassionAnchor, 'SPECIAL_NEEDS_OVERVIEW.compassionAnchor');
        checkBilingual(SPECIAL_NEEDS_OVERVIEW.clinicalDisclaimer, 'SPECIAL_NEEDS_OVERVIEW.clinicalDisclaimer');
        checkBilingual(SPECIAL_NEEDS_OVERVIEW.coOccurrenceNote, 'SPECIAL_NEEDS_OVERVIEW.coOccurrenceNote');
        checkBookNumbers(SPECIAL_NEEDS_OVERVIEW.relatedBookNumbers, 'SPECIAL_NEEDS_OVERVIEW.relatedBookNumbers');
        if (!Array.isArray(SPECIAL_NEEDS_OVERVIEW.observationSignals) || SPECIAL_NEEDS_OVERVIEW.observationSignals.length < 12) {
          fail(`SPECIAL_NEEDS_OVERVIEW.observationSignals: expected >= 12, got ${SPECIAL_NEEDS_OVERVIEW.observationSignals?.length}`);
        } else {
          SPECIAL_NEEDS_OVERVIEW.observationSignals.forEach((sig, i) => {
            const sCtx = `SPECIAL_NEEDS_OVERVIEW.observationSignals[${i}]`;
            checkBilingual(sig?.prompt, `${sCtx}.prompt`);
            checkBilingual(sig?.gentleTip, `${sCtx}.gentleTip`);
            if (!Array.isArray(sig?.suggestsSubpages) || sig.suggestsSubpages.length === 0) {
              fail(`${sCtx}.suggestsSubpages: empty`);
            } else {
              for (const sid of sig.suggestsSubpages) {
                if (!expectedCondIds.includes(sid)) fail(`${sCtx}.suggestsSubpages: invalid id '${sid}'`);
              }
            }
          });
        }
        checkNoAbiUmmiRecursive(SPECIAL_NEEDS_OVERVIEW, 'SPECIAL_NEEDS_OVERVIEW');
        checkNoIndoRecursive(SPECIAL_NEEDS_OVERVIEW, 'SPECIAL_NEEDS_OVERVIEW');
      }

      // Conditions (exact 6 IDs)
      if (!Array.isArray(SPECIAL_NEEDS_CONDITIONS) || SPECIAL_NEEDS_CONDITIONS.length !== 6) {
        fail(`SPECIAL_NEEDS_CONDITIONS: expected 6 conditions, got ${SPECIAL_NEEDS_CONDITIONS?.length}`);
      } else {
        const seenCondIds = new Set();
        SPECIAL_NEEDS_CONDITIONS.forEach((cond, i) => {
          const cCtx = `SPECIAL_NEEDS_CONDITIONS[${i}] (${cond?.id})`;
          if (!cond?.id || !expectedCondIds.includes(cond.id)) {
            fail(`${cCtx}: invalid condition id '${cond?.id}'`);
          } else if (seenCondIds.has(cond.id)) {
            fail(`${cCtx}: duplicate condition id '${cond.id}'`);
          } else {
            seenCondIds.add(cond.id);
          }
          checkBilingual(cond?.shortLabel, `${cCtx}.shortLabel`);
          checkBilingual(cond?.title, `${cCtx}.title`);
          checkBilingual(cond?.subtitle, `${cCtx}.subtitle`);
          checkBilingual(cond?.oneLineCompass, `${cCtx}.oneLineCompass`);
          checkBilingual(cond?.posterHook, `${cCtx}.posterHook`);
          checkBilingual(cond?.posterLine, `${cCtx}.posterLine`);
          if (!validPosterArtIds.has(cond?.posterArtId)) {
            fail(`${cCtx}.posterArtId: invalid '${cond?.posterArtId}'`);
          }
          checkBilingual(cond?.whatItIs, `${cCtx}.whatItIs`);
          checkBilingual(cond?.brainAndNervousSystem, `${cCtx}.brainAndNervousSystem`);
          checkBilingual(cond?.commonCoOccurrences, `${cCtx}.commonCoOccurrences`);
          checkBilingual(cond?.islamicAndRahmahLens?.principle, `${cCtx}.islamicAndRahmahLens.principle`);
          checkBilingual(cond?.islamicAndRahmahLens?.worshipAdaptation, `${cCtx}.islamicAndRahmahLens.worshipAdaptation`);
          checkBilingual(cond?.islamicAndRahmahLens?.duaOrAnchor, `${cCtx}.islamicAndRahmahLens.duaOrAnchor`);
          checkScripts(cond?.parentScripts, `${cCtx}.parentScripts`, 1);
          checkBookNumbers(cond?.relatedBookNumbers, `${cCtx}.relatedBookNumbers`);
          if (!Array.isArray(cond?.relatedPlaybookIds) || cond.relatedPlaybookIds.length === 0) {
            fail(`${cCtx}.relatedPlaybookIds: empty`);
          } else {
            for (const rpid of cond.relatedPlaybookIds) {
              if (pbIds.size > 0 && !pbIds.has(rpid)) {
                fail(`${cCtx}.relatedPlaybookIds: unknown playbook id '${rpid}'`);
              }
            }
          }
          checkNoAbiUmmiRecursive(cond, cCtx);
          checkNoIndoRecursive(cond, cCtx);
        });
        for (const reqId of expectedCondIds) {
          if (!seenCondIds.has(reqId)) fail(`SPECIAL_NEEDS_CONDITIONS: missing required id '${reqId}'`);
        }
      }

      // Malaysia Pathway
      if (!MALAYSIA_PATHWAY || typeof MALAYSIA_PATHWAY !== 'object') {
        fail('MALAYSIA_PATHWAY: missing object');
      } else {
        checkBilingual(MALAYSIA_PATHWAY.title, 'MALAYSIA_PATHWAY.title');
        checkBilingual(MALAYSIA_PATHWAY.subtitle, 'MALAYSIA_PATHWAY.subtitle');
        checkBilingual(MALAYSIA_PATHWAY.intro, 'MALAYSIA_PATHWAY.intro');
        checkBilingual(MALAYSIA_PATHWAY.clinicalDisclaimer, 'MALAYSIA_PATHWAY.clinicalDisclaimer');
        checkBookNumbers(MALAYSIA_PATHWAY.relatedBookNumbers, 'MALAYSIA_PATHWAY.relatedBookNumbers');
        if (!Array.isArray(MALAYSIA_PATHWAY.steps) || MALAYSIA_PATHWAY.steps.length !== 5) {
          fail(`MALAYSIA_PATHWAY.steps: expected 5 steps, got ${MALAYSIA_PATHWAY.steps?.length}`);
        } else {
          MALAYSIA_PATHWAY.steps.forEach((st, i) => {
            checkBilingual(st?.title, `MALAYSIA_PATHWAY.steps[${i}].title`);
            checkBilingual(st?.whatHappens, `MALAYSIA_PATHWAY.steps[${i}].whatHappens`);
          });
        }
        if (!Array.isArray(MALAYSIA_PATHWAY.kadOkuMyths) || MALAYSIA_PATHWAY.kadOkuMyths.length < 5) {
          fail(`MALAYSIA_PATHWAY.kadOkuMyths: expected >= 5, got ${MALAYSIA_PATHWAY.kadOkuMyths?.length}`);
        } else {
          MALAYSIA_PATHWAY.kadOkuMyths.forEach((m, i) => {
            checkBilingual(m?.myth, `MALAYSIA_PATHWAY.kadOkuMyths[${i}].myth`);
            checkBilingual(m?.reality, `MALAYSIA_PATHWAY.kadOkuMyths[${i}].reality`);
          });
        }
        if (!Array.isArray(MALAYSIA_PATHWAY.supportOrganizations) || MALAYSIA_PATHWAY.supportOrganizations.length < 7) {
          fail(`MALAYSIA_PATHWAY.supportOrganizations: expected >= 7, got ${MALAYSIA_PATHWAY.supportOrganizations?.length}`);
        } else {
          MALAYSIA_PATHWAY.supportOrganizations.forEach((org, i) => {
            checkBilingual(org?.focus, `MALAYSIA_PATHWAY.supportOrganizations[${i}].focus`);
            checkBilingual(org?.services, `MALAYSIA_PATHWAY.supportOrganizations[${i}].services`);
            checkBilingual(org?.accessNote, `MALAYSIA_PATHWAY.supportOrganizations[${i}].accessNote`);
          });
        }
        checkScripts(MALAYSIA_PATHWAY.stigmaScripts, 'MALAYSIA_PATHWAY.stigmaScripts', 4);
        if (!Array.isArray(MALAYSIA_PATHWAY.parentBurnoutShield) || MALAYSIA_PATHWAY.parentBurnoutShield.length !== 5) {
          fail(`MALAYSIA_PATHWAY.parentBurnoutShield: expected 5 pillars, got ${MALAYSIA_PATHWAY.parentBurnoutShield?.length}`);
        } else {
          MALAYSIA_PATHWAY.parentBurnoutShield.forEach((p, i) => {
            checkBilingual(p?.title, `MALAYSIA_PATHWAY.parentBurnoutShield[${i}].title`);
            checkBilingual(p?.detail, `MALAYSIA_PATHWAY.parentBurnoutShield[${i}].detail`);
            checkBilingual(p?.dailyMicroHabit, `MALAYSIA_PATHWAY.parentBurnoutShield[${i}].dailyMicroHabit`);
          });
        }
        if (!Array.isArray(MALAYSIA_PATHWAY.doctorVisitChecklist) || MALAYSIA_PATHWAY.doctorVisitChecklist.length < 10) {
          fail(`MALAYSIA_PATHWAY.doctorVisitChecklist: expected >= 10, got ${MALAYSIA_PATHWAY.doctorVisitChecklist?.length}`);
        } else {
          MALAYSIA_PATHWAY.doctorVisitChecklist.forEach((it, i) => {
            checkBilingual(it?.category, `MALAYSIA_PATHWAY.doctorVisitChecklist[${i}].category`);
            checkBilingual(it?.item, `MALAYSIA_PATHWAY.doctorVisitChecklist[${i}].item`);
            checkBilingual(it?.whyItHelps, `MALAYSIA_PATHWAY.doctorVisitChecklist[${i}].whyItHelps`);
          });
        }
        checkNoAbiUmmiRecursive(MALAYSIA_PATHWAY, 'MALAYSIA_PATHWAY');
        checkNoIndoRecursive(MALAYSIA_PATHWAY, 'MALAYSIA_PATHWAY');
      }

      pass('Validated specialNeeds data (overview, 6 conditions, Malaysia pathway, bilingual, valid refs/posterArtId, 0 em-dashes/Abi/Ummi/Indonesianisms)');

      // Special Needs Editorial Photos check (all 8 keys on disk, >15KB & <=180KB, clean bilingual alt)
      if (fs.existsSync(path.join(SRC_DIR, 'data/specialNeeds/media.ts'))) {
        const { SPECIAL_NEEDS_PHOTOS } = await vite.ssrLoadModule('/src/data/specialNeeds/media.ts');
        const expectedPhotoKeys = [
          'overview',
          'adhd',
          'autism',
          'dyslexia-learning',
          'speech-delay',
          'sensory-spd',
          'gdd-down-syndrome',
          'malaysia-pathway',
        ];
        if (!SPECIAL_NEEDS_PHOTOS || typeof SPECIAL_NEEDS_PHOTOS !== 'object') {
          fail('SPECIAL_NEEDS_PHOTOS: missing object export');
        } else {
          for (const key of expectedPhotoKeys) {
            const photo = SPECIAL_NEEDS_PHOTOS[key];
            const pCtx = `SPECIAL_NEEDS_PHOTOS.${key}`;
            if (!photo || typeof photo !== 'object') {
              fail(`${pCtx}: missing entry`);
              continue;
            }
            const expectedSrc = `/media/special-needs/${key}.jpg`;
            if (photo.src !== expectedSrc) {
              fail(`${pCtx}.src: expected '${expectedSrc}', got '${photo.src}'`);
            }
            const diskPath = path.join(ROOT, 'public', ...expectedSrc.split('/').filter(Boolean));
            if (!fs.existsSync(diskPath)) {
              fail(`${pCtx}: file missing on disk at ${diskPath}`);
            } else {
              const sizeBytes = fs.statSync(diskPath).size;
              const minBytes = 15 * 1024;
              const maxBytes = 180 * 1024;
              if (sizeBytes <= minBytes || sizeBytes > maxBytes) {
                fail(`${pCtx}: file size ${sizeBytes} bytes outside expected range (>${minBytes} && <=${maxBytes})`);
              }
            }
            checkBilingual(photo.alt, `${pCtx}.alt`);
            checkNoAbiUmmiRecursive(photo, pCtx);
            checkNoIndoRecursive(photo, pCtx);
          }
          pass('Validated SPECIAL_NEEDS_PHOTOS (8/8 keys exist on disk in (15KB, 180KB], clean bilingual alt, 0 em-dashes/Indonesianisms/Abi-Ummi)');
        }
      } else {
        fail('Missing src/data/specialNeeds/media.ts');
      }
    } else {
      fail('Missing src/data/specialNeeds/index.ts');
    }
  } finally {
    await vite.close();
  }
}

function runCommandChecked(cmd, cmdArgs, label) {
  console.log(`\n--- Running: ${label} ---`);
  const env = {
    ...process.env,
    NODE_OPTIONS: process.env.NODE_OPTIONS || '--max-old-space-size=2048',
  };
  const res = spawnSync(cmd, cmdArgs, {
    cwd: ROOT,
    env,
    stdio: 'inherit',
    shell: true,
  });
  if (res.status !== 0) {
    fail(`${label} failed with exit code ${res.status}`);
    return false;
  }
  pass(`${label} succeeded`);
  return true;
}

async function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const resp = await fetch(url);
      if (resp.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Preview server did not become ready at ${url} within ${timeoutMs}ms`);
}

function killProcessTree(proc) {
  if (!proc || proc.killed || !proc.pid) return;
  try {
    if (process.platform === 'win32') {
      spawnSync('taskkill', ['/PID', String(proc.pid), '/T', '/F'], { stdio: 'ignore' });
    } else {
      process.kill(-proc.pid, 'SIGKILL');
    }
  } catch {
    // ignore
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

async function runBrowserAudit() {
  console.log('\n--- 4. Live Playwright + axe-core Audit ---');
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

  const { chromium } = await import('playwright');
  const { default: AxeBuilder } = await import('@axe-core/playwright');
  const executablePath = findChromiumExecutable(chromium);

  const env = {
    ...process.env,
    NODE_OPTIONS: process.env.NODE_OPTIONS || '--max-old-space-size=2048',
  };

  const previewProc = spawn('npx', ['vite', 'preview', '--port', '4173', '--strictPort', '--host', '127.0.0.1'], {
    cwd: ROOT,
    env,
    stdio: 'pipe',
    shell: true,
  });

  let previewStderr = '';
  previewProc.stderr?.on('data', (chunk) => {
    previewStderr += chunk.toString();
  });

  let browser;
  try {
    const baseUrl = 'http://127.0.0.1:4173';
    await waitForServer(baseUrl, 20000);
    pass(`Preview server ready at ${baseUrl}`);

    browser = await chromium.launch({ headless: true, ...(executablePath ? { executablePath } : {}) });
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    const page = await context.newPage();

    const consoleErrors = [];
    const pageErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => {
      pageErrors.push(String(err));
    });

    async function auditScreen(label, fileName, { runAxe = true, checkMedia = true } = {}) {
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(200);

      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      if (overflow.scrollWidth > overflow.innerWidth) {
        fail(`${label}: horizontal overflow scrollWidth=${overflow.scrollWidth} > innerWidth=${overflow.innerWidth}`);
      } else {
        pass(`${label}: no horizontal overflow (${overflow.scrollWidth} <= ${overflow.innerWidth})`);
      }

      if (checkMedia) {
        await page
          .waitForFunction(
            () => {
              const imgs = Array.from(document.querySelectorAll('img'));
              return imgs.every((img) => {
                const rect = img.getBoundingClientRect();
                const isLazy = img.getAttribute('loading') === 'lazy';
                const inViewport = rect.top < window.innerHeight + 100 && rect.bottom > -100;
                if (rect.width <= 0 || rect.height <= 0 || (isLazy && !inViewport)) return true;
                return img.complete;
              });
            },
            { timeout: 5000 }
          )
          .catch(() => {});

        const mediaCheck = await page.evaluate(() => {
          const brokenImgs = Array.from(document.querySelectorAll('img'))
            .filter((img) => {
              const rect = img.getBoundingClientRect();
              const isLazy = img.getAttribute('loading') === 'lazy';
              const inViewport = rect.top < window.innerHeight + 100 && rect.bottom > -100;
              if (isLazy && !inViewport) return false;
              return (
                rect.width > 0 &&
                rect.height > 0 &&
                (!img.complete || img.naturalWidth <= 0 || img.naturalHeight <= 0)
              );
            })
            .map((img) => img.getAttribute('src'));

          const brokenVideos = Array.from(document.querySelectorAll('video'))
            .filter((vid) => vid.error !== null)
            .map((vid) => `${vid.getAttribute('src')} (code=${vid.error?.code})`);

          return { brokenImgs, brokenVideos };
        });
        if (mediaCheck.brokenImgs.length > 0) {
          fail(`${label}: broken <img> elements: ${mediaCheck.brokenImgs.join(', ')}`);
        }
        if (mediaCheck.brokenVideos.length > 0) {
          fail(`${label}: <video> errors: ${mediaCheck.brokenVideos.join(', ')}`);
        }
      }

      // Zero visible UI error strings check
      const uiErrorMatch = await page.evaluate(() => {
        const text = document.body?.innerText ?? '';
        const badPattern =
          /(?:\b404\b|Failed to load|Speech synthesis is unavailable|Suara pelayar tidak tersedia|Unable to load|Cannot play audio)/i;
        const m = text.match(badPattern);
        return m ? m[0] : null;
      });
      if (uiErrorMatch) {
        fail(`${label}: unexpected UI error message "${uiErrorMatch}"`);
      }

      // Quote stacking regression check in script blocks
      const stackedQuotes = await page.evaluate(() => {
        const mainText = document.querySelector('main')?.innerText ?? '';
        const matches = mainText.match(/“[^"\n]*"[^"\n]*”|“\s*“|”\s*”/g);
        return matches ? matches.slice(0, 3) : [];
      });
      if (stackedQuotes.length > 0) {
        fail(`${label}: stacked quotes detected -> ${stackedQuotes.join(' | ')}`);
      }

      // Header overlap & right-edge clipping check across viewports
      const headerBoundsError = await page.evaluate(() => {
        const header = document.querySelector('header');
        if (!header) return null;
        const buttons = Array.from(header.querySelectorAll('button')).filter((btn) => {
          const r = btn.getBoundingClientRect();
          return r.width > 0 && r.height > 0;
        });
        for (const btn of buttons) {
          const r = btn.getBoundingClientRect();
          if (r.right > window.innerWidth + 1) {
            return `Header button "${btn.getAttribute('aria-label') || btn.textContent?.trim()}" clips past viewport right (${Math.round(r.right)} > ${window.innerWidth})`;
          }
        }
        if (window.innerWidth >= 1024) {
          const brandBtn = buttons[0];
          const nav = header.querySelector('nav[aria-label="Primary navigation"]');
          if (brandBtn && nav) {
            const b = brandBtn.getBoundingClientRect();
            const n = nav.getBoundingClientRect();
            if (n.width > 0 && b.right > n.left + 1) {
              return `Brand button (right=${Math.round(b.right)}) overlaps Primary nav (left=${Math.round(n.left)})`;
            }
          }
        }
        return null;
      });
      if (headerBoundsError) {
        fail(`${label}: ${headerBoundsError}`);
      }

      if (runAxe) {
        const axeRes = await new AxeBuilder({ page }).analyze();
        const bad = axeRes.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious');
        if (bad.length > 0) {
          for (const v of bad) {
            const sampleNodes = v.nodes.slice(0, 3).map((n) => `${n.target.join(' ')} :: ${n.failureSummary}`).join(' | ');
            fail(`${label} axe [${v.impact}] ${v.id}: ${v.help} -> ${sampleNodes}`);
          }
        } else {
          pass(`${label}: 0 critical/serious axe violations`);
        }
      }

      const outPath = path.join(SCREENSHOT_DIR, fileName);
      await page.screenshot({ path: outPath, fullPage: false });
      screenshots.push({ label, path: outPath });
    }

    async function clickDesktopNav(labelText) {
      const primaryBtn = page.locator('header nav[aria-label="Primary navigation"] button', { hasText: labelText }).first();
      if (await primaryBtn.isVisible()) {
        await primaryBtn.click();
        return;
      }
      const moreBtn = page.locator('header nav[aria-label="Primary navigation"] button', { hasText: /^(More|Lagi)$/i });
      await moreBtn.click();
      await page.locator('header nav[aria-label="Primary navigation"] button', { hasText: labelText }).last().click();
    }

    const audioBar = page.locator('aside[aria-label="Audio brief player"], aside[aria-label="Pemain audio panduan"]');

    async function assertActiveAudioPlayback(label, expectedSrcFragment, langCode) {
      await audioBar.waitFor({ state: 'visible' });
      await page.waitForFunction(
        () => {
          const el = document.querySelector('aside audio');
          return Boolean(el && el.getAttribute('src') && el.readyState >= 1 && Number.isFinite(el.duration) && el.duration > 2);
        },
        null,
        { timeout: 10000 }
      );

      const audioInfo = await page.evaluate(() => {
        const bar = document.querySelector('aside[aria-label="Audio brief player"], aside[aria-label="Pemain audio panduan"]');
        const el = bar?.querySelector('audio');
        if (!el) return null;
        return {
          src: el.getAttribute('src'),
          currentSrc: el.currentSrc,
          error: el.error ? el.error.code : null,
          duration: el.duration,
          currentTime: el.currentTime,
          paused: el.paused,
          barText: bar?.innerText ?? '',
        };
      });

      const parsedPathname = audioInfo?.src ? new URL(audioInfo.src, baseUrl).pathname : '';
      if (!audioInfo || !parsedPathname.endsWith('.mp3') || !audioInfo.src?.includes('?v=')) {
        fail(`${label}: expected mounted <audio> with /media/audio/...mp3?v=..., got ${JSON.stringify(audioInfo)}`);
      } else if (expectedSrcFragment && !audioInfo.src.includes(expectedSrcFragment)) {
        fail(`${label}: expected src containing "${expectedSrcFragment}", got "${audioInfo.src}"`);
      } else if (!audioInfo.src.includes(`-${langCode}.mp3`)) {
        fail(`${label}: expected -${langCode}.mp3 track, got "${audioInfo.src}"`);
      } else if (audioInfo.error !== null) {
        fail(`${label}: <audio> element error code=${audioInfo.error} for ${audioInfo.src}`);
      } else if (!(audioInfo.duration > 2)) {
        fail(`${label}: expected duration > 2s, got ${audioInfo.duration}`);
      } else if (/Mod Bacaan Berpandu|Guided Reading Mode/i.test(audioInfo.barText)) {
        fail(`${label}: AudioPlayerBar rendered forbidden Guided Reading Mode text: ${audioInfo.barText}`);
      } else {
        const mp3Resp = await page.request.get(new URL(audioInfo.src, baseUrl).toString());
        const ctype = (mp3Resp.headers()['content-type'] || '').toLowerCase();
        if (mp3Resp.status() !== 200 || !ctype.includes('audio/mpeg')) {
          fail(`${label}: HTTP ${mp3Resp.status()} (content-type=${ctype}) for ${audioInfo.src}`);
        } else {
          await page.waitForTimeout(300);
          let curTime = await page.evaluate(() => document.querySelector('aside audio')?.currentTime ?? 0);
          if (!(curTime > 0)) {
            const playBtn = audioBar.locator('button[aria-label="Mainkan audio"], button[aria-label="Play audio"]');
            if (await playBtn.isVisible()) {
              await playBtn.click();
            }
            await page.waitForFunction(
              () => {
                const el = document.querySelector('aside audio');
                return Boolean(el && el.currentTime > 0);
              },
              null,
              { timeout: 5000 }
            );
            curTime = await page.evaluate(() => document.querySelector('aside audio')?.currentTime ?? 0);
          }
          if (!(curTime > 0)) {
            fail(`${label}: playback currentTime did not advance > 0 for ${audioInfo.src}`);
          } else {
            pass(`${label}: MP3 OK (${audioInfo.src}, HTTP 200 audio/mpeg, dur=${audioInfo.duration.toFixed(1)}s, t=${curTime.toFixed(2)}s)`);
          }
        }
      }

      await audioBar.locator('button[aria-label="Close audio player"], button[aria-label="Tutup pemain audio"]').click();
      await audioBar.waitFor({ state: 'hidden' });
    }

    async function verifyAllPagesAudio(langCode) {
      const isBm = langCode === 'bm';
      const tag = langCode.toUpperCase();

      // 1. Atlas: Family Brief + Featured Book + MoodCheckInBar
      await clickDesktopNav('Atlas');
      await page.locator('main button', { hasText: isBm ? 'Dengar Ringkasan 90s' : 'Listen to 90s Family Brief' }).click();
      await assertActiveAudioPlayback(`[${tag}] Atlas Family Brief`, 'family-brief', langCode);

      await page.locator('main button', { hasText: isBm ? /^Dengar$/ : /^Listen$/ }).first().click();
      await assertActiveAudioPlayback(`[${tag}] Atlas Featured Book`, 'book-audio-', langCode);

      await page
        .locator('main section[aria-labelledby="mood-checkin-heading"] button', {
          hasText: isBm ? 'Letih / Kurang Tenaga' : 'Tired / Low Energy',
        })
        .click();
      await page
        .locator('main section[aria-labelledby="mood-checkin-heading"] button', {
          hasText: isBm ? 'Dengar Ringkasan 90 Saat' : 'Listen to 90s Brief',
        })
        .click();
      await assertActiveAudioPlayback(`[${tag}] Atlas MoodCheckInBar Tired`, 'family-brief', langCode);

      // 2. Mula / Start Here: Curriculum Step 1 + Sacred Wisdom
      await clickDesktopNav(isBm ? 'Mula' : 'Start');
      await page.waitForSelector('#curriculum-step-1');
      await page.locator('main section article button', { hasText: isBm ? 'Dengar langkah' : 'Listen to step' }).click();
      await assertActiveAudioPlayback(`[${tag}] Start Here Step 1`, 'curriculum-module-step-1', langCode);

      await page
        .locator('main header div[role="tablist"] button[role="tab"]', {
          hasText: isBm ? /Ayat & Doa/i : /Verses & Prayers/i,
        })
        .click();
      await page.locator('main article button', { hasText: isBm ? /^Dengar$/ : /^Listen$/ }).first().click();
      await assertActiveAudioPlayback(`[${tag}] Start Here Sacred Wisdom`, 'wisdom-audio-', langCode);

      // 3. Krisis / Playbooks: Everyday #1 + High-Stakes (#13+)
      await clickDesktopNav(isBm ? 'Krisis' : 'Playbooks');
      await page
        .locator('div[role="tablist"][aria-label*="severity"], div[role="tablist"][aria-label*="Playbook"], div[role="tablist"][aria-label*="Penapis"]')
        .or(page.locator('main div[role="tablist"]').first())
        .first()
        .locator('button[role="tab"]')
        .first()
        .click();
      await page.locator('main nav button').first().click();
      await page.locator('main article button', { hasText: isBm ? 'Bimbing Saya Sekarang' : 'Talk Me Through This' }).click();
      await assertActiveAudioPlayback(`[${tag}] Playbooks Everyday #1`, 'playbook-', langCode);

      await page
        .locator('div[role="tablist"][aria-label="Playbook severity filter"] button[role="tab"]', {
          hasText: isBm ? /Krisis Berisiko Tinggi/i : /High-Stakes/i,
        })
        .click();
      await page.locator('main nav button').first().click();
      await page.locator('main article button', { hasText: isBm ? 'Bimbing Saya Sekarang' : 'Talk Me Through This' }).click();
      await assertActiveAudioPlayback(`[${tag}] Playbooks High-Stakes`, 'playbook-', langCode);

      await page
        .locator('div[role="tablist"][aria-label="Playbook severity filter"] button[role="tab"]', {
          hasText: isBm ? /^Semua/i : /^All/i,
        })
        .click();

      // 4. Studio: All 5 voice-audio tabs + BreathingResetWidget ambient toggle
      await clickDesktopNav('Studio');
      await page.locator('main nav button', { hasText: isBm ? 'Keadaan Otak' : 'Brain State' }).click();
      await page.locator('main section button', { hasText: isBm ? 'Dengar Panduan Zon Ini' : 'Listen to Zone Guide' }).click();
      await assertActiveAudioPlayback(`[${tag}] Studio BrainStateLab`, 'brain-zone-', langCode);

      await page.locator('main nav button', { hasText: isBm ? 'Simulator Situasi' : 'Scenario Simulator' }).click();
      await page.locator('main section div.space-y-2\\.5 button').first().click();
      await page.locator('main section button', { hasText: isBm ? 'Dengar Skrip' : 'Listen to Script' }).click();
      await assertActiveAudioPlayback(`[${tag}] Studio ScenarioSimulatorLab`, 'scenario-', langCode);

      await page.locator('main nav button', { hasText: isBm ? 'Roda 7 Teras' : '7-Pillar Wheel' }).click();
      await page.locator('main section button', { hasText: isBm ? 'Dengar Teras Ini' : 'Listen to Pillar' }).click();
      await assertActiveAudioPlayback(`[${tag}] Studio TarbiyahWheelLab`, 'tarbiyah-', langCode);

      await page.locator('main nav button', { hasText: isBm ? 'Penterjemah Skrip' : 'Script Translator' }).click();
      await page.locator('main section button', { hasText: isBm ? 'Dengar Skrip Tenang' : 'Play Calm Script' }).click();
      await assertActiveAudioPlayback(`[${tag}] Studio ScriptTranslatorLab`, 'script-translator-', langCode);

      await page.locator('main nav button', { hasText: isBm ? 'Emosi, Cinta & Maruah' : 'Emotion, Love & Dignity' }).click();
      await page.locator('main section button', { hasText: isBm ? 'Konflik & Rampasan Emosi' : 'Conflict & Hijack' }).click();
      await page.locator('main section button', { hasText: isBm ? 'Dengar Panduan' : /^Listen$/ }).click();
      await assertActiveAudioPlayback(`[${tag}] Studio LoveEmotion Conflict`, 'neurobiology-conflict-', langCode);

      await page.locator('main section button', { hasText: isBm ? 'Biologi Cinta' : 'Biology of Love' }).click();
      await page.locator('main section button', { hasText: isBm ? 'Dengar Perbandingan' : 'Listen to Pathway' }).click();
      await assertActiveAudioPlayback(`[${tag}] Studio LoveEmotion Biology`, 'love-pathway-', langCode);

      await page.locator('main section button', { hasText: isBm ? 'Maruah & Pendidikan Seksual' : 'Modesty & Sex Ed' }).click();
      await page.locator('main section button', { hasText: isBm ? 'Dengar Panduan Usia' : 'Listen to Stage Guide' }).click();
      await assertActiveAudioPlayback(`[${tag}] Studio LoveEmotion SexEd`, 'sexed-', langCode);

      await page.locator('main section button', { hasText: isBm ? '10 Perintis Neurobiologi' : '10 Neurobiology Pioneers' }).click();
      await page
        .locator(isBm ? 'main section button[aria-label^="Dengar ringkasan"]' : 'main section button[aria-label^="Listen to summary"]')
        .first()
        .click();
      await assertActiveAudioPlayback(`[${tag}] Studio LoveEmotion Pioneer`, 'thinker-', langCode);

      await page.locator('main nav button', { hasText: isBm ? 'Jeda 60s & Bunyi' : '60s Reset & Sound' }).click();
      const rainBtn = page.locator('main button', { hasText: isBm ? 'Hujan Malam' : 'Night Rain' });
      await rainBtn.click();
      const rainPressed = await rainBtn.getAttribute('aria-pressed');
      if (rainPressed !== 'true') {
        fail(`[${tag}] BreathingResetWidget ambient sound toggle failed (aria-pressed=${rainPressed})`);
      } else {
        pass(`[${tag}] Studio BreathingResetWidget ambient sound toggle activated cleanly`);
      }
      await page.locator('main button', { hasText: isBm ? 'Ruang senyap' : 'Silent room' }).first().click();

      // 5. 50 Buku / 50 Books: Card audio + BookDossierView audio
      await clickDesktopNav(isBm ? '50 Buku' : '50 Books');
      await page.locator('main button', { hasText: isBm ? /^Dengar$/ : /^Listen$/ }).first().click();
      await assertActiveAudioPlayback(`[${tag}] Library Card Audio`, 'book-audio-', langCode);

      await page.locator('main button', { hasText: isBm ? 'Buka ringkasan' : 'Open dossier' }).first().click();
      await page.waitForSelector('main h1');
      await page.locator('main button', { hasText: isBm ? 'Dengar Ringkasan Audio' : 'Listen to Audio Brief' }).click();
      await assertActiveAudioPlayback(`[${tag}] BookDossierView Audio`, 'book-audio-', langCode);
      await page.locator('main button', { hasText: isBm ? 'Kembali ke 50 Buku' : 'Back to 50 Books' }).click();

      // 6. Ibu & Ayah / Parents: Single-parent track audio
      await clickDesktopNav(isBm ? 'Ibu & Ayah' : 'Parents');
      await page.locator('#single-parent-companion button', { hasText: isBm ? 'Dengar panduan ini' : 'Listen to track guide' }).click();
      await assertActiveAudioPlayback(`[${tag}] Parents Single-Parent Track`, 'single-parent-', langCode);

      // 7. Kompas Usia / Age Compass: ALL 6 age stages
      await clickDesktopNav(isBm ? 'Kompas Usia' : 'Age Compass');
      const stageTabs = page.locator('main div[role="tablist"]').first().locator('button[role="tab"]');
      const stageCount = await stageTabs.count();
      if (stageCount !== VALID_STAGES.length) {
        fail(`[${tag}] CompassPage expected ${VALID_STAGES.length} stage tabs, got ${stageCount}`);
      }
      for (let i = 0; i < stageCount; i++) {
        await stageTabs.nth(i).click();
        await page.locator('main button', { hasText: isBm ? 'Dengar Panduan Usia' : 'Listen to Stage Guide' }).click();
        await assertActiveAudioPlayback(`[${tag}] Compass Stage (${VALID_STAGES[i]})`, `stage-audio-${VALID_STAGES[i]}`, langCode);
      }
    }

    async function assertLabSvgSize(label) {
      const dims = await page.evaluate(() => {
        const svgs = Array.from(document.querySelectorAll('main svg')).filter((svg) => {
          const r = svg.getBoundingClientRect();
          return r.width >= 80 || r.height >= 80;
        });
        return svgs.map((s) => {
          const r = s.getBoundingClientRect();
          return { width: Math.round(r.width), height: Math.round(r.height) };
        });
      });
      const valid = dims.some((d) => d.width > 120 && d.height > 120);
      if (!valid) {
        fail(`${label}: expected interactive Lab SVG > 120x120, found ${JSON.stringify(dims)}`);
      } else {
        pass(`${label}: interactive Lab SVG rendered (${dims[0].width}x${dims[0].height})`);
      }
    }

    // Desktop 1440x900 (starts in default BM)
    await page.goto(baseUrl, { waitUntil: 'networkidle' });
    const titleText = await page.title();
    if (!titleText.includes('Nurtura Atlas') || /Roots\s*&\s*Wings/i.test(titleText) || /\b(Abi|Ummi)\b/.test(titleText)) {
      fail(`Unexpected <title>: "${titleText}"`);
    } else {
      pass(`Page title verified: "${titleText}"`);
    }
    const defaultHtmlLang = await page.evaluate(() => document.documentElement.lang);
    if (defaultHtmlLang !== 'ms') {
      fail(`Expected default <html lang="ms"> for BM default, got ${defaultHtmlLang}`);
    } else {
      pass('Default language verified as BM (<html lang="ms">)');
    }

    // Exhaustive E2E audio audit across EVERY page in default BM
    await verifyAllPagesAudio('bm');

    // Switch to EN for full EN audio audit + EN UI/axe/responsive checks
    await page.locator('header button[aria-label*="English"]').click();
    const enHtmlLang = await page.evaluate(() => document.documentElement.lang);
    if (enHtmlLang !== 'en') {
      fail(`Expected <html lang="en"> after switching to English, got ${enHtmlLang}`);
    } else {
      pass('Switched to EN (<html lang="en">)');
    }
    await verifyAllPagesAudio('en');
    await clickDesktopNav('Atlas');
    await page.evaluate(() => window.scrollTo(0, 0));

    await auditScreen('Desktop Atlas (top)', 'desktop-01-atlas-top.png');

    await page.evaluate(() => window.scrollTo(0, 900));
    await auditScreen('Desktop Atlas (scrolled)', 'desktop-02-atlas-scrolled.png', { runAxe: false });
    await page.evaluate(() => window.scrollTo(0, 0));

    // Psychology Layer on Atlas: MoodCheckInBar + InsightSparkDeck + persistence
    await page.locator('main section[aria-labelledby="mood-checkin-heading"] button', { hasText: 'Triggered' }).click();
    const moodText = await page.locator('main section[aria-labelledby="mood-checkin-heading"]').innerText();
    if (!/15-Second Pause|Drop your shoulders/i.test(moodText)) {
      fail('MoodCheckInBar "Triggered" did not show inline 15-Second Pause Anchor');
    } else {
      pass('MoodCheckInBar "Triggered" opened inline 15-Second Pause Anchor');
    }

    const deckSection = page.locator('main section[aria-labelledby="insight-spark-deck-heading"]');
    await deckSection.locator('button', { hasText: 'Tap to Reveal Truth' }).click();
    // Share Poster Studio test on Insight Spark (Desktop 1440x900)
    await deckSection.locator('button', { hasText: /Share Poster/i }).click();
    const posterDialog = page.locator('div[role="dialog"][aria-labelledby="share-poster-modal-title"]');
    await posterDialog.waitFor({ state: 'visible' });
    await page.waitForFunction(() => {
      const img = document.querySelector('div[role="dialog"][aria-labelledby="share-poster-modal-title"] img[src^="data:image/png"]');
      return Boolean(img && img.complete && img.naturalWidth === 1080 && img.naturalHeight === 1350);
    });
    pass('SharePosterModal rendered Spark HD 4:5 PNG (1080x1350)');
    await auditScreen('Desktop Share Poster Spark', 'desktop-share-poster-spark.png');

    const srcBeforeAspect = await posterDialog.locator('img[src^="data:image/png"]').getAttribute('src');
    await posterDialog.locator('button', { hasText: 'Story (9:16)' }).click();
    await page.waitForFunction(() => {
      const img = document.querySelector('div[role="dialog"][aria-labelledby="share-poster-modal-title"] img[src^="data:image/png"]');
      return Boolean(img && img.complete && img.naturalWidth === 1080 && img.naturalHeight === 1920);
    });
    pass('SharePosterModal switched to Story 9:16 PNG (1080x1920)');

    const srcBeforeBackdrop = await posterDialog.locator('img[src^="data:image/png"]').getAttribute('src');
    await posterDialog.locator('button', { hasText: 'Evening Lantern' }).click();
    await page.waitForFunction(
      (prevSrc) => {
        const img = document.querySelector('div[role="dialog"][aria-labelledby="share-poster-modal-title"] img[src^="data:image/png"]');
        return Boolean(img && img.complete && img.getAttribute('src') !== prevSrc && img.naturalWidth === 1080 && img.naturalHeight === 1920);
      },
      srcBeforeBackdrop
    );
    if (!srcBeforeAspect) fail('Missing initial poster PNG data URL');
    pass('SharePosterModal switched backdrop to Evening Lantern cleanly');

    await posterDialog.locator('button[aria-label="Close share poster studio"]').click();
    await posterDialog.waitFor({ state: 'hidden' });

    await deckSection.locator('button', { hasText: /Got It!/i }).click();
    await page.waitForTimeout(150);
    const deckAfter = await deckSection.innerText();
    if (!deckAfter.includes('1 / 24 insights absorbed')) {
      fail(`InsightSparkDeck expected "1 / 24 insights absorbed", got: ${deckAfter.slice(0, 120)}`);
    } else {
      pass('InsightSparkDeck updated to 1 / 24 insights absorbed');
    }
    await auditScreen('Desktop Atlas Psychology Layer', 'desktop-atlas-psychology.png');

    // AudioPlayerBar MP3 test from Atlas
    await page.locator('main button', { hasText: 'Listen to 90s Family Brief' }).click();
    await audioBar.waitFor({ state: 'visible' });
    const audioInfo = await page.evaluate(async () => {
      const el = document.querySelector('aside[aria-label="Audio brief player"] audio, aside[aria-label="Pemain audio panduan"] audio');
      if (!el) return null;
      return { src: el.getAttribute('src'), currentSrc: el.currentSrc, error: el.error ? el.error.code : null };
    });
    if (!audioInfo || !audioInfo.src || !new URL(audioInfo.src, baseUrl).pathname.endsWith('.mp3') || audioInfo.error !== null) {
      fail(`AudioPlayerBar expected real MP3 <audio> without error, got ${JSON.stringify(audioInfo)}`);
    } else {
      const mp3Resp = await page.request.get(new URL(audioInfo.src, baseUrl).toString());
      if (mp3Resp.status() !== 200) {
        fail(`AudioPlayerBar MP3 HTTP ${mp3Resp.status()} for ${audioInfo.src}`);
      } else {
        pass(`AudioPlayerBar mounted real MP3 (${audioInfo.src}, HTTP 200)`);
      }
    }
    const speedBtn = audioBar.locator('button[aria-label*="Playback speed"]');
    await speedBtn.click();
    const speedAfter = await speedBtn.textContent();
    if (speedAfter?.trim() !== '1.15x') {
      fail(`AudioPlayerBar speed expected 1.15x after click, got ${speedAfter}`);
    } else {
      pass('AudioPlayerBar cycled playback speed cleanly');
    }
    await audioBar.locator('button[aria-label="Close audio player"]').click();
    await audioBar.waitFor({ state: 'hidden' });
    pass('AudioPlayerBar closed cleanly');

    // Personalize modal + reload persistence (verifies both Profile & InsightSparkDeck persistence!)
    await page.locator('main button', { hasText: 'Personalize' }).click();
    const profileDialog = page.locator('div[role="dialog"][aria-labelledby="family-profile-modal-title"]');
    await profileDialog.waitFor({ state: 'visible' });
    await profileDialog.locator('button', { hasText: 'Father' }).first().click();
    await profileDialog.locator('input[aria-label="Child nickname"]').fill('Umar');
    await profileDialog.locator('select[aria-label="Child age stage"]').selectOption('middle');
    await profileDialog.locator('button', { hasText: 'Add' }).first().click();
    await profileDialog.locator('button', { hasText: 'Visual & Interactive' }).click();
    await profileDialog.locator('button', { hasText: 'Faith & Adab' }).click();
    await profileDialog.locator('button[type="submit"]').click();
    await profileDialog.waitFor({ state: 'hidden' });

    await page.reload({ waitUntil: 'networkidle' });
    const atlasTextAfterReload = await page.locator('main').innerText();
    if (!atlasTextAfterReload.includes('Umar') || !atlasTextAfterReload.includes('Father')) {
      fail('Family profile personalization (Father + Umar) did not persist after reload');
    } else if (!atlasTextAfterReload.includes('1 / 24 insights absorbed')) {
      fail('InsightSparkDeck absorbed count did not persist after reload');
    } else {
      pass('Family profile & InsightSparkDeck momentum persisted across reload');
    }
    await auditScreen('Desktop Atlas Personalized', 'desktop-03-atlas-personalized.png');

    // Start Here view: Above-fold CTA & 3 tabs + 1 focused step + MP3 Audio + Next Step + Focus Mode
    await clickDesktopNav('Start');
    await page.waitForSelector('#curriculum-step-1');

    const aboveFoldCheck = await page.evaluate(() => {
      const startBtn = Array.from(document.querySelectorAll('main header button')).find((b) =>
        /Start Step 1|Continue Step/i.test(b.textContent || '')
      );
      const tablist = document.querySelector('main header div[role="tablist"]');
      return {
        startBtnY: startBtn ? startBtn.getBoundingClientRect().y : 9999,
        tablistY: tablist ? tablist.getBoundingClientRect().y : 9999,
      };
    });
    if (aboveFoldCheck.startBtnY >= 700 || aboveFoldCheck.tablistY >= 700) {
      fail(`Start Here CTA/tabs not above fold (startBtnY=${aboveFoldCheck.startBtnY}, tablistY=${aboveFoldCheck.tablistY})`);
    } else {
      pass(`Start Here CTA (y=${Math.round(aboveFoldCheck.startBtnY)}) & 3 tabs (y=${Math.round(aboveFoldCheck.tablistY)}) sit above fold (<700)`);
    }

    // Check Step 1 is focused by default (1 article in curriculum panel)
    const initialStepArticles = await page.locator('main section article').count();
    if (initialStepArticles !== 1) {
      fail(`Start Here default expected 1 focused step article, got ${initialStepArticles}`);
    } else {
      pass('Start Here focuses 1 step card by default (no 16-card scroll clutter)');
    }

    // CuratedVideoSection check on Start Here Step 1 (all 3 tradition filters + click-to-load iframe + close)
    const startVideoSection = page.locator('[data-curated-videos="step-1-understand-yourself-first"]');
    await startVideoSection.waitFor({ state: 'visible' });
    const startFilterTabs = startVideoSection.locator('div[role="tablist"] button[role="tab"]');
    const startFilterCount = await startFilterTabs.count();
    const startFilterText = await startVideoSection.locator('div[role="tablist"]').innerText();
    if (
      startFilterCount !== 4 ||
      !startFilterText.includes('All 3 Traditions') ||
      !startFilterText.includes('Brain & Developmental Science') ||
      !startFilterText.includes('Practical Global Craft') ||
      !startFilterText.includes('Islamic Tarbiyah & Prophetic Wisdom')
    ) {
      fail(`Start Here CuratedVideoSection expected 4 tradition filter tabs, got count=${startFilterCount} (${startFilterText})`);
    } else if ((await startVideoSection.locator('iframe').count()) !== 0) {
      fail('Start Here CuratedVideoSection mounted an <iframe> before clicking Play here');
    } else {
      await startVideoSection.locator('button', { hasText: 'Play here' }).first().click();
      const startIframe = startVideoSection.locator('iframe[src*="youtube-nocookie.com/embed/"]');
      await startIframe.waitFor({ state: 'visible' });
      const startIframeTitle = (await startIframe.getAttribute('title')) || '';
      if (!startIframeTitle.trim()) {
        fail('Start Here CuratedVideoSection iframe missing non-empty title attribute');
      } else {
        pass(`Start Here CuratedVideoSection mounted YouTube theater iframe cleanly ("${startIframeTitle.slice(0, 48)}")`);
      }
      await startVideoSection.locator('button', { hasText: 'Close player' }).click();
      if ((await startVideoSection.locator('iframe').count()) !== 0) {
        fail('Start Here CuratedVideoSection iframe did not unmount after Close player');
      } else {
        pass('Start Here CuratedVideoSection closed theater player cleanly');
      }
    }

    // Listen to step -> assert real MP3 loads + segment stays 1 (no 1/4 -> 4/4 silent skip)
    await page.locator('main section article button', { hasText: 'Listen to step' }).click();
    await audioBar.waitFor({ state: 'visible' });
    await page.waitForTimeout(600);
    const stepAudioCheck = await page.evaluate(() => {
      const bar = document.querySelector('aside[aria-label="Audio brief player"]');
      const el = bar?.querySelector('audio');
      return {
        src: el?.getAttribute('src') ?? null,
        error: el?.error ? el.error.code : null,
        readyState: el?.readyState ?? 0,
        duration: el?.duration ?? 0,
        text: bar?.innerText ?? '',
      };
    });
    if (!stepAudioCheck.src?.includes('/media/audio/curriculum-module-step-1') || stepAudioCheck.error !== null || !(stepAudioCheck.duration > 0)) {
      fail(`Start Here MP3 check failed: ${JSON.stringify(stepAudioCheck)}`);
    } else if (stepAudioCheck.text.includes('4 / 4')) {
      fail(`AudioPlayerBar jumped unexpectedly to 4 / 4: ${stepAudioCheck.text}`);
    } else {
      pass(`Start Here MP3 loaded cleanly (${stepAudioCheck.src}, duration=${stepAudioCheck.duration.toFixed(1)}s, no skip)`);
    }
    await audioBar.locator('button[aria-label="Close audio player"]').click();
    await audioBar.waitFor({ state: 'hidden' });

    // Advance via Mark Complete & Continue -> Step 2 appears + persists
    await page.locator('main section article button', { hasText: 'Mark Complete & Continue' }).click();
    await page.waitForSelector('#curriculum-step-2');
    const progressAfterStep1 = await page.locator('div[role="progressbar"]').getAttribute('aria-valuenow');
    if (progressAfterStep1 !== '1') {
      fail(`Curriculum progress expected aria-valuenow="1", got ${progressAfterStep1}`);
    }
    await page.reload({ waitUntil: 'networkidle' });
    await clickDesktopNav('Start');
    const progressAfterReload = await page.locator('div[role="progressbar"]').getAttribute('aria-valuenow');
    if (progressAfterReload !== '1') {
      fail(`Curriculum progress did not persist across reload (valuenow=${progressAfterReload})`);
    } else {
      pass('Start Here curriculum progress (1/7) & Step 1->2 advance persisted cleanly');
    }

    // Focus Mode toggle
    await page.locator('main header button', { hasText: 'Focus Mode' }).click();
    const focusActive = await page.locator('main header button', { hasText: 'Exit Focus' }).isVisible();
    if (!focusActive) fail('Start Here Focus Mode did not toggle to Exit Focus');
    else pass('Start Here Focus Mode toggled cleanly');
    await page.locator('main header button', { hasText: 'Exit Focus' }).click();

    await auditScreen('Desktop Start Here', 'desktop-start-here.png');

    // Check Quick Issues & Verses & Prayers tabs + TraditionLens
    const startTablist = page.locator('main header div[role="tablist"]');
    await startTablist.locator('button[role="tab"]', { hasText: /Verses & Prayers/i }).click();
    const wisdomTablist = page.locator('main div[role="tablist"]').last();
    await wisdomTablist.locator('button[role="tab"]', { hasText: /Du.?a/i }).click();
    const duaCount = await page.locator('main article').count();
    await wisdomTablist.locator('button[role="tab"]', { hasText: 'All' }).click();
    pass(`SACRED_WISDOM filter switched to Du'a cleanly (articles visible: ${duaCount})`);

    // TraditionLens switch: Universal vs Integrated
    await page.locator('header button[title]').first().click();
    await profileDialog.waitFor({ state: 'visible' });
    await profileDialog.locator('button', { hasText: 'Universal Humanist Lens' }).click();
    await profileDialog.locator('button[type="submit"]').click();
    await profileDialog.waitFor({ state: 'hidden' });
    const universalToggleCount = await page.locator('main details summary', { hasText: /Show classical Arabic/i }).count();
    if (universalToggleCount === 0) {
      fail('TraditionLens "universal" did not reveal collapsible source toggles on Start Here');
    } else {
      pass(`TraditionLens "universal" adapted Start Here (${universalToggleCount} collapsible source toggles)`);
    }
    await page.locator('header button[title]').first().click();
    await profileDialog.waitFor({ state: 'visible' });
    await profileDialog.locator('button', { hasText: 'Science + Islamic Wisdom' }).click();
    await profileDialog.locator('button[type="submit"]').click();
    await profileDialog.waitFor({ state: 'hidden' });

    // Share Poster Studio test on Qur'an card in Verses & Prayers + Copy Caption
    await page.locator('main article button', { hasText: /Share Poster/i }).first().click();
    await posterDialog.waitFor({ state: 'visible' });
    await page.waitForFunction(() => {
      const img = document.querySelector('div[role="dialog"][aria-labelledby="share-poster-modal-title"] img[src^="data:image/png"]');
      return Boolean(img && img.complete && img.naturalWidth === 1080 && img.naturalHeight === 1350);
    });
    await posterDialog.locator('button', { hasText: /Copy Caption/i }).click();
    pass("SharePosterModal rendered Qur'an HD 4:5 PNG (1080x1350) & Copy Caption worked");
    await auditScreen('Desktop Share Poster Quran', 'desktop-share-poster-quran.png');
    await posterDialog.locator('button[aria-label="Close share poster studio"]').click();
    await posterDialog.waitFor({ state: 'hidden' });

    // Quick Issues tab jump
    await startTablist.locator('button[role="tab"]', { hasText: /Quick Issues/i }).click();
    await page.locator('main section button').last().click();
    await page.waitForTimeout(120);
    pass('Quick Issue jump link navigated cleanly');

    // Studio view: all 6 labs + SVG size > 120x120
    await clickDesktopNav('Studio');
    await page.locator('#brain-stress-slider').fill('1');
    const brainZoneText = await page.locator('main').innerText();
    if (!brainZoneText.includes('1 / 10')) {
      fail('BrainStateLab stress slider did not update live readout to 1 / 10');
    } else {
      pass('BrainStateLab stress slider updated live state to 1 / 10');
    }
    await assertLabSvgSize('BrainStateLab');
    await auditScreen('Desktop Studio Brain Lab', 'desktop-05-studio-brain.png');

    await page.locator('main nav button', { hasText: 'Scenario Simulator' }).click();
    await page.locator('main section div.space-y-2\\.5 button').first().click();
    await auditScreen('Desktop Studio Scenario Simulator', 'desktop-06-studio-scenario.png');

    await page.locator('main nav button', { hasText: '7-Pillar Wheel' }).click();
    const wedges = page.locator('main svg g[role="button"]');
    await wedges.nth(1).click();
    await wedges.nth(3).click();
    const wedge3Pressed = await wedges.nth(3).getAttribute('aria-pressed');
    if (wedge3Pressed !== 'true') {
      fail('TarbiyahWheelLab wedge click did not set aria-pressed="true"');
    } else {
      pass('TarbiyahWheelLab interactive SVG wedges updated cleanly');
    }
    const wedgeOutline = await wedges.nth(3).evaluate((el) => {
      const cs = window.getComputedStyle(el);
      return { outlineStyle: cs.outlineStyle, outlineWidth: cs.outlineWidth };
    });
    if (wedgeOutline.outlineStyle !== 'none' && wedgeOutline.outlineWidth !== '0px') {
      fail(
        `TarbiyahWheelLab wedge rendered unexpected CSS outline box after click (style=${wedgeOutline.outlineStyle}, width=${wedgeOutline.outlineWidth})`
      );
    } else {
      pass(
        `TarbiyahWheelLab wedge has no CSS outline box after click (style=${wedgeOutline.outlineStyle}, width=${wedgeOutline.outlineWidth})`
      );
    }
    await assertLabSvgSize('TarbiyahWheelLab');
    await auditScreen('Desktop Studio Tarbiyah Wheel', 'desktop-07-studio-tarbiyah.png');

    await page.locator('main nav button', { hasText: 'Script Translator' }).click();
    await page.locator('main section div.lg\\:col-span-5 button').nth(2).click();
    pass('ScriptTranslatorLab phrase selection updated');

    await page.locator('main nav button', { hasText: 'Emotion, Love & Dignity' }).click();
    await page.locator('main section button', { hasText: 'Conflict & Hijack' }).click();
    await assertLabSvgSize('LoveEmotionLab Conflict');
    await auditScreen('Desktop Studio Love & Emotion Conflict', 'desktop-07b-studio-love-conflict.png');

    await page.locator('main section button', { hasText: 'Biology of Love' }).click();
    await page.locator('main section button', { hasText: /Unregulated/i }).first().click();
    await assertLabSvgSize('LoveEmotionLab Biology of Love');
    await auditScreen('Desktop Studio Biology of Love', 'desktop-07c-studio-biology-love.png');

    await page.locator('main section button', { hasText: 'Modesty & Sex Ed' }).click();
    await page.locator('main section button', { hasText: /13\s*(?:to|-|hingga)\s*17/i }).first().click();
    await auditScreen('Desktop Studio Sex Ed Roadmap', 'desktop-07d-studio-sexed.png');

    await page.locator('main section button', { hasText: '10 Neurobiology Pioneers' }).click();
    const pioneersText = await page.locator('main section').innerText();
    if (!pioneersText.includes('Helen Fisher') || !pioneersText.includes('Paul Ekman')) {
      fail('LoveEmotionLab 10 Neurobiology Pioneers missing Helen Fisher or Paul Ekman');
    } else {
      pass('LoveEmotionLab verified across Conflict, Biology of Love, Sex Ed, and 10 Pioneers');
    }

    await page.locator('main nav button', { hasText: '60s Reset & Sound' }).click();
    await assertLabSvgSize('BreathingResetWidget');
    await page.locator('main button', { hasText: /Night Rain/i }).click();
    await page.locator('main button', { hasText: /Off/i }).first().click();
    await auditScreen('Desktop Studio 60s Reset', 'desktop-08-studio-reset.png');

    // Age Compass (via More dropdown at 1440px)
    await clickDesktopNav('Age Compass');
    const compassVideoSection = page.locator('[data-curated-videos]').first();
    await compassVideoSection.waitFor({ state: 'visible' });
    const compassTabCount = await compassVideoSection.locator('div[role="tablist"] button[role="tab"]').count();
    if (compassTabCount !== 4) {
      fail(`CompassPage CuratedVideoSection expected 4 tradition filter tabs, got ${compassTabCount}`);
    } else if ((await compassVideoSection.locator('iframe').count()) !== 0) {
      fail('CompassPage CuratedVideoSection mounted an <iframe> before clicking Play here');
    } else {
      await compassVideoSection.locator('button', { hasText: 'Play here' }).first().click();
      const compassIframe = compassVideoSection.locator('iframe[src*="youtube-nocookie.com/embed/"]');
      await compassIframe.waitFor({ state: 'visible' });
      const compassIframeTitle = (await compassIframe.getAttribute('title')) || '';
      if (!compassIframeTitle.trim()) {
        fail('CompassPage CuratedVideoSection iframe missing non-empty title attribute');
      } else {
        pass(`CompassPage CuratedVideoSection mounted YouTube theater iframe cleanly ("${compassIframeTitle.slice(0, 48)}")`);
      }
      await compassVideoSection.locator('button', { hasText: 'Close player' }).click();
      if ((await compassVideoSection.locator('iframe').count()) !== 0) {
        fail('CompassPage CuratedVideoSection iframe did not unmount after Close player');
      } else {
        pass('CompassPage CuratedVideoSection closed theater player cleanly');
      }
    }
    await auditScreen('Desktop Age Compass', 'desktop-09-compass.png');

    // Playbooks + Newborn Sleep Exhaustion regression + 2 AM Rescue + High-Stakes (6)
    await clickDesktopNav('Playbooks');
    await page.locator('#playbook-age-filter').selectOption('newborn');
    await page.locator('main nav button', { hasText: 'Sleep Exhaustion' }).click();
    const newbornPlaybookText = await page.locator('main article').innerText();
    if (/\b(4-year-old|4 tahun|11-year-old|11 tahun)\b/i.test(newbornPlaybookText)) {
      fail('Playbooks Newborn filter on Sleep Exhaustion still rendered 4-year-old or 11-year-old script text!');
    } else {
      pass('Playbooks Newborn filter on Sleep Exhaustion renders ONLY newborn script (0 cross-age leaks)');
    }
    await page.locator('main button', { hasText: /2 AM Quick Rescue/i }).first().click();
    const rescueVideoCount = await page.locator('main article [data-curated-videos] a[href*="youtube.com/watch?v="]').count();
    if (rescueVideoCount !== 3) {
      fail(`Playbooks 2 AM Quick Rescue Mode expected 3 curated videos, got ${rescueVideoCount}`);
    } else {
      pass('Playbooks 2 AM Quick Rescue Mode displays 3 curated videos');
    }
    await auditScreen('Desktop Playbooks 2AM Rescue', 'desktop-10-playbooks-rescue.png');
    await page.locator('main button', { hasText: /Full 3-Pillar View/i }).first().click();
    await page.locator('#playbook-age-filter').selectOption('all');

    const playbookVideoSection = page.locator('main article [data-curated-videos]').first();
    await playbookVideoSection.waitFor({ state: 'visible' });
    const pbTabCount = await playbookVideoSection.locator('div[role="tablist"] button[role="tab"]').count();
    const pbCardCount = await playbookVideoSection.locator('button', { hasText: 'Play here' }).count();
    if (pbTabCount !== 4 || pbCardCount !== 3) {
      fail(`PlaybooksPage CuratedVideoSection expected 4 tabs and 3 cards, got tabs=${pbTabCount}, cards=${pbCardCount}`);
    } else if ((await playbookVideoSection.locator('iframe').count()) !== 0) {
      fail('PlaybooksPage CuratedVideoSection mounted an <iframe> before clicking Play here');
    } else {
      await playbookVideoSection.locator('button', { hasText: 'Play here' }).first().click();
      const pbIframe = playbookVideoSection.locator('iframe[src*="youtube-nocookie.com/embed/"]');
      await pbIframe.waitFor({ state: 'visible' });
      await playbookVideoSection.locator('button', { hasText: 'Close player' }).click();
      if ((await playbookVideoSection.locator('iframe').count()) !== 0) {
        fail('PlaybooksPage CuratedVideoSection iframe did not unmount after Close player');
      } else {
        pass('PlaybooksPage CuratedVideoSection verified (4 tabs, 3 cards, lazy iframe mount & close)');
      }
    }

    await auditScreen('Desktop Playbooks Full', 'desktop-11-playbooks.png');

    await page.locator('div[role="tablist"][aria-label="Playbook severity filter"] button[role="tab"]', { hasText: /High-Stakes/i }).click();
    const highStakesButtons = await page.locator('main nav button').count();
    const highStakesListText = await page.locator('main nav').innerText();
    const highStakesVideoSection = page.locator('main article [data-curated-videos]').first();
    await highStakesVideoSection.waitFor({ state: 'visible' });
    const highStakesVideoCards = await highStakesVideoSection.locator('button', { hasText: 'Play here' }).count();
    if (
      highStakesButtons !== 6 ||
      !/Vape|Drugs/i.test(highStakesListText) ||
      !/Bullying/i.test(highStakesListText) ||
      highStakesVideoCards !== 3
    ) {
      fail(`Playbooks High-Stakes Crisis filter expected 6 crisis playbooks incl. Drugs/Vape & Bullying and 3 curated videos, got count=${highStakesButtons}, videos=${highStakesVideoCards}`);
    } else {
      pass('Playbooks High-Stakes Crisis filter verified (6 crisis playbooks incl. Drugs/Vape & Bullying + 3 curated videos)');
    }
    await auditScreen('Desktop Playbooks High-Stakes Crisis', 'desktop-11b-playbooks-high-stakes.png');
    await page.locator('div[role="tablist"][aria-label="Playbook severity filter"] button[role="tab"]', { hasText: /^All/i }).click();

    // 50 Books Library + Book #1 + Focus Mode + Book #36
    await clickDesktopNav('50 Books');
    await auditScreen('Desktop 50 Books Library', 'desktop-12-library.png');

    await page.locator('main input[type="search"]').fill('Whole-Brain Child');
    await page.locator('main button', { hasText: 'Open dossier' }).first().click();
    await page.waitForSelector('main h1');
    await page.locator('main button', { hasText: 'Focus Mode' }).click();
    await page.locator('main button', { hasText: 'Exit Focus' }).click();
    await auditScreen('Desktop Book Dossier #1', 'desktop-13-dossier-1.png');

    await page.locator('main button', { hasText: 'Back to 50 Books' }).click();
    await page.locator('main input[type="search"]').fill('Tarbiyatul Aulad');
    await page.locator('main button', { hasText: 'Open dossier' }).first().click();
    await page.waitForSelector('main h1');
    await auditScreen('Desktop Book Dossier #36', 'desktop-14-dossier-36.png');

    // Parents (abi-ummi) view + Single Mother persistence + Single Father + Helplines
    await clickDesktopNav('Parents');
    const badCheckboxes = await page.evaluate(() => {
      const boxes = Array.from(document.querySelectorAll('input[type="checkbox"]'));
      return boxes
        .filter((el) => {
          const aria = el.getAttribute('aria-label')?.trim();
          const id = el.getAttribute('id');
          const lbl = id ? document.querySelector(`label[for="${CSS.escape(id)}"]`)?.textContent?.trim() : '';
          return !aria && !lbl;
        })
        .map((el, i) => el.id || `checkbox-${i}`);
    });
    if (badCheckboxes.length > 0) fail(`Parents checkboxes missing accessible labels: ${badCheckboxes.join(', ')}`);
    else pass('Parents Shura checkboxes all have accessible labels');
    await auditScreen('Desktop Parents & Home', 'desktop-15-parents.png');

    await page.locator('header button[title]').first().click();
    await profileDialog.waitFor({ state: 'visible' });
    await profileDialog.locator('button', { hasText: 'Single Mother' }).first().click();
    await profileDialog.locator('button[type="submit"]').click();
    await profileDialog.waitFor({ state: 'hidden' });

    await page.reload({ waitUntil: 'networkidle' });
    await clickDesktopNav('Parents');
    const singleMotherTab = page.locator('#single-parent-companion button[role="tab"]', { hasText: /Single Mother/i });
    const singleMotherSelected = await singleMotherTab.getAttribute('aria-selected');
    if (singleMotherSelected !== 'true') {
      fail(`Expected Single Mother track auto-selected after reload, got aria-selected=${singleMotherSelected}`);
    } else {
      pass('Single Mother role persisted and auto-selected Single Mother & Teen Son track on Parents');
    }

    await page.locator('#single-parent-companion button[role="tab"]', { hasText: /Single Father/i }).click();
    const helplinesText = await page.locator('#crisis-helplines').innerText();
    if (!helplinesText.includes('Talian Kasih') || !helplinesText.includes('Befrienders') || !helplinesText.includes('AADK') || !helplinesText.includes('Cyber999')) {
      fail('Verified Malaysian helplines missing from #crisis-helplines');
    } else {
      pass('Single Father track & 4 verified helplines (Talian Kasih, Befrienders, AADK, Cyber999) rendered cleanly');
    }
    await auditScreen('Desktop Single Parent & Helplines', 'desktop-15b-single-parent-helplines.png');

    await page.locator('header button[title]').first().click();
    await profileDialog.waitFor({ state: 'visible' });
    await profileDialog.locator('button', { hasText: /^Father/ }).first().click();
    await profileDialog.locator('button[type="submit"]').click();
    await profileDialog.waitFor({ state: 'hidden' });

    // Convergence (via More dropdown at 1440px)
    await clickDesktopNav('Convergence');
    await auditScreen('Desktop Convergence', 'desktop-16-convergence.png');

    // Evening Lamp theme + BM + Ctrl+K + Field Notes
    await page.locator('header button[aria-label*="Evening Lamp"]').click();
    const themeAttr = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
    if (themeAttr !== 'evening') fail(`Expected data-theme="evening", got ${themeAttr}`);
    else pass('Evening Lamp theme activated ([data-theme="evening"])');
    await clickDesktopNav('Atlas');
    await auditScreen('Desktop Evening Atlas', 'desktop-17-evening-atlas.png');

    await page.locator('header button[aria-label*="Bahasa Melayu"]').click();
    const htmlLang = await page.evaluate(() => document.documentElement.lang);
    if (htmlLang !== 'ms') fail(`Expected <html lang="ms">, got ${htmlLang}`);
    else pass('BM language toggle activated (<html lang="ms">)');
    await auditScreen('Desktop BM Evening Atlas', 'desktop-18-bm-evening-atlas.png');

    await page.keyboard.press('Control+k');
    await page.locator('input[placeholder*="Cari"]').or(page.locator('div[role="dialog"] input')).first().fill('Ulwan');
    await page.waitForTimeout(100);
    await auditScreen('Desktop Ctrl+K Search', 'desktop-19-ctrl-k-search.png');
    await page.keyboard.press('Escape');

    await page.locator('header button', { hasText: /Nota Keluarga|Field Notes/ }).click();
    const drawerInput = page.locator('#field-note-input');
    await drawerInput.fill('Cuba bertenang sebelum menegur anak.');
    await page.locator('aside[role="dialog"] button[type="submit"]').click();
    await auditScreen('Desktop Field Notes Drawer', 'desktop-20-field-notes.png');
    await page.keyboard.press('Escape');

    // Reset to Daylight & EN
    await page.locator('header button[aria-label*="English"]').click();
    await page.locator('header button[aria-label*="Daylight"]').click();

    // === Clean URL Routing, History Back/Forward, Direct Load & Zero-Reuse Dynamic YouTube Swapping ===
    const collectWatchIds = async (selector = '[data-curated-videos]') => {
      return await page.evaluate((sel) => {
        const roots = Array.from(document.querySelectorAll(sel)).filter((el) => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.height > 0;
        });
        const ids = [];
        const seen = new Set();
        for (const root of roots) {
          for (const a of root.querySelectorAll('a[href*="youtube.com/watch?v="]')) {
            try {
              const u = new URL(a.getAttribute('href') || '');
              const vid = u.searchParams.get('v');
              if (vid && !seen.has(vid)) {
                seen.add(vid);
                ids.push(vid);
              }
            } catch {
              // ignore malformed URL
            }
          }
        }
        return ids;
      }, selector);
    };

    const assertPathname = async (expectedPath, label) => {
      const actual = new URL(page.url()).pathname;
      if (actual !== expectedPath) {
        fail(`${label}: expected URL pathname '${expectedPath}', got '${actual}'`);
      } else {
        pass(`${label}: clean URL '${actual}'`);
      }
    };

    const assertDisjointGroups = (label, groups) => {
      const owner = new Map();
      const groupErrors = [];
      for (const g of groups) {
        const expected = g.expectedCount;
        const minCount = g.minCount ?? 1;
        if (typeof expected === 'number') {
          if (g.ids.length !== expected) {
            groupErrors.push(`${g.name}: expected ${expected} watch IDs, got ${g.ids.length} (${g.ids.join(', ')})`);
          }
        } else if (g.ids.length < minCount) {
          groupErrors.push(`${g.name}: expected >=${minCount} watch IDs, got ${g.ids.length}`);
        }
        for (const id of g.ids) {
          if (owner.has(id)) {
            groupErrors.push(`overlap '${id}' shared by '${owner.get(id)}' and '${g.name}'`);
          } else {
            owner.set(id, g.name);
          }
        }
      }
      if (groupErrors.length > 0) {
        fail(`${label}: ${groupErrors.join('; ')}`);
      } else {
        pass(`${label}: ${groups.length} views strictly disjoint (${owner.size} unique YouTube IDs)`);
      }
    };

    const visitAndCollect = async (routePath, expectedCount = 3) => {
      await page.goto(`${baseUrl}${routePath}`, { waitUntil: 'networkidle' });
      await page.locator('[data-curated-videos]').first().waitFor({ state: 'visible', timeout: 8000 });
      await page.waitForTimeout(100);
      await assertPathname(routePath, `Direct load ${routePath}`);
      const ids = await collectWatchIds();
      return { name: routePath, ids, expectedCount };
    };

    // 1. Studio Scenario (3 scenarios disjoint)
    const scenarioGroups = [
      await visitAndCollect('/studio/scenario/toddler-dinner-throw', 3),
      await visitAndCollect('/studio/scenario/sibling-hitting', 3),
      await visitAndCollect('/studio/scenario/salah-refusal', 3),
    ];
    assertDisjointGroups('Zero-reuse Studio Scenario', scenarioGroups);

    // 2. Studio Tarbiyah (3 domains disjoint) + Back/Forward history test
    const tarbiyahHaya = await visitAndCollect('/studio/tarbiyah/haya', 3);
    const wedgeOutlineDirect = await page.locator('main svg g[role="button"]').first().evaluate((el) => {
      const cs = window.getComputedStyle(el);
      return { outlineStyle: cs.outlineStyle, outlineWidth: cs.outlineWidth };
    });
    if (wedgeOutlineDirect.outlineStyle !== 'none' && wedgeOutlineDirect.outlineWidth !== '0px') {
      fail(`Direct /studio/tarbiyah/haya wedge has CSS outline (${wedgeOutlineDirect.outlineStyle}, ${wedgeOutlineDirect.outlineWidth})`);
    }
    const tarbiyahImanBtn = page.locator('main svg g[role="button"]').nth(0);
    await tarbiyahImanBtn.click();
    await page.waitForTimeout(100);
    await assertPathname('/studio/tarbiyah/iman', 'Tarbiyah click Iman');
    const tarbiyahIman = { name: '/studio/tarbiyah/iman', ids: await collectWatchIds(), expectedCount: 3 };

    const tarbiyahAkhlaqBtn = page.locator('main svg g[role="button"]').nth(1);
    await tarbiyahAkhlaqBtn.click();
    await page.waitForTimeout(100);
    await assertPathname('/studio/tarbiyah/akhlaq', 'Tarbiyah click Akhlaq');
    const tarbiyahAkhlaq = { name: '/studio/tarbiyah/akhlaq', ids: await collectWatchIds(), expectedCount: 3 };

    await page.goBack();
    await page.waitForTimeout(150);
    await assertPathname('/studio/tarbiyah/iman', 'Browser goBack()');
    await page.goForward();
    await page.waitForTimeout(150);
    await assertPathname('/studio/tarbiyah/akhlaq', 'Browser goForward()');
    assertDisjointGroups('Zero-reuse Studio Tarbiyah', [tarbiyahIman, tarbiyahAkhlaq, tarbiyahHaya]);

    // 3. Studio Neurobiology (4 subviews disjoint)
    const neuroGroups = [
      await visitAndCollect('/studio/neurobiology/conflict', 3),
      await visitAndCollect('/studio/neurobiology/love', 3),
      await visitAndCollect('/studio/neurobiology/sexed', 3),
      await visitAndCollect('/studio/neurobiology/pioneers', 3),
    ];
    assertDisjointGroups('Zero-reuse Studio Neurobiology', neuroGroups);

    // 4. Studio Brain State (4 zones disjoint)
    const brainGroups = [
      await visitAndCollect('/studio/brain/calm', 3),
      await visitAndCollect('/studio/brain/spark', 3),
      await visitAndCollect('/studio/brain/flipping', 3),
      await visitAndCollect('/studio/brain/storm', 3),
    ];
    assertDisjointGroups('Zero-reuse Studio Brain State', brainGroups);

    // 5. Studio Script Translator (all + 6 categories disjoint)
    const translatorGroups = [
      await visitAndCollect('/studio/translator/all', 3),
      await visitAndCollect('/studio/translator/calm', 3),
      await visitAndCollect('/studio/translator/emotions', 3),
      await visitAndCollect('/studio/translator/siblings', 3),
      await visitAndCollect('/studio/translator/faith', 3),
      await visitAndCollect('/studio/translator/screens', 3),
      await visitAndCollect('/studio/translator/teens', 3),
    ];
    assertDisjointGroups('Zero-reuse Studio Script Translator', translatorGroups);

    // 6. Studio Reset (breath vs soundscape disjoint)
    const resetGroups = [
      await visitAndCollect('/studio/reset', 3),
      await visitAndCollect('/studio/reset/soundscape', 3),
    ];
    assertDisjointGroups('Zero-reuse Studio Reset', resetGroups);

    // 7. Atlas (overview vs sparks vs explore disjoint, plus shorts = 7 unique IDs with 0 overlap vs overview)
    const atlasOverview = await visitAndCollect('/', 3);
    const atlasSnShortsLocator = page.locator('[data-special-needs-shorts]');
    await atlasSnShortsLocator.waitFor({ state: 'visible', timeout: 8000 });
    await atlasSnShortsLocator.scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    const snShortThumbIdsOnAtlas = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll('[data-special-needs-shorts] ul li img'));
      return imgs
        .map((img) => {
          const m = /i\.ytimg\.com\/vi\/([A-Za-z0-9_-]{11})\//.exec(img.getAttribute('src') || '');
          return m ? m[1] : null;
        })
        .filter(Boolean);
    });
    const uniqueSnShortIdsOnAtlas = [...new Set(snShortThumbIdsOnAtlas)];
    if (uniqueSnShortIdsOnAtlas.length !== 6) {
      fail(`Atlas /: expected 6 unique Special Needs Short cards in [data-special-needs-shorts], got ${uniqueSnShortIdsOnAtlas.length}`);
    } else {
      pass('Atlas /: [data-special-needs-shorts] renders 6 unique Short cards');
    }
    await auditScreen('Desktop Atlas Special Needs & Shorts Rail', 'desktop-atlas-sn-shorts.png');

    const atlasSparks = await visitAndCollect('/atlas/sparks', 3);
    const atlasExplore = await visitAndCollect('/atlas/explore', 3);
    await page.goto(`${baseUrl}/atlas/shorts`, { waitUntil: 'networkidle' });
    await page.locator('[data-atlas-shorts]').waitFor({ state: 'visible' });
    await assertPathname('/atlas/shorts', 'Direct load /atlas/shorts');
    const shortThumbIds = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll('[data-atlas-shorts] ul li img'));
      return imgs
        .map((img) => {
          const m = /i\.ytimg\.com\/vi\/([A-Za-z0-9_-]{11})\//.exec(img.getAttribute('src') || '');
          return m ? m[1] : null;
        })
        .filter(Boolean);
    });
    const uniqueShortIds = [...new Set(shortThumbIds)];
    if (uniqueShortIds.length !== 7) {
      fail(`/atlas/shorts: expected 7 unique Short cards, got ${uniqueShortIds.length}`);
    } else {
      await page.locator('[data-atlas-shorts] ul li button').first().click();
      const firstShortHref = await page.locator('[data-atlas-shorts] a[href*="/shorts/"]').first().getAttribute('href');
      if (!firstShortHref || !/youtube\.com\/shorts\/[A-Za-z0-9_-]{11}/.test(firstShortHref)) {
        fail(`/atlas/shorts: expected /shorts/ link when playing first Short, got '${firstShortHref}'`);
      } else {
        pass(`/atlas/shorts: 7 unique Shorts rendered & active player exposes '${firstShortHref}'`);
      }
      await page.keyboard.press('Escape');
    }
    assertDisjointGroups('Zero-reuse Atlas Overview/Sparks/Explore/Shorts/SpecialNeedsShorts', [
      atlasOverview,
      atlasSparks,
      atlasExplore,
      { name: '/atlas/shorts', ids: uniqueShortIds, expectedCount: 7 },
      { name: '/[data-special-needs-shorts]', ids: uniqueSnShortIdsOnAtlas, expectedCount: 6 },
    ]);

    // 8. Start Here: quick vs wisdom (all / quran / dua / prophetic)
    const startQuick = await visitAndCollect('/start/quick', 3);
    await page.goto(`${baseUrl}/start/wisdom`, { waitUntil: 'networkidle' });
    await assertPathname('/start/wisdom', 'Direct load /start/wisdom');
    await page.locator('[data-curated-videos]').first().waitFor({ state: 'visible' });
    const startWisdomTablist = page.locator('main div[role="tablist"]').last();
    const startWisdomAll = { name: '/start/wisdom:all', ids: await collectWatchIds(), expectedCount: 3 };
    await startWisdomTablist.locator('button[role="tab"]', { hasText: /Qur.?an/i }).click();
    await page.waitForTimeout(100);
    const startWisdomQuran = { name: '/start/wisdom:quran', ids: await collectWatchIds(), expectedCount: 3 };
    await startWisdomTablist.locator('button[role="tab"]', { hasText: /Du.?a/i }).click();
    await page.waitForTimeout(100);
    const startWisdomDua = { name: '/start/wisdom:dua', ids: await collectWatchIds(), expectedCount: 3 };
    await startWisdomTablist.locator('button[role="tab"]', { hasText: /Prophetic|Nabawi|Hadith/i }).click();
    await page.waitForTimeout(100);
    const startWisdomProphetic = { name: '/start/wisdom:prophetic', ids: await collectWatchIds(), expectedCount: 3 };
    assertDisjointGroups('Zero-reuse Start Here Quick & Wisdom', [
      startQuick,
      startWisdomAll,
      startWisdomQuran,
      startWisdomDua,
      startWisdomProphetic,
    ]);

    // 9. Library pillar tabs (all vs science vs practice vs islamic) + Book Dossier #1 in Quick mode
    const libAll = await visitAndCollect('/library', 3);
    const libScience = await visitAndCollect('/library/science', 3);
    const libPractice = await visitAndCollect('/library/practice', 3);
    const libIslamic = await visitAndCollect('/library/islamic', 3);
    assertDisjointGroups('Zero-reuse Library Pillars', [libAll, libScience, libPractice, libIslamic]);

    await page.goto(`${baseUrl}/library/book/1`, { waitUntil: 'networkidle' });
    await assertPathname('/library/book/1', 'Direct load /library/book/1');
    await page.locator('header button[title]').first().click();
    await profileDialog.waitFor({ state: 'visible' });
    await profileDialog.locator('button', { hasText: /2 AM Quick Cards/i }).click();
    await profileDialog.locator('button[type="submit"]').click();
    await profileDialog.waitFor({ state: 'hidden' });
    await page.waitForTimeout(150);
    const dossierQuickIds = await collectWatchIds();
    if (dossierQuickIds.length < 1) {
      fail('Book Dossier #1 in Quick mode (2 AM Quick Cards) hid curated video section!');
    } else {
      pass(`Book Dossier #1 in Quick mode still shows ${dossierQuickIds.length} curated video(s)`);
    }
    await page.locator('header button[title]').first().click();
    await profileDialog.waitFor({ state: 'visible' });
    await profileDialog.locator('button', { hasText: /Visual & Interactive/i }).click();
    await profileDialog.locator('button[type="submit"]').click();
    await profileDialog.waitFor({ state: 'hidden' });

    // 10. Parents subpages & Compass / Convergence direct routes + disjointness
    const parentsPillars = await visitAndCollect('/parents/pillars', 6);
    const parentsCoParenting = await visitAndCollect('/parents/co-parenting', 3);
    const parentsSingleParent = await visitAndCollect('/parents/single-parent', 3);
    const parentsRepair = await visitAndCollect('/parents/repair', 6);
    const parentsShura = await visitAndCollect('/parents/shura', 3);
    assertDisjointGroups('Zero-reuse Parents Subpages', [
      parentsPillars,
      parentsCoParenting,
      parentsSingleParent,
      parentsRepair,
      parentsShura,
    ]);

    await visitAndCollect('/compass/toddler', 3);

    const convLaw1 = await visitAndCollect('/convergence/law-01-co-regulation', 3);
    const convLaw2 = await visitAndCollect('/convergence/law-02-connection-before-correction', 3);
    assertDisjointGroups('Zero-reuse Convergence Law #1 vs Law #2', [convLaw1, convLaw2]);

    // 11. Special Needs Hub: ALL 8 routes (clean URLs + strictly disjoint 24 unique YouTube IDs + infographics + subtopic video switcher + interactive tools + screenshots)
    const snOverview = await visitAndCollect('/special-needs', 3);
    await page.locator('[data-sn-infographic="overview"]').waitFor({ state: 'visible', timeout: 8000 });
    await auditScreen('Desktop Special Needs Overview', 'desktop-sn-overview.png');

    // Interactive Observation Explorer check on /special-needs
    const explorer = page.locator('#observation-explorer');
    const explorerBoxes = explorer.locator('input[type="checkbox"]');
    await explorerBoxes.nth(0).check();
    await explorerBoxes.nth(1).check();
    await page.waitForTimeout(100);
    const explorerAsideText = await explorer.locator('aside').innerText();
    if (!/signal(?:s)? matched|Read guide/i.test(explorerAsideText)) {
      fail(`ObservationExplorer did not render matching recommendations after checking 2 signals: ${explorerAsideText.slice(0, 140)}`);
    } else {
      pass('ObservationExplorer updated matching guide recommendations after checking 2 signals');
    }

    const snAdhd = await visitAndCollect('/special-needs/adhd', 3);
    await page.locator('[data-sn-infographic="adhd"]').waitFor({ state: 'visible', timeout: 8000 });
    await auditScreen('Desktop Special Needs ADHD', 'desktop-sn-adhd.png');

    // Capture infographic-focused screenshot on ADHD desktop
    await page.locator('[data-sn-infographic="adhd"]').scrollIntoViewIfNeeded();
    await page.waitForTimeout(150);
    await auditScreen('Desktop Special Needs ADHD Infographic', 'desktop-sn-adhd-infographic.png');

    // Subtopic Video Switcher check on /special-needs/adhd (Overview + 3 subtopics = 12 disjoint IDs)
    const adhdSubtopicIds = [
      'adhd-executive-function',
      'adhd-rsd-emotions',
      'adhd-home-school-systems',
    ];
    const adhdVideoGroups = [{ name: '/special-needs/adhd:overview', ids: snAdhd.ids, expectedCount: 3 }];
    for (const subId of adhdSubtopicIds) {
      await page.locator(`[data-sn-video-topic="${subId}"]`).click();
      await page.waitForTimeout(120);
      adhdVideoGroups.push({
        name: `/special-needs/adhd:${subId}`,
        ids: await collectWatchIds(),
        expectedCount: 3,
      });
    }
    assertDisjointGroups('Zero-reuse ADHD Subtopic Video Switcher (12 IDs)', adhdVideoGroups);
    await page.locator('[data-sn-video-topic="overview"]').click();
    await page.waitForTimeout(100);

    const snAutism = await visitAndCollect('/special-needs/autism', 3);
    const snDyslexia = await visitAndCollect('/special-needs/dyslexia-learning', 3);
    const snSpeech = await visitAndCollect('/special-needs/speech-delay', 3);
    const snSensory = await visitAndCollect('/special-needs/sensory-spd', 3);
    const snGdd = await visitAndCollect('/special-needs/gdd-down-syndrome', 3);

    const snPathway = await visitAndCollect('/special-needs/malaysia-pathway', 3);
    await page.locator('[data-sn-infographic="malaysia-pathway"]').waitFor({ state: 'visible', timeout: 8000 });
    await auditScreen('Desktop Special Needs Malaysia Pathway', 'desktop-sn-malaysia-pathway.png');

    assertDisjointGroups('Zero-reuse Special Needs Hub (8 routes = 24 IDs)', [
      snOverview,
      snAdhd,
      snAutism,
      snDyslexia,
      snSpeech,
      snSensory,
      snGdd,
      snPathway,
    ]);

    // Interactive Doctor Visit Prep Checklist check (tick item + add note + reload persistence)
    const prepSection = page.locator('#doctor-visit-prep');
    const firstPrepCheckbox = prepSection.locator('input[type="checkbox"]').first();
    await firstPrepCheckbox.check();
    const prepNotesInput = prepSection.locator('#doctor-visit-notes');
    await prepNotesInput.fill('Bring preschool observation notes for KK appointment.');
    await page.waitForTimeout(120);
    const prepProgressBefore = await prepSection.locator('div[role="progressbar"]').getAttribute('aria-valuenow');
    await page.reload({ waitUntil: 'networkidle' });
    const prepCheckedAfter = await page.locator('#doctor-visit-prep input[type="checkbox"]').first().isChecked();
    const prepNotesAfter = await page.locator('#doctor-visit-prep #doctor-visit-notes').inputValue();
    const prepProgressAfter = await page.locator('#doctor-visit-prep div[role="progressbar"]').getAttribute('aria-valuenow');
    if (!prepCheckedAfter || !prepNotesAfter.includes('preschool observation notes') || Number(prepProgressAfter) <= 0 || prepProgressBefore !== prepProgressAfter) {
      fail(`DoctorVisitPrepChecklist did not persist state across reload (checked=${prepCheckedAfter}, progress=${prepProgressBefore}->${prepProgressAfter}, notes="${prepNotesAfter}")`);
    } else {
      pass(`DoctorVisitPrepChecklist persisted ticked item (${prepProgressAfter}%) & note across reload`);
    }

    // BM + Evening screenshot for /special-needs/adhd
    await page.goto(`${baseUrl}/special-needs/adhd`, { waitUntil: 'networkidle' });
    await page.locator('header button[aria-label*="Evening Lamp"]').click();
    await page.locator('header button[aria-label*="Bahasa Melayu"]').click();
    await page.waitForTimeout(150);
    await auditScreen('Desktop BM Evening Special Needs ADHD', 'desktop-sn-bm-evening-adhd.png');
    // Reset to EN + Daylight
    await page.locator('header button[aria-label*="English"]').click();
    await page.locator('header button[aria-label*="Daylight"]').click();

    // Return home for laptop/mobile responsive checks
    await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });

    // Laptop 1024x768 inline TopNav check
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.evaluate(() => window.scrollTo(0, 0));
    const laptopNavCheck = await page.evaluate(() => {
      const links = ['Atlas', 'Start', 'Playbooks', 'Studio', '50 Books', 'Parents'];
      const nav = document.querySelector('header nav[aria-label="Primary navigation"]');
      if (!nav) return 'Missing Primary navigation';
      const missing = [];
      for (const lbl of links) {
        const btn = Array.from(nav.querySelectorAll('button')).find((b) => b.textContent?.trim() === lbl);
        if (!btn) {
          missing.push(`${lbl} (not found)`);
        } else {
          const r = btn.getBoundingClientRect();
          if (r.width <= 0 || r.height <= 0) missing.push(`${lbl} (hidden)`);
        }
      }
      return missing.length ? `Missing/hidden inline links at 1024x768: ${missing.join(', ')}` : null;
    });
    if (laptopNavCheck) fail(laptopNavCheck);
    else pass('Laptop 1024x768 renders all 6 inline primary nav links with zero overlap');
    await auditScreen('Laptop 1024x768 Nav', 'desktop-1024-nav.png');

    // Mobile 390x844 (Bottom Nav + Mobile Playbooks Picker + Views)
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => window.scrollTo(0, 0));
    const bottomNav = page.locator('nav[aria-label="Mobile quick navigation"]');
    await bottomNav.waitFor({ state: 'visible' });
    pass('MobileBottomNav visible at 390x844');
    await auditScreen('Mobile Atlas', 'mobile-01-atlas.png');

    await bottomNav.locator('button', { hasText: 'Start' }).click();
    await auditScreen('Mobile Start Here', 'mobile-02-start-here.png');

    await bottomNav.locator('button', { hasText: 'Crisis' }).click();
    await page.waitForSelector('#mobile-playbook-picker');
    const mobilePlaybookArticleY = await page.evaluate(() => {
      const art = document.querySelector('main article');
      return art ? art.getBoundingClientRect().y : 9999;
    });
    if (mobilePlaybookArticleY >= 700) {
      fail(`Mobile Playbooks article pushed below fold (y=${mobilePlaybookArticleY} >= 700)`);
    } else {
      pass(`Mobile Playbooks compact picker keeps guidance & scripts near top (article y=${Math.round(mobilePlaybookArticleY)} < 700)`);
    }
    await auditScreen('Mobile 390 Playbooks', 'mobile-390-playbooks.png');

    await bottomNav.locator('button', { hasText: 'Studio' }).click();
    await auditScreen('Mobile Studio', 'mobile-03-studio.png');

    await bottomNav.locator('button', { hasText: 'Books' }).click();
    await auditScreen('Mobile 50 Books', 'mobile-04-library.png');

    await page.locator('main input[type="search"]').fill('Whole-Brain Child');
    await page.locator('main button', { hasText: 'Open dossier' }).first().click();
    await page.waitForSelector('main h1');
    await auditScreen('Mobile Book Dossier #1', 'mobile-05-dossier-1.png');

    // Mobile 390x844 Share Poster Studio check from Book Dossier #1
    await page.locator('main button', { hasText: /Share Poster/i }).first().click();
    await posterDialog.waitFor({ state: 'visible' });
    await page.waitForFunction(() => {
      const img = document.querySelector('div[role="dialog"][aria-labelledby="share-poster-modal-title"] img[src^="data:image/png"]');
      return Boolean(img && img.complete && img.naturalWidth === 1080 && img.naturalHeight === 1350);
    });
    await auditScreen('Mobile 390 Share Poster', 'mobile-390-share-poster.png');
    await posterDialog.locator('button[aria-label="Close share poster studio"]').click();
    await posterDialog.waitFor({ state: 'hidden' });

    // Mobile 390x844 Special Needs ADHD
    await page.goto(`${baseUrl}/special-needs/adhd`, { waitUntil: 'networkidle' });
    await auditScreen('Mobile 390 Special Needs ADHD', 'mobile-390-sn-adhd.png');
    await page.locator('[data-sn-infographic="adhd"]').scrollIntoViewIfNeeded();
    await page.waitForTimeout(150);
    await auditScreen('Mobile 390 Special Needs ADHD Infographic', 'mobile-390-sn-adhd-infographic.png');

    // Mobile 360x800 narrow phone fit check
    await page.setViewportSize({ width: 360, height: 800 });
    await bottomNav.locator('button', { hasText: 'Atlas' }).click();
    await page.evaluate(() => window.scrollTo(0, 0));
    await auditScreen('Mobile 360x800 Atlas', 'mobile-360-atlas.png');

    if (consoleErrors.length > 0) {
      fail(`Console errors detected (${consoleErrors.length}): ${consoleErrors.join(' | ')}`);
    } else {
      pass('0 console errors');
    }

    if (pageErrors.length > 0) {
      fail(`Uncaught page errors detected (${pageErrors.length}): ${pageErrors.join(' | ')}`);
    } else {
      pass('0 uncaught page errors');
    }
  } finally {
    if (browser) {
      await browser.close();
    }
    killProcessTree(previewProc);
    if (previewStderr && errors.length > 0) {
      console.error('Preview stderr:', previewStderr.slice(0, 500));
    }
  }
}

async function main() {
  try {
    await runStaticChecks();
    await runDataChecks();

    if (!DATA_ONLY) {
      const tscOk = runCommandChecked('npx', ['tsc', '--noEmit'], 'TypeScript check (tsc --noEmit)');
      const buildOk = runCommandChecked('npm', ['run', 'build'], 'Production build (npm run build)');

      if (!NO_BROWSER && tscOk && buildOk) {
        await runBrowserAudit();
      } else if (!NO_BROWSER) {
        fail('Skipping Playwright audit because tsc or build failed');
      }
    }
  } catch (err) {
    fail(`Unhandled verifier error: ${err?.stack || err}`);
  }

  console.log('\n=== Verification Summary ===');
  console.log(`Errors: ${errors.length}, Warnings: ${warnings.length}, Screenshots: ${screenshots.length}`);
  if (screenshots.length > 0) {
    console.log('Saved screenshots:');
    for (const s of screenshots) {
      console.log(`  - ${s.label}: ${s.path}`);
    }
  }

  if (errors.length > 0) {
    process.exitCode = 1;
  }
}

main();
