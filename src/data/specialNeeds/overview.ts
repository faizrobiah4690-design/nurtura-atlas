import type { SpecialNeedsOverviewData } from './types';

export const SPECIAL_NEEDS_OVERVIEW: SpecialNeedsOverviewData = {
  heroTitle: {
    en: 'Understanding Differently Wired Children',
    bm: 'Memahami Anak yang Mempunyai Pendawaian Minda Berbeza',
  },
  heroLead: {
    en: 'A calm, evidence-based compass for parents wondering whether their child needs extra support for attention, communication, learning, sensory balance, or developmental milestones.',
    bm: 'Panduan tenang berasaskan bukti untuk ibu bapa yang tertanya-tanya sama ada anak mereka memerlukan sokongan tambahan bagi tumpuan, komunikasi, pembelajaran, keseimbangan deria, atau pencapaian perkembangan.',
  },
  compassionAnchor: {
    en: 'Your child is not broken, lazy, or badly raised. When a child struggles consistently despite loving care, look beneath the surface at brain wiring, nervous system load, and unmet skill supports.',
    bm: 'Anak anda bukan rosak, malas, atau kurang didikan. Apabila anak terus bergelut walaupun disayangi dengan penuh perhatian, lihatlah di sebalik tingkah laku tersebut: pendawaian otak, beban sistem saraf, dan kemahiran yang belum disokong.',
  },
  clinicalDisclaimer: {
    en: 'Educational guidance only, not a medical diagnosis. Only qualified clinicians (such as paediatricians, developmental paediatricians, child psychiatrists, clinical psychologists, or speech-language pathologists) can diagnose neurodevelopmental conditions. If you have concerns, bring observations to your local Klinik Kesihatan (KK) or paediatrician early.',
    bm: 'Panduan pendidikan sahaja dan bukan diagnosis perubatan. Hanya pakar bertauliah (seperti pakar pediatrik, pediatrik perkembangan, psikiatri kanak-kanak, ahli psikologi klinikal, atau ahli terapi pertuturan) boleh mendiagnosis keadaan perkembangan saraf. Jika ada kebimbangan, bawa catatan pemerhatian anda ke Klinik Kesihatan (KK) atau pakar pediatrik lebih awal.',
  },
  neurodiversityPillars: [
    {
      title: {
        en: 'Different wiring, full human dignity',
        bm: 'Pendawaian berbeza, maruah insan tetap utuh',
      },
      detail: {
        en: 'Neurodevelopmental differences like ADHD, autism, dyslexia, and sensory differences are real variations in how the brain processes information, energy, and safety. Supporting the difference protects dignity rather than erasing who the child is.',
        bm: 'Perbezaan perkembangan saraf seperti ADHD, autisme, disleksia, dan perbezaan deria ialah variasi sebenar cara otak memproses maklumat, tenaga, dan rasa selamat. Menyokong perbezaan ini menjaga maruah anak, bukan memadam jati diri mereka.',
      },
    },
    {
      title: {
        en: 'Behavior is communication and capacity',
        bm: 'Tingkah laku ialah komunikasi dan tahap keupayaan',
      },
      detail: {
        en: 'Consistent meltdowns, zoning out, avoiding reading, or refusing transitions usually signal a lagging skill or sensory overload, not willful defiance. Kids do well if they can.',
        bm: 'Ledakan emosi berulang, mengelamun, mengelak membaca, atau menolak peralihan aktiviti selalunya menandakan kemahiran yang masih ketinggalan atau beban deria, bukan niat sengaja melawan. Kanak-kanak akan buat yang terbaik apabila mereka mampu.',
      },
    },
    {
      title: {
        en: 'Early scaffolding changes trajectories',
        bm: 'Sokongan awal mengubah haluan masa depan',
      },
      detail: {
        en: 'Waiting passively to see if a child grows out of persistent delays risks years of shame and burnout. Early screening, speech or occupational therapy, visual routines, and school accommodations build confidence while the brain is most adaptable.',
        bm: 'Menunggu secara pasif dengan harapan anak akan sembuh sendiri berisiko meninggalkan rasa malu dan keletihan bertahun-tahun. Saringan awal, terapi pertuturan atau cara kerja, rutin visual, dan penyesuaian sekolah membina keyakinan ketika otak paling mudah dibentuk.',
      },
    },
    {
      title: {
        en: 'Rahmah and tadrij in the Muslim home',
        bm: 'Rahmah dan tadrij dalam keluarga Muslim',
      },
      detail: {
        en: 'Islam teaches mercy (rahmah), gradual pacing (tadrij), and removing undue hardship. Every child is an amanah whose ibadah, learning, and family belonging should be paced to their true capacity.',
        bm: 'Islam mengajar kasih sayang (rahmah), langkah berperingkat (tadrij), dan mengangkat kesukaran yang memudaratkan. Setiap anak ialah amanah yang ibadah, pembelajaran, dan rasa dimiliki dalam keluarga perlu disesuaikan dengan kemampuan sebenar mereka.',
      },
    },
  ],
  coOccurrenceNote: {
    en: 'Real children rarely fit inside one neat label. Conditions frequently overlap: roughly half of children with autism also show ADHD traits (often called AuDHD), ADHD and dyslexia commonly travel together, and sensory processing differences appear alongside both autism and ADHD. If more than one cluster rings true below, bring every cluster to the evaluation so clinicians see the whole child.',
    bm: 'Anak sebenar jarang muat dalam satu label sahaja. Keadaan ini kerap bertindih: dianggarkan hampir separuh kanak-kanak autisme turut menunjukkan ciri ADHD (sering disebut AuDHD), ADHD dan disleksia kerap hadir bersama, manakala perbezaan pemprosesan deria muncul seiring dengan autisme mahupun ADHD. Jika lebih daripada satu kelompok di bawah terasa dekat dengan anak anda, bawa kesemua catatan tersebut ke sesi penilaian supaya pakar dapat melihat anak secara menyeluruh.',
  },
  observationSignals: [
    {
      id: 'sig-attn-start',
      category: 'attention-impulse',
      prompt: {
        en: 'My child knows what to do, yet freezes, loses items daily, or needs many reminders for simple routines like packing a bag or starting homework.',
        bm: 'Anak saya tahu apa yang perlu dibuat, tetapi tetap kaku, kerap hilang barang, atau perlukan banyak peringatan untuk rutin mudah seperti mengemas beg atau memulakan kerja sekolah.',
      },
      suggestsSubpages: ['adhd'],
      gentleTip: {
        en: 'Externalize steps on one visible checklist and start alongside them for the first 3 minutes.',
        bm: 'Jadikan langkah kelihatan dalam satu senarai semak dan mula bersama anak selama 3 minit pertama.',
      },
    },
    {
      id: 'sig-attn-energy',
      category: 'attention-impulse',
      prompt: {
        en: 'My child interrupts constantly, acts before thinking, struggles to wait turns, or seems driven by a motor even when exhausted.',
        bm: 'Anak saya kerap mencelah, bertindak sebelum berfikir, sukar menunggu giliran, atau kelihatan seperti mempunyai enjin yang tidak berhenti walaupun sudah penat.',
      },
      suggestsSubpages: ['adhd', 'sensory-spd'],
      gentleTip: {
        en: 'Offer heavy-work movement breaks (carrying groceries, pushing a laundry basket, jumping) before seated tasks.',
        bm: 'Beri rehat pergerakan berat (membawa barang ringan, menolak bakul baju, melompat) sebelum tugasan duduk.',
      },
    },
    {
      id: 'sig-attn-quiet',
      category: 'attention-impulse',
      prompt: {
        en: 'My child is quiet and polite at school, yet daydreams through instructions, rushes messy mistakes, and crashes emotionally at home from exhaustion.',
        bm: 'Anak saya pendiam dan sopan di sekolah, tetapi sering mengelamun ketika arahan diberi, membuat silap cuai kerana tergesa-gesa, dan meletus emosi di rumah akibat kepenatan.',
      },
      suggestsSubpages: ['adhd', 'autism', 'dyslexia-learning'],
      gentleTip: {
        en: 'Track energy across the day; quiet masking and inattentive ADHD are easily missed in compliant children, especially girls.',
        bm: 'Perhatikan tahap tenaga sepanjang hari; penyamaran diri (masking) dan ADHD jenis kurang tumpuan mudah terlepas pandang pada anak yang patuh, terutamanya kanak-kanak perempuan.',
      },
    },
    {
      id: 'sig-social-routine',
      category: 'social-communication',
      prompt: {
        en: 'Unexpected changes to plans, loud gatherings, or unfinished rituals trigger intense meltdowns that do not stop with rewards or scolding.',
        bm: 'Perubahan rancangan secara mengejut, majlis yang bising, atau rutin yang tergendala mencetuskan meltdown kuat yang tidak berhenti walaupun dipujuk atau dimarahi.',
      },
      suggestsSubpages: ['autism', 'sensory-spd'],
      gentleTip: {
        en: 'Use First-Then language and give visual countdowns (10, 5, 2 minutes) before transitions.',
        bm: 'Gunakan frasa Mula-Kemudian dan beri kiraan masa visual (10, 5, 2 minit) sebelum bertukar aktiviti.',
      },
    },
    {
      id: 'sig-social-connection',
      category: 'social-communication',
      prompt: {
        en: 'My child prefers solitary or parallel play, rarely shares excitement by pointing, avoids eye contact when overwhelmed, or repeats scripts from videos.',
        bm: 'Anak saya lebih suka bermain sendiri atau bersebelahan, jarang menunjuk untuk berkongsi keterujaan, mengelak bertentang mata ketika tertekan, atau mengulang dialog daripada video.',
      },
      suggestsSubpages: ['autism', 'speech-delay'],
      gentleTip: {
        en: 'Join their special interest calmly on the floor without forcing eye contact or demanding instant answers.',
        bm: 'Sertai minat khusus mereka dengan tenang di lantai tanpa memaksa bertentang mata atau jawapan segera.',
      },
    },
    {
      id: 'sig-social-masking',
      category: 'social-communication',
      prompt: {
        en: 'My child studies peers closely to imitate friendships, takes jokes or instructions very literally, and needs long quiet recovery after school.',
        bm: 'Anak saya memerhati rakan dengan teliti untuk meniru cara berkawan, memahami lawak atau arahan secara literal, dan perlukan masa tenang yang lama selepas sekolah.',
      },
      suggestsSubpages: ['autism', 'adhd'],
      gentleTip: {
        en: 'Protect a 30 to 45 minute low-demand decompression window after school before asking questions or assigning chores.',
        bm: 'Jaga ruang rehat tanpa tuntutan selama 30 hingga 45 minit selepas sekolah sebelum bertanya soalan atau memberi tugasan.',
      },
    },
    {
      id: 'sig-read-decode',
      category: 'reading-writing',
      prompt: {
        en: 'My child is bright in conversation and ideas, yet guesses words, confuses similar letters or syllables (b/d, p/q, suku kata), or dreads reading aloud.',
        bm: 'Anak saya petah berbual dan kaya idea, tetapi meneka perkataan, keliru huruf atau suku kata serupa (b/d, p/q), atau sangat takut membaca kuat.',
      },
      suggestsSubpages: ['dyslexia-learning', 'adhd'],
      gentleTip: {
        en: 'Separate intelligence from decoding; read aloud together so love of stories stays alive while seeking structured literacy checks.',
        bm: 'Pisahkan kepintaran daripada kemahiran mengeja; baca kuat bersama supaya minat pada cerita kekal hidup sambil mendapatkan semakan literasi berstruktur.',
      },
    },
    {
      id: 'sig-read-write-avoid',
      category: 'reading-writing',
      prompt: {
        en: 'Writing tasks cause tears, sore hands, extreme avoidance, reversed spelling, or difficulty copying from the whiteboard even when vision is normal.',
        bm: 'Tugasan menulis menyebabkan tangisan, tangan sakit, elakan melampau, ejaan terbalik, atau sukar menyalin dari papan putih walaupun penglihatan normal.',
      },
      suggestsSubpages: ['dyslexia-learning', 'sensory-spd', 'adhd'],
      gentleTip: {
        en: 'Ask whether the child can show understanding orally first, and consider an occupational therapy check for pencil grip and motor fatigue.',
        bm: 'Uji kefahaman anak secara lisan terlebih dahulu, dan pertimbangkan penilaian terapi cara kerja bagi genggaman pensel dan keletihan motor.',
      },
    },
    {
      id: 'sig-speech-late',
      category: 'speech-language',
      prompt: {
        en: 'My toddler uses fewer words than expected for age, struggles to combine two words by age 2, or pulls my hand instead of asking with words or gestures.',
        bm: 'Anak kecil saya menyebut lebih sedikit perkataan berbanding usia, sukar menggabungkan dua patah perkataan menjelang usia 2 tahun, atau menarik tangan saya daripada meminta dengan kata atau isyarat.',
      },
      suggestsSubpages: ['speech-delay', 'autism', 'gdd-down-syndrome'],
      gentleTip: {
        en: 'Get a formal hearing check early alongside a speech-language screening, and model single clear words during play.',
        bm: 'Dapatkan ujian pendengaran awal bersama saringan pertuturan, dan gunakan satu perkataan jelas sebagai contoh semasa bermain.',
      },
    },
    {
      id: 'sig-speech-clarity',
      category: 'speech-language',
      prompt: {
        en: 'My child speaks frequently, yet family members or teachers struggle to understand their pronunciation, or they seem to understand less than peers.',
        bm: 'Anak saya banyak bercakap, tetapi ahli keluarga atau guru sukar memahami sebutannya, atau mereka kelihatan kurang memahami arahan berbanding rakan sebaya.',
      },
      suggestsSubpages: ['speech-delay', 'dyslexia-learning'],
      gentleTip: {
        en: 'Repeat back what they meant warmly without forcing drills, and consult a speech-language pathologist (SLP) for clear articulation targets.',
        bm: 'Ulang semula maksud mereka dengan mesra tanpa memaksa latih tubi, dan rujuk ahli terapi pertuturan untuk sasaran sebutan yang jelas.',
      },
    },
    {
      id: 'sig-sensory-avoid',
      category: 'sensory-motor',
      prompt: {
        en: 'Everyday sensations trigger panic or gagging: blenders, mosque loudspeakers, clothing tags, wet hands, crowded malls, or strong food textures.',
        bm: 'Rangsangan harian mencetuskan panik atau rasa loya: pengisar, pembesar suara masjid, label baju, tangan basah, pusat beli-belah sesak, atau tekstur makanan tertentu.',
      },
      suggestsSubpages: ['sensory-spd', 'autism'],
      gentleTip: {
        en: 'Treat sensory pain as real physical discomfort; soft clothing, noise-cancelling ear defenders, and slow exposure protect trust.',
        bm: 'Anggap kesakitan deria sebagai ketidakselesaan fizikal sebenar; pakaian lembut, penutup telinga peredam bunyi, dan pendedahan perlahan menjaga rasa percaya anak.',
      },
    },
    {
      id: 'sig-sensory-seek',
      category: 'sensory-motor',
      prompt: {
        en: 'My child constantly crashes into furniture, spins without getting dizzy, chews collars or pencils, walks on tiptoes, or struggles with balance and buttons.',
        bm: 'Anak saya kerap melanggar perabot, berpusing tanpa pening, menggigit kolar baju atau pensel, berjalan berjengket, atau sukar mengimbang badan dan memasang butang.',
      },
      suggestsSubpages: ['sensory-spd', 'adhd', 'autism'],
      gentleTip: {
        en: 'Replace unsafe chewing or crashing with safe sensory swaps like chew necklaces, floor cushions, or wall push-ups.',
        bm: 'Gantikan tabiat menggigit atau melanggar yang berbahaya dengan pilihan selamat seperti rantai kunyah, kusyen lantai, atau tekan tubi dinding.',
      },
    },
    {
      id: 'sig-sensory-dyspraxia',
      category: 'sensory-motor',
      prompt: {
        en: 'Fine-motor and coordination tasks feel unusually exhausting: tying shoelaces, using scissors, riding a bicycle, or copying multi-step movements.',
        bm: 'Tugasan motor halus dan koordinasi terasa sangat memenatkan: mengikat tali kasut, menggunakan gunting, menunggang basikal, atau meniru pergerakan berbilang langkah.',
      },
      suggestsSubpages: ['sensory-spd', 'gdd-down-syndrome'],
      gentleTip: {
        en: 'Break physical tasks into tiny wins and build hand strength through playful kneading, pegs, and outdoor climbing.',
        bm: 'Pecahkan tugasan fizikal kepada kejayaan kecil dan bina kekuatan tangan melalui aktiviti menguli, penyepit baju, dan memanjat luar rumah.',
      },
    },
    {
      id: 'sig-global-milestones',
      category: 'global-milestones',
      prompt: {
        en: 'My child is reaching milestones more slowly across two or more areas (movement, speech, self-care, thinking, and social play), or needs longer repetition to retain skills.',
        bm: 'Anak saya mencapai pencapaian perkembangan lebih perlahan dalam dua atau lebih bidang (pergerakan, pertuturan, urus diri, pemikiran, dan main sosial), atau perlukan lebih banyak ulangan untuk mengekalkan kemahiran.',
      },
      suggestsSubpages: ['gdd-down-syndrome', 'speech-delay'],
      gentleTip: {
        en: 'Celebrate progress relative to your own child last month, not a neighbour child, and explore early intervention pathways early.',
        bm: 'Raikan kemajuan berbanding keadaan anak sendiri bulan lalu, bukan anak jiran, dan terokai laluan intervensi awal secepat mungkin.',
      },
    },
    {
      id: 'sig-global-regression',
      category: 'global-milestones',
      prompt: {
        en: 'My child previously used words, pointed, waved, or moved with confidence, and then seemed to lose those skills or become noticeably quieter.',
        bm: 'Anak saya sebelum ini sudah boleh menyebut perkataan, menunjuk, melambai, atau bergerak dengan yakin, tetapi kemudian kelihatan kehilangan kemahiran tersebut atau menjadi jauh lebih senyap.',
      },
      suggestsSubpages: ['autism', 'gdd-down-syndrome', 'speech-delay'],
      gentleTip: {
        en: 'Any loss of previously mastered skills deserves prompt medical evaluation; do not wait for a routine checkup date.',
        bm: 'Sebarang kehilangan kemahiran yang pernah dikuasai memerlukan penilaian perubatan segera; jangan tunggu tarikh temu janji rutin.',
      },
    },
  ],
  relatedBookNumbers: [1, 8, 17, 20, 24, 36, 38, 40],
};
