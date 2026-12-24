import type { SpecialNeedsConditionGuide } from './types';

export const AUTISM_GUIDE: SpecialNeedsConditionGuide = {
  id: 'autism',
  shortLabel: {
    en: 'Autism',
    bm: 'Autisme',
  },
  title: {
    en: 'Autism (ASD): Safety, Sensory Calm & Connection',
    bm: 'Autisme (ASD): Rasa Selamat, Ketenangan Deria & Hubungan',
  },
  subtitle: {
    en: 'Honoring autistic neurology, distinguishing meltdowns from tantrums, welcoming safe stimming and AAC, and preparing kindly for family life.',
    bm: 'Menghormati neurologi autistik, membezakan meltdown daripada tantrum, menerima stimming selamat serta AAC, dan membuat persediaan mesra untuk kehidupan keluarga.',
  },
  oneLineCompass: {
    en: 'Autism is a lifelong difference in communication, sensory processing, and pattern-seeking, not a wall against love. When the environment feels predictable and safe, connection blossoms.',
    bm: 'Autisme ialah perbezaan sepanjang hayat dalam komunikasi, pemprosesan deria, dan pencarian pola, bukan tembok penghalang kasih sayang. Apabila suasana terasa selamat dan boleh dijangka, hubungan akan berkembang mekar.',
  },
  posterHook: {
    en: 'Predictable calm opens the door to deep connection',
    bm: 'Suasana yang tenang membuka pintu hubungan yang mendalam',
  },
  posterLine: {
    en: 'A meltdown is not disobedience. Lower the sensory noise first, keep the child safe, and teach skills later.',
    bm: 'Meltdown bukan tanda degil. Rendahkan gangguan deria dahulu, jaga keselamatan anak, dan ajar kemahiran selepas tenang.',
  },
  posterArtId: 'rain-window-calm',
  whatItIs: {
    en: 'Autism Spectrum Disorder (ASD) is a neurodevelopmental difference present from early brain development that shapes how a person communicates socially, processes sensory input (sound, light, touch, movement, internal body signals), navigates transitions, and develops deep focused interests. Every autistic child is unique: some speak fluently and read early, while others are minimally speaking or use Augmentative and Alternative Communication (AAC). Modern neurodiversity-affirming consensus (KKM Malaysia CPG, AAP, NICE, WHO) focuses on building safety, communication access, sensory accommodations, and parent partnership rather than forcing children to look neurotypical.',
    bm: 'Kecelaruan Spektrum Autisme (ASD) ialah perbezaan perkembangan saraf sejak awal pembentukan otak yang membentuk cara seseorang berkomunikasi secara sosial, memproses rangsangan deria (bunyi, cahaya, sentuhan, pergerakan, isyarat dalaman tubuh), melalui peralihan aktiviti, serta membina minat mendalam. Setiap kanak-kanak autisme adalah unik: ada yang petah bertutur dan cepat membaca, manakala ada yang kurang bertutur atau menggunakan Komunikasi Augmentatif dan Alternatif (AAC). Konsensus moden yang mengiktiraf kepelbagaian saraf (CPG KKM Malaysia, AAP, NICE, WHO) menumpukan kepada keselamatan, akses komunikasi, penyesuaian deria, dan kerjasama ibu bapa, bukan memaksa anak kelihatan serupa dengan anak neurotipikal.',
  },
  subtypesOrSpectrum: [
    {
      name: {
        en: 'Support Level 1 (Requiring Support)',
        bm: 'Tahap Sokongan 1 (Memerlukan Sokongan)',
      },
      detail: {
        en: 'Often speaks in full sentences and copes academically, yet struggles quietly with unwritten social cues, abrupt transitions, loud group settings, and sensory fatigue. Support focuses on predictability, social clarity, self-advocacy, and energy recovery.',
        bm: 'Kerap bertutur dalam ayat penuh dan boleh mengikut akademik, tetapi bergelut secara senyap dengan isyarat sosial tersirat, peralihan mengejut, persekitaran kumpulan bising, dan keletihan deria. Sokongan tertumpu pada rutin jelas, kejelasan sosial, advokasi diri, dan pemulihan tenaga.',
      },
    },
    {
      name: {
        en: 'Support Level 2 (Requiring Substantial Support)',
        bm: 'Tahap Sokongan 2 (Memerlukan Sokongan Ketara)',
      },
      detail: {
        en: 'Shows more visible communication differences, distress during routine shifts, and focused repetitive behaviours. Benefits greatly from visual schedules, AAC or visual supports, sensory adaptations, and structured speech and occupational therapy.',
        bm: 'Menunjukkan perbezaan komunikasi yang lebih ketara, tekanan semasa pertukaran rutin, dan tingkah laku berulang yang terfokus. Sangat mendapat manfaat daripada jadual visual, AAC atau alat sokongan visual, penyesuaian deria, serta terapi pertuturan dan cara kerja berstruktur.',
      },
    },
    {
      name: {
        en: 'Support Level 3 (Requiring Very Substantial Support)',
        bm: 'Tahap Sokongan 3 (Memerlukan Sokongan Sangat Ketara)',
      },
      detail: {
        en: 'Often minimally speaking or non-speaking, with high sensory and daily-living support needs. Presume competence at every step: reliable AAC, gentle safety supports, predictable care routines, and strong caregiver respite are essential.',
        bm: 'Kerap kurang bertutur atau tidak bertutur, dengan keperluan sokongan deria dan urus diri yang tinggi. Anggap anak mampu memahami pada setiap masa: AAC yang konsisten, sokongan keselamatan lembut, rutin penjagaan yang boleh dijangka, dan ruang rehat penjaga amat penting.',
      },
    },
    {
      name: {
        en: 'Masking / Camouflaging Profile (common in girls)',
        bm: 'Profil Penyamaran Diri / Masking (kerap pada kanak-kanak perempuan)',
      },
      detail: {
        en: 'Many autistic girls and polite boys survive school by forcing eye contact, copying classmates, rehearsing scripts, and hiding stims. Because they seem quiet in class, teachers miss the strain until intense home meltdowns, anxiety, or school refusal appear.',
        bm: 'Ramai kanak-kanak perempuan autisme dan anak lelaki yang sopan bertahan di sekolah dengan memaksa bertentang mata, meniru rakan, menghafal skrip perbualan, dan menyembunyikan stimming. Kerana kelihatan tenang di kelas, guru terlepas pandang tekanan tersebut sehingga muncul meltdown teruk di rumah, kebimbangan, atau enggan ke sekolah.',
      },
    },
  ],
  brainAndNervousSystem: {
    en: 'Autistic brains often process raw sensory details more intensely (hearing fluorescent hums, noticing tag textures, smelling strong foods) and experience deep single-channel focus (monotropism). Shifting abruptly out of that focus can feel physically jarring. Crucially, learn the Meltdown vs Tantrum distinction: a TANTRUM is goal-directed (wanting a toy or escaping a chore, watching for audience reaction, easing when the goal is resolved), whereas a MELTDOWN (or quiet shutdown) is an involuntary nervous-system overload where the child cannot think, negotiate, or stop on command. Similarly, safe stimming (hand flapping, rocking, humming, spinning objects) is the body releasing stress and stabilizing sensory balance, never misbehavior.',
    bm: 'Otak autistik kerap memproses butiran deria secara lebih tajam (mendengar dengungan lampu, merasai label baju, menghidu bau makanan yang kuat) dan mempunyai fokus tunggal yang mendalam (monotropisme). Bertukar secara mendadak keluar daripada fokus itu boleh terasa seperti kejutan fizikal. Paling penting, fahami perbezaan Meltdown lawan Tantrum: TANTRUM bermotifkan tujuan (mahu mainan atau mengelak tugasan, melihat reaksi orang dewasa, dan mereda apabila tujuan selesai), manakala MELTDOWN (atau shutdown senyap) ialah beban lampau sistem saraf di luar kawalan di mana anak tidak mampu berfikir, berunding, atau berhenti apabila disuruh. Begitu juga, stimming yang selamat (mengepak tangan, mengayun badan, bersenandung, memutar objek) ialah cara tubuh melepaskan tekanan dan menstabilkan deria, bukan nakal.',
  },
  hiddenStrengths: [
    {
      en: 'Extraordinary deep focus and mastery inside areas of genuine passion',
      bm: 'Fokus mendalam yang luar biasa dan penguasaan tinggi dalam bidang minat sebenar',
    },
    {
      en: 'Honesty, sincerity, and low tolerance for hypocrisy or unfair rules',
      bm: 'Kejujuran, keikhlasan, dan prinsip yang kuat terhadap keadilan serta kebenaran',
    },
    {
      en: 'Remarkable pattern recognition, memory for details, and visual thinking',
      bm: 'Kebolehan luar biasa mengecam pola, ingatan terperinci, dan pemikiran visual',
    },
    {
      en: 'Calm reliability and comfort inside clear, honest routines',
      bm: 'Ketekunan dan kestabilan dalam rutin yang jelas serta jujur',
    },
    {
      en: 'Deep loyalty and authentic connection once trust and comfort are built',
      bm: 'Kesetiaan mendalam dan hubungan yang tulus setelah rasa percaya terbina',
    },
    {
      en: 'Original creativity unburdened by following peer trends blindly',
      bm: 'Kreativiti asli yang tidak terikat kepada tekanan ikut-ikutan rakan sebaya',
    },
  ],
  commonCoOccurrences: {
    en: 'Autism frequently overlaps with ADHD (around 40 to 50 percent), sensory processing differences, speech and language delays, anxiety, sleep disturbances, gastrointestinal discomfort (constipation or reflux that can trigger sudden irritability), developmental coordination challenges, and, in some children, global developmental delay or epilepsy. Sudden unexplained behavior spikes always warrant checking physical pain, ears, teeth, constipation, and sleep first.',
    bm: 'Autisme kerap bertindih dengan ADHD (sekitar 40 hingga 50 peratus), perbezaan pemprosesan deria, kelewatan pertuturan dan bahasa, kebimbangan, gangguan tidur, ketidakselesaan perut (sembelit atau refluks yang boleh mencetuskan mudah marah secara tiba-tiba), cabaran koordinasi motor, serta pada sebahagian kanak-kanak, kelewatan perkembangan menyeluruh atau sawan. Lonjakan tingkah laku yang tiba-tiba tanpa sebab jelas sentiasa wajar diperiksa dari sudut kesakitan fizikal, telinga, gigi, sembelit, dan tidur dahulu.',
  },
  earlySignsByAge: [
    {
      ageBand: {
        en: 'Ages 12 to 24 months (M-CHAT screening window)',
        bm: 'Usia 12 hingga 24 bulan (tempoh saringan M-CHAT)',
      },
      signs: [
        {
          en: 'Limited pointing to share interest (pointing to show a bird or plane), reduced response to name despite normal hearing, or rare waving/clapping',
          bm: 'Kurang menunjuk untuk berkongsi minat (contohnya menunjuk burung atau kapal terbang), kurang menyahut apabila dipanggil nama walaupun pendengaran normal, atau jarang melambai dan menepuk tangan',
        },
        {
          en: 'Strong fascination with spinning wheels, lining up objects, lights, or sensory textures over peekaboo and social games',
          bm: 'Minat sangat mendalam pada roda berputar, menyusun objek berbaris, cahaya, atau tekstur deria berbanding permainan sosial seperti cak-cak',
        },
        {
          en: 'Any loss of previously spoken words, babbling, eye contact, or gestures (regression deserves prompt medical evaluation)',
          bm: 'Sebarang kehilangan perkataan, bunyi membebel, bertentang mata, atau isyarat yang pernah dikuasai (kemerosotan memerlukan penilaian perubatan segera)',
        },
      ],
    },
    {
      ageBand: {
        en: 'Ages 2 to 5 years (toddler and preschool / tadika)',
        bm: 'Usia 2 hingga 5 tahun (anak kecil dan prasekolah / tadika)',
      },
      signs: [
        {
          en: 'Delayed spoken language or echolalia (repeating cartoon phrases meaningfully to express feelings or needs)',
          bm: 'Kelewatan pertuturan atau ekolalia (mengulang dialog kartun secara bermakna untuk meluahkan perasaan atau keperluan)',
        },
        {
          en: 'Intense distress at haircuts, loud blenders, unfamiliar toilets, food texture changes, or unexpected route switches',
          bm: 'Tekanan amat tinggi semasa gunting rambut, bunyi pengisar kuat, tandas asing, perubahan tekstur makanan, atau pertukaran laluan mengejut',
        },
        {
          en: 'Prefers solo play beside peers rather than back-and-forth pretend play; uses hand-leading to request items',
          bm: 'Lebih gemar bermain sendiri bersebelahan rakan berbanding main peranan bersambut; menarik tangan ibu bapa untuk meminta barang',
        },
      ],
    },
    {
      ageBand: {
        en: 'Ages 6 to 12 years (primary school / sekolah rendah)',
        bm: 'Usia 6 hingga 12 tahun (sekolah rendah)',
      },
      signs: [
        {
          en: 'Literal understanding of idioms, sarcasm, or flexible playground rules; intense distress when fairness feels broken',
          bm: 'Memahami simpulan bahasa, sindiran, atau peraturan permainan secara literal; sangat tertekan apabila rasa keadilan dilanggar',
        },
        {
          en: 'After-school restraint collapse: holds calm posture in class, then melts down or shuts down safely at home',
          bm: 'Runtuhan emosi selepas sekolah: menahan diri dengan tenang di kelas, lalu meltdown atau membisu di ruang selamat rumah',
        },
        {
          en: 'Deep knowledge of niche interests and difficulty shifting attention smoothly away from preferred routines or projects',
          bm: 'Pengetahuan sangat mendalam dalam minat khusus dan sukar beralih tumpuan dengan lancar daripada rutin atau projek kegemaran',
        },
      ],
    },
    {
      ageBand: {
        en: 'Ages 13 to 17 years (secondary school / sekolah menengah)',
        bm: 'Usia 13 hingga 17 tahun (sekolah menengah)',
      },
      signs: [
        {
          en: 'Social exhaustion as peer groups become complex, indirect, and noisy; rising anxiety or autistic burnout',
          bm: 'Keletihan sosial apabila pergaulan sebaya menjadi lebih rumit, tersirat, dan bising; peningkatan kebimbangan atau kelesuan autistik',
        },
        {
          en: 'Strong need for solitude, predictability, and clear written expectations rather than vague group instructions',
          bm: 'Keperluan tinggi terhadap ruang bersendirian, jadual boleh dijangka, dan arahan bertulis yang jelas berbanding arahan kumpulan yang kabur',
        },
        {
          en: 'Struggles with puberty sensory changes, body cues (hunger/thirst/fatigue), and navigating identity honestly',
          bm: 'Cabaran perubahan deria akil baligh, isyarat tubuh (lapar, dahaga, penat), dan mencari identiti diri secara jujur',
        },
      ],
    },
  ],
  mythsVsReality: [
    {
      myth: {
        en: 'Autistic children do not feel empathy or want love.',
        bm: 'Kanak-kanak autisme tidak mempunyai empati atau tidak mahu kasih sayang.',
      },
      reality: {
        en: 'Many autistic children feel empathy intensely; they simply express care and connect differently (sitting side by side, sharing facts, quiet loyalty) rather than through forced eye contact or hugs.',
        bm: 'Ramai kanak-kanak autisme merasai empati dengan sangat mendalam; mereka cuma menunjukkan kasih sayang dan berhubungan secara berbeza (duduk bersebelahan, berkongsi fakta, kesetiaan senyap), bukan melalui paksaan bertentang mata atau pelukan.',
      },
    },
    {
      myth: {
        en: 'Using picture cards or AAC devices stops a child from talking.',
        bm: 'Menggunakan kad gambar atau peranti AAC menghalang anak daripada bercakap.',
      },
      reality: {
        en: 'Research consistently shows AAC does NOT delay speech. Lowering communication frustration reduces anxiety and often unlocks spoken words alongside lifelong expression.',
        bm: 'Kajian secara konsisten membuktikan AAC TIDAK melambatkan pertuturan. Mengurangkan kekecewaan berkomunikasi menurunkan kebimbangan dan kerap membantu kemunculan perkataan lisan di samping laluan ekspresi sepanjang hayat.',
      },
    },
    {
      myth: {
        en: 'Vaccines or cold parenting cause autism.',
        bm: 'Vaksin atau didikan dingin ibu bapa menjadi punca autisme.',
      },
      reality: {
        en: 'Massive global studies prove vaccines do not cause autism, and warm parenting cannot prevent neurological wiring. Autism is a natural neurodevelopmental variation rooted in early brain development.',
        bm: 'Kajian global berskala besar membuktikan vaksin tidak menyebabkan autisme, dan didikan mesra bukan punca ia berlaku. Autisme ialah variasi perkembangan saraf semula jadi sejak awal pembentukan otak.',
      },
    },
    {
      myth: {
        en: 'Safe stimming like hand flapping must be stopped so the child looks normal.',
        bm: 'Stimming selamat seperti mengepak tangan mesti dihentikan supaya anak kelihatan normal.',
      },
      reality: {
        en: 'Suppressing harmless stimming traps stress inside the body and worsens anxiety and meltdowns. Intervene only if a movement causes physical injury, offering a safer sensory swap.',
        bm: 'Menyekat stimming yang tidak berbahaya memerangkap tekanan dalam tubuh serta memburukkan kebimbangan dan meltdown. Campur tangan hanya jika pergerakan itu mencederakan diri, dengan menawarkan pilihan deria yang lebih selamat.',
      },
    },
    {
      myth: {
        en: 'A meltdown in public means the child is spoiled and needs firmer scolding.',
        bm: 'Meltdown di tempat awam bermakna anak dimanjakan dan perlu dimarahi lebih keras.',
      },
      reality: {
        en: 'A meltdown is sensory and nervous-system overload, like an overheated phone shutting down. Scolding adds fire; lowering noise, moving to calm space, and keeping safety restores recovery.',
        bm: 'Meltdown ialah beban lampau deria dan sistem saraf, ibarat telefon yang terlalu panas lalu terpadam. Memarahi hanya menambah bahang; mengurangkan bunyi, beralih ke ruang tenang, dan menjaga keselamatan membantu pemulihan.',
      },
    },
    {
      myth: {
        en: 'Autism only looks like non-speaking boys who avoid everyone.',
        bm: 'Autisme hanya kelihatan seperti budak lelaki yang tidak bercakap dan menjauhi semua orang.',
      },
      reality: {
        en: 'Autism is a broad spectrum. Many autistic children, especially girls, are verbal, warm, imaginative, and deeply social yet exhausted by masking and sensory overload.',
        bm: 'Autisme ialah spektrum yang luas. Ramai kanak-kanak autisme, khususnya perempuan, petah bercakap, mesra, berimaginasi tinggi, dan suka berkawan tetapi sangat letih akibat penyamaran diri (masking) dan beban deria.',
      },
    },
  ],
  dailyHomeToolkit: [
    {
      title: {
        en: 'Meltdown Response Protocol (Safety First, Talk Later)',
        bm: 'Protokol Menghadapi Meltdown (Selamat Dahulu, Bincang Kemudian)',
      },
      summary: {
        en: 'Know the moment a tantrum differs from an overload meltdown so you respond with calm neurology instead of power struggles.',
        bm: 'Kenali perbezaan tantrum daripada meltdown beban lampau supaya anda bertindak balas dengan tenang, bukan pertarungan kuasa.',
      },
      steps: [
        {
          en: 'Stop talking, lecturing, and negotiating. During overload, extra words sound like painful static.',
          bm: 'Hentikan bercakap, membebel, dan berunding. Semasa beban lampau, perkataan tambahan kedengaran seperti bunyi bising yang menyakitkan.',
        },
        {
          en: 'Clear physical hazards, lower lights and volume, offer ear defenders or a weighted blanket/quiet corner, and guard exits calmly.',
          bm: 'Alihkan benda berbahaya, malapkan lampu dan bunyi, tawarkan penutup telinga atau sudut tenang, dan jaga laluan keluar dengan tenang.',
        },
        {
          en: 'Stay softly present at a respectful distance until breathing slows. Offer water and silent comfort; save teaching for calm hours later.',
          bm: 'Kekal hadir secara lembut pada jarak yang dihormati sehingga nafas perlahan. Tawarkan air dan ketenangan senyap; simpan pengajaran untuk waktu tenang kemudian.',
        },
      ],
    },
    {
      title: {
        en: 'Visual Countdowns & First-Then Boards',
        bm: 'Kiraan Masa Visual & Papan Mula-Kemudian',
      },
      summary: {
        en: 'Predictability lowers cortisol immediately. Spoken promises vanish; visual boards stay steady.',
        bm: 'Kebolehjangkaan menurunkan hormon tekanan serta-merta. Janji lisan cepat hilang; papan visual kekal jelas di depan mata.',
      },
      steps: [
        {
          en: 'Use simple First-Then phrasing and picture cards: First brush teeth, Then Lego time. Never sneak surprises onto the Then slot.',
          bm: 'Gunakan frasa dan kad gambar Mula-Kemudian yang ringkas: Mula gosok gigi, Kemudian main Lego. Jangan tambah syarat mengejut pada bahagian Kemudian.',
        },
        {
          en: 'Show a visual strip of the day (3 to 6 icons) and preview any change early in the morning before leaving home.',
          bm: 'Tunjukkan jalur jadual visual harian (3 hingga 6 ikon) dan maklumkan sebarang perubahan lebih awal pada waktu pagi sebelum keluar rumah.',
        },
        {
          en: 'Pair transitions with countdown timers (5, 2, 1 minute) plus a concrete bridge object the child can carry to the next room.',
          bm: 'Gandingkan peralihan dengan pemasa visual (5, 2, 1 minit) bersama satu objek peneman yang boleh dibawa anak ke bilik seterusnya.',
        },
      ],
    },
    {
      title: {
        en: 'Safe Stimming & Low-Demand Sensory Haven',
        bm: 'Stimming Selamat & Sudut Tenang Deria Rendah',
      },
      summary: {
        en: 'Create one corner at home where the nervous system can drop its armor and reset safely.',
        bm: 'Wujudkan satu sudut di rumah di mana sistem saraf boleh berehat sepenuhnya tanpa tekanan.',
      },
      steps: [
        {
          en: 'Set up a soft floor nook with dim lighting, cushions, soft blanket, headphones, and favorite calming textures or books.',
          bm: 'Sediakan sudut lantai lembut dengan lampu malap, kusyen, selimut lembut, fon kepala, dan tekstur atau buku penenang kegemaran.',
        },
        {
          en: 'Welcome harmless stimming (rocking, flapping, humming). Redirect only harmful habits (head-banging or biting) to safe alternatives like chewy tubes or pillow crashes.',
          bm: 'Terima stimming yang tidak berbahaya (mengayun badan, mengepak tangan, bersenandung). Alihkan tabiat mencederakan (menghantuk kepala atau menggigit) kepada pilihan selamat seperti tiub kunyah atau melompat atas kusyen.',
        },
        {
          en: 'Cut tags off clothes, choose breathable cotton fabrics (including baju melayu/kurung linings), and honour sensory food tolerances gently.',
          bm: 'Gunting label baju, pilih fabrik kapas yang selesa (termasuk alas baju Melayu atau baju kurung), dan hormati had tekstur makanan anak dengan lembut.',
        },
      ],
    },
    {
      title: {
        en: 'Total Communication & AAC Access',
        bm: 'Komunikasi Menyeluruh & Akses AAC',
      },
      summary: {
        en: 'Every attempt to connect counts: pointing, hand-leading, picture cards, sign, echolalia, and speech-generating apps.',
        bm: 'Setiap usaha untuk berhubung amat bernilai: menunjuk, menarik tangan, kad gambar, isyarat, ekolalia, dan aplikasi suara.',
      },
      steps: [
        {
          en: 'Keep low-tech visual choice boards (water, snack, break, toilet, hug, stop) visible in the kitchen, living room, and car.',
          bm: 'Letakkan papan pilihan bergambar ringkas (air, snek, rehat, tandas, peluk, berhenti) di dapur, ruang tamu, dan kereta.',
        },
        {
          en: 'Pause 5 to 10 quiet seconds after asking something so slower auditory processing has room to answer.',
          bm: 'Tunggu 5 hingga 10 saat secara senyap selepas bertanya supaya otak mempunyai ruang memproses bunyi dan memberi jawapan.',
        },
        {
          en: 'Validate echolalia warmly: if a child quotes a cartoon line about rain when sad, respond to the feeling behind the script.',
          bm: 'Iktiraf ekolalia dengan mesra: jika anak mengulang dialog kartun tentang hujan ketika sedih, balaslah perasaan di sebalik skrip tersebut.',
        },
      ],
    },
    {
      title: {
        en: 'Raya, Masjid & Kenduri Sensory Prep',
        bm: 'Persediaan Deria untuk Raya, Masjid & Kenduri',
      },
      summary: {
        en: 'Malaysian gatherings brim with love, sound, crowds, perfume, and heat. Smart prep lets your child belong without suffering.',
        bm: 'Majlis di Malaysia penuh kasih sayang, tetapi juga bunyi kuat, orang ramai, minyak wangi, dan panas. Persediaan bijak membolehkan anak turut serta tanpa sengsara.',
      },
      steps: [
        {
          en: 'Preview photos of the house or masjid the day before, pack a grab-bag (ear defenders, familiar safe snacks, cooling towel, tablet/fidget, spare soft clothes).',
          bm: 'Tunjukkan gambar rumah atau masjid sehari lebih awal, siapkan beg kecemasan (penutup telinga, snek selamat yang biasa, tuala sejuk, mainan fokus, baju lembut ganti).',
        },
        {
          en: 'Claim a quiet bedroom or veranda escape plan with the host ahead of time, and give your child explicit permission to skip forced hugs or salam.',
          bm: 'Minta izin tuan rumah lebih awal untuk menggunakan bilik tenang atau beranda sebagai ruang rehat, dan beri anak kebenaran jelas untuk menolak pelukan atau salam yang dipaksa.',
        },
        {
          en: 'Choose shorter visits (45 to 90 minutes) during off-peak hours, and protect a completely quiet recovery afternoon afterward.',
          bm: 'Pilih kunjungan singkat (45 hingga 90 minit) pada waktu kurang sesak, dan lindungi waktu petang yang benar-benar tenang untuk pemulihan selepas itu.',
        },
      ],
    },
    {
      title: {
        en: 'Sleep, Body Cues & Energy Accounting',
        bm: 'Tidur, Isyarat Tubuh & Pengurusan Tenaga',
      },
      summary: {
        en: 'Many autistic children have lower interoception (harder to notice hunger, thirst, pain, or exhaustion until meltdown hits).',
        bm: 'Ramai kanak-kanak autisme kurang peka pada isyarat dalaman tubuh (sukar menyedari lapar, dahaga, sakit, atau letih sehingga meltdown berlaku).',
      },
      steps: [
        {
          en: 'Offer water, toilet prompts, and crunchy/safe snacks on predictable visual schedules rather than waiting for verbal complaints.',
          bm: 'Tawarkan air, peringatan tandas, dan snek selamat mengikut jadual visual tetap tanpa menunggu anak mengadu.',
        },
        {
          en: 'Keep bedtime rhythm sensory-consistent: warm bath, blackout curtains, cool room, predictable story order, and minimal surprises.',
          bm: 'Pastikan rutin tidur konsisten secara deria: mandi air suam, langsir gelap, bilik sejuk, urutan cerita sama, dan minimum kejutan.',
        },
        {
          en: 'Treat school or social days like draining battery life: always schedule quiet low-demand recharging before adding tuition or errands.',
          bm: 'Anggap hari sekolah atau majlis sosial seperti penggunaan bateri: sentiasa jadualkan ruang cas semula yang senyap sebelum menambah tuisyen atau urusan luar.',
        },
      ],
    },
  ],
  parentScripts: [
    {
      situation: {
        en: 'Sensory meltdown in a crowded mall or kenduri',
        bm: 'Meltdown deria di pusat beli-belah sesak atau kenduri',
      },
      insteadOf: {
        en: 'Stop screaming right now! People are staring at us, behave yourself!',
        bm: 'Berhenti menjerit sekarang! Semua orang tengok kita, jaga perangai!',
      },
      trySaying: {
        en: 'Too loud. Safe spot now. I am right beside you.',
        bm: 'Terlalu bising. Jom ke tempat tenang sekarang. Saya ada di sebelah kamu.',
      },
      whyItWorks: {
        en: 'Tiny calm phrases cut through auditory overload, prioritizing safety and dignity over bystanders’ opinions.',
        bm: 'Ayat ringkas yang tenang mampu menembusi beban bunyi, mengutamakan keselamatan dan maruah anak berbanding pandangan orang sekeliling.',
      },
    },
    {
      situation: {
        en: 'Unexpected change in routine (favourite outing cancelled by rain)',
        bm: 'Perubahan rutin mengejut (aktiviti kegemaran batal kerana hujan)',
      },
      insteadOf: {
        en: 'It is just rain, stop acting like the world ended!',
        bm: 'Cuma hujan sahaja, jangan buat macam dunia nak kiamat!',
      },
      trySaying: {
        en: 'The park plan changed because of rain and that feels huge. Let us swap the card on our board: First indoor tent, Then warm Milo.',
        bm: 'Rancangan taman bertukar sebab hujan dan itu memang terasa besar. Jom tukar kad di papan kita: Mula khemah ruang tamu, Kemudian Milo suam.',
      },
      whyItWorks: {
        en: 'Makes the pivot visible and honest while respecting how jarring sudden unpredictability feels.',
        bm: 'Menjadikan pertukaran itu jelas dilihat dan jujur sambil menghormati betapa mengejutkannya perubahan mendadak bagi anak.',
      },
    },
    {
      situation: {
        en: 'Refusing forced hugs or cheek kisses from relatives during Raya',
        bm: 'Menolak pelukan atau ciuman paksa daripada saudara-mara semasa Raya',
      },
      insteadOf: {
        en: 'Do not be shy and rude! Go hug Mak Ngah right now!',
        bm: 'Jangan malu dan sombong! Pergi peluk Mak Ngah sekarang!',
      },
      trySaying: {
        en: 'You get to choose how to greet. Would you like to wave hello, give a fist bump, or say Assalamualaikum from right here beside me?',
        bm: 'Kamu boleh pilih cara nak menyapa. Nak lambai tangan, laga penumbuk, atau beri Assalamualaikum dari sebelah saya di sini?',
      },
      whyItWorks: {
        en: 'Teaches respectful adab alongside bodily autonomy and protects your child from sensory panic around strangers.',
        bm: 'Mengajar adab menghormati seiring hak keselamatan tubuh dan melindungi anak daripada panik deria berhadapan orang ramai.',
      },
    },
    {
      situation: {
        en: 'Post-school masking crash (snapping, crying, or shutting down at home)',
        bm: 'Kelesuan penyamaran diri selepas sekolah (meragam, menangis, atau diam kaku di rumah)',
      },
      insteadOf: {
        en: 'Why are you an angel for your teacher and so difficult with us?',
        bm: 'Kenapa dengan cikgu kamu baik sangat tapi dengan kami jadi susah?',
      },
      trySaying: {
        en: 'You held everything together so hard at school all day. No questions yet. Go rest in your quiet corner and I will bring your snack.',
        bm: 'Kamu dah bertahan kuat sepanjang hari di sekolah. Tiada soalan lagi buat masa ini. Pergi berehat di sudut tenang dan saya bawakan snek kamu.',
      },
      whyItWorks: {
        en: 'Honors the home as a safe landing zone and replaces guilt with predictable sensory recovery.',
        bm: 'Menjadikan rumah ruang mendarat yang selamat serta menggantikan rasa bersalah dengan pemulihan deria yang boleh dijangka.',
      },
    },
    {
      situation: {
        en: 'Communication frustration when child cannot find words',
        bm: 'Kekecewaan berkomunikasi apabila anak tidak dapat mencari perkataan',
      },
      insteadOf: {
        en: 'Use your words properly! I will not give it until you say it clearly.',
        bm: 'Cakap betul-betul guna mulut! Saya tak bagi selagi kamu tak sebut jelas.',
      },
      trySaying: {
        en: 'I want to understand you. Show me on the picture board, point, or bring me the cup. All ways of telling me count.',
        bm: 'Saya nak faham kamu. Tunjukkan pada papan gambar, tunjuk dengan jari, atau bawakan cawan. Semua cara bercerita diterima.',
      },
      whyItWorks: {
        en: 'Lowers frustration immediately, keeps dignity intact, and reinforces trust that communication works.',
        bm: 'Menurunkan kekecewaan serta-merta, menjaga maruah anak, dan mengukuhkan kepercayaan bahawa berkomunikasi itu berkesan.',
      },
    },
    {
      situation: {
        en: 'Loud masjid speaker or crowded congregation overwhelm',
        bm: 'Beban bunyi pembesar suara masjid atau jemaah yang sesak',
      },
      insteadOf: {
        en: 'Be brave! You cannot wear headphones inside the mosque.',
        bm: 'Kena berani! Mana boleh pakai fon kepala dalam masjid.',
      },
      trySaying: {
        en: 'We can bring your quiet ear defenders and stand near the breezy back corner. Allah welcomes you just as you are.',
        bm: 'Kita boleh bawa penutup telinga lembut dan berdiri di sudut belakang yang berangin. Allah menyambut kehadiran kamu seadanya.',
      },
      whyItWorks: {
        en: 'Associates the house of Allah with peace and welcome rather than sensory pain and shame.',
        bm: 'Mengaitkan rumah Allah dengan ketenangan dan sambutan mesra, bukan kesakitan deria dan rasa malu.',
      },
    },
  ],
  schoolAndTherapySupport: [
    {
      therapyOrSupport: {
        en: 'Speech-Language Therapy (SLP) & AAC',
        bm: 'Terapi Pertuturan-Bahasa (SLP) & AAC',
      },
      role: {
        en: 'Supports total communication: spoken language, gesture, social communication, and low- or high-tech AAC so every child has a reliable voice.',
        bm: 'Menyokong komunikasi menyeluruh: pertuturan lisan, isyarat, komunikasi sosial, serta AAC berteknologi rendah atau tinggi supaya setiap anak memiliki suara yang boleh diharap.',
      },
      malaysiaAccess: {
        en: 'KKM hospital SLP units (including mandatory audiology hearing screening per CPG), university clinics, NASOM, and private SLP centres.',
        bm: 'Unit SLP hospital KKM (termasuk ujian pendengaran audiologi wajib mengikut CPG), klinik universiti, NASOM, dan pusat SLP swasta.',
      },
    },
    {
      therapyOrSupport: {
        en: 'Occupational Therapy (OT) & Sensory Integration',
        bm: 'Terapi Cara Kerja (OT) & Integrasi Deria',
      },
      role: {
        en: 'Addresses sensory regulation, daily living independence (dressing, toileting, eating), fine-motor stamina, and safe home/classroom adaptations.',
        bm: 'Membantu pengawalan deria, kemandirian urus diri harian (memakai baju, tandas, makan), daya tahan motor halus, serta penyesuaian rumah dan kelas yang selamat.',
      },
      malaysiaAccess: {
        en: 'KKM hospitals and selected Klinik Kesihatan, PERMATA Kurnia, PDK centres, NGO programmes, and registered private paediatric OT clinics.',
        bm: 'Hospital KKM dan Klinik Kesihatan terpilih, PERMATA Kurnia, pusat PDK, program NGO, serta klinik OT pediatrik swasta berdaftar.',
      },
    },
    {
      therapyOrSupport: {
        en: 'Early Intervention: PERMATA Kurnia, NASOM & PDK',
        bm: 'Intervensi Awal: PERMATA Kurnia, NASOM & PDK',
      },
      role: {
        en: 'Builds school readiness, communication, play, and self-care through structured, compassionate parent-partnered programmes before age 7.',
        bm: 'Membina kesediaan sekolah, komunikasi, permainan, dan urus diri melalui program berstruktur penuh kasih sayang bersama ibu bapa sebelum usia 7 tahun.',
      },
      malaysiaAccess: {
        en: 'PERMATA Kurnia (MOE, ages 2 to 6, Malaysian citizen with OKU card & panel assessment); NASOM (NGO early intervention centres nationwide); PDK (JKM community-based rehabilitation).',
        bm: 'PERMATA Kurnia (KPM, usia 2 hingga 6 tahun, warganegara dengan kad OKU & penilaian panel); NASOM (pusat intervensi awal NGO di seluruh negara); PDK (Pemulihan Dalam Komuniti JKM).',
      },
    },
    {
      therapyOrSupport: {
        en: 'School Pathways: 3PK, PPI & PPKI',
        bm: 'Laluan Sekolah: 3PK, PPI & PPKI',
      },
      role: {
        en: 'Matches learning environment to real needs: full or partial mainstream inclusion (PPI) with visual supports and quiet breaks, or smaller adapted classes (PPKI).',
        bm: 'Menyesuaikan suasana pembelajaran mengikut keperluan sebenar: inklusif arus perdana penuh atau separa (PPI) dengan sokongan visual dan rehat tenang, atau kelas khas bersaiz kecil (PPKI).',
      },
      malaysiaAccess: {
        en: 'Engage Pusat Perkhidmatan Pendidikan Khas (3PK) and district education offices (PPD) prior to Year 1 for profiling and placement.',
        bm: 'Hubungi Pusat Perkhidmatan Pendidikan Khas (3PK) dan Pejabat Pendidikan Daerah (PPD) sebelum Tahun 1 bagi penilaian profil dan penempatan.',
      },
    },
  ],
  islamicAndRahmahLens: {
    principle: {
      en: 'Rahmah (mercy) and honoring fitrah: Every child carries a unique amanah and spiritual dignity. The Prophet (peace be upon him) carried children during prayer, softened rules for those under hardship, and met each companion at their own manner of heart.',
      bm: 'Rahmah (kasih sayang) dan memuliakan fitrah: Setiap anak membawa amanah serta maruah rohani yang unik. Rasulullah SAW mendukung kanak-kanak ketika solat, memudahkan beban bagi mereka yang kesukaran, dan menyantuni setiap sahabat mengikut rentak hati mereka masing-masing.',
    },
    worshipAdaptation: {
      en: 'Build gentle, sensory-safe spiritual habits: visual wudu steps on the bathroom wall, soft breathable telekung or kain pelikat, ear defenders at crowded mosques, quiet home family prayer corners, and connecting special interests to gratitude for Allah’s creation. Allah knows the sincerity of a quiet heart.',
      bm: 'Bina tabiat rohani yang lembut dan mesra deria: langkah wuduk bergambar di dinding bilik air, telekung atau kain pelikat kapas yang lembut, penutup telinga di masjid sesak, sudut solat keluarga yang tenang di rumah, dan mengaitkan minat khusus anak dengan rasa syukur atas ciptaan Allah. Allah Maha Mengetahui keikhlasan hati yang tenang.',
    },
    duaOrAnchor: {
      en: 'Quranic family dua: Rabbana hablana min azwajina wa dhurriyyatina qurrata a’yun (Our Lord, grant us from our spouses and offspring comfort to our eyes, Surah al-Furqan 25:74). Trust that calm love today is itself an act of ibadah.',
      bm: 'Doa keluarga al-Quran: Rabbana hablana min azwajina wa dhurriyyatina qurrata a’yun (Wahai Tuhan kami, kurniakanlah kepada kami pasangan dan zuriat kami penyejuk mata, Surah al-Furqan 25:74). Yakinlah bahawa kasih sayang tenang hari ini ialah satu bentuk ibadah.',
    },
  },
  whenToSeekImmediateEvaluation: [
    {
      en: 'Any loss of previously learned speech, pointing, eye contact, or social engagement at any age',
      bm: 'Sebarang kehilangan pertuturan, perbuatan menunjuk, bertentang mata, atau interaksi sosial yang pernah dikuasai pada bila-bila usia',
    },
    {
      en: 'No babbling or pointing by 12 months, no single words by 16 months, no two-word phrases by 24 months, or positive M-CHAT screening at Klinik Kesihatan',
      bm: 'Tiada membebel atau menunjuk pada 12 bulan, tiada perkataan tunggal pada 16 bulan, tiada frasa dua perkataan pada 24 bulan, atau saringan M-CHAT positif di Klinik Kesihatan',
    },
    {
      en: 'Self-injurious behaviours (head banging, intense biting) or elopement risks (bolting toward roads or water)',
      bm: 'Tingkah laku mencederakan diri (menghantuk kepala, menggigit kuat) atau risiko melarikan diri ke jalan raya atau air',
    },
    {
      en: 'Severe feeding restrictions causing weight loss, dehydration, or nutritional deficiencies',
      bm: 'Had pemakanan yang sangat teruk sehingga menyebabkan penurunan berat badan, dehidrasi, atau kekurangan zat',
    },
    {
      en: 'Extreme anxiety, prolonged shutdowns, school refusal, or sudden unexplained distress spikes (rule out pain, ear infection, constipation, or seizures)',
      bm: 'Kebimbangan melampau, shutdown berpanjangan, enggan ke sekolah, atau lonjakan tekanan tiba-tiba tanpa sebab jelas (periksa sakit fizikal, jangkitan telinga, sembelit, atau sawan)',
    },
  ],
  relatedBookNumbers: [1, 3, 8, 9, 13, 20, 24, 26, 36, 38, 40],
  relatedPlaybookIds: [
    'tantrums-meltdowns',
    'screens-clutter-overstimulation',
    'sleep-exhaustion',
    'salah-quran-adab',
    'sibling-rivalry-jealousy',
    'bullying-aggressor-and-victim',
  ],
  verifiedSources: [
    'Ministry of Health Malaysia (KKM / MaHTAS) Clinical Practice Guidelines: Management of Autism Spectrum Disorder in Children and Adolescents',
    'American Academy of Pediatrics (AAP): Identification, Evaluation, and Management of Children With Autism Spectrum Disorder',
    'NICE Clinical Guideline CG170: Autism spectrum disorder in under 19s: support and management',
    'World Health Organization (WHO) & CDC Learn the Signs. Act Early. Developmental Milestones',
    'PERMATA Kurnia (Ministry of Education Malaysia) & The National Autism Society of Malaysia (NASOM) Programme Frameworks',
    'Mona Delahooke, PhD: Beyond Behaviors (Neurodiversity-Affirming & Nervous-System Framework)',
  ],
};
