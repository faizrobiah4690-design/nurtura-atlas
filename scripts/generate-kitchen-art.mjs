import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const ART_DIR = path.join(ROOT, 'public', 'media', 'kitchen');
const SCRATCH_DIR = 'D:\\AntigravityStorage\\scratch\\kitchen-qc';

const MODEL = 'gemini-nano-banana-3';
const INTERACTIONS_URL = 'https://generativelanguage.googleapis.com/v1beta/interactions';
const GENERATE_CONTENT_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;

const STYLE_PREFIX = [
  'Warm editorial hand-drawn comic storybook illustration inspired by clean minimalist parenting and culinary book art.',
  'Pure solid warm cream #F7F3EA background edge to edge, clean composed vignette centered with generous cream margin on all sides.',
  'Expressive clean dark charcoal ink outlines #1F2421 with soft organic pen weight.',
  'Flat warm gouache color fills in muted terracotta #C84B2A, slate blue #5B7F95, sage green #567D6B, and soft ochre #D99B48.',
  'Modest everyday Southeast Asian Malaysian family vibe where people appear: mother in cozy modest long tunic and neat hijab, father in simple rolled-sleeve shirt, warm expressive children.',
  'Natural hands, five fingers, appetizing warm halal ingredients (rice, chicken, fish, eggs, tofu, broccoli, sweet potato, herbs, lime).',
  'ABSOLUTELY NO TEXT, NO LETTERS, NO WORDS, NO NUMBERS, NO LABELS, NO SPEECH BUBBLES, NO BORDERS, NO FRAMES, NO WATERMARKS anywhere in the image.'
].join(' ');

export const KITCHEN_ASSETS = [
  {
    id: 'kitchen-hero',
    aspectRatio: '16:9',
    imageSize: '1K',
    outPath: path.join(ART_DIR, 'kitchen-hero.jpg'),
    minW: 1200,
    minH: 675,
    prompt: `${STYLE_PREFIX} Scene: Wide warm Malaysian family kitchen table moment. A caring mother in a sage green tunic and neat cream hijab gently stirs a terracotta pot, a father in a slate blue rolled-sleeve shirt slices sweet potatoes on a wooden board, a young school child washes crisp broccoli in a bowl, and a happy toddler hands over a peeled banana. Fresh halal ingredients spread calmly on a warm wooden table: eggs, herbs, lime, garlic, small rice bowls. Generous clean cream #F7F3EA background margin around the cozy vignette.`
  },
  {
    id: 'stage-baby',
    aspectRatio: '4:3',
    imageSize: '1K',
    outPath: path.join(ART_DIR, 'stage-baby.jpg'),
    minW: 960,
    minH: 720,
    prompt: `${STYLE_PREFIX} Scene: Overhead angled food illustration for baby first foods (6 to 12 months). Three small soft ceramic bowls filled with golden sweet potato oat puree, smooth green pumpkin avocado mash, and clear gentle chicken carrot porridge, alongside two soft steamed broccoli florets, mashed banana, and a small rounded wooden baby spoon on a sage linen mat.`
  },
  {
    id: 'stage-toddler',
    aspectRatio: '4:3',
    imageSize: '1K',
    outPath: path.join(ART_DIR, 'stage-toddler.jpg'),
    minW: 960,
    minH: 720,
    prompt: `${STYLE_PREFIX} Scene: Cheerful divided ceramic toddler plate viewed from a gentle top-three-quarter angle. Contains golden baked oat chicken strips, a scoop of colorful veggie egg fried rice, soft steamed carrot batons, quartered grapes, and a tiny open ceramic cup of water beside a small fork and spoon on warm cream paper.`
  },
  {
    id: 'stage-early',
    aspectRatio: '4:3',
    imageSize: '1K',
    outPath: path.join(ART_DIR, 'stage-early.jpg'),
    minW: 960,
    minH: 720,
    prompt: `${STYLE_PREFIX} Scene: Cozy neatly packed Malaysian kid bento lunchbox (bekal) open on cream paper. Features halved grilled chicken vegetable wraps, a halved soft-boiled egg, two mini broccoli cheese egg muffins, crisp cucumber ribbons, and fresh sliced orange and banana pieces.`
  },
  {
    id: 'stage-middle',
    aspectRatio: '4:3',
    imageSize: '1K',
    outPath: path.join(ART_DIR, 'stage-middle.jpg'),
    minW: 960,
    minH: 720,
    prompt: `${STYLE_PREFIX} Scene: Wholesome school-age kid meal flat-lay on cream paper. A warm bowl of one-pot Hainanese-style chicken rice with cucumber slices and shiny steamed chicken, a small bowl of clear choy sum vegetable soup, a tiny dish of ginger-garlic sauce, and a tall glass of golden date-banana oat smoothie with a reusable straw.`
  },
  {
    id: 'stage-teen',
    aspectRatio: '4:3',
    imageSize: '1K',
    outPath: path.join(ART_DIR, 'stage-teen.jpg'),
    minW: 960,
    minH: 720,
    prompt: `${STYLE_PREFIX} Scene: Satisfying high-protein teen skillet meal on cream paper. A dark cast-iron pan holding glossy halal teriyaki chicken glazed with toasted sesame seeds, fluffy steamed rice bowl, crisp long beans and bright green baby spinach leaves, soft-boiled egg halves, and a fork resting on a folded slate blue napkin.`
  },
  {
    id: 'stage-adult',
    aspectRatio: '4:3',
    imageSize: '1K',
    outPath: path.join(ART_DIR, 'stage-adult.jpg'),
    minW: 960,
    minH: 720,
    prompt: `${STYLE_PREFIX} Scene: Warm balanced Malaysian family dinner spread on cream paper. Clay and ceramic serving bowls arranged around steamed jasmine rice: fragrant ginger scallion chicken, grilled mackerel fish with crisp lime wedges and fresh ulam herbs (cucumber, long beans), a comforting bowl of golden lentil vegetable dalca, and small dipping saucer of soy sauce.`
  },
  {
    id: 'guide-flavor',
    aspectRatio: '4:3',
    imageSize: '1K',
    outPath: path.join(ART_DIR, 'guide-flavor.jpg'),
    minW: 960,
    minH: 720,
    prompt: `${STYLE_PREFIX} Scene: Editorial illustration of culinary flavor alchemy on cream paper. A stone mortar and pestle surrounded by peeled garlic cloves, purple shallots, fresh golden ginger root, stalks of lemongrass, halved bright green kalamansi limes, a small ceramic bowl of toasted dried anchovies (ikan bilis), fresh coriander leaves, whole spices, and a graceful glass bottle of golden olive oil.`
  },
  {
    id: 'guide-speed-gear',
    aspectRatio: '4:3',
    imageSize: '1K',
    outPath: path.join(ART_DIR, 'guide-speed-gear.jpg'),
    minW: 960,
    minH: 720,
    prompt: `${STYLE_PREFIX} Scene: Neat minimalist kitchen counter trio illustration on cream paper. A friendly compact matte sage air fryer, a round warm cream rice cooker with soft steam curl, a terracotta one-pot Dutch oven casserole, a wooden cutting board, and three clean glass jars filled with golden garlic-onion base paste and herbs.`
  },
  {
    id: 'guide-pantry-prep',
    aspectRatio: '4:3',
    imageSize: '1K',
    outPath: path.join(ART_DIR, 'guide-pantry-prep.jpg'),
    minW: 960,
    minH: 720,
    prompt: `${STYLE_PREFIX} Scene: Calm organized one-hour weekend meal prep table viewed from an editorial three-quarter angle on cream paper. Clear glass containers holding neatly washed green leafy vegetables, sliced carrots and broccoli florets, covered tray of marinated chicken pieces, glass jars of rolled oats, orange lentils, plump brown dates, and neatly stacked spice tins.`
  },
  {
    id: 'guide-safety-cuts',
    aspectRatio: '4:3',
    imageSize: '1K',
    outPath: path.join(ART_DIR, 'guide-safety-cuts.jpg'),
    minW: 960,
    minH: 720,
    prompt: `${STYLE_PREFIX} Scene: Clean visual culinary safety cutting board guide on cream paper, zero text. On a warm wooden board neatly arranged in two simple clean rows: top row shows whole round grape, whole cherry tomato, and thick round carrot coin with a subtle thin charcoal diagonal cross line indicating caution; bottom row shows safe cut versions: grape neatly quartered lengthwise, cherry tomato quartered, thin soft cooked carrot strips and flattened mashed blueberry.`
  },
];

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function getExtFromMime(mime) {
  if (!mime) return '.png';
  if (mime.includes('jpeg') || mime.includes('jpg')) return '.jpg';
  if (mime.includes('webp')) return '.webp';
  return '.png';
}

function isQuotaOrAuthError(status) {
  return status === 401 || status === 403 || status === 404 || status === 429;
}

async function callInteractions(asset, apiKey) {
  const body = {
    model: MODEL,
    input: asset.prompt,
    response_modalities: ['image'],
    generation_config: {
      image_config: {
        aspect_ratio: asset.aspectRatio,
        image_size: asset.imageSize,
      },
    },
  };
  try {
    const resp = await fetch(INTERACTIONS_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(120000),
    });
    if (!resp.ok) {
      const txt = await resp.text();
      return { ok: false, status: resp.status, error: txt.slice(0, 400) };
    }
    const json = await resp.json();
    const outputs = json.outputs ?? [];
    for (const out of outputs) {
      if (out?.type === 'image' && out.data) {
        return {
          ok: true,
          endpoint: 'interactions',
          mimeType: out.mime_type || 'image/png',
          buffer: Buffer.from(out.data, 'base64'),
        };
      }
    }
    return { ok: false, status: 200, error: 'No image output in interactions response' };
  } catch (err) {
    return { ok: false, status: 0, error: err?.message || String(err) };
  }
}

async function callGenerateContent(asset, apiKey) {
  const body = {
    contents: [{ parts: [{ text: asset.prompt }] }],
    generationConfig: {
      responseModalities: ['IMAGE'],
      imageConfig: {
        aspectRatio: asset.aspectRatio,
        imageSize: asset.imageSize,
      },
    },
  };
  try {
    const resp = await fetch(`${GENERATE_CONTENT_URL}?key=${encodeURIComponent(apiKey)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(120000),
    });
    if (!resp.ok) {
      const txt = await resp.text();
      return { ok: false, status: resp.status, error: txt.slice(0, 400) };
    }
    const json = await resp.json();
    const parts = json?.candidates?.[0]?.content?.parts ?? [];
    for (const part of parts) {
      if (part?.inlineData?.data) {
        return {
          ok: true,
          endpoint: 'generateContent',
          mimeType: part.inlineData.mimeType || 'image/png',
          buffer: Buffer.from(part.inlineData.data, 'base64'),
        };
      }
    }
    return { ok: false, status: 200, error: 'No inlineData image in generateContent response' };
  } catch (err) {
    return { ok: false, status: 0, error: err?.message || String(err) };
  }
}

function encodeJpeg(rawPath, outPath, targetW) {
  ensureDir(path.dirname(outPath));
  const res = spawnSync(
    'ffmpeg',
    [
      '-y',
      '-i', rawPath,
      '-vf', `scale='min(${targetW},iw)':-2`,
      '-q:v', '4',
      '-pix_fmt', 'yuvj420p',
      outPath,
    ],
    { encoding: 'utf8' }
  );
  if (res.status !== 0) {
    throw new Error(`ffmpeg failed for ${outPath}: ${res.stderr?.slice(0, 300)}`);
  }
  const stat = fs.statSync(outPath);
  return +(stat.size / 1024).toFixed(1);
}

async function main() {
  ensureDir(ART_DIR);
  ensureDir(SCRATCH_DIR);
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error('ERROR: GEMINI_API_KEY is not set.');
    process.exit(1);
  }

  const force = process.argv.includes('--force');
  const results = [];

  for (const asset of KITCHEN_ASSETS) {
    if (!force && fs.existsSync(asset.outPath) && fs.statSync(asset.outPath).size > 20 * 1024) {
      console.log(`[SKIP] ${asset.id} already exists`);
      results.push({ id: asset.id, status: 'skipped' });
      continue;
    }

    console.log(`[GEN] ${asset.id}...`);
    let r = await callInteractions(asset, apiKey);
    if (!r.ok) {
      console.warn(`  [WARN] interactions failed (${r.status}): ${r.error.slice(0, 140)}`);
      const fb = await callGenerateContent(asset, apiKey);
      if (!fb.ok) {
        console.error(`  [ERROR] generateContent failed (${fb.status}): ${fb.error.slice(0, 140)}`);
        results.push({ id: asset.id, status: 'failed', bothBlocked: isQuotaOrAuthError(r.status) && isQuotaOrAuthError(fb.status) });
        if (isQuotaOrAuthError(r.status) && isQuotaOrAuthError(fb.status)) {
          console.error('BLOCKED: Both endpoints rejected request.');
          process.exit(2);
        }
        continue;
      }
      r = fb;
    }

    const rawPath = path.join(SCRATCH_DIR, `${asset.id}.raw${getExtFromMime(r.mimeType)}`);
    fs.writeFileSync(rawPath, r.buffer);
    const kb = encodeJpeg(rawPath, asset.outPath, asset.minW);
    console.log(`[OK]  ${asset.id} via ${r.endpoint} -> ${kb} KB`);
    results.push({ id: asset.id, status: 'ok', kb });
  }

  const failed = results.filter((x) => x.status === 'failed');
  console.log(`\nSummary: ${results.length - failed.length}/${results.length} succeeded.`);
  if (failed.length > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
