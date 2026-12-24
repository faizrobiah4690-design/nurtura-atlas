import { setDefaultResultOrder } from 'node:dns';
import { setDefaultAutoSelectFamily } from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

setDefaultResultOrder('ipv4first');
setDefaultAutoSelectFamily(false);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const args = new Set(process.argv.slice(2));
const STRUCTURE_ONLY = args.has('--structure-only');

const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const REQUIRED_PILLARS = ['science', 'practice', 'islamic'];
const STUDIO_TABS = ['brain', 'scenario', 'tarbiyah', 'translator', 'neurobiology', 'reset'];
const PARENT_CONTEXTS = [
  'fatherhood',
  'motherhood',
  'co-parenting',
  'single-mother-son',
  'single-father-daughter',
  'solo-village',
  'rupture-repair',
  'inner-child',
  'family-shura',
];
const STUDIO_SCENARIO_IDS = [
  'toddler-dinner-throw',
  'sibling-hitting',
  'bedtime-stall',
  'age8-lying',
  'salah-refusal',
  'teen-slammed-door',
];
const STUDIO_TARBIYAH_IDS = [
  'iman',
  'akhlaq',
  'jasmani',
  'aqli',
  'nafsiyyah',
  'ijtimai',
  'haya',
];
const STUDIO_NEURO_KEYS = ['conflict', 'love', 'pioneers'];
const STUDIO_BRAIN_ZONE_KEYS = ['calm', 'spark', 'storm'];
const STUDIO_TRANSLATOR_KEYS = ['calm', 'emotions', 'siblings', 'faith', 'screens', 'teens'];
const ATLAS_SUBPAGE_KEYS = ['overview', 'sparks', 'explore'];
const START_SUBPAGE_KEYS = ['quick', 'wisdom-all', 'wisdom-quran', 'wisdom-dua', 'wisdom-prophetic'];
const LIBRARY_PILLAR_KEYS = ['all', 'science', 'practice', 'islamic'];
const SPECIAL_NEEDS_SUBPAGE_KEYS = [
  'overview',
  'adhd',
  'autism',
  'dyslexia-learning',
  'speech-delay',
  'sensory-spd',
  'gdd-down-syndrome',
  'malaysia-pathway',
];
const SPECIAL_NEEDS_SUBTOPIC_KEYS = [
  'adhd-executive-function',
  'adhd-rsd-emotions',
  'adhd-home-school-systems',
  'autism-meltdown-vs-tantrum',
  'autism-communication-aac',
  'dyslexia-multisensory-reading',
  'dyslexia-dyscalculia-dysgraphia',
  'speech-hanen-home-play',
  'sensory-diet-8-senses',
  'gdd-early-intervention-daily',
  'malaysia-kad-oku-school',
  'malaysia-parent-burnout-stigma',
];
const YT_ID_REGEX = /^[A-Za-z0-9_-]{11}$/;
const INDONESIAN_REGEX =
  /\b(kelekatan|perilaku|memicu|mengelola|kesadaran|berbeda|karena|orang tua|siklus|pemicu|memvalidasi)\b/gi;
const ABI_UMMI_REGEX = /\b(Abi|Ummi)\b/g;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function normalizeMeta(str) {
  if (typeof str !== 'string') return '';
  return str.normalize('NFC').replace(/\u2014/g, '-').trim();
}

function checkCleanText(text, ctx, errors) {
  if (typeof text !== 'string' || !text.trim()) {
    errors.push(`${ctx}: empty or non-string`);
    return;
  }
  if (text.includes('\u2014')) {
    errors.push(`${ctx}: contains em-dash (\u2014)`);
  }
  const indoMatches = text.match(INDONESIAN_REGEX);
  if (indoMatches) {
    errors.push(`${ctx}: contains Indonesianism (${[...new Set(indoMatches)].join(', ')})`);
  }
  const abiMatches = text.match(ABI_UMMI_REGEX);
  if (abiMatches) {
    errors.push(`${ctx}: contains Abi/Ummi (${[...new Set(abiMatches)].join(', ')})`);
  }
}

function checkBilingual(obj, ctx, errors) {
  if (!obj || typeof obj !== 'object') {
    errors.push(`${ctx}: missing bilingual object`);
    return;
  }
  checkCleanText(obj.en, `${ctx}.en`, errors);
  checkCleanText(obj.bm, `${ctx}.bm`, errors);
}

async function fetchWithTimeout(url, options = {}) {
  const maxAttempts = 3;
  let lastErr;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      return await fetch(url, {
        ...options,
        headers: {
          'User-Agent': USER_AGENT,
          'Accept-Language': 'en-US,en;q=0.9',
          ...(options.headers || {}),
        },
        signal: AbortSignal.timeout(25000),
      });
    } catch (err) {
      lastErr = err;
      if (attempt < maxAttempts - 1) {
        await sleep(1000 * (attempt + 1));
      }
    }
  }
  throw lastErr;
}

async function checkOEmbed(youtubeId) {
  const target = `https://www.youtube.com/watch?v=${youtubeId}`;
  const url = `https://www.youtube.com/oembed?url=${encodeURIComponent(target)}&format=json`;
  let resp;
  try {
    resp = await fetchWithTimeout(url);
  } catch (err) {
    return { ok: false, reason: `oEmbed fetch failed (${err?.message || err})` };
  }
  if (resp.status !== 200) {
    return { ok: false, reason: `oEmbed HTTP ${resp.status}` };
  }
  try {
    const data = await resp.json();
    if (!data || typeof data.title !== 'string' || !data.title.trim()) {
      return { ok: false, reason: 'oEmbed JSON missing title' };
    }
    return {
      ok: true,
      title: normalizeMeta(data.title),
      channel: normalizeMeta(data.author_name || ''),
    };
  } catch (err) {
    return { ok: false, reason: `oEmbed invalid JSON (${err.message})` };
  }
}

async function checkEmbedFallback(youtubeId) {
  const embedUrl = `https://www.youtube.com/embed/${youtubeId}`;
  let resp;
  try {
    resp = await fetchWithTimeout(embedUrl);
  } catch (err) {
    return { ok: false, reason: `embed fallback fetch failed (${err?.message || err})` };
  }
  if (resp.status !== 200) {
    return { ok: false, reason: `embed fallback HTTP ${resp.status}` };
  }
  let html;
  try {
    html = await resp.text();
  } catch (err) {
    return { ok: false, reason: `embed fallback body read failed (${err?.message || err})` };
  }
  if (/"status":"UNPLAYABLE"|"status":"ERROR"|"status":"LOGIN_REQUIRED"/i.test(html)) {
    return { ok: false, reason: 'embed HTML reports UNPLAYABLE/ERROR/LOGIN_REQUIRED' };
  }
  const hasPlayableFlag = /"playableInEmbed"\s*:\s*true/.test(html);
  const hasPreviewOk = /"previewPlayabilityStatus"\s*:\s*\{\s*"status"\s*:\s*"OK"/.test(html);
  const hasPlayerConfig = /ytcfg\.set\(/.test(html) && /"VIDEO_ID"\s*:\s*"/.test(html);
  if (!hasPlayableFlag && !hasPreviewOk && !hasPlayerConfig) {
    return { ok: false, reason: 'embed HTML missing playability markers' };
  }
  return {
    ok: true,
    source: hasPlayableFlag || hasPreviewOk ? 'embed-json' : 'embed-config',
  };
}

async function checkWatchOrEmbed(youtubeId) {
  const watchUrl = `https://www.youtube.com/watch?v=${youtubeId}`;
  try {
    const resp = await fetchWithTimeout(watchUrl);
    if (resp.status === 200) {
      const html = await resp.text();
      const match = html.match(/ytInitialPlayerResponse\s*=\s*(\{.+?\})\s*;\s*(?:var|<\/script>)/s);
      if (match) {
        try {
          const parsed = JSON.parse(match[1]);
          const status = parsed?.playabilityStatus?.status;
          const playableInEmbed = parsed?.playabilityStatus?.playableInEmbed;
          if (status === 'OK' && playableInEmbed === true) {
            return { ok: true, source: 'watch-html' };
          }
          if (status === 'LOGIN_REQUIRED') {
            return checkEmbedFallback(youtubeId);
          }
          if (status && status !== 'OK') {
            return {
              ok: false,
              reason: `watch playabilityStatus.status=${status}, playableInEmbed=${playableInEmbed}`,
            };
          }
          if (playableInEmbed === false) {
            return { ok: false, reason: 'watch playableInEmbed=false' };
          }
        } catch {
          // Fall through to embed check if watch JSON parse fails
        }
      }
    }
  } catch {
    // Fall through to embed check on network hiccup
  }

  return checkEmbedFallback(youtubeId);
}

async function checkThumbnail(youtubeId) {
  const thumbUrl = `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
  let resp;
  try {
    resp = await fetchWithTimeout(thumbUrl);
  } catch (err) {
    return { ok: false, reason: `thumbnail fetch failed (${err?.message || err})` };
  }
  if (resp.status !== 200) {
    return { ok: false, reason: `thumbnail HTTP ${resp.status}` };
  }
  const ctype = (resp.headers.get('content-type') || '').toLowerCase();
  if (!ctype.startsWith('image/')) {
    return { ok: false, reason: `thumbnail unexpected content-type: ${ctype}` };
  }
  return { ok: true };
}

async function checkIsShort(youtubeId) {
  const shortsUrl = `https://www.youtube.com/shorts/${youtubeId}`;
  try {
    const resp = await fetchWithTimeout(shortsUrl, { redirect: 'manual' });
    if (resp.status === 200) {
      return { ok: true };
    }
    return { ok: false, reason: `/shorts/${youtubeId} returned HTTP ${resp.status} (expected 200)` };
  } catch (err) {
    return { ok: false, reason: `/shorts/${youtubeId} fetch failed (${err?.message || err})` };
  }
}

function validateCuratedVideo(video, slotLabel, errors) {
  checkCleanText(video?.title, `${slotLabel}.title`, errors);
  checkCleanText(video?.channel, `${slotLabel}.channel`, errors);
  if (typeof video?.durationLabel !== 'string' || !video.durationLabel.trim()) {
    errors.push(`${slotLabel}: missing durationLabel`);
  }
  if (video?.videoLang !== 'en' && video?.videoLang !== 'bm') {
    errors.push(`${slotLabel}: invalid videoLang '${video?.videoLang}'`);
  }
  checkBilingual(video?.whyItHelps, `${slotLabel}.whyItHelps`, errors);
  if (!YT_ID_REGEX.test(video?.youtubeId || '')) {
    errors.push(`${slotLabel}: invalid youtubeId '${video?.youtubeId}'`);
  }
}

function collectTripletList(list, slotLabel, errors, targetArr) {
  if (!Array.isArray(list) || list.length !== 3) {
    errors.push(`${slotLabel}: expected 3 videos, got ${list?.length}`);
    return;
  }
  const pillars = new Set();
  for (const v of list) {
    if (!REQUIRED_PILLARS.includes(v?.pillar)) {
      errors.push(`${slotLabel}: invalid pillar '${v?.pillar}'`);
    } else {
      pillars.add(v.pillar);
    }
    validateCuratedVideo(v, `${slotLabel}[${v?.pillar ?? '?'}]`, errors);
    targetArr.push({ slotLabel: `${slotLabel} [${v?.pillar ?? '?'}]`, video: v, isShort: false });
  }
  for (const p of REQUIRED_PILLARS) {
    if (!pillars.has(p)) {
      errors.push(`${slotLabel}: missing pillar '${p}'`);
    }
  }
}

function collectTripletMap(mapObj, keys, prefix, errors, targetArr) {
  for (const key of keys) {
    collectTripletList(mapObj?.[key], `${prefix}:${key}`, errors, targetArr);
  }
}

async function verifyUniqueIdGroup(group, checkShortFlag) {
  const { youtubeId, entries } = group;
  const tasks = [
    checkOEmbed(youtubeId),
    checkWatchOrEmbed(youtubeId),
    checkThumbnail(youtubeId),
  ];
  if (checkShortFlag) {
    tasks.push(checkIsShort(youtubeId));
  }
  const [oembed, playability, thumb, shortCheck] = await Promise.all(tasks);

  const failures = [];
  if (!oembed.ok) failures.push(oembed.reason);
  if (!playability.ok) failures.push(playability.reason);
  if (!thumb.ok) failures.push(thumb.reason);
  if (checkShortFlag && shortCheck && !shortCheck.ok) failures.push(shortCheck.reason);

  if (oembed.ok) {
    for (const entry of entries) {
      const expectedTitle = normalizeMeta(entry.video?.title);
      const expectedChannel = normalizeMeta(entry.video?.channel);
      if (expectedTitle !== oembed.title) {
        failures.push(
          `${entry.slotLabel} title drift: data="${expectedTitle}" vs oEmbed="${oembed.title}"`
        );
      }
      if (expectedChannel !== oembed.channel) {
        failures.push(
          `${entry.slotLabel} channel drift: data="${expectedChannel}" vs oEmbed="${oembed.channel}"`
        );
      }
    }
  }

  return {
    youtubeId,
    slots: entries.map((e) => e.slotLabel),
    isShort: checkShortFlag,
    ok: failures.length === 0,
    source: playability.source || 'n/a',
    failures,
  };
}

async function main() {
  const vite = await createServer({
    root: ROOT,
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'silent',
  });

  const structuralErrors = [];
  const origEntries = [];
  const studioEntries = [];
  const convergenceEntries = [];
  const parentEntries = [];
  const bookEntries = [];
  const shortEntries = [];
  const studioScenarioEntries = [];
  const studioTarbiyahEntries = [];
  const studioNeuroEntries = [];
  const studioBrainZoneEntries = [];
  const studioTranslatorEntries = [];
  const studioResetSoundscapeEntries = [];
  const atlasSubpageEntries = [];
  const startSubpageEntries = [];
  const libraryPillarEntries = [];
  const specialNeedsEntries = [];
  const specialNeedsSubtopicEntries = [];
  const specialNeedsShortEntries = [];

  try {
    const { CURRICULUM_VIDEOS, STAGE_VIDEOS, PLAYBOOK_VIDEOS } = await vite.ssrLoadModule('/src/data/videoCatalog.ts');
    const { CURRICULUM_MODULES } = await vite.ssrLoadModule('/src/data/curriculum.ts');
    const { AGE_STAGES } = await vite.ssrLoadModule('/src/data/stages.ts');
    const { CRISIS_PLAYBOOKS } = await vite.ssrLoadModule('/src/data/playbooks.ts');
    const { CONVERGENCE_LAWS } = await vite.ssrLoadModule('/src/data/convergence.ts');
    const { ALL_BOOKS } = await vite.ssrLoadModule('/src/data/books/index.ts');

    const { STUDIO_VIDEOS } = await vite.ssrLoadModule('/src/data/videos/studioVideos.ts');
    const { CONVERGENCE_VIDEOS } = await vite.ssrLoadModule('/src/data/videos/convergenceVideos.ts');
    const { PARENT_VIDEOS } = await vite.ssrLoadModule('/src/data/videos/parentVideos.ts');
    const { BOOK_VIDEOS } = await vite.ssrLoadModule('/src/data/videos/bookVideos.ts');
    const { ATLAS_SHORTS } = await vite.ssrLoadModule('/src/data/videos/atlasShorts.ts');
    const { STUDIO_SCENARIO_VIDEOS, STUDIO_TARBIYAH_VIDEOS } = await vite.ssrLoadModule(
      '/src/data/videos/studioScenarioTarbiyahVideos.ts'
    );
    const {
      STUDIO_NEURO_VIDEOS,
      STUDIO_BRAIN_ZONE_VIDEOS,
      STUDIO_TRANSLATOR_VIDEOS,
      STUDIO_RESET_SOUNDSCAPE_VIDEOS,
    } = await vite.ssrLoadModule('/src/data/videos/studioDeepLabVideos.ts');
    const { ATLAS_SUBPAGE_VIDEOS, START_SUBPAGE_VIDEOS, LIBRARY_PILLAR_VIDEOS } = await vite.ssrLoadModule(
      '/src/data/videos/pageSubpageVideos.ts'
    );
    const { SPECIAL_NEEDS_VIDEOS } = await vite.ssrLoadModule(
      '/src/data/videos/specialNeedsVideos.ts'
    );
    const { SPECIAL_NEEDS_SUBTOPIC_VIDEOS } = await vite.ssrLoadModule(
      '/src/data/videos/specialNeedsSubtopicVideos.ts'
    );
    const { SPECIAL_NEEDS_SHORTS } = await vite.ssrLoadModule(
      '/src/data/videos/specialNeedsShorts.ts'
    );

    // Original 93
    if (!Array.isArray(CURRICULUM_MODULES) || CURRICULUM_MODULES.length !== 7) {
      structuralErrors.push(`Expected 7 CURRICULUM_MODULES, got ${CURRICULUM_MODULES?.length}`);
    } else {
      collectTripletMap(
        CURRICULUM_VIDEOS,
        CURRICULUM_MODULES.map((m) => m.id),
        'curriculum',
        structuralErrors,
        origEntries
      );
    }

    if (!Array.isArray(AGE_STAGES) || AGE_STAGES.length !== 6) {
      structuralErrors.push(`Expected 6 AGE_STAGES, got ${AGE_STAGES?.length}`);
    } else {
      collectTripletMap(
        STAGE_VIDEOS,
        AGE_STAGES.map((s) => s.id),
        'stage',
        structuralErrors,
        origEntries
      );
    }

    if (!Array.isArray(CRISIS_PLAYBOOKS) || CRISIS_PLAYBOOKS.length !== 18) {
      structuralErrors.push(`Expected 18 CRISIS_PLAYBOOKS, got ${CRISIS_PLAYBOOKS?.length}`);
    } else {
      collectTripletMap(
        PLAYBOOK_VIDEOS,
        CRISIS_PLAYBOOKS.map((p) => p.id),
        'playbook',
        structuralErrors,
        origEntries
      );
    }

    // Studio (6 x 3)
    collectTripletMap(STUDIO_VIDEOS, STUDIO_TABS, 'studio', structuralErrors, studioEntries);

    // Convergence (10 x 3)
    if (!Array.isArray(CONVERGENCE_LAWS) || CONVERGENCE_LAWS.length !== 10) {
      structuralErrors.push(`Expected 10 CONVERGENCE_LAWS, got ${CONVERGENCE_LAWS?.length}`);
    } else {
      collectTripletMap(
        CONVERGENCE_VIDEOS,
        CONVERGENCE_LAWS.map((l) => l.id),
        'convergence',
        structuralErrors,
        convergenceEntries
      );
    }

    // Parents (9 x 3)
    collectTripletMap(PARENT_VIDEOS, PARENT_CONTEXTS, 'parent', structuralErrors, parentEntries);

    // Books (50 x 1..2, pillar matches book.pillar)
    if (!Array.isArray(ALL_BOOKS) || ALL_BOOKS.length !== 50) {
      structuralErrors.push(`Expected 50 ALL_BOOKS, got ${ALL_BOOKS?.length}`);
    } else {
      for (const book of ALL_BOOKS) {
        const list = BOOK_VIDEOS?.[book.number];
        const slotLabel = `book:${book.number}`;
        if (!Array.isArray(list) || list.length < 1 || list.length > 2) {
          structuralErrors.push(`${slotLabel}: expected 1-2 videos, got ${list?.length}`);
          continue;
        }
        for (const v of list) {
          if (v?.pillar !== book.pillar) {
            structuralErrors.push(`${slotLabel}: video pillar '${v?.pillar}' !== book pillar '${book.pillar}'`);
          }
          validateCuratedVideo(v, `${slotLabel}[${v?.pillar ?? '?'}]`, structuralErrors);
          bookEntries.push({ slotLabel: `${slotLabel} [${v?.pillar ?? '?'}]`, video: v, isShort: false });
        }
      }
    }

    // Atlas Shorts (exactly 7, >=2 islamic, >=1 bm)
    if (!Array.isArray(ATLAS_SHORTS) || ATLAS_SHORTS.length !== 7) {
      structuralErrors.push(`Expected 7 ATLAS_SHORTS, got ${ATLAS_SHORTS?.length}`);
    } else {
      let islamicCount = 0;
      let bmCount = 0;
      for (const s of ATLAS_SHORTS) {
        const slotLabel = `short:${s?.id ?? '?'}`;
        if (!YT_ID_REGEX.test(s?.youtubeId || '')) {
          structuralErrors.push(`${slotLabel}: invalid youtubeId '${s?.youtubeId}'`);
        }
        if (!REQUIRED_PILLARS.includes(s?.pillar)) {
          structuralErrors.push(`${slotLabel}: invalid pillar '${s?.pillar}'`);
        }
        if (s?.pillar === 'islamic') islamicCount++;
        if (s?.videoLang === 'bm') bmCount++;
        checkCleanText(s?.title, `${slotLabel}.title`, structuralErrors);
        checkCleanText(s?.channel, `${slotLabel}.channel`, structuralErrors);
        if (typeof s?.durationLabel !== 'string' || !s.durationLabel.trim()) {
          structuralErrors.push(`${slotLabel}: missing durationLabel`);
        }
        if (s?.videoLang !== 'en' && s?.videoLang !== 'bm') {
          structuralErrors.push(`${slotLabel}: invalid videoLang '${s?.videoLang}'`);
        }
        checkBilingual(s?.hook, `${slotLabel}.hook`, structuralErrors);
        checkBilingual(s?.exploreLabel, `${slotLabel}.exploreLabel`, structuralErrors);
        shortEntries.push({ slotLabel, video: s, isShort: true });
      }
      if (islamicCount < 2) {
        structuralErrors.push(`ATLAS_SHORTS: expected >=2 islamic shorts, got ${islamicCount}`);
      }
      if (bmCount < 1) {
        structuralErrors.push(`ATLAS_SHORTS: expected >=1 bm short, got ${bmCount}`);
      }
    }

    // Studio Scenario (6 x 3 = 18) & Studio Tarbiyah (7 x 3 = 21)
    collectTripletMap(
      STUDIO_SCENARIO_VIDEOS,
      STUDIO_SCENARIO_IDS,
      'studioScenario',
      structuralErrors,
      studioScenarioEntries
    );
    collectTripletMap(
      STUDIO_TARBIYAH_VIDEOS,
      STUDIO_TARBIYAH_IDS,
      'studioTarbiyah',
      structuralErrors,
      studioTarbiyahEntries
    );

    // Studio Deep Labs: Neuro (3 x 3 = 9), Brain Zone (3 x 3 = 9), Translator (6 x 3 = 18), Reset Soundscape (3)
    collectTripletMap(
      STUDIO_NEURO_VIDEOS,
      STUDIO_NEURO_KEYS,
      'studioNeuro',
      structuralErrors,
      studioNeuroEntries
    );
    collectTripletMap(
      STUDIO_BRAIN_ZONE_VIDEOS,
      STUDIO_BRAIN_ZONE_KEYS,
      'studioBrainZone',
      structuralErrors,
      studioBrainZoneEntries
    );
    collectTripletMap(
      STUDIO_TRANSLATOR_VIDEOS,
      STUDIO_TRANSLATOR_KEYS,
      'studioTranslator',
      structuralErrors,
      studioTranslatorEntries
    );
    collectTripletList(
      STUDIO_RESET_SOUNDSCAPE_VIDEOS,
      'studioResetSoundscape:soundscape',
      structuralErrors,
      studioResetSoundscapeEntries
    );

    // Page subpages: Atlas (3 x 3 = 9), Start Here (5 x 3 = 15)
    collectTripletMap(
      ATLAS_SUBPAGE_VIDEOS,
      ATLAS_SUBPAGE_KEYS,
      'atlasSubpage',
      structuralErrors,
      atlasSubpageEntries
    );
    collectTripletMap(
      START_SUBPAGE_VIDEOS,
      START_SUBPAGE_KEYS,
      'startSubpage',
      structuralErrors,
      startSubpageEntries
    );

    // Library pillar videos: 'all' = triplet, 'science'/'practice'/'islamic' = 3x matching pillar (islamic >=1 bm)
    for (const key of LIBRARY_PILLAR_KEYS) {
      const slotLabel = `libraryPillar:${key}`;
      const list = LIBRARY_PILLAR_VIDEOS?.[key];
      if (key === 'all') {
        collectTripletList(list, slotLabel, structuralErrors, libraryPillarEntries);
        continue;
      }
      if (!Array.isArray(list) || list.length !== 3) {
        structuralErrors.push(`${slotLabel}: expected 3 videos, got ${list?.length}`);
        continue;
      }
      let bmCount = 0;
      for (const v of list) {
        if (v?.pillar !== key) {
          structuralErrors.push(`${slotLabel}: video pillar '${v?.pillar}' !== expected pillar '${key}'`);
        }
        if (v?.videoLang === 'bm') bmCount++;
        validateCuratedVideo(v, `${slotLabel}[${v?.pillar ?? '?'}]`, structuralErrors);
        libraryPillarEntries.push({ slotLabel: `${slotLabel} [${v?.pillar ?? '?'}]`, video: v, isShort: false });
      }
      if (key === 'islamic' && bmCount < 1) {
        structuralErrors.push(`${slotLabel}: expected >=1 bm video, got ${bmCount}`);
      }
    }

    // Special Needs Hub (8 x 3 = 24)
    collectTripletMap(
      SPECIAL_NEEDS_VIDEOS,
      SPECIAL_NEEDS_SUBPAGE_KEYS,
      'specialNeeds',
      structuralErrors,
      specialNeedsEntries
    );

    // Special Needs Subtopics (12 x 3 = 36)
    collectTripletMap(
      SPECIAL_NEEDS_SUBTOPIC_VIDEOS,
      SPECIAL_NEEDS_SUBTOPIC_KEYS,
      'specialNeedsSubtopic',
      structuralErrors,
      specialNeedsSubtopicEntries
    );

    // Special Needs Shorts (exactly 6, >=2 islamic, >=1 bm)
    if (!Array.isArray(SPECIAL_NEEDS_SHORTS) || SPECIAL_NEEDS_SHORTS.length !== 6) {
      structuralErrors.push(`Expected 6 SPECIAL_NEEDS_SHORTS, got ${SPECIAL_NEEDS_SHORTS?.length}`);
    } else {
      let snShortIslamicCount = 0;
      let snShortBmCount = 0;
      for (const s of SPECIAL_NEEDS_SHORTS) {
        const slotLabel = `specialNeedsShort:${s?.id ?? '?'}`;
        if (!YT_ID_REGEX.test(s?.youtubeId || '')) {
          structuralErrors.push(`${slotLabel}: invalid youtubeId '${s?.youtubeId}'`);
        }
        if (!REQUIRED_PILLARS.includes(s?.pillar)) {
          structuralErrors.push(`${slotLabel}: invalid pillar '${s?.pillar}'`);
        }
        if (s?.pillar === 'islamic') snShortIslamicCount++;
        if (s?.videoLang === 'bm') snShortBmCount++;
        checkCleanText(s?.title, `${slotLabel}.title`, structuralErrors);
        checkCleanText(s?.channel, `${slotLabel}.channel`, structuralErrors);
        if (typeof s?.durationLabel !== 'string' || !s.durationLabel.trim()) {
          structuralErrors.push(`${slotLabel}: missing durationLabel`);
        }
        if (s?.videoLang !== 'en' && s?.videoLang !== 'bm') {
          structuralErrors.push(`${slotLabel}: invalid videoLang '${s?.videoLang}'`);
        }
        if (!SPECIAL_NEEDS_SUBPAGE_KEYS.includes(s?.targetSubpage)) {
          structuralErrors.push(`${slotLabel}: invalid targetSubpage '${s?.targetSubpage}'`);
        }
        checkBilingual(s?.hook, `${slotLabel}.hook`, structuralErrors);
        checkBilingual(s?.exploreLabel, `${slotLabel}.exploreLabel`, structuralErrors);
        specialNeedsShortEntries.push({ slotLabel, video: s, isShort: true });
      }
      if (snShortIslamicCount < 2) {
        structuralErrors.push(`SPECIAL_NEEDS_SHORTS: expected >=2 islamic shorts, got ${snShortIslamicCount}`);
      }
      if (snShortBmCount < 1) {
        structuralErrors.push(`SPECIAL_NEEDS_SHORTS: expected >=1 bm short, got ${snShortBmCount}`);
      }
    }
  } finally {
    await vite.close();
  }

  // Uniqueness checks
  const origIds = new Set();
  for (const e of origEntries) {
    const id = e.video?.youtubeId;
    if (!id) continue;
    if (origIds.has(id)) {
      structuralErrors.push(`${e.slotLabel}: duplicate original youtubeId '${id}'`);
    }
    origIds.add(id);
  }
  if (origEntries.length !== 93 || origIds.size !== 93) {
    structuralErrors.push(
      `Expected 93 unique videos in videoCatalog.ts, got ${origEntries.length} entries / ${origIds.size} unique IDs`
    );
  }

  const newNonBookIds = new Set();
  for (const e of [...studioEntries, ...convergenceEntries, ...parentEntries]) {
    const id = e.video?.youtubeId;
    if (!id) continue;
    if (origIds.has(id)) {
      structuralErrors.push(`${e.slotLabel}: youtubeId '${id}' already used in original 93`);
    }
    if (newNonBookIds.has(id)) {
      structuralErrors.push(`${e.slotLabel}: duplicate youtubeId '${id}' across studio/convergence/parent`);
    }
    newNonBookIds.add(id);
  }

  const allNonShortIds = new Set([...origIds, ...newNonBookIds]);
  for (const e of bookEntries) {
    if (e.video?.youtubeId) allNonShortIds.add(e.video.youtubeId);
  }

  const shortIds = new Set();
  for (const e of shortEntries) {
    const id = e.video?.youtubeId;
    if (!id) continue;
    if (shortIds.has(id)) {
      structuralErrors.push(`${e.slotLabel}: duplicate short youtubeId '${id}'`);
    }
    if (allNonShortIds.has(id)) {
      structuralErrors.push(`${e.slotLabel}: short youtubeId '${id}' is reused in another catalog`);
    }
    shortIds.add(id);
  }

  const allEntries = [
    ...origEntries,
    ...studioEntries,
    ...convergenceEntries,
    ...parentEntries,
    ...bookEntries,
    ...shortEntries,
    ...studioScenarioEntries,
    ...studioTarbiyahEntries,
    ...studioNeuroEntries,
    ...studioBrainZoneEntries,
    ...studioTranslatorEntries,
    ...studioResetSoundscapeEntries,
    ...atlasSubpageEntries,
    ...startSubpageEntries,
    ...libraryPillarEntries,
    ...specialNeedsEntries,
    ...specialNeedsSubtopicEntries,
    ...specialNeedsShortEntries,
  ];

  // Strict 100% GLOBAL uniqueness for youtubeId AND internal video.id across all 405 placements
  const byYoutubeId = new Map();
  const seenInternalIds = new Map();
  for (const e of allEntries) {
    const ytId = e.video?.youtubeId;
    if (ytId) {
      if (!byYoutubeId.has(ytId)) {
        byYoutubeId.set(ytId, { youtubeId: ytId, entries: [], isShort: false });
      } else {
        const existingSlots = byYoutubeId.get(ytId).entries.map((x) => x.slotLabel).join(', ');
        structuralErrors.push(
          `${e.slotLabel}: GLOBAL duplicate youtubeId '${ytId}' (already used in: ${existingSlots})`
        );
      }
      const group = byYoutubeId.get(ytId);
      group.entries.push(e);
      if (e.isShort) group.isShort = true;
    }

    const internalId = e.video?.id;
    if (typeof internalId !== 'string' || !internalId.trim()) {
      structuralErrors.push(`${e.slotLabel}: missing or invalid internal video.id`);
    } else if (seenInternalIds.has(internalId)) {
      structuralErrors.push(
        `${e.slotLabel}: GLOBAL duplicate internal video.id '${internalId}' (already used in: ${seenInternalIds.get(internalId)})`
      );
    } else {
      seenInternalIds.set(internalId, e.slotLabel);
    }
  }

  if (allEntries.length !== 405 || byYoutubeId.size !== 405) {
    structuralErrors.push(
      `Expected 405 total placements and 405 globally unique YouTube IDs, got ${allEntries.length} placements / ${byYoutubeId.size} unique YouTube IDs`
    );
  }

  if (structuralErrors.length > 0) {
    for (const err of structuralErrors) {
      console.error(`[FAIL] ${err}`);
    }
    process.exitCode = 1;
    return;
  }

  console.log(
    `[PASS] Structural check: orig=${origEntries.length}, studio=${studioEntries.length}, convergence=${convergenceEntries.length}, parent=${parentEntries.length}, book=${bookEntries.length}, shorts=${shortEntries.length}, studioScenario=${studioScenarioEntries.length}, studioTarbiyah=${studioTarbiyahEntries.length}, studioNeuro=${studioNeuroEntries.length}, studioBrainZone=${studioBrainZoneEntries.length}, studioTranslator=${studioTranslatorEntries.length}, studioResetSoundscape=${studioResetSoundscapeEntries.length}, atlasSubpage=${atlasSubpageEntries.length}, startSubpage=${startSubpageEntries.length}, libraryPillar=${libraryPillarEntries.length}, specialNeeds=${specialNeedsEntries.length}, specialNeedsSubtopic=${specialNeedsSubtopicEntries.length}, specialNeedsShorts=${specialNeedsShortEntries.length} (${allEntries.length} total placements, ${byYoutubeId.size} globally unique YouTube IDs, ${seenInternalIds.size} globally unique internal IDs)`
  );

  if (STRUCTURE_ONLY) {
    console.log('[PASS] --structure-only complete (skipped live network checks).');
    return;
  }

  console.log(
    `Running live YouTube verification (oEmbed + exact title/channel + playability + hqdefault.jpg + shorts 200) across ${byYoutubeId.size} unique IDs with concurrency=2...`
  );

  const groups = [...byYoutubeId.values()];
  const results = new Array(groups.length);
  let cursor = 0;

  async function worker() {
    while (true) {
      const idx = cursor++;
      if (idx >= groups.length) return;
      const g = groups[idx];
      const result = await verifyUniqueIdGroup(g, g.isShort);
      results[idx] = result;
      const tag = result.isShort ? ' [SHORT]' : '';
      if (result.ok) {
        console.log(
          `[PASS] (${idx + 1}/${groups.length})${tag} ${result.youtubeId} (${result.source}) -> ${result.slots[0]}`
        );
      } else {
        console.error(
          `[FAIL] (${idx + 1}/${groups.length})${tag} ${result.youtubeId}: ${result.failures.join('; ')}`
        );
      }
      await sleep(400);
    }
  }

  await Promise.all(Array.from({ length: 2 }, () => worker()));

  const failed = results.filter((r) => !r.ok);
  console.log(`\n=== YouTube Verification Summary ===`);
  console.log(`Passed: ${results.length - failed.length}/${groups.length}, Failed: ${failed.length}/${groups.length}`);
  if (failed.length > 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(`[FAIL] Unhandled verify-youtube error: ${err?.stack || err}`);
  process.exitCode = 1;
});
