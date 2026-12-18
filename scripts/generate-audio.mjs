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
const EDGE_TMP_DIR = path.join(SCRATCH_DIR, 'edge-tmp');
const EDGE_TTS_BIN =
  'C:\\Users\\sklei\\AppData\\Local\\hermes\\hermes-agent\\venv\\Scripts\\edge-tts.exe';
const CONCURRENCY = 5;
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

const tsModuleCache = new Map();

function resolveRelativeTsFile(fromFile, specifier) {
  const base = path.resolve(path.dirname(fromFile), specifier);
  const candidates = [
    base,
    `${base}.ts`,
    `${base}.tsx`,
    path.join(base, 'index.ts'),
    path.join(base, 'index.tsx'),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return candidate;
    }
  }
  return null;
}

function loadTsModuleAbs(fullPath) {
  const normalized = path.resolve(fullPath);
  if (tsModuleCache.has(normalized)) {
    return tsModuleCache.get(normalized);
  }
  const source = fs.readFileSync(normalized, 'utf8');
  const transpiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
  });
  const mod = { exports: {} };
  tsModuleCache.set(normalized, mod.exports);

  const localRequire = (specifier) => {
    if (typeof specifier !== 'string') return {};
    if (!specifier.startsWith('./') && !specifier.startsWith('../')) {
      return {};
    }
    const resolved = resolveRelativeTsFile(normalized, specifier);
    if (!resolved) {
      return {};
    }
    if (resolved.endsWith('.json')) {
      return JSON.parse(fs.readFileSync(resolved, 'utf8'));
    }
    if (resolved.endsWith('.ts') || resolved.endsWith('.tsx')) {
      return loadTsModuleAbs(resolved);
    }
    return {};
  };

  const context = {
    module: mod,
    exports: mod.exports,
    require: localRequire,
    __filename: normalized,
    __dirname: path.dirname(normalized),
  };
  vm.runInNewContext(transpiled.outputText, context, { filename: normalized });
  tsModuleCache.set(normalized, mod.exports);
  return mod.exports;
}

function loadTsModule(relPath) {
  return loadTsModuleAbs(path.join(ROOT_DIR, relPath));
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

export function buildTrackScripts() {
  const { CURRICULUM_MODULES } = loadTsModule('src/data/curriculum.ts');
  const { SACRED_WISDOM } = loadTsModule('src/data/sacredWisdom.ts');
  const { CRISIS_PLAYBOOKS } = loadTsModule('src/data/playbooks.ts');
  const { ABI_UMMI_GUIDE } = loadTsModule('src/data/abiUmmi.ts');
  const { AGE_STAGES } = loadTsModule('src/data/stages.ts');
  const { ALL_BOOKS } = loadTsModule('src/data/books/index.ts');
  const {
    BRAIN_STATE_ZONES,
    SCENARIO_DILEMMAS,
    SCRIPT_TRANSLATIONS,
    TARBIYAH_WEDGES,
  } = loadTsModule('src/data/interactiveLabs.ts');
  const {
    LOVE_PATHWAYS,
    SEX_ED_STAGES,
    NEUROBIOLOGY_THINKERS,
  } = loadTsModule('src/data/neurobiologyLove.ts');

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

  // 4. All 18 Playbooks (preserving exact scripts for the original 6)
  for (const pb of CRISIS_PLAYBOOKS) {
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

  // 6. All 6 Age Stages (Kompas Usia)
  for (const stage of AGE_STAGES) {
    const firstScript = stage.keyScripts[0];
    tracks.push({
      id: `stage-audio-${stage.id}`,
      en: cleanSpeechText(
        [
          `${stage.title.en}. ${stage.headline.en}`,
          stage.brainAndSoulState.en,
          `Primary developmental task: ${stage.primaryDevelopmentalTask.en}`,
          firstScript
            ? `${firstScript.situation.en} Try saying: ${firstScript.trySaying.en}`
            : '',
        ].join(' '),
        'en'
      ),
      bm: cleanSpeechText(
        [
          `${stage.title.bm}. ${stage.headline.bm}`,
          stage.brainAndSoulState.bm,
          `Tugasan perkembangan utama: ${stage.primaryDevelopmentalTask.bm}`,
          firstScript
            ? `${firstScript.situation.bm} Cuba ucapkan: ${firstScript.trySaying.bm}`
            : '',
        ].join(' '),
        'bm'
      ),
    });
  }

  // 7. All 50 Books
  for (const book of ALL_BOOKS) {
    const topFrameworks = (book.signatureFrameworks || []).slice(0, 2);
    const firstScript = (book.inTheMomentScripts || [])[0];
    tracks.push({
      id: `book-audio-${book.number}`,
      en: cleanSpeechText(
        [
          `Book ${book.number}: ${book.title}.`,
          book.oneLineEssence.en,
          book.coreThesis.en,
          ...topFrameworks.map(
            (fw) => `${fw.name}. ${fw.summary.en} At home: ${fw.howToApply.en}`
          ),
          firstScript
            ? `${firstScript.situation.en} Try saying: ${firstScript.trySaying.en} ${firstScript.whyItWorks.en}`
            : '',
        ].join(' '),
        'en'
      ),
      bm: cleanSpeechText(
        [
          `Buku ${book.number}: ${book.title}.`,
          book.oneLineEssence.bm,
          book.coreThesis.bm,
          ...topFrameworks.map(
            (fw) => `${fw.name}. ${fw.summary.bm} Di rumah: ${fw.howToApply.bm}`
          ),
          firstScript
            ? `${firstScript.situation.bm} Cuba ucapkan: ${firstScript.trySaying.bm} ${firstScript.whyItWorks.bm}`
            : '',
        ].join(' '),
        'bm'
      ),
    });
  }

  // 8. All 4 Brain State Zones
  for (const zone of BRAIN_STATE_ZONES) {
    tracks.push({
      id: `brain-zone-${zone.id}`,
      en: cleanSpeechText(
        [
          `${zone.stateName.en}. ${zone.brainLabel.en}.`,
          zone.explanation.en,
          zone.canReasonLabel.en,
          zone.sunnahParallel.en,
          `Words to try right now: ${zone.trySaying.en}`,
        ].join(' '),
        'en'
      ),
      bm: cleanSpeechText(
        [
          `${zone.stateName.bm}. ${zone.brainLabel.bm}.`,
          zone.explanation.bm,
          zone.canReasonLabel.bm,
          zone.sunnahParallel.bm,
          `Skrip untuk diucapkan sekarang: ${zone.trySaying.bm}`,
        ].join(' '),
        'bm'
      ),
    });
  }

  // 9. All 18 Scenario Choices (6 Dilemmas x 3 Choices)
  for (const dilemma of SCENARIO_DILEMMAS) {
    for (const choice of dilemma.choices) {
      tracks.push({
        id: `scenario-${dilemma.id}-${choice.id}`,
        en: cleanSpeechText(
          [
            `${dilemma.title.en}. ${choice.outcomeTitle.en}.`,
            choice.childInternalReaction.en,
            choice.scienceLens.text.en,
            choice.islamicLens.text.en,
            `Repair script: ${choice.repairScript.words.en}`,
          ].join(' '),
          'en'
        ),
        bm: cleanSpeechText(
          [
            `${dilemma.title.bm}. ${choice.outcomeTitle.bm}.`,
            choice.childInternalReaction.bm,
            choice.scienceLens.text.bm,
            choice.islamicLens.text.bm,
            `Skrip pembaikan: ${choice.repairScript.words.bm}`,
          ].join(' '),
          'bm'
        ),
      });
    }
  }

  // 10. All 12 Script Translator Items
  for (const item of SCRIPT_TRANSLATIONS) {
    tracks.push({
      id: `script-translator-${item.id}`,
      en: cleanSpeechText(
        [
          `${item.ageLabel.en}.`,
          item.reframeExplanation.en,
          `Say this calmly instead: ${item.calmScript.en}`,
        ].join(' '),
        'en'
      ),
      bm: cleanSpeechText(
        [
          `${item.ageLabel.bm}.`,
          item.reframeExplanation.bm,
          `Ucapkan ini dengan tenang: ${item.calmScript.bm}`,
        ].join(' '),
        'bm'
      ),
    });
  }

  // 11. All 42 Tarbiyah Wheel Tracks (7 Wedges x 6 Stages)
  const TARBIYAH_STAGE_IDS = ['newborn', 'toddler', 'early', 'middle', 'teen', 'adult'];
  for (const wedge of TARBIYAH_WEDGES) {
    for (const stage of TARBIYAH_STAGE_IDS) {
      const stageAction = wedge.stageActions[stage];
      tracks.push({
        id: `tarbiyah-${wedge.id}-${stage}`,
        en: cleanSpeechText(
          [
            `${wedge.name.en}.`,
            wedge.essence.en,
            stageAction.en,
            wedge.propheticAnchor.en,
            wedge.scienceParallel.en,
          ].join(' '),
          'en'
        ),
        bm: cleanSpeechText(
          [
            `${wedge.name.bm}.`,
            wedge.essence.bm,
            stageAction.bm,
            wedge.propheticAnchor.bm,
            wedge.scienceParallel.bm,
          ].join(' '),
          'bm'
        ),
      });
    }
  }

  // 12. 4 Neurobiology Conflict Variants (matching LoveEmotionLab.tsx lines 124-158)
  const conflictVariants = [
    {
      id: 'neurobiology-conflict-high-parent',
      en: [
        'Refractory Hijack Active (Wait Before Debating).',
        'Ekman & Sapolsky: High cortisol plus body-budget depletion puts your mind in a refractory blind spot where every reply feels like an attack and motivated reasoning justifies harshness.',
        'My body budget is too low and my voice is getting sharp. I love you, I am pausing for 10 minutes to drink water and breathe, and then we will talk fairly.',
      ],
      bm: [
        'Fasa Refrakter Aktif (Tangguh Perdebatan).',
        'Ekman & Sapolsky: Kortisol tinggi dan tenaga badan yang susut memasukkan minda ke titik buta refrakter sehingga setiap jawapan terasa seperti serangan.',
        'Tenaga badan saya sedang rendah dan suara saya mula keras. Saya sayangkan awak, saya berhenti 10 minit untuk minum air dan bernafas, selepas itu kita berbincang dengan adil.',
      ],
    },
    {
      id: 'neurobiology-conflict-high-child',
      en: [
        'Refractory Hijack Active (Wait Before Debating).',
        'Sapolsky & Barrett: An immature prefrontal cortex under high load cannot absorb lectures. What looks like defiance is an overloaded body budget.',
        'Your alarm is loud and your thinking brain needs a break. No lecture right now. Let us step away, get cool water, and revisit this when shoulders drop.',
      ],
      bm: [
        'Fasa Refrakter Aktif (Tangguh Perdebatan).',
        'Sapolsky & Barrett: Korteks prefrontal anak yang belum matang di bawah tekanan tinggi tidak mampu menyerap leteran. Itu tanda tenaga badan yang sarat.',
        'Penggera emosi sedang kuat dan otak pemikir perlukan rehat. Tiada ceramah sekarang. Mari berehat sekejap, minum air sejuk, dan bincang semula bila tenang.',
      ],
    },
    {
      id: 'neurobiology-conflict-medium',
      en: [
        'Narrowing Perspective (Slow Down & Soften Tone).',
        'Barrett & Pinker: Rising stress narrows working memory and nudges myside bias. Name the body sensation and lower speed before problem-solving.',
        'I can feel tension rising on both sides. Let us slow down, name what each of us really needs, and protect respect while we solve this.',
      ],
      bm: [
        'Sudut Pandang Menyempit (Perlahankan Nada).',
        'Barrett & Pinker: Tekanan meningkat menyempitkan ingatan kerja dan mengundang bias diri. Namakan sensasi tubuh sebelum menyelesaikan masalah.',
        'Kita rasa ketegangan mula naik. Mari perlahankan rentak, nyatakan apa yang masing-masing perlukan, dan pelihara adab semasa mencari jalan.',
      ],
    },
    {
      id: 'neurobiology-conflict-low',
      en: [
        'Prefrontal Clarity Intact (Ready for Dialogue).',
        'Damasio & Konnikova: Regulated emotion informs wise judgment rather than clouding it. Attention is wide enough to hear nuance.',
        'I can feel tension rising on both sides. Let us slow down, name what each of us really needs, and protect respect while we solve this.',
      ],
      bm: [
        'Kejelasan Prefrontal Terjaga (Sedia Berdialog).',
        'Damasio & Konnikova: Emosi yang terkawal membantu pertimbangan bijak, bukan mengaburkannya. Tumpuan cukup luas untuk mendengar nuansa.',
        'Kita rasa ketegangan mula naik. Mari perlahankan rentak, nyatakan apa yang masing-masing perlukan, dan pelihara adab semasa mencari jalan.',
      ],
    },
  ];
  for (const cv of conflictVariants) {
    tracks.push({
      id: cv.id,
      en: cleanSpeechText(cv.en.join(' '), 'en'),
      bm: cleanSpeechText(cv.bm.join(' '), 'bm'),
    });
  }

  // 13. All 2 Love Pathways
  for (const lp of LOVE_PATHWAYS) {
    tracks.push({
      id: `love-pathway-${lp.id}`,
      en: cleanSpeechText(
        [
          `${lp.title.en}. ${lp.subtitle.en}.`,
          lp.dopamineState.en,
          lp.prefrontalJudgment.en,
          lp.oxytocinAttachment.en,
          lp.cognitiveAndSocialOutcome.en,
        ].join(' '),
        'en'
      ),
      bm: cleanSpeechText(
        [
          `${lp.title.bm}. ${lp.subtitle.bm}.`,
          lp.dopamineState.bm,
          lp.prefrontalJudgment.bm,
          lp.oxytocinAttachment.bm,
          lp.cognitiveAndSocialOutcome.bm,
        ].join(' '),
        'bm'
      ),
    });
  }

  // 14. All 6 Sex Ed Stages
  for (const se of SEX_ED_STAGES) {
    tracks.push({
      id: `sexed-${se.id}`,
      en: cleanSpeechText(
        [
          `${se.title.en}. ${se.ageRange.en}.`,
          se.coreTheme.en,
          `Parent script: ${se.parentScript.trySaying.en}`,
          se.islamicAndUniversalAnchor.en,
        ].join(' '),
        'en'
      ),
      bm: cleanSpeechText(
        [
          `${se.title.bm}. ${se.ageRange.bm}.`,
          se.coreTheme.bm,
          `Skrip ibu dan ayah: ${se.parentScript.trySaying.bm}`,
          se.islamicAndUniversalAnchor.bm,
        ].join(' '),
        'bm'
      ),
    });
  }

  // 15. All 10 Neurobiology Thinkers
  for (const th of NEUROBIOLOGY_THINKERS) {
    tracks.push({
      id: `thinker-${th.id}`,
      en: cleanSpeechText(
        [
          `${th.name}. ${th.field.en}.`,
          th.coreDiscovery.en,
          `For parents in conflict: ${th.forParentsInConflict.en}`,
          `For understanding children: ${th.forUnderstandingChildren.en}`,
        ].join(' '),
        'en'
      ),
      bm: cleanSpeechText(
        [
          `${th.name}. ${th.field.bm}.`,
          th.coreDiscovery.bm,
          `Untuk ibu dan ayah ketika konflik: ${th.forParentsInConflict.bm}`,
          `Memahami anak: ${th.forUnderstandingChildren.bm}`,
        ].join(' '),
        'bm'
      ),
    });
  }

  return tracks;
}

function safeRm(target, recursive = false) {
  try {
    fs.rmSync(target, { recursive, force: true, maxRetries: 6, retryDelay: 250 });
  } catch {
    // Ignore transient Windows file lock on temp cleanup
  }
}

async function generateOne(job, { force = false } = {}) {
  const { trackId, lang, text } = job;
  const key = `${trackId}-${lang}`;
  const txtPath = path.join(EDGE_TMP_DIR, `${key}.txt`);
  const rawMp3Path = path.join(EDGE_TMP_DIR, `${key}-raw.mp3`);
  const tmpMp3Path = path.join(EDGE_TMP_DIR, `${key}-tmp.mp3`);
  const outMp3Path = path.join(AUDIO_OUT_DIR, `${key}.mp3`);

  if (!force && fs.existsSync(outMp3Path)) {
    const existing = fs.statSync(outMp3Path);
    if (existing.size > MIN_BYTES) {
      return { trackId, lang, size: existing.size, outMp3Path, skipped: true };
    }
  }

  fs.mkdirSync(EDGE_TMP_DIR, { recursive: true });
  fs.writeFileSync(txtPath, text, 'utf8');

  const filter = [
    'silenceremove=start_periods=1:start_duration=0:start_threshold=-50dB',
    'areverse',
    'silenceremove=start_periods=1:start_duration=0:start_threshold=-50dB',
    'areverse',
    'apad=pad_dur=0.06',
    'loudnorm=I=-16:TP=-1.5:LRA=11',
  ].join(',');

  const waitDelays = [1500, 3500];
  let lastErr = null;
  try {
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        await execFileAsync(
          EDGE_TTS_BIN,
          ['--voice', VOICES[lang], '--file', txtPath, '--write-media', rawMp3Path],
          { timeout: 150000, windowsHide: true }
        );

        await execFileAsync(
          'ffmpeg',
          [
            '-y',
            '-loglevel',
            'error',
            '-i',
            rawMp3Path,
            '-af',
            filter,
            '-c:a',
            'libmp3lame',
            '-b:a',
            '48k',
            '-ac',
            '1',
            '-ar',
            '24000',
            tmpMp3Path,
          ],
          { timeout: 90000, windowsHide: true }
        );

        const stat = fs.statSync(tmpMp3Path);
        const durationSec = await probeDurationSec(tmpMp3Path);
        if (stat.size <= MIN_BYTES || !Number.isFinite(durationSec) || durationSec <= 2.0) {
          throw new Error(
            `Generated MP3 invalid (${stat.size} bytes, ${durationSec}s): ${tmpMp3Path}`
          );
        }

        try {
          fs.renameSync(tmpMp3Path, outMp3Path);
        } catch (moveErr) {
          if (moveErr?.code === 'EXDEV') {
            fs.copyFileSync(tmpMp3Path, outMp3Path);
            safeRm(tmpMp3Path);
          } else {
            throw moveErr;
          }
        }

        return { trackId, lang, size: stat.size, durationSec, outMp3Path, skipped: false };
      } catch (err) {
        lastErr = err;
        safeRm(rawMp3Path);
        safeRm(tmpMp3Path);
        if (attempt <= 2) {
          console.warn(
            `[audio] Retry ${attempt}/2 for ${key} in ${waitDelays[attempt - 1] / 1000}s (${String(err?.message ?? err).slice(0, 120)})`
          );
          await new Promise((r) => setTimeout(r, waitDelays[attempt - 1]));
        }
      }
    }
  } finally {
    safeRm(txtPath);
    safeRm(rawMp3Path);
    safeRm(tmpMp3Path);
  }
  throw new Error(
    `Failed ${trackId} (${lang}) after 3 attempts: ${lastErr?.message ?? lastErr}`
  );
}

async function runPool(jobs, concurrency, opts) {
  const results = [];
  let cursor = 0;
  let firstError = null;

  async function worker() {
    while (!firstError) {
      const idx = cursor++;
      if (idx >= jobs.length) break;
      const job = jobs[idx];
      try {
        const res = await generateOne(job, opts);
        results.push(res);
        if (results.length % 10 === 0 || results.length === jobs.length) {
          console.log(
            `[audio] Progress: ${results.length}/${jobs.length} (latest: ${res.trackId}-${res.lang}.mp3, ${(res.size / 1024).toFixed(1)} KB${res.skipped ? ' SKIP' : ''})`
          );
        }
      } catch (err) {
        if (!firstError) firstError = err;
        break;
      }
    }
  }

  await Promise.allSettled(Array.from({ length: concurrency }, () => worker()));
  if (firstError) throw firstError;
  return results;
}

function parseCliArgs(argv) {
  const opts = {
    engine: 'edge-tts',
    model: '',
    lang: 'all',
    only: '',
    force: false,
    listIds: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--engine') opts.engine = (argv[++i] ?? 'edge-tts').toLowerCase();
    else if (a === '--model') opts.model = argv[++i] ?? '';
    else if (a === '--lang') opts.lang = (argv[++i] ?? 'all').toLowerCase();
    else if (a === '--only') opts.only = argv[++i] ?? '';
    else if (a === '--force') opts.force = true;
    else if (a === '--list-ids') opts.listIds = true;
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

  let tracks = buildTrackScripts();
  if (opts.only) {
    tracks = tracks.filter((t) => t.id === opts.only);
    if (!tracks.length) {
      throw new Error(`No track matched --only "${opts.only}"`);
    }
  }

  if (opts.listIds) {
    for (const t of tracks) {
      console.log(t.id);
    }
    return;
  }

  fs.mkdirSync(AUDIO_OUT_DIR, { recursive: true });
  fs.mkdirSync(SCRATCH_DIR, { recursive: true });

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

  fs.mkdirSync(EDGE_TMP_DIR, { recursive: true });

  try {
    const results = await runPool(jobs, CONCURRENCY, { force: opts.force });
    const totalBytes = results.reduce((sum, r) => sum + r.size, 0);
    const minBytes = Math.min(...results.map((r) => r.size));
    const maxBytes = Math.max(...results.map((r) => r.size));
    const skippedCount = results.filter((r) => r.skipped).length;
    const generatedCount = results.length - skippedCount;

    console.log(
      `[audio] SUCCESS: ${results.length} MP3s verified (${generatedCount} generated, ${skippedCount} existing preserved) in ${AUDIO_OUT_DIR}. ` +
        `Min ${(minBytes / 1024).toFixed(1)} KB, Max ${(maxBytes / 1024).toFixed(1)} KB, ` +
        `Total ${(totalBytes / (1024 * 1024)).toFixed(2)} MB.`
    );
  } finally {
    safeRm(EDGE_TMP_DIR, true);
    console.log(`[audio] Cleaned edge temp directory: ${EDGE_TMP_DIR}`);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  main().catch((err) => {
    console.error('[audio] Fatal error:', err);
    process.exit(1);
  });
}
