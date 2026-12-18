import type { AgeStageId, BilingualText } from '../types/parenting';
import type { AudioTrack } from '../audio/speechEngine';

export interface BrainStateZone {
  id: 'calm' | 'spark' | 'flipping' | 'storm';
  minStress: number;
  maxStress: number;
  stateName: BilingualText;
  brainLabel: BilingualText;
  canReason: 'yes' | 'caution' | 'no';
  canReasonLabel: BilingualText;
  explanation: BilingualText;
  sunnahParallel: BilingualText;
  insteadOf: BilingualText;
  trySaying: BilingualText;
  bookNumbers: number[];
}

export const BRAIN_STATE_ZONES: BrainStateZone[] = [
  {
    id: 'calm',
    minStress: 0,
    maxStress: 2,
    stateName: {
      en: 'Calm & Connected (Green Zone)',
      bm: 'Tenang & Terhubung (Zon Hijau)',
    },
    brainLabel: {
      en: 'Upstairs Brain Integrated',
      bm: 'Otak Atas Bersepadu Penuh',
    },
    canReason: 'yes',
    canReasonLabel: {
      en: 'Yes: Ready for reflection, dialogue, and learning',
      bm: 'Ya: Bersedia untuk perbincangan, refleksi, dan didikan',
    },
    explanation: {
      en: 'The prefrontal cortex (upstairs brain) is warmly connected to the limbic system. Your child can pause, hear nuance, remember family values, and solve problems alongside you.',
      bm: 'Korteks prefrontal (otak atas) berhubung baik dengan sistem limbik. Anak mampu berhenti sejenak, mendengar teguran berhikmah, mengingati nilai keluarga, dan mencari jalan penyelesaian bersama anda.',
    },
    sunnahParallel: {
      en: 'Like the Prophet SAW guiding young Ibn Abbas during calm rides together, heart-teaching lands deepest in peaceful ordinary moments.',
      bm: 'Sebagaimana Nabi SAW membimbing Ibn Abbas ketika menunggang bersama dalam keadaan tenang, didikan hati paling menyerap ketika suasana damai.',
    },
    insteadOf: {
      en: '"Do not forget what happened yesterday, promise me you will never do it again!"',
      bm: '"Jangan lupa salah semalam itu, janji dengan Ayah tidak buat lagi!"',
    },
    trySaying: {
      en: '"Your mind looks steady right now. What helped you handle that tricky moment earlier, and how shall we plan for tomorrow?"',
      bm: '"Fikiran abang nampak tenang sekarang. Apa yang membantu abang kawal diri tadi, dan bagaimana kita rancang untuk esok?"',
    },
    bookNumbers: [1, 2, 3, 38],
  },
  {
    id: 'spark',
    minStress: 3,
    maxStress: 5,
    stateName: {
      en: 'Rising Sparks (Amber Zone)',
      bm: 'Percikan Awal (Zon Kuning)',
    },
    brainLabel: {
      en: 'Amygdala Alert, Prefrontal Thinning',
      bm: 'Amigdala Mula Peka, Otak Atas Menipis',
    },
    canReason: 'caution',
    canReasonLabel: {
      en: 'Brief cues only: Keep words short, warm, and concrete',
      bm: 'Isyarat ringkas sahaja: Gunakan ayat pendek, lembut, dan jelas',
    },
    explanation: {
      en: 'Fatigue, hunger, or a sharp tone is nudging the stress alarm upward. Long lectures or raised voices now will tip the lid open, whereas humor, touch, or a simple choice pulls them back to safety.',
      bm: 'Rasa penat, lapar, atau nada suara tinggi mula menggerakkan penggera stres. Leteran panjang sekarang akan membuka penutup otak atas, sedangkan sentuhan lembut atau pilihan ringkas membawa mereka kembali selamat.',
    },
    sunnahParallel: {
      en: 'Prophetic gentleness (Rifq) enters early before anger settles: lowering your voice softens the child’s defensive guard.',
      bm: 'Kelembutan Nabawi (Rifq) bertindak awal sebelum marah memuncak: merendahkan nada suara melembutkan benteng pertahanan anak.',
    },
    insteadOf: {
      en: '"Why do I always have to repeat myself five times? Listen to me!"',
      bm: '"Kenapa Ibu kena ulang lima kali benda sama? Dengar cakap Ibu!"',
    },
    trySaying: {
      en: '"I see your body getting frustrated. Take one breath with me. Do you want to finish this step first or drink water first?"',
      bm: '"Ibu nampak badan adik mula penat. Tarik nafas sekali dengan Ibu. Mahu siapkan langkah ini dahulu atau minum air dahulu?"',
    },
    bookNumbers: [1, 6, 13, 20],
  },
  {
    id: 'flipping',
    minStress: 6,
    maxStress: 8,
    stateName: {
      en: 'Lid Flipping (Orange Zone)',
      bm: 'Penutup Otak Terangkat (Zon Jingga)',
    },
    brainLabel: {
      en: 'Downstairs Brain Taking Over',
      bm: 'Otak Bawah Mengambil Alih',
    },
    canReason: 'no',
    canReasonLabel: {
      en: 'Not yet: Co-regulate the nervous system before teaching',
      bm: 'Belum lagi: Tenangkan sistem saraf dahulu sebelum menasihati',
    },
    explanation: {
      en: 'Cortisol and adrenaline are surging. The thinking prefrontal lid has lifted away from the emotional downstairs brain. Logical rules sound like threat; only calm presence and clear physical safety reach them.',
      bm: 'Kortisol dan adrenalin sedang meningkat. Penutup otak pemikir telah terangkat daripada otak emosi bawah. Peraturan logik kedengaran seperti ancaman; hanya kehadiran yang tenang dan keselamatan fizikal mampu menyentuh mereka.',
    },
    sunnahParallel: {
      en: 'The Prophet SAW advised standing to sitting, and sitting to lying down when anger rises, honoring bodily state before speech.',
      bm: 'Nabi SAW menasihati agar duduk jika marah sambil berdiri, dan berbaring jika masih marah, mengutamakan pengawalan tubuh sebelum berbicara.',
    },
    insteadOf: {
      en: '"Look at how unreasonable you are being! Go think about what you did!"',
      bm: '"Tengok perangai tidak masuk akal kamu ini! Pergi fikir kesalahan sendiri!"',
    },
    trySaying: {
      en: '"Your alarm is loud right now and your words feel stuck. I am keeping us safe and staying right here beside you."',
      bm: '"Penggera hati adik sedang kuat sekarang. Ayah jaga keselamatan kita dan Ayah tetap di sini menemani adik."',
    },
    bookNumbers: [1, 2, 20, 26],
  },
  {
    id: 'storm',
    minStress: 9,
    maxStress: 10,
    stateName: {
      en: 'Full Downstairs Storm (Red Zone)',
      bm: 'Badai Otak Bawah Penuh (Zon Merah)',
    },
    brainLabel: {
      en: 'Prefrontal Lid Offline, Survival Mode',
      bm: 'Otak Atas Terputus, Mod Bertahan Hidup',
    },
    canReason: 'no',
    canReasonLabel: {
      en: 'No reasoning possible: Anchor safety, silence, and mercy',
      bm: 'Tiada perbincangan akal: Utamakan keselamatan, diam yang menenangkan, dan rahmah',
    },
    explanation: {
      en: 'Your child is in pure fight, flight, or freeze. Neuroception reads every fast movement or stern question as danger. Your calm, quiet face and grounded posture act as their external prefrontal cortex until the wave crests.',
      bm: 'Anak berada dalam tindak balas lawan, lari, atau kaku sepenuhnya. Sistem saraf membaca setiap pergerakan pantas atau soalan keras sebagai bahaya. Wajah tenang dan postur stabil anda meminjamkan ketenangan otak atas buat mereka sehingga badai reda.',
    },
    sunnahParallel: {
      en: 'Remember "La taghdab" (Do not become angry): guarding your own heart from matching their storm is the highest form of spiritual strength.',
      bm: 'Ingatlah pesan "La taghdab" (Jangan marah): menahan hati daripada membalas badai mereka ialah kekuatan jiwa yang paling tinggi.',
    },
    insteadOf: {
      en: '"If you scream one more second, no dinner, no screen, and wait until Father comes home!"',
      bm: '"Kalau jerit lagi sesaat, tiada makan malam, tiada skrin, tunggu Ayah balik nanti!"',
    },
    trySaying: {
      en: '"You are safe. Nothing bad is happening. I am right here until your body feels steady again."',
      bm: '"Adik selamat. Tiada apa yang buruk akan berlaku. Ibu ada di sini sampai badan adik tenang semula."',
    },
    bookNumbers: [2, 6, 20, 38],
  },
];

export interface ScenarioChoice {
  id: string;
  label: BilingualText;
  parentLine: BilingualText;
  safetyScore: number;
  tone: 'threat' | 'mixed' | 'safety';
  outcomeTitle: BilingualText;
  childInternalReaction: BilingualText;
  scienceLens: { text: BilingualText; bookNumbers: number[] };
  practiceLens: { text: BilingualText; bookNumbers: number[] };
  islamicLens: { text: BilingualText; bookNumbers: number[] };
  repairScript: { words: BilingualText; whyItWorks: BilingualText };
}

export interface ScenarioDilemma {
  id: string;
  stage: AgeStageId;
  stageLabel: BilingualText;
  title: BilingualText;
  context: BilingualText;
  childSignal: BilingualText;
  choices: ScenarioChoice[];
}

export const SCENARIO_DILEMMAS: ScenarioDilemma[] = [
  {
    id: 'toddler-dinner-throw',
    stage: 'toddler',
    stageLabel: { en: 'Toddler (2y)', bm: 'Anak Kecil (2 thn)' },
    title: {
      en: 'Toddler Throws Dinner Bowl onto the Floor',
      bm: 'Anak Kecil Membaling Mangkuk Nasi ke Lantai',
    },
    context: {
      en: 'You spent 45 minutes cooking warm food. Your 2-year-old pushes the bowl off the highchair tray and watches it splatter.',
      bm: 'Anda penat memasak 45 minit. Anak berusia 2 tahun menolak mangkuk nasi dari kerusi makan dan memerhatikannya tumpah ke lantai.',
    },
    childSignal: {
      en: 'Tiredness, full tummy, or sensory curiosity about gravity with weak impulse brakes.',
      bm: 'Keletihan, sudah kenyang, atau ingin tahu tentang graviti dengan brek impuls yang masih lemah.',
    },
    choices: [
      {
        id: 'toddler-harsh',
        label: { en: 'Raise voice & remove from chair harshly', bm: 'Tinggikan suara & angkat kasar dari kerusi' },
        parentLine: {
          en: '"Naughty boy! Look at the mess you made! No more food for you!"',
          bm: '"Budak nakal! Tengok sepah apa awak buat! Tiada makanan lagi untuk awak!"',
        },
        safetyScore: 18,
        tone: 'threat',
        outcomeTitle: { en: 'Threat Spike: Shame & Confusion', bm: 'Lonjakan Ancaman: Rasa Malu & Keliru' },
        childInternalReaction: {
          en: '"Mother is scary right now. My chest feels tight and I do not know how to fix this."',
          bm: '"Ibu nampak menakutkan sekarang. Dada saya sesak dan saya tidak tahu cara membaikinya."',
        },
        scienceLens: {
          text: {
            en: 'A 2-year-old prefrontal cortex cannot inhibit motor impulses reliably when fatigued. Harsh shame triggers cortisol and stops exploratory learning.',
            bm: 'Korteks prefrontal anak 2 tahun belum mampu menahan impuls motor apabila penat. Teguran memalukan mencetuskan kortisol.',
          },
          bookNumbers: [1, 6, 13],
        },
        practiceLens: {
          text: {
            en: 'Montessori and peaceful parenting separate the messy act from the child’s worth, keeping limits matter-of-fact.',
            bm: 'Pendekatan Montessori dan keibubapaan tenang memisahkan perbuatan sepah daripada nilai diri anak.',
          },
          bookNumbers: [26, 31],
        },
        islamicLens: {
          text: {
            en: 'The Prophet SAW never struck or shamed a child over spilled food or small accidents, preserving rahmah and fitrah curiosity.',
            bm: 'Nabi SAW tidak pernah memukul atau memalukan kanak-kanak kerana makanan tumpah, memelihara rahmah.',
          },
          bookNumbers: [38, 48],
        },
        repairScript: {
          words: {
            en: '"Mother got loud and startled you. Food belongs in the bowl. Let us wipe the floor together with this cloth."',
            bm: '"Suara Ibu tinggi tadi sampai adik terkejut. Makanan duduk dalam mangkuk. Mari kita lap lantai sama-sama dengan kain ini."',
          },
          whyItWorks: {
            en: 'Repairs relational safety while still teaching practical responsibility.',
            bm: 'Memulihkan keselamatan hubungan sambil tetap mengajar tanggungjawab praktikal.',
          },
        },
      },
      {
        id: 'toddler-calm',
        label: { en: 'Hold firm boundary + involve in tiny cleanup', bm: 'Pegang sempadan tenang + ajak lap bersama' },
        parentLine: {
          en: '"Food stays on the tray. All done eating? Let us take a damp cloth and wipe one spot together."',
          bm: '"Makanan duduk di atas dulang. Sudah kenyang ya? Mari ambil kain lembap ini dan lap bersama Ayah."',
        },
        safetyScore: 92,
        tone: 'safety',
        outcomeTitle: { en: 'High Safety: Calm Boundary & Agency', bm: 'Keselamatan Tinggi: Sempadan Tenang & Agensi' },
        childInternalReaction: {
          en: '"Father is steady. I learned where food belongs, and I can help make things tidy."',
          bm: '"Ayah tenang. Saya belajar di mana tempat makanan, dan saya boleh bantu mengemas."',
        },
        scienceLens: {
          text: {
            en: 'Calm tone keeps the social engagement system open while clear physical action teaches cause and effect without flooding the amygdala.',
            bm: 'Nada tenang mengekalkan sistem penglibatan sosial terbuka sementara tindakan fizikal mengajar sebab dan akibat.',
          },
          bookNumbers: [1, 13, 20],
        },
        practiceLens: {
          text: {
            en: 'Involving a toddler in wiping with a child-sized cloth builds competence and satisfies their desire for agency (Montessori & Doucleff).',
            bm: 'Mengajak anak mengelap dengan kain kecil membina kecekapan dan memenuhi keperluan autonomi mereka.',
          },
          bookNumbers: [21, 31],
        },
        islamicLens: {
          text: {
            en: 'Respecting nikmah (blessing of food) is taught gently through modeled care and gratitude rather than anger.',
            bm: 'Menghormati nikmat rezeki diajar secara lembut melalui teladan mengemas dan rasa syukur, bukan kemarahan.',
          },
          bookNumbers: [38, 41],
        },
        repairScript: {
          words: {
            en: '"All done! Next time, hand the bowl to Father and say All Done. Thank you for helping wipe."',
            bm: '"Sudah selesai! Lain kali serah mangkuk pada Ayah dan sebut Sudah. Terima kasih tolong lap."',
          },
          whyItWorks: {
            en: 'Replaces throwing with a simple replacement script they can use tomorrow.',
            bm: 'Menggantikan tabiat membaling dengan skrip gantian mudah untuk esok.',
          },
        },
      },
      {
        id: 'toddler-ignore',
        label: { en: 'Laugh nervously & clean everything silently', bm: 'Ketawa kekok & kemas semua seorang diri' },
        parentLine: {
          en: '"Oh dear, never mind, Mother will pick it all up right now while you play."',
          bm: '"Alahai tidak mengapa, Ibu kutip semua sekarang sambil adik main ya."',
        },
        safetyScore: 52,
        tone: 'mixed',
        outcomeTitle: { en: 'Mixed Signal: Warmth Without Structure', bm: 'Isyarat Bercampur: Kasih Tanpa Struktur' },
        childInternalReaction: {
          en: '"Throwing makes things move fast and Mother handles everything. Maybe I will try tossing the cup next."',
          bm: '"Membaling buat Ibu bergerak pantas mengemas. Mungkin saya cuba baling cawan pula lepas ini."',
        },
        scienceLens: {
          text: {
            en: 'Lack of clear boundary cues leaves the toddler’s developing brain unclear on social expectations and cause-effect.',
            bm: 'Ketiadaan sempadan jelas menyebabkan otak anak kurang memahami jangkaan sosial serta sebab dan akibat.',
          },
          bookNumbers: [2, 11],
        },
        practiceLens: {
          text: {
            en: 'French and Adlerian approaches pair warmth with immediate, calm limits so children learn table boundaries early.',
            bm: 'Pendekatan Adlerian dan Perancis menggabungkan kemesraan dengan batas segera yang tenang.',
          },
          bookNumbers: [11, 22],
        },
        islamicLens: {
          text: {
            en: 'Tarbiyah balances mercy (rahmah) with responsibility (amanah), guiding even toddlers toward caring for blessings.',
            bm: 'Tarbiyah menyeimbangkan rahmah dengan amanah, membimbing anak kecil menghargai nikmat.',
          },
          bookNumbers: [36, 40],
        },
        repairScript: {
          words: {
            en: '"Food is a gift from Allah so we keep it on the tray. Come hold the dustpan while Mother sweeps."',
            bm: '"Makanan rezeki daripada Allah, jadi kita jaga di atas dulang. Mari pegang penyodok semasa Ibu sapu."',
          },
          whyItWorks: {
            en: 'Restores gentle participation without harshness.',
            bm: 'Mengembalikan penglibatan lembut tanpa kekasaran.',
          },
        },
      },
    ],
  },
  {
    id: 'sibling-hitting',
    stage: 'early',
    stageLabel: { en: 'Early & Middle (4-7y)', bm: 'Awal & Pertengahan (4-7 thn)' },
    title: {
      en: 'Older Child Hits Younger Sibling Over a Toy',
      bm: 'Abang Memukul Adik Kerana Berebut Mainan',
    },
    context: {
      en: 'Your 7-year-old grabs a Lego build back from the 4-year-old and hits their arm when the younger one refuses to let go.',
      bm: 'Anak berusia 7 tahun merampas binaan Lego daripada adiknya berusia 4 tahun lalu memukul lengan adiknya apabila adik enggan melepaskan.',
    },
    childSignal: {
      en: 'Protectiveness of hard work mixed with jealousy and overwhelmed impulse control.',
      bm: 'Naluri melindungi hasil kerja bercampur rasa cemburu dan kawalan impuls yang tertekan.',
    },
    choices: [
      {
        id: 'sibling-label',
        label: { en: 'Label older child as bully & force immediate apology', bm: 'Label abang pembuli & paksa minta maaf segera' },
        parentLine: {
          en: '"You are the big brother! Why are you always a bully? Say sorry to Adik right now!"',
          bm: '"Awak kan abang! Kenapa selalu jadi pembuli? Minta maaf pada adik sekarang juga!"',
        },
        safetyScore: 20,
        tone: 'threat',
        outcomeTitle: { en: 'Threat Spike: Resentment & Sibling Blame', bm: 'Lonjakan Ancaman: Dendam & Saling Menyalahkan' },
        childInternalReaction: {
          en: '"Nobody ever sees that Adik broke my Lego first. Mother always loves Adik more."',
          bm: '"Tiada siapa nampak adik yang rosakkan Lego saya dulu. Ibu memang sayang adik lebih."',
        },
        scienceLens: {
          text: {
            en: 'Shaming roles lock defensive circuitry and make empathy impossible while adrenaline is high.',
            bm: 'Label memalukan mengunci litar pertahanan dan menghalang empati ketika adrenalin masih tinggi.',
          },
          bookNumbers: [2, 12],
        },
        practiceLens: {
          text: {
            en: 'Faber and Mazlish warn that casting one child as "the bully" intensifies sibling rivalry instead of resolving it.',
            bm: 'Faber dan Mazlish mengingatkan bahawa melabel anak sebagai "pembuli" memarakkan lagi persaingan adik-beradik.',
          },
          bookNumbers: [28, 12],
        },
        islamicLens: {
          text: {
            en: 'Justice (adl) between children requires listening to both sides before judging, honoring the Prophetic command for fairness.',
            bm: 'Keadilan (adl) sesama anak menuntut kita mendengar kedua-dua pihak sebelum menghukum.',
          },
          bookNumbers: [37, 49],
        },
        repairScript: {
          words: {
            en: '"I rushed to judge earlier. Hands are never for hitting, and your hard work matters too. Tell me what happened."',
            bm: '"Ayah terburu-buru menghukum tadi. Tangan tidak boleh memukul, namun usaha abang juga penting. Ceritakan apa yang berlaku."',
          },
          whyItWorks: {
            en: 'Models fairness and restores the older child’s dignity.',
            bm: 'Menunjukkan keadilan dan memulihkan maruah anak sulung.',
          },
        },
      },
      {
        id: 'sibling-coach',
        label: { en: 'Stop hands firmly, tend hurt, then coach both', bm: 'Hentikan tangan dengan tegas, rawat, lalu bimbing kedua-duanya' },
        parentLine: {
          en: '"Stop. Hands are not for hurting. Let us check Adik’s arm first, and Abang, wait on the rug until we hear both sides."',
          bm: '"Berhenti. Tangan bukan untuk menyakiti. Kita periksa lengan adik dahulu, dan abang duduk sebentar di permaidani supaya kita dengar kedua-dua pihak."',
        },
        safetyScore: 94,
        tone: 'safety',
        outcomeTitle: { en: 'High Safety: Justice & Conflict Skill', bm: 'Keselamatan Tinggi: Keadilan & Kemahiran Konflik' },
        childInternalReaction: {
          en: '"Hitting is not allowed, yet my voice will still be heard once everyone is safe."',
          bm: '"Memukul tidak dibenarkan, namun suara saya tetap akan didengari selepas semua selamat."',
        },
        scienceLens: {
          text: {
            en: 'Immediate physical safety calms both nervous systems, opening space for perspective-taking (mindsight) minutes later.',
            bm: 'Keselamatan fizikal segera menenangkan sistem saraf kedua-dua anak sebelum melatih empati beberapa minit kemudian.',
          },
          bookNumbers: [1, 17],
        },
        practiceLens: {
          text: {
            en: 'Neutral mediator coaching (Faber & Mazlish) lets both siblings state needs and invent a workable compromise.',
            bm: 'Bimbingan perantara yang adil memberi ruang kedua-dua anak menyatakan keperluan dan mencari jalan tengah.',
          },
          bookNumbers: [28, 11],
        },
        islamicLens: {
          text: {
            en: 'Balances stopping harm (la darar) with silaturahim and sincere reconciliation rather than forced words.',
            bm: 'Menggabungkan pencegahan mudarat (la darar) dengan silaturahim serta perdamaian yang tulus.',
          },
          bookNumbers: [37, 48],
        },
        repairScript: {
          words: {
            en: '"Abang felt angry when his tower broke, and Adik felt scared when hit. How can Abang protect his Lego and help Adik feel safe?"',
            bm: '"Abang marah bila menara rosak, adik pula takut bila dipukul. Bagaimana abang boleh jaga Lego dan bantu adik rasa selamat?"',
          },
          whyItWorks: {
            en: 'Trains conflict resolution and authentic repair.',
            bm: 'Melatih penyelesaian konflik dan pembaikan hati yang tulen.',
          },
        },
      },
      {
        id: 'sibling-confiscate',
        label: { en: 'Throw the Lego box away from both children', bm: 'Rampas dan sorok kotak Lego daripada kedua-duanya' },
        parentLine: {
          en: '"Since neither of you can share, nobody gets Lego for the whole week!"',
          bm: '"Kalau dua-dua tidak pandai berkongsi, seminggu tiada siapa boleh sentuh Lego!"',
        },
        safetyScore: 42,
        tone: 'mixed',
        outcomeTitle: { en: 'Mixed Outcome: Quiet Room, Unlearned Skill', bm: 'Hasil Bercampur: Bilik Senyap, Kemahiran Tidak Terbina' },
        childInternalReaction: {
          en: '"Now I am even angrier at Adik because he ruined Lego for me too."',
          bm: '"Lagi geram pada adik sebab dia punca saya pun tidak dapat main Lego."',
        },
        scienceLens: {
          text: {
            en: 'Collective punishment shuts down the conflict superficially without building emotional regulation or negotiation circuits.',
            bm: 'Hukuman kolektif menghentikan pertengkaran di permukaan tanpa membina litar rundingan dan kawalan emosi.',
          },
          bookNumbers: [2, 8],
        },
        practiceLens: {
          text: {
            en: 'Taking toys away indefinitely breeds resentment toward the sibling instead of problem-solving ownership.',
            bm: 'Merampas mainan terlalu lama menyuburkan rasa dendam terhadap adik dan bukan tanggungjawab.',
          },
          bookNumbers: [28, 11],
        },
        islamicLens: {
          text: {
            en: 'Individual accountability (each soul carries its own responsibility) avoids punishing an innocent child alongside the mistake.',
            bm: 'Prinsip kebertanggungjawaban individu mengelakkan kita menghukum pihak yang tidak bersalah.',
          },
          bookNumbers: [37, 40],
        },
        repairScript: {
          words: {
            en: '"Let us pause Lego for ten minutes while we cool down, then set up two building zones on the mat."',
            bm: '"Kita rehatkan Lego sepuluh minit untuk sejukkan hati, kemudian kita buat dua kawasan membina di atas tikar."',
          },
          whyItWorks: {
            en: 'Uses a brief cooling pause and clear environmental design.',
            bm: 'Menggunakan jeda penenang yang singkat dan susun atur ruang yang jelas.',
          },
        },
      },
    ],
  },
  {
    id: 'bedtime-stall',
    stage: 'early',
    stageLabel: { en: 'Early Childhood (5y)', bm: 'Awal Kanak-Kanak (5 thn)' },
    title: {
      en: 'The Endless Bedtime Stall',
      bm: 'Drama Mengelak Tidur Setiap Malam',
    },
    context: {
      en: 'It is 9:45 PM. Your 5-year-old comes out of the bedroom a fourth time asking for water, another story, and saying their tummy feels funny.',
      bm: 'Jam sudah 9:45 malam. Anak berusia 5 tahun keluar bilik kali keempat meminta air, satu lagi cerita, dan mengadu perut rasa pelik.',
    },
    childSignal: {
      en: 'Overtired adrenaline mixed with separation anxiety at night.',
      bm: 'Adrenalin akibat terlalu letih bercampur rasa cemas berpisah pada waktu malam.',
    },
    choices: [
      {
        id: 'bedtime-warm-predictable',
        label: { en: 'Predictable check-in ritual + calm anchoring', bm: 'Ritual jenguk berjadual + doa yang menenangkan' },
        parentLine: {
          en: '"Your body needs rest and my job is to keep you safe. Back to bed, one Ayatul Kursi together, and I will peek in quietly in 3 minutes."',
          bm: '"Badan adik perlukan rehat dan tugas Ayah menjaga keselamatan adik. Masuk katil, kita baca Ayat Kursi sekali lagi, dan Ayah jenguk diam-diam dalam 3 minit."',
        },
        safetyScore: 95,
        tone: 'safety',
        outcomeTitle: { en: 'High Safety: Predictable Connection & Sleep Cue', bm: 'Keselamatan Tinggi: Hubungan Terjangka & Isyarat Tidur' },
        childInternalReaction: {
          en: '"Father is coming back to check on me. I am not alone in the dark, so my shoulders can sink into the pillow."',
          bm: '"Ayah akan datang jenguk saya semula. Saya tidak keseorangan dalam gelap, jadi bahu saya boleh berehat."',
        },
        scienceLens: {
          text: {
            en: 'Predictable check-ins lower bedtime cortisol and shift the child from hypervigilance into parasympathetic rest.',
            bm: 'Jengukan yang boleh dijangka menurunkan kortisol waktu tidur dan mengalihkan anak kepada rehat parasimpatetik.',
          },
          bookNumbers: [6, 30],
        },
        practiceLens: {
          text: {
            en: 'Weissbluth and Simplicity Parenting emphasize unwavering calm rhythm and earlier wind-down before overtiredness hits.',
            bm: 'Weissbluth dan Simplicity Parenting menekankan irama malam yang tekal dan tenang sebelum anak terlalu letih.',
          },
          bookNumbers: [24, 30],
        },
        islamicLens: {
          text: {
            en: 'Reciting Mu’awwidhat and Ayatul Kursi together wraps nighttime separation in spiritual security (sakinah).',
            bm: 'Membaca Tiga Qul dan Ayat Kursi bersama membalut perpisahan malam dengan ketenangan rohani (sakinah).',
          },
          bookNumbers: [38, 45],
        },
        repairScript: {
          words: {
            en: '"I know bedtime feels lonely sometimes. Look for my quiet wave in three minutes if you are still awake."',
            bm: '"Ayah tahu waktu tidur kadang terasa sunyi. Tunggu lambaian senyap Ayah tiga minit lagi jika adik masih belum lena."',
          },
          whyItWorks: {
            en: 'Satisfies attachment need without starting another 20-minute debate.',
            bm: 'Memenuhi keperluan ikatan kasih tanpa membuka perdebatan baru.',
          },
        },
      },
      {
        id: 'bedtime-threat',
        label: { en: 'Threaten monsters / darkness or lock door', bm: 'Takutkan dengan hantu / gelap atau ugut kunci pintu' },
        parentLine: {
          en: '"If you step out one more time, I will turn off every light and lock the door! Do not test me!"',
          bm: '"Kalau keluar lagi sekali, Ibu tutup semua lampu dan kunci pintu! Jangan cuba-cuba!"',
        },
        safetyScore: 12,
        tone: 'threat',
        outcomeTitle: { en: 'Severe Threat: Nightmares & Attachment Fear', bm: 'Ancaman Tinggi: Mimpi Buruk & Ketakutan Ikatan Kasih' },
        childInternalReaction: {
          en: '"Nighttime is dangerous and Mother is angry. My heart is racing even faster now."',
          bm: '"Waktu malam sangat berbahaya dan Ibu marah. Jantung saya berdegup lebih laju sekarang."',
        },
        scienceLens: {
          text: {
            en: 'Fear-based threats surge cortisol and adrenaline, which biologically block melatonin and deep sleep onset.',
            bm: 'Ugutan berasaskan ketakutan melonjakkan kortisol dan adrenalin yang secara biologi menyekat hormon tidur.',
          },
          bookNumbers: [1, 6, 30],
        },
        practiceLens: {
          text: {
            en: 'Sleep threats create lasting bedtime anxiety that stretches future nights into harder battles.',
            bm: 'Ugutan waktu tidur mencipta kebimbangan berpanjangan yang menyukarkan malam-malam seterusnya.',
          },
          bookNumbers: [30, 26],
        },
        islamicLens: {
          text: {
            en: 'Islamic pedagogy strictly forbids terrifying children with darkness or imaginary monsters; nights belong to Allah’s protection.',
            bm: 'Pedagogi Islam melarang menakut-nakutkan anak dengan hantu atau gelap; malam ialah ruang perlindungan Allah.',
          },
          bookNumbers: [36, 38],
        },
        repairScript: {
          words: {
            en: '"I am sorry I spoke sharply and frightened you. Allah guards this room and Mother will sit quietly by your bed for two minutes."',
            bm: '"Ibu minta maaf kerana cakap kasar dan menakutkan adik. Allah jaga bilik ini dan Ibu teman duduk diam dua minit."',
          },
          whyItWorks: {
            en: 'Restores night safety and re-anchors trust in Allah and parent.',
            bm: 'Memulihkan rasa selamat waktu malam serta kepercayaan kepada Allah dan ibu bapa.',
          },
        },
      },
      {
        id: 'bedtime-givein',
        label: { en: 'Give in to screen cartoons until exhausted', bm: 'Beri tonton kartun di telefon sehingga tertidur' },
        parentLine: {
          en: '"Fine! Watch two videos on my phone in bed, then you have to sleep."',
          bm: '"Baiklah! Tengok dua video di telefon Ibu atas katil, lepas itu terus tidur."',
        },
        safetyScore: 38,
        tone: 'mixed',
        outcomeTitle: { en: 'False Calm: Melatonin Suppressed', bm: 'Tenang Palsu: Melatonin Terencat' },
        childInternalReaction: {
          en: '"If I stall four times, I get glowing cartoons at night. Now my eyes feel wide awake."',
          bm: '"Kalau saya lengah empat kali, saya dapat kartun waktu malam. Sekarang mata saya makin segar."',
        },
        scienceLens: {
          text: {
            en: 'Blue light and rapid visual stimulation suppress melatonin and worsen next-day emotional dysregulation.',
            bm: 'Cahaya biru skrin dan rangsangan pantas merencatkan melatonin serta memburukkan emosi keesokan hari.',
          },
          bookNumbers: [16, 30],
        },
        practiceLens: {
          text: {
            en: 'Screens at bedtime reinforce stalling habits and erode quiet evening rhythm (Simplicity Parenting).',
            bm: 'Skrin waktu tidur mengukuhkan tabiat melengah dan merosakkan irama malam yang tenang.',
          },
          bookNumbers: [24, 30],
        },
        islamicLens: {
          text: {
            en: 'Protects the eye and heart before sleep so the soul rests with dhikr rather than algorithmic noise.',
            bm: 'Memelihara mata dan hati sebelum tidur agar jiwa beristirehat dengan zikir, bukan gangguan skrin.',
          },
          bookNumbers: [44, 46],
        },
        repairScript: {
          words: {
            en: '"Phones sleep in the living room at night. Come, let us listen to soft rain or a quiet story with lights low."',
            bm: '"Telefon pun tidur di ruang tamu waktu malam. Mari kita dengar bunyi hujan perlahan atau cerita ringkas dalam lampu malap."',
          },
          whyItWorks: {
            en: 'Creates an external rule ("phones sleep outside") that removes personal power struggles.',
            bm: 'Mewujudkan peraturan luaran yang mengurangkan pertengkaran peribadi.',
          },
        },
      },
    ],
  },
  {
    id: 'age8-lying',
    stage: 'middle',
    stageLabel: { en: 'Middle Childhood (8y)', bm: 'Pertengahan (8 thn)' },
    title: {
      en: '8-Year-Old Lies About Breaking a Mug or Finishing Work',
      bm: 'Anak 8 Tahun Berbohong Tentang Cawan Pecah atau Kerja Sekolah',
    },
    context: {
      en: 'You find wet chocolate milk hidden behind the sofa and your 8-year-old insists, "I did not touch it, maybe the cat did!"',
      bm: 'Anda menjumpai air susu coklat tumpah di belakang sofa dan anak berusia 8 tahun berkeras, "Bukan saya buat, mungkin kucing yang tumpahkan!"',
    },
    childSignal: {
      en: 'Fear of disappointing you or getting punished louder than their honesty courage.',
      bm: 'Takut mengecewakan anda atau takut dimarahi lebih besar daripada keberanian bercakap benar.',
    },
    choices: [
      {
        id: 'lying-trap',
        label: { en: 'Interrogate & trap them in the lie', bm: 'Soal siasat & perangkap anak supaya mengaku' },
        parentLine: {
          en: '"We do not even own a cat! Why are you lying to my face? Tell me the truth or lose everything!"',
          bm: '"Rumah kita mana ada kucing! Kenapa menipu depan muka Ayah? Mengaku sekarang atau semua barang kena rampas!"',
        },
        safetyScore: 22,
        tone: 'threat',
        outcomeTitle: { en: 'Threat Spike: Better Liar, Deeper Shame', bm: 'Lonjakan Ancaman: Makin Pandai Menyembunyi, Makin Malu' },
        childInternalReaction: {
          en: '"If I admit mistakes I get crushed. Next time I need to hide evidence better."',
          bm: '"Kalau saya mengaku salah, saya akan dimarahi teruk. Lain kali saya mesti sorok bukti lebih kemas."',
        },
        scienceLens: {
          text: {
            en: 'NurtureShock research shows fear of punishment drives children to lie more defensively, not less.',
            bm: 'Kajian dalam NurtureShock membuktikan ketakutan terhadap hukuman mendorong anak menipu untuk melindungi diri.',
          },
          bookNumbers: [16, 12],
        },
        practiceLens: {
          text: {
            en: 'Positive Discipline advises skipping courtroom interrogation when you already know what happened.',
            bm: 'Disiplin Positif menasihatkan agar tidak membuat soal siasat seperti mahkamah apabila anda sudah tahu hakikatnya.',
          },
          bookNumbers: [11, 34],
        },
        islamicLens: {
          text: {
            en: 'True sidq (truthfulness) grows when parents love honesty more than perfection and celebrate courage to confess.',
            bm: 'Sifat siddiq (benar) subur apabila ibu bapa lebih menghargai kejujuran berbanding kesempurnaan.',
          },
          bookNumbers: [36, 44],
        },
        repairScript: {
          words: {
            en: '"I asked a trap question earlier instead of making it safe to tell me. Mistakes can be cleaned; honesty keeps our trust strong."',
            bm: '"Ayah tanya soalan memerangkap tadi. Kesilapan boleh dibersihkan, tetapi kejujuran menjaga kepercayaan kita."',
          },
          whyItWorks: {
            en: 'Lowers fear so truth becomes safer than hiding.',
            bm: 'Menurunkan rasa takut supaya bercakap benar lebih selamat daripada bersembunyi.',
          },
        },
      },
      {
        id: 'lying-truth-safety',
        label: { en: 'Skip the trap + make truth safe + clean together', bm: 'Elak perangkap + buka ruang jujur + kemas bersama' },
        parentLine: {
          en: '"I see spilled milk behind the sofa. Sometimes we feel scared to admit a spill. If you tell me honestly, I promise I will not yell; let us fix it together."',
          bm: '"Ibu nampak susu tumpah di belakang sofa. Kadang kita takut hendak mengaku sebab bimbang kena marah. Jika berterus terang, Ibu janji tidak menjerit; kita bersihkan sama-sama."',
        },
        safetyScore: 93,
        tone: 'safety',
        outcomeTitle: { en: 'High Safety: Courageous Honesty Built', bm: 'Keselamatan Tinggi: Keberanian Jujur Terbina' },
        childInternalReaction: {
          en: '"Phew, Mother will not explode. I can admit I spilled it and help mop it up."',
          bm: '"Lega, Ibu tidak meletup. Saya boleh mengaku saya yang tumpahkan dan bantu lap."',
        },
        scienceLens: {
          text: {
            en: 'NurtureShock demonstrates that telling children honesty makes you happy, rather than threatening punishment, significantly boosts truth-telling.',
            bm: 'NurtureShock membuktikan memberitahu anak bahawa kejujuran menggembirakan anda jauh lebih meningkatkan sikap jujur berbanding ugutan.',
          },
          bookNumbers: [16, 3],
        },
        practiceLens: {
          text: {
            en: 'Focuses on solutions ("How do we clean milk out of fabric?") rather than humiliation.',
            bm: 'Memberi fokus kepada penyelesaian ("Bagaimana kita cuci susu ini?") berbanding penghinaan.',
          },
          bookNumbers: [11, 12],
        },
        islamicLens: {
          text: {
            en: 'Echoes the Prophetic celebration of truthfulness (sidq) and tawbah: returning to Allah and parents with an open heart.',
            bm: 'Mencerminkan galakan Nabawi terhadap sifat siddiq dan taubat: kembali dengan hati yang jujur.',
          },
          bookNumbers: [38, 44],
        },
        repairScript: {
          words: {
            en: '"Thank you for being brave and telling me the truth. Grab two towels and let us rescue the sofa cushion together."',
            bm: '"Terima kasih kerana berani bercakap benar. Ambil dua tuala dan mari kita selamatkan kusyen sofa sama-sama."',
          },
          whyItWorks: {
            en: 'Rewards truth immediately and pairs confession with tangible repair.',
            bm: 'Menghargai kejujuran serta-merta dan menggandingkannya dengan tindakan membaiki.',
          },
        },
      },
      {
        id: 'lying-lecture',
        label: { en: 'Deliver a 15-minute lecture on hellfire & liars', bm: 'Beri ceramah 15 minit tentang dosa pembohong' },
        parentLine: {
          en: '"Do you know what happens to liars? Sit down for 15 minutes while I explain every sin!"',
          bm: '"Tahukah awak apa balasan orang menipu? Duduk sini 15 minit dengar ceramah tentang dosa berbohong!"',
        },
        safetyScore: 35,
        tone: 'mixed',
        outcomeTitle: { en: 'Overload: Guilt Without Relational Safety', bm: 'Beban Emosi: Rasa Bersalah Tanpa Rasa Selamat' },
        childInternalReaction: {
          en: '"I feel terrified and tuned out after minute two. Allah feels scary right now."',
          bm: '"Saya rasa takut dan fikiran melayang selepas minit kedua. Rasa jauh daripada rahmat Allah."',
        },
        scienceLens: {
          text: {
            en: 'Extended shaming lectures overwhelm working memory and disconnect moral values from warm attachment.',
            bm: 'Ceramah memalukan yang panjang membebankan memori kerja dan memisahkan nilai moral daripada kasih sayang.',
          },
          bookNumbers: [2, 16],
        },
        practiceLens: {
          text: {
            en: 'Brief, grounded accountability followed by repair sticks far better than long moral monologues.',
            bm: 'Kebertanggungjawaban ringkas diikuti pembaikan kekal jauh lebih lama daripada monolog panjang.',
          },
          bookNumbers: [12, 34],
        },
        islamicLens: {
          text: {
            en: 'Ulwan and Al-Ghazali warn against linking Allah primarily to terror over small childhood fears instead of truthful courage and mercy.',
            bm: 'Ulwan dan Al-Ghazali mengingatkan agar tidak menakutkan anak dengan ancaman keras untuk ketakutan kecil.',
          },
          bookNumbers: [36, 46],
        },
        repairScript: {
          words: {
            en: '"Allah loves a truthful heart and is always ready to forgive. Next time tell me straight away and we will fix it."',
            bm: '"Allah menyukai hati yang jujur dan Maha Pengampun. Lain kali beritahu terus dan kita baiki sama-sama."',
          },
          whyItWorks: {
            en: 'Reconnects faith with love, courage, and repair.',
            bm: 'Menghubungkan semula iman dengan kasih sayang, keberanian, dan pembaikan.',
          },
        },
      },
    ],
  },
  {
    id: 'salah-refusal',
    stage: 'middle',
    stageLabel: { en: 'Middle Childhood (10y)', bm: 'Pertengahan (10 thn)' },
    title: {
      en: '10-Year-Old Refuses Maghrib Salah',
      bm: 'Anak 10 Tahun Enggan Solat Maghrib',
    },
    context: {
      en: 'The Maghrib adhan sounds while your 10-year-old is mid-game or tired from school. They groan, "Not now! You always force me!"',
      bm: 'Azan Maghrib berkumandang ketika anak berusia 10 tahun sedang bermain atau penat pulang sekolah. Dia merungut, "Nantilah! Asyik paksa sahaja!"',
    },
    childSignal: {
      en: 'Transition friction and wanting autonomy, not hatred of Allah.',
      bm: 'Kesukaran bertukar aktiviti dan keinginan berautonomi, bukan benci kepada Allah.',
    },
    choices: [
      {
        id: 'salah-force-shame',
        label: { en: 'Snatch controller & yell about being a bad Muslim', bm: 'Rampas alat permainan & tengking tentang iman' },
        parentLine: {
          en: '"What kind of Muslim are you?! Turn that off right now before I break it!"',
          bm: '"Anak jenis apa kamu ini?! Tutup sekarang sebelum Ayah pecahkan!"',
        },
        safetyScore: 15,
        tone: 'threat',
        outcomeTitle: { en: 'Spiritual Wound: Salah Tied to Fear & Anger', bm: 'Luka Rohani: Solat Dikaitkan Dengan Kemarahan' },
        childInternalReaction: {
          en: '"Prayer time means yelling and humiliation. I rush through wudu just to make Father stop."',
          bm: '"Waktu solat bererti tengkingan dan malu. Saya ambil wuduk tergesa-gesa supaya Ayah diam sahaja."',
        },
        scienceLens: {
          text: {
            en: 'Threat responses pair prayer cues with stress hormones, turning spiritual rituals into aversive triggers.',
            bm: 'Tindak balas ancaman mengaitkan waktu ibadah dengan hormon stres sehingga menjadi pencetus negatif.',
          },
          bookNumbers: [6, 20],
        },
        practiceLens: {
          text: {
            en: 'Abrupt transition demands without warning trigger resistance even in cooperative children.',
            bm: 'Arahan peralihan mengejut tanpa amaran awal mencetuskan tentangan walaupun pada anak yang baik.',
          },
          bookNumbers: [12, 26],
        },
        islamicLens: {
          text: {
            en: 'Prophetic wisdom pairs the age-10 firmness with seven years of warm invitation, sweetness, and parent-led jamaah (Suwayd; Ulwan).',
            bm: 'Hikmah Nabawi menggandingkan ketegasan usia 10 tahun dengan tujuh tahun ajakan mesra dan jemaah bersama ibu bapa.',
          },
          bookNumbers: [36, 38, 40],
        },
        repairScript: {
          words: {
            en: '"I raised my voice about Salah when Allah wants it to be our peace. Let us make wudu slowly together and pray side by side."',
            bm: '"Ayah meninggikan suara tentang solat sedangkan Allah jadikannya ketenangan kita. Mari berwuduk perlahan dan solat sebelah-menyebelah."',
          },
          whyItWorks: {
            en: 'Separates parental impatience from the beauty of Salah.',
            bm: 'Memisahkan ketidaksabaran ibu bapa daripada keindahan solat.',
          },
        },
      },
      {
        id: 'salah-warm-bridge',
        label: { en: 'Acknowledge transition + stand beside them in wudu', bm: 'Akui beratnya berhenti + iringi ke tempat wuduk' },
        parentLine: {
          en: '"It is hard to pause mid-match when you are tired. Save your spot; I am standing right here to walk to wudu together and pray Maghrib in 2 minutes."',
          bm: '"Memang berat hendak berhenti tengah seronok bila penat. Simpan dahulu permainan itu; Ayah tunggu di sini untuk kita berjalan berwuduk dan berjemaah Maghrib dalam 2 minit."',
        },
        safetyScore: 93,
        tone: 'safety',
        outcomeTitle: { en: 'High Safety: Gentle Firmness & Warm Jamaah', bm: 'Keselamatan Tinggi: Ketegasan Lembut & Jemaah Mesra' },
        childInternalReaction: {
          en: '"Father understands stopping is hard, yet Salah is non-negotiable and we do it together."',
          bm: '"Ayah faham sukarnya berhenti bermain, tetapi solat tetap keutamaan dan kami lakukannya bersama."',
        },
        scienceLens: {
          text: {
            en: 'Validating transition friction lowers amygdala resistance while clear scaffolding bridges executive function.',
            bm: 'Mengakui kesukaran peralihan menurunkan tentangan amigdala manakala bimbingan jelas membantu fungsi eksekutif.',
          },
          bookNumbers: [1, 14],
        },
        practiceLens: {
          text: {
            en: 'Kindness and firmness together ("save your spot, two minutes") maintains the boundary without power struggle.',
            bm: 'Kelembutan dan ketegasan serentak mengekalkan sempadan tanpa perebutan kuasa.',
          },
          bookNumbers: [11, 21],
        },
        islamicLens: {
          text: {
            en: 'Reflects the Prophetic standard of gentle persistence ("qurratu ayn" - coolness of the eyes in prayer) and shared family jamaah.',
            bm: 'Mencerminkan piawaian Nabawi tentang ketekunan lembut dan kehangatan solat berjemaah keluarga.',
          },
          bookNumbers: [36, 38, 40],
        },
        repairScript: {
          words: {
            en: '"Tomorrow let us set a 5-minute pre-adhan chime so stopping never surprises you. Ready to lead the iqamah?"',
            bm: '"Esok kita pasang peringatan 5 minit sebelum azan supaya tidak terkejut berhenti. Mahu laungkan iqamah hari ini?"',
          },
          whyItWorks: {
            en: 'Gives dignified ownership inside the boundary.',
            bm: 'Memberi rasa pemilikan bermaruah dalam sempadan ibadah.',
          },
        },
      },
      {
        id: 'salah-drop',
        label: { en: 'Give up silently so there is no argument', bm: 'Mengalah dan diam agar tidak bergaduh' },
        parentLine: {
          en: '"Never mind then, I will just pray by myself. Maybe you will feel like it later."',
          bm: '"Tidak mengapalah, Ibu solat seorang diri dahulu. Nanti bila rajin solatlah ya."',
        },
        safetyScore: 44,
        tone: 'mixed',
        outcomeTitle: { en: 'Missed Anchor: Warmth Without Stewardship', bm: 'Teras Terlepas: Mesra Tanpa Kepimpinan' },
        childInternalReaction: {
          en: '"Salah must be optional whenever I feel tired or busy."',
          bm: '"Solat rupanya pilihan sahaja bila saya rasa penat atau sibuk."',
        },
        scienceLens: {
          text: {
            en: 'Consistent external routines are still needed at age 10 to wire lifelong habits.',
            bm: 'Rutin luaran yang konsisten masih diperlukan pada usia 10 tahun untuk membentuk kebiasaan kekal.',
          },
          bookNumbers: [14, 17],
        },
        practiceLens: {
          text: {
            en: 'Withdrawing leadership leaves children carrying adult prioritization alone before they are ready.',
            bm: 'Mengundur diri daripada kepimpinan membiarkan anak mengurus keutamaan besar bersendirian sebelum bersedia.',
          },
          bookNumbers: [11, 21],
        },
        islamicLens: {
          text: {
            en: 'At age 10 the hadith guides parents toward loving, consistent accountability rather than dropping the pillar.',
            bm: 'Pada usia 10 tahun hadis membimbing ibu bapa ke arah ketegasan penuh kasih dan istiqamah, bukan meninggalkannya.',
          },
          bookNumbers: [36, 40, 41],
        },
        repairScript: {
          words: {
            en: '"Prayer is our anchor with Allah, even on tired days. Come stand next to me for two short rakahs after sunnah light."',
            bm: '"Solat ialah tambatan kita dengan Allah walau pada hari penat. Mari berdiri sebelah Ibu untuk solat ringkas bersama."',
          },
          whyItWorks: {
            en: 'Re-establishes stewardship gently.',
            bm: 'Mengembalikan amanah kepimpinan secara lembut.',
          },
        },
      },
    ],
  },
  {
    id: 'teen-slammed-door',
    stage: 'teen',
    stageLabel: { en: 'Teen (15y)', bm: 'Remaja (15 thn)' },
    title: {
      en: '15-Year-Old Slams Bedroom Door Over Screen Boundary',
      bm: 'Remaja 15 Tahun Menghempas Pintu Bilik Kerana Had Skrin',
    },
    context: {
      en: 'You remind your 15-year-old that phones dock in the kitchen at 10:30 PM. They snap, "You treat me like a baby!" and slam their bedroom door.',
      bm: 'Anda mengingatkan anak berusia 15 tahun bahawa telefon diletakkan di dapur pada jam 10:30 malam. Dia membentak, "Ayah layan macam budak kecil!" lalu menghempas pintu bilik.',
    },
    childSignal: {
      en: 'Adolescent hunger for peer belonging and dignity colliding with tired self-regulation.',
      bm: 'Keperluan remaja terhadap rakan sebaya dan maruah diri bertembung dengan keletihan kawalan diri.',
    },
    choices: [
      {
        id: 'teen-storm-in',
        label: { en: 'Burst in immediately demanding respect', bm: 'Buka pintu secara mengejut menuntut hormat' },
        parentLine: {
          en: '"Do not slam doors in my house! Hand over that phone for two weeks right now!"',
          bm: '"Jangan berani hempas pintu rumah Ayah! Serahkan telefon itu dua minggu sekarang!"',
        },
        safetyScore: 16,
        tone: 'threat',
        outcomeTitle: { en: 'Escalation: Secrecy & Relational Wall', bm: 'Eskalasi: Rahsia & Tembok Hubungan' },
        childInternalReaction: {
          en: '"Father only cares about control, never how stressed I am. I will stop sharing anything real."',
          bm: '"Ayah cuma mahu mengawal, bukan faham tekanan saya. Saya tidak akan berkongsi hal sebenar lagi."',
        },
        scienceLens: {
          text: {
            en: 'Adolescent brains experience social exclusion and public humiliation as intense threat, driving secrecy.',
            bm: 'Otak remaja mengalami penghinaan sebagai ancaman hebat yang mendorong sikap berahsia.',
          },
          bookNumbers: [14, 16],
        },
        practiceLens: {
          text: {
            en: 'Power struggles during heat lock teens into rigid defiance instead of self-ownership.',
            bm: 'Perebutan kuasa ketika emosi panas mengunci remaja dalam penentangan.',
          },
          bookNumbers: [9, 33],
        },
        islamicLens: {
          text: {
            en: 'Muslim Teens and Prophetic wisdom warn that harsh policing drives youth toward secret double lives instead of open shura.',
            bm: 'Hikmah Nabawi mengingatkan bahawa kawalan keras mendorong remaja hidup berahsia berbanding syura terbuka.',
          },
          bookNumbers: [43, 50],
        },
        repairScript: {
          words: {
            en: '"I reacted to the door slam instead of talking like adults tomorrow. Let us reset when mornings are calmer."',
            bm: '"Ayah bertindak balas terhadap hempasan pintu tadi. Esok pagi kita berbincang dengan tenang sebagai orang dewasa."',
          },
          whyItWorks: {
            en: 'Disarms the power battle and protects long-term trust.',
            bm: 'Meredakan perang kuasa dan memelihara kepercayaan jangka panjang.',
          },
        },
      },
      {
        id: 'teen-pause-boundary',
        label: { en: 'Pause 15 min, hold calm boundary, invite teen shura tomorrow', bm: 'Beri ruang 15 minit, kekal had tenang, ajak syura esok' },
        parentLine: {
          en: '(Through closed door, calm voice): "I hear you are frustrated, and we do not slam doors. Phones still dock at 10:30 tonight. Tomorrow afternoon let us talk over teh tarik about a fair weekend plan."',
          bm: '(Di luar pintu dengan suara tenang): "Ayah dengar awak tertekan, namun kita tidak hempas pintu. Telefon tetap diletakkan jam 10:30 malam ini. Esok petang kita minum teh dan bincang jadual hujung minggu yang adil."',
        },
        safetyScore: 94,
        tone: 'safety',
        outcomeTitle: { en: 'High Safety: Dignity, Boundary & Shura', bm: 'Keselamatan Tinggi: Maruah, Sempadan & Syura' },
        childInternalReaction: {
          en: '"He did not humiliate me or yell back, yet the boundary stayed firm. Maybe I can negotiate weekends fairly tomorrow."',
          bm: '"Ayah tidak memalukan saya atau menjerit balas, namun had tetap jelas. Mungkin esok saya boleh berbincang dengan adil."',
        },
        scienceLens: {
          text: {
            en: 'A non-anxious adult presence models emotional regulation and engages the teen’s developing prefrontal planning tomorrow.',
            bm: 'Kehadiran dewasa yang tenang mempamerkan pengawalan emosi dan mengaktifkan perancangan otak remaja keesokan harinya.',
          },
          bookNumbers: [3, 14],
        },
        practiceLens: {
          text: {
            en: 'Stixrud & Johnson ("The Self-Driven Child") and Ross Greene show collaborative problem-solving works far better with teens than coercion.',
            bm: 'Stixrud & Johnson serta Ross Greene membuktikan penyelesaian kolaboratif jauh lebih berkesan dengan remaja.',
          },
          bookNumbers: [9, 14, 33],
        },
        islamicLens: {
          text: {
            en: 'Treats the 15-year-old with emerging adult dignity (ya ibni / ya binti) and prophetic consultation (shura).',
            bm: 'Melayan remaja 15 tahun dengan maruah dewasa muda (ya ibni / ya binti) dan semangat syura Nabawi.',
          },
          bookNumbers: [43, 49, 50],
        },
        repairScript: {
          words: {
            en: '"Last night was rough for both of us. Tell me what felt unfair about 10:30, and let us design a sleep and phone routine we both respect."',
            bm: '"Malam tadi tegang untuk kita berdua. Ceritakan apa yang terasa kurang adil tentang jam 10:30, dan mari kita susun rutin tidur serta telefon yang kita hormati bersama."',
          },
          whyItWorks: {
            en: 'Invites ownership without surrendering sleep health.',
            bm: 'Mengundang rasa tanggungjawab tanpa menggadaikan kesihatan tidur.',
          },
        },
      },
      {
        id: 'teen-silent-treatment',
        label: { en: 'Give cold shoulder for two days to teach a lesson', bm: 'Beri layanan dingin dua hari sebagai pengajaran' },
        parentLine: {
          en: '(Walks away silently and ignores the teen at breakfast next morning.)',
          bm: '(Berlalu pergi dan tidak bertegur sapa ketika sarapan keesokan paginya.)',
        },
        safetyScore: 25,
        tone: 'threat',
        outcomeTitle: { en: 'Emotional Withdrawal: Attachment Strain', bm: 'Penarikan Kasih: Kerenggangan Ikatan Kasih' },
        childInternalReaction: {
          en: '"Love in this house disappears whenever I mess up."',
          bm: '"Kasih sayang di rumah ini hilang setiap kali saya buat silap."',
        },
        scienceLens: {
          text: {
            en: 'Parental silent treatment activates attachment alarm and undermines emotional security.',
            bm: 'Layanan dingin ibu bapa mengaktifkan penggera perpisahan dan menggugat keselamatan emosi.',
          },
          bookNumbers: [3, 4],
        },
        practiceLens: {
          text: {
            en: 'Love withdrawal teaches passive-aggression rather than healthy conflict repair.',
            bm: 'Menarik diri secara dingin mengajar sikap pasif-agresif dan bukannya pembaikan konflik yang sihat.',
          },
          bookNumbers: [25, 26],
        },
        islamicLens: {
          text: {
            en: 'Islamic ethics discourage severing warm speech beyond necessity; greeting with salam reopens mercy.',
            bm: 'Adab Islam mencegah memutus sapaan mesra berpanjangan; memberi salam membuka semula pintu rahmah.',
          },
          bookNumbers: [48, 50],
        },
        repairScript: {
          words: {
            en: '"Assalamualaikum. Even when we disagree about phones, you never lose my care. Want breakfast before we talk later?"',
            bm: '"Assalamualaikum. Walaupun kita berbeza pandangan tentang telefon, kasih Ayah tidak pernah berkurang. Mahu sarapan sebelum kita berbual petang nanti?"',
          },
          whyItWorks: {
            en: 'Separates relational warmth from behavioral boundaries.',
            bm: 'Memisahkan kehangatan kasih sayang daripada had tingkah laku.',
          },
        },
      },
    ],
  },
];

export interface TarbiyahWedge {
  id: 'iman' | 'akhlaq' | 'jasmani' | 'aqli' | 'nafsiyyah' | 'ijtimai' | 'haya';
  name: BilingualText;
  arabicTerm: string;
  shortLabel: BilingualText;
  pillarColorVar: string;
  essence: BilingualText;
  propheticAnchor: BilingualText;
  scienceParallel: BilingualText;
  bookNumbers: number[];
  stageActions: Record<AgeStageId, BilingualText>;
}

export const TARBIYAH_WEDGES: TarbiyahWedge[] = [
  {
    id: 'iman',
    name: { en: 'Faith & Loving Allah (Imaniyah)', bm: 'Pendidikan Iman (Imaniyah)' },
    arabicTerm: 'التربية الإيمانية',
    shortLabel: { en: 'Iman', bm: 'Iman' },
    pillarColorVar: 'var(--pillar-islamic)',
    essence: {
      en: 'Rooting the child’s heart in awe, gratitude, and loving connection to Allah and His Messenger before fear-based rules.',
      bm: 'Menautkan hati anak dengan rasa takjub, syukur, dan cinta kepada Allah dan Rasul-Nya sebelum peraturan berasaskan takut.',
    },
    propheticAnchor: {
      en: 'Teaching young companions short living phrases ("Guard Allah and He will guard you") tied to real daily moments.',
      bm: 'Mengajar sahabat muda ungkapan hidup ("Peliharalah Allah, nescaya Allah memeliharamu") dalam detik harian.',
    },
    scienceParallel: {
      en: 'A warm, secure parent attachment builds the emotional template through which a child later imagines Allah’s mercy.',
      bm: 'Ikatan kasih ibu bapa yang hangat membina acuan emosi bagaimana anak kelak menghayati rahmah Allah.',
    },
    bookNumbers: [36, 39, 44],
    stageActions: {
      newborn: { en: 'Whisper adhan/iqamah gently, recite soft Quran during night feeds, and bathe daily care in Bismillah.', bm: 'Bisikkan azan/iqamah lembut, alunkan bacaan al-Quran tenang ketika menyusu malam, dan mulakan dengan Bismillah.' },
      toddler: { en: 'Point at rain, cats, and mangoes saying "SubhanAllah, Allah made this for us!" rather than abstract theology.', bm: 'Tunjuk hujan, kucing, dan mangga sambil menyebut "SubhanAllah, Allah cipta untuk kita!" berbanding teori berat.' },
      early: { en: 'Build joyful 2-minute bedtime dua gratitude ("Thank You Allah for...") and short Seerah stories of mercy.', bm: 'Bina doa syukur 2 minit sebelum tidur dan kisah pendek Sirah penuh kasih sayang.' },
      middle: { en: 'Pray Maghrib/Isya side by side, explain why we pray, and keep Quran time warm without harsh drills.', bm: 'Solat berjemaah sebelah-menyebelah, terangkan makna solat, dan jadikan masa al-Quran mesra tanpa deraan.' },
      teen: { en: 'Welcome honest questions about doubt, purpose, and modern culture; invite reflection rather than forced lectures.', bm: 'Raikan soalan jujur tentang keraguan, tujuan hidup, dan budaya moden secara dialog terbuka.' },
      adult: { en: 'Step into spiritual brotherhood/sisterhood: share dua, respect their independent ibadah, and advise with wisdom.', bm: 'Melangkah ke persaudaraan iman: saling mendoakan, hormati ibadah kendiri mereka, dan nasihati berhikmah.' },
    },
  },
  {
    id: 'akhlaq',
    name: { en: 'Moral Character & Adab (Khuluqiyah)', bm: 'Pendidikan Akhlak (Khuluqiyah)' },
    arabicTerm: 'التربية الخلقية',
    shortLabel: { en: 'Akhlaq', bm: 'Akhlak' },
    pillarColorVar: 'var(--accent-primary)',
    essence: {
      en: 'Cultivating truthfulness, mercy, humility, and restraint of the tongue primarily through parental example (qudwah).',
      bm: 'Memupuk kejujuran, rahmah, tawaduk, dan adab lisan terutamanya melalui teladan hidup ibu bapa (qudwah).',
    },
    propheticAnchor: {
      en: 'The Prophet SAW never humiliated children in public and repaired misunderstandings with dignity and grace.',
      bm: 'Nabi SAW tidak pernah menjatuhkan maruah kanak-kanak di khalayak dan membetulkan kesilapan dengan penuh adab.',
    },
    scienceParallel: {
      en: 'Mirror neurons and social learning mean children copy how Parents speak under stress far more than posted rules.',
      bm: 'Neuron cerminan menyebabkan anak meniru cara Ibu dan Ayah bercakap ketika tertekan jauh lebih kuat daripada peraturan.',
    },
    bookNumbers: [36, 38, 48],
    stageActions: {
      newborn: { en: 'Guard tone between spouses at home; a baby’s nervous system already absorbs household peace or tension.', bm: 'Pelihara nada suara sesama pasangan; sistem saraf bayi sudah menyerap ketenangan atau ketegangan rumah.' },
      toddler: { en: 'Model "please", "thank you", and gentle touch ("gentle hands") directly on pets, toys, and siblings.', bm: 'Tunjukkan "tolong", "terima kasih", dan sentuhan lembut secara langsung pada mainan dan adik-beradik.' },
      early: { en: 'Practice sincere apologies ("I yelled, I am sorry") so your child sees humility as normal family strength.', bm: 'Amalkan permohonan maaf tulus ("Ayah terjerit tadi, Ayah minta maaf") supaya anak melihat tawaduk sebagai kekuatan.' },
      middle: { en: 'Reward truthful confession over perfection and teach neighborly kindness (greeting elders, sharing kuih).', bm: 'Hargai pengakuan jujur melebihi kesempurnaan dan latih adab berjiran seperti menyapa warga berusia dan berkongsi makanan.' },
      teen: { en: 'Discuss digital integrity, speech online, keeping promises, and standing up kindly for younger peers.', bm: 'Bincangkan integriti digital, adab komen dalam talian, menepati janji, dan membela rakan yang lemah.' },
      adult: { en: 'Honor their conscience in career, marriage, and finances while staying a trusted moral sounding board.', bm: 'Hormati pertimbangan moral mereka dalam kerjaya, perkahwinan, dan kewangan sebagai penasihat yang dipercayai.' },
    },
  },
  {
    id: 'jasmani',
    name: { en: 'Physical Vitality (Jismiyah)', bm: 'Pendidikan Jasmani (Jismiyah)' },
    arabicTerm: 'التربية الجسمية',
    shortLabel: { en: 'Jasmani', bm: 'Jasmani' },
    pillarColorVar: 'var(--pillar-practice)',
    essence: {
      en: 'Treating sleep, lawful nourishing food, sunlight, and vigorous outdoor play as sacred trust (amanah) over the body.',
      bm: 'Menjaga tidur, pemakanan halal lagi baik, cahaya matahari, dan permainan luar sebagai amanah ke atas tubuh.',
    },
    propheticAnchor: {
      en: 'Prophetic encouragement of swimming, archery, running races, and wholesome moderation in eating and resting.',
      bm: 'Galakan Nabawi terhadap aktiviti berenang, memanah, berlari, dan kesederhanaan dalam makan serta rehat.',
    },
    scienceParallel: {
      en: 'Movement, green outdoor play, and adequate sleep directly grow prefrontal executive function and regulate cortisol.',
      bm: 'Pergerakan fizikal, permainan alam luar, dan tidur mencukupi menguatkan fungsi eksekutif otak dan menstabilkan kortisol.',
    },
    bookNumbers: [36, 30, 35],
    stageActions: {
      newborn: { en: 'Protect daytime feeds, safe sleep rhythms, gentle tummy time, and calming skin-to-skin holding.', bm: 'Jaga jadual penyusuan, tidur selamat, masa meniarap lembut, dan dakapan kulit ke kulit.' },
      toddler: { en: 'Daily bare-foot grass or park time, climbing, and predictable naps before overtired meltdowns hit.', bm: 'Masa harian di taman atau rumput, memanjat selamat, dan tidur siang teratur sebelum mengamuk letih.' },
      early: { en: '45+ minutes of active outdoor play daily and simple whole foods (tayyib) together at the table.', bm: '45+ minit bermain aktif di luar rumah setiap hari serta makanan berkhasiat bersama di meja makan.' },
      middle: { en: 'Encourage team sports, cycling, swimming, or martial arts while guarding 9 to 11 hours of screen-free sleep.', bm: 'Galakkan sukan, berbasikal, renang, atau seni bela diri di samping menjaga 9 hingga 11 jam tidur tanpa skrin.' },
      teen: { en: 'Protect teen circadian rhythm (avoid late-night phone scrolling) and join physical challenges together.', bm: 'Lindungi jam biologi remaja daripada skrin larut malam dan sertai aktiviti kecergasan bersama.' },
      adult: { en: 'Encourage lifelong health stewardship, balanced work rest, and remembering the body has a right over us.', bm: 'Galakkan penjagaan kesihatan sepanjang hayat, keseimbangan rehat kerja, dan hak tubuh.' },
    },
  },
  {
    id: 'aqli',
    name: { en: 'Intellectual Curiosity (Aqliyah)', bm: 'Pendidikan Akal (Aqliyah)' },
    arabicTerm: 'التربية العقلية',
    shortLabel: { en: 'Aqli', bm: 'Aqli' },
    pillarColorVar: 'var(--pillar-science)',
    essence: {
      en: 'Nurturing awe-filled questioning, reading, reflection (tafakkur), and sound discernment rather than rote anxiety.',
      bm: 'Memupuk sifat ingin tahu, minat membaca, tafakkur, dan kebijaksanaan berfikir berbanding hafalan tertekan.',
    },
    propheticAnchor: {
      en: 'The Prophet SAW welcomed sincere questions ("Why?" and "How?") and taught through vivid parables and dialogue.',
      bm: 'Nabi SAW meraikan persoalan ikhlas dan mendidik melalui perumpamaan hidup serta dialog dua hala.',
    },
    scienceParallel: {
      en: 'Intrinsic curiosity and play-based exploration wire deeper neural pathways than premature flashcards or test panic.',
      bm: 'Rasa ingin tahu dalaman dan pembelajaran melalui bermain membina litar saraf jauh lebih kukuh berbanding tekanan peperiksaan awal.',
    },
    bookNumbers: [36, 17, 18, 34],
    stageActions: {
      newborn: { en: 'Narrate daily life gently ("Here comes warm water!"), sing lullabies, and respond to baby coos.', bm: 'Ceritakan rutin harian dengan lembut, alunkan zikir tiduran, dan balas setiap bunyi bayi.' },
      toddler: { en: 'Read picture books slowly, answer "What is that?" joyfully, and let them pour, sort, and explore safely.', bm: 'Baca buku bergambar perlahan-lahan, jawab soalan dengan ceria, dan biar mereka menuang serta menyusun.' },
      early: { en: 'Ask open curiosity questions ("Why do you think the leaf floats?") instead of rushing academic worksheets.', bm: 'Ajukan soalan terbuka ("Mengapa daun ini terapung?") daripada terburu-buru lembaran kerja.' },
      middle: { en: 'Protect unhurried reading time, let them struggle constructively on homework, and discuss real-world causes.', bm: 'Jaga masa membaca santai, beri ruang mencuba kerja rumah sendiri, dan bincang sebab-akibat dunia sebenar.' },
      teen: { en: 'Hold rich dinner debates on history, technology, ethics, and career paths without shutting down curiosity.', bm: 'Adakan perbincangan meja makan tentang sejarah, teknologi, etika, dan haluan kerjaya tanpa mematikan minat.' },
      adult: { en: 'Celebrate lifelong learning, seeking beneficial knowledge (ilm nafi’), and wise decision-making.', bm: 'Raikan pembelajaran sepanjang hayat, mencari ilmu bermanfaat, dan kebijaksanaan membuat keputusan.' },
    },
  },
  {
    id: 'nafsiyyah',
    name: { en: 'Psychological Security (Nafsiyah)', bm: 'Pendidikan Kejiwaan (Nafsiyah)' },
    arabicTerm: 'التربية النفسية',
    shortLabel: { en: 'Nafsiyyah', bm: 'Nafsiyyah' },
    pillarColorVar: 'var(--pillar-science)',
    essence: {
      en: 'Guarding the child’s heart from chronic humiliation, favoritism, and fear so courage and emotional wholeness grow.',
      bm: 'Memelihara jiwa anak daripada penghinaan, pilih kasih, dan ketakutan melampau supaya keberanian dan jiwa sejahtera tumbuh.',
    },
    propheticAnchor: {
      en: 'Ulwan cites Prophetic warmth: kissing children, greeting them first, and cheering the shy or grieving child.',
      bm: 'Ulwan menukilkan kehangatan Nabawi: mencium anak, memberi salam dahulu, dan memujuk anak yang pemalu atau bersedih.',
    },
    scienceParallel: {
      en: 'Co-regulation and emotional validation calm the amygdala and build lifelong resilience against anxiety.',
      bm: 'Menenangkan bersama dan mengakui perasaan anak meredakan amigdala serta membina daya tahan sepanjang hayat.',
    },
    bookNumbers: [36, 3, 7, 20],
    stageActions: {
      newborn: { en: 'Answer cries reliably; responsive holding wires basic trust that the world and caregivers are safe.', bm: 'Sahut tangisan dengan penuh responsif; dakapan awal menanam keyakinan asas bahawa dunia ini selamat.' },
      toddler: { en: 'Name big feelings ("You feel mad the block fell") and stay nearby during storms without mocking tears.', bm: 'Namakan emosi besar dan temani semasa badai perasaan tanpa mengejek tangisan.' },
      early: { en: 'Never compare siblings publicly; affirm each child’s distinct temperament and steady effort.', bm: 'Jangan sesekali membandingkan adik-beradik di depan orang; iktiraf sifat unik dan usaha setiap anak.' },
      middle: { en: 'Create a shame-free check-in after mistakes so failure becomes data, not proof they are "bad".', bm: 'Wujudkan semakan tanpa rasa malu selepas kesilapan agar kegagalan menjadi pengajaran.' },
      teen: { en: 'Listen 70% before advising 30%, guarding them from perfectionism and silent isolation.', bm: 'Dengar 70% sebelum menasihati 30%, melindungi remaja daripada perfeksionisme dan kesunyian.' },
      adult: { en: 'Keep home a harbor of unconditional mercy where adult children can bring grief and tough choices safely.', bm: 'Kekalkan rumah sebagai pelabuhan rahmah tempat anak dewasa boleh berkongsi duka dan pilihan sukar dengan selamat.' },
    },
  },
  {
    id: 'ijtimai',
    name: { en: 'Social Mercy & Ummah (Ijtima’iyah)', bm: 'Pendidikan Sosial (Ijtima’iyah)' },
    arabicTerm: 'التربية الاجتماعية',
    shortLabel: { en: 'Ijtima’i', bm: 'Ijtima’i' },
    pillarColorVar: 'var(--pillar-practice)',
    essence: {
      en: 'Raising children who contribute to household chores, care for elders and neighbors, and serve the wider community.',
      bm: 'Membesarkan anak yang ringan tulang membantu kerja rumah, menyantuni warga berusia dan jiran, serta berkhidmat kepada masyarakat.',
    },
    propheticAnchor: {
      en: 'Training children in visiting the sick, sharing food with neighbors, hospitality, and fair play.',
      bm: 'Melatih anak menziarahi orang sakit, berkongsi juadah dengan jiran, memuliakan tetamu, dan berlaku adil.',
    },
    scienceParallel: {
      en: 'Doucleff ("Hunt, Gather, Parent") shows real family contribution builds deep belonging and executive competence.',
      bm: 'Doucleff menunjukkan penglibatan tugasan sebenar keluarga membina rasa kekitaan dan kecekapan diri.',
    },
    bookNumbers: [36, 21, 48],
    stageActions: {
      newborn: { en: 'Welcome grandparents, relatives, and community dua warmly while guarding baby’s rest limits.', bm: 'Raikan kasih sayang datuk nenek dan doa komuniti sambil tetap menjaga had rehat bayi.' },
      toddler: { en: 'Hand a spoon to set the table, drop laundry in the basket, and wave salam to neighbors.', bm: 'Beri peluang meletak sudu di meja, memasukkan baju ke bakul, dan melambai salam kepada jiran.' },
      early: { en: 'Carry a small plate of kuih to the neighbor together and practice taking turns kindly.', bm: 'Hantar sepinggan kuih ke rumah jiran bersama-sama dan berlatih bergilir dengan baik.' },
      middle: { en: 'Own real household roles (sweeping, dishes, caring for younger siblings) and help pack charity boxes.', bm: 'Pegang tugasan rumah yang nyata serta sertai penyediaan sumbangan kebajikan bersama keluarga.' },
      teen: { en: 'Lead masjid youth service, tutor younger kids, and navigate peer pressure with healthy Muslim companionship.', bm: 'Sertai khidmat belia masjid, bimbing adik-adik, dan pilih persahabatan Muslim yang sihat.' },
      adult: { en: 'Step into civic responsibility, steady family ties (silaturahim), and generous mentorship.', bm: 'Melangkah ke tanggungjawab masyarakat, menjaga silaturahim, dan membimbing generasi seterusnya.' },
    },
  },
  {
    id: 'haya',
    name: { en: 'Modesty, Privacy & Fitrah (Haya’)', bm: 'Pendidikan Haya’ & Privasi' },
    arabicTerm: 'التربية الجنسية والحياء',
    shortLabel: { en: 'Haya’', bm: 'Haya’' },
    pillarColorVar: 'var(--pillar-islamic)',
    essence: {
      en: 'Stepwise, dignified guidance on privacy, knocking, bodily safety, puberty, and guarding the heart without shame.',
      bm: 'Bimbingan berperingkat yang bermaruah tentang privasi, mengetuk pintu, keselamatan tubuh, baligh, dan menjaga hati tanpa rasa jijik.',
    },
    propheticAnchor: {
      en: 'Guided by Surah al-Nur (24:58-59): privacy norms at home, separating beds by age 10, and frank yet modest prophetic counsel.',
      bm: 'Berpandukan Surah al-Nur (24:58-59): adab meminta izin di rumah, memisahkan tempat tidur sekitar usia 10 tahun, dan nasihat bersopan.',
    },
    scienceParallel: {
      en: 'Clear, calm body-safety language empowers children to name boundaries early and seek parents immediately if confused.',
      bm: 'Bahasa keselamatan tubuh yang jelas dan tenang membolehkan anak menyatakan sempadan serta merujuk ibu bapa segera.',
    },
    bookNumbers: [36, 42, 43, 50],
    stageActions: {
      newborn: { en: 'Handle diaper changes with calm, gentle words and respect privacy even in public spaces.', bm: 'Tukar lampin dengan kata-kata tenang serta jaga privasi bayi ketika di ruang awam.' },
      toddler: { en: 'Use accurate, dignified names for body parts and teach "nobody touches private areas without help needed".', bm: 'Gunakan nama anggota badan yang tepat dan ajarkan had sentuhan selamat secara tenang.' },
      early: { en: 'Practice knocking before entering closed bedrooms and dressing calmly behind closed doors.', bm: 'Biasakan mengetuk pintu sebelum masuk bilik tertutup dan menukar pakaian dengan tertib.' },
      middle: { en: 'Separate sleeping spaces cleanly around age 10 and open warm pre-puberty conversations before peers do.', bm: 'Asingkan tempat tidur sekitar usia 10 tahun dan mulakan perbualan awal tentang baligh dengan mesra.' },
      teen: { en: 'Discuss digital modesty, lowering the gaze, healthy emotional boundaries, and marriage dignity candidly.', bm: 'Bincangkan adab digital, menjaga pandangan, batas pergaulan, dan kemuliaan institusi perkahwinan secara terbuka.' },
      adult: { en: 'Support dignified adulthood, halal companionship, and wisdom as they build their own families.', bm: 'Sokong kedewasaan yang bermaruah, pergaulan halal, dan persediaan membina keluarga sendiri.' },
    },
  },
];

export interface ScriptTranslationItem {
  id: string;
  category: 'calm' | 'emotions' | 'faith' | 'screens' | 'siblings' | 'teens';
  ageLabel: BilingualText;
  reactivePhrase: BilingualText;
  whatChildHears: BilingualText;
  reframeExplanation: BilingualText;
  calmScript: BilingualText;
  bookNumbers: number[];
}

export const SCRIPT_TRANSLATIONS: ScriptTranslationItem[] = [
  {
    id: 'st-01',
    category: 'emotions',
    ageLabel: { en: 'Ages 2 to 6', bm: 'Usia 2 hingga 6 thn' },
    reactivePhrase: {
      en: '"Stop crying right now or I am leaving you here!"',
      bm: '"Berhenti menangis sekarang atau Ayah tinggal awak di sini!"',
    },
    whatChildHears: {
      en: '"My fear makes Father disappear. Being upset means I am unsafe and unlovable."',
      bm: '"Tangisan saya buat Ayah pergi. Apabila saya sedih, saya tidak selamat."',
    },
    reframeExplanation: {
      en: 'Science + Sunnah: Threatening abandonment spikes survival panic. Name the sadness and anchor presence first (Siegel #1, Prophetic Rifq #38).',
      bm: 'Sains + Sunnah: Ugutan meninggalkan anak mencetuskan panik bertahan. Namakan kesedihan dan hadirkan rasa selamat dahulu.',
    },
    calmScript: {
      en: '"You are having a really hard time right now. I am not leaving you. Let us breathe slowly together until your legs feel ready."',
      bm: '"Adik sedang rasa sangat susah hati sekarang. Ayah tidak akan tinggalkan adik. Mari kita tarik nafas perlahan sama-sama sampai lega."',
    },
    bookNumbers: [1, 3, 38],
  },
  {
    id: 'st-02',
    category: 'calm',
    ageLabel: { en: 'Ages 6 to 12', bm: 'Usia 6 hingga 12 thn' },
    reactivePhrase: {
      en: '"Why are you so lazy? Look at your cousin, he never needs reminding!"',
      bm: '"Kenapa pemalas sangat? Tengok sepupu awak itu, tidak perlu disuruh pun!"',
    },
    whatChildHears: {
      en: '"I am defective compared to everyone else. Why bother trying?"',
      bm: '"Saya memang bermasalah berbanding semua orang. Buat apa cuba lagi?"',
    },
    reframeExplanation: {
      en: 'Science + Sunnah: Comparison breeds envy and shuts down intrinsic drive. Ulwan (#36) forbids sibling/cousin comparisons; coach the specific next step (#14).',
      bm: 'Sains + Sunnah: Perbandingan menanam iri hati dan mematikan motivasi dalaman. Ulwan (#36) melarang perbandingan; bimbing langkah kecil seterusnya.',
    },
    calmScript: {
      en: '"Starting big tasks feels heavy when your brain is tired. Let us just do the first 5 minutes together, then pause."',
      bm: '"Memulakan kerja besar memang terasa berat bila penat. Mari kita siapkan 5 minit pertama sama-sama dahulu, lepas itu rehat."',
    },
    bookNumbers: [14, 34, 36],
  },
  {
    id: 'st-03',
    category: 'calm',
    ageLabel: { en: 'Ages 5 to 15', bm: 'Usia 5 hingga 15 thn' },
    reactivePhrase: {
      en: '"Because I said so! Do not talk back to me!"',
      bm: '"Sebab Ibu kata begitu! Jangan berani menjawab!"',
    },
    whatChildHears: {
      en: '"My questions and perspective do not matter here; only blind obedience counts."',
      bm: '"Soalan dan suara saya tidak bernilai di sini; hanya patuh membuta tuli diterima."',
    },
    reframeExplanation: {
      en: 'Science + Sunnah: Explaining the "why" calmly builds executive thinking (#9, #11), while Prophetic shura honors respectful dialogue without surrendering leadership.',
      bm: 'Sains + Sunnah: Menerangkan sebab dengan tenang membina pemikiran matang, manakala syura Nabawi menghargai dialog beradab tanpa menggadaikan kepimpinan.',
    },
    calmScript: {
      en: '"I want to hear your view, and let us keep our tone respectful. Here is why this rule matters tonight, and let us see what part we can adjust."',
      bm: '"Ibu sedia dengar pandangan awak dengan nada yang hormat. Ini sebab peraturan ini penting malam ini, dan mari lihat bahagian mana boleh disesuaikan."',
    },
    bookNumbers: [9, 11, 40],
  },
  {
    id: 'st-04',
    category: 'siblings',
    ageLabel: { en: 'Ages 3 to 9', bm: 'Usia 3 hingga 9 thn' },
    reactivePhrase: {
      en: '"You are a bad boy when you hit your sister! Go away!"',
      bm: '"Awak budak jahat bila pukul adik! Pergi jauh-jauh!"',
    },
    whatChildHears: {
      en: '"I am bad at my core, not just my action. Nobody wants me near."',
      bm: '"Saya memang jahat, bukan sekadar perbuatan saya. Tiada siapa mahukan saya."',
    },
    reframeExplanation: {
      en: 'Science + Sunnah: Separate identity from behavior (#2, #28). Labeling wounds psychological dignity (Tarbiyah Nafsiyah #36) and freezes empathy.',
      bm: 'Sains + Sunnah: Asingkan identiti daripada tingkah laku. Melabel melukakan maruah jiwa dan membekukan empati.',
    },
    calmScript: {
      en: '"You are a good child having a loud angry moment, and hands are never for hitting. Let us cool down, check on Adik, and use words instead."',
      bm: '"Awak anak yang baik tetapi sedang marah sangat, dan tangan tidak boleh memukul. Mari sejukkan hati, jenguk adik, dan guna kata-kata."',
    },
    bookNumbers: [2, 28, 36],
  },
  {
    id: 'st-05',
    category: 'faith',
    ageLabel: { en: 'Ages 6 to 12', bm: 'Usia 6 hingga 12 thn' },
    reactivePhrase: {
      en: '"Pray right now or Allah will throw you into punishment!"',
      bm: '"Solat sekarang nanti Allah marah dan hukum awak!"',
    },
    whatChildHears: {
      en: '"Allah is waiting to catch me failing. Salah is an escape from anger, not a refuge."',
      bm: '"Allah sentiasa menunggu kesilapan saya. Solat itu tempat takut, bukan ketenangan."',
    },
    reframeExplanation: {
      en: 'Science + Sunnah: Fear conditioning detaches hearts from ibadah. Al-Ghazali (#46) and Prophetic Parenting (#38) anchor Salah in gratitude, love, and shared warmth.',
      bm: 'Sains + Sunnah: Rasa takut memisahkan hati daripada ibadah. Al-Ghazali dan Didikan Nabawi menautkan solat dengan syukur, cinta, dan kehangatan bersama.',
    },
    calmScript: {
      en: '"Salah is our five-minute pause with Allah who loves us most. Come stand beside me; let us thank Him for today together."',
      bm: '"Solat ialah jeda lima minit kita bersama Allah yang paling menyayangi kita. Mari berdiri sebelah Ayah; kita bersyukur bersama-sama."',
    },
    bookNumbers: [38, 40, 46],
  },
  {
    id: 'st-06',
    category: 'emotions',
    ageLabel: { en: 'Ages 2 to 8', bm: 'Usia 2 hingga 8 thn' },
    reactivePhrase: {
      en: '"You are fine! That did not even hurt, stop being dramatic!"',
      bm: '"Tidak sakit pun! Jangan buat drama sangat!"',
    },
    whatChildHears: {
      en: '"I cannot trust what my own body feels, and my pain bothers Ibu."',
      bm: '"Saya tidak boleh percaya rasa tubuh sendiri, dan kesakitan saya menyusahkan Ibu."',
    },
    reframeExplanation: {
      en: 'Science + Sunnah: Dismissing emotions weakens interoception and body trust (#7, #25). Validating distress for 10 seconds speeds recovery twice as fast.',
      bm: 'Sains + Sunnah: Menafikan emosi melemahkan kesedaran diri anak. Mengakui rasa sakit selama 10 saat mempercepat pemulihan dua kali ganda.',
    },
    calmScript: {
      en: '"That bump startled you and stung! Come sit with me for a breath while we check your knee."',
      bm: '"Jatuh tadi memang mengejutkan dan pedih! Mari duduk dengan Ibu sekejap sambil kita periksa lutut adik."',
    },
    bookNumbers: [7, 13, 25],
  },
  {
    id: 'st-07',
    category: 'calm',
    ageLabel: { en: 'Ages 4 to 11', bm: 'Usia 4 hingga 11 thn' },
    reactivePhrase: {
      en: '"Hurry up! You are always so slow and making everyone late!"',
      bm: '"Cepatlah! Awak memang selalu lambat buat semua orang tertunggu!"',
    },
    whatChildHears: {
      en: '"Pressure rises, my working memory freezes, and I fumble my shoelaces even worse."',
      bm: '"Tekanan meningkat, ingatan saya kaku, dan tali kasut makin susah diikat."',
    },
    reframeExplanation: {
      en: 'Science + Sunnah: Urgency floods prefrontal executive function (#17, #24). Playful rhythm or visual two-step cues beat hurried yelling.',
      bm: 'Sains + Sunnah: Desakan cemas membekukan fungsi eksekutif otak. Irama ceria atau arahan dua langkah jelas jauh lebih pantas daripada jeritan.',
    },
    calmScript: {
      en: '"We have four minutes until the car leaves. Bag first, shoes second. Want me to time how fast you beat yesterday’s 30 seconds?"',
      bm: '"Kita ada empat minit sebelum kereta bergerak. Beg dahulu, kasut kedua. Mahu Ayah kira berapa saat adik siap hari ini?"',
    },
    bookNumbers: [13, 17, 24],
  },
  {
    id: 'st-08',
    category: 'screens',
    ageLabel: { en: 'Ages 10 to 17', bm: 'Usia 10 hingga 17 thn' },
    reactivePhrase: {
      en: '"Give me that phone! You have zero self-control and cannot be trusted!"',
      bm: '"Serahkan telefon itu! Awak langsung tiada kawalan diri dan tidak boleh dipercayai!"',
    },
    whatChildHears: {
      en: '"They think I am untrustworthy, so I will hide my online world completely."',
      bm: '"Mereka anggap saya tidak boleh dipercayai, jadi saya akan rahsiakan dunia digital saya."',
    },
    reframeExplanation: {
      en: 'Science + Sunnah: Algorithms are engineered to hook developing dopamine circuits (#14, #44). Partner against the design together rather than attacking character.',
      bm: 'Sains + Sunnah: Algoritma direka memikat litar dopamin yang belum matang. Berganding bahu melawan reka bentuk aplikasi, bukan menyerang peribadi.',
    },
    calmScript: {
      en: '"These apps are built by engineers to keep even adults hooked. Let us park phones on the charger together at 10 so your brain gets real rest."',
      bm: '"Aplikasi ini direka supaya orang dewasa pun sukar berhenti. Mari kita letakkan telefon di pengecas bersama pada jam 10 supaya otak berehat sebenar."',
    },
    bookNumbers: [14, 43, 44],
  },
  {
    id: 'st-09',
    category: 'calm',
    ageLabel: { en: 'Ages 4 to 10', bm: 'Usia 4 hingga 10 thn' },
    reactivePhrase: {
      en: '"Go to your room alone and do not come out until you act nice!"',
      bm: '"Masuk bilik seorang diri dan jangan keluar sampai awak berkelakuan baik!"',
    },
    whatChildHears: {
      en: '"When my feelings get too big, I must face them alone in exile."',
      bm: '"Apabila emosi saya terlalu besar, saya dibuang bersendirian tanpa bantuan."',
    },
    reframeExplanation: {
      en: 'Science + Sunnah: Punitive isolation cuts co-regulation when the child needs it most (#2, #3). Use a calm "time-in" sanctuary until steady.',
      bm: 'Sains + Sunnah: Pengasingan menghukum memutuskan usaha menenangkan bersama saat anak paling memerlukannya. Guna ruang tenang bersama sehingga stabil.',
    },
    calmScript: {
      en: '"Let us step away from the table together to our calm corner for two minutes so your body can settle before we try again."',
      bm: '"Mari kita beredar sekejap ke sudut tenang selama dua minit bersama supaya badan stabil sebelum kita sambung semula."',
    },
    bookNumbers: [2, 3, 20],
  },
  {
    id: 'st-10',
    category: 'teens',
    ageLabel: { en: 'Ages 9 to 17', bm: 'Usia 9 hingga 17 thn' },
    reactivePhrase: {
      en: '"Why did you get a B? Did I waste all that tuition money on you?"',
      bm: '"Kenapa dapat B sahaja? Membazir duit tuisyen yang Ayah bayar selama ini?"',
    },
    whatChildHears: {
      en: '"My worth in this family equals my report card; love is transactional."',
      bm: '"Nilai diri saya dalam keluarga bergantung pada keputusan peperiksaan; kasih sayang bersyarat."',
    },
    reframeExplanation: {
      en: 'Science + Sunnah: Grade anxiety crushes mastery and honesty (#16, #34). Praise effort strategy and anchor rizq/barakah in effort (ihsan), not numbers.',
      bm: 'Sains + Sunnah: Tekanan markah meruntuhkan motivasi tulen. Hargai usaha dan strategi, serta kaitkan ihsan dengan ikhtiar bukan sekadar angka.',
    },
    calmScript: {
      en: '"I see how hard you studied this month. What part felt tricky on the paper, and what strategy should we adjust together next round?"',
      bm: '"Ayah nampak kesungguhan awak mengulang kaji bulan ini. Bahagian mana yang mencabar tadi, dan strategi apa yang kita boleh baiki untuk pusingan depan?"',
    },
    bookNumbers: [16, 33, 34],
  },
  {
    id: 'st-11',
    category: 'siblings',
    ageLabel: { en: 'Ages 3 to 8', bm: 'Usia 3 hingga 8 thn' },
    reactivePhrase: {
      en: '"Say sorry to Aunty right now or no dessert!"',
      bm: '"Minta maaf pada Mak Cik sekarang kalau tidak tiada pencuci mulut!"',
    },
    whatChildHears: {
      en: '"Saying hollow magic words fast gets adults off my back, even if I do not mean it."',
      bm: '"Mengucap kata kosong dengan cepat meleraikan marah orang dewasa walaupun hati tidak ikhlas."',
    },
    reframeExplanation: {
      en: 'Science + Sunnah: Forced apologies train insincerity (#12, #26). Model genuine repair first, then invite real restoration when calm.',
      bm: 'Sains + Sunnah: Maaf paksaan melatih ketidakikhlasan. Tunjukkan permohonan maaf yang tulus dahulu, kemudian ajak anak membaiki dengan rela.',
    },
    calmScript: {
      en: '"I can see my child feels overwhelmed right now, so let me apologize on our behalf first. Later at home we will talk about how to repair kindly."',
      bm: '"Anak saya sedang gugup sekarang, biar saya mohon maaf terlebih dahulu. Di rumah nanti kita bincang cara membaiki dengan ikhlas."',
    },
    bookNumbers: [12, 26, 48],
  },
  {
    id: 'st-12',
    category: 'teens',
    ageLabel: { en: 'All Ages (Parent Reset)', bm: 'Semua Usia (Tetapan Ibu Bapa)' },
    reactivePhrase: {
      en: '"Nothing I sacrifice is ever enough for you kids!"',
      bm: '"Penat lelah Ibu berkorban, satu pun kamu tidak pernah hargai!"',
    },
    whatChildHears: {
      en: '"I am a heavy burden to Mother. I feel guilty yet defensive."',
      bm: '"Saya ialah beban kepada Ibu. Saya rasa bersalah tetapi tidak tahu bagaimana memikulnya."',
    },
    reframeExplanation: {
      en: 'Science + Sunnah: Parent burnout signals depleted adult capacity (#4, #26), not ungrateful kids. Ask directly for concrete help and seek Allah’s strength (Hasbunallah).',
      bm: 'Sains + Sunnah: Keletihan ibu bapa menandakan tangki dewasa yang kosong, bukan anak yang tidak bersyukur. Minta bantuan spesifik dan sandarkan kekuatan pada Allah.',
    },
    calmScript: {
      en: '"Mother’s tank is empty tonight and I need teamwork. Please clear the plates and put clothes in the basket while I take five quiet minutes."',
      bm: '"Tenaga Ibu sudah habis malam ini dan Ibu perlukan kerjasama. Tolong kemaskan pinggan dan masukkan baju ke bakul sementara Ibu rehat lima minit."',
    },
    bookNumbers: [4, 21, 26, 49],
  },
];

export function buildBrainZoneAudioTrack(zone: BrainStateZone): AudioTrack {
  return {
    id: `brain-zone-${zone.id}`,
    title: zone.stateName,
    subtitle: zone.brainLabel,
    sourceBookNumber: zone.bookNumbers[0],
    segments: [
      {
        heading: { en: 'Brain & Nervous System State', bm: 'Keadaan Otak & Sistem Saraf' },
        text: zone.explanation,
      },
      {
        heading: { en: 'Can They Reason Right Now?', bm: 'Bolehkah Berbincang Sekarang?' },
        text: zone.canReasonLabel,
      },
      {
        heading: { en: 'Prophetic Wisdom Parallel', bm: 'Persamaan Hikmah Nabawi' },
        text: zone.sunnahParallel,
      },
      {
        heading: { en: 'Words to Try Right Now', bm: 'Skrip Untuk Diucapkan Sekarang' },
        text: zone.trySaying,
      },
    ],
  };
}

export function buildScenarioAudioTrack(
  dilemma: ScenarioDilemma,
  choice: ScenarioChoice
): AudioTrack {
  return {
    id: `scenario-${dilemma.id}-${choice.id}`,
    title: dilemma.title,
    subtitle: choice.outcomeTitle,
    sourceBookNumber: choice.scienceLens.bookNumbers[0],
    segments: [
      {
        heading: { en: 'What the Child Feels Inside', bm: 'Apa yang Anak Rasai di Dalam' },
        text: choice.childInternalReaction,
      },
      {
        heading: { en: 'Three-Pillar Insight', bm: 'Panduan Tiga Tunggak' },
        text: {
          en: `${choice.scienceLens.text.en} ${choice.islamicLens.text.en}`,
          bm: `${choice.scienceLens.text.bm} ${choice.islamicLens.text.bm}`,
        },
      },
      {
        heading: { en: 'Repair & Bridge Script', bm: 'Skrip Pembaikan & Sambungan Hati' },
        text: choice.repairScript.words,
      },
    ],
  };
}

export function buildScriptTranslationAudioTrack(item: ScriptTranslationItem): AudioTrack {
  return {
    id: `script-translator-${item.id}`,
    title: {
      en: 'Calm Script Reframe',
      bm: 'Penukaran Skrip Tenang',
    },
    subtitle: item.ageLabel,
    sourceBookNumber: item.bookNumbers[0],
    segments: [
      {
        heading: { en: 'Why the Reactive Phrase Hurts', bm: 'Mengapa Ayat Reaktif Melukakan' },
        text: item.reframeExplanation,
      },
      {
        heading: { en: 'Say This Calmly Instead', bm: 'Ucapkan Ini Dengan Tenang' },
        text: item.calmScript,
      },
    ],
  };
}

export function buildTarbiyahWedgeAudioTrack(
  wedge: TarbiyahWedge,
  stage: AgeStageId
): AudioTrack {
  return {
    id: `tarbiyah-${wedge.id}-${stage}`,
    title: wedge.name,
    subtitle: {
      en: 'Ulwan Seven Pillars of Tarbiyah',
      bm: 'Tujuh Teras Tarbiyah Ulwan',
    },
    sourceBookNumber: 36,
    segments: [
      {
        heading: { en: 'Core Essence', bm: 'Intipati Teras' },
        text: wedge.essence,
      },
      {
        heading: { en: 'Concrete Action for This Age', bm: 'Langkah Praktikal Untuk Usia Ini' },
        text: wedge.stageActions[stage],
      },
      {
        heading: { en: 'Prophetic & Brain Science Bridge', bm: 'Jambatan Nabawi & Sains Otak' },
        text: {
          en: `${wedge.propheticAnchor.en} ${wedge.scienceParallel.en}`,
          bm: `${wedge.propheticAnchor.bm} ${wedge.scienceParallel.bm}`,
        },
      },
    ],
  };
}
