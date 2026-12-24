import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const FLAGSHIP_DIR = path.join(ROOT, 'public', 'media', 'topic-posters', 'flagship');
const ART_DIR = path.join(ROOT, 'public', 'media', 'topic-posters', 'art');
const SCRATCH_DIR = 'D:\\AntigravityStorage\\scratch\\topic-posters-qc';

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

const ADAB_SAFE_ART_STYLE_PREFIX = [
  'Warm editorial hand-drawn still-life and sacred geometric illustration inspired by refined archival bookplates.',
  'Pure solid warm cream #F7F3EA background edge to edge, clean centered composition with generous empty cream margin on all sides.',
  'Expressive clean dark charcoal ink outlines #1F2421 with refined organic pen weight.',
  'Flat warm gouache color fills in muted terracotta #C84B2A, slate blue #5B7F95, sage green #567D6B, and soft ochre #D99B48.',
  'STRICTLY NON-FIGURATIVE ADAB-SAFE ART: ABSOLUTELY NO human figures, NO faces, NO silhouettes of people, NO hands, NO animals, NO birds, NO living creatures of any kind.',
  'Use only serene still-life objects, Islamic geometric star patterns, brass lanterns, carved wooden rehal stands, olive and fig botanical sprigs, ceramic vessels, arches, crescent moons, and gentle golden light rays.',
  'ABSOLUTELY NO TEXT, NO LETTERS, NO ARABIC SCRIPT, NO WORDS, NO NUMBERS, NO WATERMARKS, NO BORDERS, NO FRAMES anywhere in the image.'
].join(' ');

const INFO_STYLE_PREFIX = [
  'Viral high-save editorial Malaysian parenting infographic poster designed on clean archival warm cream #F7F3EA paper background with generous clean outer margin padding of at least 7% on all four sides.',
  'Warm hand-drawn comic editorial illustration style with expressive clean dark charcoal ink outlines #1A211E and flat warm gouache fills in terracotta #B83B1D, slate blue #5B7F95, sage green #567D6B, and soft ochre #D99B48.',
  'Modest everyday Southeast Asian family characters: mother in cozy modest tunic and neat hijab, father in simple casual shirt, expressive warm children.',
  'Top band of poster: bold crisp uppercase hand-lettered dark charcoal #1A211E headline, centered, super legible, clean spacing, with specific key words colored in terracotta #B83B1D.',
  'Middle body of poster: clean, spacious, uncluttered illustrated diagram or panels with crisp legible uppercase Bahasa Melayu labels.',
  'Bottom 7% of poster: subtle thin horizontal charcoal hairline rule centered across the page and beneath it the small crisp footer text "Nurtura Atlas" in dark charcoal.',
  'Spell every single quoted Bahasa Melayu word EXACTLY letter for letter. Do not add extra words, do not invent captions, do not include any logos, watermarks, or extra signatures.'
].join(' ');

const ADAB_SAFE_INFO_STYLE_PREFIX = [
  'Viral high-save editorial Malaysian parenting infographic poster designed on clean archival warm cream #F7F3EA paper background with generous clean outer margin padding of at least 7% on all four sides.',
  'Refined hand-drawn Islamic geometric and botanical editorial illustration style with crisp dark charcoal ink outlines #1A211E and flat warm gouache fills in terracotta #B83B1D, slate blue #5B7F95, sage green #567D6B, and soft ochre #D99B48.',
  'STRICTLY NON-FIGURATIVE ADAB-SAFE DESIGN: ABSOLUTELY NO human figures, NO faces, NO silhouettes of people, NO hands, NO animals, NO birds, NO living creatures anywhere on the poster.',
  'Top band of poster: bold crisp uppercase hand-lettered dark charcoal #1A211E headline, centered, super legible, clean spacing, with specific key words colored in terracotta #B83B1D.',
  'Middle body of poster: clean, spacious, symmetrical Islamic geometric and botanical diagram with crisp legible uppercase Bahasa Melayu labels.',
  'Bottom 7% of poster: subtle thin horizontal charcoal hairline rule centered across the page and beneath it the small crisp footer text "Nurtura Atlas" in dark charcoal.',
  'Spell every single quoted Bahasa Melayu word EXACTLY letter for letter. Do not add extra words, do not invent captions, do not include any logos, watermarks, or extra signatures.'
].join(' ');

function flagshipAsset(id, prompt, extra = {}) {
  return {
    id,
    kind: 'flagship',
    aspectRatio: '4:5',
    imageSize: '2K',
    outPath: path.join(FLAGSHIP_DIR, `${id}.jpg`),
    minW: 1080,
    minH: 1350,
    minKB: 120,
    maxKB: 950,
    prompt,
    ...extra
  };
}

function artAsset(id, scene, adabSafe = false) {
  const prefix = adabSafe ? ADAB_SAFE_ART_STYLE_PREFIX : ART_STYLE_PREFIX;
  return {
    id,
    kind: 'art',
    aspectRatio: '4:3',
    imageSize: '1K',
    outPath: path.join(ART_DIR, `${id}.jpg`),
    minW: 1000,
    minH: 750,
    minKB: 50,
    maxKB: 650,
    adabSafe,
    prompt: `${prefix} Scene: ${scene}`
  };
}

export const ASSETS = [
  // =========================================================================
  // 9 FLAGSHIP 2K FULL-INFOGRAPHIC POSTERS (4:5, imageSize: 2K)
  // =========================================================================
  flagshipAsset(
    'flagship-kurikulum-7-langkah',
    `${INFO_STYLE_PREFIX}
LAYOUT & EXACT TEXT:
- Top headline (bold uppercase hand-lettered, two centered lines): "7 LANGKAH MENDIDIK TENANG" where ONLY "7 LANGKAH" is colored terracotta #B83B1D and the rest is dark charcoal #1A211E.
- Middle 68%: A clean winding vertical stepping-stone path of 7 compact rounded horizontal cards alternating softly left and right with subtle sage green, slate blue, ochre, and cream tints. Each card has a small crisp numbered terracotta circle badge, a tiny simple editorial icon, and ONE exact bold uppercase Bahasa Melayu label:
  1. Badge "1", simple calm heart-breath icon, label "1. KENAL DIRI"
  2. Badge "2", simple brain-spark icon, label "2. FAHAM OTAK"
  3. Badge "3", simple warm hug icon, label "3. IKATAN KASIH"
  4. Badge "4", simple calm palm boundary icon, label "4. BATAS TENANG"
  5. Badge "5", simple home clock/sun icon, label "5. RITMA RUMAH"
  6. Badge "6", simple sprouting seedling icon, label "6. JIWA CEKAL"
  7. Badge "7", simple glowing crescent lantern icon, label "7. AKHLAK & DOA"
- Keep cards spacious with generous gaps and zero cramped text. Small smiling mother in neat hijab and father at the bottom waving warmly near a tiny potted olive plant.
- Bottom 7%: Thin horizontal hairline rule and crisp small centered footer text: "Nurtura Atlas".
Double check exact spelling: 7 LANGKAH MENDIDIK TENANG / 1. KENAL DIRI / 2. FAHAM OTAK / 3. IKATAN KASIH / 4. BATAS TENANG / 5. RITMA RUMAH / 6. JIWA CEKAL / 7. AKHLAK & DOA / Nurtura Atlas.`
  ),

  flagshipAsset(
    'flagship-kompas-6-fasa-usia',
    `${INFO_STYLE_PREFIX}
LAYOUT & EXACT TEXT:
- Top headline (bold uppercase hand-lettered, two centered lines): "KOMPAS 6 FASA USIA ANAK" where ONLY "6 FASA" is colored terracotta #B83B1D and the rest is dark charcoal #1A211E.
- Middle 68%: Clean 2-column by 3-row grid of 6 rounded warm editorial cards connected by gentle dotted pathway arrows in order from top-left to bottom-right. Each card shows one charming full-body modest Southeast Asian child milestone vignette plus ONE crisp uppercase age-and-keyword label centered beneath it:
  1. Swaddled smiling baby cradled safely in mother's arms -> "0-1 BAYI: SELAMAT"
  2. Curious toddler exploring wooden blocks on floor -> "1-3 KECIL: TEROKA"
  3. Joyful young child playing pretend with paper kite/blocks -> "3-6 AWAL: MAIN"
  4. Focused school-age child fixing a small craft/book at desk -> "6-12 TENGAH: KEMAHIRAN"
  5. Calm modest teenager walking side by side talking warmly with father -> "12-18 REMAJA: MARUAH"
  6. Confident young adult sharing tea warmly with smiling parents -> "18+ DEWASA: SAHABAT"
- Bottom 7%: Thin horizontal hairline rule and crisp small centered footer text: "Nurtura Atlas".
Double check exact spelling: KOMPAS 6 FASA USIA ANAK / 0-1 BAYI: SELAMAT / 1-3 KECIL: TEROKA / 3-6 AWAL: MAIN / 6-12 TENGAH: KEMAHIRAN / 12-18 REMAJA: MARUAH / 18+ DEWASA: SAHABAT / Nurtura Atlas.`
  ),

  flagshipAsset(
    'flagship-4-zon-otak-anak',
    `${INFO_STYLE_PREFIX}
LAYOUT & EXACT TEXT:
- Top headline (bold uppercase hand-lettered, two centered lines): "4 ZON OTAK & EMOSI ANAK" where ONLY "4 ZON" is colored terracotta #B83B1D and the rest is dark charcoal #1A211E.
- Middle 68%: 4 clean stacked horizontal color-coded rounded bands arranged clearly from top (calm) down to bottom (storm) like a calm-to-storm zone chart with generous spacing between bands. Each band has a small clean expressive face/brain weather icon on the left, the bold uppercase zone name, and ONE short uppercase parent action below it:
  1. Top band (soft sage green #567D6B light tint, peaceful sun icon): Title "ZON TENANG" | Action "AJAR & BERMAIN"
  2. Second band (soft ochre #D99B48 light tint, small spark icon): Title "ZON PERCIKAN" | Action "DENGAR & PELUK"
  3. Third band (soft slate blue #5B7F95 light tint, tilting wave icon): Title "ZON TERBALIK" | Action "BISIK & TUNGGU"
  4. Fourth band (soft terracotta #B83B1D light tint, raincloud lightning icon): Title "ZON RIBUT" | Action "LINDUNGI & DIAM"
- Keep right side of each band featuring a tiny clean illustration of a calm parent supporting the child appropriately.
- Bottom 7%: Thin horizontal hairline rule and crisp small centered footer text: "Nurtura Atlas".
Double check exact spelling: 4 ZON OTAK & EMOSI ANAK / ZON TENANG / AJAR & BERMAIN / ZON PERCIKAN / DENGAR & PELUK / ZON TERBALIK / BISIK & TUNGGU / ZON RIBUT / LINDUNGI & DIAM / Nurtura Atlas.`
  ),

  flagshipAsset(
    'flagship-roda-7-teras-tarbiyah',
    `${ADAB_SAFE_INFO_STYLE_PREFIX}
LAYOUT & EXACT TEXT:
- Top headline (bold uppercase hand-lettered, two centered lines): "RODA 7 TERAS TARBIYAH" where ONLY "7 TERAS" is colored terracotta #B83B1D and the rest is dark charcoal #1A211E.
- Center focal artwork (occupying middle 66%): A breathtaking symmetrical circular Islamic geometric mandala wheel with a fine warm brass-ochre octagonal star hub in the center (containing only a tiny glowing lantern silhouette and geometric star, NO text inside center). Surrounding the hub are 7 equal clean wedge petals colored softly in alternating muted cream, sage green, soft slate blue, and warm ochre tints, framed by delicate botanical olive sprig accents outside the rim.
- Inside each of the 7 wedges arranged clearly clockwise starting at top, place ONE crisp simple non-figurative icon and ONE bold uppercase Bahasa Melayu word:
  1. Glowing brass lantern icon -> "IMAN"
  2. Small blooming olive branch icon -> "AKHLAK"
  3. Gentle stylized water droplet & leaf icon -> "JASMANI"
  4. Open plain book on wooden rehal icon -> "AQLI"
  5. Calm crescent wave & serene lotus icon -> "NAFSIYYAH"
  6. Interlocking geometric knot pattern icon -> "IJTIMAI"
  7. Modest woven shield & crescent icon -> "HAYA"
- Remember: STRICTLY NO faces, NO people, NO hands, NO birds, NO animals, NO Arabic letters.
- Bottom 7%: Thin horizontal hairline rule and crisp small centered footer text: "Nurtura Atlas".
Double check exact spelling: RODA 7 TERAS TARBIYAH / IMAN / AKHLAK / JASMANI / AQLI / NAFSIYYAH / IJTIMAI / HAYA / Nurtura Atlas.`,
    { adabSafe: true }
  ),

  flagshipAsset(
    'flagship-peta-tenang-krisis',
    `${INFO_STYLE_PREFIX}
LAYOUT & EXACT TEXT:
- Top headline (bold uppercase hand-lettered, two centered lines): "3 LANGKAH SAAT GENTING" where ONLY "3 LANGKAH" is colored terracotta #B83B1D and the rest is dark charcoal #1A211E.
- Middle 68%: 3 spacious stacked horizontal rounded comic panels with thin charcoal outlines and generous breathing room between them, ordered top to bottom with subtle downward connector arrows:
  1. Top panel (soft slate blue #5B7F95 tint): Calm mother in neat hijab closing eyes slightly with hand on chest exhaling slowly while shoulders drop. Crisp bold uppercase label: "1. TENANGKAN DIRI DULU".
  2. Middle panel (soft ochre #D99B48 tint): Calm father kneeling close shielding a crying young child gently in a safe protective side embrace away from sharp objects. Crisp bold uppercase label: "2. HADIR & LINDUNGI".
  3. Bottom panel (soft sage green #567D6B tint): Calm parents and settled child sitting together peacefully sharing a glass of water and warm listening conversation. Crisp bold uppercase label: "3. BAIKI SELEPAS REDA".
- Bottom 7%: Thin horizontal hairline rule and crisp small centered footer text: "Nurtura Atlas".
Double check exact spelling: 3 LANGKAH SAAT GENTING / 1. TENANGKAN DIRI DULU / 2. HADIR & LINDUNGI / 3. BAIKI SELEPAS REDA / Nurtura Atlas.`
  ),

  flagshipAsset(
    'flagship-3-teras-50-buku',
    `${INFO_STYLE_PREFIX}
LAYOUT & EXACT TEXT:
- Top headline (bold uppercase hand-lettered, two centered lines): "3 TERAS ILMU KEIBUBAPAAN" where ONLY "3 TERAS" is colored terracotta #B83B1D and the rest is dark charcoal #1A211E.
- Middle 68%: A graceful architectural editorial illustration of 3 sturdy classical columns standing side by side rooted on warm ground, arching upward to support a lush peaceful olive-green family home tree sheltering a small minimalist house at the crown (with a warm glowing window). Keep silhouettes clean and uncluttered with ZERO extra tiny text.
- On or cleanly directly beneath each of the 3 vertical pillars, place ONE crisp icon and ONE bold uppercase Bahasa Melayu label:
  1. Left pillar (soft slate blue #5B7F95, minimal brain/compass icon): "SAINS OTAK"
  2. Center pillar (soft terracotta #B83B1D, minimal warm home/heart icon): "AMALAN KELUARGA"
  3. Right pillar (soft sage green #567D6B, minimal brass lantern/rehal icon): "HIKMAH TARBIYAH"
- Bottom 7%: Thin horizontal hairline rule and crisp small centered footer text: "Nurtura Atlas".
Double check exact spelling: 3 TERAS ILMU KEIBUBAPAAN / SAINS OTAK / AMALAN KELUARGA / HIKMAH TARBIYAH / Nurtura Atlas.`
  ),

  flagshipAsset(
    'flagship-pasukan-ibu-ayah',
    `${INFO_STYLE_PREFIX}
LAYOUT & EXACT TEXT:
- Top headline (bold uppercase hand-lettered, two centered lines): "KESATUAN IBU & AYAH" where ONLY "KESATUAN" is colored terracotta #B83B1D and the rest is dark charcoal #1A211E.
- Middle 68%: Clean 2x2 grid of 4 rounded square editorial panels with crisp charcoal outlines and generous cream gaps between panels. Each panel features warm modest Southeast Asian parents (mother in neat hijab, father in simple shirt) and ONE bold uppercase Bahasa Melayu label clearly placed at the bottom of the panel:
  1. Top-left panel (soft sage green tint): Mother and father standing calmly side by side hand-in-hand presenting a united gentle front. Label: "SATU PASUKAN"
  2. Top-right panel (soft ochre tint): Mother and father sitting peacefully at a small table with two warm tea cups and a plain blank notebook talking calmly. Label: "SYURA MINGGUAN"
  3. Bottom-left panel (soft slate blue tint): Mother and father gently apologizing with soft hands over hearts, warm humble reconciliation in front of a calm child. Label: "SEGERA MINTA MAAF"
  4. Bottom-right panel (warm cream tint): Parents smiling alongside supportive modest grandparent and family circle around a warm doorway. Label: "SOKONGAN KELUARGA"
- Bottom 7%: Thin horizontal hairline rule and crisp small centered footer text: "Nurtura Atlas".
Double check exact spelling: KESATUAN IBU & AYAH / SATU PASUKAN / SYURA MINGGUAN / SEGERA MINTA MAAF / SOKONGAN KELUARGA / Nurtura Atlas.`
  ),

  flagshipAsset(
    'flagship-10-hukum-pertemuan',
    `${INFO_STYLE_PREFIX}
LAYOUT & EXACT TEXT:
- Top headline (bold uppercase hand-lettered, two centered lines): "TITIK TEMU SAINS & HIKMAH" where ONLY "TITIK TEMU" is colored terracotta #B83B1D and the rest is dark charcoal #1A211E.
- Middle 68%: A clean balanced 5-row illustrated bridge diagram. On the far top-left column header show a small slate blue leaf/brain emblem with NO extra text, on the far top-right show a small sage green lantern emblem with NO extra text, and in the center show 5 crisp rounded horizontal bridge stones stacked vertically with fine ink connectors. Each stone has ONE small icon and ONE bold uppercase Bahasa Melayu phrase:
  1. Soft sage tint, gentle breath icon: "TENANG DAHULU"
  2. Soft ochre tint, warm heart-eye icon: "HUBUNG SEBELUM TEGUR"
  3. Soft slate blue tint, balanced scale/palm icon: "MESRA & TEGAS"
  4. Warm cream tint, parent walking ahead with child following footsteps icon: "TELADAN QUDWAH"
  5. Soft terracotta-tinted cream, gentle clasped hands/mending thread icon: "BAIKI BILA TERSILAP"
- Bottom 7%: Thin horizontal hairline rule and crisp small centered footer text: "Nurtura Atlas".
Double check exact spelling: TITIK TEMU SAINS & HIKMAH / TENANG DAHULU / HUBUNG SEBELUM TEGUR / MESRA & TEGAS / TELADAN QUDWAH / BAIKI BILA TERSILAP / Nurtura Atlas.`
  ),

  flagshipAsset(
    'flagship-laluan-anak-istimewa-my',
    `${INFO_STYLE_PREFIX}
LAYOUT & EXACT TEXT:
- Top headline (bold uppercase hand-lettered, two centered lines): "LALUAN ANAK ISTIMEWA MALAYSIA" where ONLY "ANAK ISTIMEWA" is colored terracotta #B83B1D and the rest is dark charcoal #1A211E.
- Middle 68%: A hopeful, gentle winding roadmap curve moving smoothly down from top to bottom through 5 clearly numbered milestone stops alternating left and right with warm cream, sage green, slate blue, and ochre circular markers. Each stop has a small warm editorial illustration beside a bold uppercase Bahasa Melayu label:
  1. Stop "1" (friendly clinic stethoscope icon, calm mother and young child): "1. SARINGAN KKM"
  2. Stop "2" (warm caring doctor speaking gently with parents): "2. RUJUKAN PEDIATRIK"
  3. Stop "3" (playful wooden blocks and speech-play therapy table): "3. TERAPI AWAL"
  4. Stop "4" (clean plain card emblem and caring handshake): "4. KAD OKU JKM"
  5. Stop "5" (bright welcoming school doorway with smiling teacher and child): "5. PPKI & SOKONGAN"
- Bottom 7%: Thin horizontal hairline rule and crisp small centered footer text: "Nurtura Atlas".
Double check exact spelling: LALUAN ANAK ISTIMEWA MALAYSIA / 1. SARINGAN KKM / 2. RUJUKAN PEDIATRIK / 3. TERAPI AWAL / 4. KAD OKU JKM / 5. PPKI & SOKONGAN / Nurtura Atlas.`
  ),

  // =========================================================================
  // 54 EDITORIAL STORYBOOK ILLUSTRATIONS (4:3, imageSize: 1K, ZERO TEXT)
  // =========================================================================

  // --- Curriculum (7) ---
  artAsset(
    'curriculum-01',
    'A calm mother wearing a modest sage green tunic and neat cream hijab pausing beside a simple kitchen table with a spilled cup of water nearby, placing one hand gently over her heart and exhaling peacefully with closed eyes while her shoulders drop. Pure calm self-regulation vignette on wide solid warm cream #F7F3EA background.'
  ),
  artAsset(
    'curriculum-02',
    'A caring father in a slate blue sweater kneeling down gently beside a small frustrated child sitting next to toppled wooden blocks. Above the child float a few tiny delicate hand-drawn curling cloud lines fading into a gentle golden sunbeam as the father listens warmly. Wide solid warm cream #F7F3EA margin.'
  ),
  artAsset(
    'curriculum-03',
    'A tender mother in a terracotta cardigan and neat hijab wrapping her smiling young child in a full warm protective embrace on a small woven mat, safe and deeply cherished. Simple cozy vignette centered with generous solid warm cream #F7F3EA margin all around.'
  ),
  artAsset(
    'curriculum-04',
    'A grounded calm father wearing a sage shirt standing near a simple wooden doorway sketch, holding one gentle relaxed open palm outward as a kind clear boundary while keeping soft warm eye contact with a child holding a wooden toy, feeling safe and respected. Wide solid warm cream #F7F3EA background.'
  ),
  artAsset(
    'curriculum-05',
    'A peaceful minimalist home corner vignette showing a low wooden toy shelf with a few neatly spaced natural wooden blocks, a woven basket, a small potted green plant, and a young child quietly stacking a ring while a parent sets a warm glass bowl nearby. Wide solid warm cream #F7F3EA margin.'
  ),
  artAsset(
    'curriculum-06',
    'A determined smiling young boy in an ochre shirt leaning forward carefully tying his own shoelaces on a low wooden bench, while his calm mother in a modest slate blue tunic crouches a step back watching proudly with relaxed hands folded gently. Wide solid warm cream #F7F3EA background.'
  ),
  artAsset(
    'curriculum-07',
    'A warm Southeast Asian family (mother in modest hijab, father, and two children) watering a small blooming olive sapling together beside a glowing brass lantern on a low porch step, radiating gratitude, kindness, and quiet purpose. Wide solid warm cream #F7F3EA margin.'
  ),

  // --- Age Stages (6) ---
  artAsset(
    'stage-newborn',
    'A serene mother in a cozy cream hijab and soft sage tunic gently cradling a peaceful swaddled newborn baby against her chest near her shoulder while a smiling father in a slate blue shirt rests a tender hand warmly beside them. Intimate quiet bonding vignette on pure solid warm cream #F7F3EA background.'
  ),
  artAsset(
    'stage-toddler',
    'A joyful curious toddler in ochre overalls kneeling on the ground exploring a small wooden tray of smooth pebbles, a leaf, and a toy watering can, while a calm parent sits warmly close behind on a cushion watching attentively. Generous solid warm cream #F7F3EA margin.'
  ),
  artAsset(
    'stage-early',
    'Two delighted young children aged around five pretending together with a simple cardboard box turned into a little boat and a billowing slate blue scarf sail, laughing with bright imagination on a soft cream floor with one tiny wooden duck beside them. Wide solid warm cream #F7F3EA margin.'
  ),
  artAsset(
    'stage-middle',
    'A proud eight-year-old girl wearing a modest sage tunic sitting at a low wooden desk happily building a small wooden birdhouse model with simple craft tools, while her encouraging father crouches nearby holding one spare piece gently. Wide solid warm cream #F7F3EA background.'
  ),
  artAsset(
    'stage-teen',
    'A calm father in a simple shirt and his teenage son in a slate blue jacket walking side by side in unhurried peaceful conversation carrying two warm paper cups of tea, relaxed open posture and mutual dignity. Simple clean ground shadow, wide solid warm cream #F7F3EA margin.'
  ),
  artAsset(
    'stage-adult',
    'A heartwarming reunion vignette of smiling parents (mother in modest cream hijab, father in sage sweater) seated comfortably on two simple chairs sharing warm cups of tea and joyful laughter with their grown adult daughter and son seated as trusted friends. Wide solid warm cream #F7F3EA background.'
  ),

  // --- Convergence Laws (10) ---
  artAsset(
    'law-01',
    'A peaceful mother in a neat hijab sitting quietly on a floor cushion taking a slow calm breath with a gentle hand over her heart, while right beside her a small anxious toddler mirrors her calm posture and begins resting their head near her knee. Wide solid warm cream #F7F3EA margin.'
  ),
  artAsset(
    'law-02',
    'A gentle father kneeling all the way down to exact eye level with a tearful child, placing a warm soothing hand lightly on the child shoulder and listening closely before offering any guidance. Pure warm cream #F7F3EA background, generous margin.'
  ),
  artAsset(
    'law-03',
    'A calm visual balance scene: a mother in a terracotta tunic holding her child safely by the hand with warmth while gently standing firm at the edge of a simple chalked garden path line representing loving structure and safe freedom. Wide solid warm cream #F7F3EA background.'
  ),
  artAsset(
    'law-04',
    'A heartwarming everyday modeling vignette: a smiling father neatly placing a small mobile phone face-down inside a wooden bowl on a low table and opening a blank picture book, while his young child right beside him mirrors the exact gesture placing a toy car down to sit together. Wide solid warm cream #F7F3EA margin.'
  ),
  artAsset(
    'law-05',
    'A focused young child carefully climbing up a sturdy small step stool reaching to pour water slowly from a tiny ceramic pitcher into a cup without spilling, while a calm parent stands silently nearby with hands gently behind their back smiling in quiet trust. Wide solid warm cream #F7F3EA background.'
  ),
  artAsset(
    'law-06',
    'A compassionate mother kneeling near a small hunched upset child holding a wooden puzzle piece that will not fit, looking gently with curious empathetic eyes instead of scolding, helping the child notice a simple calm shape beside them. Wide solid warm cream #F7F3EA margin.'
  ),
  artAsset(
    'law-07',
    'Two joyful children playing freely outdoors beneath a leafy sage green tree branch, one balancing playfully along a fallen wooden log and the other collecting soft autumn leaves in a woven basket, unhurried childhood rhythm on wide solid warm cream #F7F3EA background.'
  ),
  artAsset(
    'law-08',
    'Two smiling siblings standing happily side by side celebrating their completely different creations: one holding up a bright painted botanical clay pot and the other proudly holding a neat little paper airplane, with a loving parent smiling equally at both. Wide solid warm cream #F7F3EA margin.'
  ),
  artAsset(
    'law-09',
    'A humble caring father sitting on the edge of a small wooden bed offering a sincere gentle apology to his young daughter, resting one hand gently over his heart while extending the other warm open hand in reconciliation as she smiles forgivingly. Wide solid warm cream #F7F3EA background.'
  ),
  artAsset(
    'law-10',
    'A calm modest mother in a sage hijab sitting respectfully beside her older teenage daughter at a cozy low table listening like a trusted mentor, while a small soft brass lantern glows quietly beside a teapot casting serene warm ochre light. Wide solid warm cream #F7F3EA margin.'
  ),

  // --- Special Needs (8) ---
  artAsset(
    'sn-overview',
    'A joyful inclusive group of three diverse young Southeast Asian children playing peacefully together around a low wooden craft table with natural blocks, one wearing soft slate blue headphones, one wearing round glasses, smiling together warmly as a caring mother observes lovingly. Wide solid warm cream #F7F3EA margin.'
  ),
  artAsset(
    'sn-adhd',
    'An energetic smiling boy wearing an ochre shirt bouncing enthusiastically while balancing on a soft round wobble cushion tossing a soft knitted ball to his patient laughing father in a sage sweater, celebrating active kinetic focus. Wide solid warm cream #F7F3EA background.'
  ),
  artAsset(
    'sn-autism',
    'A calm happy young child wearing cozy slate blue noise-canceling headphones sitting peacefully on a soft woven mat lining up colorful wooden blocks in a soothing neat arc beside a patient mother quietly mirroring the play at a respectful comfortable distance. Wide solid warm cream #F7F3EA margin.'
  ),
  artAsset(
    'sn-dyslexia',
    'A gentle mother in a neat terracotta hijab sitting warmly beside her smiling school-age son tracing tactile curved shapes together in a shallow wooden tray filled with soft ochre sand, making learning hands-on, multisensory, and joyful without any letters or writing. Wide solid warm cream #F7F3EA background.'
  ),
  artAsset(
    'sn-speech',
    'A warm father kneeling close face-to-face with a curious toddler holding up a bright red painted wooden apple toy near his smiling mouth, sharing joyful expressive eye contact and back-and-forth gestures as the child points excitedly. Pure cream #F7F3EA background, no speech bubbles, no text.'
  ),
  artAsset(
    'sn-sensory',
    'A calm cozy sensory corner vignette showing a young girl wrapped snugly like a gentle burrito inside a soft sage green weighted knit blanket holding a smooth warm wooden spoon and soft plush pillow on a floor cushion, eyes peacefully relaxed. Wide solid warm cream #F7F3EA margin.'
  ),
  artAsset(
    'sn-gdd',
    'A warm supportive milestone vignette showing a smiling toddler taking a steady joyful step forward along a wooden stepping bar cheered gently by a crouching mother in a cream hijab holding a wooden stacking ring, celebrating every tiny victory at the child own pace. Wide solid warm cream #F7F3EA background.'
  ),
  artAsset(
    'sn-malaysia',
    'A hopeful supportive community vignette: a modest Malaysian mother in a neat hijab and smiling father holding hands with their happy young child walking warmly toward a welcoming clinic-and-school archway where a friendly smiling teacher waits with an open gentle wave. Wide solid warm cream #F7F3EA margin.'
  ),

  // --- Parents Hub (6) ---
  artAsset(
    'parents-pillars',
    'A loving Southeast Asian mother in a neat modest tunic and hijab standing shoulder to shoulder with a smiling father in a simple shirt behind their two happy young children, framed gently by two sprouting olive sprigs on left and right symbolizing balanced care and partnership. Wide solid warm cream #F7F3EA margin.'
  ),
  artAsset(
    'parents-coparenting',
    'A harmonious mother and father calmly cooperating in everyday home life: one gently tying a child backpack while the other hands over a warm folded lunch cloth, exchanging appreciative gentle smiles of mutual teamwork. Wide solid warm cream #F7F3EA background.'
  ),
  artAsset(
    'parents-single-mother',
    'A strong graceful single mother wearing a modest slate blue tunic and cream hijab walking steadily forward holding hands warmly with her smiling teenage son, tall calm posture filled with quiet dignity, warmth, and resilience. Soft grounded shadow, wide solid warm cream #F7F3EA margin.'
  ),
  artAsset(
    'parents-single-father',
    'A devoted gentle single father in a sage green sweater carefully braiding or neatly clipping a hair ribbon for his smiling young daughter before school, tender protective patience radiating from his posture. Generous solid warm cream #F7F3EA margin.'
  ),
  artAsset(
    'parents-repair',
    'A quiet heartfelt reconciliation between husband and wife (mother in modest hijab, father in casual shirt) seated near each other on a soft wooden bench, father passing a warm cup of tea gently with a sincere humble expression and mother smiling warmly as tension melts away. Wide solid warm cream #F7F3EA background.'
  ),
  artAsset(
    'parents-shura',
    'A calm evening family council vignette: parents seated around a low wooden coffee table with two warm ceramic teacups, a small brass teapot, and a simple blank wooden clipboard resting calmly beside a glowing soft ochre lantern. Listening attentively to each other on wide solid warm cream #F7F3EA margin.'
  ),

  // --- Studio Labs (8) ---
  artAsset(
    'studio-brain-calm',
    'A peaceful young child sitting cross-legged gently stacking smooth river pebbles on a soft cream floor mat while warm soft sage green botanical waves float softly in the airy space behind them, illustrating a calm settled nervous system. Wide solid warm cream #F7F3EA margin.'
  ),
  artAsset(
    'studio-brain-storm',
    'An expressive young child covering their ears tightly in the middle of a swirling hand-drawn slate blue and terracotta gust of gentle stormy wind lines, while a steady grounded parent kneels calmly just beside the swirl offering a quiet warm open hand. Wide solid warm cream #F7F3EA background.'
  ),
  artAsset(
    'studio-scenario',
    'A thoughtful caring mother standing at a gentle fork of two simple chalk-drawn paths on the cream floor: one path shaded with tiny dark spiky pebbles and the other lined with soft sage olive leaves and warm ochre sunshine, pausing wisely to choose the calm path. Wide solid warm cream #F7F3EA margin.'
  ),
  artAsset(
    'studio-tarbiyah',
    'A serene symmetrical sacred Islamic geometric rosette medallion woven delicately from sage green, slate blue, soft ochre, and muted terracotta interlocking eight-pointed star tiles, framed on left and right by two small curved olive branches resting around a glowing minimal brass lantern at the center. STRICTLY non-figurative, zero humans, zero text.',
    true
  ),
  artAsset(
    'studio-translator',
    'A gentle side-by-side storytelling vignette without any boxes or text: a mother kneeling peacefully placing one hand softly over her own mouth while listening warmly with curious open eyes as her child gestures explaining a fallen wooden cup, shifting frustration into calm dialogue. Wide solid warm cream #F7F3EA background.'
  ),
  artAsset(
    'studio-love-biology',
    'A glowing tender vignette of a father giving his laughing young daughter a gentle piggyback or warm chest-to-chest hug while delicate minimal warm ochre glowing dots and soft botanical heart-leaves drift gently between them suggesting deep warmth and bonding. Wide solid warm cream #F7F3EA margin.'
  ),
  artAsset(
    'studio-dignity-modesty',
    'A calm respectful conversation vignette of a modest mother in a cozy cream hijab sitting comfortably with her preteen daughter near a simple potted plant, speaking openly and warmly with kind protective dignity and relaxed shoulders. Wide solid warm cream #F7F3EA background.'
  ),
  artAsset(
    'studio-reset-breath',
    'A serene parent sitting calmly upright on a simple wooden chair with eyes gently closed, palms resting open upward on their lap, exhaling slowly alongside one delicate hand-drawn curling ribbon of cool slate blue and sage air drifting upward peacefully. Wide solid warm cream #F7F3EA margin.'
  ),

  // --- Library Pillars & Wisdom (5) ---
  artAsset(
    'pillar-science',
    'A warm minimalist editorial still-life and family vignette showing a thoughtful father and curious young child observing a small magnifying glass over a fresh green leaf beside a tidy stack of plain colorful hardcover books and a simple wooden compass on a low table. Zero text on books. Wide solid warm cream #F7F3EA margin.'
  ),
  artAsset(
    'pillar-practice',
    'A cheerful cozy family kitchen corner vignette: a mother in a modest tunic and hijab, father, and young child happily folding clean soft linen towels and arranging ceramic bowls together on a sturdy wooden table, portraying simple joyful everyday family habits. Wide solid warm cream #F7F3EA background.'
  ),
  artAsset(
    'pillar-islamic',
    'A tranquil still-life arrangement of an intricately carved wooden rehal book stand holding an open blank warm parchment volume beside a slender antique brass lantern emitting soft ochre light, a coiled string of muted terracotta wooden prayer beads, and a fresh olive sprig. STRICTLY non-figurative, zero humans, zero text, zero Arabic script.',
    true
  ),
  artAsset(
    'wisdom-quran-nur',
    'A serene sunlit carved wooden rehal stand resting on a soft folded sage green woven mat, holding an open cream book whose blank pages radiate gentle warm golden ochre rays of light upward inside a delicate minimal pointed Islamic archway framed by tiny crescent leaves. STRICTLY non-figurative, zero humans, zero text, zero Arabic script.',
    true
  ),
  artAsset(
    'wisdom-dua-rahmah',
    'A quiet contemplative twilight botanical still-life showing a glowing warm brass courtyard lantern suspended inside a subtle terracotta archway above a serene ceramic water bowl reflecting a delicate crescent moon and one tiny ochre star, flanked by blooming white jasmine and olive branches. STRICTLY non-figurative, zero humans, zero text.',
    true
  ),

  // --- Crisis Playbook Themes (4) ---
  artAsset(
    'crisis-meltdown',
    'A crying young child seated on the floor hugging a soft terracotta cushion mid-tantrum while a calm grounded mother in a neat hijab sits quietly nearby on the floor keeping a steady safe distance with relaxed open hands, waiting patiently as the emotional storm passes. Wide solid warm cream #F7F3EA background.'
  ),
  artAsset(
    'crisis-siblings',
    'Two young siblings sitting slightly apart on a soft woven rug after tugging on the same simple wooden train, while a calm neutral father crouches equally between both children holding the toy steadily at heart level inviting them gently to listen to each other. Wide solid warm cream #F7F3EA margin.'
  ),
  artAsset(
    'crisis-teen-bridge',
    'A quiet hopeful doorstep vignette: a shut-down modest teenager sitting on the bottom step of a simple porch hugging knees looking thoughtfully away, while a patient caring parent places two warm mugs of tea quietly beside the step and sits calmly nearby leaving room to talk when ready. Wide solid warm cream #F7F3EA background.'
  ),
  artAsset(
    'crisis-safety-taubah',
    'A deeply compassionate restoration vignette: a humbled remorseful teenager sitting quietly with bowed head beside a gentle father who wraps one steady supportive arm around their shoulders pointing softly toward a tiny hopeful green sprout growing beside a warm golden doorway of light. Wide solid warm cream #F7F3EA margin.'
  )
];

function parseArgs(argv) {
  const only = [];
  let force = false;
  let concurrency = 3;
  let ingest = null;
  let ingestJson = null;
  let dumpPrompts = null;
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
    } else if (arg === '--concurrency' && i + 1 < argv.length) {
      const parsed = Number.parseInt(argv[i + 1], 10);
      i += 1;
      if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 8) concurrency = parsed;
    } else if (arg.startsWith('--concurrency=')) {
      const parsed = Number.parseInt(arg.slice('--concurrency='.length), 10);
      if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 8) concurrency = parsed;
    } else if (arg === '--ingest' && i + 2 < argv.length) {
      ingest = { id: argv[i + 1], sourcePath: argv[i + 2] };
      i += 2;
    } else if (arg === '--ingest-json' && i + 1 < argv.length) {
      ingestJson = argv[i + 1];
      i += 1;
    } else if (arg === '--dump-prompts' && i + 1 < argv.length) {
      dumpPrompts = argv[i + 1];
      i += 1;
    }
  }
  return { only, force, concurrency, ingest, ingestJson, dumpPrompts };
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

function sampleCornerPadColor(filePath, info) {
  const fallback = '0xF7F3EA';
  if (!info || info.width < 40 || info.height < 40) return fallback;
  const coords = [
    [4, 4],
    [info.width - 16, 4],
    [4, info.height - 16],
    [info.width - 16, info.height - 16]
  ];
  const samples = [];
  for (const [x, y] of coords) {
    const res = spawnSync(
      'ffmpeg',
      ['-v', 'error', '-i', filePath, '-vf', `crop=12:12:${x}:${y},scale=1:1,format=rgb24`, '-f', 'rawvideo', 'pipe:1'],
      { maxBuffer: 64 }
    );
    if (res.status === 0 && res.stdout && res.stdout.length >= 3) {
      const r = res.stdout[0];
      const g = res.stdout[1];
      const b = res.stdout[2];
      // Only trust warm light cream corners; otherwise stick to archival #F7F3EA.
      if (r >= 220 && g >= 215 && b >= 200) {
        samples.push([r, g, b]);
      }
    }
  }
  if (samples.length === 0) return fallback;
  const avgR = Math.round(samples.reduce((s, p) => s + p[0], 0) / samples.length);
  const avgG = Math.round(samples.reduce((s, p) => s + p[1], 0) / samples.length);
  const avgB = Math.round(samples.reduce((s, p) => s + p[2], 0) / samples.length);
  const toHex = (n) => n.toString(16).padStart(2, '0').toUpperCase();
  return `0x${toHex(avgR)}${toHex(avgG)}${toHex(avgB)}`;
}

function parseAspectRatio(ratioStr) {
  const [w, h] = ratioStr.split(':').map(Number);
  return w && h ? w / h : 1;
}

function encodeOptimizedJpeg(rawPath, outPath, asset) {
  ensureDir(path.dirname(outPath));
  const rawInfo = probeImage(rawPath);
  if (!rawInfo) throw new Error(`ffprobe could not inspect raw image: ${rawPath}`);

  const targetRatio = parseAspectRatio(asset.aspectRatio);
  const rawRatio = rawInfo.width / rawInfo.height;
  const ratioDiff = Math.abs(rawRatio - targetRatio) / targetRatio;

  const filters = [];
  let padColor = '0xF7F3EA';
  if (ratioDiff > 0.015 || rawInfo.width < asset.minW || rawInfo.height < asset.minH) {
    // Compute exact target canvas preserving targetRatio and >= minW/minH while keeping native crispness.
    let targetW = asset.minW;
    let targetH = asset.minH;
    if (rawInfo.width > targetW || rawInfo.height > targetH) {
      if (rawRatio > targetRatio) {
        targetW = Math.max(asset.minW, Math.round(rawInfo.width / 2) * 2);
        targetH = Math.max(asset.minH, Math.round(targetW / targetRatio / 2) * 2);
      } else {
        targetH = Math.max(asset.minH, Math.round(rawInfo.height / 2) * 2);
        targetW = Math.max(asset.minW, Math.round((targetH * targetRatio) / 2) * 2);
      }
    }
    if (ratioDiff > 0.015) {
      padColor = sampleCornerPadColor(rawPath, rawInfo);
    }
    filters.push(
      `scale=${targetW}:${targetH}:force_original_aspect_ratio=decrease:flags=lanczos`,
      `pad=${targetW}:${targetH}:(ow-iw)/2:(oh-ih)/2:color=${padColor}`
    );
  }

  const runEncode = (q) => {
    const args = ['-y', '-i', rawPath];
    if (filters.length > 0) args.push('-vf', filters.join(','));
    args.push('-q:v', String(q), '-pix_fmt', 'yuvj420p', '-frames:v', '1', outPath);
    const proc = spawnSync('ffmpeg', args, { encoding: 'utf8' });
    if (proc.status !== 0) {
      throw new Error(`ffmpeg failed (q=${q}): ${proc.stderr.slice(-400)}`);
    }
    const stat = fs.statSync(outPath);
    return { q, kb: stat.size / 1024, size: stat.size };
  };

  const qValues = asset.kind === 'flagship' ? [3, 4, 5, 6, 7, 8, 9] : [3, 4, 5, 6, 7, 8];
  let chosen = null;

  for (const q of qValues) {
    chosen = runEncode(q);
    if (chosen.kb <= asset.maxKB) break;
  }

  // If clean minimal cream art happens to encode slightly below minKB at q=3, bump to q=2.
  if (chosen && chosen.kb < asset.minKB && chosen.q === 3) {
    const higher = runEncode(2);
    if (higher.kb <= asset.maxKB) chosen = higher;
  }

  if (!hasJpegSoi(outPath)) {
    throw new Error(`Output JPEG missing SOI 0xFF 0xD8: ${outPath}`);
  }
  const finalInfo = probeImage(outPath);
  return {
    ...chosen,
    padColor,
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

  const expectedIds = new Set();
  for (const asset of ASSETS) {
    if (expectedIds.has(asset.id)) {
      throw new Error(`Duplicate asset id: ${asset.id}`);
    }
    expectedIds.add(asset.id);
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
  if (ASSETS.length !== 63) {
    throw new Error(`Expected 63 assets, found ${ASSETS.length}`);
  }
}

async function generateOne(asset, apiKey, force) {
  if (!force && fs.existsSync(asset.outPath) && hasJpegSoi(asset.outPath)) {
    const stat = fs.statSync(asset.outPath);
    const info = probeImage(asset.outPath);
    if (info && info.width >= asset.minW && info.height >= asset.minH) {
      const kb = stat.size / 1024;
      if (kb >= asset.minKB && kb <= asset.maxKB) {
        console.log(`[SKIP] ${asset.id} (${info.width}x${info.height}, ${kb.toFixed(1)} KB)`);
        return { id: asset.id, status: 'skipped', kind: asset.kind, width: info.width, height: info.height, kb: +kb.toFixed(1) };
      }
    }
  }

  console.log(`[GEN]  ${asset.id} (${asset.kind}, ${asset.aspectRatio}, ${asset.imageSize})...`);
  let result;
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      result = await callInteractions(asset, apiKey);
    } catch (err) {
      result = { ok: false, status: 0, error: String(err?.message || err), endpoint: 'interactions' };
    }
    if (result.ok) break;

    console.warn(`  [WARN] ${asset.id} interactions (${result.status}): ${result.error}`);
    let fallback;
    try {
      fallback = await callGenerateContent(asset, apiKey);
    } catch (err) {
      fallback = { ok: false, status: 0, error: String(err?.message || err), endpoint: 'generateContent' };
    }
    if (fallback.ok) {
      result = fallback;
      break;
    }

    console.error(`  [ERROR] ${asset.id} generateContent (${fallback.status}): ${fallback.error}`);
    const bothBlocked = isQuotaOrAuthError(result.status) && isQuotaOrAuthError(fallback.status);
    if (bothBlocked) {
      return {
        id: asset.id,
        status: 'failed',
        kind: asset.kind,
        bothBlocked: true,
        interactionsStatus: result.status,
        interactionsError: result.error,
        fallbackStatus: fallback.status,
        fallbackError: fallback.error
      };
    }

    if (attempt < 2) {
      await new Promise((r) => setTimeout(r, 2000));
    } else {
      return {
        id: asset.id,
        status: 'failed',
        kind: asset.kind,
        bothBlocked: false,
        interactionsStatus: result.status,
        interactionsError: result.error,
        fallbackStatus: fallback.status,
        fallbackError: fallback.error
      };
    }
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
    kind: asset.kind,
    endpoint: result.endpoint,
    width: encoded.width,
    height: encoded.height,
    kb: +encoded.kb.toFixed(1),
    q: encoded.q,
    outPath: asset.outPath
  };
}

function ingestOne(id, sourcePath) {
  const asset = ASSETS.find((a) => a.id === id);
  if (!asset) {
    throw new Error(`Unknown asset id: ${id}`);
  }
  const absSrc = path.resolve(sourcePath);
  if (!fs.existsSync(absSrc)) {
    throw new Error(`Source image does not exist: ${absSrc}`);
  }
  const encoded = encodeOptimizedJpeg(absSrc, asset.outPath, asset);
  const warnings = [];
  if (encoded.width < asset.minW || encoded.height < asset.minH) {
    warnings.push(`dimensions ${encoded.width}x${encoded.height} below ${asset.minW}x${asset.minH}`);
  }
  if (encoded.kb < asset.minKB) {
    warnings.push(`size ${encoded.kb.toFixed(1)} KB below minKB ${asset.minKB}`);
  }
  if (encoded.kb > asset.maxKB) {
    warnings.push(`size ${encoded.kb.toFixed(1)} KB exceeds maxKB ${asset.maxKB}`);
  }
  const statusTag = warnings.length > 0 ? 'WARN' : 'OK';
  console.log(
    `[INGEST:${statusTag}] ${asset.id} <- ${path.basename(absSrc)} (raw ${encoded.rawW}x${encoded.rawH}) -> jpg ${encoded.width}x${encoded.height}, ${encoded.kb.toFixed(1)} KB (q=${encoded.q})${warnings.length ? ` | ${warnings.join('; ')}` : ''}`
  );
  return {
    id: asset.id,
    kind: asset.kind,
    outPath: asset.outPath,
    width: encoded.width,
    height: encoded.height,
    kb: +encoded.kb.toFixed(1),
    q: encoded.q,
    soiValid: hasJpegSoi(asset.outPath),
    warnings
  };
}

function normalizeIngestEntries(parsed) {
  if (Array.isArray(parsed)) {
    return parsed.map((entry) => ({
      id: entry.id,
      sourcePath: entry.sourcePath || entry.source || entry.path || entry.file
    }));
  }
  if (parsed && typeof parsed === 'object') {
    return Object.entries(parsed).map(([id, sourcePath]) => ({ id, sourcePath }));
  }
  throw new Error('ingest-json must be either an array of {id, sourcePath} or an object mapping id -> sourcePath');
}

async function main() {
  validateCopyGuardrails();
  const { only, force, concurrency, ingest, ingestJson, dumpPrompts } = parseArgs(process.argv.slice(2));

  if (dumpPrompts) {
    const absOut = path.resolve(dumpPrompts);
    ensureDir(path.dirname(absOut));
    const manifest = ASSETS.map((a) => ({
      id: a.id,
      kind: a.kind,
      aspectRatio: a.aspectRatio,
      imageSize: a.imageSize,
      adabSafe: Boolean(a.adabSafe),
      outPath: a.outPath,
      prompt: a.prompt
    }));
    fs.writeFileSync(absOut, JSON.stringify(manifest, null, 2), 'utf8');
    console.log(`Exported ${manifest.length} prompts to ${absOut}`);
    return;
  }

  if (ingest) {
    const result = ingestOne(ingest.id, ingest.sourcePath);
    if (!result.soiValid || result.warnings.some((w) => w.startsWith('dimensions') || w.includes('exceeds'))) {
      process.exit(1);
    }
    return;
  }

  if (ingestJson) {
    const absJson = path.resolve(ingestJson);
    const raw = JSON.parse(fs.readFileSync(absJson, 'utf8'));
    const entries = normalizeIngestEntries(raw);
    const results = [];
    const errors = [];
    for (const entry of entries) {
      try {
        results.push(ingestOne(entry.id, entry.sourcePath));
      } catch (err) {
        console.error(`[INGEST:ERR] ${entry.id}: ${err.message}`);
        errors.push({ id: entry.id, error: err.message });
      }
    }
    const warned = results.filter((r) => r.warnings.length > 0);
    console.log(`\nIngest Summary: ${results.length}/${entries.length} processed, ${warned.length} with warnings, ${errors.length} errors.`);
    if (errors.length > 0) process.exit(1);
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error('ERROR: GEMINI_API_KEY is not set in environment.');
    process.exit(1);
  }

  const selected = only.length > 0 ? ASSETS.filter((a) => only.includes(a.id)) : ASSETS;

  if (only.length > 0 && selected.length === 0) {
    console.error(`ERROR: No assets matched --only ${only.join(', ')}`);
    console.error(`Valid IDs: ${ASSETS.map((a) => a.id).join(', ')}`);
    process.exit(1);
  }

  console.log(`Starting generation: ${selected.length} assets (concurrency=${concurrency}, force=${force})`);
  const results = [];
  let blockedResult = null;
  let nextIdx = 0;

  async function worker() {
    while (!blockedResult) {
      const idx = nextIdx;
      nextIdx += 1;
      if (idx >= selected.length) return;
      const r = await generateOne(selected[idx], apiKey, force);
      results.push(r);
      if (r.status === 'failed' && r.bothBlocked) {
        blockedResult = r;
        return;
      }
    }
  }

  const workerCount = Math.min(concurrency, selected.length);
  await Promise.all(Array.from({ length: workerCount }, () => worker()));

  if (blockedResult) {
    console.error('\nBLOCKED: Both interactions and generateContent returned HTTP 403/404/429.');
    console.error(JSON.stringify(blockedResult, null, 2));
    process.exit(2);
  }

  const failed = results.filter((r) => r.status === 'failed');
  const skipped = results.filter((r) => r.status === 'skipped');
  const ok = results.filter((r) => r.status === 'ok');
  console.log(`\nSummary: ${ok.length} generated, ${skipped.length} skipped, ${failed.length} failed (total ${results.length}/${selected.length}).`);
  if (failed.length > 0) {
    console.error('Failed:', failed.map((f) => `${f.id} (${f.interactionsStatus}/${f.fallbackStatus})`).join(', '));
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
