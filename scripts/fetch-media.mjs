import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const SCRATCH_DIR = 'D:\\AntigravityStorage\\scratch\\abi-ummi-raw';
const PUBLIC_MEDIA_DIR = path.join(ROOT, 'public', 'media');
const BROLL_DIR = path.join(PUBLIC_MEDIA_DIR, 'broll');
const POSTERS_DIR = path.join(PUBLIC_MEDIA_DIR, 'posters');
const PHOTOS_DIR = path.join(PUBLIC_MEDIA_DIR, 'photos');

const MIXKIT_CATEGORIES = ['parents', 'baby', 'family', 'reading', 'forest', 'mother', 'teenager', 'tea', 'lantern'];
const USER_AGENT = 'AbiUmmiAtlas/1.0';

const BROLL_SPECS = [
  {
    key: 'hero-sanctuary',
    mixkitId: '33729',
    category: 'family',
    sourceUrl: 'https://mixkit.co/free-stock-video/family-walking-in-the-park-full-shot-33729/',
  },
  {
    key: 'newborn',
    mixkitId: '8575',
    category: 'mother',
    sourceUrl: 'https://mixkit.co/free-stock-video/a-mothers-hand-holding-her-babys-8575/',
  },
  {
    key: 'toddler',
    mixkitId: '33784',
    category: 'parents',
    sourceUrl: 'https://mixkit.co/free-stock-video/parents-playing-with-their-little-son-in-the-park-33784/',
  },
  {
    key: 'early',
    mixkitId: '4542',
    category: 'parents',
    sourceUrl: 'https://mixkit.co/free-stock-video/father-and-son-reading-a-book-together-4542/',
  },
  {
    key: 'middle',
    mixkitId: '4897',
    category: 'reading',
    sourceUrl: 'https://mixkit.co/free-stock-video/girl-reading-a-book-in-nature-4897/',
  },
  {
    key: 'teen',
    mixkitId: '50128',
    category: 'reading',
    sourceUrl: 'https://mixkit.co/free-stock-video/a-young-student-turns-the-page-of-a-book-and-50128/',
  },
  {
    key: 'adult',
    mixkitId: '26716',
    category: 'family',
    sourceUrl: 'https://mixkit.co/free-stock-video/a-family-at-the-sunset-on-the-seashore-26716/',
  },
];

const PHOTO_SPECS = [
  {
    key: 'science',
    kind: 'openverse',
    query: 'father child',
    targetId: 'e8e4a1a3-3bda-421d-bf2e-1b65578f35df',
    fallbackUrl: 'https://live.staticflickr.com/2441/3607697571_19fb2eb73d_b.jpg',
    credit: 'Web_Anna via Openverse',
    license: 'CC BY-SA 2.0',
    sourceUrl: 'https://www.flickr.com/photos/15576835@N00/3607697571',
  },
  {
    key: 'practice',
    kind: 'openverse',
    query: 'child reading book',
    targetId: 'e7c6bb70-725e-480f-80ee-ec05c7295409',
    fallbackUrl: 'https://live.staticflickr.com/8650/16504453862_aef1f609d4_b.jpg',
    credit: 'kenwall via Openverse',
    license: 'CC BY-SA 2.0',
    sourceUrl: 'https://www.flickr.com/photos/14879802@N07/16504453862',
  },
  {
    key: 'islamic',
    kind: 'mixkit-frame',
    mixkitId: '22166',
    timestamp: '1.5',
    credit: 'Mixkit Stock Video Frame',
    license: 'Mixkit Free License',
    sourceUrl: 'https://mixkit.co/free-stock-video/oil-lantern-on-a-cafe-table-22166/',
  },
  {
    key: 'abi',
    kind: 'mixkit-frame',
    mixkitId: '4553',
    timestamp: '1.5',
    credit: 'Mixkit Stock Video Frame',
    license: 'Mixkit Free License',
    sourceUrl: 'https://mixkit.co/free-stock-video/father-and-son-with-a-didactic-toy-4553/',
  },
  {
    key: 'ummi',
    kind: 'mixkit-frame',
    mixkitId: '49970',
    timestamp: '1.0',
    credit: 'Mixkit Stock Video Frame',
    license: 'Mixkit Free License',
    sourceUrl: 'https://mixkit.co/free-stock-video/loving-mother-holding-and-lulling-her-baby-49970/',
  },
  {
    key: 'studio',
    kind: 'mixkit-frame',
    mixkitId: '9267',
    timestamp: '2.0',
    credit: 'Mixkit Stock Video Frame',
    license: 'Mixkit Free License',
    sourceUrl: 'https://mixkit.co/free-stock-video/pouring-tea-in-a-glass-cup-9267/',
  },
  {
    key: 'newborn',
    kind: 'mixkit-frame',
    mixkitId: '8575',
    timestamp: '2.0',
    credit: 'Mixkit Stock Video Frame',
    license: 'Mixkit Free License',
    sourceUrl: 'https://mixkit.co/free-stock-video/a-mothers-hand-holding-her-babys-8575/',
  },
  {
    key: 'toddler',
    kind: 'mixkit-frame',
    mixkitId: '49944',
    timestamp: '1.0',
    credit: 'Mixkit Stock Video Frame',
    license: 'Mixkit Free License',
    sourceUrl: 'https://mixkit.co/free-stock-video/mother-and-son-playing-in-their-room-49944/',
  },
  {
    key: 'early',
    kind: 'openverse',
    query: 'child reading book',
    targetId: 'f9a5d9eb-ffb8-41cd-a172-f1679231dd9f',
    fallbackUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/16/Child_reading_book.jpg',
    credit: 'Widad.sirkhotte via Openverse',
    license: 'CC BY 4.0',
    sourceUrl: 'https://commons.wikimedia.org/w/index.php?curid=81801599',
  },
  {
    key: 'middle',
    kind: 'mixkit-frame',
    mixkitId: '50847',
    timestamp: '2.0',
    credit: 'Mixkit Stock Video Frame',
    license: 'Mixkit Free License',
    sourceUrl: 'https://mixkit.co/free-stock-video/the-camera-slowly-slides-into-the-tranquil-forest-on-a-50847/',
  },
  {
    key: 'teen',
    kind: 'mixkit-frame',
    mixkitId: '47164',
    timestamp: '1.5',
    credit: 'Mixkit Stock Video Frame',
    license: 'Mixkit Free License',
    sourceUrl: 'https://mixkit.co/free-stock-video/teenager-drawing-in-a-sketchbook-47164/',
  },
  {
    key: 'adult',
    kind: 'mixkit-frame',
    mixkitId: '46276',
    timestamp: '1.5',
    credit: 'Mixkit Stock Video Frame',
    license: 'Mixkit Free License',
    sourceUrl: 'https://mixkit.co/free-stock-video/silhouette-of-a-boy-holding-a-lantern-in-the-countryside-46276/',
  },
];

function ensureDirs() {
  for (const dir of [SCRATCH_DIR, BROLL_DIR, POSTERS_DIR, PHOTOS_DIR]) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

async function discoverMixkitIds() {
  const discovered = new Set();
  for (const cat of MIXKIT_CATEGORIES) {
    try {
      const res = await fetch(`https://mixkit.co/free-stock-video/${cat}/`, {
        headers: { 'User-Agent': USER_AGENT },
      });
      if (!res.ok) continue;
      const html = await res.text();
      for (const m of html.matchAll(/https:\/\/assets\.mixkit\.co\/videos\/(\d+)\/\1-\d+\.mp4/g)) {
        discovered.add(m[1]);
      }
    } catch {
      // Continue cleanly; direct -720.mp4 URLs will still be validated on fetch
    }
  }
  console.log(`Discovered ${discovered.size} Mixkit video IDs across ${MIXKIT_CATEGORIES.length} categories.`);
  return discovered;
}

async function downloadFile(url, destPath) {
  if (fs.existsSync(destPath) && fs.statSync(destPath).size > 10000) {
    return destPath;
  }
  const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT } });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching ${url}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(destPath, buf);
  return destPath;
}

async function downloadMixkitClip(mixkitId) {
  const rawMp4 = path.join(SCRATCH_DIR, `mixkit-${mixkitId}-720.mp4`);
  const url = `https://assets.mixkit.co/videos/${mixkitId}/${mixkitId}-720.mp4`;
  return downloadFile(url, rawMp4);
}

function transcodeBrollLoop(rawMp4, outMp4, outPoster) {
  const crfSteps = ['27', '29', '31', '33', '35'];
  for (const crf of crfSteps) {
    execFileSync(
      'ffmpeg',
      [
        '-y',
        '-i',
        rawMp4,
        '-t',
        '6',
        '-an',
        '-c:v',
        'libx264',
        '-profile:v',
        'baseline',
        '-level',
        '3.0',
        '-pix_fmt',
        'yuv420p',
        '-crf',
        crf,
        '-vf',
        'scale=720:-2:flags=lanczos',
        '-movflags',
        '+faststart',
        outMp4,
      ],
      { stdio: 'ignore' }
    );
    const bytes = fs.statSync(outMp4).size;
    if (bytes <= 900 * 1024 && bytes > 50 * 1024) {
      break;
    }
  }

  for (const q of ['4', '2']) {
    execFileSync(
      'ffmpeg',
      ['-y', '-i', outMp4, '-ss', '1', '-vframes', '1', '-q:v', q, outPoster],
      { stdio: 'ignore' }
    );
    if (fs.statSync(outPoster).size > 15 * 1024) {
      break;
    }
  }

  const mp4Size = fs.statSync(outMp4).size;
  const posterSize = fs.statSync(outPoster).size;
  if (mp4Size > 900 * 1024 || mp4Size <= 50 * 1024) {
    throw new Error(`MP4 size out of bounds for ${outMp4}: ${mp4Size} bytes`);
  }
  if (posterSize <= 15 * 1024) {
    throw new Error(`Poster size too small for ${outPoster}: ${posterSize} bytes`);
  }
  return { mp4Size, posterSize };
}

async function resolveOpenverseUrl(spec, queryCache) {
  if (queryCache.has(spec.query)) {
    const cached = queryCache.get(spec.query);
    const hit = cached.find((item) => item.id === spec.targetId);
    if (hit?.url) return hit.url;
  } else {
    try {
      const apiUrl = `https://api.openverse.org/v1/images/?q=${encodeURIComponent(
        spec.query
      )}&license_type=commercial&extension=jpg&page_size=12`;
      const res = await fetch(apiUrl, { headers: { 'User-Agent': USER_AGENT } });
      if (res.ok) {
        const json = await res.json();
        const results = Array.isArray(json.results) ? json.results : [];
        queryCache.set(spec.query, results);
        const hit = results.find(
          (item) => item.id === spec.targetId && item.width >= 800 && item.height >= 450
        );
        if (hit?.url) return hit.url;
      }
    } catch {
      // Fall back to curated verified Openverse URL below
    }
  }
  return spec.fallbackUrl;
}

function optimizePhotoFromInput(inputPath, outPhoto, ss) {
  const attempts = [
    { scale: "scale='min(960,iw)':-2", q: '4' },
    { scale: "scale='min(960,iw)':-2", q: '6' },
    { scale: "scale='min(840,iw)':-2", q: '7' },
    { scale: "scale='min(760,iw)':-2", q: '8' },
  ];

  for (const attempt of attempts) {
    const args = ['-y'];
    if (ss) args.push('-ss', ss);
    args.push('-i', inputPath);
    if (ss) args.push('-vframes', '1');
    args.push('-vf', attempt.scale, '-q:v', attempt.q, outPhoto);
    execFileSync('ffmpeg', args, { stdio: 'ignore' });
    const size = fs.statSync(outPhoto).size;
    if (size > 15 * 1024 && size <= 180 * 1024) {
      return size;
    }
  }

  // Handle ultra-small edge case by improving JPEG quality
  const args = ['-y'];
  if (ss) args.push('-ss', ss);
  args.push('-i', inputPath);
  if (ss) args.push('-vframes', '1');
  args.push('-vf', "scale='min(960,iw)':-2", '-q:v', '2', outPhoto);
  execFileSync('ffmpeg', args, { stdio: 'ignore' });
  const finalSize = fs.statSync(outPhoto).size;
  if (finalSize <= 15 * 1024 || finalSize > 180 * 1024) {
    throw new Error(`Photo size out of bounds for ${outPhoto}: ${finalSize} bytes`);
  }
  return finalSize;
}

function cleanupScratch() {
  if (fs.existsSync(SCRATCH_DIR)) {
    fs.rmSync(SCRATCH_DIR, { recursive: true, force: true });
    console.log(`Cleaned up scratch directory: ${SCRATCH_DIR}`);
  }
}

async function main() {
  ensureDirs();
  await discoverMixkitIds();

  console.log('\n--- Transcoding 7 B-Roll Video Loops & Posters ---');
  for (const spec of BROLL_SPECS) {
    const rawMp4 = await downloadMixkitClip(spec.mixkitId);
    const outMp4 = path.join(BROLL_DIR, `${spec.key}.mp4`);
    const outPoster = path.join(POSTERS_DIR, `${spec.key}.jpg`);
    const { mp4Size, posterSize } = transcodeBrollLoop(rawMp4, outMp4, outPoster);
    console.log(
      `[OK] broll/${spec.key}.mp4 (${Math.round(mp4Size / 1024)} KB) + posters/${spec.key}.jpg (${Math.round(
        posterSize / 1024
      )} KB)`
    );
  }

  console.log('\n--- Downloading & Optimizing 12 Editorial Photos ---');
  const queryCache = new Map();
  for (const spec of PHOTO_SPECS) {
    const outPhoto = path.join(PHOTOS_DIR, `${spec.key}.jpg`);
    let size;
    if (spec.kind === 'openverse') {
      const imgUrl = await resolveOpenverseUrl(spec, queryCache);
      const rawImg = path.join(SCRATCH_DIR, `ov-${spec.key}.jpg`);
      await downloadFile(imgUrl, rawImg);
      size = optimizePhotoFromInput(rawImg, outPhoto, null);
    } else {
      const rawMp4 = await downloadMixkitClip(spec.mixkitId);
      size = optimizePhotoFromInput(rawMp4, outPhoto, spec.timestamp);
    }
    console.log(`[OK] photos/${spec.key}.jpg (${Math.round(size / 1024)} KB) [${spec.credit}]`);
  }

  if (!process.argv.includes('--keep-raw')) {
    cleanupScratch();
  }
  console.log('\nAll media assets generated and verified successfully.');
}

main().catch((err) => {
  console.error('[ERROR]', err);
  process.exitCode = 1;
});
