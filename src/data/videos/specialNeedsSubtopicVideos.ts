import type { BilingualText, CuratedVideo } from '../../types/parenting';
import type { SpecialNeedsSubpage } from '../specialNeeds/types';

export type SpecialNeedsSubtopicId =
  | 'adhd-executive-function'
  | 'adhd-rsd-emotions'
  | 'adhd-home-school-systems'
  | 'autism-meltdown-vs-tantrum'
  | 'autism-communication-aac'
  | 'dyslexia-multisensory-reading'
  | 'dyslexia-dyscalculia-dysgraphia'
  | 'speech-hanen-home-play'
  | 'sensory-diet-8-senses'
  | 'gdd-early-intervention-daily'
  | 'malaysia-kad-oku-school'
  | 'malaysia-parent-burnout-stigma';

export interface SpecialNeedsSubtopicVideoMeta {
  id: SpecialNeedsSubtopicId;
  parentSubpage: Exclude<SpecialNeedsSubpage, 'overview'>;
  label: BilingualText;
  description: BilingualText;
}

export const SPECIAL_NEEDS_SUBTOPIC_META: SpecialNeedsSubtopicVideoMeta[] = [
  {
    id: 'adhd-executive-function',
    parentSubpage: 'adhd',
    label: {
      en: 'Executive Function & Working Memory',
      bm: 'Fungsi Eksekutif & Memori Kerja',
    },
    description: {
      en: 'Why knowing what to do is not the same as being able to start, remember steps, or track time.',
      bm: 'Mengapa tahu apa yang perlu dibuat tidak sama dengan mampu memulakan, mengingati langkah, atau mengagak masa.',
    },
  },
  {
    id: 'adhd-rsd-emotions',
    parentSubpage: 'adhd',
    label: {
      en: 'Rejection Sensitivity & Big Feelings',
      bm: 'Sensitiviti Penolakan & Emosi Besar',
    },
    description: {
      en: 'How sudden criticism, shame, and emotional flooding hit the ADHD nervous system harder and faster.',
      bm: 'Bagaimana teguran mendadak, rasa malu, dan gelombang emosi menghentam sistem saraf anak ADHD dengan lebih kuat dan pantas.',
    },
  },
  {
    id: 'adhd-home-school-systems',
    parentSubpage: 'adhd',
    label: {
      en: 'Home & School Scaffolding Systems',
      bm: 'Sistem Sokongan Rumah & Sekolah',
    },
    description: {
      en: 'External routines, visual cues, morning rhythms, and compassionate structure that replace nagging.',
      bm: 'Rutin luaran, petunjuk visual, rentak pagi, dan struktur penuh ihsan yang menggantikan leteran harian.',
    },
  },
  {
    id: 'autism-meltdown-vs-tantrum',
    parentSubpage: 'autism',
    label: {
      en: 'Meltdown vs Tantrum & Co-Regulation',
      bm: 'Meltdown vs Tantrum & Penenangan Bersama',
    },
    description: {
      en: 'Telling involuntary nervous-system overload apart from goal-directed frustration, and responding calmly.',
      bm: 'Membezakan beban sistem saraf luar kawalan daripada kekecewaan bertujuan, serta cara bertindak balas dengan tenang.',
    },
  },
  {
    id: 'autism-communication-aac',
    parentSubpage: 'autism',
    label: {
      en: 'Alternative Communication & AAC',
      bm: 'Komunikasi Alternatif & AAC',
    },
    description: {
      en: 'How picture boards, gestures, and AAC devices open real connection without delaying spoken language.',
      bm: 'Bagaimana papan gambar, isyarat, dan peranti AAC membuka ruang komunikasi sebenar tanpa melambatkan pertuturan.',
    },
  },
  {
    id: 'dyslexia-multisensory-reading',
    parentSubpage: 'dyslexia-learning',
    label: {
      en: 'Structured Literacy & Quran Access',
      bm: 'Literasi Berstruktur & Akses al-Quran',
    },
    description: {
      en: 'Orton-Gillingham phonics, multisensory decoding, and shame-free ways to support tilawah and reading.',
      bm: 'Fonik Orton-Gillingham, pengekodan pelbagai deria, dan cara tanpa rasa malu untuk menyokong bacaan serta tilawah.',
    },
  },
  {
    id: 'dyslexia-dyscalculia-dysgraphia',
    parentSubpage: 'dyslexia-learning',
    label: {
      en: 'Dyscalculia, Dysgraphia & Learning Differences',
      bm: 'Diskalkulia, Disgrafia & Perbezaan Belajar',
    },
    description: {
      en: 'Understanding number-sense and handwriting challenges beyond reading, with patient home accommodations.',
      bm: 'Memahami cabaran deria nombor dan penulisan selain membaca, bersama penyesuaian sabar di rumah.',
    },
  },
  {
    id: 'speech-hanen-home-play',
    parentSubpage: 'speech-delay',
    label: {
      en: 'Hanen OWL & Everyday Play',
      bm: 'Kaedah Hanen OWL & Permainan Harian',
    },
    description: {
      en: 'Observe, Wait, and Listen habits that invite late talkers to communicate warmly without quizzing.',
      bm: 'Amalan Memerhati, Menunggu, dan Mendengar yang menggalakkan anak lambat bertutur berkomunikasi tanpa tekanan soalan.',
    },
  },
  {
    id: 'sensory-diet-8-senses',
    parentSubpage: 'sensory-spd',
    label: {
      en: 'The 8 Senses & Daily Sensory Diet',
      bm: '8 Deria & Diet Deria Harian',
    },
    description: {
      en: 'Discovering vestibular, proprioceptive, and interoceptive cues plus simple heavy-work routines.',
      bm: 'Mengenali deria vestibular, proprioseptif, dan interoseptif serta rutin aktiviti berat yang ringkas di rumah.',
    },
  },
  {
    id: 'gdd-early-intervention-daily',
    parentSubpage: 'gdd-down-syndrome',
    label: {
      en: 'Early Intervention & Daily Skills',
      bm: 'Intervensi Awal & Kemahiran Harian',
    },
    description: {
      en: 'Recognizing global developmental delay early and using backward chaining to build everyday confidence.',
      bm: 'Mengesan kelewatan perkembangan menyeluruh lebih awal dan menggunakan teknik rantaian songsang bagi membina keyakinan harian.',
    },
  },
  {
    id: 'malaysia-kad-oku-school',
    parentSubpage: 'malaysia-pathway',
    label: {
      en: 'Kad OKU, JKM & School Pathways',
      bm: 'Kad OKU, JKM & Laluan Sekolah',
    },
    description: {
      en: 'Official Malaysian guidance on OKU registration, PPKI readiness, and grounding dignity in faith.',
      bm: 'Panduan rasmi Malaysia mengenai pendaftaran OKU, persediaan ke PPKI, dan memelihara maruah anak menurut agama.',
    },
  },
  {
    id: 'malaysia-parent-burnout-stigma',
    parentSubpage: 'malaysia-pathway',
    label: {
      en: 'Parent Burnout, Stigma & Community Support',
      bm: 'Kelesuan Ibu Bapa, Stigma & Sokongan Komuniti',
    },
    description: {
      en: 'Protecting caregiver mental health, answering intrusive remarks, and finding renewed mercy together.',
      bm: 'Menjaga kesihatan mental penjaga, menghadapi teguran sensitif sekeliling, dan menyemai kembali rahmah bersama.',
    },
  },
];

export const SPECIAL_NEEDS_SUBTOPIC_VIDEOS: Record<
  SpecialNeedsSubtopicId,
  CuratedVideo[]
> = {
  'adhd-executive-function': [
    {
      id: 'sn-sub-adhd-executive-function-science',
      youtubeId: '2ZUdPwQb1go',
      pillar: 'science',
      title: "Working Memory Isn't Working in ADHD: What to Do",
      channel: 'Russell Barkley, PhD - Dedicated to ADHD Science+',
      durationLabel: '15 min',
      videoLang: 'en',
      whyItHelps: {
        en: 'Dr. Russell Barkley explains why working memory limits make multi-step instructions disappear for children with ADHD even when they genuinely want to cooperate. He highlights practical external aids like written checklists and visual cues.',
        bm: 'Dr. Russell Barkley menjelaskan mengapa kekangan memori kerja menyebabkan arahan berbilang langkah mudah hilang bagi anak ADHD walaupun mereka mahu bekerjasama. Beliau menekankan bantuan luaran seperti senarai semak bertulis dan petunjuk visual.',
      },
      relatedBookNumbers: [8, 14, 20],
    },
    {
      id: 'sn-sub-adhd-executive-function-practice',
      youtubeId: '1r-CvXcVKY8',
      pillar: 'practice',
      title: 'Battling Executive Function Challenges: Home Edition',
      channel: 'How to ADHD',
      durationLabel: '9:55',
      videoLang: 'en',
      whyItHelps: {
        en: 'How to ADHD walks through real home friction points such as starting chores, organizing spaces, and stopping mid-task. Parents get approachable, guilt-free environment tweaks that work with an ADHD brain instead of against it.',
        bm: 'Saluran How to ADHD mengupas halangan harian di rumah seperti memulakan kerja rumah, menyusun ruang, dan berhenti di tengah tugasan. Ibu bapa memperoleh ubah suai persekitaran yang mudah dan bebas rasa bersalah.',
      },
      relatedBookNumbers: [12, 14, 24],
    },
    {
      id: 'sn-sub-adhd-executive-function-islamic',
      youtubeId: 'riFIyhg7J4M',
      pillar: 'islamic',
      title: 'ADHD in Islam: Allah Knows Your Struggle',
      channel: 'The Islamic Wisdom',
      durationLabel: '8:59',
      videoLang: 'en',
      whyItHelps: {
        en: 'This gentle Islamic reflection reminds struggling families and learners that Allah sees sincere effort even when focus, worship routines, and consistency feel harder than expected. It softens harsh self-judgment into mercy and steady reliance.',
        bm: 'Renungan Islam yang lembut ini mengingatkan keluarga dan anak yang sedang berjuang bahawa Allah melihat setiap usaha ikhlas meskipun tumpuan dan istiqamah terasa lebih mencabar. Ia melunakkan sikap menghukum diri kepada rahmah dan tawakal.',
      },
      relatedBookNumbers: [36, 40, 46],
    },
  ],
  'adhd-rsd-emotions': [
    {
      id: 'sn-sub-adhd-rsd-emotions-science',
      youtubeId: 'klmxcj52PQQ',
      pillar: 'science',
      title:
        'An ADHD Guide to Emotional Dysregulation and Rejection Sensitive Dysphoria (w/ William Dodson, M.D.)',
      channel: 'ADDitude Magazine',
      durationLabel: '61 min',
      videoLang: 'en',
      whyItHelps: {
        en: 'Psychiatrist Dr. William Dodson unpacks why perceived criticism, teasing, or correction can feel sharply painful for people with ADHD. Understanding this nervous-system surge helps parents separate extreme hurt from intentional defiance.',
        bm: 'Pakar psikiatri Dr. William Dodson mengupas mengapa teguran, usikan, atau pembetulan boleh terasa sangat menyakitkan bagi individu ADHD. Memahami lonjakan emosi ini membantu ibu bapa membezakan luka hati yang mendalam daripada sikap melawan.',
      },
      relatedBookNumbers: [1, 7, 20],
    },
    {
      id: 'sn-sub-adhd-rsd-emotions-practice',
      youtubeId: 'jM3azhiOy5E',
      pillar: 'practice',
      title: 'How to Deal with Rejection Sensitivity',
      channel: 'How to ADHD',
      durationLabel: '9:28',
      videoLang: 'en',
      whyItHelps: {
        en: 'Using everyday examples, this video shares practical grounding phrases, pause habits, and supportive feedback styles that soften rejection spirals. Parents can model emotional naming before jumping straight into problem-solving.',
        bm: 'Melalui contoh harian, video ini berkongsi ayat penenang, tabiat berhenti seketika, dan cara memberi maklum balas yang tidak mencetuskan rasa ditolak. Ibu bapa boleh membantu anak menamakan emosi terlebih dahulu sebelum menyelesaikan masalah.',
      },
      relatedBookNumbers: [12, 26, 27],
    },
    {
      id: 'sn-sub-adhd-rsd-emotions-islamic',
      youtubeId: 'PDGgNvA4J20',
      pillar: 'islamic',
      title:
        'When You Feel Like You’re Falling Behind | Feel to Heal Ep 10: Envy | Dr. Rania Awaad | Ramadan 2026',
      channel: 'Maristan',
      durationLabel: '7:46',
      videoLang: 'en',
      whyItHelps: {
        en: 'Psychiatrist and scholar Dr. Rania Awaad speaks compassionately about the ache of comparing yourself with others and feeling chronically behind. It offers spiritual grounding for ADHD kids and parents tired of painful comparisons.',
        bm: 'Pakar psikiatri dan ilmuwan Dr. Rania Awaad berbicara penuh empati tentang rasa perit apabila membandingkan diri dengan orang lain dan terasa ketinggalan. Ia memberi pijakan rohani buat anak ADHD serta ibu bapa yang letih dengan perbandingan.',
      },
      relatedBookNumbers: [40, 44, 46],
    },
  ],
  'adhd-home-school-systems': [
    {
      id: 'sn-sub-adhd-home-school-systems-science',
      youtubeId: 'ktb520seHYk',
      pillar: 'science',
      title: 'ADHD 101 - Why Kids With ADHD Need Different Parenting Strategies',
      channel: "Seattle Children's",
      durationLabel: '8:47',
      videoLang: 'en',
      whyItHelps: {
        en: "Clinicians at Seattle Children's explain clearly why standard rewards and punishments often stall with ADHD brains. The talk highlights how structure, immediate feedback, and parent calm create a safer path to cooperation.",
        bm: "Pakar klinikal di Seattle Children's menerangkan dengan jelas mengapa ganjaran dan denda biasa sering kurang berkesan untuk otak ADHD. Perkongsian ini menekankan peranan struktur, maklum balas segera, dan ketenangan ibu bapa dalam membina kerjasama.",
      },
      relatedBookNumbers: [2, 8, 10],
    },
    {
      id: 'sn-sub-adhd-home-school-systems-practice',
      youtubeId: '4XeHIrjyYkI',
      pillar: 'practice',
      title: 'ADHD Morning Routine: A Parent’s Guide',
      channel: 'Sullivan + Associates Clinical Psychology',
      durationLabel: '6:30',
      videoLang: 'en',
      whyItHelps: {
        en: 'This concise parent guide breaks chaotic school mornings into predictable visual stations, calm countdowns, and night-before prep. It gives families concrete steps to cut yelling before everyone even reaches the car.',
        bm: 'Panduan ringkas ini memecahkan waktu pagi sekolah yang kelam-kabut kepada stesen visual tersusun, kiraan masa yang tenang, dan persediaan malam sebelumnya. Ia membantu keluarga mengurangkan suara tinggi sebelum melangkah keluar rumah.',
      },
      relatedBookNumbers: [11, 24, 30],
    },
    {
      id: 'sn-sub-adhd-home-school-systems-islamic',
      youtubeId: 'DTRMGcKgvEE',
      pillar: 'islamic',
      title: 'ADHD: Malas atau Susah Mengurus Diri? | Dr Najwa Rosli | DNA S2 EP19',
      channel: 'DNA',
      durationLabel: '36 min',
      videoLang: 'bm',
      whyItHelps: {
        en: 'In a relatable Malaysian Malay conversation, Dr. Najwa Rosli dismantles the harmful label of laziness around ADHD self-management struggles. Understanding the root barrier helps families honor their amanah with patience and proper systems.',
        bm: 'Dalam perbualan berbahasa Melayu yang dekat dengan konteks Malaysia, Dr. Najwa Rosli menangkis label malas terhadap kesukaran mengurus diri bagi individu ADHD. Kefahaman ini membantu keluarga memikul amanah dengan kesabaran dan sistem sokongan yang betul.',
      },
      relatedBookNumbers: [14, 38, 48],
    },
  ],
  'autism-meltdown-vs-tantrum': [
    {
      id: 'sn-sub-autism-meltdown-vs-tantrum-science',
      youtubeId: 'Ee8rOL4K27w',
      pillar: 'science',
      title: 'Tantrum or Autistic Meltdown? How to Tell If Your Child Needs Help',
      channel: 'DrThatcherPsychTalks',
      durationLabel: '18 min',
      videoLang: 'en',
      whyItHelps: {
        en: 'This clinical breakdown contrasts goal-driven tantrums with involuntary autistic meltdowns caused by sensory or cognitive overload. Parents learn what happens in the nervous system so they can match their response to the real need.',
        bm: 'Kupasan klinikal ini membezakan tantrum yang bertujuan dengan meltdown autisme di luar kawalan akibat beban deria atau kognitif. Ibu bapa dapat memahami keadaan sistem saraf anak agar tindakan yang diambil menepati keperluan sebenar.',
      },
      relatedBookNumbers: [1, 3, 20],
    },
    {
      id: 'sn-sub-autism-meltdown-vs-tantrum-practice',
      youtubeId: 'dF6A_akr0lo',
      pillar: 'practice',
      title: 'Tips for Dealing with Meltdowns in Children with Autism',
      channel: 'Dr. Mary Barbera - Turn Autism Around®',
      durationLabel: '6:06',
      videoLang: 'en',
      whyItHelps: {
        en: 'Dr. Mary Barbera shares straightforward, safety-first steps for preventing escalation, lowering verbal demands, and supporting recovery during an autistic meltdown. The calm structure is easy to recall when emotions run high.',
        bm: 'Dr. Mary Barbera berkongsi langkah jelas yang mengutamakan keselamatan bagi mengelakkan keadaan semakin tegang, mengurangkan arahan lisan, dan membantu pemulihan semasa meltdown. Susunan langkahnya mudah diingati ketika situasi menjadi cemas.',
      },
      relatedBookNumbers: [13, 20, 26],
    },
    {
      id: 'sn-sub-autism-meltdown-vs-tantrum-islamic',
      youtubeId: '8Mehbi1i9sY',
      pillar: 'islamic',
      title: 'Raising Resilient & Confident Muslim Children | Shaykha Dr. Rania Awaad',
      channel: 'Rania Awaad Official',
      durationLabel: '103 min',
      videoLang: 'en',
      whyItHelps: {
        en: 'Shaykha Dr. Rania Awaad blends child psychiatry with Prophetic mercy to guide parents in building emotional safety, calm repair, and steady confidence at home. Her reassurance helps caregivers stay anchored during hard seasons.',
        bm: 'Shaykha Dr. Rania Awaad menggabungkan psikiatri kanak-kanak dengan rahmah nabawi bagi membimbing ibu bapa membina rasa selamat emosi, pemulihan hubungan, dan keyakinan diri anak. Pendekatannya memberi kekuatan buat penjaga pada musim yang mencabar.',
      },
      relatedBookNumbers: [36, 38, 40],
    },
  ],
  'autism-communication-aac': [
    {
      id: 'sn-sub-autism-communication-aac-science',
      youtubeId: 'r3m8_YmTDDM',
      pillar: 'science',
      title: 'What is AAC? Augmentative and Alternative Communication',
      channel: "Cincinnati Children's",
      durationLabel: '7:47',
      videoLang: 'en',
      whyItHelps: {
        en: "Speech specialists from Cincinnati Children's demystify low-tech and high-tech AAC options for children with communication differences. Families see clearly how visual tools reduce frustration and actually support ongoing language growth.",
        bm: "Pakar pertuturan dari Cincinnati Children's menghuraikan pilihan AAC berteknologi rendah dan tinggi untuk anak yang mempunyai cabaran komunikasi. Keluarga dapat melihat dengan jelas bagaimana alat visual mengurangkan kekecewaan serta menyokong perkembangan bahasa.",
      },
      relatedBookNumbers: [3, 5, 20],
    },
    {
      id: 'sn-sub-autism-communication-aac-practice',
      youtubeId: 'LqeAipcciVQ',
      pillar: 'practice',
      title: 'Modeling with AAC',
      channel: 'AssistiveWare',
      durationLabel: '2:28',
      videoLang: 'en',
      whyItHelps: {
        en: 'This crisp demonstration shows parents how to point and speak naturally on an AAC board during everyday play without demanding tests or forced imitation. Modeling calmly turns communication tools into a shared family language.',
        bm: 'Demonstrasi ringkas ini menunjukkan cara ibu bapa menunjuk dan bertutur secara semula jadi pada papan AAC semasa bermain tanpa memaksa anak meniru. Bimbingan tenang ini menjadikan alat komunikasi sebagai bahasa bersama di rumah.',
      },
      relatedBookNumbers: [13, 19, 20],
    },
    {
      id: 'sn-sub-autism-communication-aac-islamic',
      youtubeId: 'UyDkLEQiiNo',
      pillar: 'islamic',
      title: 'Autism Awareness Khutbah | ICLI',
      channel: 'Muhsen',
      durationLabel: '12 min',
      videoLang: 'en',
      whyItHelps: {
        en: 'Presented with MUHSEN, this Friday reminder calls Muslim families and mosques to welcome autistic children across every communication style. It reframes inclusion and patience as real acts of prophetic dignity and community care.',
        bm: 'Disampaikan bersama MUHSEN, tazkirah Jumaat ini menyeru keluarga Muslim dan masjid supaya menyantuni anak autisme dalam pelbagai cara komunikasi mereka. Ia mengangkat sifat inklusif dan kesabaran sebagai bukti maruah nabawi dan kasih sesama komuniti.',
      },
      relatedBookNumbers: [36, 39, 48],
    },
  ],
  'dyslexia-multisensory-reading': [
    {
      id: 'sn-sub-dyslexia-multisensory-reading-science',
      youtubeId: 'OKAdlYRY190',
      pillar: 'science',
      title: 'What is structured literacy aka Orton Gillingham?',
      channel: 'The Reading Clinic',
      durationLabel: '5:36',
      videoLang: 'en',
      whyItHelps: {
        en: 'This clear primer explains what makes structured literacy and Orton-Gillingham instruction effective for dyslexic learners: explicit, cumulative, and multisensory sound-symbol teaching. Parents know what questions to ask teachers and tutors.',
        bm: 'Penerangan ringkas ini menjelaskan mengapa literasi berstruktur dan kaedah Orton-Gillingham berkesan untuk murid disleksia melalui pengajaran bunyi-huruf yang jelas, bertahap, dan pelbagai deria. Ibu bapa menjadi lebih yakin bertanya kepada guru.',
      },
      relatedBookNumbers: [17, 18, 19],
    },
    {
      id: 'sn-sub-dyslexia-multisensory-reading-practice',
      youtubeId: '7DdrfCj_POE',
      pillar: 'practice',
      title:
        'How to Teach Kids With Dyslexia to Read [Quick Watch] | Child Mind Institute',
      channel: 'Child Mind Institute',
      durationLabel: '1:38',
      videoLang: 'en',
      whyItHelps: {
        en: 'Child Mind Institute condenses key reading support principles into under two minutes for busy parents. You learn why guessing words fails struggling readers and why structured sound decoding builds lasting confidence.',
        bm: 'Child Mind Institute merangkumkan prinsip utama sokongan membaca dalam tempoh kurang dua minit untuk ibu bapa yang sibuk. Anda akan melihat mengapa teknik meneka perkataan kurang membantu manakala pengekodan bunyi membina keyakinan berkekalan.',
      },
      relatedBookNumbers: [11, 14, 17],
    },
    {
      id: 'sn-sub-dyslexia-multisensory-reading-islamic',
      youtubeId: 'Bdl3gC-bH8E',
      pillar: 'islamic',
      title: 'KESEDARAN DISLEKSIA AL-QURAN DALAM KEMAHIRAN TILAWAH AL-QURAN',
      channel: 'IPGKBA Official Channel',
      durationLabel: '72 min',
      videoLang: 'bm',
      whyItHelps: {
        en: 'Hosted by a Malaysian teacher-training institute (IPGKBA), this in-depth Malay session addresses Quran dyslexia and tilawah instruction directly. It reassures parents and ustaz-ustazah that adapted pacing preserves a child love for the Quran.',
        bm: 'Anjuran Institut Pendidikan Guru Kampus Bahasa Antarabangsa (IPGKBA), sesi berbahasa Melayu ini mengupas cabaran disleksia dalam kemahiran tilawah al-Quran. Ia meyakinkan ibu bapa dan guru bahawa rentak pembelajaran yang disesuaikan memelihara kecintaan anak terhadap al-Quran.',
      },
      relatedBookNumbers: [36, 40, 45],
    },
  ],
  'dyslexia-dyscalculia-dysgraphia': [
    {
      id: 'sn-sub-dyslexia-dyscalculia-dysgraphia-science',
      youtubeId: 'MGJtbl5g7_w',
      pillar: 'science',
      title: 'What is Dyscalculia? | Child Mind Institute',
      channel: 'Child Mind Institute',
      durationLabel: '3:35',
      videoLang: 'en',
      whyItHelps: {
        en: 'Child Mind Institute introduces dyscalculia as a real difference in how the brain grasps quantities, patterns, and math facts, not a lack of effort. It helps parents spot early signs beyond reading difficulties.',
        bm: 'Child Mind Institute memperkenalkan diskalkulia sebagai perbezaan sebenar dalam cara otak memahami kuantiti, corak, dan fakta matematik, bukannya akibat malas berusaha. Ia membantu ibu bapa mengesan tanda awal selain cabaran membaca.',
      },
      relatedBookNumbers: [3, 17, 18],
    },
    {
      id: 'sn-sub-dyslexia-dyscalculia-dysgraphia-practice',
      youtubeId: 'GstqJ5sEEoo',
      pillar: 'practice',
      title: "Dyscalculia - A Parent's Guide",
      channel: 'Ronit Bird',
      durationLabel: '13 min',
      videoLang: 'en',
      whyItHelps: {
        en: 'Renowned specialist Ronit Bird demonstrates visual, hands-on ways to nurture genuine number sense using concrete objects and dot patterns instead of rote drills. Parents can turn tense homework nights into calm discovery.',
        bm: 'Pakar terkenal Ronit Bird menunjukkan cara visual dan sentuhan praktikal untuk memupuk deria nombor menggunakan objek nyata dan corak titik berbanding hafalan semata-mata. Ibu bapa boleh menukar sesi kerja rumah yang tegang menjadi penerokaan yang tenang.',
      },
      relatedBookNumbers: [14, 17, 19],
    },
    {
      id: 'sn-sub-dyslexia-dyscalculia-dysgraphia-islamic',
      youtubeId: 'vWFqB6ISVVo',
      pillar: 'islamic',
      title: 'Parents | Dealing with Difficulty | Ep 06 – Mufti Menk | Ramadan 2024',
      channel: 'Mufti Menk',
      durationLabel: '9:53',
      videoLang: 'en',
      whyItHelps: {
        en: 'Mufti Menk encourages parents walking through long academic or developmental hurdles to anchor themselves in patience, gentleness, and trust in Allah timing. It reminds families that a child worth is never measured by exam speed.',
        bm: 'Mufti Menk memberi semangat kepada ibu bapa yang sedang melalui cabaran pembelajaran atau perkembangan anak agar berpaut pada kesabaran, kelembutan, dan yakin dengan ketentuan Allah. Nilai seorang anak tidak pernah diukur berdasarkan kepantasan peperiksaan.',
      },
      relatedBookNumbers: [36, 40, 49],
    },
  ],
  'speech-hanen-home-play': [
    {
      id: 'sn-sub-speech-hanen-home-play-science',
      youtubeId: 'QJAgWdYM_og',
      pillar: 'science',
      title: 'Why Interaction Matters - Part 2',
      channel: 'The Hanen Centre',
      durationLabel: '4:26',
      videoLang: 'en',
      whyItHelps: {
        en: 'The Hanen Centre explains the evidence behind responsive, back-and-forth parent interaction compared to passive screen time or drilling words. Seeing real exchanges helps parents trust that warmth and waiting truly wire language.',
        bm: 'The Hanen Centre menghuraikan bukti di sebalik interaksi dua hala ibu bapa yang responsif berbanding tontonan skrin pasif atau latih tubi perkataan. Melihat contoh sebenar menguatkan keyakinan bahawa kemesraan dan jeda menunggu membina bahasa anak.',
      },
      relatedBookNumbers: [3, 5, 6],
    },
    {
      id: 'sn-sub-speech-hanen-home-play-practice',
      youtubeId: 'L5qfP13NPWg',
      pillar: 'practice',
      title: 'OWL Observe Wait And Listen ~ Hanen Speech Therapy Strategy',
      channel: 'Jules Tush Speech Pathologist',
      durationLabel: '2:08',
      videoLang: 'en',
      whyItHelps: {
        en: 'In just over two minutes, speech pathologist Jules Tush makes the Observe, Wait, and Listen framework immediately usable during floor play, snack time, or bath routines. Parents see how five quiet seconds invite new sounds and words.',
        bm: 'Dalam tempoh lebih dua minit, ahli terapi pertuturan Jules Tush memudahkan kaedah Memerhati, Menunggu, dan Mendengar agar terus boleh diamalkan semasa bermain, makan, atau mandi. Lima saat senyap sudah cukup membuka ruang untuk bunyi dan perkataan baharu.',
      },
      relatedBookNumbers: [5, 13, 19],
    },
    {
      id: 'sn-sub-speech-hanen-home-play-islamic',
      youtubeId: 'zXgxjZeO4Ik',
      pillar: 'islamic',
      title: 'The Dua of Prophet Musa - Nouman Ali Khan',
      channel: 'TheMuslim',
      durationLabel: '25 min',
      videoLang: 'en',
      whyItHelps: {
        en: 'This thoughtful reflection explores Prophet Musa (AS) opening his heart to Allah about difficulty in speech and his plea for ease and clarity. It brings solace to parents pairing daily speech practice with sincere dua.',
        bm: 'Renungan mendalam ini mengupas doa Nabi Musa AS yang meluahkan kesukaran pertuturan serta memohon kelapangan dada dan kelancaran lidah daripada Allah. Ia memberi ketenangan buat ibu bapa yang menggabungkan latihan pertuturan harian dengan doa tulus.',
      },
      relatedBookNumbers: [36, 38, 45],
    },
  ],
  'sensory-diet-8-senses': [
    {
      id: 'sn-sub-sensory-diet-8-senses-science',
      youtubeId: 'k7jYOJFUkOE',
      pillar: 'science',
      title:
        '8 Sensory Systems Explained with One Fun Activity for Each Sense | Sensory Diet Made Simple',
      channel: 'Harkla - Parenting & Child Development Tips',
      durationLabel: '17 min',
      videoLang: 'en',
      whyItHelps: {
        en: 'Pediatric OTs at Harkla clearly explain the three often-missed internal senses alongside the familiar five: vestibular, proprioceptive, and interoceptive. Each explanation comes with one low-cost home activity parents can test safely.',
        bm: 'Ahli terapi cara kerja pediatrik di Harkla menghuraikan tiga deria dalaman yang sering terlepas pandang di samping lima deria biasa iaitu vestibular, proprioseptif, dan interoseptif. Setiap satu disertakan dengan satu aktiviti ringkas di rumah.',
      },
      relatedBookNumbers: [20, 24, 29],
    },
    {
      id: 'sn-sub-sensory-diet-8-senses-practice',
      youtubeId: '9o9NMAyaDUM',
      pillar: 'practice',
      title: '5-Step Recipe for a Sensory Diet (OT Tips for Parents & Teachers)',
      channel: 'Harkla - Parenting & Child Development Tips',
      durationLabel: '14 min',
      videoLang: 'en',
      whyItHelps: {
        en: 'This step-by-step occupational therapy guide helps parents build a realistic sensory diet across mornings, after-school crashes, and bedtime. Simple heavy-work ideas reduce overwhelm without turning home into a clinic.',
        bm: 'Panduan terapi cara kerja langkah demi langkah ini membantu ibu bapa membina jadual diet deria yang realistik pada waktu pagi, pulang sekolah, dan sebelum tidur. Idea aktiviti berat yang ringkas membantu mengurangkan tekanan deria tanpa menjadikan rumah seperti klinik.',
      },
      relatedBookNumbers: [20, 29, 30],
    },
    {
      id: 'sn-sub-sensory-diet-8-senses-islamic',
      youtubeId: 'Q94iY5tw4QI',
      pillar: 'islamic',
      title:
        'Navigating Anxiety: Hope From Our Sunnah For Anxious Muslim Minds | Ustadha Dr. Rania Awaad',
      channel: 'MCC East Bay (Muslim Community Center)',
      durationLabel: '59 min',
      videoLang: 'en',
      whyItHelps: {
        en: 'Dr. Rania Awaad bridges nervous-system calming with Prophetic rhythms of stillness, breathing, dhikr, and gentle care for overwhelmed minds. It helps families honor physical sensory needs alongside spiritual peace.',
        bm: 'Dr. Rania Awaad menghubungkan ketenangan sistem saraf dengan rentak nabawi melalui ketenteraman jiwa, pernafasan tenang, zikir, dan penjagaan lembut. Ia membantu keluarga menyantuni keperluan deria fizikal seiring kedamaian rohani.',
      },
      relatedBookNumbers: [40, 44, 46],
    },
  ],
  'gdd-early-intervention-daily': [
    {
      id: 'sn-sub-gdd-early-intervention-daily-science',
      youtubeId: 'fBSJHEhySZU',
      pillar: 'science',
      title:
        'Is Your Child Missing Developmental Milestones? It Could Be Global Developmental Delay (GDD)',
      channel: 'SunwayMedical',
      durationLabel: '3:36',
      videoLang: 'en',
      whyItHelps: {
        en: 'A Malaysian pediatric perspective from Sunway Medical Centre clearly outlines what global developmental delay means and why noticing missed milestones early matters. It gives local families calm clarity before seeking assessment.',
        bm: 'Pandangan pediatrik Malaysia daripada Sunway Medical Centre menghuraikan maksud kelewatan perkembangan menyeluruh dan kepentingan mengesan tanda awal. Ia memberi kejelasan tenang buat keluarga tempatan sebelum mendapatkan penilaian pakar.',
      },
      relatedBookNumbers: [3, 5, 6],
    },
    {
      id: 'sn-sub-gdd-early-intervention-daily-practice',
      youtubeId: 'sLNxDrgwmLc',
      pillar: 'practice',
      title: "Children's Occupational Therapy - Backwards Chaining",
      channel: 'OxfordHealth',
      durationLabel: '1:36',
      videoLang: 'en',
      whyItHelps: {
        en: 'NHS pediatric occupational therapists demonstrate backward chaining so young children finish the last step of dressing or daily self-care first. Ending on a real win boosts confidence and steady motor independence.',
        bm: 'Ahli terapi cara kerja pediatrik NHS menunjukkan teknik rantaian songsang agar anak kecil menyempurnakan langkah terakhir semasa memakai pakaian atau mengurus diri. Berakhir dengan rasa berjaya meningkatkan keyakinan dan kemahiran motor harian.',
      },
      relatedBookNumbers: [17, 31, 32],
    },
    {
      id: 'sn-sub-gdd-early-intervention-daily-islamic',
      youtubeId: 'jb8Ovm3h6Ug',
      pillar: 'islamic',
      title: 'Sabar Jaga Anak OKU Down Syndrome - Ustaz Azhar Idrus',
      channel: 'Ustaz Azhar Idrus Official',
      durationLabel: '2:11',
      videoLang: 'bm',
      whyItHelps: {
        en: 'In a warm two-minute Malay reminder, Ustaz Azhar Idrus honors the quiet patience of parents caring daily for children with Down syndrome and disabilities. It offers spiritual strength when progress feels slow.',
        bm: 'Dalam pesanan ringkas berbahasa Melayu selama dua minit ini, Ustaz Azhar Idrus memuliakan kesabaran harian ibu bapa yang menjaga anak sindrom Down dan anak OKU. Ia memberi suntikan kekuatan jiwa ketika langkah kemajuan anak terasa perlahan.',
      },
      relatedBookNumbers: [36, 37, 45],
    },
  ],
  'malaysia-kad-oku-school': [
    {
      id: 'sn-sub-malaysia-kad-oku-school-science',
      youtubeId: 'wyNDWLNNi_A',
      pillar: 'science',
      title: 'Cara Pendaftaran & Keistimewaan Berdaftar Dengan JKM',
      channel: 'Jabatan Kebajikan Masyarakat HQ',
      durationLabel: '1:01',
      videoLang: 'bm',
      whyItHelps: {
        en: 'This official one-minute briefing from Jabatan Kebajikan Masyarakat (JKM) HQ summarizes how to register for Kad OKU and key support privileges in Malaysia. It cuts through myths and guesswork for newly referred parents.',
        bm: 'Taklimat rasmi seminit daripada Ibu Pejabat Jabatan Kebajikan Masyarakat (JKM) ini merumuskan cara pendaftaran Kad OKU serta keistimewaan sokongan di Malaysia. Ia menyingkirkan kekeliruan dan mitos bagi ibu bapa yang baru menerima rujukan.',
      },
      relatedBookNumbers: [6, 20, 25],
    },
    {
      id: 'sn-sub-malaysia-kad-oku-school-practice',
      youtubeId: 'J9KBQyW4D9o',
      pillar: 'practice',
      title:
        'Persediaan Sebelum Anak Bersekolah di Program Pendidikan Khas Integrasi PPKI',
      channel: 'PERMATA Kurnia',
      durationLabel: '4:33',
      videoLang: 'bm',
      whyItHelps: {
        en: 'PERMATA Kurnia shares practical Malaysian guidance on preparing neurodivergent children for PPKI classrooms, including self-care readiness and home-school routines. It helps parents feel equipped during school transitions.',
        bm: 'PERMATA Kurnia berkongsi panduan praktikal tempatan bagi menyediakan anak neurodivergen memasuki kelas PPKI, termasuk kemahiran urus diri dan rutin peralihan rumah ke sekolah. Ia membantu ibu bapa melangkah lebih bersedia.',
      },
      relatedBookNumbers: [11, 20, 31],
    },
    {
      id: 'sn-sub-malaysia-kad-oku-school-islamic',
      youtubeId: 'FL-ihrn7fhg',
      pillar: 'islamic',
      title:
        "#tanyaUWA - Bagaimanakah keadaan anak 'Autism' di akhirat? | Ustaz Wadi Annuar",
      channel: 'Ustaz Wadi Annuar',
      durationLabel: '2:37',
      videoLang: 'bm',
      whyItHelps: {
        en: 'Ustaz Wadi Annuar gently answers a tender question Malaysian parents frequently carry about autistic children in the Hereafter. His calm, dignified framing comforts tired hearts navigating assessments and school decisions.',
        bm: 'Ustaz Wadi Annuar menjawab dengan lembut persoalan menyentuh hati yang sering ditanya ibu bapa Malaysia tentang kedudukan anak autisme di akhirat. Huraiannya yang tenang dan berhemah menenteramkan jiwa yang letih mengurus penilaian dan persekolahan.',
      },
      relatedBookNumbers: [36, 37, 45],
    },
  ],
  'malaysia-parent-burnout-stigma': [
    {
      id: 'sn-sub-malaysia-parent-burnout-stigma-science',
      youtubeId: 'kMDoBfqaRkE',
      pillar: 'science',
      title: 'Caregiver Stress in Families of Children with Autism',
      channel: 'SPARK for Autism',
      durationLabel: '58 min',
      videoLang: 'en',
      whyItHelps: {
        en: 'Researchers from SPARK for Autism examine chronic caregiver stress, sleep loss, and emotional load across families raising autistic children. Naming the physiology of burnout reminds parents that needing help is human, not failure.',
        bm: 'Penyelidik dari SPARK for Autism meneliti tekanan kronik penjaga, kurang tidur, dan beban emosi dalam keluarga yang membesarkan anak autisme. Mengenali sifat kelesuan ini mengingatkan ibu bapa bahawa memerlukan bantuan adalah tanda kemanusiaan, bukan kegagalan.',
      },
      relatedBookNumbers: [4, 25, 26],
    },
    {
      id: 'sn-sub-malaysia-parent-burnout-stigma-practice',
      youtubeId: 'ydYAlsWQ4lw',
      pillar: 'practice',
      title: 'WEBINAR UMUM M3: Kesihatan Mental Ibu Bapa Anak-Anak Istimewa',
      channel: 'Medical Mythbusters Malaysia',
      durationLabel: '81 min',
      videoLang: 'bm',
      whyItHelps: {
        en: 'This Malaysian public webinar hosted by Medical Mythbusters Malaysia focuses directly on the mental health of parents raising special needs children. It normalizes seeking professional care, peer community, and healthy boundaries.',
        bm: 'Webinar awam anjuran Medical Mythbusters Malaysia ini memfokuskan secara langsung kepada kesihatan mental ibu bapa anak-anak istimewa. Ia menormalkan keperluan mendapatkan bantuan profesional, sokongan rakan sebaya, dan sempadan diri yang sihat.',
      },
      relatedBookNumbers: [4, 25, 34],
    },
    {
      id: 'sn-sub-malaysia-parent-burnout-stigma-islamic',
      youtubeId: '0a-nULvTUTo',
      pillar: 'islamic',
      title: 'Reward for Looking after Disabled Children - Mufti Menk',
      channel: 'Mufti Menk',
      durationLabel: '3:10',
      videoLang: 'en',
      whyItHelps: {
        en: 'Mufti Menk delivers a concise, deeply uplifting reminder about the honor and vast reward granted to parents who care faithfully for disabled children. It acts as a shield against hurtful stigma and quiet exhaustion.',
        bm: 'Mufti Menk menyampaikan peringatan ringkas yang menguatkan hati tentang kemuliaan dan ganjaran besar bagi ibu bapa yang menjaga anak kurang upaya dengan penuh kasih sayang. Ia menjadi perisai emosi daripada stigma yang menyakitkan.',
      },
      relatedBookNumbers: [36, 40, 48],
    },
  ],
};
