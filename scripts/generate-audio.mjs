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

async function main() {
  if (!fs.existsSync(EDGE_TTS_BIN)) {
    throw new Error(`edge-tts binary not found at ${EDGE_TTS_BIN}`);
  }

  fs.mkdirSync(AUDIO_OUT_DIR, { recursive: true });
  fs.mkdirSync(SCRATCH_DIR, { recursive: true });

  const tracks = buildTrackScripts();
  console.log(`[audio] Prepared ${tracks.length} tracks (${tracks.length * 2} MP3 files).`);

  const jobs = [];
  for (const t of tracks) {
    jobs.push({ trackId: t.id, lang: 'en', text: t.en });
    jobs.push({ trackId: t.id, lang: 'bm', text: t.bm });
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
