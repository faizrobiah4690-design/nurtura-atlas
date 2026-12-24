import type { AgeStageId, BilingualText, Pillar } from '../../types/parenting';
import type { InsightSpark } from '../insightSparks';
import type { SacredWisdomItem } from '../../types/parenting';
import type { SpecialNeedsConditionId } from '../specialNeeds/types';
import type {
  StudioBrainZoneId,
  StudioNeuroSubView,
  StudioTranslatorCategory,
} from '../videos/studioDeepLabVideos';
import type {
  StudioScenarioId,
  StudioTarbiyahId,
} from '../videos/studioScenarioTarbiyahVideos';
import type { ParentsSubpage, ResetSubView } from '../../utils/router';
import { TOPIC_ART_PATHS, type TopicArtId } from '../topicPosterArt';

export interface TopicInfographicMeta {
  accentWord: BilingualText;
  points: BilingualText[];
  infographicArtSrc: string;
  flagshipPosterSrc?: string;
  scriptSwap?: {
    insteadOf: BilingualText;
    trySaying: BilingualText;
  };
}

const FLAGSHIP = {
  curriculum: '/media/topic-posters/flagship/flagship-kurikulum-7-langkah.jpg',
  compass: '/media/topic-posters/flagship/flagship-kompas-6-fasa-usia.jpg',
  brainZones: '/media/topic-posters/flagship/flagship-4-zon-otak-anak.jpg',
  tarbiyah: '/media/topic-posters/flagship/flagship-roda-7-teras-tarbiyah.jpg',
  crisis: '/media/topic-posters/flagship/flagship-peta-tenang-krisis.jpg',
  library: '/media/topic-posters/flagship/flagship-3-teras-50-buku.jpg',
  parents: '/media/topic-posters/flagship/flagship-pasukan-ibu-ayah.jpg',
  convergence: '/media/topic-posters/flagship/flagship-10-hukum-pertemuan.jpg',
  malaysia: '/media/topic-posters/flagship/flagship-laluan-anak-istimewa-my.jpg',
} as const;

export const FLAGSHIP_POSTER_SRCS = FLAGSHIP;

export function topicArt(id: TopicArtId): string {
  return TOPIC_ART_PATHS[id];
}

// ---------------------------------------------------------------------------
// 7 Curriculum Steps
// ---------------------------------------------------------------------------
export const CURRICULUM_OVERVIEW_TOPIC_META: TopicInfographicMeta = {
  accentWord: { en: 'yourself first', bm: 'diri dahulu' },
  points: [
    {
      en: 'Calm the adult nervous system before correcting behavior.',
      bm: 'Tenangkan sistem saraf diri sebelum menegur anak.',
    },
    {
      en: 'Read brain stage and lagging skills beneath daily storms.',
      bm: 'Baca kematangan otak di sebalik badai emosi harian.',
    },
    {
      en: 'Protect warmth, clear limits, sleep, play, and family dua.',
      bm: 'Jaga kehangatan, sempadan jelas, tidur, main, dan doa.',
    },
  ],
  infographicArtSrc: topicArt('curriculum-01'),
  flagshipPosterSrc: FLAGSHIP.curriculum,
};

export const CURRICULUM_STEP_TOPIC_META: Record<number, TopicInfographicMeta> = {
  1: {
    accentWord: { en: 'Yourself First', bm: 'Diri Anda' },
    points: [
      {
        en: 'Spot tight jaw, raised shoulders, and rushed breathing early.',
        bm: 'Kenali rahang tegang, bahu naik, dan nafas laju awal.',
      },
      {
        en: 'Take one slow double-length exhale before speaking aloud.',
        bm: 'Hembus nafas panjang dua kali ganda sebelum bersuara.',
      },
      {
        en: 'Repair honestly within the hour whenever you snap.',
        bm: 'Baiki hubungan secara jujur dalam sejam jika terlepas marah.',
      },
    ],
    infographicArtSrc: topicArt('curriculum-01'),
    flagshipPosterSrc: FLAGSHIP.curriculum,
  },
  2: {
    accentWord: { en: 'hard time', bm: 'waktu sukar' },
    points: [
      {
        en: 'Pause lectures while survival brain eclipses thinking logic.',
        bm: 'Tangguhkan leteran saat otak cemas menguasai fikiran anak.',
      },
      {
        en: 'Check hunger, tired eyes, sensory noise, and missing skills.',
        bm: 'Semak lapar, mengantuk, bising deria, atau kemahiran belum matang.',
      },
      {
        en: 'Name the big feeling calmly before solving the problem.',
        bm: 'Namakan emosi dengan lembut sebelum mencari penyelesaian.',
      },
    ],
    infographicArtSrc: topicArt('curriculum-02'),
    flagshipPosterSrc: FLAGSHIP.curriculum,
  },
  3: {
    accentWord: { en: 'warmth', bm: 'kehangatan' },
    points: [
      {
        en: 'Give ten phone-free minutes of child-led delight each day.',
        bm: 'Beri sepuluh minit tanpa telefon mengikut pilihan anak.',
      },
      {
        en: 'Greet reunions with soft eyes and warmth before instructions.',
        bm: 'Sambut pertemuan semula dengan senyuman sebelum beri arahan.',
      },
      {
        en: 'Close every evening with calm blessing and tender dua.',
        bm: 'Tutup setiap malam dengan kata restu dan doa lembut.',
      },
    ],
    infographicArtSrc: topicArt('curriculum-03'),
    flagshipPosterSrc: FLAGSHIP.curriculum,
  },
  4: {
    accentWord: { en: 'firmness', bm: 'ketegasan' },
    points: [
      {
        en: 'Walk close and kneel before giving one clear direction.',
        bm: 'Dekati anak dan melutut sebelum beri satu arahan jelas.',
      },
      {
        en: 'Validate the feeling fully while holding the safe limit.',
        bm: 'Iktiraf perasaan anak sambil mengekalkan sempadan selamat.',
      },
      {
        en: 'Offer two dignified choices instead of threats or labels.',
        bm: 'Beri dua pilihan bermaruah berbanding ugutan atau label.',
      },
    ],
    infographicArtSrc: topicArt('curriculum-04'),
    flagshipPosterSrc: FLAGSHIP.curriculum,
  },
  5: {
    accentWord: { en: 'rhythm', bm: 'ritma' },
    points: [
      {
        en: 'Guard a screen-free twenty-minute wind-down before sleep.',
        bm: 'Lindungi dua puluh minit tenang tanpa skrin sebelum tidur.',
      },
      {
        en: 'Rotate half of noisy toys to reduce daily overwhelm.',
        bm: 'Simpan separuh mainan secara bergilir kurangkan serabut.',
      },
      {
        en: 'Protect outdoor green play and real family chores daily.',
        bm: 'Pertahankan masa main luar dan kerja rumah bersama.',
      },
    ],
    infographicArtSrc: topicArt('curriculum-05'),
    flagshipPosterSrc: FLAGSHIP.curriculum,
  },
  6: {
    accentWord: { en: 'effort', bm: 'usaha' },
    points: [
      {
        en: 'Praise strategy and persistence instead of smart labels.',
        bm: 'Puji usaha dan strategi, bukan sekadar label pandai.',
      },
      {
        en: 'Pause before rescuing so children build real competence.',
        bm: 'Tunggu sebentar sebelum menolong agar anak belajar cekap.',
      },
      {
        en: 'Coach each sibling uniquely without public comparison.',
        bm: 'Bimbing setiap adik-beradik tanpa perbandingan terbuka.',
      },
    ],
    infographicArtSrc: topicArt('curriculum-06'),
    flagshipPosterSrc: FLAGSHIP.curriculum,
  },
  7: {
    accentWord: { en: 'mercy', bm: 'rahmah' },
    points: [
      {
        en: 'Introduce Allah as loving and merciful before strict rules.',
        bm: 'Perkenalkan kasih sayang dan rahmah Allah sebelum peraturan.',
      },
      {
        en: 'Live truthfulness, adab, and calm prayer as daily qudwah.',
        bm: 'Hidupkan kejujuran, adab, dan solat sebagai teladan nyata.',
      },
      {
        en: 'Keep honest questions welcome and anchor home in dua.',
        bm: 'Raikan soalan jujur dan jadikan doa sauh keluarga.',
      },
    ],
    infographicArtSrc: topicArt('curriculum-07'),
    flagshipPosterSrc: FLAGSHIP.curriculum,
  },
};

// ---------------------------------------------------------------------------
// 6 Age Stages
// ---------------------------------------------------------------------------
export const AGE_COMPASS_OVERVIEW_TOPIC_META: TopicInfographicMeta = {
  accentWord: { en: 'real stage', bm: 'fasa sebenar' },
  points: [
    {
      en: 'Newborn to toddler: responsive safety and calm co-regulation.',
      bm: 'Bayi hingga anak kecil: rasa selamat dan dakapan tenang.',
    },
    {
      en: 'Early to middle: playful habits, rhythm, and real tasks.',
      bm: 'Prasekolah hingga sekolah: bermain, ritma, dan amanah.',
    },
    {
      en: 'Teen to adult: respectful dialogue, shura, and steady dua.',
      bm: 'Remaja hingga dewasa: dialog hormat, syura, dan doa.',
    },
  ],
  infographicArtSrc: topicArt('stage-early'),
  flagshipPosterSrc: FLAGSHIP.compass,
};

export const AGE_STAGE_TOPIC_META: Record<AgeStageId, TopicInfographicMeta> = {
  newborn: {
    accentWord: { en: 'answered cry', bm: 'dakapan hadir' },
    points: [
      {
        en: 'Responsive holding never spoils a developing newborn brain.',
        bm: 'Menyahut tangisan bayi tidak sesekali memanjakan mereka.',
      },
      {
        en: 'Use skin contact, gentle shush, and soft rhythmic light.',
        bm: 'Guna sentuhan kulit, bunyi lembut, dan cahaya redup.',
      },
      {
        en: 'Share night shifts so both parents protect recovery.',
        bm: 'Gilir tugas malam agar ibu dan ayah kekal bertenaga.',
      },
    ],
    infographicArtSrc: topicArt('stage-newborn'),
    flagshipPosterSrc: FLAGSHIP.compass,
  },
  toddler: {
    accentWord: { en: 'little brakes', bm: 'kawalan kecil' },
    points: [
      {
        en: 'Kneel, name big feelings, and hold safe limits calmly.',
        bm: 'Melutut, namakan emosi, dan pegang sempadan tenang.',
      },
      {
        en: 'Skip long lectures while downstairs emotions run loud.',
        bm: 'Hentikan syarahan panjang ketika emosi sedang meluap.',
      },
      {
        en: 'Offer low shelves and playful choices for growing autonomy.',
        bm: 'Sedia rak rendah dan pilihan ceria untuk latihan berdikari.',
      },
    ],
    infographicArtSrc: topicArt('stage-toddler'),
    flagshipPosterSrc: FLAGSHIP.compass,
  },
  early: {
    accentWord: { en: 'primary engine', bm: 'bengkel utama' },
    points: [
      {
        en: 'Free pretend play builds focus better than early drills.',
        bm: 'Main peranan bebas membina fokus melebihi latih tubi.',
      },
      {
        en: 'Coach sibling empathy and gentle words before shaming.',
        bm: 'Bimbing empati adik-beradik dengan lembut tanpa malu.',
      },
      {
        en: 'Keep daily prayer stories joyful, warm, and pressure-free.',
        bm: 'Sampaikan kisah solat dan iman secara ceria dan tenang.',
      },
    ],
    infographicArtSrc: topicArt('stage-early'),
    flagshipPosterSrc: FLAGSHIP.compass,
  },
  middle: {
    accentWord: { en: 'steady skills', bm: 'kemahiran kukuh' },
    points: [
      {
        en: 'Build sleep, reading, and real household ownership habits.',
        bm: 'Bina tabiat tidur, membaca, dan tugas rumah sebenar.',
      },
      {
        en: 'Open warm puberty and privacy talks before peer myths.',
        bm: 'Mulakan bualan baligh dan privasi sebelum rakan sebaya.',
      },
      {
        en: 'Reward truthful honesty over flawless exam numbers.',
        bm: 'Hargai kejujuran diri melebihi angka peperiksaan semata.',
      },
    ],
    infographicArtSrc: topicArt('stage-middle'),
    flagshipPosterSrc: FLAGSHIP.compass,
  },
  teen: {
    accentWord: { en: 'trusted harbor', bm: 'pelabuhan selamat' },
    points: [
      {
        en: 'Listen seventy percent before offering calm thirty percent advice.',
        bm: 'Dengar tujuh puluh peratus sebelum beri nasihat tenang.',
      },
      {
        en: 'Guard overnight sleep by charging phones outside bedrooms.',
        bm: 'Jaga tidur malam dengan mengecas telefon luar bilik.',
      },
      {
        en: 'Respect growing dignity through dialogue and clear guardrails.',
        bm: 'Hormati maruah remaja melalui dialog dan batas jelas.',
      },
    ],
    infographicArtSrc: topicArt('stage-teen'),
    flagshipPosterSrc: FLAGSHIP.compass,
  },
  adult: {
    accentWord: { en: 'wise consultant', bm: 'penasihat berhikmah' },
    points: [
      {
        en: 'Shift from managing choices to respectful consultation.',
        bm: 'Beralih daripada mengarah kepada musyawarah yang hormat.',
      },
      {
        en: 'Keep home an unconditional harbor through tough seasons.',
        bm: 'Kekalkan rumah sebagai tempat berteduh tanpa syarat.',
      },
      {
        en: 'Support sober character vetting, purpose, and lifelong dua.',
        bm: 'Sokong penilaian akhlak matang, tujuan hidup, dan doa.',
      },
    ],
    infographicArtSrc: topicArt('stage-adult'),
    flagshipPosterSrc: FLAGSHIP.compass,
  },
};

// ---------------------------------------------------------------------------
// 10 Convergence Laws
// ---------------------------------------------------------------------------
export const CONVERGENCE_OVERVIEW_TOPIC_META: TopicInfographicMeta = {
  accentWord: { en: 'ten laws', bm: 'sepuluh hukum' },
  points: [
    {
      en: 'Neuroscience, global practice, and Islamic mercy all agree.',
      bm: 'Neurosains, amalan sejagat, dan rahmah Islam semuanya sepakat.',
    },
    {
      en: 'Regulate first, connect before correcting, hold firm warmth.',
      bm: 'Tenangkan diri, hubung hati, dan pegang sempadan mesra.',
    },
    {
      en: 'Protect play, uniqueness, humble repair, and lifelong dua.',
      bm: 'Lindungi main, keunikan, pembaikan ikhlas, dan doa berterusan.',
    },
  ],
  infographicArtSrc: topicArt('law-01'),
  flagshipPosterSrc: FLAGSHIP.convergence,
};

export const CONVERGENCE_LAW_TOPIC_META: Record<string, TopicInfographicMeta> = {
  'law-01-co-regulation': {
    accentWord: { en: 'Contagious', bm: 'Berjangkit' },
    points: [
      {
        en: 'Children borrow adult nervous system calm before logic.',
        bm: 'Anak meminjam ketenangan saraf dewasa sebelum akal logik.',
      },
      {
        en: 'Lower shoulders and exhale slowly for four calm seconds.',
        bm: 'Turunkan bahu dan hembus nafas tenang empat saat.',
      },
      {
        en: 'Pause, sit, or make wudhu before choosing your words.',
        bm: 'Berhenti, duduk, atau berwuduk sebelum menyusun kata.',
      },
    ],
    infographicArtSrc: topicArt('law-01'),
    flagshipPosterSrc: FLAGSHIP.convergence,
  },
  'law-02-connection-before-correction': {
    accentWord: { en: 'Connection', bm: 'Hubung Hati' },
    points: [
      {
        en: 'Hearts open to guidance only after feeling truly safe.',
        bm: 'Hati terbuka menerima nasihat selepas berasa selamat.',
      },
      {
        en: 'Kneel to eye level and name their feeling first.',
        bm: 'Turun paras mata dan namakan perasaan anak dahulu.',
      },
      {
        en: 'Offer one calm boundary after defensiveness softens.',
        bm: 'Sampaikan sempadan tenang selepas pertahanan emosi reda.',
      },
    ],
    infographicArtSrc: topicArt('law-02'),
    flagshipPosterSrc: FLAGSHIP.convergence,
  },
  'law-03-warmth-and-structure': {
    accentWord: { en: 'Together', bm: 'Beriringan' },
    points: [
      {
        en: 'Harsh fear and anxious permissiveness both weaken resilience.',
        bm: 'Kekerasan dan terlalu longgar kedua-duanya melemahkan jiwa.',
      },
      {
        en: 'State limits in five calm words without raised anger.',
        bm: 'Nyatakan had dalam lima patah kata tanpa nada marah.',
      },
      {
        en: 'Stay warm beside tears while keeping the rule steady.',
        bm: 'Kekal hangat menemani tangisan sambil pegang peraturan.',
      },
    ],
    infographicArtSrc: topicArt('law-03'),
    flagshipPosterSrc: FLAGSHIP.convergence,
  },
  'law-04-qudwah-modeling': {
    accentWord: { en: 'What You Live', bm: 'Anda Hidupkan' },
    points: [
      {
        en: 'Children copy how you speak when tired more than lectures.',
        bm: 'Anak meniru nada saat penat lebih daripada ceramah.',
      },
      {
        en: 'Model gentle speech to your spouse and household elders.',
        bm: 'Tunjukkan tutur kata lembut kepada pasangan dan warga tua.',
      },
      {
        en: 'Put your phone away first during shared family hours.',
        bm: 'Letakkan telefon dahulu ketika waktu bersama keluarga.',
      },
    ],
    infographicArtSrc: topicArt('law-04'),
    flagshipPosterSrc: FLAGSHIP.convergence,
  },
  'law-05-autonomy-and-struggle': {
    accentWord: { en: 'Struggle', bm: 'Berusaha' },
    points: [
      {
        en: 'Over-rescuing steals confidence and healthy problem solving.',
        bm: 'Menolong terlalu cepat merampas keyakinan dan daya usaha.',
      },
      {
        en: 'Count silently to ten before stepping into tricky tasks.',
        bm: 'Kira dalam hati sepuluh saat sebelum campur tangan.',
      },
      {
        en: 'Ask for their plan first before offering your shortcut.',
        bm: 'Tanya rancangan anak dahulu sebelum beri jalan pintas.',
      },
    ],
    infographicArtSrc: topicArt('law-05'),
    flagshipPosterSrc: FLAGSHIP.convergence,
  },
  'law-06-lagging-skills-not-bad-kids': {
    accentWord: { en: 'Beneath', bm: 'Di Sebalik' },
    points: [
      {
        en: 'Tough moments signal overload or skills still under construction.',
        bm: 'Tingkah sukar menandakan sarat emosi atau kemahiran belum cukup.',
      },
      {
        en: 'Replace bad-child labels with curious observation of needs.',
        bm: 'Ganti label negatif dengan pemerhatian keperluan sebenar.',
      },
      {
        en: 'Preserve fitrah dignity while teaching the missing skill.',
        bm: 'Pelihara fitrah anak sambil ajar kemahiran yang tertinggal.',
      },
    ],
    infographicArtSrc: topicArt('law-06'),
    flagshipPosterSrc: FLAGSHIP.convergence,
  },
  'law-07-play-nature-rhythm': {
    accentWord: { en: 'Play, Sleep', bm: 'Mainan, Tidur' },
    points: [
      {
        en: 'Outdoor green play strengthens executive focus naturally.',
        bm: 'Bermain di alam luar menguatkan fokus otak secara semula jadi.',
      },
      {
        en: 'Protect screen-free family meals and steady sleep windows.',
        bm: 'Pertahankan waktu makan tanpa skrin dan tidur teratur.',
      },
      {
        en: 'Unhurried childhood beats packed schedules and flashcards.',
        bm: 'Zaman kanak-kanak tenang mengatasi jadual tergesa-gesa.',
      },
    ],
    infographicArtSrc: topicArt('law-07'),
    flagshipPosterSrc: FLAGSHIP.convergence,
  },
  'law-08-unique-dignity-no-comparison': {
    accentWord: { en: 'Uniqueness', bm: 'Keunikan' },
    points: [
      {
        en: 'Each child carries a distinct pace, temperament, and gift.',
        bm: 'Setiap anak hadir dengan rentak, watak, dan bakat tersendiri.',
      },
      {
        en: 'Sibling comparisons quietly plant rivalry and inner shame.',
        bm: 'Perbandingan adik-beradik menyemai cemburu dan rendah diri.',
      },
      {
        en: 'Notice specific progress in this child alone each week.',
        bm: 'Iktiraf kemajuan khusus anak ini sendiri setiap minggu.',
      },
    ],
    infographicArtSrc: topicArt('law-08'),
    flagshipPosterSrc: FLAGSHIP.convergence,
  },
  'law-09-rupture-and-repair': {
    accentWord: { en: 'Repair', bm: 'Baiki' },
    points: [
      {
        en: 'Fast sincere apologies teach kids conflict never ends love.',
        bm: 'Maaf tulus mengajar anak konflik tidak memutus kasih.',
      },
      {
        en: 'Own your loud voice cleanly without blaming the child.',
        bm: 'Akui suara tinggi sendiri tanpa menyalahkan tingkah anak.',
      },
      {
        en: 'Close hard evenings with reconnection, hug, and calm dua.',
        bm: 'Tutup malam yang tegang dengan pelukan dan doa tenang.',
      },
    ],
    infographicArtSrc: topicArt('law-09'),
    flagshipPosterSrc: FLAGSHIP.convergence,
  },
  'law-10-consultant-and-dua': {
    accentWord: { en: 'Consultant', bm: 'Penasihat' },
    points: [
      {
        en: 'Trade rigid orders for shura as children mature.',
        bm: 'Tukar arahan kaku kepada syura apabila anak membesar.',
      },
      {
        en: 'Ask one open question before handing out your advice.',
        bm: 'Tanya satu soalan terbuka sebelum memberi nasihat.',
      },
      {
        en: 'Name every child specifically inside your daily dua.',
        bm: 'Sebut nama setiap anak secara khusus dalam doa harian.',
      },
    ],
    infographicArtSrc: topicArt('law-10'),
    flagshipPosterSrc: FLAGSHIP.convergence,
  },
};

// ---------------------------------------------------------------------------
// Parents Hub (all, pillars, co-parenting, repair, shura, single-parent tracks)
// ---------------------------------------------------------------------------
export const PARENTS_SUBPAGE_TOPIC_META: Record<
  Exclude<ParentsSubpage, 'single-parent'>,
  TopicInfographicMeta
> = {
  all: {
    accentWord: { en: 'teamwork', bm: 'pasukan' },
    points: [
      {
        en: 'Pair steady fatherly presence with supported maternal peace.',
        bm: 'Padukan kehadiran ayah dan ketenangan jiwa ibu.',
      },
      {
        en: 'Use tag-team relief and weekly shura to stay united.',
        bm: 'Amalkan giliran rehat dan syura mingguan agar sepakat.',
      },
      {
        en: 'Solo households remain whole with boundaries and village.',
        bm: 'Keluarga tunggal kekal utuh dengan batas dan komuniti.',
      },
    ],
    infographicArtSrc: topicArt('parents-pillars'),
    flagshipPosterSrc: FLAGSHIP.parents,
  },
  pillars: {
    accentWord: { en: 'gentle strength', bm: 'kekuatan lembut' },
    points: [
      {
        en: 'Fathers build safety through presence, play, and lived adab.',
        bm: 'Ayah bina rasa selamat melalui hadir, bermain, dan adab.',
      },
      {
        en: 'Mothers anchor peace through warm attunement and real rest.',
        bm: 'Ibu jadi nadi damai melalui kasih hangat dan rehat cukup.',
      },
      {
        en: 'Release perfectionism and measure days by heartfelt warmth.',
        bm: 'Lepaskan kesempurnaan dan ukur hari dengan kemesraan hati.',
      },
    ],
    infographicArtSrc: topicArt('parents-pillars'),
    flagshipPosterSrc: FLAGSHIP.parents,
  },
  'co-parenting': {
    accentWord: { en: 'teammates', bm: 'rakan sepasukan' },
    points: [
      {
        en: 'Back each other up in front of children, debate later.',
        bm: 'Saling menyokong di depan anak, bincang berdua kemudian.',
      },
      {
        en: 'Honor a zero-shame ten-minute tap-out during tough hours.',
        bm: 'Hormati giliran rehat sepuluh minit tanpa rasa bersalah.',
      },
      {
        en: 'Protect a weekly twenty-minute tea talk beyond bills.',
        bm: 'Luangkan dua puluh minit mingguan selain cerita bil.',
      },
    ],
    infographicArtSrc: topicArt('parents-coparenting'),
    flagshipPosterSrc: FLAGSHIP.parents,
  },
  repair: {
    accentWord: { en: 'Sincere repair', bm: 'Maaf tulus' },
    points: [
      {
        en: 'Cool your body first before returning to reconnect.',
        bm: 'Tenangkan badan dahulu sebelum kembali menyambung hati.',
      },
      {
        en: 'Apologize for your harsh tone without blaming the child.',
        bm: 'Mohon maaf atas nada keras tanpa menyalahkan anak.',
      },
      {
        en: 'Listen to how they felt and plan tomorrow together.',
        bm: 'Dengar perasaan anak dan rancang esok bersama-sama.',
      },
    ],
    infographicArtSrc: topicArt('parents-repair'),
    flagshipPosterSrc: FLAGSHIP.parents,
  },
  shura: {
    accentWord: { en: 'family council', bm: 'syura keluarga' },
    points: [
      {
        en: 'Open with gratitude so every heart enters feeling safe.',
        bm: 'Mulakan dengan syukur agar semua hati terasa selamat.',
      },
      {
        en: 'Listen to every child voice before locking weekly plans.',
        bm: 'Dengar suara setiap anak sebelum memuktamadkan pelan.',
      },
      {
        en: 'Seal the fifteen-minute meeting with dua and warm hugs.',
        bm: 'Tutup mesyuarat ringkas dengan doa dan pelukan mesra.',
      },
    ],
    infographicArtSrc: topicArt('parents-shura'),
    flagshipPosterSrc: FLAGSHIP.parents,
  },
};

export const SINGLE_PARENT_TRACK_TOPIC_META: Record<
  'single-mother-son' | 'single-father-daughter' | 'solo-village',
  TopicInfographicMeta
> = {
  'single-mother-son': {
    accentWord: { en: 'Teenage Son', bm: 'Remaja Lelaki' },
    points: [
      {
        en: 'Protect him from adult marital worries and emotional burdens.',
        bm: 'Lindungi anak daripada beban emosi dan urusan dewasa.',
      },
      {
        en: 'Trade nagging for clear trust and practical home duties.',
        bm: 'Ganti leteran dengan kepercayaan dan tugasan rumah jelas.',
      },
      {
        en: 'Weave trustworthy male mentors into his weekly rhythm.',
        bm: 'Libatkan teladan lelaki yang amanah dalam rutin mingguannya.',
      },
    ],
    infographicArtSrc: topicArt('parents-single-mother'),
    flagshipPosterSrc: FLAGSHIP.parents,
  },
  'single-father-daughter': {
    accentWord: { en: 'affirming warmth', bm: 'kehangatan ikhlas' },
    points: [
      {
        en: 'Treat menstruation and health needs calmly without shame.',
        bm: 'Santuni haid dan kesihatan anak dengan tenang tanpa segan.',
      },
      {
        en: 'Affirm her mind and character so she knows true worth.',
        bm: 'Iktiraf akal dan akhlaknya agar dia tahu harga diri.',
      },
      {
        en: 'Pair steady paternal care with trusted female confidantes.',
        bm: 'Gandingkan kasih ayah bersama pembimbing wanita amanah.',
      },
    ],
    infographicArtSrc: topicArt('parents-single-father'),
    flagshipPosterSrc: FLAGSHIP.parents,
  },
  'solo-village': {
    accentWord: { en: 'whole home', bm: 'keluarga utuh' },
    points: [
      {
        en: 'Keep a three-minute solo reset when stress hits red.',
        bm: 'Guna jeda tenang tiga minit bila tenaga hampir habis.',
      },
      {
        en: 'Simplify meals and standards during heavy work weeks.',
        bm: 'Ringkaskan hidangan dan piawaian rumah ketika minggu sibuk.',
      },
      {
        en: 'Name three trusted adults for backup care and check-ins.',
        bm: 'Catat tiga dewasa amanah untuk bantuan dan sokongan.',
      },
    ],
    infographicArtSrc: topicArt('parents-coparenting'),
    flagshipPosterSrc: FLAGSHIP.parents,
  },
};

// ---------------------------------------------------------------------------
// Studio Labs
// ---------------------------------------------------------------------------
export const BRAIN_ZONE_TOPIC_META: Record<
  StudioBrainZoneId,
  TopicInfographicMeta
> = {
  calm: {
    accentWord: { en: 'Green Zone', bm: 'Zon Hijau' },
    points: [
      {
        en: 'Upstairs thinking brain stays connected to emotional heart.',
        bm: 'Otak atas berhubung penuh dengan hati emosi anak.',
      },
      {
        en: 'Use this window for reflection, values, and planning ahead.',
        bm: 'Guna masa ini untuk refleksi, nilai, dan perancangan.',
      },
      {
        en: 'Speak with warmth so learning sinks deep without fear.',
        bm: 'Bercakap mesra agar pengajaran menyerap tanpa rasa takut.',
      },
    ],
    infographicArtSrc: topicArt('studio-brain-calm'),
    flagshipPosterSrc: FLAGSHIP.brainZones,
  },
  spark: {
    accentWord: { en: 'Amber Zone', bm: 'Zon Kuning' },
    points: [
      {
        en: 'Tiredness and hunger are nudging the stress alarm up.',
        bm: 'Letih dan lapar mula menggerakkan penggera stres anak.',
      },
      {
        en: 'Keep cues concrete, short, playful, and gentle in tone.',
        bm: 'Guna isyarat pendek, jelas, ceria, dan lembut nadanya.',
      },
      {
        en: 'Offer water, touch, or one simple breath to reset early.',
        bm: 'Beri air, sentuhan, atau satu nafas tenang lebih awal.',
      },
    ],
    infographicArtSrc: topicArt('studio-brain-calm'),
    flagshipPosterSrc: FLAGSHIP.brainZones,
  },
  flipping: {
    accentWord: { en: 'Orange Zone', bm: 'Zon Jingga' },
    points: [
      {
        en: 'Adrenaline rises and the logical lid lifts away.',
        bm: 'Adrenalin naik dan penutup otak logik mula terangkat.',
      },
      {
        en: 'Stop reasoning now; steady presence reaches deeper than words.',
        bm: 'Hentikan hujah; kehadiran tenang lebih kuat daripada kata.',
      },
      {
        en: 'Guard physical safety and stay calm right beside them.',
        bm: 'Jaga keselamatan fizikal dan kekal tenang di sisi anak.',
      },
    ],
    infographicArtSrc: topicArt('studio-brain-storm'),
    flagshipPosterSrc: FLAGSHIP.brainZones,
  },
  storm: {
    accentWord: { en: 'Red Zone', bm: 'Zon Merah' },
    points: [
      {
        en: 'Survival brain leads fully; lectures sound like danger.',
        bm: 'Otak bertahan menguasai penuh; leteran berbunyi ancaman.',
      },
      {
        en: 'Anchor silence, soft posture, and a safe quiet space.',
        bm: 'Hadirkan diam tenang, postur lembut, dan ruang selamat.',
      },
      {
        en: 'Wait for breath to settle before teaching any lesson.',
        bm: 'Tunggu nafas stabil semula sebelum mula mengajar.',
      },
    ],
    infographicArtSrc: topicArt('studio-brain-storm'),
    flagshipPosterSrc: FLAGSHIP.brainZones,
  },
};

export const SCENARIO_TOPIC_META: Record<
  StudioScenarioId,
  TopicInfographicMeta
> = {
  'toddler-dinner-throw': {
    accentWord: { en: 'matter-of-fact', bm: 'tenang dan jelas' },
    points: [
      {
        en: 'Tired two-year-olds still lack steady motor impulse brakes.',
        bm: 'Anak dua tahun letih belum ada brek impuls yang kukuh.',
      },
      {
        en: 'State the clear food boundary without shouting or shame.',
        bm: 'Nyatakan sempadan makanan tanpa jeritan atau rasa malu.',
      },
      {
        en: 'Invite tiny hands to wipe the spill calmly together.',
        bm: 'Ajak tangan kecil mengelap lantai bersama dengan tenang.',
      },
    ],
    infographicArtSrc: topicArt('studio-scenario'),
  },
  'sibling-hitting': {
    accentWord: { en: 'safe hands', bm: 'tangan selamat' },
    points: [
      {
        en: 'Block the hit firmly while keeping your voice low.',
        bm: 'Halang pukulan tegas sambil kekalkan suara yang rendah.',
      },
      {
        en: 'Separate anger feelings from hurtful actions without labels.',
        bm: 'Asingkan emosi marah daripada perbuatan kasar tanpa melabel.',
      },
      {
        en: 'Check the hurt sibling first, then coach words.',
        bm: 'Tenangkan adik dahulu, kemudian bimbing guna kata.',
      },
    ],
    infographicArtSrc: topicArt('crisis-siblings'),
  },
  'bedtime-stall': {
    accentWord: { en: 'predictable', bm: 'teratur' },
    points: [
      {
        en: 'Stalling often hides craving for one more warm connection.',
        bm: 'Lengahkan tidur kerap menyorok rindu perhatian mesra.',
      },
      {
        en: 'Keep dim light, calm sequence, and gentle final boundary.',
        bm: 'Kekal cahaya redup, rutin tetap, dan sempadan lembut.',
      },
      {
        en: 'Close with one short story, whispered dua, and hug.',
        bm: 'Tutup dengan kisah pendek, doa lembut, dan pelukan.',
      },
    ],
    infographicArtSrc: topicArt('stage-early'),
  },
  'age8-lying': {
    accentWord: { en: 'truth safety', bm: 'ruang jujur' },
    points: [
      {
        en: 'Fear-based interrogation teaches children to hide mistakes.',
        bm: 'Soal siasat menakutkan melatih anak menyorok kesilapan.',
      },
      {
        en: 'Skip trap questions when you already saw what happened.',
        bm: 'Elak soalan perangkap bila anda sudah tahu kejadian.',
      },
      {
        en: 'Reward honest confession and repair the broken thing together.',
        bm: 'Hargai pengakuan jujur dan baiki kerosakan bersama.',
      },
    ],
    infographicArtSrc: topicArt('studio-scenario'),
  },
  'salah-refusal': {
    accentWord: { en: 'warm bridge', bm: 'jambatan mesra' },
    points: [
      {
        en: 'Fear turns prayer into an escape from angry parents.',
        bm: 'Rasa takut menjadikan solat sekadar lari daripada marah.',
      },
      {
        en: 'Invite them beside your mat with gentle shared calm.',
        bm: 'Ajak anak berdiri di sebelah sejadah dengan suasana tenang.',
      },
      {
        en: 'Connect salah to gratitude and Allah’s steady mercy.',
        bm: 'Kaitkan solat dengan syukur dan kasih sayang Allah.',
      },
    ],
    infographicArtSrc: topicArt('pillar-islamic'),
  },
  'teen-slammed-door': {
    accentWord: { en: 'pause first', bm: 'jeda dahulu' },
    points: [
      {
        en: 'Storming in escalates defensiveness and shuts real dialogue.',
        bm: 'Merempuh masuk hanya menaikkan benteng pertahanan remaja.',
      },
      {
        en: 'Let both nervous systems cool before discussing respect.',
        bm: 'Beri masa kedua-dua hati sejuk sebelum berbincang.',
      },
      {
        en: 'Return calmly to hold boundaries while staying deeply connected.',
        bm: 'Kembali tenang pegang sempadan sambil jaga hubungan.',
      },
    ],
    infographicArtSrc: topicArt('crisis-teen-bridge'),
  },
};

export const TARBIYAH_TOPIC_META: Record<StudioTarbiyahId, TopicInfographicMeta> = {
  iman: {
    accentWord: { en: 'love first', bm: 'cinta dahulu' },
    points: [
      {
        en: 'Anchor awe and gratitude in daily life before strict rules.',
        bm: 'Semai takjub dan syukur dalam rutin sebelum peraturan.',
      },
      {
        en: 'Warm parental care shapes how children picture Allah’s mercy.',
        bm: 'Kasih ibu bapa mencorak gambaran rahmah Allah.',
      },
      {
        en: 'Welcome honest teen questions without shaming doubt.',
        bm: 'Raikan soalan jujur remaja tanpa memalukan rasa ingin tahu.',
      },
    ],
    infographicArtSrc: topicArt('studio-tarbiyah'),
    flagshipPosterSrc: FLAGSHIP.tarbiyah,
  },
  akhlaq: {
    accentWord: { en: 'living adab', bm: 'adab hidup' },
    points: [
      {
        en: 'Children absorb parental tone under stress more than lectures.',
        bm: 'Anak menyerap nada stres kita lebih daripada ceramah.',
      },
      {
        en: 'Protect a child’s face and dignity during every correction.',
        bm: 'Jaga air muka dan maruah anak ketika menegur.',
      },
      {
        en: 'Model sincere apologies openly inside the family home.',
        bm: 'Tunjukkan permohonan maaf ikhlas secara terbuka di rumah.',
      },
    ],
    infographicArtSrc: topicArt('studio-tarbiyah'),
    flagshipPosterSrc: FLAGSHIP.tarbiyah,
  },
  jasmani: {
    accentWord: { en: 'amanah', bm: 'amanah' },
    points: [
      {
        en: 'Guard nine to eleven hours of screen-free growing sleep.',
        bm: 'Jaga sembilan ke sebelas jam tidur tanpa skrin.',
      },
      {
        en: 'Make active outdoor sunlight play a daily family anchor.',
        bm: 'Jadikan main luar bercahaya matahari rutin harian.',
      },
      {
        en: 'Serve simple nourishing meals shared calmly at the table.',
        bm: 'Sediakan makanan sihat bersama di meja makan tenang.',
      },
    ],
    infographicArtSrc: topicArt('law-07'),
    flagshipPosterSrc: FLAGSHIP.tarbiyah,
  },
  aqli: {
    accentWord: { en: 'curiosity', bm: 'ingin tahu' },
    points: [
      {
        en: 'Answer sincere why questions with warmth and vivid stories.',
        bm: 'Jawab soalan mengapa dengan mesra dan kisah hidup.',
      },
      {
        en: 'Protect unhurried reading and hands-on tinkering time.',
        bm: 'Pertahankan masa membaca santai dan mencuba sendiri.',
      },
      {
        en: 'Host respectful dinner debates on ethics and real choices.',
        bm: 'Hidupkan diskusi meja makan tentang etika dan kehidupan.',
      },
    ],
    infographicArtSrc: topicArt('pillar-science'),
    flagshipPosterSrc: FLAGSHIP.tarbiyah,
  },
  nafsiyyah: {
    accentWord: { en: 'safe heart', bm: 'jiwa selamat' },
    points: [
      {
        en: 'Guard children from chronic shame, mockery, and favoritism.',
        bm: 'Lindungi anak daripada penghinaan, ejekan, dan pilih kasih.',
      },
      {
        en: 'Treat mistakes as learning data rather than character flaws.',
        bm: 'Jadikan silap sebagai ilmu, bukan bukti anak rosak.',
      },
      {
        en: 'Listen deeply to quiet tears so loneliness loses power.',
        bm: 'Dengar tangisan senyap agar kesunyian tiada ruang.',
      },
    ],
    infographicArtSrc: topicArt('curriculum-03'),
    flagshipPosterSrc: FLAGSHIP.tarbiyah,
  },
  ijtimai: {
    accentWord: { en: 'community', bm: 'berkhidmat' },
    points: [
      {
        en: 'Share real household chores matched gently to each age.',
        bm: 'Agihkan tugas rumah sebenar mengikut usia anak.',
      },
      {
        en: 'Practice greeting elders and sharing food with neighbors.',
        bm: 'Biasakan menyapa warga tua dan berkongsi bersama jiran.',
      },
      {
        en: 'Involve teens in youth service and caring friendships.',
        bm: 'Libatkan remaja dalam khidmat masyarakat dan rakan baik.',
      },
    ],
    infographicArtSrc: topicArt('pillar-practice'),
    flagshipPosterSrc: FLAGSHIP.tarbiyah,
  },
  haya: {
    accentWord: { en: 'dignity', bm: 'maruah' },
    points: [
      {
        en: 'Use accurate body names calmly without disgust or shame.',
        bm: 'Guna nama anggota tepat dengan tenang tanpa jijik.',
      },
      {
        en: 'Teach door-knocking privacy and safe-touch limits early.',
        bm: 'Latih adab ketuk pintu dan had sentuhan selamat awal.',
      },
      {
        en: 'Open puberty and digital modesty talks before peers do.',
        bm: 'Mulakan bualan baligh dan adab digital lebih awal.',
      },
    ],
    infographicArtSrc: topicArt('studio-dignity-modesty'),
    flagshipPosterSrc: FLAGSHIP.tarbiyah,
  },
};

export const TRANSLATOR_CATEGORY_TOPIC_META: Record<
  'all' | StudioTranslatorCategory,
  TopicInfographicMeta
> = {
  all: {
    accentWord: { en: 'one shift', bm: 'satu tukaran' },
    points: [
      {
        en: 'Reactive threats trigger panic; calm phrasing opens listening.',
        bm: 'Ugutan mencetuskan panik; ayat tenang membuka telinga anak.',
      },
      {
        en: 'Swap labels and blame for clear feelings and next steps.',
        bm: 'Tukar label dan salah kepada perasaan serta langkah jelas.',
      },
      {
        en: 'Practice one replacement line daily until it feels natural.',
        bm: 'Latih satu ayat ganti setiap hari hingga sebati.',
      },
    ],
    infographicArtSrc: topicArt('studio-translator'),
  },
  calm: {
    accentWord: { en: 'calm words', bm: 'ayat tenang' },
    points: [
      {
        en: 'Lower volume first so your tone signals emotional safety.',
        bm: 'Rendahkan suara dahulu agar nada membawa rasa selamat.',
      },
      {
        en: 'Explain the brief reason without drowning kids in lectures.',
        bm: 'Terangkan sebab ringkas tanpa leteran panjang.',
      },
      {
        en: 'Replace rushed barking with one clear step-by-step cue.',
        bm: 'Ganti jeritan tergesa dengan isyarat satu langkah jelas.',
      },
    ],
    infographicArtSrc: topicArt('studio-translator'),
  },
  emotions: {
    accentWord: { en: 'feelings', bm: 'perasaan' },
    points: [
      {
        en: 'Never threaten abandonment when a young child cries.',
        bm: 'Jangan sesekali mengugut tinggal ketika anak menangis.',
      },
      {
        en: 'Validate small bumps and disappointments for ten calm seconds.',
        bm: 'Iktiraf sakit kecil dan kecewa sepuluh saat tenang.',
      },
      {
        en: 'Name the storm kindly so recovery arrives twice faster.',
        bm: 'Namakan emosi lembut agar anak pulih lebih pantas.',
      },
    ],
    infographicArtSrc: topicArt('curriculum-03'),
  },
  siblings: {
    accentWord: { en: 'fair care', bm: 'kasih adil' },
    points: [
      {
        en: 'Separate the hitting act from the child’s core worth.',
        bm: 'Asingkan perbuatan memukul daripada harga diri anak.',
      },
      {
        en: 'Avoid forced rushed apologies that train hollow words.',
        bm: 'Elak paksa maaf segera yang melatih kata kosong.',
      },
      {
        en: 'Model gentle repair and coach safer phrases for anger.',
        bm: 'Tunjukkan pembaikan tulus dan ajar ayat marah selamat.',
      },
    ],
    infographicArtSrc: topicArt('crisis-siblings'),
  },
  faith: {
    accentWord: { en: 'mercy', bm: 'rahmah' },
    points: [
      {
        en: 'Root prayer habits in gratitude rather than punishment threats.',
        bm: 'Asaskan tabiat solat atas syukur, bukan ancaman hukuman.',
      },
      {
        en: 'Stand warmly beside them as a loving companion in ibadah.',
        bm: 'Berdiri mesra di sebelah anak sebagai teman ibadah.',
      },
      {
        en: 'Keep faith conversations joyful, patient, and shame-free.',
        bm: 'Pastikan bicara iman ceria, sabar, dan tanpa malu.',
      },
    ],
    infographicArtSrc: topicArt('pillar-islamic'),
  },
  screens: {
    accentWord: { en: 'together', bm: 'bersama' },
    points: [
      {
        en: 'Team up against addictive app design instead of attacking kids.',
        bm: 'Lawan reka bentuk aplikasi bersama, bukan menyerang anak.',
      },
      {
        en: 'Park family phones on shared chargers every evening.',
        bm: 'Letakkan telefon keluarga di pengecas bersama tiap malam.',
      },
      {
        en: 'Swap harsh confiscation for agreed rhythms and real play.',
        bm: 'Ganti rampasan keras dengan ritma sepakat dan main sebenar.',
      },
    ],
    infographicArtSrc: topicArt('studio-translator'),
  },
  teens: {
    accentWord: { en: 'worth', bm: 'harga diri' },
    points: [
      {
        en: 'Decouple unconditional love from exam scores and tuition.',
        bm: 'Pisahkan kasih tanpa syarat daripada markah peperiksaan.',
      },
      {
        en: 'Name adult tiredness honestly without blaming your children.',
        bm: 'Nyatakan penat dewasa secara jujur tanpa menyalahkan anak.',
      },
      {
        en: 'Keep respect mutual so honest confession feels safe.',
        bm: 'Kekalkan hormat dua hala agar kejujuran kekal selamat.',
      },
    ],
    infographicArtSrc: topicArt('crisis-teen-bridge'),
  },
};

export const NEURO_SUBVIEW_TOPIC_META: Record<
  StudioNeuroSubView,
  TopicInfographicMeta
> = {
  conflict: {
    accentWord: { en: 'pause first', bm: 'tunggu reda' },
    points: [
      {
        en: 'Angry brains filter out good intentions inside emotional storms.',
        bm: 'Otak marah menapis keluar niat baik ketika emosi memuncak.',
      },
      {
        en: 'Check sleep, water, and food before debating hard issues.',
        bm: 'Semak tidur, air, dan makan sebelum berdebat isu berat.',
      },
      {
        en: 'Wait for heart rate to drop before final decisions.',
        bm: 'Tunggu degupan jantung reda sebelum membuat keputusan.',
      },
    ],
    infographicArtSrc: topicArt('studio-brain-storm'),
  },
  love: {
    accentWord: { en: 'judgment awake', bm: 'akal sedar' },
    points: [
      {
        en: 'Early infatuation spikes dopamine while dulling critical vetting.',
        bm: 'Lamunan awal lonjak dopamin sambil melemahkan tapisan akal.',
      },
      {
        en: 'Covenant love keeps vetting clear before deep emotional bond.',
        bm: 'Cinta berakad kekal akal jernih sebelum serahan hati.',
      },
      {
        en: 'Oxytocin and mercy mature safely inside trusted commitment.',
        bm: 'Oksitosin dan rahmah matang selamat dalam ikatan sah.',
      },
    ],
    infographicArtSrc: topicArt('studio-love-biology'),
  },
  sexed: {
    accentWord: { en: 'dignity', bm: 'maruah' },
    points: [
      {
        en: 'Teach accurate body names and safe secrets from toddlerhood.',
        bm: 'Ajar nama anggota tepat dan rahsia selamat sejak kecil.',
      },
      {
        en: 'Practice home privacy and knocking before doors open.',
        bm: 'Latih adab privasi rumah dan mengetuk pintu bilik.',
      },
      {
        en: 'Hold calm puberty talks before peers and screens arrive.',
        bm: 'Adakan bualan baligh tenang sebelum rakan dan skrin.',
      },
    ],
    infographicArtSrc: topicArt('studio-dignity-modesty'),
  },
  pioneers: {
    accentWord: { en: 'body budget', bm: 'bajet tubuh' },
    points: [
      {
        en: 'Ten landmark scientists illuminate emotion, bias, and reward.',
        bm: 'Sepuluh tokoh sains menjelaskan emosi, bias, dan ganjaran.',
      },
      {
        en: 'Teen prefrontal brakes continue maturing until age twenty-five.',
        bm: 'Brek korteks prefrontal remaja matang hingga usia dua puluh lima.',
      },
      {
        en: 'Pair smart environment design with warm protective guidance.',
        bm: 'Padukan persekitaran selamat dengan bimbingan penuh kasih.',
      },
    ],
    infographicArtSrc: topicArt('pillar-science'),
  },
};

export const RESET_TOPIC_META: Record<ResetSubView, TopicInfographicMeta> = {
  breath: {
    accentWord: { en: 'longer exhale', bm: 'hembus panjang' },
    points: [
      {
        en: 'Inhale gently for four seconds through a relaxed nose.',
        bm: 'Tarik nafas lembut empat saat melalui hidung tenang.',
      },
      {
        en: 'Exhale slowly for six to eight seconds to slow pulse.',
        bm: 'Hembus perlahan enam ke lapan saat turunkan nadi.',
      },
      {
        en: 'Repeat three rounds before speaking into a noisy room.',
        bm: 'Ulang tiga pusingan sebelum menegur suasana bising.',
      },
    ],
    infographicArtSrc: topicArt('studio-reset-breath'),
  },
  soundscape: {
    accentWord: { en: 'quiet room', bm: 'ruang tenang' },
    points: [
      {
        en: 'Soft rain or breeze lowers sensory load for tired families.',
        bm: 'Bunyi hujan lembut merendahkan beban deria keluarga penat.',
      },
      {
        en: 'Pair gentle ambient audio with dim warm evening lights.',
        bm: 'Padukan audio alam lembut dengan cahaya malam redup.',
      },
      {
        en: 'Model calm stillness beside your child during transition time.',
        bm: 'Tunjukkan diam tenang di sisi anak waktu peralihan.',
      },
    ],
    infographicArtSrc: topicArt('studio-reset-breath'),
  },
};

// ---------------------------------------------------------------------------
// Library Pillars
// ---------------------------------------------------------------------------
export const LIBRARY_PILLAR_TOPIC_META: Record<
  Pillar | 'all',
  TopicInfographicMeta
> = {
  all: {
    accentWord: { en: 'fifty books', bm: 'lima puluh buku' },
    points: [
      {
        en: 'Brain science clarifies capacity, sleep, and emotional flooding.',
        bm: 'Sains otak menjelaskan keupayaan, tidur, dan limpahan emosi.',
      },
      {
        en: 'Global practice delivers calm scripts, play, and autonomy.',
        bm: 'Amalan sejagat beri skrip tenang, main, dan berdikari.',
      },
      {
        en: 'Islamic tarbiyah anchors fitrah, adab, mercy, and dua.',
        bm: 'Tarbiyah Islami memancangkan fitrah, adab, rahmah, dan doa.',
      },
    ],
    infographicArtSrc: topicArt('pillar-science'),
    flagshipPosterSrc: FLAGSHIP.library,
  },
  science: {
    accentWord: { en: 'brain science', bm: 'sains otak' },
    points: [
      {
        en: 'Twenty foundational works on attachment and emotional wiring.',
        bm: 'Dua puluh karya asas tentang ikatan kasih dan otak.',
      },
      {
        en: 'Decode tantrums as nervous system signals, not defiance.',
        bm: 'Baca tantrum sebagai isyarat saraf, bukan niat melawan.',
      },
      {
        en: 'Apply practical scripts built directly on developmental research.',
        bm: 'Amalkan skrip praktikal berasaskan kajian perkembangan.',
      },
    ],
    infographicArtSrc: topicArt('pillar-science'),
    flagshipPosterSrc: FLAGSHIP.library,
  },
  practice: {
    accentWord: { en: 'daily craft', bm: 'amalan harian' },
    points: [
      {
        en: 'Fifteen global guides on play, sleep, order, and grit.',
        bm: 'Lima belas panduan sejagat main, tidur, dan tabah.',
      },
      {
        en: 'Shape peaceful home spaces before correcting small mistakes.',
        bm: 'Susun ruang rumah tenang sebelum menegur silap kecil.',
      },
      {
        en: 'Raise capable helpers through real chores and calm limits.',
        bm: 'Bina anak ringan tulang melalui tugas dan sempadan.',
      },
    ],
    infographicArtSrc: topicArt('pillar-practice'),
    flagshipPosterSrc: FLAGSHIP.library,
  },
  islamic: {
    accentWord: { en: 'timeless mercy', bm: 'rahmah abadi' },
    points: [
      {
        en: 'Fifteen classical and modern works of prophetic upbringing.',
        bm: 'Lima belas karya klasik dan moden didikan Nabawi.',
      },
      {
        en: 'Lead with living qudwah, dignity, and steady gentleness.',
        bm: 'Pimpin dengan qudwah hidup, maruah, dan kelembutan.',
      },
      {
        en: 'Root everyday routines in gratitude, privacy, and dua.',
        bm: 'Asaskan rutin harian dengan syukur, privasi, dan doa.',
      },
    ],
    infographicArtSrc: topicArt('pillar-islamic'),
    flagshipPosterSrc: FLAGSHIP.library,
  },
};

// ---------------------------------------------------------------------------
// Special Needs
// ---------------------------------------------------------------------------
export const SPECIAL_NEEDS_OVERVIEW_TOPIC_META: TopicInfographicMeta = {
  accentWord: { en: 'different wiring', bm: 'pendawaian berbeza' },
  points: [
    {
      en: 'Struggles reflect brain wiring and load, never bad parenting.',
      bm: 'Cabaran ialah pendawaian otak, bukan kegagalan didikan anda.',
    },
    {
      en: 'Early screening and calm scaffolding protect lifelong confidence.',
      bm: 'Saringan awal dan sokongan tenang menjaga keyakinan anak.',
    },
    {
      en: 'Rahmah and tadrij pace worship and learning to capacity.',
      bm: 'Rahmah dan tadrij menyesuaikan ibadah mengikut kemampuan.',
    },
  ],
  infographicArtSrc: topicArt('sn-overview'),
  flagshipPosterSrc: FLAGSHIP.malaysia,
};

export const MALAYSIA_PATHWAY_TOPIC_META: TopicInfographicMeta = {
  accentWord: { en: 'five calm steps', bm: 'lima langkah tenang' },
  points: [
    {
      en: 'Start early at Klinik Kesihatan for screening and referral.',
      bm: 'Mulakan awal di Klinik Kesihatan untuk saringan dan rujukan.',
    },
    {
      en: 'Kad OKU opens healthcare, EMK allowance, and tax relief.',
      bm: 'Kad OKU membuka rawatan, elaun EMK, dan pelepasan cukai.',
    },
    {
      en: 'Pair KPM PPKI or PPI schooling with PDK and NGOs.',
      bm: 'Gandingkan PPKI atau PPI KPM bersama PDK dan NGO.',
    },
  ],
  infographicArtSrc: topicArt('sn-malaysia'),
  flagshipPosterSrc: FLAGSHIP.malaysia,
};

export const SPECIAL_NEEDS_CONDITION_ART: Record<
  SpecialNeedsConditionId,
  string
> = {
  adhd: topicArt('sn-adhd'),
  autism: topicArt('sn-autism'),
  'dyslexia-learning': topicArt('sn-dyslexia'),
  'speech-delay': topicArt('sn-speech'),
  'sensory-spd': topicArt('sn-sensory'),
  'gdd-down-syndrome': topicArt('sn-gdd'),
};

// ---------------------------------------------------------------------------
// Smart Art Mappers for Books, Playbooks, Sparks & Sacred Wisdom
// ---------------------------------------------------------------------------
export function getBookInfographicArtSrc(pillar: Pillar, bookNumber: number): string {
  if (pillar === 'islamic') return topicArt('pillar-islamic');
  if (pillar === 'practice') {
    if (bookNumber === 28) return topicArt('crisis-siblings');
    if (bookNumber === 30 || bookNumber === 35) return topicArt('law-07');
    return topicArt('pillar-practice');
  }
  if (bookNumber === 1 || bookNumber === 2 || bookNumber === 20) {
    return topicArt('studio-brain-storm');
  }
  if (bookNumber === 16 || bookNumber === 18 || bookNumber === 19) {
    return topicArt('stage-early');
  }
  return topicArt('pillar-science');
}

export function getPlaybookInfographicArtSrc(playbookId: string): string {
  switch (playbookId) {
    case 'sibling-rivalry-jealousy':
      return topicArt('crisis-siblings');
    case 'reconnecting-distant-teen':
    case 'muslim-identity-peer-culture':
    case 'academic-pressure-failure':
      return topicArt('crisis-teen-bridge');
    case 'substance-vape-addiction':
    case 'zina-explicit-media-crisis':
    case 'stealing-property-accountability':
    case 'chronic-lying-deception':
    case 'bullying-aggressor-and-victim':
    case 'major-moral-fall-and-taubah':
      return topicArt('crisis-safety-taubah');
    case 'repairing-after-losing-temper':
      return topicArt('parents-repair');
    case 'salah-quran-adab':
      return topicArt('pillar-islamic');
    case 'sleep-exhaustion':
    case 'screens-clutter-overstimulation':
      return topicArt('law-07');
    default:
      return topicArt('crisis-meltdown');
  }
}

export function getSparkInfographicArtSrc(
  category: InsightSpark['category']
): string {
  switch (category) {
    case 'brain':
      return topicArt('studio-brain-calm');
    case 'emotion':
      return topicArt('crisis-meltdown');
    case 'love':
      return topicArt('studio-love-biology');
    case 'discipline':
      return topicArt('curriculum-04');
    case 'tarbiyah':
      return topicArt('pillar-islamic');
  }
}

export function getWisdomInfographicArtSrc(
  category: SacredWisdomItem['category']
): string {
  return category === 'dua'
    ? topicArt('wisdom-dua-rahmah')
    : topicArt('wisdom-quran-nur');
}
