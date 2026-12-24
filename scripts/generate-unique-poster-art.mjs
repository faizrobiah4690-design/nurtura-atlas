import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const ART_DIR = path.join(ROOT, 'public', 'media', 'topic-posters', 'art');
const SCRATCH_DIR = 'D:\\AntigravityStorage\\scratch\\visual-audit\\raw';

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

function art(id, scene, adabSafe = false) {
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

export const NEW_ASSETS = [
  // =========================================================================
  // 1. OVERVIEWS & GAPS (8)
  // =========================================================================
  art(
    'curriculum-overview',
    'A calm meandering stepping-stone garden path of seven smooth round cream and sage stones curving upward toward a glowing brass porch lantern and a small olive tree, with a Southeast Asian mother in neat hijab, father, and young child taking the first cheerful step together holding hands. Generous solid warm cream #F7F3EA margin.'
  ),
  art(
    'compass-overview',
    'A charming minimalist wooden directional brass compass resting on a warm woven cloth surrounded by six subtle developmental milestones arranged harmoniously around it: a tiny knitted baby bootie, a wooden block, a small paper kite, a wooden craft mallet, two tea cups, and a young sprouting olive sapling, with a gentle child gazing curiously nearby. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'convergence-overview',
    'A graceful arched stone garden bridge meeting at a glowing ochre center keystone, uniting a lush botanical olive branch and brass lantern on one side with a simple magnifying glass and plain blank notebook on the other, while a calm parent and child cross peacefully hand in hand. Pure solid warm cream #F7F3EA background.'
  ),
  art(
    'library-all',
    'A serene low wooden bookshelf filled neatly with three color-grouped stacks of plain blank cloth-bound hardcover volumes in slate blue, terracotta, and sage green beside a small potted green plant and a cozy ceramic mug, while a smiling parent and young child sit on floor cushions reading a picture book together. Pure cream #F7F3EA margin.'
  ),
  art(
    'parents-all',
    'A heartwarming family portrait vignette: a mother in a modest sage tunic and neat cream hijab, a father in a slate blue sweater, and their children standing warmly together beside a low round wooden coffee table with a teapot and two cups, framed lightly by olive sprigs. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'single-parent-solo-village',
    'A resilient graceful single mother in a modest slate blue tunic and neat hijab standing calmly with her child inside a warm supportive circle of caring extended family: a smiling grandmother offering a dish of fruit, a kindly uncle fixing a small bicycle wheel, and a friendly neighbor waving warmly nearby. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'brain-spark',
    'A young child sitting near scattered wooden blocks looking slightly tense and flushed with clenched shoulders as tiny delicate ochre sparks and rising warm ripples drift gently above their head, while a calm observant mother quietly crouches nearby offering a soft glass of water before things escalate. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'brain-flipping',
    'An agitated child mid-frustration pushing a wooden toy away with furrowed brows as a gentle hinged terracotta box lid lifts slightly open in the air beside swirling slate blue gusts, while a grounded father stays low and still with open relaxed palms whispering calmly. Wide solid warm cream #F7F3EA margin.'
  ),

  // =========================================================================
  // 2. SCENARIOS (5; studio-scenario covers toddler-dinner-throw)
  // =========================================================================
  art(
    'scenario-sibling-hitting',
    'In a cozy living room vignette, a seven-year-old boy snatches a small colorful block tower from his startled four-year-old younger sibling while raising his arm in frustration, just as a calm father steps quickly between them gently shielding the younger child and holding a steady calming hand outward. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'scenario-bedtime-stall',
    'A quiet dim evening bedroom hallway scene with a small glowing ochre wall lamp: a sleepy five-year-old child in cozy striped pajamas peeking out of a doorway clutching a small stuffed pillow asking for one more drink, while a patient mother in a neat hijab kneels calmly offering a small ceramic cup of water. Pure solid warm cream #F7F3EA margin.'
  ),
  art(
    'scenario-age8-lying',
    'Beside a simple sofa, a small spilled puddle of brown chocolate milk glistens near a tipped ceramic mug while an eight-year-old child nervously hides both hands behind their back looking sideways anxiously, and a calm compassionate mother kneels with gentle curious eyes inviting honesty without anger. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'scenario-salah-refusal',
    'Late amber afternoon light falls across a folded sage green woven prayer mat on a clean wooden floor while a tired ten-year-old child slumps reluctantly on a cushion wearing casual home clothes, and a patient gentle father sits nearby with soft welcoming posture inviting prayer with warmth instead of scolding. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'scenario-teen-slammed-door',
    'A fifteen-year-old teenager in a slate blue hoodie retreating inside a slightly ajar wooden bedroom door looking tense and frustrated over holding a phone, while a calm composed mother stands quietly outside holding a small empty wooden charging bowl on the hallway shelf, maintaining steady dignity and respect. Wide solid warm cream #F7F3EA background.'
  ),

  // =========================================================================
  // 3. TARBIYAH WEDGES (6, STRICTLY ADAB-SAFE; studio-tarbiyah covers iman)
  // =========================================================================
  art(
    'tarbiyah-akhlaq',
    'A harmonious still-life on cream parchment: a balanced antique brass weighing scale holding an olive branch on one pan and a blooming white jasmine sprig on the other, resting atop a small carved wooden platform flanked by symmetrical sage geometric tile motifs. Strictly non-figurative, zero living creatures, zero text.',
    true
  ),
  art(
    'tarbiyah-jasmani',
    'A fresh serene still-life composition celebrating bodily vitality: a simple ceramic pitcher pouring clear water into a small glass beside a woven basket of whole figs, dates, and crisp green leaves resting on a sunlit linen cloth with gentle golden morning rays. Strictly non-figurative, zero living creatures, zero text.',
    true
  ),
  art(
    'tarbiyah-aqli',
    'A refined archival still-life celebrating curiosity and reflection: an open blank cream parchment notebook beside a brass magnifying glass, a wooden astrolabe ring, a smooth river stone, and a slender sage olive sprig framed softly by a minimal geometric archway. Strictly non-figurative, zero living creatures, zero text.',
    true
  ),
  art(
    'tarbiyah-nafsiyyah',
    'A deeply tranquil still-life celebrating inner peace and safety: a calm smooth ceramic bowl of clear still water reflecting a slender ochre crescent moon beneath a delicate soft arched alcove, flanked by muted sage reeds and a warmly glowing brass lantern. Strictly non-figurative, zero living creatures, zero text.',
    true
  ),
  art(
    'tarbiyah-ijtimai',
    'A balanced ceremonial still-life celebrating community mercy and hospitality: a traditional brass teapot with four small matching porcelain cups neatly arranged in a welcoming circle on a woven terracotta runner beside a bowl of sweet dates and fresh olive branches. Strictly non-figurative, zero living creatures, zero text.',
    true
  ),
  art(
    'tarbiyah-haya',
    'A dignified geometric still-life celebrating modesty and privacy: a serene arched wooden courtyard doorway slightly veiled by a soft draped cream and slate blue linen curtain with a neat brass door knocker, framed by delicate eight-pointed star tiles and blooming jasmine sprigs. Strictly non-figurative, zero living creatures, zero text.',
    true
  ),

  // =========================================================================
  // 4. TRANSLATOR CATEGORIES (6; studio-translator covers all)
  // =========================================================================
  art(
    'translator-cat-calm',
    'A calm mother in a modest sage tunic and neat hijab sitting peacefully on a low bench holding a warm mug with both hands, shoulders dropped and breathing steadily while a gentle slate blue breeze ribbon drifts calmly overhead before speaking to her child nearby. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'translator-cat-emotions',
    'A tearful young child seated on a soft cream floor rug hugging their knees while a compassionate father kneels right beside them resting a gentle open hand near their shoulder, validating big feelings with calm presence and warm eyes. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'translator-cat-siblings',
    'Two young siblings sitting face to face on a woven circular mat passing a wooden toy truck back and forth peacefully while a smiling calm mother observes gently nearby holding a warm encouraging hand over her heart. Pure solid warm cream #F7F3EA margin.'
  ),
  art(
    'translator-cat-faith',
    'A joyful warm vignette of a father in a simple tunic and his young child standing warmly side by side on two neat folded prayer mats bathed in soft golden ochre lantern light with peaceful loving posture and gentle serenity. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'translator-cat-screens',
    'A calm evening living room table vignette: a thoughtful mother and preteen son placing two sleek blank black smartphones face-down together inside a warm carved wooden basket beside a soft glowing lamp and a wooden board game box. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'translator-cat-teens',
    'A modest teenage daughter in a slate blue cardigan sitting comfortably beside her calm listening mother at a small round kitchen table over two steaming ceramic teacups, sharing an honest relaxed heart-to-heart conversation. Wide solid warm cream #F7F3EA margin.'
  ),

  // =========================================================================
  // 5. TRANSLATOR ITEMS (12: translator-st-01 .. translator-st-12)
  // =========================================================================
  art(
    'translator-st-01',
    'A distraught toddler sobbing loudly on a low curb or floor mat while a reassuring mother in a neat cream hijab sits right next to them refusing to walk away, placing a calm steady arm around their back breathing slowly together. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'translator-st-02',
    'An overwhelmed nine-year-old boy slumped tiredly at a low wooden desk beside a blank notebook, while a supportive father sits warmly beside him sliding a small soft wooden hourglass onto the desk offering to do the first few minutes together. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'translator-st-03',
    'A respectful calm conversation vignette: a composed father kneeling down to speak eye-to-eye with an opinionated preteen girl, palms open peacefully listening to her point of view while maintaining gentle steady boundaries. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'translator-st-04',
    'After a sibling squabble, a calm mother crouches gently guiding an apologetic older brother holding his hands calmly at his sides while checking kindly on his younger sister rubbing her arm on a soft woven mat. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'translator-st-05',
    'A gentle twilight living room moment: a smiling mother in modest cream hijab calmly extending a warm open hand toward her ten-year-old child standing near a glowing brass lantern beside two small folded prayer mats, making worship feel inviting and loving. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'translator-st-06',
    'A startled young child sitting on the ground clutching a scraped knee with glistening tears, while a tender father kneels warmly holding a clean soft folded damp cloth and smiling softly to comfort the sting without dismissing it. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'translator-st-07',
    'A breezy morning doorway vignette: a smiling organized mother calmly pointing toward a neat backpack and pair of tidy children shoes lined up near the door while her laughing child zips a shoe eagerly as a playful little race. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'translator-st-08',
    'A cooperative bedtime screen moment: a father and his teenage son smiling slightly as they both gently set their blank dark phones side by side on a neat wooden hallway charging tray beneath a warm ochre wall lamp. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'translator-st-09',
    'A cozy calm-down corner in a quiet room featuring two soft floor cushions, a small green potted plant, and a wooden bookshelf: a patient mother sits peacefully next to her upset child offering quiet companionship until both feel settled. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'translator-st-10',
    'A supportive father sitting beside a discouraged teenage girl holding a plain blank lined paper folded lightly on her desk, resting an encouraging gentle hand near her arm looking warmly forward together instead of shaming. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'translator-st-11',
    'A polite shy toddler hiding halfway behind their calm mother in a neat cream hijab during a visit with a kindly smiling older aunt holding a plate of fruit; the mother calmly nods with warm grace and protective dignity without forcing the child. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'translator-st-12',
    'An honest tired mother in a cozy sage cardigan sitting briefly on a kitchen stool resting one hand over her eyes while her smiling teenage son and young daughter willingly step in to clear ceramic plates and fold a clean linen dish towel as a caring team. Wide solid warm cream #F7F3EA margin.'
  ),

  // =========================================================================
  // 6. NEUROBIOLOGY LAB (20)
  // =========================================================================
  art(
    'neuro-conflict',
    'Two parents seated slightly angled away on a sofa after a tense moment, small delicate crackling charcoal lines hanging faintly between them softening into a gentle golden ochre bridge as one parent turns calmly placing a warm hand over their heart to pause the conflict. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'neuro-pioneers',
    'A refined editorial still-life and family vignette showing a wooden desk arranged with a magnifying glass, smooth wooden human-head profile sculpture made of pale clay showing warm glowing sage and ochre pathways, plain archival notebooks, and an olive sprig, symbolizing neuroscience discovery with zero text. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'love-unregulated-infatuation',
    'A delicate cautionary editorial metaphor: a blinded young adult wearing a soft cloth scarf over their eyes reaching impulsively toward a bright dizzying swirl of bright terracotta and ochre sparks above a wobbly narrow stepping stone, while a calm compass rests forgotten on the ground below. Zero explicit imagery, zero text, wide cream #F7F3EA margin.'
  ),
  art(
    'love-covenant-first-love',
    'A dignified hopeful editorial vignette: a modest young man and woman in neat respectful attire standing a respectful step apart inside a warm sunlit archway flanked by olive branches and blooming jasmine, joined visually by two sturdy intertwined golden rings resting on a carved wooden tray between them with steady clarity and peace. Wide cream #F7F3EA margin.'
  ),
  art(
    'sexed-newborn',
    'A serene tender mother in a modest cream hijab gently changing or adjusting a soft cream swaddle cloth over her peaceful smiling newborn baby on a cushioned woven mat, radiating pure gentleness, consent-minded care, and absolute bodily safety. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'sexed-toddler',
    'A cheerful modest toddler standing securely beside a calm smiling mother who gently extends a respectful open palm asking permission, while a kindly smiling grandmother crouches nearby honoring the toddler choice with a joyful cheerful wave instead of forced hugs. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'sexed-early',
    'A dignified five-year-old child neatly raising one small hand to politely knock softly on a slightly ajar wooden bedroom door before entering, teaching household privacy and respect naturally inside a warm calm home hallway. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'sexed-middle',
    'A trustworthy calm mother in a cozy sage tunic and hijab sitting beside her ten-year-old daughter on a peaceful garden bench sharing a warm reassuring private conversation near a blooming olive branch, keeping the atmosphere safe, open, and deeply dignified. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'sexed-teen',
    'A grounded father walking calmly side by side with his modest teenage son along a quiet tree-lined pathway lined with clear soft wooden lanterns guiding the way ahead, talking earnestly about emotional clarity, self-respect, and guarding the heart. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'sexed-adult',
    'A serene respectful marriage-readiness scene: a young modest couple sitting politely with smiling parents across a low tea table decorated with dates, a ceramic teapot, and soft jasmine blossoms, representing wise vetted commitment and dignified lifelong partnership. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'thinker-paul-ekman',
    'Visual metaphor of affective science: three sculpted minimalist ceramic face masks painted subtly in warm cream resting gently on a wooden tray representing joy, calm sorrow, and surprise beside a small brass magnifying glass and soft slate wave symbolizing the pause before judging. Zero text, pure cream #F7F3EA margin.'
  ),
  art(
    'thinker-robert-sapolsky',
    'Visual metaphor of brain maturation and stress brakes: a calm young sapling growing steadily upward beside a tall sturdy oak tree, next to a brass mechanical hourglass filled with soft ochre sand and a calm shield sheltering a delicate sprout from sharp terracotta wind gusts. Zero text, wide cream #F7F3EA background.'
  ),
  art(
    'thinker-lisa-feldman-barrett',
    'Visual metaphor of body budgeting and allostasis: a refined antique brass balance scale resting gently on a linen cloth holding a glowing ceramic mug of warm soup, a soft crescent pillow, and a clear glass of water on one side balanced peacefully with a calm sage olive sprig on the other. Zero text, pure cream #F7F3EA margin.'
  ),
  art(
    'thinker-maria-konnikova',
    'Visual metaphor of sharp observation and cognitive shortcuts: a keen classic brass magnifying glass resting atop a subtle clean labyrinth pattern beside a softly glowing warm lantern cutting cleanly through swirling pale slate fog toward a clear open stepping stone. Zero text, wide cream #F7F3EA background.'
  ),
  art(
    'thinker-steven-pinker',
    'Visual metaphor of motivated reasoning and clear objectivity: a pair of symmetrical brass spectacles sitting gracefully between two angled wooden mirrors, one slightly tinted in cloudy terracotta and the other crystal clear sage glass reflecting a true olive leaf accurately. Zero text, pure cream #F7F3EA margin.'
  ),
  art(
    'thinker-antonio-damasio',
    'Visual metaphor of emotion integrated with wise judgment: a smooth wooden compass whose delicate compass needle aligns cleanly with a glowing warm ochre heart-shaped smooth river stone nestled beside a small neat botanical olive branch on cream parchment. Zero text, wide cream #F7F3EA background.'
  ),
  art(
    'thinker-jaak-panksepp',
    'Visual metaphor of ancient emotional systems: seven distinct smooth natural river pebbles painted softly in muted sage, ochre, slate blue, and terracotta arranged harmoniously in a gentle crescent arc around a warm cozy terracotta nest containing soft woven wool and a sprig of green leaves. Zero text, zero animals, pure cream #F7F3EA margin.'
  ),
  art(
    'thinker-helen-fisher',
    'Visual metaphor of romantic infatuation dopamine: a delicate glass chemistry vessel filled with softly bubbling warm ochre and terracotta golden sparkles connected by a thin curling thread to a dimmed slate blue brass balance scale resting thoughtfully beside it. Zero text, wide cream #F7F3EA background.'
  ),
  art(
    'thinker-anna-lembke',
    'Visual metaphor of the dopamine pleasure-pain teeter-totter: a refined minimalist wooden seesaw balanced precariously with a glowing pile of bright scattered sparkly ochre pebbles weighing down one end while a calm steady smooth sage stone gently restores equilibrium at the center. Zero text, pure cream #F7F3EA margin.'
  ),
  art(
    'thinker-jonathan-haidt',
    'Visual metaphor of play-based vs phone-based childhood: a joyful sunny wooden climbing frame, kite, and lush green tree branch on one side lifting gracefully upward, contrasted softly with a dark silent blank rectangular screen lying face-down under calm pale slate clouds beside it. Zero text, wide cream #F7F3EA margin.'
  ),

  // =========================================================================
  // 7. RESET LAB (1)
  // =========================================================================
  art(
    'reset-soundscape',
    'A deeply tranquil rainy evening window vignette: slender soft slate blue raindrops rolling gently down clean arched wooden windowpanes overlooking blurry sage garden foliage, while indoors a warm glowing amber ceramic table lamp sits beside a steaming mug of herbal tea and folded cozy blanket. Wide solid warm cream #F7F3EA margin.'
  ),

  // =========================================================================
  // 8. CRISIS PLAYBOOKS (14 new; 4 existing mapped 1-to-1)
  // =========================================================================
  art(
    'pb-explosive-defiant',
    'A tense ten-year-old child with arms tightly crossed standing stiffly beside an overturned wooden chair while a calm composed father sits steady on a low stool at safe distance keeping palms resting openly on his knees, unmoved by anger and radiating steady patient warmth. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'pb-discipline-no-yell',
    'A grounded mother in a neat cream hijab and sage tunic gently placing two fingertips softly near her lips to quiet her own rising voice, pausing smoothly with a calm exhale before calmly holding up one clear gentle palm as a firm peaceful limit for her energetic child. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'pb-sleep-exhaustion',
    'A deeply tender quiet 3am nursery vignette lit only by a tiny dim glowing ochre amber nightlamp: a tired yet peaceful calm mother in a soft cozy cream hijab leaning gently beside a simple wooden baby crib, resting one soothing warm hand lightly patting the sleeping baby back. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'pb-screens-clutter',
    'A calm parent gently placing a blank dark tablet face-down high on a clean wooden shelf while kneeling beside their young child to joyfully open a simple neat wooden box filled with classic natural wooden building blocks on a calm clear woven mat. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'pb-praise-drawing',
    'A warm smiling mother in a neat modest hijab crouching beside a low wooden table admiring her young child colorful crayon drawing of a cheerful little house, sun, and green tree resting on the paper, giving gentle thoughtful attention to the effort rather than perfection. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'pb-academic-pressure',
    'A calm encouraging father sitting gently beside his anxious preteen daughter at a wooden desk covered with a plain exam sheet showing only neat blank lines and a sharpened pencil, placing one steady warm hand reassuringly beside her arm reminding her of effort over grades. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'pb-repair-temper',
    'A deeply humble restorative vignette: a caring mother in a neat cream hijab kneeling right down to child eye level placing one sincere hand gently over her heart apologizing warmly to her tearful young son, who begins relaxing his shoulders as trust mends softly. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'pb-salah-adab',
    'Two neatly folded woven prayer mats in muted sage green and warm terracotta resting peacefully side by side on a serene wooden floor illuminated by soft golden glow from a carved antique brass lantern and a delicate olive sprig. STRICTLY non-figurative, zero humans, zero animals, zero text.',
    true
  ),
  art(
    'pb-muslim-identity',
    'A confident proud modest Muslim teenage girl wearing a neat sage hijab and casual jacket walking tall side by side with her encouraging smiling mother past cheerful school trees, carrying quiet dignity, clarity of values, and calm belonging. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'pb-vape-addiction',
    'A serious deeply compassionate heart-to-heart conversation: a grounded father sitting closely side by side with his troubled modest teenage son on a quiet wooden park bench beneath leafy sage branches, leaning in attentively listening with steady concern and zero judgment. Zero smoke, zero vape objects promoted, wide cream #F7F3EA background.'
  ),
  art(
    'pb-explicit-media',
    'A calm protective parent sitting thoughtfully beside a bowed-head teenager at a kitchen table, gently laying one steady firm hand over the top lid of a plain laptop to close it quietly together while maintaining warm respectful posture and open supportive eyes. Zero explicit imagery, zero text, wide cream #F7F3EA margin.'
  ),
  art(
    'pb-stealing-return',
    'A humble accountability scene: a calm father standing steadily with a supportive hand resting near the shoulder of his remorseful eight-year-old child as the child timidly holds out a small borrowed wooden toy car returning it honestly to a forgiving neighbor parent at a porch doorway. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'pb-chronic-lying',
    'A warm calm mother in a modest sage tunic and neat hijab kneeling kindly holding out a soft folded damp cloth beside a living room cream wall marked with a few playful red crayon scribbles, inviting her nervous young child to clean it together honestly without fear. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'pb-bullying-stand',
    'A protective comforting vignette: a school-age child holding their backpack close walking warmly beside a strong caring father on one side and a kindly school teacher greeting them calmly at a welcoming gate, radiating steady protection, courage, and firm kindness. Wide solid warm cream #F7F3EA background.'
  ),

  // =========================================================================
  // 9. 50 BOOKS (book-01 .. book-50)
  // =========================================================================
  art(
    'book-01',
    'Whole-Brain Child visual metaphor: a calm parent kneeling warmly beside a young child gently fitting two smooth interlocking wooden arch pieces together symbolizing upstairs logic connecting smoothly with downstairs emotion inside a cozy room. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'book-02',
    'No-Drama Discipline visual metaphor: a calm father kneeling to offer a gentle hug to an upset child before quietly setting a simple wooden toy gently on a shelf, moving from storm into warm calm listening. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'book-03',
    'The Power of Showing Up visual metaphor: a steady mother in a modest hijab waiting warmly with open welcoming arms right at a bright porch doorway as her joyful child runs home after a long day, reliable safe presence through every weather. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'book-04',
    'Parenting from the Inside Out visual metaphor: a thoughtful mother gazing calmly into a soft antique oval handheld mirror on a quiet table while a tiny soft childhood photograph shape fades peacefully into warm golden light as she holds her baby calmly. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'book-05',
    'Brain Rules for Baby visual metaphor: a joyful mother and father smiling warmly speaking softly together while cradling their bright-eyed baby on a cozy blanket surrounded by soft glowing ochre speech-ripple lines and zero flashcards or screens. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'book-06',
    'The Science of Parenting visual metaphor: a tender laughing father playfully tossing a giggling toddler gently up into a safe cushioned catch while soft sage green calming swirls wrap peacefully around them showing soothing brain chemistry. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'book-07',
    'Emotion Coaching visual metaphor: a patient mother sitting warmly eye-to-eye with her sad young son beside a spilled cup of puzzle pieces, gently coaching his feelings by placing a soothing hand near his chest holding gentle space. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'book-08',
    'The Explosive Child visual metaphor: a father and a frustrated ten-year-old boy sitting collaboratively side by side at a low table sketching simple calm ideas together on a blank cream pad with two colored pencils instead of arguing. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'book-09',
    'Raising Human Beings visual metaphor: a calm parent and teenage daughter walking side by side along an even sunlit stepping-stone path as true respectful partners exchanging thoughtful open gestures and calm smiles. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'book-10',
    'Kazdin Method visual metaphor: a smiling mother crouching joyfully giving warm enthusiastic high-five praise to a proud young boy who has neatly tucked his small wooden shoes together on a shoe mat during calm practice. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'book-11',
    'Positive Discipline visual metaphor: a balanced mother in a modest tunic kneeling warmly giving a tender shoulder touch while holding one gentle clear palm beside a simple wooden boundary rope, blending firm structure and warm belonging. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'book-12',
    'How to Talk So Kids Will Listen visual metaphor: a calm mother kneeling quietly pointing gently at a wet towel left on the floor without yelling while her listening school-age child nods with relief and grabs the towel gladly. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'book-13',
    'How to Talk So Little Kids Will Listen visual metaphor: a playful smiling father holding up a cheerful striped sock puppet making a goofy friendly gesture to help a giggling toddler happily put on their little wooden shoes. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'book-14',
    'The Self-Driven Child visual metaphor: a confident school-age boy sitting comfortably at a tidy wooden desk calmly choosing his own study lamp and plain workbook while his relaxed mother steps back a pace sipping tea trusting his agency. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'book-15',
    'The Gardener and the Carpenter visual metaphor: a tender smiling mother kneeling in warm soil watering a diverse patch of wild blooming botanical sprouts and olive shoots with a brass watering can rather than carving stiff wooden blocks. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'book-16',
    'NurtureShock visual metaphor: a thoughtful young boy pausing before a challenging tall wooden block tower, smiling proudly as his father points calmly to his steady stacked effort rather than hovering with fake golden trophy praise. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'book-17',
    'Mind in the Making visual metaphor: three lively children playing a thoughtful wooden balancing and pattern game on a woven floor mat, developing deep focus, curiosity, and flexible self-control alongside an observant warm teacher. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'book-18',
    'Einstein Never Used Flashcards visual metaphor: a joyous toddler splashing wooden cups in a sunny basin of clear water and stacking painted pebbles beside a laughing parent, leaving plain boring square cards tucked unused far aside. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'book-19',
    'The Importance of Being Little visual metaphor: two young preschoolers delighting in an open sunny meadow gathering pine cones and pretending with wooden twigs and woven scarves inside a gentle low arched wooden play nook. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'book-20',
    'Beyond Behaviors visual metaphor: a calm poetic iceberg cross-section rising gently from soft slate blue water showing tiny storm ripples at the tip while beneath the surface glowing warm sage shapes reveal deep unmet needs for safety and rest. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'book-21',
    'Hunt, Gather, Parent visual metaphor: a cheerful young child eagerly helping their calm smiling mother in a neat hijab wash green leafy vegetables in a wooden kitchen bowl as real meaningful teamwork in everyday home life. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'book-22',
    'Bringing Up Bebe visual metaphor: a composed happy toddler sitting peacefully at a neat cafe-style wooden table nibbling a small slice of pear patiently while their calm parents savor warm tea calmly inside a clear gentle frame of routine. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'book-23',
    'The Danish Way of Parenting visual metaphor: a cozy warm family twilight gathering on a woven rug illuminated by glowing small amber candles as smiling parents and children play a simple wooden board game together in relaxed cozy warmth. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'book-24',
    'Simplicity Parenting visual metaphor: a serene uncluttered room corner with just a few timeless wooden toys neatly spaced inside two woven baskets beside a soft linen curtain and lush potted plant, radiating peaceful breathing room. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'book-25',
    'The Book You Wish Your Parents Had Read visual metaphor: a compassionate mother cradling her upset child on a soft cushion while resting her other gentle hand softly over her own heart acknowledging her own feelings first with calm honesty. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'book-26',
    'Peaceful Parent, Happy Kids visual metaphor: a radiant calm mother kneeling gracefully with both relaxed hands cupped around her smiling toddler, breathing softly inside a delicate tranquil aura of sage green botanical leaves. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'book-27',
    'Raising Good Humans visual metaphor: a stressed parent stopping right at a wooden doorframe, closing their eyes briefly with a soft hand over their collarbone taking one conscious healing breath before turning gently toward their playful child. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'book-28',
    'Siblings Without Rivalry visual metaphor: two distinct cheerful children proudly holding completely different unique items, one a painted ceramic mug and one a folded paper boat, as a loving smiling father appreciates each individually without comparing. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'book-29',
    'The Happiest Baby on the Block visual metaphor: a peaceful calm mother cradling a snugly swaddled serene sleeping newborn baby gently sideways against her shoulder softly rocking in warm comforting fourth-trimester stillness. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'book-30',
    'Healthy Sleep Habits, Happy Child visual metaphor: a cozy dimly lit nursery window showing a calm arched crescent moon outside while inside a rested toddler sleeps peacefully tucked beneath a sage green quilt hugging a small soft plush pillow. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'book-31',
    'The Montessori Toddler visual metaphor: a focused proud two-year-old toddler standing neatly at a low child-sized wooden stool gently watering a tiny potted fern with a small miniature brass watering can all by themselves. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'book-32',
    'The Absorbent Mind visual metaphor: a bright wide-eyed young child sitting peacefully on a sunny floor mat soaking up rich natural beauty: colored wooden beads, soft linen fabric swatches, a fresh leaf, and calm smiling voices nearby. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'book-33',
    'How to Raise an Adult visual metaphor: a capable cheerful young adult wearing a neat backpack gracefully carrying a wooden crate of groceries and locking a simple bike while proud smiling parents wave gently from the front porch allowing independence. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'book-34',
    'The Gift of Failure visual metaphor: a determined school-age child patiently rebuilding a small tilted wooden birdhouse after dropping a peg while a supportive calm parent stands hands gently relaxed behind them letting the child discover the fix. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'book-35',
    'Last Child in the Woods visual metaphor: two exuberant joyful children exploring outdoors beneath a canopy of lush sage green trees, crouching curiously near a mossy wooden log examining smooth stones, ferns, and flowing brook ripples. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'book-36',
    'Tarbiyatul Aulad visual metaphor: a harmonious modest Muslim family standing peacefully beneath a grand flourishing olive tree with seven graceful main branches radiating balance around a softly glowing brass courtyard lantern. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'book-37',
    'Tuhfat al-Mawdud visual metaphor: a blessed warm welcome scene of a serene smiling mother in neat cream hijab cradling a newborn swaddled in soft linen next to a traditional brass tray holding dates and a small wooden cradle adorned with olive sprigs. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'book-38',
    'Prophetic Parenting visual metaphor: a dignified gentle warm scene of a smiling grandfatherly Muslim elder kneeling lovingly at exact eye level offering a small bunch of sweet dates to two joyful young children playing happily beside a sunny courtyard archway. Zero depiction of the Prophet, warm heritage vibe, wide cream #F7F3EA background.'
  ),
  art(
    'book-39',
    'Children Around the Prophet visual metaphor: a lively joyful circle of young children in modest heritage tunics listening attentively and laughing together under a peaceful palm and olive tree courtyard near a warm terracotta archway and glowing lantern. Zero depiction of the Prophet, wide cream #F7F3EA margin.'
  ),
  art(
    'book-40',
    'Positive Parenting in the Muslim Home visual metaphor: a cozy contemporary Malaysian Muslim family meeting warmly around a low wooden coffee table holding two teacups and an olive sprig, listening respectfully to every child idea with calm firm warmth. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'book-41',
    'Parenting Skills Quran and Sunnah visual metaphor: a loving mother showing her curious child gently how to fold a small clean woven prayer mat step by step beside a sunny window, patient training built on loving example. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'book-42',
    'Parenting in the West / Pluralistic Culture visual metaphor: a confident smiling modest Muslim family (mother in neat hijab, father, two joyful children) walking calmly together along a leafy diverse neighborhood sidewalk carrying warmth, steady roots, and open kindness. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'book-43',
    'Muslim Teens visual metaphor: a hopeful confident modest teenage boy and girl sitting peacefully on park steps talking warmly with a supportive smiling parent mentor beneath glowing evening lantern light symbolizing faith growing into personal conviction. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'book-44',
    'Parent-Child Relations visual metaphor: a thoughtful calm Muslim father sitting beside his preteen son near a clean sunlit desk arranging a neat balance between a plain closed book, a soccer ball, and a softly glowing lamp away from cluttered screens. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'book-45',
    'Our Precious Sprouts devotional ADAB-SAFE still-life: a delicate young green olive sprout rising gracefully from a small glazed terracotta pot resting beside a carved wooden rehal stand holding a blank cream parchment book and a bowl of sweet dates under soft golden dawn light. Strictly non-figurative, zero humans, zero text.',
    true
  ),
  art(
    'book-46',
    'Ihya Ulum al-Din devotional ADAB-SAFE still-life: a pure luminous uncut crystal-like clear glass jewel resting gently upon a neat folded sage silk cloth beside a brass oil lantern, carved wooden prayer beads, and fresh jasmine sprigs symbolizing purifying the pure child heart. Strictly non-figurative, zero humans, zero text.',
    true
  ),
  art(
    'book-47',
    'Ayyuhal Walad devotional ADAB-SAFE still-life: a rolled blank cream parchment epistle tied neatly with a slender terracotta linen ribbon resting beside a carved brass reed pen holder, antique hourglass, glowing lantern, and fresh olive branch. Strictly non-figurative, zero humans, zero text.',
    true
  ),
  art(
    'book-48',
    'Al-Adab al-Mufrad visual metaphor: a heartwarming respectful vignette of a devoted grown son gently pouring warm tea from a brass teapot for his smiling elderly white-haired mother seated comfortably in a cozy armchair beside a glowing lantern and potted plant. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'book-49',
    'The Ideal Father / Ideal Mother devotional ADAB-SAFE still-life: two harmonious matching vintage brass courtyard lanterns standing calmly side by side on a carved stone sill beneath a pointed Islamic arch draped with lush blooming olive branches and subtle golden rays. Strictly non-figurative, zero humans, zero text.',
    true
  ),
  art(
    'book-50',
    'Ya Ibni / Ya Binti visual metaphor: a luminous intimate writing vignette showing a wise gentle mother in a neat cream hijab seated peacefully beside a young teenage daughter reading a warm folded blank cream letter together under soft ochre afternoon light beside a ceramic teapot. Wide solid warm cream #F7F3EA background.'
  ),

  // =========================================================================
  // 10. 24 INSIGHT SPARKS (spark-01 .. spark-24)
  // =========================================================================
  art(
    'spark-01',
    'A screaming toddler seated firmly on the floor while a tiny calm hinged wooden lid pops slightly open above their head; beside them a serene kneeling mother calmly breathes waiting silently until safety returns. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'spark-02',
    'A spirited teenage boy sitting on a wooden bicycle pausing thoughtfully while his encouraging father rests a steady hand near the brake handlebar illustrating growing adolescent impulse brakes still under calm construction. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'spark-03',
    'A parent and teenager turning gently away briefly from a tense living room sofa toward separate peaceful corners holding warm glasses of water as a small golden hourglass counts down a calm pause before reconnecting. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'spark-04',
    'An exhausted sleepy parent slumping beside a noisy kitchen toy pile suddenly realizing a bright warm snack plate and tall glass of clear water sit beside them; pausing to eat a bite restores soft patient calm. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'spark-05',
    'A peaceful steady father kneeling gently right beside a child near a simple wooden low garden fence, holding warm smiling eye contact while keeping one firm gentle hand clearly on the wooden gate latch. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'spark-06',
    'A young girl anxiously stepping backward away from a broken simple ceramic cup on a rug while her gentle calm mother kneels smiling warmly opening a supportive hand inviting fearless honesty over hidden fear. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'spark-07',
    'A clear visual contrast: a dizzying swirling bright pink-ochre butterfly cloud pulling focus away from a balanced brass compass resting firmly on steady ground symbolizing clear-headed vetted commitment over blind rush. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'spark-08',
    'A caring mother in a neat cream hijab gently sitting beside her curious preteen son softly closing an open glowing screen tablet and replacing it with warm eye contact and honest calm conversation beside a potted olive plant. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'spark-09',
    'Seven harmonious botanical and archival emblems (lantern, olive leaf, water pitcher, open blank notebook, calm wave, interlocking geometric knot, arched curtain) balanced gracefully around a radiant parent holding a young child hand. Pure cream #F7F3EA margin, zero text.'
  ),
  art(
    'spark-10',
    'A serene warm sunlit courtyard archway leading toward a peaceful glowing mosque doorway: a gentle smiling father walks happily holding hands with his skipping young son carrying joyful warmth and belonging toward prayer. Zero depiction of the Prophet, wide cream #F7F3EA margin.'
  ),
  art(
    'spark-11',
    'A crying young girl gently pointing toward a swirling little terracotta storm cloud floating beside her chest while her calm father listens empathetically folding the storm cloud calmly into a tiny peaceful blue raindrop. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'spark-12',
    'A dignified caring father kneeling down humble and calm placing one open hand sincerely over his heart offering a true gentle apology to his young child who smiles shyly stepping back toward his embrace. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'spark-13',
    'Two completely different blooming flowers growing happily side by side in their own clean terracotta pots, watered equally by a smiling parent holding a brass watering can celebrating distinct strengths without labels or rivalry. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'spark-14',
    'A jubilant young child chasing smooth wooden kites and exploring lush sage ferns outdoors beside a smiling parent leaving a dull neat stack of plain unused cards sitting forgotten indoors far behind. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'spark-15',
    'A tired parent squinting through a tiny crooked tinted lens looking impatiently at messy wooden blocks, lifting the crooked lens smoothly away to see clearly a simply exhausted sleepy toddler rubbing tired eyes nearby. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'spark-16',
    'A deeply serene mother in a cozy cream hijab gently holding a crying newborn close against her heartbeat wrapped warmly inside a soft knit shawl as tiny floating ochre calm ripples settle the infant peacefully. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'spark-17',
    'A proud young girl carefully fastening a wobbly wooden kite spar all by herself after a tiny slip while her smiling mother watches happily a few steps behind keeping both hands relaxed at her sides resisting rescuing. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'spark-18',
    'A strong graceful single father carrying a child schoolbag warmly walking beside a caring supportive community circle of a smiling aunt, grandfather, and helpful neighbor sharing the weight gracefully like a steady village. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'spark-19',
    'At 6pm beside a busy kitchen sink filled with ceramic bowls, a tired mother in a neat hijab pauses taking one deep quiet breath with hand over heart while her observant young child quietly mimics the exact calm breath beside her. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'spark-20',
    'A wise calm father sitting respectfully listening to his emotional teenage daughter as glowing soft ochre ripples rise gently from her heart guiding both toward clear calm clarity resting on a steady wooden table. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'spark-21',
    'A smiling attentive mother admiring the careful colored lines of a child patient block castle pointing kindly to the steady construction details instead of floating a hollow shiny golden star crown above their head. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'spark-22',
    'A polite smiling young child gently knocking lightly on a clean wooden bedroom door adorned with a tiny brass door knocker while inside a calm mother responds warmly teaching household dignity and privacy from early childhood. Wide solid warm cream #F7F3EA margin.'
  ),
  art(
    'spark-23',
    'A sorrowful remorseful teenager standing cautiously near a wide softly open glowing arched doorway where a steady compassionate parent stands inside holding a warm brass lantern inviting their child safely home without shame. Wide solid warm cream #F7F3EA background.'
  ),
  art(
    'spark-24',
    'A cozy family dinner table where two plain blank black smartphones rest quietly upside down inside a wooden basket off to the side while smiling parents and two children share undivided warm eye contact over ceramic bowls of soup. Wide solid warm cream #F7F3EA margin.'
  ),

  // =========================================================================
  // 11. 11 SACRED WISDOM ITEMS (ALL STRICTLY ADAB-SAFE NON-FIGURATIVE)
  // =========================================================================
  art(
    'wisdom-quran-31-13-19',
    'A refined still-life of Surah Luqman tender counsel: a serene arched stone alcove framing two slender antique brass lanterns, one taller and one smaller standing warmly side by side beside an open blank parchment scroll and lush green olive sprigs. Strictly non-figurative, zero living creatures, zero text.',
    true
  ),
  art(
    'wisdom-quran-17-23-24',
    'A tranquil still-life of Surah al-Isra tenderness across generations: two soft curving cream and ochre feathered-leaf arches draped gently over a sturdy carved olive-wood bench holding a warm porcelain teacup beside blooming jasmine branches. Strictly non-figurative, zero birds, zero animals, zero humans, zero text.',
    true
  ),
  art(
    'wisdom-quran-14-40-41',
    'A peaceful devotional still-life of Surah Ibrahim steadfast prayer: a neatly laid sage woven prayer rug angled gently toward a sunlit pointed Islamic arch displaying soft morning ochre light rays beside a carved wooden rehal stand holding a blank cream book. Strictly non-figurative, zero living creatures, zero text.',
    true
  ),
  art(
    'wisdom-quran-3-159',
    'A harmonious still-life of Surah Ali Imran gentleness: a round carved wooden courtyard table holding a warm brass teapot, gentle olive branches, and a smooth soft ceramic pitcher pouring clear still water calmly into a basin surrounded by interlocking gentle geometric ripples. Strictly non-figurative, zero living creatures, zero text.',
    true
  ),
  art(
    'wisdom-quran-46-15',
    'A serene still-life honoring gratitude and maturity: a sturdy blooming olive tree trunk rising gracefully beside three stacked antique ceramic vessels, fresh ripe figs, dates, and a soft terracotta woven shawl glowing warmly in golden afternoon rays. Strictly non-figurative, zero living creatures, zero text.',
    true
  ),
  art(
    'wisdom-quran-19-13-14',
    'A luminous delicate still-life of Surah Maryam deep tenderness (hanan): a pristine alabaster ceramic bowl brimming gently with pure still water and floating white jasmine blossoms resting beside a quiet brass candle lantern framed by soft sage leaves. Strictly non-figurative, zero living creatures, zero text.',
    true
  ),
  art(
    'wisdom-dua-protection',
    'A protective serene still-life for Bukhari 3371 refuge blessing: a graceful octagonal Islamic geometric shield medallion subtly encircling a softly glowing warm brass lantern resting safely inside a tranquil arched garden niche flanked by evergreen olive twigs. Strictly non-figurative, zero living creatures, zero text.',
    true
  ),
  art(
    'wisdom-prophetic-mercy',
    'A warm tender still-life for Bukhari 5997 mercy before authority: a blooming potted white rose and fresh olive sprig nourished gently beneath warm golden ochre sunlight radiating through an open intricately carved wooden lattice screen beside a delicate brass lantern. Strictly non-figurative, zero living creatures, zero text.',
    true
  ),
  art(
    'wisdom-quran-30-21',
    'A serene balanced still-life for Surah al-Rum tranquility, affection, and mercy: two identical symmetrical terracotta clay vases standing closely together inside a calm pointed archway, each holding intertwined olive and jasmine sprigs beneath one shared glowing crescent moon. Strictly non-figurative, zero living creatures, zero text.',
    true
  ),
  art(
    'wisdom-quran-24-58',
    'A dignified calm still-life for Surah al-Nur household privacy: an arched carved wooden interior doorway closed politely with a refined brass door knocker, framed delicately by a softly draped slate blue linen curtain and symmetrical sage star tiles at dawn glow. Strictly non-figurative, zero living creatures, zero text.',
    true
  ),
  art(
    'wisdom-quran-39-53',
    'A deeply hopeful radiant still-life for Surah al-Zumar mercy and return home: a tall welcoming arched wooden sanctuary doorway opened wide revealing warm golden amber sunrise light pouring gently onto clean cream stone steps lined with fresh sprouting green olive shoots. Strictly non-figurative, zero living creatures, zero text.',
    true
  )
];

function parseArgs(argv) {
  const only = [];
  let force = false;
  let concurrency = 4;
  let dumpPrompts = null;
  let ingest = null;
  let ingestJson = null;
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--force') {
      force = true;
    } else if (arg === '--only' && i + 1 < argv.length) {
      i += 1;
      for (const piece of argv[i].split(',')) {
        const trimmed = piece.trim();
        if (trimmed) only.push(trimmed);
      }
    } else if (arg.startsWith('--only=')) {
      for (const piece of arg.slice('--only='.length).split(',')) {
        const trimmed = piece.trim();
        if (trimmed) only.push(trimmed);
      }
    } else if (arg === '--concurrency' && i + 1 < argv.length) {
      const parsed = Number.parseInt(argv[++i], 10);
      if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 8) concurrency = parsed;
    } else if (arg.startsWith('--concurrency=')) {
      const parsed = Number.parseInt(arg.slice('--concurrency='.length), 10);
      if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 8) concurrency = parsed;
    } else if (arg === '--ingest' && i + 2 < argv.length) {
      ingest = { id: argv[i + 1], sourcePath: argv[i + 2] };
      i += 2;
    } else if (arg === '--ingest-json' && i + 1 < argv.length) {
      ingestJson = argv[++i];
    } else if (arg.startsWith('--ingest-json=')) {
      ingestJson = arg.slice('--ingest-json='.length);
    } else if (arg === '--dump-prompts' && i + 1 < argv.length) {
      dumpPrompts = argv[++i];
    }
  }
  return { only, force, concurrency, dumpPrompts, ingest, ingestJson };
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
  return { buffer: Buffer.from(arr), mimeType: res.headers.get('content-type') || 'image/png' };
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
      endpoint: 'interactions'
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
      endpoint: 'generateContent'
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
      if (r >= 220 && g >= 215 && b >= 200) samples.push([r, g, b]);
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
    if (ratioDiff > 0.015) padColor = sampleCornerPadColor(rawPath, rawInfo);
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

  let chosen = null;
  for (const q of [3, 4, 5, 6, 7, 8]) {
    chosen = runEncode(q);
    if (chosen.kb <= asset.maxKB) break;
  }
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

function validateInventory() {
  const forbiddenBrand = /\b(abi|ummi)\b/i;
  const forbiddenIndo = /\b(kelekatan|perilaku|memicu|mengelola|kesadaran|berbeda|karena|orang tua|siklus|pemicu|memvalidasi)\b/i;
  const forbiddenDash = /[\u2013\u2014]/;

  const seen = new Set();
  for (const asset of NEW_ASSETS) {
    if (seen.has(asset.id)) throw new Error(`Duplicate asset id: ${asset.id}`);
    seen.add(asset.id);
    if (forbiddenBrand.test(asset.prompt)) throw new Error(`Guardrail violation (Abi/Ummi) in ${asset.id}`);
    if (forbiddenIndo.test(asset.prompt)) throw new Error(`Guardrail violation (Indonesianism) in ${asset.id}`);
    if (forbiddenDash.test(asset.prompt)) throw new Error(`Guardrail violation (em/en dash) in ${asset.id}`);
  }
  if (NEW_ASSETS.length !== 157) {
    throw new Error(`Expected exactly 157 new assets, found ${NEW_ASSETS.length}`);
  }
}

async function generateOne(asset, apiKey, force) {
  if (!force && fs.existsSync(asset.outPath) && hasJpegSoi(asset.outPath)) {
    const stat = fs.statSync(asset.outPath);
    const info = probeImage(asset.outPath);
    if (info && info.width >= asset.minW && info.height >= asset.minH) {
      const kb = stat.size / 1024;
      if (kb >= asset.minKB && kb <= asset.maxKB) {
        return { id: asset.id, status: 'skipped', width: info.width, height: info.height, kb: +kb.toFixed(1) };
      }
    }
  }

  let result;
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      result = await callInteractions(asset, apiKey);
    } catch (err) {
      result = { ok: false, status: 0, error: String(err?.message || err), endpoint: 'interactions' };
    }
    if (result.ok) break;

    console.warn(`  [WARN] ${asset.id} interactions (${result.status}): ${result.error.slice(0, 180)}`);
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

    console.error(`  [ERR]  ${asset.id} generateContent (${fallback.status}): ${fallback.error.slice(0, 180)}`);
    const bothBlocked = isQuotaOrAuthError(result.status) && isQuotaOrAuthError(fallback.status);
    if (bothBlocked) {
      return {
        id: asset.id,
        status: 'failed',
        bothBlocked: true,
        interactionsStatus: result.status,
        fallbackStatus: fallback.status,
        interactionsError: result.error.slice(0, 260),
        fallbackError: fallback.error.slice(0, 260)
      };
    }

    if (attempt < 2) {
      await new Promise((r) => setTimeout(r, 2500));
    } else {
      return {
        id: asset.id,
        status: 'failed',
        bothBlocked: false,
        interactionsStatus: result.status,
        fallbackStatus: fallback.status,
        interactionsError: result.error.slice(0, 260),
        fallbackError: fallback.error.slice(0, 260)
      };
    }
  }

  ensureDir(SCRATCH_DIR);
  const rawExt = getExtFromMime(result.mimeType);
  const rawPath = path.join(SCRATCH_DIR, `${asset.id}.raw${rawExt}`);
  fs.writeFileSync(rawPath, result.buffer);

  const encoded = encodeOptimizedJpeg(rawPath, asset.outPath, asset);
  console.log(`[OK]   ${asset.id} via ${result.endpoint} -> ${encoded.width}x${encoded.height}, ${encoded.kb.toFixed(1)} KB (q=${encoded.q})`);
  return {
    id: asset.id,
    status: 'ok',
    endpoint: result.endpoint,
    width: encoded.width,
    height: encoded.height,
    kb: +encoded.kb.toFixed(1),
    q: encoded.q
  };
}

function ingestOne(id, sourcePath) {
  const asset = NEW_ASSETS.find((a) => a.id === id);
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
  validateInventory();
  const { only, force, concurrency, dumpPrompts, ingest, ingestJson } = parseArgs(process.argv.slice(2));

  if (dumpPrompts) {
    const absOut = path.resolve(dumpPrompts);
    ensureDir(path.dirname(absOut));
    fs.writeFileSync(
      absOut,
      JSON.stringify(NEW_ASSETS.map((a) => ({ id: a.id, adabSafe: a.adabSafe, prompt: a.prompt })), null, 2),
      'utf8'
    );
    console.log(`Exported ${NEW_ASSETS.length} prompts to ${absOut}`);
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

  const selected = only.length > 0 ? NEW_ASSETS.filter((a) => only.includes(a.id)) : NEW_ASSETS;
  if (only.length > 0 && selected.length === 0) {
    console.error(`ERROR: No assets matched --only ${only.join(', ')}`);
    process.exit(1);
  }

  console.log(`Starting unique art generation: ${selected.length} assets (concurrency=${concurrency}, force=${force})`);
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

  await Promise.all(Array.from({ length: Math.min(concurrency, selected.length) }, () => worker()));

  if (blockedResult) {
    console.error('\nBLOCKED: Both interactions and generateContent returned HTTP 403/404/429.');
    console.error(JSON.stringify(blockedResult, null, 2));
    process.exit(2);
  }

  const ok = results.filter((r) => r.status === 'ok');
  const skipped = results.filter((r) => r.status === 'skipped');
  const failed = results.filter((r) => r.status === 'failed');
  console.log(`\nSummary: ${ok.length} generated, ${skipped.length} skipped, ${failed.length} failed (total ${results.length}/${selected.length}).`);
  if (failed.length > 0) {
    console.error('Failed IDs:', failed.map((f) => `${f.id} (${f.interactionsStatus}/${f.fallbackStatus})`).join(', '));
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
