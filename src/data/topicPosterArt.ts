import type { BilingualText } from '../types/parenting';
import type { ParsedRoute } from '../utils/router';
import { FLAGSHIP_INFOGRAPHICS } from './microHabits';

export const TOPIC_ART_IDS = [
  // Curriculum (7)
  'curriculum-01',
  'curriculum-02',
  'curriculum-03',
  'curriculum-04',
  'curriculum-05',
  'curriculum-06',
  'curriculum-07',
  // Age Stages (6)
  'stage-newborn',
  'stage-toddler',
  'stage-early',
  'stage-middle',
  'stage-teen',
  'stage-adult',
  // Convergence Laws (10)
  'law-01',
  'law-02',
  'law-03',
  'law-04',
  'law-05',
  'law-06',
  'law-07',
  'law-08',
  'law-09',
  'law-10',
  // Special Needs (8)
  'sn-overview',
  'sn-adhd',
  'sn-autism',
  'sn-dyslexia',
  'sn-speech',
  'sn-sensory',
  'sn-gdd',
  'sn-malaysia',
  // Parents Hub (6)
  'parents-pillars',
  'parents-coparenting',
  'parents-single-mother',
  'parents-single-father',
  'parents-repair',
  'parents-shura',
  // Studio Labs (8)
  'studio-brain-calm',
  'studio-brain-storm',
  'studio-scenario',
  'studio-tarbiyah',
  'studio-translator',
  'studio-love-biology',
  'studio-dignity-modesty',
  'studio-reset-breath',
  // Library Pillars & Wisdom (5)
  'pillar-science',
  'pillar-practice',
  'pillar-islamic',
  'wisdom-quran-nur',
  'wisdom-dua-rahmah',
  // Crisis Playbook Themes (4)
  'crisis-meltdown',
  'crisis-siblings',
  'crisis-teen-bridge',
  'crisis-safety-taubah',
] as const;

export type TopicArtId = (typeof TOPIC_ART_IDS)[number];

export const TOPIC_ART_PATHS: Record<TopicArtId, string> = {
  'curriculum-01': '/media/topic-posters/art/curriculum-01.jpg',
  'curriculum-02': '/media/topic-posters/art/curriculum-02.jpg',
  'curriculum-03': '/media/topic-posters/art/curriculum-03.jpg',
  'curriculum-04': '/media/topic-posters/art/curriculum-04.jpg',
  'curriculum-05': '/media/topic-posters/art/curriculum-05.jpg',
  'curriculum-06': '/media/topic-posters/art/curriculum-06.jpg',
  'curriculum-07': '/media/topic-posters/art/curriculum-07.jpg',
  'stage-newborn': '/media/topic-posters/art/stage-newborn.jpg',
  'stage-toddler': '/media/topic-posters/art/stage-toddler.jpg',
  'stage-early': '/media/topic-posters/art/stage-early.jpg',
  'stage-middle': '/media/topic-posters/art/stage-middle.jpg',
  'stage-teen': '/media/topic-posters/art/stage-teen.jpg',
  'stage-adult': '/media/topic-posters/art/stage-adult.jpg',
  'law-01': '/media/topic-posters/art/law-01.jpg',
  'law-02': '/media/topic-posters/art/law-02.jpg',
  'law-03': '/media/topic-posters/art/law-03.jpg',
  'law-04': '/media/topic-posters/art/law-04.jpg',
  'law-05': '/media/topic-posters/art/law-05.jpg',
  'law-06': '/media/topic-posters/art/law-06.jpg',
  'law-07': '/media/topic-posters/art/law-07.jpg',
  'law-08': '/media/topic-posters/art/law-08.jpg',
  'law-09': '/media/topic-posters/art/law-09.jpg',
  'law-10': '/media/topic-posters/art/law-10.jpg',
  'sn-overview': '/media/topic-posters/art/sn-overview.jpg',
  'sn-adhd': '/media/topic-posters/art/sn-adhd.jpg',
  'sn-autism': '/media/topic-posters/art/sn-autism.jpg',
  'sn-dyslexia': '/media/topic-posters/art/sn-dyslexia.jpg',
  'sn-speech': '/media/topic-posters/art/sn-speech.jpg',
  'sn-sensory': '/media/topic-posters/art/sn-sensory.jpg',
  'sn-gdd': '/media/topic-posters/art/sn-gdd.jpg',
  'sn-malaysia': '/media/topic-posters/art/sn-malaysia.jpg',
  'parents-pillars': '/media/topic-posters/art/parents-pillars.jpg',
  'parents-coparenting': '/media/topic-posters/art/parents-coparenting.jpg',
  'parents-single-mother': '/media/topic-posters/art/parents-single-mother.jpg',
  'parents-single-father': '/media/topic-posters/art/parents-single-father.jpg',
  'parents-repair': '/media/topic-posters/art/parents-repair.jpg',
  'parents-shura': '/media/topic-posters/art/parents-shura.jpg',
  'studio-brain-calm': '/media/topic-posters/art/studio-brain-calm.jpg',
  'studio-brain-storm': '/media/topic-posters/art/studio-brain-storm.jpg',
  'studio-scenario': '/media/topic-posters/art/studio-scenario.jpg',
  'studio-tarbiyah': '/media/topic-posters/art/studio-tarbiyah.jpg',
  'studio-translator': '/media/topic-posters/art/studio-translator.jpg',
  'studio-love-biology': '/media/topic-posters/art/studio-love-biology.jpg',
  'studio-dignity-modesty': '/media/topic-posters/art/studio-dignity-modesty.jpg',
  'studio-reset-breath': '/media/topic-posters/art/studio-reset-breath.jpg',
  'pillar-science': '/media/topic-posters/art/pillar-science.jpg',
  'pillar-practice': '/media/topic-posters/art/pillar-practice.jpg',
  'pillar-islamic': '/media/topic-posters/art/pillar-islamic.jpg',
  'wisdom-quran-nur': '/media/topic-posters/art/wisdom-quran-nur.jpg',
  'wisdom-dua-rahmah': '/media/topic-posters/art/wisdom-dua-rahmah.jpg',
  'crisis-meltdown': '/media/topic-posters/art/crisis-meltdown.jpg',
  'crisis-siblings': '/media/topic-posters/art/crisis-siblings.jpg',
  'crisis-teen-bridge': '/media/topic-posters/art/crisis-teen-bridge.jpg',
  'crisis-safety-taubah': '/media/topic-posters/art/crisis-safety-taubah.jpg',
};

export type FlagshipPosterSection =
  | 'start'
  | 'compass'
  | 'studio'
  | 'playbooks'
  | 'library'
  | 'abi-ummi'
  | 'convergence'
  | 'special-needs'
  | 'quick-guide';

export interface FlagshipTopicPoster {
  id: string;
  section: FlagshipPosterSection;
  title: BilingualText;
  subtitle: BilingualText;
  imageSrc: string;
  imageAlt: BilingualText;
  keyTakeaways: BilingualText[];
  shareCaption: BilingualText;
  targetRoute: ParsedRoute;
}

const SITE_URL = 'https://nurtura-atlas.myedulab.workers.dev';

export const FLAGSHIP_TOPIC_POSTERS: FlagshipTopicPoster[] = [
  {
    id: 'flagship-kurikulum-7-langkah',
    section: 'start',
    title: {
      en: 'The 7-Step Calm Parenting Curriculum',
      bm: 'Peta Kurikulum 7 Langkah Keibubapaan Tenang',
    },
    subtitle: {
      en: 'Start with your own nervous system before shaping sleep, boundaries, resilience, and faith.',
      bm: 'Mulakan dengan ketenangan diri sebelum membina tidur, sempadan, daya tahan, dan iman anak.',
    },
    imageSrc: '/media/topic-posters/flagship/flagship-kurikulum-7-langkah.jpg',
    imageAlt: {
      en: 'Illustrated editorial poster mapping the seven sequential steps of the Nurtura Atlas parenting curriculum.',
      bm: 'Poster infografik editorial memetakan tujuh langkah teras kurikulum keibubapaan Nurtura Atlas.',
    },
    keyTakeaways: [
      {
        en: 'Calm the adult nervous system before correcting the child.',
        bm: 'Tenangkan sistem saraf diri sebelum menegur tingkah laku anak.',
      },
      {
        en: 'Read brain capacity and unmet needs beneath every storm.',
        bm: 'Baca keupayaan otak dan keperluan di sebalik setiap amukan.',
      },
      {
        en: 'Build daily rhythm, firm warmth, and lifelong family dua.',
        bm: 'Bina ritma harian, sempadan mesra, dan doa keluarga berterusan.',
      },
    ],
    shareCaption: {
      en: `The 7-Step Calm Parenting Curriculum\n\nUnderstand yourself first, decode the developing brain, protect warmth, hold calm boundaries, design rhythm, nurture resilience, and anchor faith.\n\nExplore: ${SITE_URL}/start/curriculum`,
      bm: `Peta Kurikulum 7 Langkah Keibubapaan Tenang\n\nFahami diri dahulu, baca otak anak, kukuhkan rasa selamat, pegang sempadan tenang, susun ritma rumah, suburkan daya tahan, dan semai iman.\n\nLihat panduan: ${SITE_URL}/start/curriculum`,
    },
    targetRoute: { view: 'start', startTab: 'curriculum' },
  },
  {
    id: 'flagship-kompas-6-fasa-usia',
    section: 'compass',
    title: {
      en: 'The 6-Stage Age Compass (0 to 18+)',
      bm: 'Kompas 6 Fasa Usia Anak (0 hingga 18+)',
    },
    subtitle: {
      en: 'Match expectations, boundaries, and daily talks to your child’s real brain stage.',
      bm: 'Selaraskan jangkaan, sempadan, dan cara bimbingan mengikut kematangan sebenar otak anak.',
    },
    imageSrc: '/media/topic-posters/flagship/flagship-kompas-6-fasa-usia.jpg',
    imageAlt: {
      en: 'Visual timeline poster illustrating six developmental stages from newborn safety to young adult covenant wisdom.',
      bm: 'Poster garis masa visual memaparkan enam fasa perkembangan anak dari bayi hingga dewasa muda.',
    },
    keyTakeaways: [
      {
        en: 'Responsive care builds lifelong safety from newborn through toddler years.',
        bm: 'Penjagaan responsif membina rasa selamat sejak bayi hingga anak kecil.',
      },
      {
        en: 'Unhurried play and rhythm anchor early and middle childhood.',
        bm: 'Permainan tenang dan ritma harian mengukuhkan usia prasekolah dan sekolah.',
      },
      {
        en: 'Shift from commander to trusted consultant for teens and young adults.',
        bm: 'Beralih daripada pengarah kepada penasihat dipercayai bagi remaja dan dewasa.',
      },
    ],
    shareCaption: {
      en: `The 6-Stage Age Compass (0 to 18+)\n\nEvery stage brings a new brain task and a gentler way to lead. Stop expecting adult brakes from growing minds.\n\nExplore: ${SITE_URL}/compass`,
      bm: `Kompas 6 Fasa Usia Anak (0 hingga 18+)\n\nSetiap fasa membawa tugas otak berbeza dan cara bimbingan lebih lembut. Hentikan jangkaan dewasa pada minda yang masih membesar.\n\nLihat panduan: ${SITE_URL}/compass`,
    },
    targetRoute: { view: 'compass' },
  },
  {
    id: 'flagship-4-zon-otak-anak',
    section: 'studio',
    title: {
      en: 'The 4 Child Brain Zones',
      bm: '4 Zon Otak & Emosi Anak',
    },
    subtitle: {
      en: 'Read green, amber, orange, and red states before choosing whether to speak, soothe, or pause.',
      bm: 'Kenali zon hijau, kuning, jingga, dan merah sebelum memilih waktu untuk bercakap, memujuk, atau diam.',
    },
    imageSrc: '/media/topic-posters/flagship/flagship-4-zon-otak-anak.jpg',
    imageAlt: {
      en: 'Color-coded editorial diagram of the four child brain regulation zones from calm upstairs integration to survival storm.',
      bm: 'Gambar rajah editorial empat zon pengawalan otak anak daripada tenang hingga badai emosi.',
    },
    keyTakeaways: [
      {
        en: 'Green zone is the only window open for lessons and dialogue.',
        bm: 'Zon hijau ialah satu-satunya ruang terbaik untuk nasihat dan dialog.',
      },
      {
        en: 'Amber and orange zones need fewer words, softer tone, and water.',
        bm: 'Zon kuning dan jingga perlukan ayat pendek, nada lembut, dan air.',
      },
      {
        en: 'Red zone storms require quiet safety until the thinking lid returns.',
        bm: 'Badai zon merah perlukan keselamatan tenang hingga akal kembali aktif.',
      },
    ],
    shareCaption: {
      en: `The 4 Child Brain Zones\n\nSave lectures for the green zone. In orange and red storms, borrow calm before teaching rules.\n\nInteractive lab: ${SITE_URL}/studio/brain`,
      bm: `4 Zon Otak & Emosi Anak\n\nSimpan nasihat untuk zon hijau. Ketika badai jingga dan merah, pinjamkan ketenangan dahulu sebelum mengajar peraturan.\n\nCuba makmal: ${SITE_URL}/studio/brain`,
    },
    targetRoute: { view: 'studio', studioTab: 'brain' },
  },
  {
    id: 'flagship-roda-7-teras-tarbiyah',
    section: 'studio',
    title: {
      en: 'The 7 Pillars of Tarbiyah Wheel',
      bm: 'Roda 7 Teras Tarbiyah Ulwan',
    },
    subtitle: {
      en: 'Iman, Akhlaq, Jasmani, Aqli, Nafsiyyah, Ijtima’i, and Haya’ woven into everyday family life.',
      bm: 'Iman, Akhlak, Jasmani, Aqli, Nafsiyyah, Ijtima’i, dan Haya’ disulam dalam rutin keluarga harian.',
    },
    imageSrc: '/media/topic-posters/flagship/flagship-roda-7-teras-tarbiyah.jpg',
    imageAlt: {
      en: 'Circular archival diagram illustrating Abdullah Nasih Ulwan seven balanced pillars of Islamic upbringing.',
      bm: 'Rajah bulatan editorial memaparkan tujuh teras seimbang pendidikan anak menurut Abdullah Nasih Ulwan.',
    },
    keyTakeaways: [
      {
        en: 'Faith grows best when paired with psychological safety and play.',
        bm: 'Iman tumbuh subur apabila bergandingan dengan jiwa selamat dan permainan.',
      },
      {
        en: 'Model truthfulness and mercy at home before correcting children.',
        bm: 'Hidupkan kejujuran dan rahmah di rumah sebelum menegur kesilapan anak.',
      },
      {
        en: 'Balance body rest, curious thinking, social service, and modesty.',
        bm: 'Seimbangkan rehat jasmani, rasa ingin tahu, khidmat jiran, dan maruah.',
      },
    ],
    shareCaption: {
      en: `The 7 Pillars of Tarbiyah Wheel\n\nBalanced upbringing cares for faith, character, body, mind, emotional safety, community, and dignified modesty together.\n\nInteractive wheel: ${SITE_URL}/studio/tarbiyah`,
      bm: `Roda 7 Teras Tarbiyah Ulwan\n\nDidikan seimbang menjaga iman, akhlak, jasmani, akal, keselamatan jiwa, khidmat masyarakat, dan sifat malu yang bermaruah.\n\nTerokai roda: ${SITE_URL}/studio/tarbiyah`,
    },
    targetRoute: { view: 'studio', studioTab: 'tarbiyah' },
  },
  {
    id: 'flagship-peta-tenang-krisis',
    section: 'playbooks',
    title: {
      en: 'The Calm Crisis Response Map',
      bm: 'Peta Tenang Menghadapi Saat Genting',
    },
    subtitle: {
      en: 'Pause your alarm, look beneath the surface, speak calmly, and repair after the storm.',
      bm: 'Redakan diri dahulu, lihat akar masalah, ucap ayat tenang, dan baiki hubungan selepas badai.',
    },
    imageSrc: '/media/topic-posters/flagship/flagship-peta-tenang-krisis.jpg',
    imageAlt: {
      en: 'Step-by-step illustrated crisis playbook map guiding parents from grounding breath to calm boundary and repair.',
      bm: 'Peta langkah demi langkah membimbing ibu bapa daripada nafas tenang hingga sempadan tegas dan pembaikan.',
    },
    keyTakeaways: [
      {
        en: 'Step one during any crisis is settling your own breath and voice.',
        bm: 'Langkah pertama dalam setiap krisis ialah menenangkan nafas dan nada suara.',
      },
      {
        en: 'Separate the child’s dignity from the unsafe action you stop.',
        bm: 'Pisahkan maruah diri anak daripada perbuatan tidak selamat yang dihentikan.',
      },
      {
        en: 'Repair swiftly after hard moments so shame never turns to secrecy.',
        bm: 'Baiki hubungan segera selepas ketegangan agar malu tidak bertukar rahsia.',
      },
    ],
    shareCaption: {
      en: `The Calm Crisis Response Map\n\nFrom daily meltdowns to high-stakes teen moments, steadiness protects honesty and keeps doors open.\n\nPlaybooks: ${SITE_URL}/playbooks`,
      bm: `Peta Tenang Menghadapi Saat Genting\n\nDaripada amukan harian hingga krisis berat remaja, ketenangan melindungi kejujuran dan memastikan pintu komunikasi sentiasa terbuka.\n\nPanduan: ${SITE_URL}/playbooks`,
    },
    targetRoute: { view: 'playbooks' },
  },
  {
    id: 'flagship-3-teras-50-buku',
    section: 'library',
    title: {
      en: '3 Pillars, 50 Foundational Books',
      bm: '3 Teras Utama, 50 Buku Induk Keibubapaan',
    },
    subtitle: {
      en: 'Brain science, global family craft, and timeless Islamic tarbiyah distilled into one calm atlas.',
      bm: 'Sains otak, amalan keluarga sejagat, dan tarbiyah Islami disarikan dalam satu atlas yang tenang.',
    },
    imageSrc: '/media/topic-posters/flagship/flagship-3-teras-50-buku.jpg',
    imageAlt: {
      en: 'Archival library poster showing the three pillars connecting 20 brain science books, 15 family practice books, and 15 Islamic tarbiyah books.',
      bm: 'Poster perpustakaan editorial memaparkan tiga teras yang menghimpunkan 50 buku sains otak, amalan keluarga, dan tarbiyah Islami.',
    },
    keyTakeaways: [
      {
        en: 'Twenty neuroscience and developmental psychology books clarify brain capacity.',
        bm: 'Dua puluh buku neurosains dan psikologi menjelaskan keupayaan otak anak.',
      },
      {
        en: 'Fifteen global practice classics simplify routines, play, and autonomy.',
        bm: 'Lima belas karya amalan sejagat memudahkan rutin, bermain, dan berdikari.',
      },
      {
        en: 'Fifteen timeless Islamic texts root character, mercy, and family prayer.',
        bm: 'Lima belas karya tarbiyah Islami memancangkan akhlak, rahmah, dan doa.',
      },
    ],
    shareCaption: {
      en: `3 Pillars, 50 Foundational Books\n\nDecades of brain science, proven home routines, and timeless Islamic wisdom distilled for busy Malaysian parents.\n\nLibrary: ${SITE_URL}/library`,
      bm: `3 Teras Utama, 50 Buku Induk Keibubapaan\n\nKajian sains otak, rutin rumah tangga teruji, dan hikmah tarbiyah Islami disarikan buat ibu bapa sibuk.\n\nPerpustakaan: ${SITE_URL}/library`,
    },
    targetRoute: { view: 'library', pillar: 'all' },
  },
  {
    id: 'flagship-pasukan-ibu-ayah',
    section: 'abi-ummi',
    title: {
      en: 'The Father & Mother Team Blueprint',
      bm: 'Pelan Pasukan Ibu & Ayah Di Rumah',
    },
    subtitle: {
      en: 'Shared values, tag-team rest, sincere repair, weekly shura, and dignified solo-parent care.',
      bm: 'Nilai bersama, giliran rehat, seni memohon maaf, syura mingguan, dan sokongan ibu bapa tunggal.',
    },
    imageSrc: '/media/topic-posters/flagship/flagship-pasukan-ibu-ayah.jpg',
    imageAlt: {
      en: 'Warm editorial poster illustrating co-parenting partnership, tag-team relief, repair steps, and weekly family shura.',
      bm: 'Poster editorial memaparkan kerjasama ibu bapa, giliran rehat, langkah pembaikan, dan syura keluarga mingguan.',
    },
    keyTakeaways: [
      {
        en: 'United core values matter more than identical parenting personalities.',
        bm: 'Kesatuan nilai teras lebih penting daripada gaya peribadi yang serupa.',
      },
      {
        en: 'Trade a zero-shame ten-minute tap-out whenever patience runs low.',
        bm: 'Gunakan giliran rehat sepuluh minit tanpa rasa malu saat penat.',
      },
      {
        en: 'Solo homes stay whole through steady boundaries and a trusted village.',
        bm: 'Keluarga tunggal kekal utuh dengan sempadan jelas dan komuniti amanah.',
      },
    ],
    shareCaption: {
      en: `The Father & Mother Team Blueprint\n\nBuild a calm household team with shared values, respectful repair, weekly shura, and zero-guilt support for single parents.\n\nExplore: ${SITE_URL}/parents`,
      bm: `Pelan Pasukan Ibu & Ayah Di Rumah\n\nBina pasukan rumah tangga tenang melalui nilai bersama, pembaikan ikhlas, syura mingguan, dan sokongan ibu bapa tunggal.\n\nLihat panduan: ${SITE_URL}/parents`,
    },
    targetRoute: { view: 'abi-ummi', parentsSubpage: 'all' },
  },
  {
    id: 'flagship-10-hukum-pertemuan',
    section: 'convergence',
    title: {
      en: 'The 10 Convergence Laws of Parenting',
      bm: '10 Hukum Pertemuan Sains & Hikmah',
    },
    subtitle: {
      en: 'Where neuroscience, global family practice, and prophetic mercy all point to the same habit.',
      bm: 'Titik temu apabila neurosains, amalan keluarga sejagat, dan rahmah Nabawi sepakat pada tabiat yang sama.',
    },
    imageSrc: '/media/topic-posters/flagship/flagship-10-hukum-pertemuan.jpg',
    imageAlt: {
      en: 'Structured archival chart summarizing the ten universal laws where modern brain science meets Islamic parenting wisdom.',
      bm: 'Carta editorial tersusun meringkaskan sepuluh hukum pertemuan sains otak moden dan hikmah keibubapaan Islam.',
    },
    keyTakeaways: [
      {
        en: 'Self-regulation, connection before correction, and warm limits come first.',
        bm: 'Tenang diri, hubung hati, dan sempadan mesra menjadi asas utama.',
      },
      {
        en: 'Modeling, effort, play, and zero comparison protect growing character.',
        bm: 'Teladan hidup, usaha, bermain, dan bebas perbandingan menjaga jati diri.',
      },
      {
        en: 'Humble repair and steadfast dua sustain lifelong trust through adulthood.',
        bm: 'Pembaikan ikhlas dan doa berterusan mengekalkan kepercayaan hingga dewasa.',
      },
    ],
    shareCaption: {
      en: `The 10 Convergence Laws of Parenting\n\nAcross 50 books and three traditions, ten quiet daily laws rise above every trend.\n\nExplore: ${SITE_URL}/convergence`,
      bm: `10 Hukum Pertemuan Sains & Hikmah\n\nDaripada 50 buku induk merentas tiga tradisi, sepuluh hukum harian ini kekal kukuh sepanjang zaman.\n\nLihat panduan: ${SITE_URL}/convergence`,
    },
    targetRoute: { view: 'convergence' },
  },
  {
    id: 'flagship-laluan-anak-istimewa-my',
    section: 'special-needs',
    title: {
      en: 'Malaysia Special Needs Support Pathway',
      bm: 'Laluan Rasmi Anak Istimewa di Malaysia',
    },
    subtitle: {
      en: 'Five calm steps from Klinik Kesihatan screening to specialist care, Kad OKU, KPM, and PDK.',
      bm: 'Lima langkah tenang daripada saringan Klinik Kesihatan ke pakar, Kad OKU, KPM, dan PDK.',
    },
    imageSrc: '/media/topic-posters/flagship/flagship-laluan-anak-istimewa-my.jpg',
    imageAlt: {
      en: 'Five-step Malaysian roadmap infographic covering KKM screening, specialist certification, JKM Kad OKU, KPM schooling, and NGO support.',
      bm: 'Infografik peta jalan lima langkah di Malaysia merangkumi saringan KKM, pakar, Kad OKU JKM, penempatan KPM, dan sokongan NGO.',
    },
    keyTakeaways: [
      {
        en: 'Start early with M-CHAT screening and referrals at Klinik Kesihatan.',
        bm: 'Mulakan awal dengan saringan M-CHAT dan rujukan di Klinik Kesihatan.',
      },
      {
        en: 'Kad OKU is confidential protection opening healthcare, EMK, and tax relief.',
        bm: 'Kad OKU ialah perlindungan sulit untuk rawatan, elaun EMK, dan cukai.',
      },
      {
        en: 'Combine KPM PPKI or PPI schooling with local PDK and NGO circles.',
        bm: 'Gandingkan penempatan PPKI atau PPI KPM bersama PDK dan NGO sahih.',
      },
    ],
    shareCaption: {
      en: `Malaysia Special Needs Support Pathway\n\nClear 5-step guide through KKM, specialist certification, JKM Kad OKU, KPM schooling (PPKI, PPI, 3PK, EMK), and local PDK.\n\nGuide: ${SITE_URL}/special-needs/malaysia-pathway`,
      bm: `Laluan Rasmi Anak Istimewa di Malaysia\n\nPanduan 5 langkah jelas melalui KKM, pengesahan pakar, Kad OKU JKM, sekolah KPM (PPKI, PPI, 3PK, EMK), dan PDK.\n\nPanduan: ${SITE_URL}/special-needs/malaysia-pathway`,
    },
    targetRoute: {
      view: 'special-needs',
      specialNeedsSubpage: 'malaysia-pathway',
    },
  },
];

export function getAllFlagshipPosters(): FlagshipTopicPoster[] {
  const quickGuidePosters: FlagshipTopicPoster[] = FLAGSHIP_INFOGRAPHICS.map(
    (p) => ({
      id: p.id,
      section: 'quick-guide',
      title: p.title,
      subtitle: p.subtitle,
      imageSrc: p.imageSrc,
      imageAlt: p.imageAlt,
      keyTakeaways: p.keyTakeaways,
      shareCaption: p.shareCaption,
      targetRoute: {
        view: 'quick-guide',
        quickGuideTab: 'all',
        quickGuideHabitId: p.relatedHabitId,
      },
    })
  );

  return [...FLAGSHIP_TOPIC_POSTERS, ...quickGuidePosters];
}
