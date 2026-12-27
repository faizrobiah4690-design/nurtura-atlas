import { setDefaultResultOrder } from 'node:dns';
import { setDefaultAutoSelectFamily } from 'node:net';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

setDefaultResultOrder('ipv4first');
setDefaultAutoSelectFamily(false);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = 'D:\\AntigravityStorage\\scratch\\kitchen-qc';
const OUT_FILE = path.join(OUT_DIR, 'verified-kitchen-videos.json');

const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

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

function findBannedTokens(title, channel) {
  const found = new Set();
  const combined = `${title || ''}\n${channel || ''}`;
  for (const m of combined.matchAll(INDONESIAN_REGEX)) found.add(m[0].toLowerCase());
  for (const m of combined.matchAll(ABI_UMMI_REGEX)) found.add(m[0]);
  return [...found];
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

async function fetchWithTimeout(url, options = {}) {
  let lastErr;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      return await fetch(url, {
        ...options,
        headers: {
          'User-Agent': USER_AGENT,
          'Accept-Language': 'en-US,en;q=0.9,ms;q=0.8',
          ...(options.headers || {}),
        },
        signal: AbortSignal.timeout(15000),
      });
    } catch (err) {
      lastErr = err;
      await sleep(350 * (attempt + 1));
    }
  }
  throw lastErr;
}

function formatDuration(lengthSeconds) {
  if (!Number.isFinite(lengthSeconds) || lengthSeconds <= 0) return '';
  const total = Math.round(lengthSeconds);
  if (total < 600) {
    const mins = Math.floor(total / 60);
    const secs = String(total % 60).padStart(2, '0');
    return `${mins}:${secs}`;
  }
  return `${Math.round(total / 60)} min`;
}

function parseLengthLabelToSeconds(label) {
  if (!label) return null;
  const parts = label.trim().split(':').map(Number);
  if (parts.some((n) => !Number.isFinite(n))) return null;
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return null;
}

async function searchYouTubeCandidates(query) {
  const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
  const resp = await fetchWithTimeout(url);
  if (resp.status !== 200) return [];
  const html = await resp.text();
  const match = html.match(/var ytInitialData = (\{.+?\});<\/script>/s);
  const candidates = [];
  const seen = new Set();

  if (match) {
    try {
      const data = JSON.parse(match[1]);
      const sections =
        data?.contents?.twoColumnSearchResultsRenderer?.primaryContents?.sectionListRenderer
          ?.contents ?? [];
      for (const sec of sections) {
        const items = sec?.itemSectionRenderer?.contents ?? [];
        for (const item of items) {
          const vr = item?.videoRenderer;
          if (!vr?.videoId || !YT_ID_REGEX.test(vr.videoId) || seen.has(vr.videoId)) continue;
          seen.add(vr.videoId);
          const lengthText = vr?.lengthText?.simpleText ?? '';
          const titleHint = vr?.title?.runs?.map((r) => r.text).join('') ?? '';
          candidates.push({ youtubeId: vr.videoId, lengthText, titleHint });
          if (candidates.length >= 12) break;
        }
        if (candidates.length >= 12) break;
      }
    } catch {
      // Fallback regex below
    }
  }

  if (candidates.length === 0) {
    for (const m of html.matchAll(/"videoRenderer":\{"videoId":"([A-Za-z0-9_-]{11})"/g)) {
      if (!seen.has(m[1])) {
        seen.add(m[1]);
        candidates.push({ youtubeId: m[1], lengthText: '', titleHint: '' });
      }
      if (candidates.length >= 12) break;
    }
  }
  return candidates;
}

async function checkEmbedFallback(youtubeId) {
  const embedUrl = `https://www.youtube.com/embed/${youtubeId}`;
  try {
    const resp = await fetchWithTimeout(embedUrl);
    if (resp.status !== 200) return { ok: false, reason: `embed HTTP ${resp.status}` };
    const html = await resp.text();
    if (/"status":"UNPLAYABLE"|"status":"ERROR"|"status":"LOGIN_REQUIRED"/i.test(html)) {
      return { ok: false, reason: 'embed UNPLAYABLE/ERROR/LOGIN_REQUIRED' };
    }
    const hasPlayableFlag = /"playableInEmbed"\s*:\s*true/.test(html);
    const hasPreviewOk = /"previewPlayabilityStatus"\s*:\s*\{\s*"status"\s*:\s*"OK"/.test(html);
    const hasPlayerConfig = /ytcfg\.set\(/.test(html) && /"VIDEO_ID"\s*:\s*"/.test(html);
    if (!hasPlayableFlag && !hasPreviewOk && !hasPlayerConfig) {
      return { ok: false, reason: 'embed missing playability markers' };
    }
    return { ok: true, source: hasPlayableFlag || hasPreviewOk ? 'embed-json' : 'embed-config' };
  } catch (err) {
    return { ok: false, reason: err?.message || String(err) };
  }
}

async function checkWatchOrEmbed(youtubeId) {
  try {
    const resp = await fetchWithTimeout(`https://www.youtube.com/watch?v=${youtubeId}`);
    if (resp.status === 200) {
      const html = await resp.text();
      const match = html.match(/ytInitialPlayerResponse\s*=\s*(\{.+?\})\s*;\s*(?:var|<\/script>)/s);
      if (match) {
        try {
          const parsed = JSON.parse(match[1]);
          const status = parsed?.playabilityStatus?.status;
          const playableInEmbed = parsed?.playabilityStatus?.playableInEmbed;
          const rawLen = parsed?.videoDetails?.lengthSeconds;
          const lengthSeconds = rawLen !== undefined ? Number(rawLen) : null;
          if (status === 'OK' && playableInEmbed === true) {
            return { ok: true, source: 'watch-html', lengthSeconds: Number.isFinite(lengthSeconds) ? lengthSeconds : null };
          }
          if (status === 'LOGIN_REQUIRED') {
            const fb = await checkEmbedFallback(youtubeId);
            return { ...fb, lengthSeconds: Number.isFinite(lengthSeconds) ? lengthSeconds : null };
          }
          if (status && status !== 'OK') {
            return { ok: false, reason: `watch status=${status}` };
          }
          if (playableInEmbed === false) {
            return { ok: false, reason: 'watch playableInEmbed=false' };
          }
        } catch {
          // Fall through to embed fallback
        }
      }
    }
  } catch {
    // Fall through to embed fallback
  }
  const fb = await checkEmbedFallback(youtubeId);
  return { ...fb, lengthSeconds: null };
}

async function verifyCandidate(cand, mustMatchAny) {
  const { youtubeId, lengthText } = cand;
  try {
    const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${youtubeId}`)}&format=json`;
    const [oResp, play, tResp] = await Promise.all([
      fetchWithTimeout(oembedUrl),
      checkWatchOrEmbed(youtubeId),
      fetchWithTimeout(`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`),
    ]);
    if (oResp.status !== 200 || !play.ok || tResp.status !== 200) return { ok: false };
    const ctype = (tResp.headers.get('content-type') || '').toLowerCase();
    if (!ctype.startsWith('image/')) return { ok: false };

    const oData = await oResp.json();
    const title = normalizeMeta(oData?.title || '');
    const channel = normalizeMeta(oData?.author_name || '');
    if (!title || !channel) return { ok: false };
    if (findBannedTokens(title, channel).length > 0) return { ok: false };

    if (mustMatchAny && mustMatchAny.length > 0) {
      const lower = title.toLowerCase();
      if (!mustMatchAny.some((kw) => lower.includes(kw.toLowerCase()))) {
        return { ok: false };
      }
    }

    const lenSec = play.lengthSeconds ?? parseLengthLabelToSeconds(lengthText);
    if (Number.isFinite(lenSec) && (lenSec < 25 || lenSec > 2400)) return { ok: false };

    const durationLabel =
      formatDuration(play.lengthSeconds) ||
      (lengthText && /^\d+:\d{2}(?::\d{2})?$/.test(lengthText.trim()) ? lengthText.trim() : '') ||
      '4:00';

    return {
      ok: true,
      youtubeId,
      title,
      channel,
      durationLabel,
      source: play.source,
    };
  } catch {
    return { ok: false };
  }
}

const SLOTS = [
  // === 6-12m Baby (6) ===
  { slot: 'baby-chicken-carrot-porridge', lang: 'bm', mustMatchAny: ['bubur', 'porridge'], queries: ['resepi bubur nasi ayam lobak merah bayi', 'chicken carrot porridge baby recipe'] },
  { slot: 'baby-sweet-potato-oat-puree', lang: 'bm', mustMatchAny: ['puri', 'puree', 'keledek', 'sweet potato'], queries: ['resepi puri keledek bayi 6 bulan', 'sweet potato oat baby puree recipe'] },
  { slot: 'baby-anchovy-broccoli-soup', lang: 'bm', mustMatchAny: ['brokoli', 'broccoli', 'sup', 'ikan bilis', 'soup'], queries: ['resepi sup ikan bilis brokoli bayi', 'broccoli soup baby recipe'] },
  { slot: 'baby-banana-oat-pancakes', lang: 'en', mustMatchAny: ['pancake', 'lempeng', 'banana oat'], queries: ['banana oat pancakes baby led weaning', 'resepi pancake pisang oat bayi'] },
  { slot: 'baby-steamed-egg-tofu', lang: 'en', mustMatchAny: ['egg', 'telur', 'tofu', 'tauhu'], queries: ['steamed egg tofu baby recipe', 'resepi telur kukus tauhu lembut'] },
  { slot: 'baby-pumpkin-avocado-mash', lang: 'bm', mustMatchAny: ['labu', 'pumpkin', 'avokado', 'avocado', 'puri', 'puree'], queries: ['resepi puri labu bayi 6 bulan', 'pumpkin avocado baby puree recipe'] },

  // === 1-3y Toddler (6) ===
  { slot: 'toddler-veggie-egg-fried-rice', lang: 'bm', mustMatchAny: ['nasi goreng', 'fried rice'], queries: ['resepi nasi goreng telur sayur mudah', 'healthy egg fried rice kids recipe'] },
  { slot: 'toddler-chicken-macaroni-soup', lang: 'bm', mustMatchAny: ['makaroni', 'macaroni', 'pasta soup'], queries: ['resepi sup makaroni ayam simple', 'chicken macaroni soup recipe'] },
  { slot: 'toddler-airfryer-oat-chicken-strips', lang: 'en', mustMatchAny: ['chicken strip', 'chicken tender', 'jejari ayam', 'nugget'], queries: ['air fryer oat chicken strips recipe', 'resepi jejari ayam oat air fryer'] },
  { slot: 'toddler-spinach-anchovy-fritters', lang: 'bm', mustMatchAny: ['cucur', 'fritter'], queries: ['resepi cucur ikan bilis bayam', 'resepi cucur ikan bilis lembut'] },
  { slot: 'toddler-hidden-veggie-pasta', lang: 'en', mustMatchAny: ['hidden veggie', 'pasta', 'sos tomato'], queries: ['hidden veggie tomato pasta sauce kids', 'toddler hidden vegetable pasta'] },
  { slot: 'toddler-banana-pb-overnight-oats', lang: 'en', mustMatchAny: ['overnight oat', 'oat'], queries: ['banana peanut butter overnight oats recipe', 'overnight oats banana kids'] },

  // === 4-6y Early Childhood (6) ===
  { slot: 'early-light-nasi-lemak', lang: 'bm', mustMatchAny: ['nasi lemak'], queries: ['che nom nasi lemak', 'resepi nasi lemak simple sedap'] },
  { slot: 'early-chicken-lunchbox-wrap', lang: 'bm', mustMatchAny: ['wrap', 'tortilla'], queries: ['resepi wrap ayam bekal sekolah', 'healthy chicken wrap lunchbox'] },
  { slot: 'early-chicken-choy-sum-noodle-soup', lang: 'bm', mustMatchAny: ['mee sup', 'mi sup', 'noodle soup', 'bihun sup'], queries: ['che nom mee sup ayam', 'resepi mee sup ayam simple'] },
  { slot: 'early-broccoli-cheese-egg-muffins', lang: 'en', mustMatchAny: ['egg muffin', 'broccoli', 'muffin telur'], queries: ['broccoli cheese egg muffins recipe', 'healthy egg muffins kids'] },
  { slot: 'early-turmeric-fish-singgang', lang: 'bm', mustMatchAny: ['singgang'], queries: ['che nom ikan singgang', 'resepi ikan singgang mudah'] },
  { slot: 'early-cinnamon-banana-honey-toast', lang: 'en', mustMatchAny: ['toast', 'roti bakar', 'banana'], queries: ['cinnamon banana honey toast recipe', 'banana toast healthy breakfast'] },

  // === 7-12y School Kids (6) ===
  { slot: 'middle-onepan-chicken-paprik', lang: 'bm', mustMatchAny: ['paprik'], queries: ['che nom ayam paprik', 'resepi ayam paprik mudah'] },
  { slot: 'middle-rice-cooker-chicken-rice', lang: 'en', mustMatchAny: ['rice cooker', 'nasi ayam', 'chicken rice'], queries: ['rice cooker chicken rice one pot', 'resepi nasi ayam periuk nasi'] },
  { slot: 'middle-yogurt-egg-salad-sandwich', lang: 'en', mustMatchAny: ['egg salad', 'sandwich', 'sandwic telur'], queries: ['yogurt egg salad sandwich recipe', 'healthy egg salad sandwich'] },
  { slot: 'middle-light-white-bee-hoon', lang: 'bm', mustMatchAny: ['bihun goreng putih', 'bee hoon', 'bihun'], queries: ['che nom bihun goreng putih', 'resepi bihun goreng putih simple'] },
  { slot: 'middle-airfryer-honey-lime-chicken', lang: 'en', mustMatchAny: ['honey', 'lime', 'madu', 'limau', 'chicken'], queries: ['air fryer honey lime chicken recipe', 'resepi ayam madu air fryer'] },
  { slot: 'middle-date-banana-oat-smoothie', lang: 'en', mustMatchAny: ['smoothie', 'kurma', 'date'], queries: ['date banana oat smoothie recipe', 'banana oat smoothie breakfast'] },

  // === 13-17y Teens (6) ===
  { slot: 'teen-halal-teriyaki-chicken-bowl', lang: 'en', mustMatchAny: ['teriyaki'], queries: ['15 minute chicken teriyaki bowl', 'resepi ayam teriyaki mudah'] },
  { slot: 'teen-aglio-olio-chicken-spinach', lang: 'bm', mustMatchAny: ['aglio olio'], queries: ['che nom aglio olio', 'chicken aglio olio pasta recipe'] },
  { slot: 'teen-crispy-veggie-omelette-wrap', lang: 'en', mustMatchAny: ['omelette wrap', 'egg wrap', 'telur dadar'], queries: ['crispy egg omelette wrap recipe', 'high protein egg wrap breakfast'] },
  { slot: 'teen-tofu-egg-mushroom-soup', lang: 'bm', mustMatchAny: ['tauhu', 'tofu', 'cendawan', 'mushroom'], queries: ['resepi sup tauhu telur cendawan', 'tofu egg drop mushroom soup'] },
  { slot: 'teen-airfryer-turmeric-chicken', lang: 'bm', mustMatchAny: ['kunyit', 'turmeric'], queries: ['che nom ayam goreng kunyit', 'resepi ayam goreng kunyit air fryer'] },
  { slot: 'teen-cocoa-banana-protein-oats', lang: 'en', mustMatchAny: ['oat', 'chocolate banana', 'cocoa'], queries: ['chocolate banana oatmeal healthy recipe', 'cocoa banana oats breakfast'] },

  // === 18+ Adults & Family (6) ===
  { slot: 'adult-ginger-scallion-chicken', lang: 'bm', mustMatchAny: ['halia', 'ginger'], queries: ['che nom ayam masak halia', 'resepi ayam masak halia mudah'] },
  { slot: 'adult-airfryer-grilled-fish-sambal', lang: 'bm', mustMatchAny: ['ikan bakar', 'grilled fish'], queries: ['resepi ikan bakar air fryer', 'che nom ikan bakar'] },
  { slot: 'adult-rice-cooker-spiced-chicken-soup', lang: 'bm', mustMatchAny: ['sup ayam', 'chicken soup'], queries: ['che nom sup ayam', 'resepi sup ayam simple sedap'] },
  { slot: 'adult-easy-lentil-dalca', lang: 'bm', mustMatchAny: ['dalca', 'dhal', 'lentil'], queries: ['che nom dalca sayur', 'resepi dalca sayur mudah'] },
  { slot: 'adult-garlic-broccoli-tofu-prawn', lang: 'en', mustMatchAny: ['broccoli', 'brokoli', 'stir fry'], queries: ['garlic broccoli tofu shrimp stir fry', 'resepi brokoli udang tauhu'] },
  { slot: 'adult-roasted-sweet-potato-chicken-bowl', lang: 'en', mustMatchAny: ['sweet potato', 'chicken bowl', 'keledek'], queries: ['roasted sweet potato chicken bowl', 'healthy sweet potato chicken meal'] },

  // === Cooking Guide 5 Pillars (5) ===
  { slot: 'guide-flavor-alchemy', lang: 'en', mustMatchAny: ['flavor', 'flavour', 'taste', 'salt fat acid'], queries: ['how to make healthy food taste good cooking tips', 'salt fat acid heat flavor tips'] },
  { slot: 'guide-speed-gear', lang: 'en', mustMatchAny: ['15 minute', '15-minute', 'fast', 'quick', 'air fryer', 'weeknight'], queries: ['15 minute healthy weeknight meals tips', 'quick healthy dinner cooking hacks'] },
  { slot: 'guide-healthy-swaps', lang: 'en', mustMatchAny: ['swap', 'veggie', 'vegetable', 'healthy', 'sugar'], queries: ['healthy cooking swaps tasty', 'how to add more vegetables to meals kids'] },
  { slot: 'guide-kids-in-kitchen', lang: 'en', mustMatchAny: ['kids', 'toddler', 'cook', 'kitchen', 'montessori'], queries: ['teaching kids to cook safely by age', 'montessori cooking toddlers kitchen'] },
  { slot: 'guide-fridge-rescue', lang: 'en', mustMatchAny: ['waste', 'fridge', 'leftover', 'budget', 'clean out'], queries: ['zero waste fridge clean out meals', 'budget healthy cooking tips families'] },

  // === Pantry & Weekend Prep (3) ===
  { slot: 'pantry-malaysian-pes-prep', lang: 'bm', mustMatchAny: ['pes', 'prep', 'bawang', 'meal prep', 'bekal'], queries: ['prep pes bawang cili frozen', 'meal prep bahan masakan malaysia'] },
  { slot: 'pantry-healthy-meal-prep', lang: 'en', mustMatchAny: ['meal prep', 'prep', '1 hour', 'hour'], queries: ['1 hour healthy meal prep week', 'beginner sunday meal prep healthy'] },
  { slot: 'pantry-budget-grocery-smart', lang: 'en', mustMatchAny: ['pantry', 'grocery', 'stock'], queries: ['healthy pantry essentials list', 'budget healthy grocery tips'] },

  // === Safety, Nutrition & Picky Eaters (4) ===
  { slot: 'safety-starting-solids-6m', lang: 'en', mustMatchAny: ['starting solids', 'solids', 'baby led', 'blw', '6 month'], queries: ['starting solids 6 months baby led weaning', 'how to start solids baby safely'] },
  { slot: 'safety-choking-cut-sizes', lang: 'en', mustMatchAny: ['choking', 'cut', 'grapes', 'safe'], queries: ['how to cut food safely for babies toddlers', 'baby choking hazards cut grapes safely'] },
  { slot: 'safety-kkm-suku-suku-separuh', lang: 'bm', mustMatchAny: ['suku', 'pinggan sihat'], queries: ['suku suku separuh kkm', 'pinggan sihat malaysia'] },
  { slot: 'safety-picky-eater-division', lang: 'en', mustMatchAny: ['picky eater', 'division of responsibility', 'fussy eater'], queries: ['division of responsibility picky eaters', 'kids eat in color picky eaters'] },
];

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const existingIds = collectExistingYoutubeIds();
  console.log(`Loaded ${existingIds.size} existing YouTube IDs to avoid collisions.`);

  const usedIds = new Set(existingIds);
  const results = {};
  const failed = [];

  for (let i = 0; i < SLOTS.length; i++) {
    const slot = SLOTS[i];
    let found = null;
    for (const q of slot.queries) {
      const cands = await searchYouTubeCandidates(q);
      // Prioritize candidates whose titleHint already matches mustMatchAny
      const ranked = [...cands].sort((a, b) => {
        const aHit = slot.mustMatchAny.some((kw) => a.titleHint.toLowerCase().includes(kw.toLowerCase())) ? 1 : 0;
        const bHit = slot.mustMatchAny.some((kw) => b.titleHint.toLowerCase().includes(kw.toLowerCase())) ? 1 : 0;
        return bHit - aHit;
      });
      for (const cand of ranked) {
        if (usedIds.has(cand.youtubeId)) continue;
        const v = await verifyCandidate(cand, slot.mustMatchAny);
        if (v.ok) {
          found = { ...v, videoLang: slot.lang };
          usedIds.add(cand.youtubeId);
          break;
        }
      }
      if (found) break;
    }

    if (found) {
      results[slot.slot] = found;
      console.log(`[${i + 1}/${SLOTS.length}] OK   ${slot.slot} -> ${found.youtubeId} (${found.durationLabel}, ${found.source}) "${found.title}" | ${found.channel}`);
    } else {
      failed.push(slot.slot);
      console.log(`[${i + 1}/${SLOTS.length}] FAIL ${slot.slot}`);
    }
    await sleep(100);
  }

  fs.writeFileSync(OUT_FILE, JSON.stringify({ total: SLOTS.length, ok: Object.keys(results).length, failed, results }, null, 2));
  console.log(`\nSaved ${Object.keys(results).length}/${SLOTS.length} verified videos to ${OUT_FILE}`);
  if (failed.length > 0) {
    console.log('Failed slots:', failed.join(', '));
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
