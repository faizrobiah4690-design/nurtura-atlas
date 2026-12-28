import type { BilingualText, Lang } from '../types/parenting';
import type { AppView } from './uiCopy';

export const SITE_URL = 'https://nurtura-atlas.myedulab.workers.dev';
export const SITE_NAME = 'Nurtura Atlas';
export const OG_IMAGE = `${SITE_URL}/og-preview-my.jpg`;

export interface SeoMeta {
  title: BilingualText;
  description: BilingualText;
  path: string;
}

/** Concise, answer-first Q&A. Rendered visibly on the home page and mirrored
 *  in FAQPage structured data, so search/answer engines quote real content. */
export const SEO_FAQ: { question: BilingualText; answer: BilingualText }[] = [
  {
    question: {
      bm: 'Apa itu Nurtura Atlas?',
      en: 'What is Nurtura Atlas?',
    },
    answer: {
      bm: 'Nurtura Atlas ialah panduan keibubapaan percuma dalam Bahasa Melayu dan English: atlas 50 buku utama, kurikulum 7 langkah, 18 playbook saat genting dan studio amalan, dari bayi hingga dewasa.',
      en: 'Nurtura Atlas is a free parenting guide in Bahasa Melayu and English: a 50-book atlas, a 7-step curriculum, 18 crisis-moment playbooks and a practice studio, from baby to adult.',
    },
  },
  {
    question: {
      bm: 'Adakah Nurtura Atlas percuma dan perlukah akaun?',
      en: 'Is Nurtura Atlas free, and do I need an account?',
    },
    answer: {
      bm: 'Ya, percuma sepenuhnya. Tiada akaun, tiada bayaran dan tiada langganan. Kemajuan anda disimpan pada peranti anda sendiri.',
      en: 'Yes, completely free. No account, no payment and no subscription. Your progress is stored on your own device.',
    },
  },
  {
    question: {
      bm: 'Apa asas panduan dalam Nurtura Atlas?',
      en: 'What is Nurtura Atlas based on?',
    },
    answer: {
      bm: 'Tiga sandaran yang diseimbangkan: sains otak dan perkembangan anak, amalan praktikal keibubapaan, dan tarbiyah Islam. Setiap bahagian menghubungkan ketiga-tiganya.',
      en: 'Three balanced foundations: brain and child-development science, practical parenting craft, and Islamic tarbiyah. Every section connects all three.',
    },
  },
  {
    question: {
      bm: 'Di mana ibu bapa yang penat patut mula?',
      en: 'Where should an exhausted parent start?',
    },
    answer: {
      bm: 'Buka Playbook Saat Genting. Ia terus membuka mod 2 AM Quick Rescue: tenangkan nafas, satu skrip ayat yang boleh digunakan, dan sebab ia berkesan. Selepas itu ikut kurikulum 7 langkah ikut rentak sendiri, tanpa tarikh akhir.',
      en: 'Open the Crisis Playbooks. They start in 2 AM Quick Rescue mode: calm your breath, one script you can say, and why it works. Then follow the 7-step curriculum at your own pace, with no deadline.',
    },
  },
  {
    question: {
      bm: 'Umur anak berapa yang diliputi?',
      en: 'What child ages does it cover?',
    },
    answer: {
      bm: 'Dari bayi baru lahir hingga dewasa (18+), melalui Kompas Usia: bayi, toddler, awal kanak-kanak, pertengahan, remaja dan dewasa.',
      en: 'From newborn to adult (18+), through the Age Compass: newborn, toddler, early childhood, middle childhood, teen and adult.',
    },
  },
  {
    question: {
      bm: 'Adakah Nurtura Atlas menggantikan nasihat doktor atau pakar?',
      en: 'Does Nurtura Atlas replace medical or professional advice?',
    },
    answer: {
      bm: 'Tidak. Ia alat bantu belajar untuk ibu bapa, bukan diagnosis atau rawatan. Untuk kebimbangan perkembangan, kesihatan atau keselamatan anak, jumpa doktor, pakar atau talian bantuan yang disenaraikan dalam app.',
      en: 'No. It is a learning aid for parents, not a diagnosis or treatment. For developmental, health or safety concerns, see a doctor or specialist, or use the helplines listed in the app.',
    },
  },
];

const HOME: SeoMeta = {
  path: '/',
  title: {
    bm: 'Nurtura Atlas | Kurikulum & Atlas Keibubapaan 50 Buku (BM & EN)',
    en: 'Nurtura Atlas | Living Parenting Curriculum & 50-Book Atlas (BM & EN)',
  },
  description: {
    bm: 'Panduan keibubapaan tenang dari bayi hingga dewasa untuk ibu ayah Malaysia & global. 50 buku utama, kurikulum 7 langkah, 18 skrip saat genting & audio suara manusia (BM & English). Percuma, tiada akaun.',
    en: 'A calm parenting guide from baby to adult for Malaysian and global parents. 50 key books, a 7-step curriculum, 18 crisis-moment scripts and human-voice audio (BM & English). Free, no account.',
  },
};

export const ROUTE_SEO: Record<AppView, SeoMeta> = {
  atlas: HOME,
  start: {
    path: '/start/curriculum',
    title: {
      bm: 'Mula Di Sini: Kurikulum Keibubapaan 7 Langkah | Nurtura Atlas',
      en: 'Start Here: 7-Step Parenting Curriculum | Nurtura Atlas',
    },
    description: {
      bm: 'Kurikulum keibubapaan 7 langkah ikut rentak sendiri, tanpa tarikh akhir dan tanpa streak. Sains perkembangan, amalan praktikal dan tarbiyah Islam dalam BM & English.',
      en: 'A 7-step parenting curriculum at your own pace, with no deadline and no streak. Development science, practical craft and Islamic tarbiyah in BM & English.',
    },
  },
  playbooks: {
    path: '/playbooks',
    title: {
      bm: 'Playbook Saat Genting: 18 Skrip Tenang Untuk Ibu Bapa | Nurtura Atlas',
      en: 'Crisis Playbooks: 18 Calm Scripts for Parents | Nurtura Atlas',
    },
    description: {
      bm: '18 playbook saat genting: tantrum, disiplin tanpa menjerit, gaduh adik-beradik, tidur, skrin dan remaja. Mod 2 AM Quick Rescue dengan skrip ayat siap guna (BM & English).',
      en: '18 crisis-moment playbooks: tantrums, discipline without yelling, sibling fights, sleep, screens and teens. 2 AM Quick Rescue mode with ready-to-say scripts (BM & English).',
    },
  },
  studio: {
    path: '/studio/brain',
    title: {
      bm: 'Studio Amalan Keibubapaan: 6 Makmal Interaktif | Nurtura Atlas',
      en: 'Parenting Practice Studio: 6 Interactive Labs | Nurtura Atlas',
    },
    description: {
      bm: 'Enam makmal interaktif untuk berlatih: keadaan otak anak, senario harian, roda tarbiyah 7 teras, penterjemah skrip, neurobiologi kasih sayang dan reset tenang.',
      en: 'Six interactive labs to practise with: child brain states, daily scenarios, the 7-core tarbiyah wheel, script translator, neurobiology of love and calm reset.',
    },
  },
  library: {
    path: '/library',
    title: {
      bm: 'Atlas 50 Buku Keibubapaan: Sains, Amalan & Islam | Nurtura Atlas',
      en: '50-Book Parenting Atlas: Science, Practice & Islam | Nurtura Atlas',
    },
    description: {
      bm: '50 buku keibubapaan utama diringkaskan untuk ibu bapa sibuk: sains otak, amalan praktikal dan tarbiyah Islam, dengan skrip saat genting dan konteks Malaysia.',
      en: '50 key parenting books distilled for busy parents: brain science, practical craft and Islamic tarbiyah, with in-the-moment scripts and Malaysian context.',
    },
  },
  'abi-ummi': {
    path: '/parents',
    title: {
      bm: 'Untuk Abi & Ummi: Panduan Ibu Bapa, Pasangan & Ibu Bapa Tunggal | Nurtura Atlas',
      en: 'For Abi & Ummi: Parents, Co-Parenting & Single Parents | Nurtura Atlas',
    },
    description: {
      bm: 'Panduan untuk ibu dan ayah: peranan abi dan ummi, keibubapaan bersama, ibu bapa tunggal, membaiki selepas hilang sabar, syura keluarga dan talian bantuan Malaysia.',
      en: 'Guidance for mothers and fathers: abi and ummi roles, co-parenting, single parenting, repair after losing your temper, family shura and Malaysian helplines.',
    },
  },
  compass: {
    path: '/compass',
    title: {
      bm: 'Kompas Usia: Panduan Anak Dari Bayi Hingga Dewasa | Nurtura Atlas',
      en: 'Age Compass: Child Guide From Baby to Adult | Nurtura Atlas',
    },
    description: {
      bm: 'Apa yang normal dan apa yang anak perlukan pada setiap peringkat: bayi, toddler, awal kanak-kanak, pertengahan, remaja dan dewasa, termasuk penanda tarbiyah Islam.',
      en: 'What is normal and what your child needs at each stage: newborn, toddler, early and middle childhood, teen and adult, including Islamic tarbiyah milestones.',
    },
  },
  convergence: {
    path: '/convergence',
    title: {
      bm: 'Titik Temu: Di Mana Sains, Amalan & Islam Sependapat | Nurtura Atlas',
      en: 'Convergence: Where Science, Practice & Islam Agree | Nurtura Atlas',
    },
    description: {
      bm: 'Prinsip keibubapaan yang disokong serentak oleh sains perkembangan, amalan pengamal dan tarbiyah Islam, dihimpunkan dalam satu tempat.',
      en: 'Parenting principles supported at once by development science, practitioner craft and Islamic tarbiyah, gathered in one place.',
    },
  },
  'special-needs': {
    path: '/special-needs',
    title: {
      bm: 'Anak Istimewa: ADHD, Autisme, Disleksia & Laluan Malaysia | Nurtura Atlas',
      en: 'Special Needs: ADHD, Autism, Dyslexia & the Malaysia Pathway | Nurtura Atlas',
    },
    description: {
      bm: 'Panduan tenang untuk ibu bapa anak ADHD, autisme, disleksia, lewat bercakap dan keperluan sensori, termasuk laluan penilaian dan sokongan di Malaysia.',
      en: 'Calm guidance for parents of children with ADHD, autism, dyslexia, speech delay and sensory needs, including the assessment and support pathway in Malaysia.',
    },
  },
  'quick-guide': {
    path: '/quick-guide',
    title: {
      bm: 'Panduan Pantas Tabiat Harian Keluarga | Nurtura Atlas',
      en: 'Quick Guide: Daily Family Habits | Nurtura Atlas',
    },
    description: {
      bm: 'Tabiat kecil harian yang menenangkan rumah: urus karenah, rutin dan batas, hubungan dan akhlak, dengan poster siap kongsi dalam BM & English.',
      en: 'Small daily habits that calm the home: handling meltdowns, routines and boundaries, connection and character, with shareable posters in BM & English.',
    },
  },
  kitchen: {
    path: '/kitchen',
    title: {
      bm: 'Dapur Keluarga: Resipi & Pemakanan Ikut Usia Anak | Nurtura Atlas',
      en: 'Family Kitchen: Recipes & Nutrition by Child Age | Nurtura Atlas',
    },
    description: {
      bm: 'Resipi keluarga dan panduan pemakanan ikut peringkat usia anak, keselamatan dapur dan stok pantri, dalam Bahasa Melayu & English.',
      en: 'Family recipes and nutrition guidance by child age stage, kitchen safety and pantry staples, in Bahasa Melayu & English.',
    },
  },
};

export function pick(text: BilingualText, lang: Lang): string {
  return lang === 'bm' ? text.bm : text.en;
}
