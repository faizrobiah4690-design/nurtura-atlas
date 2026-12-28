import { setDefaultResultOrder } from 'node:dns';
import { setDefaultAutoSelectFamily } from 'node:net';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

setDefaultResultOrder('ipv4first');
setDefaultAutoSelectFamily(false);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const STRUCTURE_ONLY = process.argv.includes('--structure-only');
const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const REQUIRED_STAGES = ['newborn', 'toddler', 'early', 'middle', 'teen', 'adult'];
const EXPECTED_ART = [
  'kitchen-hero.jpg',
  'stage-baby.jpg',
  'stage-toddler.jpg',
  'stage-early.jpg',
  'stage-middle.jpg',
  'stage-teen.jpg',
  'stage-adult.jpg',
  'guide-flavor.jpg',
  'guide-speed-gear.jpg',
  'guide-pantry-prep.jpg',
  'guide-safety-cuts.jpg',
];

const YT_ID_REGEX = /^[A-Za-z0-9_-]{11}$/;
const INDONESIAN_REGEX =
  /\b(kelekatan|perilaku|memicu|mengelola|kesadaran|berbeda|karena|orang tua|siklus|pemicu|memvalidasi)\b/gi;
const ABI_UMMI_REGEX = /\b(Abi|Ummi)\b/g;
const HARAM_VIDEO_REGEX =
  /\b(ham|pork|bacon|lard|prosciutto|pancetta|pepperoni|salami|chorizo|spam|babi|khinzir|wine|shaoxing|shao\s*xing|mirin|sake|beer|rum|vodka|whiskey|whisky|brandy|bourbon|alcohol|gelatin|gelatine)\b/gi;
const HARAM_RECIPE_REGEX =
  /\b(ham|pork|bacon|lard|prosciutto|pancetta|pepperoni|salami|chorizo|spam|babi|khinzir|shaoxing|sake|beer|rum|vodka|whiskey|whisky|brandy|bourbon|gelatin|gelatine)\b/gi;

function normalizeMeta(str) {
  if (typeof str !== 'string') return '';
  return str.normalize('NFC').replace(/\u2014/g, '-').trim();
}

function checkText(val, ctx, errors) {
  if (typeof val !== 'string' || !val.trim()) {
    errors.push(`${ctx}: empty or non-string`);
    return;
  }
  if (val.includes('\u2014')) errors.push(`${ctx}: contains em-dash`);
  const indo = val.match(INDONESIAN_REGEX);
  if (indo) errors.push(`${ctx}: contains Indonesianism (${[...new Set(indo)].join(', ')})`);
  const abi = val.match(ABI_UMMI_REGEX);
  if (abi) errors.push(`${ctx}: contains Abi/Ummi (${[...new Set(abi)].join(', ')})`);
  const haram = val.match(HARAM_RECIPE_REGEX);
  if (haram) errors.push(`${ctx}: contains non-halal term (${[...new Set(haram)].join(', ')})`);
}

function checkVideoPair(videos, ctx, videoEntries, errors) {
  if (!Array.isArray(videos) || videos.length < 2) {
    errors.push(`${ctx}: expected >=2 paired videos (Malaysia + International), got ${videos?.length ?? 0}`);
    return;
  }
  const hasMalaysia = videos.some((v) => v.origin === 'malaysia');
  const hasIntl = videos.some((v) => v.origin === 'international');
  if (!hasMalaysia || !hasIntl) {
    errors.push(`${ctx}: must pair both 'malaysia' and 'international' videos side-by-side`);
  }
  for (const v of videos) {
    if (!v || !YT_ID_REGEX.test(v.youtubeId)) {
      errors.push(`${ctx}: invalid youtubeId '${v?.youtubeId}'`);
      continue;
    }
    if (v.origin !== 'malaysia' && v.origin !== 'international') {
      errors.push(`${ctx}:${v.id}: invalid origin '${v.origin}'`);
    }
    checkText(v.title, `${ctx}:${v.id}.title`, errors);
    checkText(v.channel, `${ctx}:${v.id}.channel`, errors);
    checkText(v.tiktokSearchQuery, `${ctx}:${v.id}.tiktokSearchQuery`, errors);
    checkBilingual(v.whyItHelps, `${ctx}:${v.id}.whyItHelps`, errors);
    const haramMeta = `${v.title} ${v.channel}`.match(HARAM_VIDEO_REGEX);
    if (haramMeta) {
      errors.push(`${ctx}:${v.id}: video metadata contains non-halal term (${[...new Set(haramMeta)].join(', ')})`);
    }
    videoEntries.push({ ctx: `${ctx}:${v.id}`, video: v });
  }
}

function checkBilingual(obj, ctx, errors) {
  if (!obj || typeof obj !== 'object') {
    errors.push(`${ctx}: missing bilingual object`);
    return;
  }
  checkText(obj.en, `${ctx}.en`, errors);
  checkText(obj.bm, `${ctx}.bm`, errors);
}

function collectExistingYoutubeIds() {
  const ids = new Set();
  const scanFiles = [
    path.join(ROOT, 'src', 'data', 'videoCatalog.ts'),
    ...fs
      .readdirSync(path.join(ROOT, 'src', 'data', 'videos'))
      .filter((f) => f.endsWith('.ts'))
      .map((f) => path.join(ROOT, 'src', 'data', 'videos', f)),
  ];
  for (const file of scanFiles) {
    const text = fs.readFileSync(file, 'utf8');
    for (const m of text.matchAll(/youtubeId:\s*['"]([A-Za-z0-9_-]{11})['"]/g)) {
      ids.add(m[1]);
    }
  }
  return ids;
}

async function fetchWithTimeout(url) {
  let lastErr;
  for (let i = 0; i < 3; i++) {
    try {
      return await fetch(url, {
        headers: {
          'User-Agent': USER_AGENT,
          'Accept-Language': 'en-US,en;q=0.9,ms;q=0.8',
        },
        signal: AbortSignal.timeout(20000),
      });
    } catch (err) {
      lastErr = err;
      await new Promise((r) => setTimeout(r, 600 * (i + 1)));
    }
  }
  throw lastErr;
}

async function verifyVideoLive(entry) {
  const v = entry.video;
  const failures = [];
  const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${v.youtubeId}`)}&format=json`;
  const [oResp, tResp, eResp, wResp] = await Promise.all([
    fetchWithTimeout(oembedUrl),
    fetchWithTimeout(`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`),
    fetchWithTimeout(`https://www.youtube.com/embed/${v.youtubeId}`),
    fetch(`https://www.youtube.com/watch?v=${v.youtubeId}`, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)', 'Accept-Language': 'en-US,en;q=0.9' },
      signal: AbortSignal.timeout(15000),
    }).catch(() => null),
  ]);

  if (oResp.status !== 200) {
    failures.push(`oEmbed HTTP ${oResp.status}`);
  } else {
    const oData = await oResp.json();
    const oTitle = normalizeMeta(oData?.title || '');
    const oChan = normalizeMeta(oData?.author_name || '');
    if (normalizeMeta(v.title) !== oTitle) {
      failures.push(`title drift: "${v.title}" vs "${oTitle}"`);
    }
    if (normalizeMeta(v.channel) !== oChan) {
      failures.push(`channel drift: "${v.channel}" vs "${oChan}"`);
    }
  }

  if (tResp.status !== 200) {
    failures.push(`thumbnail HTTP ${tResp.status}`);
  }

  if (eResp.status !== 200) {
    failures.push(`embed HTTP ${eResp.status}`);
  } else {
    const html = await eResp.text();
    if (/"status":"UNPLAYABLE"|"status":"ERROR"|"status":"LOGIN_REQUIRED"/i.test(html)) {
      failures.push('embed reports UNPLAYABLE/ERROR/LOGIN_REQUIRED');
    }
  }

  if (wResp && wResp.status === 200) {
    const wHtml = await wResp.text();
    const mDesc = wHtml.match(/"shortDescription":"((?:\\.|[^"\\])*)"/);
    let desc = '';
    try {
      desc = mDesc ? JSON.parse(`"${mDesc[1]}"`) : '';
    } catch {}
    const mKeys = wHtml.match(/"keywords":\[([^\]]*)\]/);
    const keys = mKeys ? mKeys[1] : '';
    const hits = `${desc}\n${keys}`.match(HARAM_VIDEO_REGEX);
    if (hits) {
      failures.push(`halal gate flagged live YouTube metadata: ${[...new Set(hits.map((x) => x.toLowerCase()))].join(', ')}`);
    }
  }

  return { ctx: entry.ctx, youtubeId: v.youtubeId, ok: failures.length === 0, failures };
}

async function main() {
  const errors = [];

  // 1. Verify all 11 art files exist and are >= 20 KB
  for (const name of EXPECTED_ART) {
    const full = path.join(ROOT, 'public', 'media', 'kitchen', name);
    if (!fs.existsSync(full)) {
      errors.push(`Missing artwork: public/media/kitchen/${name}`);
      continue;
    }
    const kb = fs.statSync(full).size / 1024;
    if (kb < 20) errors.push(`Artwork too small (${kb.toFixed(1)} KB): ${name}`);
  }

  // 2. Load modules via Vite SSR
  const vite = await createServer({
    root: ROOT,
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'silent',
  });

  const videoEntries = [];
  try {
    const kitchen = await vite.ssrLoadModule('/src/data/kitchen/index.ts');
    const { CRISIS_PLAYBOOKS } = await vite.ssrLoadModule('/src/data/playbooks.ts');
    const validPlaybookIds = new Set(CRISIS_PLAYBOOKS.map((p) => p.id));

    const {
      ALL_KITCHEN_RECIPES,
      KITCHEN_STAGE_META,
      COOKING_GUIDE_PILLARS,
      PANTRY_CATEGORIES,
      WEEKEND_PREP_STEPS,
      STORAGE_FRESHNESS_GUIDES,
      WEEKLY_MEAL_PLAN_TEMPLATE,
      INGREDIENT_SWAPS,
      PANTRY_CHECKLIST_VIDEOS,
      WEEKEND_PREP_VIDEOS,
      STORAGE_FRESHNESS_VIDEOS,
      MEAL_PLAN_VIDEOS,
      INGREDIENT_SWAPS_VIDEOS,
      SAFETY_RULES,
      CHOKING_CUT_GUIDE,
      PLATE_PROPORTIONS,
      PICKY_EATER_STRATEGIES,
      MEALTIME_DUAS,
      SAFETY_RULES_VIDEOS,
      CHOKING_CUT_VIDEOS,
      PLATE_PROPORTION_VIDEOS,
      PICKY_EATER_VIDEOS,
      MEALTIME_ADAB_VIDEOS,
    } = kitchen;

    if (ALL_KITCHEN_RECIPES.length !== 36) {
      errors.push(`Expected 36 recipes, got ${ALL_KITCHEN_RECIPES.length}`);
    }
    const stageCounts = {};
    const recipeIds = new Set();
    for (const r of ALL_KITCHEN_RECIPES) {
      stageCounts[r.stage] = (stageCounts[r.stage] ?? 0) + 1;
      if (recipeIds.has(r.id)) errors.push(`Duplicate recipe id: ${r.id}`);
      recipeIds.add(r.id);
      checkBilingual(r.title, `recipe:${r.id}.title`, errors);
      checkBilingual(r.subtitle, `recipe:${r.id}.subtitle`, errors);
      checkBilingual(r.makeItTastier, `recipe:${r.id}.makeItTastier`, errors);
      checkBilingual(r.quickShortcut, `recipe:${r.id}.quickShortcut`, errors);
      checkBilingual(r.easySwap, `recipe:${r.id}.easySwap`, errors);
      checkBilingual(r.familyAdaptation, `recipe:${r.id}.familyAdaptation`, errors);
      checkBilingual(r.nutritionHighlight, `recipe:${r.id}.nutritionHighlight`, errors);
      if (r.halalSunnahNote) checkBilingual(r.halalSunnahNote, `recipe:${r.id}.halalSunnahNote`, errors);
      if ((r.stage === 'newborn' || r.stage === 'toddler') && !r.safetyNote) {
        errors.push(`recipe:${r.id}: missing safetyNote required for ${r.stage}`);
      }
      if (r.safetyNote) checkBilingual(r.safetyNote, `recipe:${r.id}.safetyNote`, errors);
      if (!r.ingredients || r.ingredients.length < 3) errors.push(`recipe:${r.id}: too few ingredients`);
      if (!r.steps || r.steps.length < 2) errors.push(`recipe:${r.id}: too few steps`);
      for (const ing of r.ingredients) {
        checkBilingual(ing.item, `recipe:${r.id}.ing`, errors);
      }
      for (const step of r.steps) {
        checkBilingual(step, `recipe:${r.id}.step`, errors);
      }
      checkVideoPair(r.videos, `recipe:${r.id}`, videoEntries, errors);
    }
    for (const s of REQUIRED_STAGES) {
      if (stageCounts[s] !== 6) errors.push(`Stage '${s}' expected 6 recipes, got ${stageCounts[s] ?? 0}`);
    }

    if (KITCHEN_STAGE_META.length !== 6) errors.push(`Expected 6 KITCHEN_STAGE_META, got ${KITCHEN_STAGE_META.length}`);
    for (const s of KITCHEN_STAGE_META) {
      checkBilingual(s.headline, `stage:${s.stage}.headline`, errors);
      checkBilingual(s.summary, `stage:${s.stage}.summary`, errors);
      checkVideoPair(s.stageVideos, `stage:${s.stage}`, videoEntries, errors);
    }

    if (COOKING_GUIDE_PILLARS.length !== 8) errors.push(`Expected 8 COOKING_GUIDE_PILLARS, got ${COOKING_GUIDE_PILLARS.length}`);
    for (const p of COOKING_GUIDE_PILLARS) {
      checkBilingual(p.title, `guide:${p.id}.title`, errors);
      checkBilingual(p.subtitle, `guide:${p.id}.subtitle`, errors);
      checkBilingual(p.summary, `guide:${p.id}.summary`, errors);
      if (!p.tips || p.tips.length < 3) errors.push(`guide:${p.id}: expected >=3 tips, got ${p.tips?.length ?? 0}`);
      for (const tip of p.tips) {
        checkBilingual(tip.title, `guide:${p.id}.tip:${tip.id}.title`, errors);
        checkBilingual(tip.whyItWorks, `guide:${p.id}.tip:${tip.id}.why`, errors);
        checkBilingual(tip.howToDoIt, `guide:${p.id}.tip:${tip.id}.how`, errors);
      }
      checkVideoPair(p.videos, `guide:${p.id}`, videoEntries, errors);
    }

    if (PANTRY_CATEGORIES.length !== 4) errors.push(`Expected 4 PANTRY_CATEGORIES`);
    if (WEEKEND_PREP_STEPS.length !== 4) errors.push(`Expected 4 WEEKEND_PREP_STEPS`);
    if (!STORAGE_FRESHNESS_GUIDES || STORAGE_FRESHNESS_GUIDES.length < 6) errors.push(`Expected >=6 STORAGE_FRESHNESS_GUIDES`);
    for (const sf of STORAGE_FRESHNESS_GUIDES) {
      checkBilingual(sf.category, `storage:${sf.id}.category`, errors);
      checkBilingual(sf.method, `storage:${sf.id}.method`, errors);
      checkBilingual(sf.safetyTip, `storage:${sf.id}.safetyTip`, errors);
    }
    if (!WEEKLY_MEAL_PLAN_TEMPLATE || WEEKLY_MEAL_PLAN_TEMPLATE.length !== 5) errors.push(`Expected 5 WEEKLY_MEAL_PLAN_TEMPLATE days`);
    for (const mp of WEEKLY_MEAL_PLAN_TEMPLATE) {
      checkBilingual(mp.theme, `mealplan:${mp.id}.theme`, errors);
      checkBilingual(mp.dinner, `mealplan:${mp.id}.dinner`, errors);
      if (!recipeIds.has(mp.linkedRecipeId)) {
        errors.push(`mealplan:${mp.id}: unknown linkedRecipeId '${mp.linkedRecipeId}'`);
      }
    }
    if (INGREDIENT_SWAPS.length < 8) errors.push(`Expected >=8 INGREDIENT_SWAPS`);

    const sectionVideoBuckets = [
      ['pantry-checklist', PANTRY_CHECKLIST_VIDEOS],
      ['weekend-prep', WEEKEND_PREP_VIDEOS],
      ['storage-freshness', STORAGE_FRESHNESS_VIDEOS],
      ['meal-plan', MEAL_PLAN_VIDEOS],
      ['ingredient-swaps', INGREDIENT_SWAPS_VIDEOS],
      ['safety-rules', SAFETY_RULES_VIDEOS],
      ['choking-cut', CHOKING_CUT_VIDEOS],
      ['plate-proportion', PLATE_PROPORTION_VIDEOS],
      ['picky-eater', PICKY_EATER_VIDEOS],
      ['mealtime-adab', MEALTIME_ADAB_VIDEOS],
    ];
    for (const [label, list] of sectionVideoBuckets) {
      checkVideoPair(list, `section:${label}`, videoEntries, errors);
    }

    if (SAFETY_RULES.length < 4) errors.push(`Expected >=4 SAFETY_RULES`);
    if (CHOKING_CUT_GUIDE.length < 5) errors.push(`Expected >=5 CHOKING_CUT_GUIDE`);
    if (PLATE_PROPORTIONS.length !== 3) errors.push(`Expected 3 PLATE_PROPORTIONS`);
    if (MEALTIME_DUAS.length < 2) errors.push(`Expected >=2 MEALTIME_DUAS`);
    for (const st of PICKY_EATER_STRATEGIES) {
      if (!validPlaybookIds.has(st.relatedPlaybookId)) {
        errors.push(`picky:${st.id}: unknown relatedPlaybookId '${st.relatedPlaybookId}'`);
      }
    }
  } finally {
    await vite.close();
  }

  // 3. Uniqueness check against existing 405 IDs + internal kitchen duplicates
  const existingIds = collectExistingYoutubeIds();
  const seenKitchen = new Map();
  for (const e of videoEntries) {
    const id = e.video.youtubeId;
    if (existingIds.has(id)) {
      errors.push(`${e.ctx}: youtubeId '${id}' collides with existing 405 atlas videos`);
    }
    if (seenKitchen.has(id)) {
      errors.push(`${e.ctx}: duplicate kitchen youtubeId '${id}' (already in ${seenKitchen.get(id)})`);
    }
    seenKitchen.set(id, e.ctx);
  }

  if (errors.length > 0) {
    for (const err of errors) console.error(`[FAIL] ${err}`);
    process.exit(1);
  }

  console.log(`[PASS] Structural & copy check: 36 recipes, 6 stage guides, 8 cooking/kitchen pillars, 5 pantry/prep/storage/plan/swap sections, 5 safety/nutrition/adab sections, 11 art plates, ${videoEntries.length} globally unique YouTube videos & Shorts (0 collisions vs ${existingIds.size} atlas IDs).`);

  if (STRUCTURE_ONLY) return;

  console.log(`Running live YouTube verification on ${videoEntries.length} kitchen videos...`);
  let liveFailures = 0;
  for (let i = 0; i < videoEntries.length; i += 4) {
    const batch = videoEntries.slice(i, i + 4);
    const results = await Promise.all(batch.map(verifyVideoLive));
    for (const r of results) {
      if (!r.ok) {
        liveFailures++;
        console.error(`[FAIL] LIVE ${r.ctx} (${r.youtubeId}): ${r.failures.join('; ')}`);
      }
    }
  }

  if (liveFailures > 0) {
    console.error(`[FAIL] ${liveFailures}/${videoEntries.length} kitchen videos failed live verification.`);
    process.exit(1);
  }
  console.log(`[PASS] Live YouTube verification: ${videoEntries.length}/${videoEntries.length} passed.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
