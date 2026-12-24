import type {
  AgeStageId,
  BilingualText,
  ParentScript,
  Pillar,
} from '../types/parenting';

export type MicroHabitCategory =
  | 'calm-karenah'
  | 'routines-boundaries'
  | 'connection-character';

export type QuickGuideTab = 'all' | MicroHabitCategory | 'posters';

export interface MicroHabitCategoryMeta {
  id: MicroHabitCategory;
  label: BilingualText;
  description: BilingualText;
}

export interface KarenahQuickPrompt {
  id: string;
  label: BilingualText;
  habitId: string;
}

export interface MicroHabitGuide {
  id: string;
  category: MicroHabitCategory;
  pillar: Pillar;
  ageStages: AgeStageId[];
  karenahTags: BilingualText[];
  title: BilingualText;
  posterHeadline: BilingualText;
  posterAccentWord: BilingualText;
  posterPoints: BilingualText[];
  artSrc: string;
  artAlt: BilingualText;
  whyItFeelsSmall: BilingualText;
  hiddenBigImpact: BilingualText;
  microSteps: BilingualText[];
  script: ParentScript;
  scienceAnchor: BilingualText;
  islamicAnchor: BilingualText;
  shareCaption: BilingualText;
  relatedBookNumbers: number[];
  relatedPlaybookId: string;
}

export interface FlagshipInfographicPoster {
  id: string;
  title: BilingualText;
  subtitle: BilingualText;
  category: MicroHabitCategory;
  imageSrc: string;
  imageAlt: BilingualText;
  keyTakeaways: BilingualText[];
  shareCaption: BilingualText;
  relatedHabitId: string;
}

const QUICK_GUIDE_URL = 'https://nurtura-atlas.myedulab.workers.dev/quick-guide';

export const MICRO_HABIT_CATEGORIES: MicroHabitCategoryMeta[] = [
  {
    id: 'calm-karenah',
    label: {
      en: 'Handling Daily Karenah',
      bm: 'Urus Karenah & Emosi',
    },
    description: {
      en: 'Small nervous-system resets for meltdowns, whining, rising voices, and tense evenings.',
      bm: 'Langkah kecil untuk menenangkan emosi anak dan diri sendiri ketika tantrum, merengek, atau suasana menjadi tegang.',
    },
  },
  {
    id: 'routines-boundaries',
    label: {
      en: 'Micro-Routines & Boundaries',
      bm: 'Rutin & Sempadan',
    },
    description: {
      en: 'Clear, predictable cues that turn nagging and daily power struggles into calm cooperation.',
      bm: 'Isyarat visual dan ayat yang jelas bagi menukar bebelan serta perebutan kuasa kepada kerjasama yang tenang.',
    },
  },
  {
    id: 'connection-character',
    label: {
      en: 'Connection & Character',
      bm: 'Hubungan & Jiwa',
    },
    description: {
      en: 'Brief daily rituals that deepen ikatan kasih, real confidence, emotional courage, and repair.',
      bm: 'Amalan singkat setiap hari yang mengukuhkan ikatan kasih, rasa berguna, keberanian emosi, dan seni memohon maaf.',
    },
  },
];

export const MICRO_HABITS: MicroHabitGuide[] = [
  {
    id: 'eye-level-touch',
    category: 'calm-karenah',
    pillar: 'science',
    ageStages: ['toddler', 'early', 'middle'],
    karenahTags: [
      { en: 'Not listening', bm: 'Tidak mahu dengar' },
      { en: 'Melting down', bm: 'Anak mengamuk' },
      { en: 'Loud reminders', bm: 'Arahan berulang' },
    ],
    title: {
      en: 'Drop to Eye Level + Gentle Touch Before Giving a Direction',
      bm: 'Turun ke Paras Mata + Sentuhan Lembut Sebelum Memberi Arahan',
    },
    posterHeadline: {
      en: 'Kneel first, then watch them listen.',
      bm: 'Turun paras mata, baru arahan sampai ke hati.',
    },
    posterAccentWord: {
      en: 'Kneel first',
      bm: 'paras mata',
    },
    posterPoints: [
      {
        en: 'Stop calling instructions from another room',
        bm: 'Berhenti menjerit arahan dari bilik sebelah',
      },
      {
        en: 'Kneel until your eyes meet softly',
        bm: 'Melutut sehingga mata bertemu dengan lembut',
      },
      {
        en: 'Rest one warm hand on their shoulder',
        bm: 'Sentuh bahu anak dengan tangan yang tenang',
      },
      {
        en: 'Give one short, calm direction only',
        bm: 'Beri satu arahan pendek dengan suara rendah',
      },
    ],
    artSrc: '/media/micro-habits/art/eye-level-touch.jpg',
    artAlt: {
      en: 'Warm minimalist illustration of a parent kneeling at eye level with a gentle hand on a child shoulder.',
      bm: 'Ilustrasi minimalis ibu atau ayah melutut pada paras mata sambil menyentuh bahu anak dengan lembut.',
    },
    whyItFeelsSmall: {
      en: 'Walking ten steps and kneeling down takes barely five seconds, so tired Ibu & Ayah often default to repeating orders loudly from the kitchen or sofa.',
      bm: 'Berjalan sepuluh langkah dan melutut hanya mengambil masa lima saat, jadi ibu bapa yang penat sering memilih untuk mengulang arahan kuat-kuat dari dapur atau sofa.',
    },
    hiddenBigImpact: {
      en: 'A towering voice from above signals threat to a small nervous system. Eye-level presence plus gentle touch switches the child out of defensive shutdown and opens their listening brain before you even speak.',
      bm: 'Suara tinggi dari atas memberi isyarat ancaman kepada sistem saraf anak kecil. Kehadiran pada paras mata bersama sentuhan lembut menenangkan mod pertahanan diri dan membuka minda anak untuk benar-benar mendengar.',
    },
    microSteps: [
      {
        en: 'Tonight, before calling your child to tidy up or shower, pause mid-sentence and walk right beside them.',
        bm: 'Malam ini, sebelum memanggil anak mengemas atau mandi, berhenti sejenak dan berjalan menghampiri mereka.',
      },
      {
        en: 'Bend your knees to eye level, place a soft hand on their arm or shoulder, and wait for their gaze to lift.',
        bm: 'Bengkokkan lutut ke paras mata, letakkan tangan secara lembut di lengan atau bahu, dan tunggu pandangan mereka terangkat.',
      },
      {
        en: 'Say one concrete sentence in ten words or fewer, then smile and stay quiet while their brain processes it.',
        bm: 'Ucapkan satu ayat jelas yang pendek, kemudian senyum dan diam sebentar memberi ruang minda anak memproses arahan.',
      },
    ],
    script: {
      situation: {
        en: 'Your 5-year-old ignores you three times while stacking blocks before dinner.',
        bm: 'Anak berusia 5 tahun tidak menyahut walaupun sudah tiga kali dipanggil makan malam.',
      },
      insteadOf: {
        en: 'Calling louder from the dining table: "How many times must I call you? Come right now!"',
        bm: 'Menjerit lebih kuat dari meja makan: "Berapa kali Ibu kena panggil? Datang sekarang!"',
      },
      trySaying: {
        en: '(Kneeling beside them with a gentle hand on their shoulder): "Pause your tower right here. Time to wash hands for dinner."',
        bm: '(Melutut di sebelah sambil sentuh bahu perlahan): "Berhenti bina menara sekejap di sini. Masa basuh tangan untuk makan malam."',
      },
      whyItWorks: {
        en: 'Proximity, eye contact, and gentle touch deliver safety cues before cognitive demands, so the child shifts attention willingly.',
        bm: 'Jarak dekat, pandangan mata, dan sentuhan lembut memberi isyarat selamat sebelum tuntutan arahan, lalu anak lebih mudah beralih tumpuan.',
      },
      ageStages: ['toddler', 'early', 'middle'],
    },
    scienceAnchor: {
      en: 'Interpersonal neurobiology and polyvagal safety cues (Siegel, Bryson & Delahooke) show that warm eye contact and gentle touch activate social engagement circuits and calm amygdala reactivity, letting the prefrontal cortex process instructions.',
      bm: 'Neurobiologi interpersonal dan kajian rasa selamat (Siegel, Bryson & Delahooke) menunjukkan pandangan mata yang mesra dan sentuhan lembut mengaktifkan litar hubungan sosial serta meredakan amigdala supaya korteks prefrontal dapat memproses arahan.',
    },
    islamicAnchor: {
      en: 'Prophetic care reflects closeness and dignity: the Prophet SAW physically drew near to children, held them warmly, turned his whole face to listen, and spoke with gentleness (rifq), knowing hearts open through mercy before authority.',
      bm: 'Didikan Nabawi menyerlahkan kedekatan dan kemuliaan: Rasulullah SAW sentiasa menghampiri kanak-kanak, merangkul mereka dengan mesra, memalingkan wajah sepenuhnya ketika berbual, dan berlemah lembut (rifq) kerana hati terbuka melalui kasih sebelum kuasa.',
    },
    shareCaption: {
      en: 'Before raising your voice a fourth time tonight, try one five-second shift.\n\n1. Walk closer instead of calling from across the room.\n2. Kneel to eye level and touch their shoulder softly.\n3. Give one short instruction in a calm voice.\n\nConnection unlocks listening faster than volume ever will.\n\n' +
        QUICK_GUIDE_URL,
      bm: 'Sebelum meninggikan suara kali keempat malam ini, cuba satu perubahan lima saat.\n\n1. Berjalan menghampiri anak, bukan memanggil dari jauh.\n2. Turun ke paras mata dan sentuh bahu dengan lembut.\n3. Beri satu arahan pendek dengan nada yang tenang.\n\nHubungan mesra membuka telinga anak jauh lebih cepat daripada suara tinggi.\n\n' +
        QUICK_GUIDE_URL,
    },
    relatedBookNumbers: [2, 3, 20, 38],
    relatedPlaybookId: 'discipline-without-yelling',
  },
  {
    id: 'whisper-reset',
    category: 'calm-karenah',
    pillar: 'practice',
    ageStages: ['toddler', 'early', 'middle', 'teen'],
    karenahTags: [
      { en: 'Chaos at home', bm: 'Rumah bising' },
      { en: 'Backtalk', bm: 'Nada meninggi' },
      { en: 'Parental anger', bm: 'Ibu bapa hampir menjerit' },
    ],
    title: {
      en: 'The Whisper Reset When Voices Start Rising',
      bm: 'Teknik Bisik Ketika Suara Mula Meninggi',
    },
    posterHeadline: {
      en: 'Drop your voice to raise their calm.',
      bm: 'Perlahankan suara kita untuk tenangkan hati anak.',
    },
    posterAccentWord: {
      en: 'their calm',
      bm: 'Perlahankan suara',
    },
    posterPoints: [
      {
        en: 'Notice your own voice getting faster and louder',
        bm: 'Sedari saat suara kita mula laju dan tinggi',
      },
      {
        en: 'Take one slow exhale before answering back',
        bm: 'Hembus nafas perlahan sebelum membalas kata anak',
      },
      {
        en: 'Switch immediately to a quiet, curious whisper',
        bm: 'Tukar serta-merta kepada bisikan lembut dan jelas',
      },
      {
        en: 'Watch children lean in to hear you',
        bm: 'Lihat anak sendiri merapat untuk mendengar',
      },
    ],
    artSrc: '/media/micro-habits/art/whisper-reset.jpg',
    artAlt: {
      en: 'Calm illustration of a parent leaning close to whisper reassuringly while a child listens attentively.',
      bm: 'Ilustrasi tenang ibu atau ayah berbisik lembut sambil anak mencondongkan telinga dengan penuh perhatian.',
    },
    whyItFeelsSmall: {
      en: 'When siblings are yelling or everyone is rushing out the door, lowering your voice feels backwards, almost as if you are losing control of the room.',
      bm: 'Ketika adik-beradik bertengkar atau semua orang kelam-kabut mahu keluar rumah, memperlahankan suara terasa janggal, seolah-olah kita hilang kawalan.',
    },
    hiddenBigImpact: {
      en: 'Brains mirror emotional volume automatically. Speaking in a whisper forces a child to quiet their own body to hear the words, instantly breaking the escalation loop and teaching emotional leadership without a single threat.',
      bm: 'Otak manusia meniru kelantangan emosi secara semula jadi. Berbisik membuatkan anak perlu menenangkan badan sendiri untuk mendengar, lalu serta-merta memutuskan rantaian tegang tanpa sebarang ugutan.',
    },
    microSteps: [
      {
        en: 'Catch the first warning sign in your body: tight jaw, warm chest, or speaking from the doorway.',
        bm: 'Tangkap tanda awal pada badan sendiri: rahang mengetat, dada terasa panas, atau bercakap semakin laju.',
      },
      {
        en: 'Drop your shoulders, exhale silently for four counts, and step closer instead of matching their noise.',
        bm: 'Turunkan bahu, hembus nafas perlahan empat kiraan, dan dekati anak tanpa menyaingi kebisingan mereka.',
      },
      {
        en: 'Deliver your next sentence at half volume, almost like sharing a secret, and pause for three seconds.',
        bm: 'Sampaikan ayat seterusnya dengan suara separuh perlahan seperti berkongsi rahsia, kemudian diam tiga saat.',
      },
    ],
    script: {
      situation: {
        en: 'Two kids are arguing loudly in the living room over who gets the blue cup.',
        bm: 'Dua anak bergaduh kuat di ruang tamu berebut cawan berwarna biru.',
      },
      insteadOf: {
        en: 'Shouting over them: "Stop screaming right now! Both of you are giving me a headache!"',
        bm: 'Menjerit lebih kuat: "Berhenti menjerit sekarang! Pening kepala Ayah dengar kamu berdua!"',
      },
      trySaying: {
        en: '(Soft whisper close by): "Hey, I have a secret plan for that blue cup. Can you come close so I can whisper it?"',
        bm: '(Berbisik perlahan di sisi mereka): "Eh, Ayah ada idea rahsia tentang cawan biru itu. Dekat sikit, Ayah mahu bisik."',
      },
      whyItWorks: {
        en: 'Novelty and low volume engage the orienting response in the brain, replacing reflexive shouting with curiosity and co-regulation.',
        bm: 'Suara perlahan yang tidak dijangka menarik fokus ingin tahu otak, menggantikan jeritan balas dengan suasana tenang bersama.',
      },
      ageStages: ['toddler', 'early', 'middle', 'teen'],
    },
    scienceAnchor: {
      en: 'Co-regulation research (Markham, Clarke-Fields & Doucleff) demonstrates that calm parental vocal tone lowers sympathetic arousal through auditory safety cues, whereas raised voices keep children trapped in fight-or-flight.',
      bm: 'Kajian pengawalan emosi bersama (Markham, Clarke-Fields & Doucleff) membuktikan nada suara ibu bapa yang rendah menenangkan sistem saraf melalui isyarat keselamatan bunyi, sedangkan suara tinggi mengekalkan mod lawan-atau-lari.',
    },
    islamicAnchor: {
      en: 'Luqman al-Hakim taught his son to lower his voice (Surah Luqman 31:19), and the Prophet SAW advised the angry person to stay silent and seek refuge with Allah, reminding us true strength lies in self-restraint.',
      bm: 'Luqman al-Hakim mendidik anaknya merendahkan suara (Surah Luqman 31:19), dan Rasulullah SAW berpesan agar orang yang marah menahan kata dan memohon perlindungan Allah kerana kekuatan sebenar adalah mengawal diri.',
    },
    shareCaption: {
      en: 'When voices rise at home, try matching their chaos with a whisper.\n\n1. Exhale once before you reply.\n2. Drop your voice to half volume.\n3. Watch how quickly the whole room leans in.\n\nCalm is contagious when one adult goes first.\n\n' +
        QUICK_GUIDE_URL,
      bm: 'Apabila suara mula meninggi di rumah, cuba lawan kekecohan itu dengan bisikan lembut.\n\n1. Hembus nafas perlahan sebelum menjawab.\n2. Turunkan suara kepada nada berbisik.\n3. Lihat bagaimana seisi bilik mula diam untuk mendengar.\n\nKetenangan itu berjangkit apabila seorang dewasa memulakannya dahulu.\n\n' +
        QUICK_GUIDE_URL,
    },
    relatedBookNumbers: [26, 27, 21, 40],
    relatedPlaybookId: 'discipline-without-yelling',
  },
  {
    id: 'impatience-anxiety',
    category: 'calm-karenah',
    pillar: 'science',
    ageStages: ['toddler', 'early', 'middle', 'teen'],
    karenahTags: [
      { en: 'Morning rush', bm: 'Pagi kelam-kabut' },
      { en: 'Clingy or worried', bm: 'Anak mudah risau' },
      { en: 'Snapping easily', bm: 'Cepat hilang sabar' },
    ],
    title: {
      en: "Your Impatience Becomes Your Child's Anxiety",
      bm: 'Ketidaksabaran Kita Menjadi Kerisauan Anak',
    },
    posterHeadline: {
      en: "Your rush quietly trains your child's fear.",
      bm: 'Ketidaksabaran kita mudah bertukar menjadi kerisauan anak.',
    },
    posterAccentWord: {
      en: "child's fear",
      bm: 'kerisauan anak',
    },
    posterPoints: [
      {
        en: 'Sighs and hurried commands feel like danger cues',
        bm: 'Keluhan dan gesaan terasa seperti tanda bahaya',
      },
      {
        en: 'Children internalize our tense pace as self-doubt',
        bm: 'Anak menganggap marah kita berpunca daripada dirinya',
      },
      {
        en: 'Add five buffer minutes before every departure',
        bm: 'Tambah lima minit penampan sebelum waktu bertolak',
      },
      {
        en: 'Name your stress honestly so kids stay safe',
        bm: 'Akui tekanan diri supaya anak tidak menyalahkan diri',
      },
    ],
    artSrc: '/media/micro-habits/art/impatience-anxiety.jpg',
    artAlt: {
      en: 'Editorial illustration showing a hurried clock turning into a calm breathing moment between parent and child.',
      bm: 'Ilustrasi editorial menggambarkan jam yang tergesa bertukar kepada detik nafas tenang antara ibu bapa dan anak.',
    },
    whyItFeelsSmall: {
      en: 'A heavy sigh, rapid tapping fingers, or saying "Quickly, quickly!" feels completely harmless when we are late for work, school, or an appointment.',
      bm: 'Keluhan berat, mengetuk jari laju, atau berkata "Cepatlah, cepat!" terasa biasa sahaja apabila kita kesuntukan masa untuk ke tempat kerja atau sekolah.',
    },
    hiddenBigImpact: {
      en: 'Young children cannot tell the difference between "Mama is worried about traffic" and "Something is wrong with me." Chronic parental impatience wires their nervous system to stay on edge, turning simple mistakes into lasting anxiety and perfectionism.',
      bm: 'Anak kecil belum mampu membezakan antara "Ibu risau tentang jalan sesak" dengan "Ada yang tidak kena pada diri saya". Ketidaksabaran berulang melatih sistem saraf anak sentiasa berjaga-jaga sehingga kesilapan kecil mencetuskan kerisauan.',
    },
    microSteps: [
      {
        en: 'Set one alarm ten minutes before leaving the house strictly for shoes, bags, and slow goodbyes.',
        bm: 'Tetapkan satu penggera sepuluh minit sebelum bertolak khusus untuk kasut, beg, dan salam yang tenang.',
      },
      {
        en: 'Whenever you catch yourself sighing impatiently, unclench your hands and slow your footsteps by half.',
        bm: 'Setiap kali tersedar diri mengeluh tidak sabar, lepaskan genggaman tangan dan perlahankan langkah sedikit.',
      },
      {
        en: 'Narrate your stress transparently: "My body feels rushed because of traffic, not because you are bad."',
        bm: 'Terangkan punca tekanan secara jujur: "Ibu rasa tergesa sebab jalan sesak, bukan sebab adik buat salah."',
      },
    ],
    script: {
      situation: {
        en: 'Your 6-year-old fumbles slowly with shoelaces while you are already five minutes late.',
        bm: 'Anak berusia 6 tahun terhegeh-hegeh mengikat tali kasut sedangkan masa sudah lewat lima minit.',
      },
      insteadOf: {
        en: 'Snapping and grabbing their shoe: "You are always so slow! Give it here, I will do it!"',
        bm: 'Merampas kasut dengan marah: "Lambat betul kamu ini! Sini, biar Ayah buat sendiri!"',
      },
      trySaying: {
        en: '(One calm exhale): "We are running a little late, and I want to stay calm with you. Today I will help tie the first knot, and you finish the bow."',
        bm: '(Hembus nafas tenang): "Kita agak lewat pagi ini, namun Ayah mahu tetap tenang bersama adik. Hari ini Ayah bantu ikat simpulan pertama, adik siapkan rebennya."',
      },
      whyItWorks: {
        en: 'Separates time pressure from the child\'s worth, preserving competence while keeping emotional safety intact.',
        bm: 'Memisahkan tekanan masa daripada nilai diri anak supaya keyakinan tetap terpelihara tanpa rasa takut.',
      },
      ageStages: ['toddler', 'early', 'middle', 'teen'],
    },
    scienceAnchor: {
      en: 'Attachment and reflective parenting research (Siegel, Hartzell & Perry) shows children co-regulate off parental autonomic states; chronic urgency elevates cortisol sensitivity and trains anxious anticipation.',
      bm: 'Kajian ikatan kasih dan keibubapaan reflektif (Siegel, Hartzell & Perry) menunjukkan anak menyerap keadaan sistem saraf ibu bapa; desakan masa berulang meningkatkan kepekaan kortisol dan melatih rasa cemas.',
    },
    islamicAnchor: {
      en: 'Prophetic wisdom teaches that deliberation and steadiness (anah) are loved by Allah while haste brings regret. The Prophet SAW never rushed children with harshness and reminded believers that gentleness beautifies everything it touches.',
      bm: 'Kebijaksanaan Nabawi mengajar bahawa ketenangan dan tidak tergesa-gesa (anah) dicintai Allah. Rasulullah SAW tidak pernah menggesa kanak-kanak dengan kasar, malah mengingatkan bahawa kelembutan menghiasi segala perkara.',
    },
    shareCaption: {
      en: 'A quiet truth every busy parent needs to hear:\n\n1. Our hurried sighs feel like danger to a child.\n2. Our impatience can slowly train their inner anxiety.\n3. Tell them clearly: "I am stressed by traffic, not angry at you."\n\nLeave five minutes earlier. Protect a lifetime of calm inside them.\n\n' +
        QUICK_GUIDE_URL,
      bm: 'Satu hakikat halus yang wajar diingati oleh setiap ibu bapa sibuk:\n\n1. Keluhan tergesa-gesa kita terasa seperti bahaya di telinga anak.\n2. Ketidaksabaran yang berulang mudah menjadi kerisauan dalam diri mereka.\n3. Jelaskan dengan jujur: "Ibu risau jalan sesak, bukan marahkan adik."\n\nTambahkan lima minit lebih awal hari ini demi ketenangan jangka panjang anak.\n\n' +
        QUICK_GUIDE_URL,
    },
    relatedBookNumbers: [4, 25, 26, 38],
    relatedPlaybookId: 'tantrums-meltdowns',
  },
  {
    id: 'validate-desire-not-whine',
    category: 'calm-karenah',
    pillar: 'practice',
    ageStages: ['toddler', 'early', 'middle'],
    karenahTags: [
      { en: 'Whining', bm: 'Suka merengek' },
      { en: 'Demanding sweets or toys', bm: 'Minta barang tidak dapat' },
      { en: 'Saying no calmly', bm: 'Kecewa bila ditolak' },
    ],
    title: {
      en: 'Validate the Wish Behind the Whine',
      bm: 'Iktiraf Keinginan Di Sebalik Rengekan',
    },
    posterHeadline: {
      en: 'Name the wish, never scold the whine.',
      bm: 'Iktiraf hasrat di sebalik rengekan kecil anak.',
    },
    posterAccentWord: {
      en: 'the wish',
      bm: 'hasrat',
    },
    posterPoints: [
      {
        en: 'Keep the no firm without angry explanations',
        bm: 'Kekalkan jawapan tidak tanpa marah atau membebel',
      },
      {
        en: 'Give their disappointment words in fantasy first',
        bm: 'Ucapkan keinginan mereka dalam bahasa yang difahami',
      },
      {
        en: 'Whining fades once a child feels heard',
        bm: 'Rengekan reda apabila anak rasa didengari',
      },
    ],
    artSrc: '/media/micro-habits/art/validate-desire-not-whine.jpg',
    artAlt: {
      en: 'Soft illustration of a child feeling disappointed over a toy while a parent listens warmly with open posture.',
      bm: 'Ilustrasi lembut anak yang kecewa kerana mainan sambil ibu atau ayah mendengar dengan wajah penuh empati.',
    },
    whyItFeelsSmall: {
      en: 'Acknowledging that your child wishes they could buy a giant LEGO box or eat ice cream before bed can sound silly when the answer is still no.',
      bm: 'Mengiktiraf bahawa anak teringin membeli mainan besar atau makan aiskrim sebelum tidur mungkin kedengaran remeh sedangkan jawapan kita tetap tidak.',
    },
    hiddenBigImpact: {
      en: 'Children keep whining louder because they feel invisible, not because they believe logic failed. Naming the wish separates their feeling from the boundary, shrinking the tantrum while quietly coaching emotional literacy.',
      bm: 'Anak terus merengek lebih kuat kerana rasa tidak difahami. Mengiktiraf keinginan mereka memisahkan perasaan daripada sempadan, lalu mengurangkan tantrum sambil melatih kecerdasan emosi.',
    },
    microSteps: [
      {
        en: 'Pause before giving ten practical reasons why buying the toy or snack is impossible right now.',
        bm: 'Tahan diri daripada menyenaraikan sepuluh alasan logik mengapa permintaan itu tidak boleh ditunaikan.',
      },
      {
        en: 'Say one warm sentence reflecting what they truly wish: "Oh, how fun it would be to take that home today!"',
        bm: 'Ucapkan satu ayat mesra tentang apa yang dihajati: "Seronoknya kalau dapat bawa balik barang ini hari ini!"',
      },
      {
        en: 'Pair it calmly with reality or a wish list photo: "Today is a no, let us snap a picture for your wish list."',
        bm: 'Gandingkan dengan realiti yang tenang: "Hari ini tidak beli ya, mari ambil gambar simpan dalam senarai hajat adik."',
      },
    ],
    script: {
      situation: {
        en: 'Your 4-year-old starts whining loudly in the supermarket aisle for a shiny chocolate bar.',
        bm: 'Anak berusia 4 tahun mula merengek kuat di lorong pasar raya meminta coklat.',
      },
      insteadOf: {
        en: 'Lecturing: "Stop whining! You had sweets yesterday and we do not waste money!"',
        bm: 'Membebel: "Jangan merengek! Semalam sudah makan manis dan kita tidak boleh membazir!"',
      },
      trySaying: {
        en: 'You really wish we could fill the whole trolley with chocolate today. It looks so yummy. Today we are buying fruit, and you can pick the apples for our home.',
        bm: 'Adik memang teringin penuhkan troli dengan coklat hari ini. Nampak sedap sangat ya. Hari ini kita beli buah sahaja, dan adik boleh tolong pilih epal untuk rumah kita.',
      },
      whyItWorks: {
        en: 'Giving in fantasy what you cannot give in reality (Faber & King) satisfies the emotional bid while keeping the boundary steady.',
        bm: 'Mengiktiraf keinginan yang tidak dapat ditunaikan memenuhi keperluan emosi anak sambil mengekalkan sempadan yang tegas.',
      },
      ageStages: ['toddler', 'early', 'middle'],
    },
    scienceAnchor: {
      en: 'Gottman Emotion Coaching and Siegel\'s Name-It-to-Tame-It principle show that accurately labeling a child\'s wish lowers amygdala frustration signals far faster than arguing with logic.',
      bm: 'Pendekatan Emotion Coaching (Gottman) dan prinsip menamakan emosi (Siegel) membuktikan pengiktirafan tepat terhadap keinginan anak meredakan kekecewaan otak jauh lebih pantas berbanding hujah logik.',
    },
    islamicAnchor: {
      en: 'Merciful firmness mirrors Prophetic tenderness: the Prophet SAW understood young hearts easily longed for treats and beauty, meeting them with warmth and dignity rather than shaming natural childhood desire.',
      bm: 'Ketegasan penuh rahmah mencerminkan kelembutan Nabawi: Rasulullah SAW memahami fitrah hati kanak-kanak yang mudah tertarik dan menyantuni mereka dengan mesra tanpa memalukan keinginan kecil itu.',
    },
    shareCaption: {
      en: 'Next time your child whines for something you must say NO to, skip the lecture.\n\n1. Hold the boundary warmly.\n2. Name the wish out loud: "You really wish we had that right now."\n3. Offer one small choice or save a wish-list photo.\n\nWhen kids feel heard, whining loses its fuel.\n\n' +
        QUICK_GUIDE_URL,
      bm: 'Lain kali apabila anak merengek mahukan sesuatu yang terpaksa kita tolak, hentikan ceramah panjang.\n\n1. Kekalkan sempadan dengan wajah tenang.\n2. Iktiraf keinginan mereka: "Adik teringin sangat ya dapat benda itu."\n3. Tawarkan satu pilihan kecil atau simpan gambar dalam senarai hajat.\n\nBila anak rasa difahami, rengekan mudah reda dengan sendirinya.\n\n' +
        QUICK_GUIDE_URL,
    },
    relatedBookNumbers: [7, 12, 13, 38],
    relatedPlaybookId: 'tantrums-meltdowns',
  },
  {
    id: 'two-minute-transition',
    category: 'routines-boundaries',
    pillar: 'science',
    ageStages: ['toddler', 'early', 'middle'],
    karenahTags: [
      { en: 'Hard to stop play', bm: 'Susah berhenti main' },
      { en: 'Screen meltdowns', bm: 'Mengamuk tutup skrin' },
      { en: 'Leaving the park', bm: 'Berat hati balik rumah' },
    ],
    title: {
      en: 'The 2-Minute Transition Bridge Before Stopping Play',
      bm: 'Jambatan Peralihan 2 Minit Sebelum Berhenti Bermain',
    },
    posterHeadline: {
      en: 'Two calm minutes beat twenty angry fights.',
      bm: 'Dua minit amaran lembut elak pergaduhan panjang.',
    },
    posterAccentWord: {
      en: 'Two calm',
      bm: 'Dua minit',
    },
    posterPoints: [
      {
        en: 'Never snatch toys or screens mid-action',
        bm: 'Elakkan merampas mainan atau skrin secara mengejut',
      },
      {
        en: 'Join their game briefly to build a bridge',
        bm: 'Sertai permainan mereka seketika sebagai jambatan',
      },
      {
        en: 'Give one five-minute and two-minute visual cue',
        bm: 'Beri isyarat masa lima dan dua minit',
      },
      {
        en: 'Let them park or save their creation',
        bm: 'Biar anak letak atau simpan hasil permainan sendiri',
      },
    ],
    artSrc: '/media/micro-habits/art/two-minute-transition.jpg',
    artAlt: {
      en: 'Warm graphic illustration of a sand timer bridging playful blocks into a calm evening step.',
      bm: 'Ilustrasi grafik jam pasir kecil yang menjadi jambatan peralihan tenang daripada waktu bermain ke rutin malam.',
    },
    whyItFeelsSmall: {
      en: 'Giving a two-minute heads-up and asking one curious question about their game can look like pampering when you simply want the tablet off now.',
      bm: 'Memberi amaran dua minit dan bertanya tentang permainan mereka mungkin kelihatan seperti memanjakan anak ketika kita cuma mahu tablet ditutup segera.',
    },
    hiddenBigImpact: {
      en: 'A child immersed in play or video has an undeveloped task-switching brake in their prefrontal cortex. Abrupt cutoffs trigger acute cortisol shock, whereas a tiny transition bridge preserves dignity and trains flexible self-stopping over years.',
      bm: 'Brek otak anak untuk menukar fokus daripada permainan atau skrin masih belum matang. Hentian mengejut mencetuskan kejutan emosi, sedangkan jambatan peralihan dua minit menjaga maruah dan melatih keupayaan berhenti sendiri.',
    },
    microSteps: [
      {
        en: 'Five minutes before stopping, kneel near them and say: "Five more minutes, then we park the toys for Maghrib."',
        bm: 'Lima minit sebelum berhenti, dekatkan diri dan sebut: "Lima minit lagi, lepas itu kita letak mainan untuk Maghrib."',
      },
      {
        en: 'At two minutes, ask them to show you one favorite part of what they built or watched, turning off friction.',
        bm: 'Pada baki dua minit, minta mereka tunjukkan bahagian paling seronok dalam permainan bagi meredakan ketegangan.',
      },
      {
        en: 'Hand them the final control: "You press the off button when the timer chimes, then race me to the sink."',
        bm: 'Beri mereka kawalan terakhir: "Adik sendiri tekan butang tutup bila penggera berbunyi, lepas itu lumba ke sinki."',
      },
    ],
    script: {
      situation: {
        en: 'It is time to close the tablet or leave the playground and your child is deeply engrossed.',
        bm: 'Sudah tiba masa menutup tablet atau pulang dari taman ketika anak sedang khusyuk bermain.',
      },
      insteadOf: {
        en: 'Snatching the device or dragging them away: "Time is up! Give it to me right now!"',
        bm: 'Merampas peranti atau menarik tangan: "Masa sudah habis! Bagi sekarang!"',
      },
      trySaying: {
        en: 'Your game looks really exciting. Let us set a two-minute timer together. When it rings, you press pause yourself and tell me where the character sleeps tonight.',
        bm: 'Permainan ini nampak seronok sungguh. Kita pasang pemasa dua minit bersama ya. Bila berbunyi nanti, adik tekan berhenti sendiri dan cerita dekat Ibu watak itu tidur di mana malam ini.',
      },
      whyItWorks: {
        en: 'Externalizes the limit onto the timer, honours ongoing absorption, and recruits child agency for a calm closure.',
        bm: 'Menjadikan pemasa sebagai penanda masa yang neutral, menghormati fokus anak, dan memberi peluang mereka menutup aktiviti sendiri.',
      },
      ageStages: ['toddler', 'early', 'middle'],
    },
    scienceAnchor: {
      en: 'Executive-function research (Siegel & Bryson; Delahooke) shows task-shifting relies on slowly maturing prefrontal pathways, while abrupt screen cutoffs create acute dopamine withdrawal that fuels explosive meltdowns.',
      bm: 'Kajian fungsi eksekutif otak (Siegel & Bryson; Delahooke) menunjukkan penukaran aktiviti bergantung kepada litar prefrontal yang lambat matang, manakala hentian skrin mengejut menyebabkan kejutan dopamin yang mencetuskan amukan.',
    },
    islamicAnchor: {
      en: 'Islam teaches balance, clear preparation, and honouring a person\'s state: even transitions to prayer and gathering happen after calm, predictable calls rather than sudden harshness.',
      bm: 'Islam mengajar keseimbangan, persediaan jelas, dan menghormati keadaan seseorang: peralihan menuju ibadah pun dipanggil melalui seruan tenang yang tersusun, bukan kejutan kasar.',
    },
    shareCaption: {
      en: 'Stop snatching the tablet or dragging them off the slide.\n\n1. Give a warm 5-minute heads-up.\n2. At 2 minutes, ask one question about what they are doing.\n3. Let them press pause when the timer chimes.\n\nTwo calm minutes save twenty minutes of crying.\n\n' +
        QUICK_GUIDE_URL,
      bm: 'Berhenti merampas tablet atau menarik anak keluar secara mengejut dari taman permainan.\n\n1. Beri amaran mesra 5 minit sebelum tamat.\n2. Pada baki 2 minit, tanya satu soalan tentang permainan mereka.\n3. Biar anak tekan butang tutup sendiri bila pemasa berbunyi.\n\nDua minit peralihan menyelamatkan dua puluh minit tangisan.\n\n' +
        QUICK_GUIDE_URL,
    },
    relatedBookNumbers: [1, 20, 24, 31],
    relatedPlaybookId: 'screens-clutter-overstimulation',
  },
  {
    id: 'visual-routine-wheel',
    category: 'routines-boundaries',
    pillar: 'practice',
    ageStages: ['toddler', 'early', 'middle'],
    karenahTags: [
      { en: 'Chaotic mornings', bm: 'Pagi kelam-kabut' },
      { en: 'Bedtime stalling', bm: 'Susah hendak tidur' },
      { en: 'Constant nagging', bm: 'Asyik kena suruh' },
    ],
    title: {
      en: 'Visual Routine Wheel: Let the Chart Be the Boss',
      bm: 'Roda Rutin Visual: Biar Carta Jadi Pemandu, Bukan Suara Kita',
    },
    posterHeadline: {
      en: 'Let the routine chart be the boss.',
      bm: 'Biar roda rutin memandu tanpa suara bebelan.',
    },
    posterAccentWord: {
      en: 'routine chart',
      bm: 'roda rutin',
    },
    posterPoints: [
      {
        en: 'Draw four simple morning or bedtime pictures',
        bm: 'Lukis empat gambar ringkas rutin pagi atau malam',
      },
      {
        en: 'Post it low where small hands reach',
        bm: 'Tampal rendah supaya tangan anak mudah mencapai',
      },
      {
        en: 'Ask what comes next instead of commanding',
        bm: 'Tanya langkah seterusnya, bukan asyik mengarah',
      },
      {
        en: 'Keep rhythms steady across busy school weeks',
        bm: 'Kekalkan rentak sama sepanjang minggu sekolah sibuk',
      },
    ],
    artSrc: '/media/micro-habits/art/visual-routine-wheel.jpg',
    artAlt: {
      en: 'Playful minimalist graphic of a four-slice visual routine wheel showing brush teeth, wudhu, story, and sleep.',
      bm: 'Grafik minimalis roda rutin visual empat bahagian menunjukkan gosok gigi, wuduk, cerita, dan tidur.',
    },
    whyItFeelsSmall: {
      en: 'Drawing four stick-figure icons on a paper plate or fridge card feels too basic to fix mornings and bedtimes that have turned into shouting matches.',
      bm: 'Melukis empat ikon ringkas di atas kad atau peti sejuk kelihatan terlalu mudah untuk menyelesaikan rutin pagi dan malam yang selama ini penuh jeritan.',
    },
    hiddenBigImpact: {
      en: 'Children resent feeling bossed around by an exhausted parent, yet love feeling capable when following a clear visual sequence. Letting the chart remind them reduces nagging dramatically and builds lifelong executive self-management.',
      bm: 'Anak tidak gemar rasa dikongkong oleh suara ibu bapa yang letih, namun berbangga apabila berjaya mengikut urutan visual sendiri. Carta rutin mengurangkan bebelan dan melatih pengurusan diri sepanjang hayat.',
    },
    microSteps: [
      {
        en: 'Tonight, sketch 4 simple steps together with your child (e.g., bath, pajamas, wudhu, story & dua).',
        bm: 'Malam ini, lakar 4 langkah ringkas bersama anak (contoh: mandi, baju tidur, wuduk, cerita & doa).',
      },
      {
        en: 'Tape it at their eye height with a clothespin or magnetic pointer they can slide after each finished step.',
        bm: 'Tampal pada paras mata anak bersama penyepit kecil atau magnet yang boleh digerakkan selepas setiap langkah siap.',
      },
      {
        en: 'Tomorrow, replace verbal orders with one calm question: "What does our wheel say comes next?"',
        bm: 'Esok, gantikan arahan berulang dengan satu soalan tenang: "Menurut roda kita, apa langkah seterusnya?"',
      },
    ],
    script: {
      situation: {
        en: 'Your 6-year-old wanders around after dinner instead of brushing teeth and getting ready for bed.',
        bm: 'Anak berusia 6 tahun masih merayau selepas makan malam dan belum menggosok gigi untuk tidur.',
      },
      insteadOf: {
        en: 'Repeating louder: "Go brush your teeth! Why do I have to tell you every single night?"',
        bm: 'Mengulang semakin kuat: "Pergi gosok gigi! Kenapa setiap malam Ibu kena ingatkan benda sama?"',
      },
      trySaying: {
        en: '(Pointing calmly toward the chart): "Hey, what is the next picture waiting for your marker on our bedtime wheel?"',
        bm: '(Menunjuk tenang ke arah carta): "Eh, gambar mana yang sedang tunggu tanda adik pada roda tidur kita malam ini?"',
      },
      whyItWorks: {
        en: 'Predictable visual cues lower cognitive load (Payne; Nelsen) and move authority from parent nagging to independent follow-through.',
        bm: 'Isyarat visual yang konsisten meringankan beban minda (Payne; Nelsen) dan memindahkan peranan pengingat daripada suara bebelan kepada carta rutin.',
      },
      ageStages: ['toddler', 'early', 'middle'],
    },
    scienceAnchor: {
      en: 'Montessori pedagogy, Positive Discipline, and cognitive-load science (Lillard, Nelsen & Payne) confirm that visual order helps immature working memory follow multi-step sequences with far lower stress and resistance.',
      bm: 'Pedagogi Montessori, Positive Discipline, dan sains beban kognitif (Lillard, Nelsen & Payne) mengesahkan susunan visual membantu memori kerja anak yang belum matang mengikut urutan langkah tanpa tekanan tinggi.',
    },
    islamicAnchor: {
      en: 'Order and rhythm sit at the heart of Islamic daily life: five anchored prayers frame the day, and the Sunnah bedtime routine (wudhu, quiet remembrance, early rest) brings peace (sakinah) to the household.',
      bm: 'Keteraturan dan rentak harian merupakan teras kehidupan Muslim: lima waktu solat membingkai hari, manakala rutin tidur Sunnah (wuduk, zikir ringkas, tidur awal) menghadirkan ketenangan (sakinah) di rumah.',
    },
    shareCaption: {
      en: 'Tired of repeating "brush your teeth" ten times every night?\n\n1. Draw 4 simple icons on paper with your child.\n2. Stick it low on the wall with a clothespin.\n3. Ask: "What does the chart say next?"\n\nLet the chart be the boss, so you can stay their calm parent.\n\n' +
        QUICK_GUIDE_URL,
      bm: 'Penat mengulang arahan "pergi gosok gigi" sepuluh kali setiap malam?\n\n1. Lukis 4 ikon ringkas di atas kertas bersama anak.\n2. Tampal rendah di dinding dengan penyepit kertas.\n3. Tanya tenang: "Apa gambar seterusnya pada roda kita?"\n\nBiar carta jadi pemandu supaya kita kekal sebagai ibu bapa yang tenang.\n\n' +
        QUICK_GUIDE_URL,
    },
    relatedBookNumbers: [11, 24, 31, 32],
    relatedPlaybookId: 'sleep-exhaustion',
  },
  {
    id: 'say-what-to-do',
    category: 'routines-boundaries',
    pillar: 'practice',
    ageStages: ['toddler', 'early', 'middle'],
    karenahTags: [
      { en: 'Ignores "don\'t"', bm: 'Tidak ikut larangan' },
      { en: 'Running & jumping', bm: 'Melompat dan berlari' },
      { en: 'Rough hands', bm: 'Tangan lasak' },
    ],
    title: {
      en: 'Tell Them What TO Do, Not What NOT to Do',
      bm: 'Sebut Apa Yang Perlu Dibuat, Bukan Sekadar Jangan',
    },
    posterHeadline: {
      en: 'Show the path instead of shouting stop.',
      bm: 'Sebut tindakan yang betul, bukan sekadar jangan.',
    },
    posterAccentWord: {
      en: 'the path',
      bm: 'tindakan yang betul',
    },
    posterPoints: [
      {
        en: 'Young brains struggle to process the word "don\'t"',
        bm: 'Otak kecil sukar memproses perkataan jangan semata-mata',
      },
      {
        en: 'Swap every "stop running" for "walking feet"',
        bm: 'Tukar "jangan berlari" kepada "kaki berjalan perlahan"',
      },
      {
        en: 'Paint the exact safe picture they can follow',
        bm: 'Beri gambaran jelas tindakan selamat yang boleh dibuat',
      },
    ],
    artSrc: '/media/micro-habits/art/say-what-to-do.jpg',
    artAlt: {
      en: 'Minimalist graphic comparing a red stop sign crossed out with a clear calm arrow showing gentle walking feet.',
      bm: 'Grafik minimalis membandingkan larangan kosong dengan panah tenang yang menunjukkan langkah kaki berjalan perlahan.',
    },
    whyItFeelsSmall: {
      en: 'Changing "Don\'t spill your milk" to "Hold your cup with two hands" feels like mere wordplay when you are already exhausted.',
      bm: 'Menukar ayat "Jangan tumpahkan susu" kepada "Pegang cawan dengan dua tangan" terasa seperti sekadar permainan bahasa ketika badan sedang letih.',
    },
    hiddenBigImpact: {
      en: 'When we shout "Don\'t drop it!" or "Stop hitting!", a child\'s mind pictures the forbidden action first. Naming the exact positive opposite gives their muscles an instant blueprint to succeed without shame.',
      bm: 'Apabila kita menjerit "Jangan jatuh!" atau "Jangan pukul!", minda anak membayangkan aksi larangan itu dahulu. Menyebut tindakan positif memberi panduan jelas untuk otot mereka bertindak dengan betul tanpa rasa malu.',
    },
    microSteps: [
      {
        en: 'Pick one "Don\'t" phrase you repeat daily (running, yelling, throwing, spilling, touching).',
        bm: 'Pilih satu ayat "Jangan" yang paling kerap diulang setiap hari (berlari, menjerit, membaling, menumpahkan).',
      },
      {
        en: 'Translate it into a calm, visible action: "Walking feet", "Gentle hands", "Cup stays on the table", "Indoor voice".',
        bm: 'Terjemahkan kepada tindakan positif yang jelas: "Kaki berjalan", "Tangan lembut", "Cawan atas meja", "Suara bilik".',
      },
      {
        en: 'Notice and thank the tiny moment they try it: "Look at those gentle hands carrying the cup."',
        bm: 'Hargai detik kecil apabila mereka mencubanya: "Bagusnya tangan lembut adik pegang cawan itu."',
      },
    ],
    script: {
      situation: {
        en: 'Your 3-year-old runs full speed carrying a full cup of water across the living room.',
        bm: 'Anak berusia 3 tahun berlari laju sambil membawa cawan berisi air merentasi ruang tamu.',
      },
      insteadOf: {
        en: 'Calling out anxiously: "Don\'t run! Don\'t spill that water everywhere!"',
        bm: 'Menjerit cemas: "Jangan berlari! Jangan tumpahkan air di lantai!"',
      },
      trySaying: {
        en: 'Two hands on your cup and walking feet, please. That keeps your water safe inside.',
        bm: 'Dua tangan pegang cawan dan kaki berjalan perlahan ya. Barulah air selamat di dalam cawan.',
      },
      whyItWorks: {
        en: 'Applies Alan Kazdin\'s "positive opposite" principle and reduces negation processing load for developing brains.',
        bm: 'Mengaplikasikan prinsip tindakan positif bertentangan (Alan Kazdin) dan mengurangkan beban otak memproses ayat negatif.',
      },
      ageStages: ['toddler', 'early', 'middle'],
    },
    scienceAnchor: {
      en: 'Developmental psycholinguistics and Kazdin\'s behavioral research show that young children visualize the core verb first and learn faster when cued with concrete positive opposites instead of abstract prohibitions.',
      bm: 'Psikolinguistik perkembangan dan kajian Alan Kazdin membuktikan anak kecil membayangkan kata kerja utama terlebih dahulu serta belajar lebih pantas melalui panduan tindakan positif yang konkrit.',
    },
    islamicAnchor: {
      en: 'Quranic guidance praises purposeful, crystal-clear speech (qawlan sadida). When guiding his young stepson Umar at the meal table, the Prophet SAW gave concrete, memorable steps: "Eat with your right hand, and eat what is nearest to you."',
      bm: 'Panduan al-Quran memuji ucapan yang tepat dan jelas (qawlan sadida). Ketika membimbing anak tirinya Umar di meja makan, Rasulullah SAW memberi langkah konkrit: "Makanlah dengan tangan kanan, dan makanlah yang hampir denganmu."',
    },
    shareCaption: {
      en: 'Try swapping 3 "Don\'t" sentences tonight:\n\n1. "Don\'t run" → "Walking feet."\n2. "Don\'t hit" → "Gentle hands."\n3. "Don\'t spill" → "Two hands on the cup."\n\nGive their brain the exact path to succeed.\n\n' +
        QUICK_GUIDE_URL,
      bm: 'Cuba tukar 3 ayat "Jangan" ini malam ini:\n\n1. "Jangan berlari" → "Kaki berjalan perlahan."\n2. "Jangan pukul" → "Tangan lembut."\n3. "Jangan tumpahkan" → "Pegang cawan dengan dua tangan."\n\nBeri gambaran jelas agar otak anak mudah bertindak betul.\n\n' +
        QUICK_GUIDE_URL,
    },
    relatedBookNumbers: [10, 12, 13, 11],
    relatedPlaybookId: 'discipline-without-yelling',
  },
  {
    id: 'calm-no-no-lecture',
    category: 'routines-boundaries',
    pillar: 'islamic',
    ageStages: ['toddler', 'early', 'middle', 'teen'],
    karenahTags: [
      { en: 'Pushing limits', bm: 'Menguji sempadan' },
      { en: 'Talking back', bm: 'Suka menjawab' },
      { en: 'Endless arguing', bm: 'Asyik berdebat' },
    ],
    title: {
      en: "Hold a Calm, Protective 'No' Without a Lecture",
      bm: 'Berani Berkata Tidak Dengan Tenang Tanpa Syarahan Panjang',
    },
    posterHeadline: {
      en: 'Hold a warm no without a lecture.',
      bm: 'Kata tidak yang tenang lebih kuat daripada syarahan.',
    },
    posterAccentWord: {
      en: 'warm no',
      bm: 'tidak yang tenang',
    },
    posterPoints: [
      {
        en: 'Calm boundaries teach safety, not harsh fear',
        bm: 'Sempadan tenang membina rasa selamat, bukan takut',
      },
      {
        en: 'State the limit once without ten reasons',
        bm: 'Nyatakan sempadan sekali tanpa sepuluh ceramah',
      },
      {
        en: 'Allow their disappointment without surrendering the line',
        bm: 'Terima rasa kecewa anak tanpa melonggarkan sempadan',
      },
    ],
    artSrc: '/media/micro-habits/art/calm-no-no-lecture.jpg',
    artAlt: {
      en: 'Minimalist artwork of a sturdy olive tree sheltering a seedling beneath a gentle sky.',
      bm: 'Ilustrasi minimalis sebatang pokok yang teguh memayungi anak pokok kecil di bawah langit tenang.',
    },
    whyItFeelsSmall: {
      en: 'Stopping yourself after one clear sentence feels incomplete, because we fear saying no without a long moral speech sounds cold or ineffective.',
      bm: 'Berhenti bercakap selepas satu ayat jelas terasa tidak lengkap, kerana kita bimbang berkata tidak tanpa ceramah panjang kelihatan terlalu lembut atau kurang tegas.',
    },
    hiddenBigImpact: {
      en: 'Long lectures invite debates when a child is already activated and secretly signal that our boundary is negotiable. A calm, brief, unshakeable no feels deeply protective: kids learn they can trust our steadiness even when upset.',
      bm: 'Syarahan panjang membuka ruang perdebatan ketika emosi anak memuncak dan memberi isyarat sempadan kita boleh dirunding. Kata tidak yang tenang, pendek, dan kukuh membuatkan anak rasa dilindungi.',
    },
    microSteps: [
      {
        en: 'Before refusing a request, check quietly: "Is this truly about safety, health, respect, or family values?"',
        bm: 'Sebelum menolak permintaan, semak hati: "Adakah ini soal keselamatan, kesihatan, adab, atau nilai keluarga?"',
      },
      {
        en: 'Say the boundary in one steady sentence with warm eyes: "No, we are not hitting" or "No phones after nine."',
        bm: 'Ucapkan sempadan dalam satu ayat tenang dengan mata lembut: "Tidak boleh memukul" atau "Tiada telefon selepas sembilan."',
      },
      {
        en: 'Stop explaining when they protest; simply hold presence: "I hear you are disappointed, and the answer stays no."',
        bm: 'Berhenti berhujah apabila mereka membantah; kekal tenang: "Ibu tahu adik kecewa, namun jawapan tetap tidak."',
      },
    ],
    script: {
      situation: {
        en: 'Your 10-year-old begs for extra late-night gaming and argues that "everyone else gets to stay up."',
        bm: 'Anak berusia 10 tahun merayu mahu bermain permainan lewat malam dengan alasan semua kawannya dibenarkan.',
      },
      insteadOf: {
        en: 'Launching a 10-minute lecture on eye damage, bad friends, and ungratefulness.',
        bm: 'Membuka syarahan sepuluh minit tentang kerosakan mata, kawan tidak elok, dan sifat tidak bersyukur.',
      },
      trySaying: {
        en: 'I know it feels unfair when your friends stay up late. I hear you. In our home, screens rest at 9:00 PM so your body and mind stay strong for tomorrow.',
        bm: 'Ayah faham terasa tidak adil bila kawan lain tidur lewat. Ayah dengar. Di rumah kita, skrin berehat pukul 9:00 malam supaya badan dan minda adik kuat esok pagi.',
      },
      whyItWorks: {
        en: 'Combines kindness and firmness (Nelsen; Siegel & Bryson) without handing an angry child a debate microphone.',
        bm: 'Menggabungkan kasih sayang dan ketegasan serentak tanpa membuka gelanggang perdebatan apabila emosi sedang tinggi.',
      },
      ageStages: ['toddler', 'early', 'middle', 'teen'],
    },
    scienceAnchor: {
      en: 'Authoritative parenting science and Ross Greene\'s collaborative boundary model demonstrate that warm, predictable limits reduce anxiety and build internal self-regulation far better than permissiveness or harsh lecturing.',
      bm: 'Kajian keibubapaan autoritatif dan model sempadan kolaboratif Ross Greene membuktikan had yang hangat dan konsisten mengurangkan kerisauan serta membina kawalan diri lebih baik daripada membebel atau membiarkan.',
    },
    islamicAnchor: {
      en: 'Mercy (rahmah) is never spineless. Surah Ali Imran 3:159 pairs gentleness with steady resolve and consultation, teaching Ibu & Ayah to guard children\'s amanah with firm protection free of cruelty or humiliation.',
      bm: 'Rahmah tidak bererti lemah tanpa prinsip. Surah Ali Imran 3:159 menggandingkan kelembutan dengan keteguhan hati, mendidik ibu bapa menjaga amanah anak dengan sempadan yang melindungi tanpa kekerasan.',
    },
    shareCaption: {
      en: 'You do not need a 10-minute lecture to be a firm parent.\n\n1. State the boundary once in a calm voice.\n2. Accept their frown without arguing back.\n3. Stay steady: "I hear you, and the answer stays no."\n\nA warm, sturdy no makes children feel deeply safe.\n\n' +
        QUICK_GUIDE_URL,
      bm: 'Kita tidak perlukan syarahan sepuluh minit untuk menjadi ibu bapa yang tegas.\n\n1. Nyatakan sempadan sekali dengan suara yang tenang.\n2. Terima rasa kecewa mereka tanpa membalas hujah.\n3. Kekal teguh: "Ibu faham adik kecewa, jawapan tetap tidak."\n\nKata tidak yang tenang membuatkan anak rasa benar-benar dilindungi.\n\n' +
        QUICK_GUIDE_URL,
    },
    relatedBookNumbers: [2, 8, 11, 40],
    relatedPlaybookId: 'explosive-defiant-behavior',
  },
  {
    id: 'nine-minute-anchors',
    category: 'connection-character',
    pillar: 'science',
    ageStages: ['newborn', 'toddler', 'early', 'middle', 'teen'],
    karenahTags: [
      { en: 'Busy parents', bm: 'Ibu bapa sibuk' },
      { en: 'Distant child', bm: 'Anak mula menjauh' },
      { en: 'Attention-seeking', bm: 'Minta perhatian lebih' },
    ],
    title: {
      en: 'The 9-Minute Daily Anchor (3+3+3 Window)',
      bm: 'Teori 9 Minit Emas Sehari (3+3+3)',
    },
    posterHeadline: {
      en: 'Nine focused minutes anchor a whole day.',
      bm: 'Sembilan minit penuh hadir mengukuhkan jiwa anak.',
    },
    posterAccentWord: {
      en: 'Nine focused',
      bm: 'Sembilan minit',
    },
    posterPoints: [
      {
        en: '3 quiet minutes right after they wake up',
        bm: '3 minit lembut sebaik sahaja anak bangun tidur',
      },
      {
        en: '3 warm minutes after school or work reunion',
        bm: '3 minit mesra saat bertemu pulang dari sekolah',
      },
      {
        en: '3 phone-free minutes right before lights out',
        bm: '3 minit tanpa telefon tepat sebelum lampu padam',
      },
      {
        en: 'Small daily safety outlasts rare grand trips',
        bm: 'Hadir setiap hari melebihi percutian besar sekali setahun',
      },
    ],
    artSrc: '/media/micro-habits/art/nine-minute-anchors.jpg',
    artAlt: {
      en: 'Warm minimalist infographic art illustrating three golden sun arcs representing morning, reunion, and bedtime.',
      bm: 'Ilustrasi minimalis tiga lengkuk cahaya keemasan melambangkan tiga minit pagi, pulang sekolah, dan sebelum tidur.',
    },
    whyItFeelsSmall: {
      en: 'Working parents carry heavy guilt over long office hours, so three tiny three-minute windows can seem far too small to matter.',
      bm: 'Ibu bapa yang bekerja sering rasa bersalah dengan jadual padat, lalu tiga waktu tiga minit kelihatan terlalu kecil untuk memberi kesan besar.',
    },
    hiddenBigImpact: {
      en: 'Children measure love at emotional doorway moments: waking, reuniting, and falling asleep. Nine phone-free minutes inside those three thresholds steadily fill their emotional tank, sharply reducing clinginess, defiance, and bedtime stalling.',
      bm: 'Anak mengukur rasa selamat pada tiga pintu emosi utama: bangun pagi, bertemu semula, dan sebelum tidur. Sembilan minit penuh tanpa skrin mengisi tangki kasih mereka serta mengurangkan rengekan dan degil.',
    },
    microSteps: [
      {
        en: 'Morning (3 min): Before checking notifications, offer a warm smile, stretch, hug, and greet them gently.',
        bm: 'Pagi (3 minit): Sebelum menyemak telefon, beri senyuman, pelukan hangat, dan ucapan salam yang lembut.',
      },
      {
        en: 'Reunion (3 min): Set your bag and phone down, meet their eyes warmly, and greet before correcting shoes or grades.',
        bm: 'Pulang (3 minit): Letak beg dan telefon dahulu, sambut dengan pandangan mata mesra sebelum menegur kasut atau kerja sekolah.',
      },
      {
        en: 'Bedtime (3 min): Sit beside their pillow with zero screens, listen to one high or low moment, and whisper a dua.',
        bm: 'Tidur (3 minit): Duduk di sisi bantal tanpa skrin, dengar satu detik paling seronok atau sukar, dan bisikkan doa.',
      },
    ],
    script: {
      situation: {
        en: 'You walk through the door exhausted after work and your child immediately tugs at your shirt.',
        bm: 'Anda baru melangkah masuk rumah dengan penat selepas bekerja dan anak terus menarik baju minta perhatian.',
      },
      insteadOf: {
        en: 'Scrolling while sighing: "Give me a minute! Go wash your hands and stop clinging!"',
        bm: 'Sambil melihat telefon: "Sekejap boleh tidak? Pergi basuh tangan dan jangan mengacau!"',
      },
      trySaying: {
        en: '(Phone in pocket, kneeling for one hug): "I missed this face all day. Come give me three minutes on the sofa first, then I will unpack my bag."',
        bm: '(Simpan telefon, melutut memeluk): "Rindunya pada wajah ini sepanjang hari. Mari duduk tiga minit dengan Ayah di sofa dahulu, lepas itu baru Ayah kemas beg."',
      },
      whyItWorks: {
        en: 'Proactively meets the child\'s attachment bid at the reunion threshold so they release smoothly afterward.',
        bm: 'Memenuhi keperluan ikatan kasih lebih awal semasa waktu pertemuan semula supaya anak mudah berdikari selepas itu.',
      },
      ageStages: ['newborn', 'toddler', 'early', 'middle', 'teen'],
    },
    scienceAnchor: {
      en: 'Attachment science (Bowlby, Siegel & Bryson) highlights transition windows as peak sensitivity periods; consistent, attuned presence for even minutes daily builds secure internal working models that protect mental health into adulthood.',
      bm: 'Sains ikatan kasih (Bowlby, Siegel & Bryson) menekankan waktu peralihan sebagai detik paling peka; kehadiran yang konsisten walaupun sekejap setiap hari membina rasa selamat dalaman yang melindungi kesihatan emosi hingga dewasa.',
    },
    islamicAnchor: {
      en: 'The Prophet SAW greeted his daughter Fatimah by standing up, kissing her forehead, and welcoming her beside him with full presence, embodying consistency in small beloved deeds (adwamuhu wa in qalla).',
      bm: 'Rasulullah SAW menyambut puterinya Fatimah dengan berdiri, mengucup dahi, dan mendudukkannya di sisi dengan penuh perhatian, mencontohi amalan kecil yang berterusan (paling dicintai Allah).',
    },
    shareCaption: {
      en: 'No guilt if today was hectic. Guard just 9 phone-free minutes (3+3+3):\n\n1. First 3 minutes after waking up.\n2. First 3 minutes after coming home.\n3. Last 3 minutes before falling asleep.\n\nSmall daily anchors build lifelong emotional security.\n\n' +
        QUICK_GUIDE_URL,
      bm: 'Jangan terus rasa bersalah jika hari ini sibuk. Cukup jaga 9 minit tanpa telefon (3+3+3):\n\n1. 3 minit pertama selepas bangun tidur.\n2. 3 minit pertama saat bertemu pulang.\n3. 3 minit terakhir sebelum mata terlelap.\n\nAmalan kecil setiap hari membina rasa selamat sepanjang hayat anak.\n\n' +
        QUICK_GUIDE_URL,
    },
    relatedBookNumbers: [3, 5, 26, 38],
    relatedPlaybookId: 'reconnecting-distant-teen',
  },
  {
    id: 'usefulness-real-skill',
    category: 'connection-character',
    pillar: 'practice',
    ageStages: ['toddler', 'early', 'middle', 'teen'],
    karenahTags: [
      { en: 'Low confidence', bm: 'Kurang yakin diri' },
      { en: 'Giving up easily', bm: 'Cepat putus asa' },
      { en: 'Refuses chores', bm: 'Tidak mahu membantu' },
    ],
    title: {
      en: 'Usefulness Over Perfection: Give Real Responsibility Early',
      bm: 'Latih Anak Rasa Berguna Melalui Tugas Sebenar',
    },
    posterHeadline: {
      en: 'Real jobs grow confidence faster than praise.',
      bm: 'Tugas sebenar membina yakin diri anak sejak kecil.',
    },
    posterAccentWord: {
      en: 'Real jobs',
      bm: 'Tugas sebenar',
    },
    posterPoints: [
      {
        en: 'Give real household tasks, never fake ones',
        bm: 'Beri tanggungjawab rumah sebenar, bukan sekadar pura-pura',
      },
      {
        en: 'Expect crooked folds and spilled rice calmly',
        bm: 'Terima lipatan senget dan tumpahan kecil dengan tenang',
      },
      {
        en: 'Praise the effort and impact on family',
        bm: 'Puji usaha dan sumbangan kepada keluarga',
      },
    ],
    artSrc: '/media/micro-habits/art/usefulness-real-skill.jpg',
    artAlt: {
      en: 'Minimalist artwork of small child hands carefully passing a bowl onto a wooden family table.',
      bm: 'Ilustrasi minimalis tangan kecil anak sedang meletakkan mangkuk dengan bangga di atas meja makan keluarga.',
    },
    whyItFeelsSmall: {
      en: 'Doing the dishes, peeling eggs, or sorting laundry yourself takes three minutes, whereas inviting a child stretches it to fifteen and leaves a mess.',
      bm: 'Membasuh pinggan, mengupas telur, atau melipat baju sendiri cuma mengambil masa tiga minit, sedangkan melibatkan anak menjadikannya lima belas minit.',
    },
    hiddenBigImpact: {
      en: 'Real self-worth cannot be spoken into existence with empty "good job!" praise. It grows when children see their small hands genuinely lighten the family load, awakening agency, grit, and quiet pride from toddlerhood.',
      bm: 'Keyakinan diri sejati tidak terbina melalui pujian kosong semata-mata. Ia tumbuh apabila anak melihat tangan kecilnya benar-benar meringankan beban keluarga, sekali gus menyuburkan sifat berdikari.',
    },
    microSteps: [
      {
        en: 'Choose one tiny real task your child can own daily: placing spoons, carrying groceries, wiping a low table, or pairing socks.',
        bm: 'Pilih satu tugasan sebenar untuk anak miliki setiap hari: menyusun sudu, mengangkat barang dapur ringan, atau memadankan stokin.',
      },
      {
        en: 'Resist redoing their imperfect work in front of them; let their finished contribution stand proudly.',
        bm: 'Elakkan membetulkan semula hasil kerja mereka di depan mata; biar usaha mereka dihargai seadanya.',
      },
      {
        en: 'Highlight the difference they made: "Because you carried the water jugs, dinner was ready early for all of us."',
        bm: 'Nyatakan kesan sumbangan mereka: "Sebab adik tolong susun cawan, kita semua dapat makan lebih awal malam ini."',
      },
    ],
    script: {
      situation: {
        en: 'Your 4-year-old eagerly asks to crack eggs or pour water, and you worry about the mess.',
        bm: 'Anak berusia 4 tahun bersungguh-sungguh mahu membantu memecahkan telur atau menuang air, dan anda risau menjadi sepah.',
      },
      insteadOf: {
        en: 'Brushing them away: "Go play outside, you will only spill it and make more work for me!"',
        bm: 'Menolak mereka: "Pergi main jauh-jauh, nanti tumpah dan menyusahkan Ibu sahaja!"',
      },
      trySaying: {
        en: 'Thank you for helping our kitchen team! Here is a small jug just your size, and here is the cloth in case any drops escape.',
        bm: 'Terima kasih sebab bantu pasukan dapur kita! Ini jag kecil sesuai dengan tangan adik, dan ini kain lap kalau ada air yang menitis.',
      },
      whyItWorks: {
        en: 'Builds intrinsic competence and belonging (Doucleff; Montessori) instead of teaching kids they are helpless or a burden.',
        bm: 'Membina rasa mampu dan kepunyaan dalam keluarga (Doucleff; Montessori) daripada mengajar anak berasa tidak berguna.',
      },
      ageStages: ['toddler', 'early', 'middle', 'teen'],
    },
    scienceAnchor: {
      en: 'Cross-cultural anthropology and autonomy research (Doucleff, Lillard & Lythcott-Haims) confirm that meaningful household contribution builds stronger executive function, empathy, and resilience than inflated praise alone.',
      bm: 'Antropologi silang budaya dan kajian autonomi (Doucleff, Lillard & Lythcott-Haims) mengesahkan sumbangan bermakna di rumah membina fungsi eksekutif, empati, dan daya tahan jauh lebih kuat daripada pujian semata-mata.',
    },
    islamicAnchor: {
      en: 'The Prophet SAW entrusted real responsibility to the young, from Anas ibn Malik serving in the home to Ibn Abbas and Usamah ibn Zayd, nurturing confidence, usefulness (khidmah), and readiness to carry amanah.',
      bm: 'Rasulullah SAW mempercayai anak muda dengan tanggungjawab sebenar seperti Anas ibn Malik, Ibn Abbas, dan Usamah ibn Zayd, lalu menyuburkan keyakinan, jiwa khidmat, dan kesediaan memikul amanah.',
    },
    shareCaption: {
      en: 'Empty praise cannot replace the pride of feeling genuinely useful.\n\n1. Give one real family job matched to their age.\n2. Accept crooked folds without redoing it.\n3. Thank them for how they helped the whole home.\n\nLet them spill a little water today so they grow steady tomorrow.\n\n' +
        QUICK_GUIDE_URL,
      bm: 'Pujian kosong tidak mampu menggantikan rasa bangga apabila anak rasa benar-benar berguna.\n\n1. Beri satu tugas rumah sebenar mengikut usia mereka.\n2. Terima hasil yang belum sempurna tanpa membetulkannya di depan anak.\n3. Ucap terima kasih atas sumbangan mereka kepada keluarga.\n\nBiar sedikit tumpah hari ini demi keyakinan besar esok hari.\n\n' +
        QUICK_GUIDE_URL,
    },
    relatedBookNumbers: [21, 31, 33, 34],
    relatedPlaybookId: 'praise-motivation-honesty',
  },
  {
    id: 'roughhouse-emotional-toolbox',
    category: 'connection-character',
    pillar: 'science',
    ageStages: ['toddler', 'early', 'middle'],
    karenahTags: [
      { en: 'High energy', bm: 'Terlalu aktif' },
      { en: 'Struggles to share', bm: 'Susah berkongsi' },
      { en: 'Shy or bottled up', bm: 'Pendiam atau sukar meluah' },
    ],
    title: {
      en: 'Safe Rough-and-Tumble Play & Emotional Toolbox',
      bm: 'Main Fizikal Selamat & Kotak Alat Emosi',
    },
    posterHeadline: {
      en: 'Safe rough play builds brave, gentle hearts.',
      bm: 'Main fizikal selamat mengasah kawalan emosi anak.',
    },
    posterAccentWord: {
      en: 'rough play',
      bm: 'fizikal selamat',
    },
    posterPoints: [
      {
        en: 'Ten minutes of giggles release daily stress',
        bm: 'Sepuluh minit ketawa bersama melegakan stres harian',
      },
      {
        en: 'One clear stop word teaches instant boundaries',
        bm: 'Satu kata berhenti melatih kawalan diri pantas',
      },
      {
        en: 'Let children win sometimes to feel brave',
        bm: 'Biar anak menang sekali-sekala untuk bina keberanian',
      },
      {
        en: 'Pair play with one simple calm-down tool',
        bm: 'Gandingkan bermain dengan satu alat tenang emosi',
      },
    ],
    artSrc: '/media/micro-habits/art/roughhouse-emotional-toolbox.jpg',
    artAlt: {
      en: 'Joyful minimalist illustration of a father and child laughing during safe cushion play.',
      bm: 'Ilustrasi ceria minimalis ayah dan anak ketawa ketika bermain kusyen dengan selamat di lantai.',
    },
    whyItFeelsSmall: {
      en: 'Ten minutes of pillow wrestling, piggyback rides, or silly lion chases before bath time looks like mere noise when we have serious tarbiyah goals.',
      bm: 'Sepuluh minit bermain gusti bantal atau kejar-mengejar di ruang tamu kelihatan sekadar bising dan main-main tanpa kaitan dengan pendidikan emosi.',
    },
    hiddenBigImpact: {
      en: 'When children laugh hard inside safe physical play with a strong parent who pauses on command, their brains rehearse adrenaline control, turn-taking, empathy, and stopping mid-impulse. Laughter melts stored tension fast.',
      bm: 'Apabila anak ketawa dalam permainan fizikal yang selamat bersama ibu bapa yang berhenti bila diminta, otak mereka melatih kawalan adrenalin, menghormati had, dan berhenti mengikut isyarat.',
    },
    microSteps: [
      {
        en: 'Pick one shared safety word (like "Freeze!" or "Pineapple!"): whoever hears it stops instantly, every single time.',
        bm: 'Tetapkan satu kata keselamatan (contoh: "Beku!"): sesiapa yang mendengarnya wajib berhenti serta-merta.',
      },
      {
        en: 'Spend 8 minutes on safe floor play (cushion mountain, gentle tug-of-war) and let your child feel strong enough to win.',
        bm: 'Luangkan 8 minit bermain selamat di lantai (gunung kusyen, tarik perlahan) dan beri peluang anak rasa kuat.',
      },
      {
        en: 'Finish with a 2-minute calm-down game (lion breath or starfish lie-down) so their body learns how to shift down.',
        bm: 'Tamatkan dengan 2 minit permainan bertenang (nafas panjang atau baring tenang) supaya badan belajar menurunkan tenaga.',
      },
    ],
    script: {
      situation: {
        en: 'Your 6-year-old is bouncing off the sofa, restless, teasing siblings, or holding big unspoken stress after school.',
        bm: 'Anak berusia 6 tahun melompat tidak duduk diam, mengusik adik, atau memendam stres selepas pulang sekolah.',
      },
      insteadOf: {
        en: 'Ordering: "Sit still and stop bouncing around! Why are you always disturbing everyone?"',
        bm: 'Memarahi: "Duduk diam boleh tidak? Kenapa asyik kacau semua orang sahaja?"',
      },
      trySaying: {
        en: 'Looks like your body has big energy stored up! Ten minutes of cushion game on the rug. Remember our safety rule: when anyone shouts "Freeze!", we stop right away.',
        bm: 'Nampaknya badan adik ada banyak tenaga tersimpan hari ini! Sepuluh minit main kusyen di atas permaidani. Ingat syarat kita: bila ada sebut "Beku!", kita berhenti terus.',
      },
      whyItWorks: {
        en: 'Activates mammalian PLAY circuitry safely, offloading stress hormones while practicing impulse brakes and consent.',
        bm: 'Mengaktifkan litar bermain otak secara selamat, melepaskan hormon stres sambil melatih brek kawalan diri dan rasa hormat.',
      },
      ageStages: ['toddler', 'early', 'middle'],
    },
    scienceAnchor: {
      en: 'Affective neuroscience (Panksepp\'s PLAY system) and Danish play research show safe rough-and-tumble play strengthens prefrontal impulse inhibition, emotional resilience, and social reading of others\' faces.',
      bm: 'Neurosains afektif (sistem PLAY Panksepp) dan kajian permainan membuktikan main fizikal yang selamat menguatkan kawalan impuls prefrontal, daya tahan emosi, dan kebolehan membaca mimik muka orang lain.',
    },
    islamicAnchor: {
      en: 'The Prophet SAW himself played joyfully with al-Hasan and al-Husayn, allowing them to climb his back and laughing warmly with children, balancing reverence with joy and tenderness in the home.',
      bm: 'Rasulullah SAW sendiri bermesra dan bermain dengan al-Hasan dan al-Husayn, membiarkan mereka memanjat belakang baginda dengan penuh keceriaan, mengimbangi adab dan kegembiraan di rumah.',
    },
    shareCaption: {
      en: 'Wild energy after school is not bad behavior. Try a 10-minute reset:\n\n1. Agree on one instant stop word ("Freeze.").\n2. Eight minutes of safe floor play with big laughs.\n3. Two minutes of slow breathing to land calmly.\n\nSafe rough play teaches gentle self-control better than lecturing.\n\n' +
        QUICK_GUIDE_URL,
      bm: 'Tenaga berlebihan selepas sekolah bukan tanda anak nakal. Cuba aktiviti 10 minit ini:\n\n1. Sepakati satu kata berhenti serta-merta ("Beku.").\n2. Lapan minit bermain selamat di lantai dengan ketawa besar.\n3. Dua minit nafas perlahan untuk kembali tenang.\n\nPermainan fizikal selamat melatih kawalan diri jauh lebih berkesan daripada bebelan.\n\n' +
        QUICK_GUIDE_URL,
    },
    relatedBookNumbers: [7, 17, 19, 23],
    relatedPlaybookId: 'sibling-rivalry-jealousy',
  },
  {
    id: 'silent-bedtime-repair',
    category: 'connection-character',
    pillar: 'islamic',
    ageStages: ['early', 'middle', 'teen'],
    karenahTags: [
      { en: 'After yelling', bm: 'Lepas termarah anak' },
      { en: 'Parent guilt', bm: 'Rasa bersalah' },
      { en: 'Quiet or hurt child', bm: 'Anak terasa hati' },
    ],
    title: {
      en: 'Quiet Bedtime Listening & The 30-Second Repair',
      bm: 'Tiga Minit Senyap Sebelum Tidur & Seni Memohon Maaf',
    },
    posterHeadline: {
      en: 'Quiet listening repairs what harsh days broke.',
      bm: 'Tiga minit senyap menyembuhkan hati yang retak.',
    },
    posterAccentWord: {
      en: 'Quiet listening',
      bm: 'senyap',
    },
    posterPoints: [
      {
        en: 'Own your mistake cleanly without blaming them',
        bm: 'Akui kesilapan kita tanpa menyalahkan sikap anak',
      },
      {
        en: 'Sit quietly for three screen-free bedtime minutes',
        bm: 'Duduk senyap tiga minit di tepi katil anak',
      },
      {
        en: 'Listen warmly without fixing or judging first',
        bm: 'Dengar sepenuh hati tanpa menghukum atau mencelah',
      },
    ],
    artSrc: '/media/micro-habits/art/silent-bedtime-repair.jpg',
    artAlt: {
      en: 'Serene illustration of a parent sitting quietly beside a child bed under soft crescent moonlight.',
      bm: 'Ilustrasi damai ibu atau ayah duduk tenang di sisi katil anak di bawah cahaya bulan lembut.',
    },
    whyItFeelsSmall: {
      en: 'Apologizing sincerely in thirty seconds and sitting quietly beside a sleepy child can feel fragile, as if saying sorry weakens parental respect.',
      bm: 'Memohon maaf secara ikhlas selama tiga puluh saat dan duduk diam di sisi katil terasa janggal bagi sesetengah kita, kerana bimbang merendahkan wibawa ibu bapa.',
    },
    hiddenBigImpact: {
      en: 'No parent stays calm every single day. What wounds a child deepest is not the rupture itself, but being left alone to blame themselves. Humble repair rewires shame into trust, teaching children accountability and mercy for life.',
      bm: 'Tiada ibu bapa yang sempurna setiap hari. Yang paling melukakan anak bukan kesilapan kita, tetapi membiarkan mereka tidur sambil menyalahkan diri sendiri. Permohonan maaf yang rendah hati memulihkan kepercayaan.',
    },
    microSteps: [
      {
        en: 'Leave your phone outside the bedroom, dim the lamp, and sit softly near your child for three quiet minutes.',
        bm: 'Tinggalkan telefon di luar bilik, malapkan lampu, dan duduk tenang di sisi anak selama tiga minit.',
      },
      {
        en: 'Name your own slip cleanly without a "but": "Earlier I shouted, and that felt scary. I am sorry."',
        bm: 'Akui kesilapan tanpa perkataan "tetapi": "Tadi Ibu termarah kuat dan itu buat adik takut. Ibu minta maaf."',
      },
      {
        en: 'Stay silent long enough for their heart to soften, then close with a warm hug, forehead kiss, or short dua.',
        bm: 'Beri ruang senyap untuk hati anak tenang semula, kemudian tutup dengan pelukan hangat, kucupan dahi, atau doa.',
      },
    ],
    script: {
      situation: {
        en: 'You lost your temper earlier in the afternoon and now your child is quiet and withdrawn at bedtime.',
        bm: 'Anda hilang sabar pada waktu petang tadi dan kini anak menjadi pendiam serta terasa hati menjelang tidur.',
      },
      insteadOf: {
        en: 'Justifying yourself: "I am sorry I yelled, BUT you pushed my buttons and refused to listen!"',
        bm: 'Memberi alasan: "Ayah minta maaf termarah, TETAPI kamu yang degil buat Ayah hilang sabar!"',
      },
      trySaying: {
        en: 'Earlier today my voice got loud and harsh. That was my job to manage, not yours. You did not deserve yelling. I am really sorry, and I love being your parent.',
        bm: 'Siang tadi suara Ayah menjadi kuat dan kasar. Itu tanggungjawab Ayah untuk kawal, bukan salah kamu. Ayah benar-benar minta maaf, dan Ayah sentiasa bersyukur menjadi ayah kamu.',
      },
      whyItWorks: {
        en: 'Eliminates defensiveness, restores secure attachment (Siegel & Bryson; Perry), and models courageous accountability.',
        bm: 'Menghilangkan sikap membela diri, memulihkan ikatan kasih yang selamat, dan menunjukkan teladan keberanian mengakui salah.',
      },
      ageStages: ['early', 'middle', 'teen'],
    },
    scienceAnchor: {
      en: 'Rupture-and-repair research (Tronick, Siegel & Perry) demonstrates that consistent, humble repair matters far more for lifelong attachment security than achieving impossible parental perfection.',
      bm: 'Kajian retak-dan-pulih (Tronick, Siegel & Perry) membuktikan pemulihan hubungan yang konsisten dan rendah hati jauh lebih penting bagi rasa selamat sepanjang hayat berbanding kesempurnaan yang mustahil.',
    },
    islamicAnchor: {
      en: 'Seeking forgiveness and returning to humility (istighfar and taubah) is the strength of the believer. Apologizing to a child mirrors Prophetic justice and leaves hearts soft before sleep.',
      bm: 'Memohon ampun dan kembali merendah diri (istighfar dan taubah) ialah kekuatan orang beriman. Meminta maaf kepada anak mencontohi keadilan Nabawi dan melembutkan hati sebelum tidur.',
    },
    shareCaption: {
      en: 'Lost your temper today? You can heal it in 30 seconds tonight:\n\n1. Sit quietly beside their bed, phone away.\n2. Own it with zero "buts": "I yelled, and I am sorry."\n3. Listen gently and close with a warm hug.\n\nRepair teaches your child more love than pretending to be perfect.\n\n' +
        QUICK_GUIDE_URL,
      bm: 'Hilang sabar hari ini? Kita boleh pulihkan dalam 30 saat malam ini:\n\n1. Duduk tenang di sisi katil tanpa telefon.\n2. Akui salah tanpa alasan "tetapi": "Ibu menjerit tadi, Ibu minta maaf."\n3. Dengar dengan lembut dan tutup dengan pelukan hangat.\n\nSeni memohon maaf mengajar lebih banyak kasih sayang daripada berpura-pura sempurna.\n\n' +
        QUICK_GUIDE_URL,
    },
    relatedBookNumbers: [3, 4, 25, 48],
    relatedPlaybookId: 'repairing-after-losing-temper',
  },
];

export const FLAGSHIP_INFOGRAPHICS: FlagshipInfographicPoster[] = [
  {
    id: 'infographic-01-teori-9-minit',
    title: {
      en: 'The 9-Minute Daily Anchor (3+3+3)',
      bm: 'Teori 9 Minit Emas Sehari (3+3+3)',
    },
    subtitle: {
      en: 'Three small phone-free doorways that keep your child emotionally anchored every day.',
      bm: 'Tiga waktu kecil tanpa telefon yang mengisi tangki kasih anak setiap hari.',
    },
    category: 'connection-character',
    imageSrc:
      '/media/micro-habits/infographics/infographic-01-teori-9-minit.jpg',
    imageAlt: {
      en: 'Flagship infographic showing the 9-minute rule split into 3 minutes waking up, 3 minutes reuniting, and 3 minutes bedtime.',
      bm: 'Infografik utama Teori 9 Minit dibahagikan kepada 3 minit bangun pagi, 3 minit pulang sekolah, dan 3 minit sebelum tidur.',
    },
    keyTakeaways: [
      {
        en: '3 minutes waking: smile, touch, gentle morning greeting.',
        bm: '3 minit pagi: senyum, sentuhan lembut, dan salam mesra.',
      },
      {
        en: '3 minutes reuniting: full eye contact before any corrections.',
        bm: '3 minit pulang: pandangan mata penuh sebelum menegur apa-apa.',
      },
      {
        en: '3 minutes bedtime: phone away, quiet listening, soft dua.',
        bm: '3 minit tidur: simpan telefon, dengar tenang, dan doa.',
      },
    ],
    shareCaption: {
      en: 'Even on the busiest days, guard 9 focused minutes (3+3+3): waking up, coming home, and right before sleep.\n\nSave and share with Ibu & Ayah who need gentle reassurance today.\n\n' +
        QUICK_GUIDE_URL,
      bm: 'Sesibuk mana pun hari ini, cukup jaga 9 minit emas (3+3+3): bangun tidur, bertemu pulang, dan sebelum terlelap.\n\nSimpan dan kongsikan dengan ibu bapa yang perlukan ketenangan hari ini.\n\n' +
        QUICK_GUIDE_URL,
    },
    relatedHabitId: 'nine-minute-anchors',
  },
  {
    id: 'infographic-02-ketidaksabaran-kerisauan',
    title: {
      en: "Impatience & A Child's Anxiety",
      bm: 'Ketidaksabaran Kita & Kerisauan Anak',
    },
    subtitle: {
      en: 'How everyday sighs and rushed commands silently train worry, and how calm naming breaks the cycle.',
      bm: 'Bagaimana keluhan dan gesaan harian perlahan-lahan menjadi kerisauan anak, serta cara memutuskannya.',
    },
    category: 'calm-karenah',
    imageSrc:
      '/media/micro-habits/infographics/infographic-02-ketidaksabaran-kerisauan.jpg',
    imageAlt: {
      en: 'Infographic illustrating the shift from rushed parental impatience to calm buffer minutes and reassurance.',
      bm: 'Infografik menerangkan peralihan daripada ketidaksabaran tergesa kepada masa penampan dan ketenangan.',
    },
    keyTakeaways: [
      {
        en: 'Kids read hurried sighs as personal threat cues.',
        bm: 'Anak membaca keluhan tergesa sebagai isyarat diri bermasalah.',
      },
      {
        en: 'Add 5 buffer minutes before key daily transitions.',
        bm: 'Tambah 5 minit penampan sebelum waktu bertolak penting.',
      },
      {
        en: 'Clarify: "I am stressed by time, not angry at you."',
        bm: 'Jelaskan: "Ibu risau masa, bukan marahkan adik."',
      },
    ],
    shareCaption: {
      en: 'Our impatience quietly trains our child\'s inner anxiety.\n\nSlow down by five minutes and reassure their heart today.\n\n' +
        QUICK_GUIDE_URL,
      bm: 'Ketidaksabaran kita mudah bertukar menjadi kerisauan di hati anak.\n\nTambah lima minit lebih awal dan tenangkan jiwa mereka hari ini.\n\n' +
        QUICK_GUIDE_URL,
    },
    relatedHabitId: 'impatience-anxiety',
  },
  {
    id: 'infographic-03-roda-rutin-anak',
    title: {
      en: 'The Visual Routine Wheel',
      bm: 'Roda Rutin Visual Anak',
    },
    subtitle: {
      en: 'Let predictable picture cues guide mornings and bedtimes so your voice stays warm.',
      bm: 'Gunakan urutan gambar ringkas untuk memandu pagi dan malam supaya suara kita kekal lembut.',
    },
    category: 'routines-boundaries',
    imageSrc:
      '/media/micro-habits/infographics/infographic-03-roda-rutin-anak.jpg',
    imageAlt: {
      en: 'Visual infographic of a child-friendly daily routine wheel with morning and bedtime segments.',
      bm: 'Infografik visual roda rutin harian mesra kanak-kanak bagi waktu pagi dan malam.',
    },
    keyTakeaways: [
      {
        en: 'Four simple icons beat ten repeated verbal commands.',
        bm: 'Empat ikon mudah lebih berkesan daripada sepuluh arahan lisan.',
      },
      {
        en: 'Place charts at child height for proud ownership.',
        bm: 'Tampal pada paras mata anak untuk bina rasa tanggungjawab.',
      },
      {
        en: 'Ask "What comes next?" instead of scolding.',
        bm: 'Tanya "Apa seterusnya?" berbanding membebel.',
      },
    ],
    shareCaption: {
      en: 'Stop fighting the same morning and bedtime battle every day.\n\nDraw a simple routine wheel and let the chart be the boss.\n\n' +
        QUICK_GUIDE_URL,
      bm: 'Hentikan perang pagi dan malam yang sama setiap hari.\n\nLukis roda rutin ringkas dan biar carta jadi pemandu.\n\n' +
        QUICK_GUIDE_URL,
    },
    relatedHabitId: 'visual-routine-wheel',
  },
  {
    id: 'infographic-04-langkah-tenang-karenah',
    title: {
      en: 'Calm Steps for Daily Karenah',
      bm: 'Langkah Tenang Urus Karenah Anak',
    },
    subtitle: {
      en: 'A pocket-ready sequence for meltdowns: pause, kneel, touch softly, name the feeling, guide clearly.',
      bm: 'Urutan pantas ketika anak mengamuk: berhenti, turun paras mata, sentuh lembut, namakan emosi, pandu dengan jelas.',
    },
    category: 'calm-karenah',
    imageSrc:
      '/media/micro-habits/infographics/infographic-04-langkah-tenang-karenah.jpg',
    imageAlt: {
      en: 'Step-by-step calming infographic showing eye-level connection and gentle co-regulation during a meltdown.',
      bm: 'Infografik langkah demi langkah menunjukkan turun paras mata dan ketenangan bersama ketika anak mengamuk.',
    },
    keyTakeaways: [
      {
        en: 'Exhale first so your nervous system leads the calm.',
        bm: 'Hembus nafas dahulu agar ketenangan kita memimpin suasana.',
      },
      {
        en: 'Kneel to eye level and offer a steady touch.',
        bm: 'Turun ke paras mata dan beri sentuhan yang selamat.',
      },
      {
        en: 'Teach only after the emotional wave comes down.',
        bm: 'Didik dan nasihat hanya selepas gelombang emosi reda.',
      },
    ],
    shareCaption: {
      en: 'Save this 4-step reset for the next meltdown at home or the mall:\n\nPause. Kneel. Touch gently. Speak low.\n\n' +
        QUICK_GUIDE_URL,
      bm: 'Simpan 4 langkah tenang ini untuk detik anak mengamuk di rumah atau pasar raya:\n\nBerhenti. Melutut. Sentuh lembut. Suara perlahan.\n\n' +
        QUICK_GUIDE_URL,
    },
    relatedHabitId: 'eye-level-touch',
  },
  {
    id: 'infographic-05-rasa-berguna',
    title: {
      en: 'Growing Confidence Through Usefulness',
      bm: 'Latih Anak Rasa Berguna Sejak Kecil',
    },
    subtitle: {
      en: 'Age-matched real tasks that build capability, belonging, and quiet inner resilience.',
      bm: 'Tugasan sebenar mengikut usia yang menyuburkan keupayaan, rasa dipunyai, dan jati diri.',
    },
    category: 'connection-character',
    imageSrc:
      '/media/micro-habits/infographics/infographic-05-rasa-berguna.jpg',
    imageAlt: {
      en: 'Infographic illustrating simple real responsibilities children can take on across toddler, early, and middle years.',
      bm: 'Infografik memaparkan tanggungjawab rumah sebenar untuk kanak-kanak kecil, prasekolah, dan sekolah rendah.',
    },
    keyTakeaways: [
      {
        en: 'Real contribution builds stronger pride than hollow praise.',
        bm: 'Sumbangan sebenar membina bangga diri lebih kukuh daripada pujian kosong.',
      },
      {
        en: 'Let imperfect effort stay untouched after they finish.',
        bm: 'Hargai usaha yang belum sempurna tanpa mengulang kerja di depan mereka.',
      },
      {
        en: 'Connect their task to how it helps the whole family.',
        bm: 'Kaitkan tugasan mereka dengan manfaat kepada seisi keluarga.',
      },
    ],
    shareCaption: {
      en: 'Confidence grows faster when small hands do real work.\n\nGive one real responsibility tonight and let them shine.\n\n' +
        QUICK_GUIDE_URL,
      bm: 'Keyakinan diri tumbuh pantas apabila tangan kecil melakukan tugas sebenar.\n\nBeri satu tanggungjawab mudah malam ini dan lihat anak bersinar.\n\n' +
        QUICK_GUIDE_URL,
    },
    relatedHabitId: 'usefulness-real-skill',
  },
  {
    id: 'infographic-06-tukar-ayat-jangan',
    title: {
      en: "Swap 'Don't' for Clear Action",
      bm: "Tukar Ayat 'Jangan' Kepada Panduan Jelas",
    },
    subtitle: {
      en: 'Side-by-side phrase swaps that tell young brains exactly what safe behavior looks like.',
      bm: 'Perbandingan ringkas ayat harian yang memberi gambaran jelas tindakan selamat kepada anak.',
    },
    category: 'routines-boundaries',
    imageSrc:
      '/media/micro-habits/infographics/infographic-06-tukar-ayat-jangan.jpg',
    imageAlt: {
      en: 'Comparison infographic translating common dont commands into positive, actionable phrases for children.',
      bm: 'Infografik perbandingan menukar larangan jangan kepada ayat tindakan positif yang mudah difahami anak.',
    },
    keyTakeaways: [
      {
        en: 'Young minds picture the action word before the word "no".',
        bm: 'Minda kecil membayangkan kata kerja dahulu sebelum perkataan jangan.',
      },
      {
        en: 'Say "walking feet", "gentle hands", and "indoor voice".',
        bm: 'Sebut "kaki berjalan", "tangan lembut", dan "suara bilik".',
      },
      {
        en: 'Celebrate the tiny moment they try the positive swap.',
        bm: 'Puji detik kecil sebaik anak mencuba tindakan positif itu.',
      },
    ],
    shareCaption: {
      en: 'One small phrase shift transforms listening at home.\n\nPin these "Don\'t" to "Do" swaps on your fridge tonight.\n\n' +
        QUICK_GUIDE_URL,
      bm: 'Satu perubahan ayat ringkas mampu mengubah cara anak mendengar di rumah.\n\nSimpan senarai tukar ayat "Jangan" ini untuk rujukan pantas malam ini.\n\n' +
        QUICK_GUIDE_URL,
    },
    relatedHabitId: 'say-what-to-do',
  },
];

export const KARENAH_QUICK_PROMPTS: KarenahQuickPrompt[] = [
  {
    id: 'prompt-meltdown',
    label: {
      en: 'Meltdown or tantrum',
      bm: 'Anak mengamuk',
    },
    habitId: 'eye-level-touch',
  },
  {
    id: 'prompt-transition',
    label: {
      en: 'Hard to stop play',
      bm: 'Susah berhenti main',
    },
    habitId: 'two-minute-transition',
  },
  {
    id: 'prompt-whine',
    label: {
      en: 'Constant whining',
      bm: 'Suka merengek',
    },
    habitId: 'validate-desire-not-whine',
  },
  {
    id: 'prompt-not-listening',
    label: {
      en: 'Not listening to "no"',
      bm: 'Tidak mahu dengar',
    },
    habitId: 'say-what-to-do',
  },
  {
    id: 'prompt-morning-chaos',
    label: {
      en: 'Chaotic mornings',
      bm: 'Pagi kelam-kabut',
    },
    habitId: 'visual-routine-wheel',
  },
  {
    id: 'prompt-sharing-shy',
    label: {
      en: 'Hard to share or quiet',
      bm: 'Susah berkongsi / pendiam',
    },
    habitId: 'roughhouse-emotional-toolbox',
  },
];

export function getMicroHabitById(id: string): MicroHabitGuide | undefined {
  return MICRO_HABITS.find((habit) => habit.id === id);
}
