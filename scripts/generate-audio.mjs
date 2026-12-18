import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const execFileAsync = promisify(execFile);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const AUDIO_OUT_DIR = path.join(ROOT_DIR, 'public', 'media', 'audio');
const SCRATCH_DIR = 'D:\\AntigravityStorage\\scratch\\abi-ummi-tts';
const EDGE_TTS_BIN =
  'C:\\Users\\sklei\\AppData\\Local\\hermes\\hermes-agent\\venv\\Scripts\\edge-tts.exe';
const CONCURRENCY = 3;
const MIN_BYTES = 8 * 1024;

const GEMINI_TTS_MODEL = 'gemini-2.5-flash-preview-tts';
const GEMINI38_TTS_MODEL = 'gemini-3.8-flash-tts';
const GEMINI_VOICE = 'Sadaltager';
const GEMINI_MIN_BYTES = 15 * 1024;
const GEMINI_MANIFEST_PATH = path.join(SCRATCH_DIR, 'sadaltager-manifest.json');
const GEMINI_PACING_MS = 3500;

const GEMINI38_STYLE = {
  bm: 'Warm, unhurried, heartfelt Malaysian (Kuala Lumpur) parenting mentor speaking standard conversational KL Malay (Malaysian Malay, strictly NOT Indonesian) calmly with a close friend, gentle natural micro-pauses, soft compassionate cadence, dry close-mic studio vocal, zero background music, never upbeat or preachy.',
  en: 'Warm, unhurried, compassionate parenting mentor speaking calmly with a close friend, gentle natural micro-pauses, soft grounded cadence, dry close-mic studio vocal, zero background music, never upbeat or preachy.',
};

const GEMINI_STYLE_PREFIX = {
  bm: 'Dry close-mic studio vocal ONLY, strictly ZERO background music, ZERO ambient sound, ZERO room hum. Speak as a warm, unhurried, heartfelt Malaysian (Kuala Lumpur) parenting mentor sharing practical wisdom calmly with a close friend (santai dan sopan, standard conversational KL Malay without regional dialect), gentle natural micro-pauses, soft compassionate cadence, never upbeat, never radio broadcaster, never preachy. Speak ONLY the exact text provided with zero added greetings or extra words:',
  en: 'Dry close-mic studio vocal ONLY, strictly ZERO background music, ZERO ambient sound, ZERO room hum. Speak as a warm, unhurried, compassionate parenting mentor sharing practical wisdom calmly with a close friend, gentle natural micro-pauses, soft grounded cadence, never upbeat, never radio broadcaster, never preachy. Speak ONLY the exact text provided with zero added greetings or extra words:',
};

const VOICES = {
  en: 'en-US-AriaNeural',
  bm: 'ms-MY-YasminNeural',
};

const TOP_PLAYBOOK_IDS = [
  'tantrums-meltdowns',
  'sleep-exhaustion',
  'discipline-without-yelling',
  'substance-vape-addiction',
  'bullying-aggressor-and-victim',
  'repairing-after-losing-temper',
];

function loadTsModule(relPath) {
  const fullPath = path.join(ROOT_DIR, relPath);
  const source = fs.readFileSync(fullPath, 'utf8');
  const transpiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  });
  const mod = { exports: {} };
  const context = {
    module: mod,
    exports: mod.exports,
  };
  vm.runInNewContext(transpiled.outputText, context, { filename: fullPath });
  return mod.exports;
}

function cleanSpeechText(raw, lang) {
  let text = String(raw ?? '')
    .replace(/\r?\n+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (lang === 'bm') {
    text = text
      .replace(/\bSAW\b/g, 'sallallahu alayhi wasallam')
      .replace(/\bAS\b/g, 'alayhis salam')
      .replace(/Ibu\/Ayah/gi, 'Ibu dan Ayah')
      .replace(/Ayah\/Ibu/gi, 'Ayah dan Ibu')
      .replace(/Ibu atau Ayah/gi, 'Ibu atau Ayah')
      .replace(/Al-Quran/gi, 'Al-Quran')
      .replace(/Qur'an/gi, 'Quran')
      .replace(/Du'a/gi, 'Doa');
  } else {
    text = text
      .replace(/\bSAW\b/g, 'peace be upon him')
      .replace(/\bAS\b/g, 'peace be upon him')
      .replace(/Qur'an/gi, 'Quran')
      .replace(/Du'a/gi, 'Dua');
  }

  // Smooth slashes and parentheses for natural spoken cadence
  text = text
    .replace(/\s*\/\s*/g, lang === 'bm' ? ' atau ' : ' or ')
    .replace(/[()]/g, ', ')
    .replace(/\s*,\s*,+/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();

  return text;
}

function buildTrackScripts() {
  const { CURRICULUM_MODULES } = loadTsModule('src/data/curriculum.ts');
  const { SACRED_WISDOM } = loadTsModule('src/data/sacredWisdom.ts');
  const { CRISIS_PLAYBOOKS } = loadTsModule('src/data/playbooks.ts');
  const { ABI_UMMI_GUIDE } = loadTsModule('src/data/abiUmmi.ts');

  const tracks = [];

  // 1. Family Brief (60-90s welcome brief summarizing the 3 pillars + nervous system safety)
  tracks.push({
    id: 'family-brief',
    en: [
      'Assalamu alaykum, and a warm welcome to Nurtura Atlas.',
      'Take one slow, steady breath before anything else today. Remember this foundational truth: your child borrows your nervous system before they can regulate their own. When you pause for sixty seconds to soften your shoulders and lengthen your exhale, you shift the emotional weather of the entire home.',
      'This atlas brings together three complementary pillars.',
      'First, Behavioral and Brain Science: understanding how a child’s developing prefrontal cortex works during meltdowns, sleep exhaustion, and lagging skills, so you see a child having a hard time rather than giving you a hard time.',
      'Second, Practical Daily Wisdom: real word-for-word scripts, calm boundaries without yelling, and prepared home rhythms that turn daily friction into cooperation.',
      'Third, Sacred and Prophetic Wisdom: timeless guidance from the Quran and the Prophet’s tender mercy, reminding us that gentleness keeps hearts close while harshness scatters them.',
      'You do not have to be a perfect parent. Start with one small step today, repair honestly when you stumble, and trust that warm consistency changes generations.',
    ].join(' '),
    bm: [
      'Assalamualaikum, dan selamat datang ke Nurtura Atlas.',
      'Ambil satu nafas yang tenang dan perlahan sebelum memulakan apa-apa hari ini. Ingatlah asas terpenting ini: anak meminjam ketenangan sistem saraf anda sebelum mereka mampu mengawal diri sendiri. Apabila anda berhenti sejenak selama enam puluh saat untuk mengendurkan bahu dan menghembuskan nafas panjang, anda sebenarnya sedang menenangkan cuaca emosi seluruh rumah tangga.',
      'Atlas ini menghimpunkan tiga tonggak ilmu yang saling melengkapi.',
      'Pertama, Sains Tingkah Laku dan Perkembangan Otak: memahami bagaimana otak anak berfungsi ketika ledakan emosi, keletihan tidur, dan kemahiran yang belum matang, agar kita melihat anak yang sedang melalui waktu sukar, bukan sengaja menyusahkan kita.',
      'Kedua, Kebijaksanaan Praktikal Harian: skrip ayat sebenar, sempadan tegas tanpa menjerit, serta ritma rumah yang teratur untuk menukar geseran harian kepada kerjasama.',
      'Ketiga, Hikmah Wahyu dan Teladan Nabawi: panduan al-Quran dan kelembutan Rasulullah yang membuktikan kasih sayang merapatkan hati manakala kekerasan menjauhkan jiwa.',
      'Anda tidak perlu menjadi ibu atau ayah yang sempurna. Mulakan dengan satu langkah kecil hari ini, perbaiki hubungan dengan jujur apabila tersilap, dan yakinlah ketenangan yang konsisten mampu mengubah generasi.',
    ].join(' '),
  });

  // 2. All 7 Curriculum Modules
  for (const mod of CURRICULUM_MODULES) {
    const id = `curriculum-module-${mod.id}`;
    tracks.push({
      id,
      en: cleanSpeechText(
        [
          `Step ${mod.stepNumber}: ${mod.title.en}.`,
          `New understanding: ${mod.newUnderstanding.en}`,
          `Practical steps: ${mod.actionSteps.map((s) => s.en).join(' ')}`,
          mod.universalReflection.en,
        ].join(' '),
        'en'
      ),
      bm: cleanSpeechText(
        [
          `Langkah ${mod.stepNumber}: ${mod.title.bm}.`,
          `Pemahaman baharu: ${mod.newUnderstanding.bm}`,
          `Langkah tindakan: ${mod.actionSteps.map((s) => s.bm).join(' ')}`,
          mod.universalReflection.bm,
        ].join(' '),
        'bm'
      ),
    });
  }

  // 3. All 13 Sacred Wisdom items
  for (const item of SACRED_WISDOM) {
    const id = `wisdom-audio-${item.id}`;
    tracks.push({
      id,
      en: cleanSpeechText(
        [
          `${item.title.en}. ${item.sourceRef.en}.`,
          item.translation.en,
          item.universalReflection.en,
          item.scienceBridge.en,
        ].join(' '),
        'en'
      ),
      bm: cleanSpeechText(
        [
          `${item.title.bm}. ${item.sourceRef.bm}.`,
          item.translation.bm,
          item.universalReflection.bm,
          item.scienceBridge.bm,
        ].join(' '),
        'bm'
      ),
    });
  }

  // 4. Top 6 High-Impact Playbooks
  for (const pbId of TOP_PLAYBOOK_IDS) {
    const pb = CRISIS_PLAYBOOKS.find((p) => p.id === pbId);
    if (!pb) {
      throw new Error(`Missing expected playbook id: ${pbId}`);
    }
    const primaryScript = pb.scripts[0];
    tracks.push({
      id: `playbook-${pb.id}`,
      en: cleanSpeechText(
        [
          `${pb.title.en}.`,
          pb.urgencyNote.en,
          `Step one, regulate yourself first: ${pb.step1RegulateParent.en}`,
          primaryScript ? `Try saying calmly: ${primaryScript.trySaying.en}` : '',
        ].join(' '),
        'en'
      ),
      bm: cleanSpeechText(
        [
          `${pb.title.bm}.`,
          pb.urgencyNote.bm,
          `Langkah pertama, tenangkan diri anda dahulu: ${pb.step1RegulateParent.bm}`,
          primaryScript ? `Cuba ucapkan dengan tenang: ${primaryScript.trySaying.bm}` : '',
        ].join(' '),
        'bm'
      ),
    });
  }

  // 5. All 3 Single-Parent Tracks
  for (const sp of ABI_UMMI_GUIDE.singleParentGuide.tracks) {
    const id = `single-parent-${sp.id}`;
    const firstTwo = sp.keyPrinciples.slice(0, 2);
    tracks.push({
      id,
      en: cleanSpeechText(
        [
          `${sp.title.en}.`,
          sp.realityCheck.en,
          firstTwo.map((p) => p.en).join(' '),
        ].join(' '),
        'en'
      ),
      bm: cleanSpeechText(
        [
          `${sp.title.bm}.`,
          sp.realityCheck.bm,
          firstTwo.map((p) => p.bm).join(' '),
        ].join(' '),
        'bm'
      ),
    });
  }

  return tracks;
}

async function generateOne(job) {
  const { trackId, lang, text } = job;
  const txtPath = path.join(SCRATCH_DIR, `${trackId}-${lang}.txt`);
  const rawMp3Path = path.join(SCRATCH_DIR, `${trackId}-${lang}-raw.mp3`);
  const outMp3Path = path.join(AUDIO_OUT_DIR, `${trackId}-${lang}.mp3`);

  if (fs.existsSync(outMp3Path)) {
    const existing = fs.statSync(outMp3Path);
    if (existing.size > MIN_BYTES) {
      return { trackId, lang, size: existing.size, outMp3Path, skipped: true };
    }
  }

  fs.writeFileSync(txtPath, text, 'utf8');

  let lastErr = null;
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      await execFileAsync(
        EDGE_TTS_BIN,
        ['--voice', VOICES[lang], '--file', txtPath, '--write-media', rawMp3Path],
        { timeout: 60000, windowsHide: true }
      );

      await execFileAsync(
        'ffmpeg',
        [
          '-y',
          '-loglevel',
          'error',
          '-i',
          rawMp3Path,
          '-c:a',
          'libmp3lame',
          '-b:a',
          '48k',
          '-ac',
          '1',
          '-ar',
          '24000',
          outMp3Path,
        ],
        { timeout: 30000, windowsHide: true }
      );

      const stat = fs.statSync(outMp3Path);
      if (stat.size <= MIN_BYTES) {
        throw new Error(`Generated MP3 too small (${stat.size} bytes): ${outMp3Path}`);
      }
      return { trackId, lang, size: stat.size, outMp3Path };
    } catch (err) {
      lastErr = err;
      if (attempt < 2) {
        await new Promise((r) => setTimeout(r, 1200));
      }
    }
  }
  throw new Error(
    `Failed ${trackId} (${lang}) after 2 attempts: ${lastErr?.message ?? lastErr}`
  );
}

async function runPool(jobs, concurrency) {
  const results = [];
  let cursor = 0;

  async function worker() {
    while (true) {
      const idx = cursor++;
      if (idx >= jobs.length) break;
      const job = jobs[idx];
      const res = await generateOne(job);
      results.push(res);
      if (results.length % 10 === 0 || results.length === jobs.length) {
        console.log(
          `[audio] Progress: ${results.length}/${jobs.length} (latest: ${res.trackId}-${res.lang}.mp3, ${(res.size / 1024).toFixed(1)} KB)`
        );
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  return results;
}

function parseCliArgs(argv) {
  const opts = {
    engine: 'edge-tts',
    model: '',
    lang: 'all',
    only: '',
    force: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--engine') opts.engine = (argv[++i] ?? 'edge-tts').toLowerCase();
    else if (a === '--model') opts.model = argv[++i] ?? '';
    else if (a === '--lang') opts.lang = (argv[++i] ?? 'all').toLowerCase();
    else if (a === '--only') opts.only = argv[++i] ?? '';
    else if (a === '--force') opts.force = true;
  }
  return opts;
}

function loadGeminiApiKey() {
  for (const envName of ['.env.local', '.env']) {
    const envPath = path.join(ROOT_DIR, envName);
    if (fs.existsSync(envPath)) {
      const raw = fs.readFileSync(envPath, 'utf8');
      for (const line of raw.split(/\r?\n/)) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;
        const m = trimmed.match(/^(?:GEMINI_API_KEY|GOOGLE_API_KEY)\s*=\s*(.+)$/);
        if (m) {
          const val = m[1].trim().replace(/^["']|["']$/g, '').trim();
          if (val) return val;
        }
      }
    }
  }
  return process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '';
}

function loadGeminiManifest() {
  if (!fs.existsSync(GEMINI_MANIFEST_PATH)) return {};
  try {
    return JSON.parse(fs.readFileSync(GEMINI_MANIFEST_PATH, 'utf8'));
  } catch {
    return {};
  }
}

function saveGeminiManifest(manifest) {
  fs.mkdirSync(path.dirname(GEMINI_MANIFEST_PATH), { recursive: true });
  fs.writeFileSync(GEMINI_MANIFEST_PATH, JSON.stringify(manifest, null, 2), 'utf8');
}

async function probeDurationSec(filePath) {
  const { stdout } = await execFileAsync(
    'ffprobe',
    ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', filePath],
    { encoding: 'utf8', timeout: 15000, windowsHide: true }
  );
  return Number.parseFloat(stdout.trim());
}

async function callGeminiSadaltager({ apiKey, lang, text }) {
  const prefix = GEMINI_STYLE_PREFIX[lang] ?? GEMINI_STYLE_PREFIX.bm;
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_TTS_MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const body = {
    contents: [{ parts: [{ text: `${prefix} ${text}` }] }],
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: GEMINI_VOICE },
        },
      },
    },
  };

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const raw = await res.text();
  if (!res.ok) {
    const err = new Error(`HTTP ${res.status} from ${GEMINI_TTS_MODEL}: ${raw.slice(0, 400)}`);
    err.status = res.status;
    err.rawBody = raw;
    throw err;
  }

  const json = JSON.parse(raw);
  const parts = json?.candidates?.[0]?.content?.parts || [];
  const audioPart = parts.find((p) => p?.inlineData?.data);
  if (!audioPart) {
    throw new Error(`No inline audio returned from ${GEMINI_TTS_MODEL}: ${raw.slice(0, 300)}`);
  }

  return {
    mimeType: audioPart.inlineData.mimeType || 'audio/L16;codec=pcm;rate=24000',
    buffer: Buffer.from(audioPart.inlineData.data, 'base64'),
  };
}

async function callGemini38Sadaltager({ apiKey, model, lang, text }) {
  const style = GEMINI38_STYLE[lang] ?? GEMINI38_STYLE.bm;
  const endpoint = 'https://generativelanguage.googleapis.com/v1beta/interactions';
  const body = {
    model,
    input: [
      {
        type: 'user_input',
        content: [
          {
            type: 'text',
            text,
            annotations: [{ type: 'speech_metadata', style }],
          },
        ],
      },
    ],
    response_format: { type: 'audio' },
    generation_config: {
      speech_config: [{ voice: GEMINI_VOICE }],
    },
  };

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
    },
    body: JSON.stringify(body),
  });
  const raw = await res.text();
  if (!res.ok) {
    const err = new Error(`HTTP ${res.status} from ${model}: ${raw.slice(0, 400)}`);
    err.status = res.status;
    err.rawBody = raw;
    throw err;
  }

  const json = JSON.parse(raw);
  let audioBlock = null;
  if (Array.isArray(json?.steps)) {
    for (const step of json.steps) {
      if (step?.type !== 'model_output' || !Array.isArray(step.content)) continue;
      for (const item of step.content) {
        if (item?.type === 'audio' && item?.data) {
          audioBlock = item;
        }
      }
    }
  }
  if (!audioBlock && json?.output_audio?.data) {
    audioBlock = json.output_audio;
  }
  if (!audioBlock && Array.isArray(json?.outputs)) {
    for (const item of json.outputs) {
      if (item?.type === 'audio' && item?.data) {
        audioBlock = item;
      }
    }
  }
  if (!audioBlock?.data) {
    throw new Error(`No audio output returned from ${model}: ${raw.slice(0, 350)}`);
  }

  return {
    mimeType: audioBlock.mime_type || audioBlock.mimeType || 'audio/wav',
    buffer: Buffer.from(audioBlock.data, 'base64'),
  };
}

function isHardDailyQuotaError(err) {
  const msg = `${err?.message ?? ''} ${err?.rawBody ?? ''}`;
  return /PerDay|daily|GenerateRequestsPerDay/i.test(msg);
}

async function generateOneGemini(job, apiKey, manifest, { force, engine, model }) {
  const { trackId, lang, text } = job;
  const key = `${trackId}-${lang}`;
  const outMp3Path = path.join(AUDIO_OUT_DIR, `${key}.mp3`);

  if (!force && manifest[key]?.voice === GEMINI_VOICE && fs.existsSync(outMp3Path)) {
    const existing = fs.statSync(outMp3Path);
    if (existing.size > GEMINI_MIN_BYTES) {
      return { trackId, lang, size: existing.size, outMp3Path, skipped: true };
    }
  }

  const tmpRawPcm = path.join(SCRATCH_DIR, `${key}-raw.pcm`);
  const tmpRawWav = path.join(SCRATCH_DIR, `${key}-raw.wav`);
  const tmpMp3 = path.join(SCRATCH_DIR, `${key}-tmp.mp3`);
  const waitDelays = [15000, 35000];
  let lastErr = null;

  for (let attempt = 1; attempt <= 3; attempt++) {
    let rawPath = tmpRawWav;
    try {
      const { mimeType, buffer } =
        engine === 'gemini38'
          ? await callGemini38Sadaltager({ apiKey, model, lang, text })
          : await callGeminiSadaltager({ apiKey, lang, text });
      const lowerMime = String(mimeType).toLowerCase();
      const isPcm = lowerMime.includes('l16') || lowerMime.includes('pcm');
      const rateMatch = lowerMime.match(/rate=(\d+)/);
      const sampleRate = rateMatch ? rateMatch[1] : '24000';

      rawPath = isPcm ? tmpRawPcm : tmpRawWav;
      fs.writeFileSync(rawPath, buffer);

      const inputArgs = isPcm
        ? ['-f', 's16le', '-ar', sampleRate, '-ac', '1', '-i', rawPath]
        : ['-i', rawPath];

      const filter = [
        'silenceremove=start_periods=1:start_duration=0:start_threshold=-50dB',
        'areverse',
        'silenceremove=start_periods=1:start_duration=0:start_threshold=-50dB',
        'areverse',
        'apad=pad_dur=0.06',
        'loudnorm=I=-16:TP=-1.5:LRA=11',
      ].join(',');

      await execFileAsync(
        'ffmpeg',
        [
          '-y',
          '-loglevel',
          'error',
          ...inputArgs,
          '-af',
          filter,
          '-c:a',
          'libmp3lame',
          '-b:a',
          '64k',
          '-ac',
          '1',
          '-ar',
          '24000',
          tmpMp3,
        ],
        { timeout: 45000, windowsHide: true }
      );

      const stat = fs.statSync(tmpMp3);
      const durationSec = await probeDurationSec(tmpMp3);
      if (stat.size <= GEMINI_MIN_BYTES || !Number.isFinite(durationSec) || durationSec <= 5 || durationSec >= 240) {
        throw new Error(`Invalid Sadaltager MP3 (${stat.size} bytes, ${durationSec}s)`);
      }

      try {
        fs.renameSync(tmpMp3, outMp3Path);
      } catch (moveErr) {
        if (moveErr?.code === 'EXDEV') {
          fs.copyFileSync(tmpMp3, outMp3Path);
          fs.rmSync(tmpMp3, { force: true });
        } else {
          throw moveErr;
        }
      }
      fs.rmSync(rawPath, { force: true });

      manifest[key] = {
        voice: GEMINI_VOICE,
        model,
        bytes: stat.size,
        durationSec: Number(durationSec.toFixed(2)),
        updatedAt: new Date().toISOString(),
      };
      saveGeminiManifest(manifest);

      return { trackId, lang, size: stat.size, durationSec, outMp3Path };
    } catch (err) {
      lastErr = err;
      fs.rmSync(rawPath, { force: true });
      fs.rmSync(tmpRawPcm, { force: true });
      fs.rmSync(tmpRawWav, { force: true });
      fs.rmSync(tmpMp3, { force: true });
      if (isHardDailyQuotaError(err)) {
        err.hardQuota = true;
        throw err;
      }
      const status = err?.status ?? 0;
      if (attempt <= 2 && (status === 429 || status === 500 || status === 503 || status === 0)) {
        const delay = waitDelays[attempt - 1];
        console.warn(`[audio] Retry ${attempt}/2 for ${key} in ${delay / 1000}s (${err.message.slice(0, 120)})`);
        await new Promise((r) => setTimeout(r, delay));
        continue;
      }
      throw err;
    }
  }
  throw lastErr;
}

function getPriorityRank(trackId) {
  if (trackId === 'family-brief') return 0;
  if (trackId.startsWith('curriculum-module-')) return 1;
  if (trackId.startsWith('playbook-')) return 2;
  if (trackId.startsWith('single-parent-')) return 3;
  return 4; // wisdom-audio-*
}

async function main() {
  const opts = parseCliArgs(process.argv.slice(2));
  fs.mkdirSync(AUDIO_OUT_DIR, { recursive: true });
  fs.mkdirSync(SCRATCH_DIR, { recursive: true });

  let tracks = buildTrackScripts();
  if (opts.only) {
    tracks = tracks.filter((t) => t.id === opts.only);
    if (!tracks.length) {
      throw new Error(`No track matched --only "${opts.only}"`);
    }
  }

  if (opts.engine === 'gemini' || opts.engine === 'gemini38') {
    const apiKey = loadGeminiApiKey();
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY not found in .env.local, .env, or process.env');
    }

    const activeModel =
      opts.model || (opts.engine === 'gemini38' ? GEMINI38_TTS_MODEL : GEMINI_TTS_MODEL);
    const sortedTracks = [...tracks].sort((a, b) => getPriorityRank(a.id) - getPriorityRank(b.id));
    const langs = opts.lang === 'all' ? ['bm', 'en'] : [opts.lang];
    const jobs = [];
    for (const t of sortedTracks) {
      for (const l of langs) {
        jobs.push({ trackId: t.id, lang: l, text: t[l] });
      }
    }

    console.log(
      `[audio] Gemini TTS (${activeModel} / ${GEMINI_VOICE}) starting ${jobs.length} job(s) sequentially...`
    );

    const manifest = loadGeminiManifest();
    const results = [];
    for (let i = 0; i < jobs.length; i++) {
      const job = jobs[i];
      try {
        const res = await generateOneGemini(job, apiKey, manifest, {
          force: opts.force,
          engine: opts.engine,
          model: activeModel,
        });
        results.push(res);
        const tag = res.skipped ? 'SKIP(cached)' : `${res.durationSec?.toFixed(1)}s`;
        console.log(
          `[audio] (${i + 1}/${jobs.length}) ${res.trackId}-${res.lang}.mp3 -> ${(res.size / 1024).toFixed(1)} KB [${tag}]`
        );
        if (!res.skipped && i + 1 < jobs.length) {
          await new Promise((r) => setTimeout(r, GEMINI_PACING_MS));
        }
      } catch (err) {
        if (err.hardQuota) {
          console.error(
            `[audio] Daily quota limit reached after ${results.length}/${jobs.length} tracks. Existing non-upgraded MP3s remain intact.`
          );
          process.exitCode = 2;
          return;
        }
        throw err;
      }
    }

    const totalBytes = results.reduce((sum, r) => sum + r.size, 0);
    console.log(
      `[audio] SUCCESS (Gemini ${GEMINI_VOICE}): ${results.length}/${jobs.length} tracks verified (${(totalBytes / (1024 * 1024)).toFixed(2)} MB).`
    );
    return;
  }

  if (!fs.existsSync(EDGE_TTS_BIN)) {
    throw new Error(`edge-tts binary not found at ${EDGE_TTS_BIN}`);
  }

  console.log(`[audio] Prepared ${tracks.length} tracks (${tracks.length * 2} MP3 files).`);

  const langs = opts.lang === 'all' ? ['en', 'bm'] : [opts.lang];
  const jobs = [];
  for (const t of tracks) {
    for (const l of langs) {
      jobs.push({ trackId: t.id, lang: l, text: t[l] });
    }
  }

  try {
    const results = await runPool(jobs, CONCURRENCY);
    const totalBytes = results.reduce((sum, r) => sum + r.size, 0);
    const minBytes = Math.min(...results.map((r) => r.size));
    const maxBytes = Math.max(...results.map((r) => r.size));

    console.log(
      `[audio] SUCCESS: ${results.length} MP3s generated in ${AUDIO_OUT_DIR}. ` +
        `Min ${(minBytes / 1024).toFixed(1)} KB, Max ${(maxBytes / 1024).toFixed(1)} KB, ` +
        `Total ${(totalBytes / (1024 * 1024)).toFixed(2)} MB.`
    );
  } finally {
    fs.rmSync(SCRATCH_DIR, { recursive: true, force: true });
    console.log(`[audio] Cleaned scratch directory: ${SCRATCH_DIR}`);
  }
}

main().catch((err) => {
  console.error('[audio] Fatal error:', err);
  process.exit(1);
});
