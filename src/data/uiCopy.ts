import type {
  AgeStageId,
  BilingualText,
  Lang,
  ParentRole,
  Pillar,
  StudioTab,
} from '../types/parenting';

export type AppView =
  | 'atlas'
  | 'start'
  | 'studio'
  | 'compass'
  | 'playbooks'
  | 'library'
  | 'abi-ummi'
  | 'convergence'
  | 'special-needs'
  | 'quick-guide'
  | 'kitchen';

export type StudioTabId = StudioTab;

export const t = (text: BilingualText, lang: Lang): string => text[lang];

export const ROLE_LABELS: Record<ParentRole, BilingualText> = {
  abi: { en: 'Father', bm: 'Ayah' },
  ummi: { en: 'Mother', bm: 'Ibu' },
  both: { en: 'Parents', bm: 'Ibu & Ayah' },
  'single-father': { en: 'Single Father', bm: 'Ayah Tunggal' },
  'single-mother': { en: 'Single Mother', bm: 'Ibu Tunggal' },
};

export const PILLAR_LABELS: Record<
  Pillar,
  {
    name: BilingualText;
    range: BilingualText;
    subtitle: BilingualText;
  }
> = {
  science: {
    name: { en: 'Brain & Developmental Science', bm: 'Sains Otak & Perkembangan' },
    range: { en: 'Books 1 to 20', bm: 'Buku 1 hingga 20' },
    subtitle: {
      en: 'Interpersonal neurobiology, emotion coaching, attachment, and nervous system safety.',
      bm: 'Neurobiologi hubungan insan, bimbingan emosi, ikatan kasih, dan ketenangan sistem saraf.',
    },
  },
  practice: {
    name: { en: 'Practical Global Craft', bm: 'Amalan Keibubapaan Sejagat' },
    range: { en: 'Books 21 to 35', bm: 'Buku 21 hingga 35' },
    subtitle: {
      en: 'Cross-cultural habits, Montessori autonomy, peaceful boundaries, sleep, and outdoor play.',
      bm: 'Tabiat lintas budaya, autonomi Montessori, sempadan tenang, tidur, dan permainan alam.',
    },
  },
  islamic: {
    name: { en: 'Islamic Tarbiyah & Prophetic Wisdom', bm: 'Tarbiyah Islami & Hikmah Nabawi' },
    range: { en: 'Books 36 to 50', bm: 'Buku 36 hingga 50' },
    subtitle: {
      en: 'Classical care of childhood, prophetic mercy, soul refinement, and moral strength.',
      bm: 'Penjagaan fitrah klasik, rahmah Nabawi, penyucian jiwa, dan kekuatan akhlak.',
    },
  },
};

export const AGE_STAGE_LABELS: Record<AgeStageId, BilingualText> = {
  newborn: { en: 'Newborn (0 to 12m)', bm: 'Bayi (0 hingga 12 bln)' },
  toddler: { en: 'Toddler (1 to 3y)', bm: 'Anak Kecil (1 hingga 3 thn)' },
  early: { en: 'Early Childhood (4 to 6y)', bm: 'Awal Kanak-Kanak (4 hingga 6 thn)' },
  middle: { en: 'Middle Childhood (7 to 12y)', bm: 'Pertengahan (7 hingga 12 thn)' },
  teen: { en: 'Teen (13 to 17y)', bm: 'Remaja (13 hingga 17 thn)' },
  adult: { en: 'Young Adult (18+y)', bm: 'Dewasa Muda (18+ thn)' },
};

export const UI_COPY = {
  brand: {
    title: { en: 'Nurtura Atlas', bm: 'Nurtura Atlas' },
    subtitle: {
      en: 'Living Parenting Curriculum & Atlas',
      bm: 'Kurikulum & Panduan Keibubapaan Hidup',
    },
  },
  nav: {
    atlas: { en: 'Atlas', bm: 'Atlas' },
    start: { en: 'Start', bm: 'Mula' },
    playbooks: { en: 'Playbooks', bm: 'Krisis' },
    studio: { en: 'Studio', bm: 'Studio' },
    library: { en: '50 Books', bm: '50 Buku' },
    abiUmmi: { en: 'Parents', bm: 'Ibu & Ayah' },
    compass: { en: 'Age Compass', bm: 'Kompas Usia' },
    convergence: { en: 'Convergence', bm: 'Titik Temu' },
    specialNeeds: { en: 'Special Needs', bm: 'Anak Istimewa' },
    quickGuide: { en: 'Quick Guide', bm: 'Panduan Ringkas' },
    kitchen: { en: 'Kitchen', bm: 'Dapur' },
    more: { en: 'More', bm: 'Lagi' },
    mobileAtlas: { en: 'Atlas', bm: 'Atlas' },
    mobileStart: { en: 'Start', bm: 'Mula' },
    mobileCrisis: { en: 'Crisis', bm: 'Krisis' },
    mobileStudio: { en: 'Studio', bm: 'Studio' },
    mobileBooks: { en: 'Books', bm: '50 Buku' },
  },
  controls: {
    searchShortcut: { en: 'Search atlas', bm: 'Cari atlas' },
    notesButton: { en: 'Field Notes', bm: 'Nota Keluarga' },
    personalize: { en: 'Personalize', bm: 'Suaikan Profil' },
    themeDaylight: { en: 'Daylight Paper', bm: 'Mod Siang' },
    themeEvening: { en: 'Evening Lamp', bm: 'Lampu Malam' },
    menuOpen: { en: 'Open navigation', bm: 'Buka navigasi' },
    menuClose: { en: 'Close navigation', bm: 'Tutup navigasi' },
    backToLibrary: { en: 'Back to 50 Books', bm: 'Kembali ke 50 Buku' },
    closeDossier: { en: 'Close dossier', bm: 'Tutup ringkasan' },
    closeSearch: { en: 'Close search', bm: 'Tutup carian' },
    closeNotes: { en: 'Close field notes', bm: 'Tutup nota keluarga' },
    pinNote: { en: 'Save to Field Notes', bm: 'Simpan ke Nota' },
    pinnedNote: { en: 'Saved in Field Notes', bm: 'Disimpan dalam Nota' },
    previousBook: { en: 'Previous book', bm: 'Buku sebelumnya' },
    nextBook: { en: 'Next book', bm: 'Buku seterusnya' },
    listenBrief: { en: 'Listen to Family Brief', bm: 'Dengar Ringkasan Keluarga' },
    listenAudioBrief: { en: 'Listen to Audio Brief', bm: 'Dengar Ringkasan Audio' },
    listenStageGuide: { en: 'Listen to Stage Guide', bm: 'Dengar Panduan Usia' },
    talkMeThrough: { en: 'Talk Me Through This', bm: 'Bimbing Saya Sekarang' },
    pauseMotion: { en: 'Pause video', bm: 'Jeda video' },
    playMotion: { en: 'Play video', bm: 'Main video' },
    focusModeOn: { en: 'Focus Mode', bm: 'Mod Fokus' },
    focusModeExit: { en: 'Exit Focus', bm: 'Keluar Fokus' },
    rainSoundOn: { en: 'Rain On', bm: 'Bunyi Hujan' },
    rainSoundOff: { en: 'Rain Off', bm: 'Henti Hujan' },
    sharePoster: { en: 'Share Poster', bm: 'Kongsi Poster' },
    shareInfographic: { en: 'Infographic Poster', bm: 'Poster Infografik' },
    flagshipPoster: { en: '2K Poster', bm: 'Poster 2K' },
    posterShort: { en: 'Poster', bm: 'Poster' },
    overviewPoster: { en: '6-Stage Poster (2K)', bm: 'Poster 6 Fasa (2K)' },
    dismissToast: { en: 'Dismiss', bm: 'Tutup' },
  },
  momentum: {
    insightsAbsorbed: { en: 'Insights Absorbed', bm: 'Hikmah Dihadami' },
    stepsDone: { en: 'Curriculum Steps', bm: 'Langkah Kurikulum' },
    streakDays: { en: 'Days You Showed Up', bm: 'Hari Anda Hadir' },
    daysUnit: { en: 'days', bm: 'hari' },
  },
  atlas: {
    heading: {
      en: 'Fifty books, three traditions, one steady home for Parents.',
      bm: 'Lima puluh buku, tiga tradisi, mendidik dari hati buat Ibu & Ayah.',
    },
    lead: {
      en: 'Brain science, daily family craft, and timeless wisdom shaped around your child’s age and tonight’s real moments.',
      bm: 'Sains otak, amalan keluarga sejagat, dan hikmah sepanjang zaman untuk mengukuhkan akar anak sebelum melepaskan sayapnya terbang.',
    },
    startHereCta: {
      en: 'Start Step 1 of Curriculum',
      bm: 'Mulakan Langkah 1 Kurikulum',
    },
    primaryAction: {
      en: 'Quick crisis help',
      bm: 'Bantuan krisis segera',
    },
    secondaryAction: {
      en: 'Browse all 50 books',
      bm: 'Teroka kesemua 50 buku',
    },
    activeChildLabel: {
      en: 'Active home lens',
      bm: 'Fokus rumah semasa',
    },
    interactiveLaunchHeading: {
      en: 'Interactive Parenting Labs',
      bm: 'Makmal Keibubapaan Interaktif',
    },
    interactiveLaunchSub: {
      en: 'Explore live tools built from the 50-book synthesis instead of reading walls of text.',
      bm: 'Teroka alat interaktif daripada sintesis 50 buku untuk membantu anda berfikir jernih ketika rumah mula tegang.',
    },
    labBrainTitle: {
      en: 'Brain State Visualizer',
      bm: 'Penggambar Keadaan Otak',
    },
    labBrainDesc: {
      en: 'Slide child stress from 0 to 10 to see when the prefrontal lid flips.',
      bm: 'Luncurkan tahap stres 0 hingga 10 untuk melihat bila kawalan diri anak tertutup.',
    },
    labScenarioTitle: {
      en: 'Scenario Simulator',
      bm: 'Simulator Situasi Sebenar',
    },
    labScenarioDesc: {
      en: 'Test real parent responses and watch the Safety vs. Threat meter react.',
      bm: 'Uji tindak balas ibu bapa dan lihat meter Keselamatan vs Ancaman bertindak balas.',
    },
    labResetTitle: {
      en: '60s Calm Reset & Soundscape',
      bm: 'Nafas Tenang 60s & Bunyi Alam',
    },
    labResetDesc: {
      en: 'Guided 4-4-6 breathwork plus 5 S’s womb shush, rain, and forest calm.',
      bm: 'Latihan nafas 4-4-6 bersama bunyi rahim 5 S, hujan, dan hutan yang menenangkan jiwa.',
    },
    labTranslatorTitle: {
      en: 'Script Translator',
      bm: 'Penterjemah Skrip',
    },
    labTarbiyahTitle: {
      en: '7-Pillar Tarbiyah Wheel',
      bm: 'Roda Tarbiyah 7 Teras',
    },
    labTarbiyahDesc: {
      en: 'See the whole child across faith, character, body, mind, emotions, society, and dignity.',
      bm: 'Lihat anak secara menyeluruh merentas iman, akhlak, jasmani, akal, emosi, masyarakat, dan maruah.',
    },
    labTranslatorDesc: {
      en: 'Turn reactive phrases into calm, brain-safe, and dignified words.',
      bm: 'Tukar ayat reaktif kepada kata-kata tenang yang menjaga fikiran dan maruah anak.',
    },
    labNeuroTitle: {
      en: 'Emotion, Conflict & Love Biology',
      bm: 'Biologi Emosi, Konflik & Cinta',
    },
    labNeuroDesc: {
      en: 'Explore emotional hijack, prefrontal love judgment, and dignified age-staged sex ed.',
      bm: 'Teroka rampasan emosi, pertimbangan akal dalam cinta, dan pendidikan maruah mengikut usia.',
    },
    openLab: { en: 'Open studio tool', bm: 'Buka alat studio' },
    recommendedHeading: {
      en: 'Picked for Your Home',
      bm: 'Pilihan Buat Rumah Anda',
    },
    recommendedSub: {
      en: 'Tailored to your parenting role, child stage, and family priorities.',
      bm: 'Disusun mengikut peranan ibu dan ayah, fasa usia anak, serta keutamaan keluarga.',
    },
    pillarsHeading: {
      en: 'The three pillars of the library',
      bm: 'Tiga tunggak utama perpustakaan',
    },
    pillarsAction: {
      en: 'Explore pillar',
      bm: 'Teroka tunggak',
    },
    urgentHeading: {
      en: 'What is happening at home right now?',
      bm: 'Apa yang sedang berlaku di rumah sekarang?',
    },
    urgentSub: {
      en: 'Go straight to grounded scripts and calm parent regulation.',
      bm: 'Terus ke skrip kata-kata berhikmah dan panduan menenangkan hati ibu bapa.',
    },
    stagesHeading: {
      en: 'Navigate by your child’s age',
      bm: 'Navigasi mengikut usia anak',
    },
    stagesAction: {
      en: 'Open Age Compass',
      bm: 'Buka Kompas Usia',
    },
    featuredConvergenceHeading: {
      en: 'Where every tradition agrees',
      bm: 'Titik sepakat setiap tradisi',
    },
    featuredConvergenceAction: {
      en: 'Read all 10 Convergence Laws',
      bm: 'Baca semua 10 Hukum Titik Temu',
    },
    tabOverview: { en: 'Overview', bm: 'Ringkasan' },
    tabShorts: { en: '60s Clips', bm: 'Klip 60 Saat' },
    tabSparks: { en: 'Insight Sparks', bm: 'Percikan Hikmah' },
    tabExplore: { en: 'Topic Map', bm: 'Peta Topik' },
    directoryHeading: {
      en: 'Every room of Nurtura Atlas',
      bm: 'Setiap ruang di Nurtura Atlas',
    },
    directoryIntro: {
      en: 'Jump straight to any section or subpage across the curriculum, interactive labs, playbooks, and 50-book library.',
      bm: 'Terus menuju ke mana-mana bahagian atau subhalaman merentasi kurikulum, makmal interaktif, panduan krisis, dan perpustakaan 50 buku.',
    },
  },
  startHere: {
    heading: {
      en: 'Start Here: The 7-Step Parenting Curriculum',
      bm: 'Mula Di Sini: Kurikulum Keibubapaan 7 Langkah',
    },
    intro: {
      en: 'Follow seven calm steps at your own pace, or jump straight to an urgent household issue or guiding prayer.',
      bm: 'Mendidik dari hati, agar sampai ke hati. Ikuti tujuh langkah tenang ini mengikut rentak anda, atau terus ke isu mendesak di rumah.',
    },
    startStepBtn: {
      en: 'Start Step 1',
      bm: 'Mulakan Langkah 1',
    },
    continueStepBtn: {
      en: 'Continue Step',
      bm: 'Teruskan Langkah',
    },
    tabCurriculum: {
      en: '7-Step Curriculum',
      bm: 'Kurikulum 7 Langkah',
    },
    tabQuickIssues: {
      en: 'Quick Issues',
      bm: 'Isu Pantas',
    },
    tabWisdom: {
      en: 'Verses & Prayers',
      bm: 'Ayat & Doa',
    },
    showAllSteps: {
      en: 'Show all 7 steps',
      bm: 'Lihat semua 7 langkah',
    },
    focusOneStep: {
      en: 'Focus 1 step at a time',
      bm: 'Fokus 1 langkah demi langkah',
    },
    prevStepBtn: {
      en: 'Previous Step',
      bm: 'Langkah Sebelumnya',
    },
    markNextStepBtn: {
      en: 'Mark Complete & Continue',
      bm: 'Tandakan Selesai & Teruskan',
    },
    markCompleteBtn: {
      en: 'Mark Step Complete',
      bm: 'Tandakan Langkah Selesai',
    },
    completedStepLabel: {
      en: 'Completed',
      bm: 'Selesai',
    },
    quickFilterAll: { en: 'All', bm: 'Semua' },
    quickFilterEveryday: { en: 'Everyday', bm: 'Harian' },
    quickFilterHighStakes: { en: 'High-Stakes Crisis', bm: 'Krisis Tinggi' },
    quickFilterLabs: { en: 'Labs', bm: 'Makmal' },
    quickLinksHeading: {
      en: 'Quick links to specific issues',
      bm: 'Pautan pantas ke isu khusus',
    },
    curriculumHeading: {
      en: 'Seven foundational steps',
      bm: 'Tujuh langkah teras',
    },
    progressLabel: {
      en: 'Curriculum progress',
      bm: 'Kemajuan kurikulum',
    },
    stepsDoneUnit: {
      en: 'of 7 steps completed',
      bm: 'daripada 7 langkah selesai',
    },
    minutesUnit: { en: 'min read', bm: 'minit bacaan' },
    oldMyth: { en: 'Common myth', bm: 'Mitos kebiasaan' },
    newUnderstanding: { en: 'What research & wisdom show', bm: 'Apa yang ditunjukkan oleh kajian & hikmah' },
    actionSteps: { en: 'Three practical steps this week', bm: 'Tiga langkah praktikal minggu ini' },
    universalReflection: { en: 'Reflection for every parent', bm: 'Refleksi buat semua ibu & ayah' },
    scienceAndTradition: { en: 'Science & tradition bridge', bm: 'Jambatan sains & tradisi' },
    openMatchingLab: { en: 'Launch matching interactive lab', bm: 'Buka makmal interaktif berkaitan' },
    wisdomHeading: {
      en: 'Sacred Guidance & Universal Reflections',
      bm: 'Petunjuk Wahyu & Refleksi Sejagat',
    },
    wisdomIntro: {
      en: 'Timeless Qur’anic verses, prophetic prayers, and compassionate insights paired with developmental neuroscience so every parent feels nourished.',
      bm: 'Ayat al-Quran, doa Nabawi, dan renungan penuh kasih yang digandingkan dengan neurosains perkembangan agar setiap ibu dan ayah berasa disokong.',
    },
    filterAll: { en: 'All', bm: 'Semua' },
    filterQuran: { en: 'Qur’an', bm: 'Al-Quran' },
    filterDua: { en: 'Du’a', bm: 'Doa' },
    filterProphetic: { en: 'Prophetic Mercy', bm: 'Rahmah Nabawi' },
    whenToUse: { en: 'When to return to this', bm: 'Bila perlu diamalkan' },
    scienceBridge: { en: 'Neuroscience & attachment bridge', bm: 'Jambatan neurosains & ikatan kasih' },
    showSourceToggle: {
      en: 'Show classical Arabic & textual source',
      bm: 'Tunjuk teks Arab & sumber rujukan',
    },
    listenModule: { en: 'Listen to step', bm: 'Dengar langkah' },
    listenWisdom: { en: 'Listen', bm: 'Dengar' },
  },
  compass: {
    heading: {
      en: 'Age-by-Age Developmental Compass',
      bm: 'Kompas Perkembangan Mengikut Usia',
    },
    intro: {
      en: 'Select your child’s current season to see what their nervous system and soul are learning, what to stop forcing, and what to nurture.',
      bm: 'Pilih musim usia anak anda untuk melihat keadaan akal dan jiwa mereka, perkara yang perlu dihentikan, serta amalan yang membina.',
    },
    brainAndSoul: {
      en: 'Brain & soul state',
      bm: 'Keadaan otak & jiwa',
    },
    primaryTask: {
      en: 'Primary developmental task',
      bm: 'Tugas perkembangan utama',
    },
    stopDoing: {
      en: 'Stop doing',
      bm: 'Hentikan segera',
    },
    startDoing: {
      en: 'Start doing',
      bm: 'Mulakan amalan ini',
    },
    islamicMilestones: {
      en: 'Moral & spiritual milestones',
      bm: 'Pencapaian akhlak & rohani',
    },
    keyScripts: {
      en: 'In-the-moment scripts for this stage',
      bm: 'Skrip spontan untuk fasa ini',
    },
    essentialBooks: {
      en: 'Essential books for this season',
      bm: 'Buku teras untuk fasa ini',
    },
  },
  playbooks: {
    heading: {
      en: 'Crisis & Moment Playbooks',
      bm: 'Panduan Saat Genting & Detik Sukar',
    },
    intro: {
      en: 'Eighteen real-life household storms, from everyday meltdowns to high-stakes crises, answered with nervous-system calm, practical words, and wisdom across all three pillars.',
      bm: 'Niat kita sebagai ibu dan ayah selalunya benar, namun kebenaran mudah tewas apabila kesabaran menipis. Lapan belas situasi ini, daripada cabaran harian hingga krisis berisiko tinggi, dijawab dengan ketenangan saraf, kata-kata lembut, dan hikmah tiga tunggak.',
    },
    severityAll: { en: 'All', bm: 'Semua' },
    severityEveryday: { en: 'Everyday Moments', bm: 'Detik Harian' },
    severityHighStakes: { en: 'High-Stakes Crisis', bm: 'Krisis Berisiko Tinggi' },
    highStakesLabel: {
      en: 'High-stakes crisis protocol',
      bm: 'Protokol krisis berisiko tinggi',
    },
    helplineReminderHeading: {
      en: 'Immediate external support & helplines',
      bm: 'Sokongan luar & talian bantuan segera',
    },
    helplineReminderAction: {
      en: 'Open verified helplines & solo-parent guide',
      bm: 'Buka talian bantuan sahih & panduan ibu/ayah tunggal',
    },
    changeScenario: {
      en: 'Switch scenario',
      bm: 'Tukar situasi',
    },
    filtersToggle: {
      en: 'Filters',
      bm: 'Tapisan',
    },
    modeRescue: { en: '2 AM Quick Rescue Mode', bm: 'Mod Pantas 2 Pagi' },
    modeFull: { en: 'Full 3-Pillar View', bm: 'Paparan Penuh 3 Tunggak' },
    rescueStep1: { en: '1. 60s Calm Breath', bm: '1. Nafas Tenang 60s' },
    rescueStep2: { en: '2. Say These Words', bm: '2. Ucapkan Kata Ini' },
    rescueStep3: { en: '3. Why It Works', bm: '3. Mengapa Ia Berkesan' },
    filterAllAges: { en: 'All ages', bm: 'Semua usia' },
    searchPlaceholder: {
      en: 'Filter by moment or topic...',
      bm: 'Tapis situasi atau topik...',
    },
    urgencyLabel: { en: 'Immediate frame', bm: 'Peringatan segera' },
    step1Label: { en: 'Step 1: Regulate Father & Mother first', bm: 'Langkah 1: Tenangkan Ayah & Ibu dahulu' },
    step2Label: { en: 'Step 2: Look beneath the behavior', bm: 'Langkah 2: Fahami punca di sebalik tingkah laku' },
    scriptsLabel: { en: 'Words to use in the moment', bm: 'Kata-kata di saat genting' },
    perspectivesLabel: { en: 'Three-pillar synthesis', bm: 'Sintesis tiga tunggak' },
    preventionLabel: { en: 'Long-term prevention', bm: 'Pencegahan jangka panjang' },
    emptyState: {
      en: 'No playbooks match that filter. Clear filters to view all eighteen guides.',
      bm: 'Tiada panduan sepadan dengan tapisan itu. Kosongkan tapisan untuk melihat kesemua lapan belas panduan.',
    },
    clearFilters: { en: 'Clear filters', bm: 'Kosongkan tapisan' },
  },
  library: {
    heading: {
      en: 'The 50-Book Reference Library',
      bm: 'Perpustakaan Rujukan 50 Buku',
    },
    intro: {
      en: 'Fifty curated books with bilingual parent scripts, integrated across science, practice, and tradition.',
      bm: 'Setiap buku disemak penulis sebenar, kerangka asli, skrip dwibahasa, serta penyepaduan sains, amalan, dan tradisi.',
    },
    recommendedHeading: {
      en: 'Recommended for Your Home',
      bm: 'Disyorkan Untuk Rumah Anda',
    },
    viewVisual: { en: 'Visual', bm: 'Visual' },
    viewLedger: { en: 'Ledger', bm: 'Senarai' },
    listenOneTap: { en: 'Listen', bm: 'Dengar' },
    allPillars: { en: 'All 50 books', bm: 'Semua 50 buku' },
    allStages: { en: 'All ages', bm: 'Semua usia' },
    searchPlaceholder: {
      en: 'Search title, author, framework, or topic...',
      bm: 'Cari judul, penulis, kerangka, atau topik...',
    },
    showingCount: { en: 'Showing', bm: 'Memaparkan' },
    ofCount: { en: 'of', bm: 'daripada' },
    booksUnit: { en: 'books', bm: 'buku' },
    openDossier: { en: 'Open dossier', bm: 'Buka ringkasan' },
    emptyState: {
      en: 'No books match your search and filters.',
      bm: 'Tiada buku yang sepadan dengan carian dan tapisan anda.',
    },
  },
  dossier: {
    bookPrefix: { en: 'Book', bm: 'Buku' },
    malayEdition: { en: 'Malay title', bm: 'Judul Melayu' },
    oneLineEssence: { en: 'One-line essence', bm: 'Intipati satu baris' },
    coreThesis: { en: 'Core thesis', bm: 'Tesis utama' },
    frameworks: { en: 'Signature frameworks', bm: 'Kerangka utama buku' },
    howToApply: { en: 'How to apply at home', bm: 'Cara amalan di rumah' },
    takeaways: { en: 'Five core takeaways', bm: 'Lima pengajaran teras' },
    scripts: { en: 'In-the-moment scripts', bm: 'Skrip komunikasi spontan' },
    insteadOf: { en: 'Instead of', bm: 'Daripada berkata' },
    trySaying: { en: 'Try saying', bm: 'Cuba ucapkan' },
    whyItWorks: { en: 'Why it works', bm: 'Mengapa ia berkesan' },
    abiLens: { en: 'Father lens', bm: 'Lensa Ayah' },
    ummiLens: { en: 'Mother lens', bm: 'Lensa Ibu' },
    ageShift: { en: 'How this shifts with age', bm: 'Bagaimana ia berubah mengikut usia' },
    nuance: { en: 'Nuance & three-pillar integration', bm: 'Nuansa & penyepaduan tiga tunggak' },
    malaysianContext: { en: 'Regional & family context', bm: 'Konteks keluarga Malaysia' },
    sources: { en: 'Verified editions & sources', bm: 'Edisi & sumber sahih' },
    deepSectionsToggle: {
      en: 'Read full thesis, takeaways & verified sources',
      bm: 'Baca tesis penuh, pengajaran teras & sumber sahih',
    },
  },
  abiUmmi: {
    heading: {
      en: 'Parents & Co-Parenting Studio',
      bm: 'Ruang Ibu & Ayah',
    },
    intro: {
      en: 'A child grows inside the emotional climate between their parents. Tend to fatherhood, motherhood, repair after conflict, and your weekly family council.',
      bm: 'Anak membesar dalam cuaca emosi antara ibu dan ayahnya. Peliharalah amanah ayah, keibuan ibu, pembaikan selepas tersalah langkah, dan mesyuarat keluarga mingguan.',
    },
    resetWidgetHeading: {
      en: '60-Second Nervous-System Reset Before Repair',
      bm: 'Tetapan Semula Sistem Saraf 60 Saat Sebelum Pembaikan',
    },
    fatherhood: { en: 'Pillars of Fatherhood', bm: 'Tunggak Kebapaan (Ayah)' },
    motherhood: { en: 'Pillars of Motherhood', bm: 'Tunggak Keibuan (Ibu)' },
    alignment: { en: 'Co-parenting alignment', bm: 'Kesepakatan suami isteri' },
    repair: { en: 'Five-step rupture & repair after losing your temper', bm: 'Lima langkah pembaikan selepas hilang sabar' },
    innerChild: { en: 'Inner-child reflection prompts', bm: 'Soalan refleksi diri & zaman kecil' },
    shuraHeading: { en: 'Interactive Weekly Family Council (Shura)', bm: 'Agenda Syura Keluarga Mingguan Interaktif' },
    shuraSub: {
      en: 'Check off each part of your 25-minute weekly family council and record decisions directly in your browser.',
      bm: 'Tandakan setiap bahagian mesyuarat keluarga 25 minit anda dan catatkan keputusan terus dalam pelayar.',
    },
    minutesUnit: { en: 'min', bm: 'minit' },
    shuraNotesLabel: {
      en: 'This week’s family decisions & gratitude list',
      bm: 'Keputusan keluarga & senarai syukur minggu ini',
    },
    shuraNotesPlaceholder: {
      en: 'Write weekend plans, chores, apologies, or gratitude from tonight’s family council...',
      bm: 'Tulis perancangan hujung minggu, tugasan, permohonan maaf, atau syukur daripada mesyuarat malam ini...',
    },
    shuraReset: { en: 'Reset weekly checklist', bm: 'Set semula senarai mingguan' },
    singleParentHeading: {
      en: 'Single Parents & Cross-Gender Teen Companion',
      bm: 'Panduan Ibu & Ayah Tunggal Serta Remaja Berbeza Jantina',
    },
    singleParentReality: { en: 'Honest reality check', bm: 'Realiti yang perlu diakui' },
    singleParentPrinciples: { en: 'Core guiding principles', bm: 'Prinsip teras bimbingan' },
    singleParentAvoid: { en: 'Traps to avoid', bm: 'Perangkap yang perlu dielakkan' },
    singleParentVillage: { en: 'Mentor & village plan', bm: 'Pelan mentor & kampung sokongan' },
    singleParentScripts: { en: 'Word-for-word conversations', bm: 'Skrip perbualan terus terang' },
    listenTrack: { en: 'Listen to track guide', bm: 'Dengar panduan ini' },
    helplinesHeading: {
      en: 'Verified Support & Crisis Helplines',
      bm: 'Talian Bantuan & Sokongan Krisis Sahih',
    },
    helplinesSub: {
      en: 'Keep these numbers accessible during substance, online exploitation, or mental-health emergencies.',
      bm: 'Simpan nombor ini agar mudah dicapai semasa kecemasan ketagihan, pemerasan siber, atau krisis kesihatan mental.',
    },
    tabAll: { en: 'All Sections', bm: 'Semua' },
    tabPillars: { en: 'Fatherhood & Motherhood', bm: 'Peranan Ayah & Ibu' },
    tabCoParenting: { en: 'Co-Parenting', bm: 'Kesepakatan Pasangan' },
    tabSingleParent: { en: 'Single-Parent', bm: 'Ibu & Ayah Tunggal' },
    tabRepair: { en: 'Repair & Reflection', bm: 'Pemulihan & Muhasabah' },
    tabShura: { en: 'Family Shura', bm: 'Syura Keluarga' },
  },
  convergence: {
    heading: {
      en: 'The Ten Laws of Convergence',
      bm: 'Sepuluh Hukum Titik Temu',
    },
    intro: {
      en: 'Where neuroscience, global family practice, and Prophetic tarbiyah converge on the same enduring truth.',
      bm: 'Pertemuan antara neurosains perkembangan, amalan keibubapaan sejagat, dan tarbiyah Nabawi pada kebenaran yang mengukuhkan jiwa.',
    },
    scienceAnchor: { en: 'Developmental science', bm: 'Sains perkembangan' },
    practiceAnchor: { en: 'Practical craft', bm: 'Amalan keluarga' },
    islamicAnchor: { en: 'Islamic tarbiyah', bm: 'Tarbiyah Islami' },
    dailyHabit: { en: 'Daily family habit', bm: 'Amalan harian keluarga' },
    showAllLaws: { en: 'Show all 10 laws', bm: 'Lihat semua 10 hukum' },
    focusOneLaw: { en: 'Focus 1 law at a time', bm: 'Fokus 1 hukum demi hukum' },
    prevLaw: { en: 'Previous Law', bm: 'Hukum Sebelumnya' },
    nextLaw: { en: 'Next Law', bm: 'Hukum Seterusnya' },
    lawLabel: { en: 'Law', bm: 'Hukum' },
  },
  commandPalette: {
    placeholder: {
      en: 'Jump to any of the 50 books, 18 playbooks, 6 age stages, or 10 laws...',
      bm: 'Lompat ke mana-mana daripada 50 buku, 18 panduan, 6 tahap usia, atau 10 hukum...',
    },
    empty: {
      en: 'No matches found. Try words like "tantrum", "prayer", "sleep", "Siegel", or "Ghazali".',
      bm: 'Tiada padanan ditemui. Cuba kata kunci seperti "tantrum", "solat", "tidur", "Siegel", atau "Ghazali".',
    },
    booksGroup: { en: 'Books', bm: 'Buku' },
    playbooksGroup: { en: 'Crisis Playbooks', bm: 'Panduan Saat Genting' },
    stagesGroup: { en: 'Age Compass', bm: 'Kompas Usia' },
    lawsGroup: { en: 'Convergence Laws', bm: 'Hukum Titik Temu' },
    neurobiologyGroup: { en: 'Emotion & Love Neurobiology', bm: 'Neurosains Emosi & Cinta' },
    sexEdGroup: { en: 'Modesty & Sex Education', bm: 'Pendidikan Maruah & Seksual' },
    singleParentGroup: { en: 'Single-Parent Tracks', bm: 'Panduan Ibu/Ayah Tunggal' },
    specialNeedsGroup: {
      en: 'Special Needs & Neurodiversity',
      bm: 'Anak Istimewa & Kepelbagaian Neuro',
    },
    quickGuideGroup: {
      en: 'Quick Guide & Posters',
      bm: 'Panduan Ringkas & Poster',
    },
    kitchenGroup: {
      en: 'Family Kitchen & Recipes',
      bm: 'Dapur Keluarga & Resepi',
    },
    closeHint: { en: 'Esc to close', bm: 'Esc untuk tutup' },
  },
  notesDrawer: {
    title: { en: 'Family Field Notes', bm: 'Nota Lapangan Keluarga' },
    subtitle: {
      en: 'Saved locally on this device for your family.',
      bm: 'Disimpan secara setempat pada peranti ini untuk keluarga anda.',
    },
    addLabel: { en: 'Add a note or observation', bm: 'Tambah nota atau pemerhatian' },
    addPlaceholder: {
      en: 'Note what calmed your child today, a reflection to keep, or a script to test...',
      bm: 'Catat apa yang menenangkan anak hari ini, refleksi untuk diingati, atau skrip untuk dicuba...',
    },
    addButton: { en: 'Add note', bm: 'Simpan nota' },
    empty: {
      en: 'No field notes saved yet. Pin any book, script, or reflection prompt as you read.',
      bm: 'Belum ada nota keluarga disimpan. Sematkan mana-mana buku, skrip, atau soalan refleksi semasa membaca.',
    },
    copyAll: { en: 'Copy all notes', bm: 'Salin semua nota' },
    copied: { en: 'Copied', bm: 'Disalin' },
    remove: { en: 'Remove', bm: 'Padam' },
    openReference: { en: 'Open source', bm: 'Buka rujukan' },
  },
  footer: {
    note: {
      en: 'Nurtura Atlas Living Parenting Curriculum & Atlas. Built for steady, merciful homes.',
      bm: 'Kurikulum & Panduan Keibubapaan Hidup Nurtura Atlas. Mengukuhkan akar, membebaskan sayap dengan kasih sayang dan rahmah.',
    },
  },
  videos: {
    sectionHeading: {
      en: 'Watch & deepen this topic',
      bm: 'Tonton & dalami topik ini',
    },
    sectionSubtitle: {
      en: 'Curated talks across all three traditions. Play right inside the app or open on YouTube.',
      bm: 'Video pilihan merangkumi ketiga-tiga tradisi. Mainkan terus di dalam aplikasi ini atau buka di YouTube.',
    },
    playbookSectionHeading: {
      en: 'Watch real examples for this situation',
      bm: 'Tonton contoh sebenar bagi situasi ini',
    },
    playbookSectionSubtitle: {
      en: 'Curated, practical talks across science, everyday practice, and Islamic wisdom so you can see these tips applied step by step.',
      bm: 'Video pilihan yang praktikal merangkumi sains, amalan harian, dan hikmah Islam supaya Ibu & Ayah dapat melihat contoh penerapan setiap tip secara langsung.',
    },
    filterAll: {
      en: 'All 3 Traditions',
      bm: 'Semua 3 Tradisi',
    },
    playHere: {
      en: 'Play here',
      bm: 'Mainkan di sini',
    },
    nowPlaying: {
      en: 'Now playing',
      bm: 'Sedang dimainkan',
    },
    closePlayer: {
      en: 'Close player',
      bm: 'Tutup pemain',
    },
    openYouTube: {
      en: 'Open on YouTube',
      bm: 'Buka di YouTube',
    },
    langNoteEn: {
      en: 'English talk (YouTube CC available)',
      bm: 'Bahasa Inggeris (sarikata CC di YouTube)',
    },
    langNoteBm: {
      en: 'Malay talk',
      bm: 'Bahasa Melayu',
    },
    whyItHelpsLabel: {
      en: 'How this deepens what you are reading',
      bm: 'Bagaimana video ini membantu pemahaman anda',
    },
    embedFallbackHint: {
      en: 'If the embedded player is blocked on your network, open the video directly on YouTube.',
      bm: 'Jika pemain terbenam disekat oleh rangkaian anda, buka video terus di YouTube.',
    },
    studioHeading: {
      en: 'Watch & deepen this lab',
      bm: 'Tonton & dalami makmal ini',
    },
    studioSubtitle: {
      en: 'Three curated talks connecting brain science, daily practice, and timeless wisdom for this interactive lab.',
      bm: 'Tiga video pilihan yang menghubungkan sains otak, amalan harian, dan hikmah sepanjang zaman bagi makmal ini.',
    },
    convergenceHeading: {
      en: 'Watch all three traditions converge',
      bm: 'Tonton pertemuan ketiga-tiga tradisi',
    },
    convergenceSubtitle: {
      en: 'Curated talks from the three traditions supporting this shared principle.',
      bm: 'Video pilihan daripada tiga tradisi yang menyokong prinsip sepunya ini.',
    },
    fatherhoodHeading: {
      en: 'Watch on fatherhood & steady presence',
      bm: 'Tonton tentang peranan ayah & kehadiran tenang',
    },
    motherhoodHeading: {
      en: 'Watch on motherhood & nurturing warmth',
      bm: 'Tonton tentang peranan ibu & kasih sayang mendidik',
    },
    parentHeading: {
      en: 'Watch & reflect on this family pillar',
      bm: 'Tonton & hayati tunggak keluarga ini',
    },
    parentSubtitle: {
      en: 'Curated talks supporting your growth as a calmer, wiser parent.',
      bm: 'Video pilihan yang menyokong perjalanan anda sebagai Ibu & Ayah yang lebih tenang dan berhikmah.',
    },
    bookHeading: {
      en: 'Watch the author or lecture on this book',
      bm: 'Tonton pengarang atau kuliah tentang buku ini',
    },
    bookSubtitle: {
      en: 'Hear the core ideas explained straight from the author, a trusted scholar, or an established institution.',
      bm: 'Dengarkan gagasan teras yang dihuraikan terus oleh pengarang, ilmuwan dipercayai, atau institusi berwibawa.',
    },
    atlasHeading: {
      en: 'Watch & start from home',
      bm: 'Tonton & mulakan dari rumah',
    },
    atlasSubtitle: {
      en: 'Curated talks introducing calm family leadership across brain science, daily practice, and timeless wisdom.',
      bm: 'Ceramah pilihan yang memperkenalkan kepimpinan keluarga tenang merentasi sains otak, amalan harian, dan hikmah sepanjang zaman.',
    },
    startQuickHeading: {
      en: 'Watch quick guidance for urgent moments',
      bm: 'Tonton panduan pantas untuk saat mendesak',
    },
    startQuickSubtitle: {
      en: 'Short, focused talks to steady your response before stepping into a hard moment at home.',
      bm: 'Perkongsian ringkas dan terarah untuk menenangkan respons anda sebelum berhadapan detik sukar di rumah.',
    },
    startWisdomHeading: {
      en: 'Watch reflections on sacred guidance',
      bm: 'Tonton renungan tentang petunjuk wahyu',
    },
    startWisdomSubtitle: {
      en: 'Talks connecting timeless verses, prayers, and prophetic mercy with everyday family life.',
      bm: 'Perkongsian yang menghubungkan ayat pilihan, doa, dan rahmah Nabawi dengan kehidupan keluarga harian.',
    },
    libraryHeading: {
      en: 'Watch talks from this library pillar',
      bm: 'Tonton perkongsian daripada tunggak ini',
    },
    librarySubtitle: {
      en: 'Curated lectures introducing the core thinkers and principles behind these books.',
      bm: 'Kuliah pilihan yang memperkenalkan tokoh dan prinsip teras di sebalik buku-buku ini.',
    },
    studioBrainHeading: {
      en: 'Watch & deepen this brain state',
      bm: 'Tonton & dalami keadaan otak ini',
    },
    studioScenarioHeading: {
      en: 'Watch guidance for this scenario',
      bm: 'Tonton panduan bagi situasi ini',
    },
    studioTarbiyahHeading: {
      en: 'Watch guidance for this pillar',
      bm: 'Tonton panduan bagi teras ini',
    },
    studioTranslatorHeading: {
      en: 'Watch scripts for this category',
      bm: 'Tonton contoh skrip bagi kategori ini',
    },
    studioNeuroHeading: {
      en: 'Watch & deepen this neurobiology view',
      bm: 'Tonton & dalami topik neurobiologi ini',
    },
    studioResetHeading: {
      en: 'Watch & listen to calm this room',
      bm: 'Tonton & dengar untuk menenangkan ruang ini',
    },
    specialNeedsHeading: {
      en: 'Watch & learn with steady experts',
      bm: 'Tonton & belajar bersama pakar',
    },
    specialNeedsSubtitle: {
      en: 'Curated talks across neurodevelopmental science, practical home support, and Islamic mercy for raising differently wired children.',
      bm: 'Perkongsian pilihan merentasi sains perkembangan neuro, sokongan praktikal di rumah, dan rahmah Islam untuk membesarkan anak istimewa.',
    },
  },
  specialNeeds: {
    title: {
      en: 'Special Needs & Neurodiversity Hub',
      bm: 'Pusat Keperluan Khas & Neurodiversiti',
    },
    subtitle: {
      en: 'Calm, non-diagnostic guides for ADHD, autism, dyslexia, speech delay, sensory needs, GDD & Down syndrome, plus Malaysia Kad OKU and school pathways.',
      bm: 'Panduan tenang dan bukan diagnostik untuk ADHD, autisme, disleksia, lewat bercakap, sensori, GDD & sindrom Down, serta laluan Kad OKU dan sekolah di Malaysia.',
    },
    atlasCardTitle: {
      en: 'Special Needs & Neurodiversity',
      bm: 'Anak Istimewa & Neurodiversiti',
    },
    atlasCardDesc: {
      en: 'Compassionate, research-grounded guides for differently wired children and the full Malaysia assessment, Kad OKU, and school pathway.',
      bm: 'Panduan penuh kasih berasaskan kajian untuk anak istimewa serta laluan lengkap penilaian, Kad OKU, dan sekolah di Malaysia.',
    },
    openHub: {
      en: 'Open Special Needs Hub',
      bm: 'Buka Pusat Anak Istimewa',
    },
    quickIssueTitle: {
      en: 'Noticing ongoing attention, speech, sensory, or learning differences?',
      bm: 'Perasan corak tumpuan, pertuturan, sensori, atau pembelajaran yang berterusan?',
    },
    quickIssueDesc: {
      en: 'Explore calm, non-diagnostic guides for ADHD, autism, dyslexia, speech delay, sensory processing, GDD & Down syndrome, and the step-by-step Malaysia pathway.',
      bm: 'Teroka panduan tenang dan bukan diagnostik untuk ADHD, autisme, disleksia, lewat bercakap, pemprosesan sensori, GDD & sindrom Down, serta laluan Malaysia langkah demi langkah.',
    },
  },
  shorts: {
    heading: {
      en: 'Start with a short clip',
      bm: 'Mula dengan klip pendek',
    },
    subtitle: {
      en: 'Seven short clips, each a doorway into a full guide. Watch one, then explore the topic.',
      bm: 'Tujuh klip pendek, setiap satu membuka panduan penuh. Tonton satu, kemudian teroka topiknya.',
    },
    play: {
      en: 'Play clip',
      bm: 'Mainkan klip',
    },
    close: {
      en: 'Close clip',
      bm: 'Tutup klip',
    },
    openYouTube: {
      en: 'Open on YouTube',
      bm: 'Buka di YouTube',
    },
    nowPlaying: {
      en: 'Now playing',
      bm: 'Sedang dimainkan',
    },
  },
  quickGuide: {
    heading: {
      en: 'Small Daily Habits, Big Calm Impact',
      bm: 'Tip Ringkas Harian, Impak Besar Pada Jiwa Anak',
    },
    intro: {
      en: 'Twelve everyday micro-habits that look small in the moment yet steadily lower stress, soften daily pushback, and deepen trust across childhood.',
      bm: 'Dua belas amalan kecil yang nampak remeh atau leceh di mata kita, tetapi perlahan-lahan mengurangkan karenah, menenangkan rumah, dan mengukuhkan kepercayaan anak.',
    },
    matcherHeading: {
      en: 'What happened today?',
      bm: 'Apa karenah hari ini?',
    },
    matcherSubtitle: {
      en: 'Pick a common moment below or search a keyword to jump straight to the right script.',
      bm: 'Pilih situasi yang kerap berlaku atau cari kata kunci untuk terus ke skrip dan langkah praktikal.',
    },
    searchPlaceholder: {
      en: 'Search meltdown, whisper, routine, bed...',
      bm: 'Cari mengamuk, bisik, rutin, tidur...',
    },
    postersHeading: {
      en: 'Illustrated Infographic Posters',
      bm: 'Koleksi Poster Infografik HD',
    },
    postersSubtitle: {
      en: 'Save high-resolution visual guides for quick fridge reminders or share them cleanly with family and friends.',
      bm: 'Simpan poster beresolusi tinggi sebagai rujukan pantas di rumah atau kongsikan bersama pasangan, keluarga, dan sahabat.',
    },
    atlasHeading: {
      en: 'Quick Guide & Printable Posters',
      bm: 'Panduan Ringkas & Poster Infografik',
    },
    atlasSubtitle: {
      en: 'Twelve visual micro-habits and six high-save infographic posters built for busy evenings and everyday pushback.',
      bm: 'Dua belas amalan kecil dan enam poster infografik mudah simpan untuk mengurus karenah harian dengan lebih tenang.',
    },
    openAll: {
      en: 'Open Quick Guide (12)',
      bm: 'Buka Panduan Ringkas (12)',
    },
    openPosters: {
      en: 'View All 6 Posters',
      bm: 'Lihat Semua 6 Poster',
    },
    exploreDesc: {
      en: '12 everyday micro-habits, instant karenah matcher, HD poster studio, and 6 illustrated infographic posters.',
      bm: '12 tabiat harian ringkas, padanan karenah pantas, studio poster HD, dan 6 poster infografik bergambar.',
    },
  },
  flagshipGallery: {
    heading: {
      en: '15 Flagship Infographic Posters',
      bm: 'Galeri 15 Poster Infografik Utama',
    },
    subtitle: {
      en: 'Save high-resolution 2K editorial posters for daily home reference or share them cleanly across WhatsApp and family circles.',
      bm: 'Simpan poster editorial 2K beresolusi tinggi untuk rujukan harian di rumah atau kongsikan terus bersama pasangan dan keluarga.',
    },
    filterAll: { en: 'All', bm: 'Semua' },
    filterCurriculum: { en: 'Curriculum & Age', bm: 'Kurikulum & Usia' },
    filterStudio: { en: 'Studio & Crisis', bm: 'Studio & Krisis' },
    filterFamily: { en: 'Family & Special Needs', bm: 'Keluarga & Istimewa' },
    filterQuickGuide: { en: 'Quick Guide', bm: 'Panduan Ringkas' },
    openPoster: { en: 'Open & Share', bm: 'Buka & Kongsi' },
    downloadPoster: { en: 'Download HD', bm: 'Muat Turun HD' },
    openTopic: { en: 'Open Guide', bm: 'Buka Panduan' },
    countUnit: { en: 'posters', bm: 'poster' },
  },
  kitchen: {
    atlasHeading: {
      en: 'Family Kitchen: Baby to Adulthood',
      bm: 'Dapur Keluarga: Bayi Hingga Dewasa',
    },
    atlasSubtitle: {
      en: '36 100% halal healthy recipes, 8 parent-relief cooking & kitchen guides, smart storage, 5-day meal plans, and side-by-side Malaysian & International YouTube, Shorts & TikTok videos in every section.',
      bm: '36 resepi sihat 100% halal, 8 panduan tip masak & dapur meringankan beban ibu bapa, simpan bahan, pelan menu 5 hari, serta video kreator Malaysia & Luar Negara bersebelahan di setiap bahagian.',
    },
    openRecipes: {
      en: 'Open Recipes (36)',
      bm: 'Buka Resepi (36)',
    },
    openGuide: {
      en: 'Flavor & Speed Guide',
      bm: 'Panduan Rasa & Pantas',
    },
    exploreDesc: {
      en: '36 halal stage-tailored recipes, 8-pillar cooking & kitchen guide, smart pantry & 5-day plan, with side-by-side Malaysian & International videos.',
      bm: '36 resepi halal mengikut usia, 8 panduan tip masak & dapur, pantri & menu 5 hari, dengan pasangan video Malaysia & Luar Negara bersebelahan.',
    },
  },
} as const;
