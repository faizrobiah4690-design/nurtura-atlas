import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const ART_DIR = path.join(ROOT, 'public', 'media', 'micro-habits', 'art');
const INFO_DIR = path.join(ROOT, 'public', 'media', 'micro-habits', 'infographics');
const SCRATCH_DIR = 'D:\\AntigravityStorage\\scratch\\quick-guide-qc';

const MODEL = 'gemini-nano-banana-3';
const INTERACTIONS_URL = 'https://generativelanguage.googleapis.com/v1beta/interactions';
const GENERATE_CONTENT_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;

const ART_STYLE_PREFIX = [
  'Warm editorial hand-drawn comic storybook illustration inspired by clean minimalist parenting comic strips.',
  'Pure solid warm cream #F7F3EA background edge to edge, clean full-figure vignette centered with generous cream margin on all sides.',
  'Expressive clean dark charcoal ink outlines #1F2421 with soft organic pen weight.',
  'Flat warm gouache color fills in muted terracotta #C84B2A, slate blue #5B7F95, sage green #567D6B, and soft ochre #D99B48.',
  'Modest everyday Southeast Asian and universal family clothing: mother in cozy modest long tunic or cardigan and neat hijab where natural, father in simple shirt or sweater, warm expressive children.',
  'Natural hands, five fingers, clear gentle faces, warm storytelling posture.',
  'ABSOLUTELY NO TEXT, NO LETTERS, NO WORDS, NO NUMBERS, NO SPEECH BUBBLES, NO SYMBOLS THAT LOOK LIKE LETTERS, NO BORDERS, NO FRAMES, NO WATERMARKS anywhere in the image.'
].join(' ');

const INFO_STYLE_PREFIX = [
  'Viral high-save editorial Malaysian parenting infographic poster designed on clean archival warm cream #F7F3EA paper background with generous clean outer margin padding of at least 7% on all four sides.',
  'Warm hand-drawn comic editorial illustration style with expressive clean dark charcoal ink outlines #1A211E and flat warm gouache fills in terracotta #B83B1D, slate blue #5B7F95, sage green #567D6B, and soft ochre #D99B48.',
  'Modest everyday Southeast Asian family characters: mother in cozy modest tunic and neat hijab, father in simple casual shirt, expressive warm children.',
  'Top 22% of poster: bold crisp uppercase hand-lettered dark charcoal #1A211E headline, centered, super legible, clean spacing, with specific key words colored in terracotta #B83B1D.',
  'Middle 68% of poster: clean illustrated panels or diagram with crisp legible uppercase Bahasa Melayu labels.',
  'Bottom 7% of poster: subtle thin horizontal charcoal hairline rule centered across the page and beneath it the small crisp footer text "Nurtura Atlas" in dark charcoal.',
  'Spell every single quoted Bahasa Melayu word EXACTLY letter for letter. Do not add extra words, do not invent captions, do not include any logos, watermarks, or extra signatures.'
].join(' ');

export const ASSETS = [
  // === 12 STORYBOOK ILLUSTRATIONS (4:3, image_size: 1K) ===
  {
    id: 'eye-level-touch',
    kind: 'art',
    aspectRatio: '4:3',
    imageSize: '1K',
    outPath: path.join(ART_DIR, 'eye-level-touch.jpg'),
    minW: 1000,
    minH: 750,
    minKB: 80,
    maxKB: 650,
    prompt: `${ART_STYLE_PREFIX} Scene: A caring mother wearing a soft sage green tunic and neat cream hijab kneeling gently all the way down to exact eye level with a small upset toddler wearing an ochre sweater and slate blue pants. She places one soft warm hand reassuringly on the toddler's shoulder while making calm loving eye contact. The toddler's furrowed face softens and shoulders relax, holding a small wooden toy loosely. Centered cozy vignette with a tiny grounded shadow underneath and wide empty cream #F7F3EA margin all around.`
  },
  {
    id: 'whisper-reset',
    kind: 'art',
    aspectRatio: '4:3',
    imageSize: '1K',
    outPath: path.join(ART_DIR, 'whisper-reset.jpg'),
    minW: 1000,
    minH: 750,
    minKB: 80,
    maxKB: 650,
    prompt: `${ART_STYLE_PREFIX} Scene: A young child sitting on the floor in a terracotta shirt crying loudly with wide open mouth and crinkled eyes, hands up in frustration, small simple curved sound lines drawn faintly nearby. Leaning close beside them calmly is a gentle father in a slate blue sweater, resting one soothing hand near his own heart and cupping the other hand near his mouth as he whispers softly. The child's head tilts slightly inward beginning to listen curiously. Pure solid warm cream #F7F3EA background, no speech bubbles, no text.`
  },
  {
    id: 'impatience-anxiety',
    kind: 'art',
    aspectRatio: '4:3',
    imageSize: '1K',
    outPath: path.join(ART_DIR, 'impatience-anxiety.jpg'),
    minW: 1000,
    minH: 750,
    minKB: 80,
    maxKB: 650,
    prompt: `${ART_STYLE_PREFIX} Scene: Clean side-by-side emotional contrast vignette on one seamless warm cream #F7F3EA canvas with no dividing box or text. On the left side, a tense rushing parent leaning forward impatiently with raised shoulders and gesturing hand casts a huge dramatic dark slate-charcoal shadow that looms over a small hunched anxious child hugging their knees. On the right side, the same parent stands calmly exhaling with softened shoulders and relaxed open hands resting gently beside a peaceful smiling child taking a calm breath. Wide cream margin all around.`
  },
  {
    id: 'validate-desire-not-whine',
    kind: 'art',
    aspectRatio: '4:3',
    imageSize: '1K',
    outPath: path.join(ART_DIR, 'validate-desire-not-whine.jpg'),
    minW: 1000,
    minH: 750,
    minKB: 80,
    maxKB: 650,
    prompt: `${ART_STYLE_PREFIX} Scene: A small child in ochre pants and a sage top standing near a simple low shelf holding a tempting colorful wooden toy train, pointing longingly with a pouty whining expression. Right beside them, a warm mother in a terracotta cardigan and modest hijab crouches low, wrapping one gentle empathetic arm around the child's shoulders and nodding warmly with understanding eyes while gently holding her other hand steady. Cozy grounded vignette on pure warm cream #F7F3EA background.`
  },
  {
    id: 'two-minute-transition',
    kind: 'art',
    aspectRatio: '4:3',
    imageSize: '1K',
    outPath: path.join(ART_DIR, 'two-minute-transition.jpg'),
    minW: 1000,
    minH: 750,
    minKB: 80,
    maxKB: 650,
    prompt: `${ART_STYLE_PREFIX} Scene: A young child sitting happily on a soft slate blue woven mat building a small tower with simple natural wooden blocks. Kneeling calmly right beside the child is a gentle father in a sage green shirt holding up a charming round terracotta hourglass sand timer with warm golden sand falling smoothly inside so both can watch together. Calm cooperative expressions, unhurried body language, no numerals or markings on the timer. Wide cream #F7F3EA margin.`
  },
  {
    id: 'visual-routine-wheel',
    kind: 'art',
    aspectRatio: '4:3',
    imageSize: '1K',
    outPath: path.join(ART_DIR, 'visual-routine-wheel.jpg'),
    minW: 1000,
    minH: 750,
    minKB: 80,
    maxKB: 650,
    prompt: `${ART_STYLE_PREFIX} Scene: A happy smiling toddler standing safely on a small sturdy wooden step stool pointing proudly at a big round wooden picture routine wheel mounted low on the wall. The circular wheel is divided into simple colorful gouache wedges containing ONLY clean recognizable little picture icons with zero text and zero numbers: a glowing morning sun, a toothbrush, a pair of little shoes, a warm breakfast bowl, a bouncy ball, an open picture book, and a crescent moon with one tiny star. A smiling mother in a muted terracotta tunic and hijab looks on warmly. Pure warm cream #F7F3EA background.`
  },
  {
    id: 'say-what-to-do',
    kind: 'art',
    aspectRatio: '4:3',
    imageSize: '1K',
    outPath: path.join(ART_DIR, 'say-what-to-do.jpg'),
    minW: 1000,
    minH: 750,
    minKB: 80,
    maxKB: 650,
    prompt: `${ART_STYLE_PREFIX} Scene: A calm parent and a focused young child walking slowly side by side across a soft cream ground, each carefully holding a simple ceramic cup steadily with both hands in front of their chest. The parent in a sage green sweater glances warmly down demonstrating gentle steady posture, while the smiling child in an ochre shirt concentrates proudly mimicking the exact two-handed hold. Warm grounded comic vignette with generous empty cream #F7F3EA margin all around.`
  },
  {
    id: 'calm-no-no-lecture',
    kind: 'art',
    aspectRatio: '4:3',
    imageSize: '1K',
    outPath: path.join(ART_DIR, 'calm-no-no-lecture.jpg'),
    minW: 1000,
    minH: 750,
    minKB: 80,
    maxKB: 650,
    prompt: `${ART_STYLE_PREFIX} Scene: Inside a warm minimalist doorway sketch, a firm calm father wearing a slate blue shirt stands peacefully and grounded with one gentle relaxed palm raised slightly outward in a kind clear stop boundary gesture, warm steady face with zero anger. Facing him, a young child or preteen wearing a terracotta sweater sighs slightly while hugging a backpack or soft cushion, feeling safe despite the firm boundary. Soft grounded shadow, generous empty cream #F7F3EA margin.`
  },
  {
    id: 'nine-minute-anchors',
    kind: 'art',
    aspectRatio: '4:3',
    imageSize: '1K',
    outPath: path.join(ART_DIR, 'nine-minute-anchors.jpg'),
    minW: 1000,
    minH: 750,
    minKB: 80,
    maxKB: 650,
    prompt: `${ART_STYLE_PREFIX} Scene: Three small warm harmonious vignette scenes arranged gently across one seamless warm cream #F7F3EA canvas in a balanced horizontal row with plenty of cream space between them and no boxes or borders. Left vignette: sunny morning wake-up bed stretch hug between parent and sleepy child beside a small sun sketch. Center vignette: joyful afternoon welcome home hug near a simple doorway with child dropping a small school bag. Right vignette: quiet cozy evening tuck-in beside a glowing soft ochre bedside lamp. Pure pictures only, zero numbers or text.`
  },
  {
    id: 'usefulness-real-skill',
    kind: 'art',
    aspectRatio: '4:3',
    imageSize: '1K',
    outPath: path.join(ART_DIR, 'usefulness-real-skill.jpg'),
    minW: 1000,
    minH: 750,
    minKB: 80,
    maxKB: 650,
    prompt: `${ART_STYLE_PREFIX} Scene: A proud smiling young boy in a sage green t-shirt kneeling attentively beside a small bicycle, turning a bolt on the bicycle wheel with a real little wrench while his calm smiling father in a slate blue shirt crouches beside him pointing gently and encouragingly. Behind them stands a simple tall wooden-framed floor mirror reflecting a hopeful confident older teenage version of the boy standing tall with a warm smile and toolbox. Heartwarming editorial storytelling vignette, pure cream #F7F3EA margin, zero text.`
  },
  {
    id: 'roughhouse-emotional-toolbox',
    kind: 'art',
    aspectRatio: '4:3',
    imageSize: '1K',
    outPath: path.join(ART_DIR, 'roughhouse-emotional-toolbox.jpg'),
    minW: 1000,
    minH: 750,
    minKB: 80,
    maxKB: 650,
    prompt: `${ART_STYLE_PREFIX} Scene: On a soft slate blue living room rug scattered with two warm ochre and terracotta floor pillows, a joyful father in a simple sage shirt playfully tumbles and gentle-wrestles with his laughing young daughter who reaches up giggling safely. In the foreground sits a charming open wooden hand-carried toolbox containing simple painted wooden icon tokens showing only clean pictures: a warm heart shape, two gentle vertical pause bars, a small rounded shield, and a tiny comforting bandage. Zero letters or text anywhere, generous cream #F7F3EA margin.`
  },
  {
    id: 'silent-bedtime-repair',
    kind: 'art',
    aspectRatio: '4:3',
    imageSize: '1K',
    outPath: path.join(ART_DIR, 'silent-bedtime-repair.jpg'),
    minW: 1000,
    minH: 750,
    minKB: 80,
    maxKB: 650,
    prompt: `${ART_STYLE_PREFIX} Scene: A quiet peaceful bedtime repair moment bathed in the soft golden halo of a small ochre bedside lamp on a simple wooden stool. A calm mother in a modest sage tunic and soft cream hijab sits gently on the edge of the bed listening closely with her hands relaxed in her lap, while her child sits snuggled beside a terracotta blanket leaning peacefully into her side with a gentle reassuring hug. Calm loving reconnection at dusk, pure warm cream #F7F3EA outer background with generous margin.`
  },

  // === 6 FLAGSHIP FULL-INFOGRAPHIC POSTERS (4:5, image_size: 2K) ===
  {
    id: 'infographic-01-teori-9-minit',
    kind: 'infographic',
    aspectRatio: '4:5',
    imageSize: '2K',
    outPath: path.join(INFO_DIR, 'infographic-01-teori-9-minit.jpg'),
    minW: 1080,
    minH: 1350,
    minKB: 150,
    maxKB: 950,
    prompt: `${INFO_STYLE_PREFIX}
LAYOUT & EXACT TEXT:
- Top headline (bold uppercase hand-lettered dark charcoal, centered): "TEORI 9 MINIT EMAS" where ONLY the words "9 MINIT" are colored terracotta #B83B1D and the rest is dark charcoal #1A211E.
- Directly beneath headline, smaller clean subtitle: "3 waktu kecil, impak seumur hidup".
- Middle 68%: Three warm, clearly separated stacked horizontal illustrated comic rows on cream paper with subtle soft tinted rounded backings:
  1. Top row (soft ochre sun glow accent): Illustration of a gentle parent sitting on a bed hugging a waking sleepy child with a warm smile. Label beside it in bold uppercase dark charcoal: "3 MINIT BANGUN TIDUR".
  2. Middle row (soft sage green accent): Illustration of a joyful parent crouching to welcome a smiling child arriving home at the doorway with a school bag. Label beside it in bold uppercase dark charcoal: "3 MINIT BALIK SEKOLAH".
  3. Bottom row (soft slate blue lamp accent): Illustration of a calm parent tucking a cozy child into bed beside a gentle warm bedside lamp, listening warmly. Label beside it in bold uppercase dark charcoal: "3 MINIT SEBELUM TIDUR".
- Bottom 7%: Thin horizontal hairline rule and crisp small centered footer text: "Nurtura Atlas".
Double check exact spelling: TEORI 9 MINIT EMAS / 3 waktu kecil, impak seumur hidup / 3 MINIT BANGUN TIDUR / 3 MINIT BALIK SEKOLAH / 3 MINIT SEBELUM TIDUR / Nurtura Atlas.`
  },
  {
    id: 'infographic-02-ketidaksabaran-kerisauan',
    kind: 'infographic',
    aspectRatio: '4:5',
    imageSize: '2K',
    outPath: path.join(INFO_DIR, 'infographic-02-ketidaksabaran-kerisauan.jpg'),
    minW: 1080,
    minH: 1350,
    minKB: 150,
    maxKB: 950,
    prompt: `${INFO_STYLE_PREFIX}
LAYOUT & EXACT TEXT:
- Top headline (bold uppercase hand-lettered, two balanced centered lines): "KETIDAKSABARAN KITA JADI KERISAUAN ANAK" where ONLY the word "KERISAUAN" is colored terracotta #B83B1D and all other words are dark charcoal #1A211E.
- Middle upper focal illustration (large expressive clean comic metaphor): An impatient parent leaning forward gesturing tensely, casting a dramatic large dark slate-charcoal angry shadow looming behind a small hunched nervous child hugging their arms nervously.
- Below the main illustration, a clean row of 3 small rounded illustrated calm-shift badges side by side (soft sage green, slate blue, and ochre accents) with clean line icons:
  1. Left badge (simple gentle breath wave icon) labeled below in bold uppercase: "TARIK NAFAS DULU"
  2. Center badge (simple gentle sound wave/heart icon) labeled below in bold uppercase: "RENDAHKAN SUARA"
  3. Right badge (parent kneeling eye-to-eye mini icon) labeled below in bold uppercase: "TURUN PARAS MATA"
- Bottom 7%: Thin horizontal hairline rule and crisp small centered footer text: "Nurtura Atlas".
Double check exact spelling: KETIDAKSABARAN KITA JADI KERISAUAN ANAK / TARIK NAFAS DULU / RENDAHKAN SUARA / TURUN PARAS MATA / Nurtura Atlas.`
  },
  {
    id: 'infographic-03-roda-rutin-anak',
    kind: 'infographic',
    aspectRatio: '4:5',
    imageSize: '2K',
    outPath: path.join(INFO_DIR, 'infographic-03-roda-rutin-anak.jpg'),
    minW: 1080,
    minH: 1350,
    minKB: 150,
    maxKB: 950,
    prompt: `${INFO_STYLE_PREFIX}
LAYOUT & EXACT TEXT:
- Top headline (bold uppercase hand-lettered, centered): "RODA RUTIN HARIAN ANAK" where ONLY the words "RODA RUTIN" are colored terracotta #B83B1D and the rest is dark charcoal #1A211E.
- Center focal illustration: A charming large circular wooden-rimmed routine wheel divided evenly into 8 crisp wedges colored softly in alternating muted cream, soft ochre, sage green, and slate blue tints. Each wedge holds ONE crisp simple picture icon plus ONE short uppercase Bahasa Melayu label arranged clearly clockwise starting at top:
  1. Rising sun icon, label: "BANGUN"
  2. Toothbrush icon, label: "GOSOK GIGI"
  3. Simple folded prayer mat icon, label: "SOLAT"
  4. Warm breakfast bowl icon, label: "SARAPAN"
  5. Small school backpack icon, label: "SEKOLAH"
  6. Bouncy ball icon, label: "MAIN"
  7. Neat toy box icon, label: "KEMAS"
  8. Crescent moon and pillow icon, label: "TIDUR"
- Beside the bottom corners of the wheel: a happy smiling young child pointing joyfully at the wheel on one side, and warm calm parents (mother in neat hijab, father in simple shirt) smiling gently on the other side.
- Centered directly beneath the illustration group, short crisp dark charcoal line: "Biar carta jadi pemandu, bukan suara kita".
- Bottom 7%: Thin horizontal hairline rule and crisp small centered footer text: "Nurtura Atlas".
Double check exact spelling of all 8 wedge labels: BANGUN / GOSOK GIGI / SOLAT / SARAPAN / SEKOLAH / MAIN / KEMAS / TIDUR. Do NOT repeat or scramble any label.`
  },
  {
    id: 'infographic-04-langkah-tenang-karenah',
    kind: 'infographic',
    aspectRatio: '4:5',
    imageSize: '2K',
    outPath: path.join(INFO_DIR, 'infographic-04-langkah-tenang-karenah.jpg'),
    minW: 1080,
    minH: 1350,
    minKB: 150,
    maxKB: 950,
    prompt: `${INFO_STYLE_PREFIX}
LAYOUT & EXACT TEXT:
- Top headline (bold uppercase hand-lettered, two balanced centered lines): "ANAK MENGAMUK? 4 LANGKAH TENANG" where ONLY the words "4 LANGKAH" are colored terracotta #B83B1D and the rest is dark charcoal #1A211E.
- Middle 68%: Clean 2x2 grid of 4 rounded comic panels with thin charcoal outlines and generous clean gaps between panels:
  - Top-left panel (warm cream tint): Parent kneeling gently eye-to-eye beside a crying upset child. Bold uppercase label at top or bottom of panel: "1. TURUN PARAS MATA".
  - Top-right panel (soft slate blue tint): Calm parent leaning close speaking very softly with hand near heart while child listens. Bold uppercase label: "2. BISIK PERLAHAN".
  - Bottom-left panel (soft ochre tint): Parent giving a calm warm hug and gentle hand on shoulder as child's tears soften. Bold uppercase label: "3. IKTIRAF PERASAAN".
  - Bottom-right panel (soft sage green tint): Parent and calmed child sitting peacefully side by side talking gently with reassuring smiles. Bold uppercase label: "4. BIMBING SELEPAS REDA".
- Bottom 7%: Thin horizontal hairline rule and crisp small centered footer text: "Nurtura Atlas".
Double check exact spelling: ANAK MENGAMUK? 4 LANGKAH TENANG / 1. TURUN PARAS MATA / 2. BISIK PERLAHAN / 3. IKTIRAF PERASAAN / 4. BIMBING SELEPAS REDA / Nurtura Atlas.`
  },
  {
    id: 'infographic-05-rasa-berguna',
    kind: 'infographic',
    aspectRatio: '4:5',
    imageSize: '2K',
    outPath: path.join(INFO_DIR, 'infographic-05-rasa-berguna.jpg'),
    minW: 1080,
    minH: 1350,
    minKB: 150,
    maxKB: 950,
    prompt: `${INFO_STYLE_PREFIX}
LAYOUT & EXACT TEXT:
- Top headline (bold uppercase hand-lettered, two centered lines): "LATIH ANAK RASA BERGUNA" where ONLY the words "RASA BERGUNA" are colored terracotta #B83B1D and "LATIH ANAK" is dark charcoal #1A211E.
- Upper-middle band: 4 crisp short uppercase bullet lines arranged cleanly in a tidy 2x2 grid with tiny terracotta filled circle bullets, generous spacing:
  - "AJAR SATU KEMAHIRAN NYATA"
  - "SELESAIKAN MASALAH KECIL"
  - "MINTA TOLONG AWAL"
  - "BANTU ORANG LAIN"
- Lower-middle large heartwarming illustration: A proud smiling young child kneeling repairing a bicycle wheel with a small wrench beside a calm encouraging father and smiling mother (wearing neat modest hijab), while behind them stands a tall warm wooden mirror reflecting a confident capable older youth standing tall and smiling.
- Bottom 7%: Thin horizontal hairline rule and crisp small centered footer text: "Nurtura Atlas".
Double check exact spelling: LATIH ANAK RASA BERGUNA / AJAR SATU KEMAHIRAN NYATA / SELESAIKAN MASALAH KECIL / MINTA TOLONG AWAL / BANTU ORANG LAIN / Nurtura Atlas.`
  },
  {
    id: 'infographic-06-tukar-ayat-jangan',
    kind: 'infographic',
    aspectRatio: '4:5',
    imageSize: '2K',
    outPath: path.join(INFO_DIR, 'infographic-06-tukar-ayat-jangan.jpg'),
    minW: 1080,
    minH: 1350,
    minKB: 150,
    maxKB: 950,
    prompt: `${INFO_STYLE_PREFIX}
LAYOUT & EXACT TEXT:
- Top headline (bold uppercase hand-lettered, two centered lines): "TUKAR 'JANGAN' KEPADA ARAHAN JELAS" where ONLY the word "'JANGAN'" is colored terracotta #B83B1D and the rest is dark charcoal #1A211E.
- Middle 68%: Clean 4-row illustrated comparison table separated by gentle thin charcoal hairline dividers. Each row has a left column with a muted terracotta circle X mark icon and bold uppercase phrase, a tiny right-pointing arrow in the middle, and a right column with a sage green circle checkmark icon, bold uppercase phrase, and a charming small comic illustration of the positive action:
  - Row 1: Left X "JANGAN LARI" -> Right check "JALAN PERLAHAN" (small illustration of child walking calmly)
  - Row 2: Left X "JANGAN JERIT" -> Right check "SUARA LEMBUT" (small illustration of child whispering gently with hand near mouth)
  - Row 3: Left X "JANGAN TUMPAH" -> Right check "PEGANG DUA TANGAN" (small illustration of child carefully holding a cup with both hands)
  - Row 4: Left X "JANGAN REBUT" -> Right check "TUNGGU GILIRAN" (small illustration of two smiling kids patiently sharing a toy)
- Bottom 7%: Thin horizontal hairline rule and crisp small centered footer text: "Nurtura Atlas".
Double check exact spelling: TUKAR 'JANGAN' KEPADA ARAHAN JELAS / JANGAN LARI / JALAN PERLAHAN / JANGAN JERIT / SUARA LEMBUT / JANGAN TUMPAH / PEGANG DUA TANGAN / JANGAN REBUT / TUNGGU GILIRAN / Nurtura Atlas.`
  }
];

function parseArgs(argv) {
  const only = [];
  let force = false;
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--force') {
      force = true;
    } else if (arg === '--only' && i + 1 < argv.length) {
      const next = argv[i + 1];
      i += 1;
      for (const piece of next.split(',')) {
        const trimmed = piece.trim();
        if (trimmed) only.push(trimmed);
      }
    } else if (arg.startsWith('--only=')) {
      const val = arg.slice('--only='.length);
      for (const piece of val.split(',')) {
        const trimmed = piece.trim();
        if (trimmed) only.push(trimmed);
      }
    }
  }
  return { only, force };
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function extractImageFromInteractions(data) {
  const steps = Array.isArray(data?.steps) ? data.steps : [];
  for (const step of steps) {
    const contents = Array.isArray(step?.content) ? step.content : [];
    for (const part of contents) {
      if (part?.type === 'image') {
        if (typeof part.data === 'string' && part.data.length > 0) {
          return { base64: part.data, mimeType: part.mime_type || part.mimeType || 'image/png' };
        }
        if (typeof part.inline_data?.data === 'string' && part.inline_data.data.length > 0) {
          return {
            base64: part.inline_data.data,
            mimeType: part.inline_data.mime_type || part.inline_data.mimeType || 'image/png'
          };
        }
        if (typeof part.uri === 'string' && part.uri.length > 0) {
          return { uri: part.uri, mimeType: part.mime_type || part.mimeType || 'image/png' };
        }
      }
    }
  }
  // Check top-level outputs/output just in case
  const outputs = Array.isArray(data?.outputs) ? data.outputs : [];
  for (const out of outputs) {
    if (out?.type === 'image' && typeof out.data === 'string' && out.data.length > 0) {
      return { base64: out.data, mimeType: out.mime_type || out.mimeType || 'image/png' };
    }
    if (out?.type === 'image' && typeof out.uri === 'string' && out.uri.length > 0) {
      return { uri: out.uri, mimeType: out.mime_type || out.mimeType || 'image/png' };
    }
  }
  return null;
}

function extractImageFromGenerateContent(data) {
  const candidates = Array.isArray(data?.candidates) ? data.candidates : [];
  for (const cand of candidates) {
    const parts = Array.isArray(cand?.content?.parts) ? cand.content.parts : [];
    for (const part of parts) {
      const inline = part?.inlineData || part?.inline_data;
      if (inline && typeof inline.data === 'string' && inline.data.length > 0) {
        return { base64: inline.data, mimeType: inline.mimeType || inline.mime_type || 'image/png' };
      }
    }
  }
  return null;
}

async function resolveUriToBuffer(uri, apiKey) {
  if (uri.startsWith('data:')) {
    const commaIdx = uri.indexOf(',');
    if (commaIdx === -1) throw new Error('Malformed data URI');
    const meta = uri.slice(5, commaIdx);
    const b64 = uri.slice(commaIdx + 1);
    const mimeMatch = meta.match(/^([^;]+)/);
    return { buffer: Buffer.from(b64, 'base64'), mimeType: mimeMatch ? mimeMatch[1] : 'image/png' };
  }
  const headers = {};
  if (uri.includes('generativelanguage.googleapis.com')) {
    headers['x-goog-api-key'] = apiKey;
  }
  const res = await fetch(uri, { headers });
  if (!res.ok) throw new Error(`Failed to fetch image URI (${res.status}): ${uri}`);
  const arr = await res.arrayBuffer();
  return {
    buffer: Buffer.from(arr),
    mimeType: res.headers.get('content-type') || 'image/png'
  };
}

function isQuotaOrAuthError(status) {
  return status === 403 || status === 404 || status === 429;
}

async function callInteractions(asset, apiKey) {
  const res = await fetch(INTERACTIONS_URL, {
    method: 'POST',
    headers: {
      'x-goog-api-key': apiKey,
      'Content-Type': 'application/json',
      'Api-Revision': '2026-05-20'
    },
    body: JSON.stringify({
      model: MODEL,
      input: asset.prompt,
      response_format: {
        type: 'image',
        aspect_ratio: asset.aspectRatio,
        image_size: asset.imageSize
      }
    })
  });
  const text = await res.text();
  if (!res.ok) {
    return { ok: false, status: res.status, error: text.slice(0, 600), endpoint: 'interactions' };
  }
  let json;
  try {
    json = JSON.parse(text);
  } catch {
    return { ok: false, status: res.status, error: `Non-JSON response: ${text.slice(0, 400)}`, endpoint: 'interactions' };
  }
  const extracted = extractImageFromInteractions(json);
  if (!extracted) {
    return {
      ok: false,
      status: res.status,
      error: `Unexpected interactions response shape. Keys: ${Object.keys(json).join(', ')}`,
      endpoint: 'interactions',
      rawSample: text.slice(0, 500)
    };
  }
  if (extracted.base64) {
    return { ok: true, buffer: Buffer.from(extracted.base64, 'base64'), mimeType: extracted.mimeType, endpoint: 'interactions' };
  }
  const resolved = await resolveUriToBuffer(extracted.uri, apiKey);
  return { ok: true, buffer: resolved.buffer, mimeType: resolved.mimeType, endpoint: 'interactions' };
}

async function callGenerateContent(asset, apiKey) {
  const url = `${GENERATE_CONTENT_URL}?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: asset.prompt }] }],
      generationConfig: {
        responseModalities: ['IMAGE'],
        imageConfig: {
          aspectRatio: asset.aspectRatio,
          imageSize: asset.imageSize
        }
      }
    })
  });
  const text = await res.text();
  if (!res.ok) {
    return { ok: false, status: res.status, error: text.slice(0, 600), endpoint: 'generateContent' };
  }
  let json;
  try {
    json = JSON.parse(text);
  } catch {
    return { ok: false, status: res.status, error: `Non-JSON response: ${text.slice(0, 400)}`, endpoint: 'generateContent' };
  }
  const extracted = extractImageFromGenerateContent(json);
  if (!extracted) {
    return {
      ok: false,
      status: res.status,
      error: `Unexpected generateContent response shape. Keys: ${Object.keys(json).join(', ')}`,
      endpoint: 'generateContent',
      rawSample: text.slice(0, 500)
    };
  }
  return { ok: true, buffer: Buffer.from(extracted.base64, 'base64'), mimeType: extracted.mimeType, endpoint: 'generateContent' };
}

function getExtFromMime(mimeType) {
  if (/jpeg|jpg/i.test(mimeType)) return '.jpg';
  if (/webp/i.test(mimeType)) return '.webp';
  return '.png';
}

function probeImage(filePath) {
  const res = spawnSync(
    'ffprobe',
    ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,codec_name', '-of', 'json', filePath],
    { encoding: 'utf8' }
  );
  if (res.status !== 0) return null;
  try {
    const parsed = JSON.parse(res.stdout);
    const stream = parsed?.streams?.[0];
    if (!stream) return null;
    return { width: stream.width, height: stream.height, codec: stream.codec_name };
  } catch {
    return null;
  }
}

function hasJpegSoi(filePath) {
  const buf = fs.readFileSync(filePath);
  return buf.length > 2 && buf[0] === 0xff && buf[1] === 0xd8;
}

function encodeOptimizedJpeg(rawPath, outPath, asset) {
  ensureDir(path.dirname(outPath));
  const rawInfo = probeImage(rawPath);
  if (!rawInfo) throw new Error(`ffprobe could not inspect raw image: ${rawPath}`);

  // Scale up only if somehow smaller than minW/minH (preserve aspect ratio), otherwise keep native dimensions.
  const targetMinW = asset.minW;
  const targetMinH = asset.minH;
  const scaleFilters = [];
  if (rawInfo.width < targetMinW || rawInfo.height < targetMinH) {
    const scaleFactor = Math.max(targetMinW / rawInfo.width, targetMinH / rawInfo.height);
    const newW = Math.round((rawInfo.width * scaleFactor) / 2) * 2;
    const newH = Math.round((rawInfo.height * scaleFactor) / 2) * 2;
    scaleFilters.push(`scale=${newW}:${newH}:flags=lanczos`);
  }

  // Try high quality first, then step down slightly if exceeding maxKB.
  const qValues = asset.kind === 'infographic' ? [3, 4, 5, 6, 7, 8] : [3, 4, 5, 6, 7];
  let chosen = null;

  for (const q of qValues) {
    const args = ['-y', '-i', rawPath];
    if (scaleFilters.length > 0) {
      args.push('-vf', scaleFilters.join(','));
    }
    args.push('-q:v', String(q), '-pix_fmt', 'yuvj420p', '-frames:v', '1', outPath);
    const proc = spawnSync('ffmpeg', args, { encoding: 'utf8' });
    if (proc.status !== 0) {
      throw new Error(`ffmpeg failed (q=${q}): ${proc.stderr.slice(-400)}`);
    }
    const stat = fs.statSync(outPath);
    const kb = stat.size / 1024;
    chosen = { q, kb, size: stat.size };
    if (kb <= asset.maxKB) {
      break;
    }
  }

  if (!hasJpegSoi(outPath)) {
    throw new Error(`Output JPEG missing SOI 0xFF 0xD8: ${outPath}`);
  }
  const finalInfo = probeImage(outPath);
  return {
    ...chosen,
    rawW: rawInfo.width,
    rawH: rawInfo.height,
    width: finalInfo?.width ?? 0,
    height: finalInfo?.height ?? 0
  };
}

function validateCopyGuardrails() {
  const forbiddenBrand = /\b(abi|ummi)\b/i;
  const forbiddenIndo = /\b(kelekatan|perilaku|memicu|mengelola|kesadaran|berbeda|karena|orang tua|siklus|pemicu|memvalidasi)\b/i;
  const forbiddenDash = /[\u2013\u2014]/;

  for (const asset of ASSETS) {
    if (forbiddenBrand.test(asset.prompt)) {
      throw new Error(`Guardrail violation (Abi/Ummi) in prompt for ${asset.id}`);
    }
    if (forbiddenIndo.test(asset.prompt)) {
      throw new Error(`Guardrail violation (Indonesianism) in prompt for ${asset.id}`);
    }
    if (forbiddenDash.test(asset.prompt)) {
      throw new Error(`Guardrail violation (em/en dash) in prompt for ${asset.id}`);
    }
  }
}

async function generateOne(asset, apiKey, force) {
  if (!force && fs.existsSync(asset.outPath)) {
    const stat = fs.statSync(asset.outPath);
    const info = probeImage(asset.outPath);
    console.log(`[SKIP] ${asset.id} already exists (${info?.width}x${info?.height}, ${(stat.size / 1024).toFixed(1)} KB)`);
    return { id: asset.id, status: 'skipped', width: info?.width, height: info?.height, kb: +(stat.size / 1024).toFixed(1) };
  }

  console.log(`[GEN]  ${asset.id} (${asset.kind}, ${asset.aspectRatio}, ${asset.imageSize})...`);
  let result = await callInteractions(asset, apiKey);
  if (!result.ok) {
    console.warn(`  [WARN] interactions failed (${result.status}): ${result.error}`);
    console.log(`  [FALLBACK] Trying generateContent for ${asset.id}...`);
    const fallback = await callGenerateContent(asset, apiKey);
    if (!fallback.ok) {
      console.error(`  [ERROR] generateContent failed (${fallback.status}): ${fallback.error}`);
      const bothBlocked = isQuotaOrAuthError(result.status) && isQuotaOrAuthError(fallback.status);
      return {
        id: asset.id,
        status: 'failed',
        bothBlocked,
        interactionsStatus: result.status,
        interactionsError: result.error,
        fallbackStatus: fallback.status,
        fallbackError: fallback.error
      };
    }
    result = fallback;
  }

  ensureDir(SCRATCH_DIR);
  const rawExt = getExtFromMime(result.mimeType);
  const rawPath = path.join(SCRATCH_DIR, `${asset.id}.raw${rawExt}`);
  fs.writeFileSync(rawPath, result.buffer);

  const encoded = encodeOptimizedJpeg(rawPath, asset.outPath, asset);
  console.log(
    `[OK]   ${asset.id} via ${result.endpoint} -> raw ${encoded.rawW}x${encoded.rawH} ${result.mimeType} -> jpg ${encoded.width}x${encoded.height}, ${encoded.kb.toFixed(1)} KB (q=${encoded.q})`
  );
  return {
    id: asset.id,
    status: 'ok',
    endpoint: result.endpoint,
    width: encoded.width,
    height: encoded.height,
    kb: +encoded.kb.toFixed(1),
    q: encoded.q,
    outPath: asset.outPath
  };
}

async function main() {
  validateCopyGuardrails();
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error('ERROR: GEMINI_API_KEY is not set in environment.');
    process.exit(1);
  }

  const { only, force } = parseArgs(process.argv.slice(2));
  const selected = only.length > 0 ? ASSETS.filter((a) => only.includes(a.id)) : ASSETS;

  if (only.length > 0 && selected.length === 0) {
    console.error(`ERROR: No assets matched --only ${only.join(', ')}`);
    console.error(`Valid IDs: ${ASSETS.map((a) => a.id).join(', ')}`);
    process.exit(1);
  }

  const results = [];
  for (const asset of selected) {
    const r = await generateOne(asset, apiKey, force);
    results.push(r);
    if (r.status === 'failed' && r.bothBlocked) {
      console.error('\nBLOCKED: Both interactions and generateContent returned HTTP 403/404/429.');
      console.error(JSON.stringify(r, null, 2));
      process.exit(2);
    }
  }

  const failed = results.filter((r) => r.status === 'failed');
  console.log(`\nSummary: ${results.length - failed.length}/${results.length} succeeded.`);
  if (failed.length > 0) {
    console.error('Failed:', failed.map((f) => f.id).join(', '));
    process.exit(1);
  }
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === __filename;
if (isMain) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
