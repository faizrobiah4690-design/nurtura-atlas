import type { RichPosterMeta } from './booksPoints';

export type { RichPosterMeta };

// ---------------------------------------------------------------------------
// 12 Script Translator Items (st-01 .. st-12)
// ---------------------------------------------------------------------------
export const TRANSLATOR_ITEM_META: Record<string, RichPosterMeta> = {
  'st-01': {
    hook: {
      en: 'Never threaten to leave a crying child.',
      bm: 'Jangan ugut meninggalkan anak yang sedang menangis.',
    },
    line: {
      en: 'Abandonment threats spike panic; steady presence helps little legs feel safe enough to breathe.',
      bm: 'Ugutan ditinggalkan mencetus panik; kehadiran tenang membolehkan anak kembali menarik nafas lega.',
    },
    accentWord: { en: 'crying child', bm: 'sedang menangis' },
    points: [
      {
        en: 'Threatening to walk away tells toddlers love vanishes during sadness.',
        bm: 'Mengugut pergi membuat anak kecil percaya kasih hilang saat sedih.',
      },
      {
        en: 'Name the heavy feeling plainly before guiding their next physical step.',
        bm: 'Namakan kesedihan dengan jelas sebelum membimbing langkah fizikal berikutnya.',
      },
      {
        en: 'Slow shared breaths anchor safety faster than loud countdown warnings.',
        bm: 'Nafas perlahan bersama memulihkan rasa selamat lebih pantas daripada kiraan.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Stop crying right now or I am leaving you here alone.',
        bm: 'Berhenti menangis sekarang atau Ayah tinggal awak di sini.',
      },
      trySaying: {
        en: 'You feel really upset. I am not leaving; let us breathe slowly together.',
        bm: 'Adik sedang susah hati. Ayah tidak tinggalkan adik; mari bernafas perlahan bersama.',
      },
    },
  },
  'st-02': {
    hook: {
      en: 'Trade cousin comparisons for one small step.',
      bm: 'Tukar perbandingan sepupu kepada satu langkah kecil.',
    },
    line: {
      en: 'Comparisons plant quiet envy and shut down drive; shrinking big tasks restores confidence fast.',
      bm: 'Perbandingan menyemai iri hati dan memadam semangat; langkah kecil mengembalikan keyakinan anak.',
    },
    accentWord: { en: 'one small step', bm: 'satu langkah kecil' },
    points: [
      {
        en: 'Comparing cousins convinces tired learners they are broken from within.',
        bm: 'Membandingkan sepupu membuat anak letih berasa diri serba kekurangan.',
      },
      {
        en: 'Starting heavy work feels lighter inside a calm five-minute sprint.',
        bm: 'Kerja berat terasa ringan bila dimulakan selama lima minit tenang.',
      },
      {
        en: 'Brief parent presence beside the first step restarts stalled effort.',
        bm: 'Kehadiran singkat ibu bapa pada langkah awal memulihkan usaha tersekat.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Why so lazy? Your cousin never needs reminding about homework.',
        bm: 'Kenapa pemalas sangat? Sepupu kamu tidak pernah perlu disuruh pun.',
      },
      trySaying: {
        en: 'Big tasks feel heavy when tired. Let us finish five minutes together.',
        bm: 'Kerja besar terasa berat bila penat. Mari siapkan lima minit bersama.',
      },
    },
  },
  'st-03': {
    hook: {
      en: 'Explain the why without giving up leadership.',
      bm: 'Terangkan sebabnya tanpa menggadaikan kepimpinan rumah.',
    },
    line: {
      en: 'Brief calm reasons build mature thinking while respectful tone preserves healthy household boundaries.',
      bm: 'Sebab ringkas yang tenang membina akal matang sambil nada hormat menjaga sempadan.',
    },
    accentWord: { en: 'the why', bm: 'sebabnya' },
    points: [
      {
        en: 'Barking blind obedience shuts curiosity and teaches passive silence only.',
        bm: 'Memaksa patuh membuta tuli mematikan rasa ingin tahu dan dialog.',
      },
      {
        en: 'Inviting calm viewpoints mirrors prophetic shura while keeping limits steady.',
        bm: 'Membuka pandangan beradab mencontohi syura sambil mengekalkan batas jelas.',
      },
      {
        en: 'Explain one clear principle tonight, then ask what part adjusts.',
        bm: 'Jelaskan satu prinsip malam ini sebelum berbincang ruang penyesuaian.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Because I said so. Stop talking back to me right now.',
        bm: 'Sebab Ibu kata begitu. Jangan berani menjawab cakap Ibu.',
      },
      trySaying: {
        en: 'I want your view with respectful tone. Here is why tonight matters.',
        bm: 'Ibu dengar pandanganmu dengan sopan. Ini sebab peraturan malam ini penting.',
      },
    },
  },
  'st-04': {
    hook: {
      en: 'Stop hitting without calling your child bad.',
      bm: 'Hentikan pukulan tanpa melabel anak sebagai jahat.',
    },
    line: {
      en: 'Separate rough hands from a good heart so accountability grows without deep identity shame.',
      bm: 'Asingkan tangan kasar daripada hati yang baik agar disiplin subur tanpa malu.',
    },
    accentWord: { en: 'child bad', bm: 'sebagai jahat' },
    points: [
      {
        en: 'Harsh identity labels lock defensiveness and freeze natural sibling empathy.',
        bm: 'Label kasar mengunci sikap bertahan serta membekukan empati adik-beradik.',
      },
      {
        en: 'Firmly halt unsafe movement while naming the loud anger underneath.',
        bm: 'Hentikan perbuatan bahaya dengan tegas sambil namakan rasa marah.',
      },
      {
        en: 'Check the hurt sibling first, then coach respectful words later.',
        bm: 'Tenangkan adik yang tercedera dahulu sebelum ajar ayat sopan.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'You are a bad boy when you hit your little sister.',
        bm: 'Awak budak jahat apabila memukul adik perempuan sendiri.',
      },
      trySaying: {
        en: 'You are good and deeply angry. Hands never hit; let us cool down.',
        bm: 'Awak anak baik yang sedang marah. Tangan tidak memukul; mari bertenang.',
      },
    },
  },
  'st-05': {
    hook: {
      en: 'Make prayer a refuge, never a threat.',
      bm: 'Jadikan solat tempat berteduh, bukan satu ugutan.',
    },
    line: {
      en: 'Children run eagerly toward prayer when it feels like gratitude shared beside a loving parent.',
      bm: 'Anak menghampiri solat dengan lapang apabila ia dirasai sebagai syukur bersama.',
    },
    accentWord: { en: 'a refuge', bm: 'tempat berteduh' },
    points: [
      {
        en: 'Punishment threats paint Allah as waiting to catch small failures.',
        bm: 'Ugutan hukuman menggambarkan Allah sentiasa mencari kesilapan kecil anak.',
      },
      {
        en: 'Invite kids beside your mat as a warm daily pause.',
        bm: 'Ajak anak berdiri di sebelah sejadah sebagai jeda harian hangat.',
      },
      {
        en: 'Anchor ibadah in thankfulness and mercy before reminding about strict rules.',
        bm: 'Tautkan ibadah dengan rasa syukur sebelum peringatan hukum tegas.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Pray right now or Allah will throw you into harsh punishment.',
        bm: 'Solat sekarang nanti Allah marah dan hukum kamu berat.',
      },
      trySaying: {
        en: 'Salah is our five-minute pause with Allah. Come thank Him beside me.',
        bm: 'Solat ialah jeda lima minit bersama Allah. Mari bersyukur di sebelah.',
      },
    },
  },
  'st-06': {
    hook: {
      en: 'Believe small tears so kids trust themselves.',
      bm: 'Percayai tangisan kecil agar anak yakin diri.',
    },
    line: {
      en: 'Ten quiet seconds of acknowledging a bump calms distress twice faster than dismissing pain.',
      bm: 'Sepuluh saat mengakui sakit kecil meredakan tangisan lebih pantas daripada menafikannya.',
    },
    accentWord: { en: 'small tears', bm: 'tangisan kecil' },
    points: [
      {
        en: 'Brushing off stings weakens body awareness and teaches emotional hiding.',
        bm: 'Menafikan rasa sakit melemahkan kepekaan tubuh dan melatih memendam.',
      },
      {
        en: 'Quick warm validation restores trust in what their senses signal.',
        bm: 'Pengakuan hangat segera memulihkan kepercayaan terhadap isyarat tubuh sendiri.',
      },
      {
        en: 'Checking the knee gently invites brave recovery right afterward.',
        bm: 'Memeriksa lutut dengan lembut membina keberanian bangkit semula.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'You are fine. Stop being dramatic over a tiny bump.',
        bm: 'Tidak sakit pun. Berhenti buat drama kerana jatuh sedikit.',
      },
      trySaying: {
        en: 'That bump stung and startled you. Sit with me and check it.',
        bm: 'Jatuh tadi mengejutkan dan pedih. Duduk sekejap sementara kita periksa.',
      },
    },
  },
  'st-07': {
    hook: {
      en: 'Replace morning rush yelling with two cues.',
      bm: 'Ganti jeritan pagi dengan dua isyarat mudah.',
    },
    line: {
      en: 'Urgent shouting freezes young memory; a playful two-step cue gets shoes on smoothly.',
      bm: 'Desakan cemas membekukan ingatan kecil; dua langkah ceria mempercepatkan persiapan pagi.',
    },
    accentWord: { en: 'two cues', bm: 'dua isyarat' },
    points: [
      {
        en: 'Hurried threats overload executive memory and make shoelaces tangle worse.',
        bm: 'Jeritan tergesa membebankan memori sehingga tali kasut makin lambat siap.',
      },
      {
        en: 'Naming just bag first and shoes second clears daily friction.',
        bm: 'Menyebut beg dahulu kemudian kasut melancarkan peralihan waktu pagi.',
      },
      {
        en: 'Light playful timing sparks speed without raising household cortisol.',
        bm: 'Kiraan masa ceria mempercepat tindakan tanpa menaikkan stres rumah.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Hurry up. You are slow and making everyone late again.',
        bm: 'Cepatlah sedikit. Awak selalu lambat buat semua orang tertunggu.',
      },
      trySaying: {
        en: 'Four minutes until departure. Bag first, shoes second; ready for the timer?',
        bm: 'Empat minit sebelum bertolak. Beg dahulu, kasut kedua; sedia mula kiraan?',
      },
    },
  },
  'st-08': {
    hook: {
      en: 'Fight addictive app design together, never shame.',
      bm: 'Lawan reka bentuk aplikasi bersama, bukan menghina.',
    },
    line: {
      en: 'Shared evening charging stations protect teen sleep without triggering sneaky secrecy online.',
      bm: 'Stesen pengecas bersama melindungi tidur remaja tanpa menolak mereka berahsia.',
    },
    accentWord: { en: 'together', bm: 'bersama' },
    points: [
      {
        en: 'Engineers build feeds to hook developing dopamine circuits past willpower.',
        bm: 'Aplikasi direka memikat dopamin remaja melebihi kawalan diri biasa.',
      },
      {
        en: 'Calling teens untrustworthy drives late-night scrolling deeper into hiding.',
        bm: 'Melabel remaja tidak amanah mendorong mereka menyorok dunia digital.',
      },
      {
        en: 'Parking every family phone at ten models equal adult integrity.',
        bm: 'Meletak semua telefon jam sepuluh menunjukkan teladan dewasa saksama.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Give me that phone. You cannot be trusted with screens.',
        bm: 'Serahkan telefon itu. Awak langsung tidak boleh dipercayai lagi.',
      },
      trySaying: {
        en: 'These apps hook adults too. Let us park phones together at ten.',
        bm: 'Aplikasi ini memerangkap dewasa juga. Mari letak telefon jam sepuluh.',
      },
    },
  },
  'st-09': {
    hook: {
      en: 'Swap lonely exile for a calm corner.',
      bm: 'Tukar pengasingan sunyi kepada sudut tenang bersama.',
    },
    line: {
      en: 'Children calm fastest when supported nearby instead of banished during overwhelming emotional storms.',
      bm: 'Anak paling cepat lega bila ditemani dekat, bukan dihalau saat emosi memuncak.',
    },
    accentWord: { en: 'calm corner', bm: 'sudut tenang' },
    points: [
      {
        en: 'Banishing upset kids teaches them big feelings mean total rejection.',
        bm: 'Menghalau anak marah mengajar perasaan besar membawa penolakan.',
      },
      {
        en: 'Two quiet minutes together steady heart rate before retrying routines.',
        bm: 'Dua minit senyap bersama menstabilkan nadi sebelum mencuba lagi.',
      },
      {
        en: 'A cozy corner preserves dignity while halting noisy table clashes.',
        bm: 'Sudut selesa menjaga maruah sambil meredakan kekecohan di meja.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Go to your room alone until you decide to act nice.',
        bm: 'Masuk bilik seorang diri sehingga sanggup berkelakuan baik.',
      },
      trySaying: {
        en: 'Step with me to our calm corner for two quiet minutes first.',
        bm: 'Ikut ke sudut tenang kita selama dua minit senyap dahulu.',
      },
    },
  },
  'st-10': {
    hook: {
      en: 'Never tie your child’s worth to grades.',
      bm: 'Jangan ikat nilai diri anak pada markah.',
    },
    line: {
      en: 'Praise honest effort and review tricky topics calmly so love never feels transactional.',
      bm: 'Puji usaha ikhlas dan semak topik sukar supaya kasih kekal tanpa syarat.',
    },
    accentWord: { en: 'worth', bm: 'nilai diri' },
    points: [
      {
        en: 'Tuition guilt turns test papers into painful verdicts on family love.',
        bm: 'Ungkitan kos tuisyen menukar kertas ujian menjadi ukuran kasih sayang.',
      },
      {
        en: 'Reviewing one tricky question builds strategy stronger than exam panic.',
        bm: 'Menyemak soalan mencabar membina strategi lebih baik daripada panik.',
      },
      {
        en: 'Islamic ihsan honors sincere preparation while entrusting outcomes to Allah.',
        bm: 'Nilai ihsan menghargai ikhtiar jujur dan menyerahkan hasil kepada Allah.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Why only a B? Did I waste all that tuition money?',
        bm: 'Kenapa dapat B sahaja? Membazir duit tuisyen dibayar selama ini?',
      },
      trySaying: {
        en: 'I saw your steady effort. Which part felt tricky to adjust next?',
        bm: 'Ayah nampak usaha tekunmu. Bahagian mana mahu dibaiki selepas ini?',
      },
    },
  },
  'st-11': {
    hook: {
      en: 'Skip forced apologies that teach hollow words.',
      bm: 'Elak maaf paksaan yang melatih kata kosong.',
    },
    line: {
      en: 'Model calm apology yourself in public first, then guide sincere repair privately at home.',
      bm: 'Contohkan maaf tenang di khalayak dahulu sebelum bimbing pembaikan tulus di rumah.',
    },
    accentWord: { en: 'hollow words', bm: 'kata kosong' },
    points: [
      {
        en: 'Demanding instant sorry words trains quick performance without real empathy.',
        bm: 'Memaksa maaf serta-merta melatih lakonan pantas tanpa empati sebenar.',
      },
      {
        en: 'Apologizing kindly on their behalf removes awkward pressure from shy kids.',
        bm: 'Memohon maaf tenang bagi pihak mereka mengurangkan gugup anak pemalu.',
      },
      {
        en: 'Private evening coaching builds genuine care for making hurts right.',
        bm: 'Bimbingan tertutup waktu malam menyemai keikhlasan membaiki salah.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Say sorry to Aunty right now or lose dessert tonight.',
        bm: 'Minta maaf pada Mak Cik sekarang atau tiada pencuci mulut.',
      },
      trySaying: {
        en: 'She feels shy right now. I apologize first; we repair later.',
        bm: 'Dia sedang gugup sekarang. Saya mohon maaf; kami baiki nanti.',
      },
    },
  },
  'st-12': {
    hook: {
      en: 'Name parent burnout without blaming your kids.',
      bm: 'Nyatakan penat diri tanpa menyalahkan anak sendiri.',
    },
    line: {
      en: 'Direct requests for five minutes of relief and simple chores rally teamwork without heavy guilt.',
      bm: 'Permintaan jelas lima minit rehat dan tugas ringkas menggerakkan kerjasama tanpa rasa bersalah.',
    },
    accentWord: { en: 'without blaming', bm: 'tanpa menyalahkan' },
    points: [
      {
        en: 'Martyr speeches make children carry adult exhaustion as personal guilt.',
        bm: 'Keluhan berkorban membuat anak memikul penat dewasa sebagai rasa bersalah.',
      },
      {
        en: 'Naming an empty tank models honest self-care and emotional clarity.',
        bm: 'Menyatakan tenaga kosong mengajar kejujuran emosi dan penjagaan diri.',
      },
      {
        en: 'Assigning two clear chores invites pride while protecting quiet rest.',
        bm: 'Memberi dua tugas jelas memupuk kerjasama sambil menjaga rehat ibu.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Nothing I sacrifice is ever enough for you ungrateful kids.',
        bm: 'Penat lelah Ibu berkorban tidak pernah cukup untuk kamu semua.',
      },
      trySaying: {
        en: 'My tank feels empty tonight. Please clear plates while I breathe quietly.',
        bm: 'Tenaga Ibu habis malam ini. Tolong kemas pinggan sementara Ibu berehat.',
      },
    },
  },
};

// ---------------------------------------------------------------------------
// 2 Biology of Love Pathways
// ---------------------------------------------------------------------------
export const LOVE_PATHWAY_META: Record<string, RichPosterMeta> = {
  'unregulated-infatuation': {
    hook: {
      en: 'Infatuation spikes reward while dimming clear judgment.',
      bm: 'Lamunan awal lonjak dopamin sambil mengaburi akal.',
    },
    line: {
      en: 'Hidden pre-marital romance weakens critical vetting before character and responsibility are truly proven.',
      bm: 'Percintaan rahsia sebelum nikah melemahkan tapisan akhlak sebelum amanah pasangan benar terbukti.',
    },
    accentWord: { en: 'dimming clear judgment', bm: 'mengaburi akal' },
    points: [
      {
        en: 'Early dopamine rushes mimic craving loops and exaggerate secret late messages.',
        bm: 'Lonjakan dopamin awal meniru litar ketagihan dan membesarkan mesej rahsia.',
      },
      {
        en: 'Deactivated frontal filters blur obvious red flags and trusted family advice.',
        bm: 'Tapisan prefrontal yang tumpul mengaburi tanda bahaya dan nasihat keluarga.',
      },
      {
        en: 'Sharing private photos risks manipulation, lasting regret, and online extortion.',
        bm: 'Gambar peribadi mendedahkan risiko manipulasi, penyesalan, dan pemerasan siber.',
      },
    ],
  },
  'covenant-first-love': {
    hook: {
      en: 'Vet character clearly before giving your heart.',
      bm: 'Nilai akhlak dengan jelas sebelum serahkan hati.',
    },
    line: {
      en: 'Clear-headed family shura protects dignity first so deep affection flourishes safely inside marriage.',
      bm: 'Syura keluarga yang waras melindungi maruah dahulu supaya kasih subur selamat dalam nikah.',
    },
    accentWord: { en: 'vet character', bm: 'nilai akhlak' },
    points: [
      {
        en: 'Modest pacing lets reason inspect anger habits, honesty, and shared values.',
        bm: 'Batas sopan memberi akal menilai sabar, jujur, dan nilai bersama.',
      },
      {
        en: 'Committed covenant safely unlocks deep lasting bonding, mercy, and peace.',
        bm: 'Ikatan akad membuka kasih mendalam, sakinah, dan rahmah berpanjangan.',
      },
      {
        en: 'Modeling warm respectful marriage shows youth covenant love stays joyfully alive.',
        bm: 'Perkahwinan mesra membuktikan kepada remaja cinta berakad indah dan hidup.',
      },
    ],
  },
};

// ---------------------------------------------------------------------------
// 6 Sex-Ed & Modesty Stages
// ---------------------------------------------------------------------------
export const SEX_ED_STAGE_META: Record<string, RichPosterMeta> = {
  newborn: {
    hook: {
      en: 'Teach bodily dignity from the very first bath.',
      bm: 'Semai maruah tubuh sejak mandian pertama lagi.',
    },
    line: {
      en: 'Gentle narration, accurate words, and private changing protect a baby’s earliest sense of safety.',
      bm: 'Kata lembut, sebutan tepat, dan privasi menukar lampin menjaga rasa selamat bayi.',
    },
    accentWord: { en: 'bodily dignity', bm: 'maruah tubuh' },
    points: [
      {
        en: 'Narrate diaper changes calmly so touch feels predictable and respectful.',
        bm: 'Maklumkan penukaran lampin tenang agar sentuhan terasa hormat dan selamat.',
      },
      {
        en: 'Use true body names gently without shame or embarrassed nicknames.',
        bm: 'Gunakan nama anggota tepat tanpa rasa malu atau panggilan pelik.',
      },
      {
        en: 'Keep unclothed baby bath images strictly off phones and chats.',
        bm: 'Elakkan berkongsi gambar bayi tanpa pakaian dalam mana-mana media.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Post cute bath photos in every family chat group online.',
        bm: 'Hantar gambar comel mandi dalam semua kumpulan sembang keluarga.',
      },
      trySaying: {
        en: 'We keep bath times private for his dignity and body comfort.',
        bm: 'Kami menjaga privasi waktu mandi demi maruah dan keselesaan tubuhnya.',
      },
    },
  },
  toddler: {
    hook: {
      en: 'Real body words build early child safety.',
      bm: 'Nama tubuh sebenar membina keselamatan awal anak.',
    },
    line: {
      en: 'Simple swimsuit rules and hug consent protect toddlers without shaming their healthy curiosity.',
      bm: 'Peraturan aurat mudah dan izin pelukan melindungi anak kecil tanpa memalukan fitrah.',
    },
    accentWord: { en: 'real body words', bm: 'nama tubuh sebenar' },
    points: [
      {
        en: 'Accurate private-part names help children report confusing touch clearly early.',
        bm: 'Kosa kata tepat membantu anak melaporkan sentuhan pelik dengan jelas.',
      },
      {
        en: 'Areas beneath underwear stay private except for health care with parents.',
        bm: 'Bahagian tertutup pakaian dalam kekal sulit kecuali rawatan bersama ibu bapa.',
      },
      {
        en: 'Offer friendly waves or high-fives instead of forcing uncomfortable hugs.',
        bm: 'Tawarkan lambaian atau salam tangan daripada memaksa pelukan tidak selesa.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Dirty hands. Never touch yourself there; that is very bad.',
        bm: 'Tangan kotor. Jangan pegang bahagian itu; perangai sangat tidak elok.',
      },
      trySaying: {
        en: 'Your body is good. Private parts belong privately in your room.',
        bm: 'Badan adik sihat dan baik. Bahagian sulit dijaga tertutup di bilik.',
      },
    },
  },
  early: {
    hook: {
      en: 'Practice knocking doors and zero unsafe secrets.',
      bm: 'Latih ketuk pintu dan tiada rahsia berbahaya.',
    },
    line: {
      en: 'Home privacy habits and honest simple answers make parents the safest guide for curiosity.',
      bm: 'Adab privasi rumah dan jawapan jujur menjadikan ibu bapa rujukan paling selamat.',
    },
    accentWord: { en: 'zero unsafe secrets', bm: 'tiada rahsia berbahaya' },
    points: [
      {
        en: 'Knocking before entering rooms practices mutual family respect and modesty.',
        bm: 'Mengetuk pintu sebelum masuk melatih rasa hormat serta adab keluarga.',
      },
      {
        en: 'Clear rule: never keep secrets about touching, bodies, or photos.',
        bm: 'Peraturan jelas: tiada rahsia tentang sentuhan, tubuh, atau sebarang gambar.',
      },
      {
        en: 'Answer baby-origin questions honestly in one calm simple sentence.',
        bm: 'Jawab soalan asal-usul bayi secara jujur dalam satu ayat mudah.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Stop asking where babies come from. You are too young.',
        bm: 'Jangan tanya dari mana bayi datang. Kamu masih terlalu kecil.',
      },
      trySaying: {
        en: 'A baby grows safely in a mother’s womb after marriage.',
        bm: 'Bayi membesar selamat di dalam rahim ibu selepas perkahwinan.',
      },
    },
  },
  middle: {
    hook: {
      en: 'Share puberty truth before peers and screens.',
      bm: 'Kongsi ilmu baligh sebelum rakan dan skrin.',
    },
    line: {
      en: 'Warm father-son and mother-daughter talks replace secret confusion with confidence and digital protection.',
      bm: 'Bualan mesra ayah dan ibu menggantikan keliru rahsia dengan keyakinan serta perlindungan digital.',
    },
    accentWord: { en: 'puberty truth', bm: 'ilmu baligh' },
    points: [
      {
        en: 'Explain body changes, hygiene, and purification calmly before age ten.',
        bm: 'Terangkan perubahan fizikal, kebersihan, dan mandi wajib sebelum usia sepuluh.',
      },
      {
        en: 'Warn plainly how explicit pop-ups distort developing reward brains early.',
        bm: 'Jelaskan bagaimana imej lucah mengganggu perkembangan otak ganjaran awal.',
      },
      {
        en: 'Promise zero yelling whenever a child reports an unsettling screen image.',
        bm: 'Berjanji tiada marah jika anak melaporkan gambar skrin yang mengganggu.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Stay silent and hope school lessons handle puberty topics quietly.',
        bm: 'Berdiam diri sahaja dan harap sekolah ajar topik baligh nanti.',
      },
      trySaying: {
        en: 'If a weird screen image pops up, tell me immediately without fear.',
        bm: 'Jika gambar pelik muncul di skrin, beritahu terus tanpa takut.',
      },
    },
  },
  teen: {
    hook: {
      en: 'Guard young hearts while brakes keep growing.',
      bm: 'Jaga hati remaja ketika brek akal membesar.',
    },
    line: {
      en: 'Teens respect modesty when shown how dopamine loops dim judgment and risk real dignity.',
      bm: 'Remaja menghormati haya bila memahami bagaimana dopamin mengaburi akal dan maruah.',
    },
    accentWord: { en: 'brakes keep growing', bm: 'brek akal membesar' },
    points: [
      {
        en: 'Prefrontal judgment matures until twenty-five while romantic drives peak early.',
        bm: 'Korteks prefrontal matang hingga dua puluh lima semasa dorongan memuncak.',
      },
      {
        en: 'No bedroom phone charging cuts hidden late chats and shame spirals.',
        bm: 'Tiada telefon dalam bilik mengurangkan sembang lewat dan perangkap malu.',
      },
      {
        en: 'Keep repentance and recovery hopeful so stumbling teens seek help early.',
        bm: 'Buka jalan taubat penuh harapan agar remaja berani meminta bantuan.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Dating is disgusting and only rebellious teenagers ever think of it.',
        bm: 'Bercinta itu jijik dan hanya budak rosak memikirkannya sahaja.',
      },
      trySaying: {
        en: 'Longing for love is human; waiting protects judgment and future marriage.',
        bm: 'Rasa ingin disayangi itu manusiawi; menunggu melindungi akal dan akad.',
      },
    },
  },
  adult: {
    hook: {
      en: 'Choose lifelong partners with eyes wide open.',
      bm: 'Pilih pasangan hidup dengan mata dan akal celik.',
    },
    line: {
      en: 'Healthy taaruf vets anger, promises, and family adab before deep emotional vows begin.',
      bm: 'Taaruf sihat menilai marah, amanah, dan adab keluarga sebelum ikatan janji dimeterai.',
    },
    accentWord: { en: 'eyes wide open', bm: 'akal celik' },
    points: [
      {
        en: 'Observe promise-keeping, spending honesty, and temper before deep emotional surrender.',
        bm: 'Perhatikan sifat menepati janji, jujur kewangan, dan kawalan marah dahulu.',
      },
      {
        en: 'Mutual consent, tenderness, and digital openness safeguard lifelong marriage trust.',
        bm: 'Persetujuan bersama, kelembutan, dan ketelusan digital menjaga kepercayaan suami isteri.',
      },
      {
        en: 'Learn conflict repair early before spending energy solely on wedding décor.',
        bm: 'Latih kemahiran berdamai awal sebelum sibuk mengurus majlis perkahwinan.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Just follow your feelings alone without asking hard character questions.',
        bm: 'Ikut sahaja kata hati tanpa menyemak soal akhlak penting.',
      },
      trySaying: {
        en: 'Warm attraction matters; watch how they handle frustration and respect family.',
        bm: 'Tarikan hati penting; perhatikan cara dia mengurus marah dan keluarga.',
      },
    },
  },
};

// ---------------------------------------------------------------------------
// 10 Neurobiology Pioneers (ZERO book titles or author surnames in hooks!)
// ---------------------------------------------------------------------------
export const THINKER_META: Record<string, RichPosterMeta> = {
  'paul-ekman': {
    hook: {
      en: 'Intense anger blinds us to good intentions.',
      bm: 'Kemarahan memuncak mengaburi niat baik orang tersayang.',
    },
    line: {
      en: 'During the emotional refractory window, brains filter out calming facts until pulse settles down.',
      bm: 'Dalam tempoh refraktori emosi, otak menapis fakta tenang sehingga nadi kembali reda.',
    },
    accentWord: { en: 'good intentions', bm: 'niat baik' },
    points: [
      {
        en: 'Universal facial signals reveal inner fear, hurt, or anger before words.',
        bm: 'Ekspresi wajah sejagat memaparkan takut, sedih, atau marah sebelum suara.',
      },
      {
        en: 'Refractory emotion loops block contradictory facts while heat remains high.',
        bm: 'Gelung emosi refraktori menolak fakta berlawanan ketika hati masih panas.',
      },
      {
        en: 'Delay final discipline or marriage rulings until calm pulse returns.',
        bm: 'Tangguh keputusan disiplin atau rumah tangga sehingga nadi kembali stabil.',
      },
    ],
  },
  'robert-sapolsky': {
    hook: {
      en: 'Teen braking systems finish growing around twenty-five.',
      bm: 'Sistem brek akal remaja matang sekitar dua puluh lima.',
    },
    line: {
      en: 'Chronic stress hormones weaken adult restraint too, proving wise environments protect every age.',
      bm: 'Hormon stres berpanjangan melemahkan kawalan dewasa juga, membuktikan persekitaran penting.',
    },
    accentWord: { en: 'braking systems', bm: 'brek akal' },
    points: [
      {
        en: 'Prefrontal impulse brakes mature slowly compared with surging teen emotion.',
        bm: 'Brek prefrontal matang perlahan berbanding emosi remaja yang memuncak awal.',
      },
      {
        en: 'Sleep debt and cortisol push calm parents back into reactive anger.',
        bm: 'Kurang tidur dan kortisol menolak ibu bapa ke reaksi melulu.',
      },
      {
        en: 'Low-temptation home guardrails support growth while willpower stays under construction.',
        bm: 'Persekitaran rumah terkawal membantu semasa kekuatan diri masih terbina.',
      },
    ],
  },
  'lisa-feldman-barrett': {
    hook: {
      en: 'Check the body budget before blaming attitude.',
      bm: 'Semak bajet tubuh sebelum menyalahkan sikap anak.',
    },
    line: {
      en: 'Water, food, quiet, and sleep resolve half of loud evening conflicts before any lecture starts.',
      bm: 'Air, makan, senyap, dan tidur meredakan separuh konflik petang sebelum ceramah bermula.',
    },
    accentWord: { en: 'body budget', bm: 'bajet tubuh' },
    points: [
      {
        en: 'Brains continuously forecast sleep, glucose, hydration, and physical safety energy.',
        bm: 'Otak sentiasa meramal tenaga tidur, makanan, air, dan rasa selamat.',
      },
      {
        en: 'Late-afternoon defiance often signals depleted physical fuel rather than disrespect.',
        bm: 'Kedegilan lewat petang kerap menandakan tenaga fizikal yang sudah kering.',
      },
      {
        en: 'Precise feeling words help children regulate distress with calmer accuracy.',
        bm: 'Kosa kata emosi tepat membantu anak mengurus tekanan lebih jernih.',
      },
    ],
  },
  'maria-konnikova': {
    hook: {
      en: 'Warm homes shield teens from manipulative flattery.',
      bm: 'Rumah hangat melindungi remaja daripada pujukan manipulatif.',
    },
    line: {
      en: 'Slowing down from autopilot perception stops assumptions and exposes deceptive online grooming early.',
      bm: 'Memperlahankan reaksi automatik menghalang andaian salah serta mengesan penipuan awal.',
    },
    accentWord: { en: 'manipulative flattery', bm: 'pujukan manipulatif' },
    points: [
      {
        en: 'Lonely teens drop skeptical guard when outsiders mirror unmet emotional hunger.',
        bm: 'Remaja sunyi mudah terpedaya bila pihak luar meniru keperluan emosi.',
      },
      {
        en: 'Switching from fast autopilot to mindful inquiry catches false motives.',
        bm: 'Beralih daripada automatik kepada pemerhatian sedar mengesan niat palsu.',
      },
      {
        en: 'Filling dignity tanks at home blunts outside love-bombing tricks cleanly.',
        bm: 'Memenuhi tangki maruah di rumah mematahkan jerat pujukan palsu luar.',
      },
    ],
  },
  'steven-pinker': {
    hook: {
      en: 'Clever minds invent excuses for strong desires.',
      bm: 'Akal bijak pandai mencipta alasan bagi keinginan kuat.',
    },
    line: {
      en: 'Myside bias hides our own shouting faults while teens rationalize risky peer invitations.',
      bm: 'Bias sebelah pihak menutup silap sendiri sementara remaja membenarkan risiko.',
    },
    accentWord: { en: 'invent excuses', bm: 'mencipta alasan' },
    points: [
      {
        en: 'Motivated reasoning turns intellect into a lawyer defending personal pride.',
        bm: 'Penaakulan bermotif menjadikan akal peguam bela bagi ego sendiri.',
      },
      {
        en: 'Asking what evidence changes my mind breaks stubborn family stalemates.',
        bm: 'Bertanya bukti mengubah pendirian mematahkan pertikaian rumah yang buntu.',
      },
      {
        en: 'Guiding autonomy with clear values outperforms brittle controlling orders.',
        bm: 'Kebebasan terpimpin bersama nilai jelas mengatasi kawalan keras kaku.',
      },
    ],
  },
  'antonio-damasio': {
    hook: {
      en: 'Emotion and reason make wiser choices together.',
      bm: 'Emosi dan akal membuat pilihan lebih bijak bersama.',
    },
    line: {
      en: 'Noticing tight chests or uneasy gut signals helps both parents and kids pause danger early.',
      bm: 'Membaca dada ketat atau isyarat tidak sedap membantu mengesan bahaya awal.',
    },
    accentWord: { en: 'together', bm: 'bersama' },
    points: [
      {
        en: 'Sound judgment blends bodily emotional cues with calm prefrontal thinking.',
        bm: 'Pertimbangan bijak memadukan isyarat tubuh dengan fikiran tenang.',
      },
      {
        en: 'Neither cold numbness nor explosive rage leads to wise parenting.',
        bm: 'Sikap beku dingin mahupun amarah meluap gagal melahirkan hikmah.',
      },
      {
        en: 'Honoring uneasy gut feelings helps kids spot unsafe adult boundaries.',
        bm: 'Menghormati rasa kurang selesa membantu anak mengesan batas tidak selamat.',
      },
    ],
  },
  'jaak-panksepp': {
    hook: {
      en: 'Soothing care and play calm primal rage.',
      bm: 'Litar kasih dan bermain meredakan kemarahan purba.',
    },
    line: {
      en: 'Seven ancient brain circuits drive curiosity, grief, bonding, and play long before verbal logic.',
      bm: 'Tujuh sistem otak purba menggerakkan minat, duka, kasih, dan main sebelum logik.',
    },
    accentWord: { en: 'care and play', bm: 'kasih dan bermain' },
    points: [
      {
        en: 'Mammalian brains share core seeking, rage, fear, care, panic, and play circuits.',
        bm: 'Otak berkongsi litar pencarian, marah, takut, kasih, panik, dan bermain.',
      },
      {
        en: 'Activating warmth and playful laughter heals tension faster than dry lectures.',
        bm: 'Mengaktifkan kasih dan tawa meredakan tegang lebih pantas daripada ceramah.',
      },
      {
        en: 'Algorithmic feeds hijack seeking curiosity prematurely away from healthy play.',
        bm: 'Suapan algoritma merampas naluri pencarian jauh daripada permainan sihat.',
      },
    ],
  },
  'helen-fisher': {
    hook: {
      en: 'Dopamine romance dulls threat checks before commitment.',
      bm: 'Dopamin cinta menumpulkan tapisan risiko sebelum akad.',
    },
    line: {
      en: 'Steady long-term bonding grows safely when sober judgment vets trustworthiness and values first.',
      bm: 'Ikatan kasih panjang subur selamat apabila akal waras menilai amanah dahulu.',
    },
    accentWord: { en: 'dulls threat checks', bm: 'menumpulkan tapisan' },
    points: [
      {
        en: 'Brain scans link intense infatuation with quieted critical judgment zones.',
        bm: 'Imbasan otak mengaitkan lamunan kuat dengan kelemahan kawasan penilaian.',
      },
      {
        en: 'Early obsession differs sharply from deep lasting oxytocin attachment bonds.',
        bm: 'Ghairah awal amat berbeza daripada ikatan oksitosin jangka panjang.',
      },
      {
        en: 'Guarding courtship keeps discernment awake for healthy lifelong marriage choices.',
        bm: 'Menjaga batas taaruf mengekalkan kewarasan bagi pilihan jodoh sihat.',
      },
    ],
  },
  'anna-lembke': {
    hook: {
      en: 'Endless dopamine hits tip pleasure into emptiness.',
      bm: 'Dopamin melampau menolak nikmat menjadi rasa kosong.',
    },
    line: {
      en: 'Explicit media and infinite feeds numb young reward systems; honesty and resets restore balance.',
      bm: 'Media melampau melesukan sistem ganjaran; kejujuran dan jeda memulihkan keseimbangan.',
    },
    accentWord: { en: 'emptiness', bm: 'rasa kosong' },
    points: [
      {
        en: 'Pleasure and pain share one brain seesaw needing steady daily balance.',
        bm: 'Nikmat dan sakit berkongsi satu imbangan otak yang perlu dijaga.',
      },
      {
        en: 'Early explicit content rewires teen desire and deepens lonely shame.',
        bm: 'Kandungan lucah awal memesongkan jangkaan dan menambah rasa malu sunyi.',
      },
      {
        en: 'Parental digital fasts and shame-free support help youth reset steadily.',
        bm: 'Jeda digital teladan dan sokongan tanpa hinaan membantu pemulihan remaja.',
      },
    ],
  },
  'jonathan-haidt': {
    hook: {
      en: 'Bring back play before handing over smartphones.',
      bm: 'Kembalikan zaman bermain sebelum menyerahkan telefon pintar.',
    },
    line: {
      en: 'Shared family phone norms shield sleep, modesty, and confidence far better than solo willpower.',
      bm: 'Norma telefon keluarga melindungi tidur dan maruah melebihi kawalan diri sendirian.',
    },
    accentWord: { en: 'bring back play', bm: 'kembalikan zaman bermain' },
    points: [
      {
        en: 'Phone-based childhoods drove sharper youth anxiety, sleep loss, and comparison.',
        bm: 'Zaman telefon melonjakkan keresahan, kurang tidur, dan perbandingan sosial.',
      },
      {
        en: 'Delay smartphones to fourteen and social platforms past sixteen calmly.',
        bm: 'Tangguh telefon pintar hingga empat belas dan media sosial selepas enam belas.',
      },
      {
        en: 'Neighborhood parent pacts relieve social pressure on every single home.',
        bm: 'Kesepakatan komuniti ibu bapa meringankan tekanan pada setiap rumah.',
      },
    ],
  },
};

// ---------------------------------------------------------------------------
// 6 Special Needs Conditions (accentWord matches condition.posterHook!)
// ---------------------------------------------------------------------------
export const SPECIAL_NEEDS_CONDITION_META: Record<string, RichPosterMeta> = {
  adhd: {
    accentWord: { en: 'gentle brakes', bm: 'panduan yang lembut' },
    points: [
      {
        en: 'ADHD reflects a wiring gap in starting, braking, and pacing time.',
        bm: 'ADHD ialah jurang pendawaian memulakan, memberhentikan, dan menganggar masa.',
      },
      {
        en: 'Short picture checklists beside doors ease rushed morning executive load.',
        bm: 'Senarai semak bergambar di pintu mengurangkan beban pagi yang tergesa.',
      },
      {
        en: 'Gradual pacing honors dignity since Allah burdens no soul beyond capacity.',
        bm: 'Langkah bertahap memuliakan maruah sesuai kemampuan diri setiap anak.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Why shout every morning? Put your shoes on and hurry.',
        bm: 'Kenapa perlu menjerit tiap pagi? Pakai kasut cepat sekarang.',
      },
      trySaying: {
        en: 'Let us beat the five-minute song. Socks first, then tap checklist.',
        bm: 'Mari kejar lagu lima minit. Stokin dahulu, lalu tanda senarai.',
      },
    },
  },
  autism: {
    accentWord: { en: 'predictable calm', bm: 'suasana yang tenang' },
    points: [
      {
        en: 'Autism brings unique pattern focus and sensory needs, never cold hearts.',
        bm: 'Autisme membawa keunikan pola serta deria, bukan kurang kasih sayang.',
      },
      {
        en: 'Pause extra words during sensory overload because speech sounds painful.',
        bm: 'Hentikan bebelan saat beban deria kerana suara terasa menyakitkan.',
      },
      {
        en: 'Prophetic mercy meets every unique heart at its own peaceful pace.',
        bm: 'Rahmah Nabawi menyantuni setiap hati mengikut rentak damainya sendiri.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Stop screaming right now. People are staring at us here.',
        bm: 'Berhenti menjerit sekarang. Semua orang sedang memerhatikan kita sini.',
      },
      trySaying: {
        en: 'Too loud right now. Safe quiet spot; I stay beside you.',
        bm: 'Terlalu bising sekarang. Mari ruang tenang; saya ada di sisi.',
      },
    },
  },
  'dyslexia-learning': {
    accentWord: { en: 'reading path', bm: 'laluan membaca' },
    points: [
      {
        en: 'Symbol processing differences never measure true intelligence, grit, or worth.',
        bm: 'Perbezaan memproses simbol bukan ukuran bijak, usaha, atau nilai diri.',
      },
      {
        en: 'Sand-tray tracing pairs touch, sound, and sight to build steady recall.',
        bm: 'Menyurih atas pasir menggabungkan sentuhan, bunyi, dan penglihatan membaca.',
      },
      {
        en: 'Effortful Quran recitation carries double reward, honoring learning struggles warmly.',
        bm: 'Bacaan al-Quran terbata-bata menerima dua pahala, memuliakan usaha belajar.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Focus and stop acting lazy. Your brother finished in one week.',
        bm: 'Fokus dan jangan malas. Abang siap belajar dalam seminggu sahaja.',
      },
      trySaying: {
        en: 'Letters take a different route today. Let us trace two lines.',
        bm: 'Huruf ambil laluan berbeza hari ini. Mari baca dua baris.',
      },
    },
  },
  'speech-delay': {
    accentWord: { en: 'connection', bm: 'hubungan hati' },
    points: [
      {
        en: 'Early support beats waiting; pointing and turn-taking precede spoken words.',
        bm: 'Tindakan awal lebih baik; menunjuk dan bergilir mendahului pertuturan.',
      },
      {
        en: 'Face-to-face eye level shows warm lips, expressions, and easy modeling.',
        bm: 'Paras mata sejajar menampakkan gerak bibir dan ekspresi penuh mesra.',
      },
      {
        en: 'Prophet Musa prayed for ease and speech support with calm dignity.',
        bm: 'Nabi Musa memohon kelapangan bertutur dan bantuan dengan penuh mulia.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'No cup until you pronounce water cleanly like a big kid.',
        bm: 'Tiada cawan sampai kamu sebut air betul-betul macam abang.',
      },
      trySaying: {
        en: 'Oh, you want water. Let us pour cool water right now.',
        bm: 'Oh, adik mahu air. Mari tuang air sejuk dalam cawan.',
      },
    },
  },
  'sensory-spd': {
    accentWord: { en: 'senses speak', bm: 'deria anak berbicara' },
    points: [
      {
        en: 'Sensory distress reflects real nervous pain rather than stubborn defiance.',
        bm: 'Sakit sensori ialah pengalaman saraf nyata, bukan sikap degil anak.',
      },
      {
        en: 'Heavy chores like laundry pushing or dough kneading ground restless bodies.',
        bm: 'Kerja beban seperti menolak bakul atau menguli menstabilkan tubuh gelisah.',
      },
      {
        en: 'Gentle body stewardship protects sakinah while respecting each nervous threshold.',
        bm: 'Penjagaan tubuh berhikmah memelihara sakinah mengikut had sistem saraf.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'It is not loud. Stop embarrassing me and sit still now.',
        bm: 'Tidak bising pun. Jangan malukan saya dan duduk diam sekarang.',
      },
      trySaying: {
        en: 'Those speakers feel sharp. Put headphones on and step outside briefly.',
        bm: 'Pembesar suara terasa tajam. Pakai fon telinga dan berehat luar.',
      },
    },
  },
  'gdd-down-syndrome': {
    accentWord: { en: 'small step', bm: 'langkah kecil' },
    points: [
      {
        en: 'Measure growth against yesterday’s child, never outside comparison charts.',
        bm: 'Ukur kemajuan berbanding semalam, bukan graf perbandingan orang luar.',
      },
      {
        en: 'Letting them finish the last five centimeters sparks proud self-reliance.',
        bm: 'Membiarkan mereka menamatkan langkah terakhir menyemai keyakinan diri.',
      },
      {
        en: 'Every human soul carries full honor and barakah from birth onward.',
        bm: 'Setiap jiwa insan membawa kemuliaan mutlak dan keberkatan sejak lahir.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Maybe we failed because we are never doing enough therapy yet.',
        bm: 'Mungkin kami gagal sebab tidak cukup rajin jalani sesi terapi.',
      },
      trySaying: {
        en: 'Every child walks their own timeline. We celebrate each steady step.',
        bm: 'Setiap anak ikut masa sendiri. Kami raikan setiap langkah kecil.',
      },
    },
  },
};
