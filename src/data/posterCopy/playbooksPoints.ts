import type { BilingualText } from '../../types/parenting';

export interface RichPosterMeta {
  accentWord: BilingualText;
  points: [BilingualText, BilingualText, BilingualText];
  scriptSwap?: {
    insteadOf: BilingualText;
    trySaying: BilingualText;
  };
  hook?: BilingualText;
  line?: BilingualText;
}

export const PLAYBOOK_POSTER_META: Record<string, RichPosterMeta> = {
  'tantrums-meltdowns': {
    accentWord: { en: 'calm', bm: 'Tenang' },
    points: [
      {
        en: 'Drop your shoulders and exhale twice as long before answering the scream.',
        bm: 'Turunkan bahu dan hembus nafas dua kali lebih panjang sebelum bersuara.',
      },
      {
        en: 'Behind the meltdown sits hunger, fatigue, noise, or an immature brain brake.',
        bm: 'Di sebalik tantrum wujud lapar, penat, bising, atau brek otak belum matang.',
      },
      {
        en: 'Give five minute warnings before transitions and debrief gently hours later.',
        bm: 'Beri amaran lima minit sebelum tukar aktiviti dan bincang semula bila tenang.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Stop crying right now, it is just a broken biscuit.',
        bm: 'Berhenti menangis sekarang, biskut patah sahaja pun.',
      },
      trySaying: {
        en: 'You really wanted that piece whole. I am right here until your body settles.',
        bm: 'Adik memang mahu biskut itu elok. Saya teman di sini sampai badan adik tenang.',
      },
    },
  },
  'explosive-defiant-behavior': {
    accentWord: { en: 'ten second fight', bm: 'perangkap bertekak' },
    points: [
      {
        en: 'Lower your pitch and slow your pace instead of chasing an instant win.',
        bm: 'Rendahkan nada suara dan perlahankan rentak tanpa mengejar kemenangan pantas.',
      },
      {
        en: 'Repeated explosions point to lagging flexibility skills rather than wicked character.',
        bm: 'Ledakan berulang menandakan kemahiran lentur fikiran belum matang, bukan hati jahat.',
      },
      {
        en: 'Solve one recurring friction point weekly through calm collaborative brainstorming.',
        bm: 'Selesaikan satu punca geseran setiap minggu melalui perbincangan tenang bersama anak.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Pick up that pencil now or skip dinner until it finishes.',
        bm: 'Angkat pensel itu sekarang atau tidak makan malam selagi belum siap.',
      },
      trySaying: {
        en: 'This worksheet feels stuck right now. Let us pause ten minutes, then talk.',
        bm: 'Latihan ini terasa tersekat sekarang. Kita rehat sepuluh minit dahulu, kemudian berbincang.',
      },
    },
  },
  'discipline-without-yelling': {
    accentWord: { en: 'whisper', bm: 'perlahankan suara' },
    points: [
      {
        en: 'Stop calling from across rooms; walk close and rest a gentle hand nearby.',
        bm: 'Hentikan jeritan dari bilik lain; dekati anak dan sentuh bahunya dengan lembut.',
      },
      {
        en: 'Kids miss distant repeated orders because play absorbs their attention deeply.',
        bm: 'Anak terlepas arahan dari jauh kerana tumpuan sedang tenggelam dalam aktiviti.',
      },
      {
        en: 'Use visual routine charts so pictures give reminders instead of parental nagging.',
        bm: 'Gunakan carta rutin bergambar supaya visual mengingatkan anak, bukan suara bebelan.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'How many times must I tell you to clear the doorway.',
        bm: 'Berapa kali perlu saya pesan supaya kemas depan pintu itu.',
      },
      trySaying: {
        en: 'Wet towel on the sofa, shoes at the door. Where do they belong.',
        bm: 'Tuala basah atas sofa dan kasut di pintu. Di mana tempat sepatutnya.',
      },
    },
  },
  'sibling-rivalry-jealousy': {
    accentWord: { en: 'courtroom judge', bm: 'peranan hakim' },
    points: [
      {
        en: 'Pause before naming who started it whenever nobody is physically hurt.',
        bm: 'Berhenti sejenak sebelum menuding siapa bersalah selagi tiada sesiapa tercedera.',
      },
      {
        en: 'Fights often ask for scarce belonging, unfair comparison relief, or individual warmth.',
        bm: 'Pertengkaran kerap mencerminkan dahaga perhatian peribadi dan rasa tidak mahu dibanding.',
      },
      {
        en: 'Protect fifteen minutes of solo time with each child and assign team chores.',
        bm: 'Jaga lima belas minit masa berdua setiap anak serta tugasan berpasukan bersama.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Stop counting cake sizes and be grateful right now.',
        bm: 'Jangan berkira saiz kek lagi dan bersyukurlah sekarang.',
      },
      trySaying: {
        en: 'Tell me both sides in turns, then suggest one fair plan together.',
        bm: 'Ceritakan kedua pihak secara bergilir, lalu cadangkan satu jalan adil bersama.',
      },
    },
  },
  'sleep-exhaustion': {
    accentWord: { en: 'three in the morning', bm: 'tiga pagi' },
    points: [
      {
        en: 'Skip major worries or spouse debates when broken sleep drains your patience.',
        bm: 'Elakkan menilai masalah besar atau bertekak ketika tidur terputus menghabiskan sabar.',
      },
      {
        en: 'Overtired kids surge with stress hormones, looking wired while needing rest badly.',
        bm: 'Anak terlampau letih merembes hormon stres sehingga nampak aktif walhal perlukan rehat.',
      },
      {
        en: 'Charge screens outside bedrooms an hour early and repeat one soothing wind-down.',
        bm: 'Cas peranti di luar bilik tidur sejam awal dengan urutan malam yang tetap.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'If you leave your bed once more, you are in trouble.',
        bm: 'Kalau keluar katil sekali lagi malam ini, siaplah awak nanti.',
      },
      trySaying: {
        en: 'It is sleep time now. I will check back quietly in five minutes.',
        bm: 'Sekarang waktu tidur malam. Saya datang jenguk perlahan dalam lima minit.',
      },
    },
  },
  'screens-clutter-overstimulation': {
    accentWord: { en: 'mid video', bm: 'mengejut' },
    points: [
      {
        en: 'Breathe before pausing devices so you offer a bridge instead of snatching.',
        bm: 'Tarik nafas sebelum mematikan skrin agar peralihan lembut menggantikan rampasan.',
      },
      {
        en: 'Rapid video feeds spike cheap reward signals and overload noisy rooms quickly.',
        bm: 'Video pantas membanjiri rangsangan murah lalu melemahkan sabar bermain secara perlahan.',
      },
      {
        en: 'Rotate toys into small boxes and park family phones together during Maghrib.',
        bm: 'Gilirkan mainan dalam kotak kecil dan simpan telefon sekeluarga waktu Maghrib.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'That is it, no tablet for a whole week now.',
        bm: 'Cukup sudah, seminggu terus tidak boleh sentuh tablet ini lagi.',
      },
      trySaying: {
        en: 'Let us pause after this scene and build our wooden bridge together.',
        bm: 'Kita tekan henti selepas babak ini dan sambung bina jambatan kayu bersama.',
      },
    },
  },
  'praise-motivation-honesty': {
    accentWord: { en: 'imperfect drawing', bm: 'lukisan anak' },
    points: [
      {
        en: 'Pause the urge to fix messy work or hand out automatic superlatives.',
        bm: 'Tahan keinginan membetulkan kerja comot atau melontar pujian kosong secara spontan.',
      },
      {
        en: 'Praising fixed cleverness breeds fear of errors, quitting early, and hidden mistakes.',
        bm: 'Memuji label pandai menyuburkan takut silap, cepat mengalah, dan tabiat menyorok salah.',
      },
      {
        en: 'Notice concrete effort, applaud brave confessions, and share your own daily slip.',
        bm: 'Hargai usaha khusus, raikan pengakuan jujur, dan kongsi kesilapan kecil harian anda.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Good job, you are the smartest little artist in this house.',
        bm: 'Bagusnya, awak memang pelukis paling bijak dalam rumah ini.',
      },
      trySaying: {
        en: 'You kept working carefully even when the roof looked tricky to draw.',
        bm: 'Telitinya awak terus menyiapkan lukisan ini walaupun bumbungnya tadi mencabar.',
      },
    },
  },
  'academic-pressure-failure': {
    accentWord: { en: 'test score', bm: 'markah ujian' },
    points: [
      {
        en: 'Steady your own fear about the future before reacting to weak marks.',
        bm: 'Tenangkan kebimbangan diri tentang masa depan sebelum mengulas markah yang rendah.',
      },
      {
        en: 'Rescuing every forgotten task whispers that your child cannot handle small struggles.',
        bm: 'Menyelamatkan setiap tugasan tertinggal memberi isyarat anak tidak mampu mengurus kesusahan.',
      },
      {
        en: 'Leave two afternoons unscheduled weekly and ask what sparked curiosity at school.',
        bm: 'Kosongkan dua petang tanpa kelas tambahan dan tanya perkara menarik di sekolah.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Look at your cousin and why we wasted all that tuition money.',
        bm: 'Tengoklah sepupu kamu itu, rugi sahaja belanja kelas tuisyen selama ini.',
      },
      trySaying: {
        en: 'Marks show one paper, not your worth. Let us review study habits.',
        bm: 'Markah hanya mengukur satu kertas. Bila reda nanti, kita semak cara belajar.',
      },
    },
  },
  'repairing-after-losing-temper': {
    accentWord: { en: 'Unrepaired anger', bm: 'tanpa pembaikan' },
    points: [
      {
        en: 'Step out for cold water, quiet prayer, and slower breath before returning.',
        bm: 'Keluar sebentar minum air, beristighfar, dan tenangkan nafas sebelum kembali menghampiri.',
      },
      {
        en: 'Explosions often echo old childhood stress and exhaustion rather than your child.',
        bm: 'Ledakan berlebihan kerap menggemakan penat lama sendiri, bukan salah anak semata-mata.',
      },
      {
        en: 'Own your loud voice without blaming excuses and set a partner tap-in cue.',
        bm: 'Akui suara keras tanpa alasan menyalahkan serta wujudkan isyarat ganti dengan pasangan.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Look what you made me do by spilling that milk again.',
        bm: 'Tengok apa awak buat sampai saya terpaksa marah lagi.',
      },
      trySaying: {
        en: 'My voice was too loud and scared you. I am sorry, let us restart.',
        bm: 'Suara saya terlalu kuat tadi dan mengejutkan awak. Maafkan saya, mari mula semula.',
      },
    },
  },
  'salah-quran-adab': {
    accentWord: { en: 'prayer time', bm: 'waktu solat' },
    points: [
      {
        en: 'Soften your voice when the call to prayer enters so hearts feel safe.',
        bm: 'Lembutkan suara apabila masuk waktu solat supaya hati anak berasa aman.',
      },
      {
        en: 'Harsh rushing links worship with anxiety instead of quiet rest with God.',
        bm: 'Gesa kasar mengaitkan ibadah dengan resah, bukan tempat berteduh yang menenangkan jiwa.',
      },
      {
        en: 'Pray short evening congregations together and tie Friday rituals to family joy.',
        bm: 'Solat jemaah ringkas di rumah dan raikan Jumaat bersama tradisi keluarga mesra.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Drop everything and pray now before I get the cane.',
        bm: 'Berhenti semua benda dan pergi solat sekarang sebelum saya ambil rotan.',
      },
      trySaying: {
        en: 'Pause your blocks for a while; let us wash and pray together calmly.',
        bm: 'Letak mainan sebentar; jom kita berwuduk dan solat berdua dengan tenang.',
      },
    },
  },
  'muslim-identity-peer-culture': {
    accentWord: { en: 'hard cultural questions', bm: 'soalan budaya sukar' },
    points: [
      {
        en: 'Welcome blunt questions calmly so curiosity stays at home rather than feeds.',
        bm: 'Sambut soalan berani dengan tenang agar anak bertanya di rumah, bukan media sosial.',
      },
      {
        en: 'Youth crave peer acceptance deeply; principles hold better when dignity feels proud.',
        bm: 'Remaja mendambakan penerimaan rakan; prinsip teguh apabila maruah dirasai indah dan yakin.',
      },
      {
        en: 'Build wholesome friendships early and agree on a discreet pickup code text.',
        bm: 'Suburkan kawan baik sejak awal dan tetapkan kod mesej kecemasan tanpa memalukan.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'It is forbidden, stop asking questions and avoid everyone different.',
        bm: 'Perkara itu haram, jangan tanya lagi dan jauhkan diri daripada semua orang.',
      },
      trySaying: {
        en: 'Fitting in matters at your age. Let us examine what honors dignity.',
        bm: 'Mahu diterima rakan itu wajar. Mari kita nilai apa yang menjaga maruah.',
      },
    },
  },
  'reconnecting-distant-teen': {
    accentWord: { en: 'side by side', bm: 'tanpa desakan' },
    points: [
      {
        en: 'Release rapid pickup questions and let car rides breathe in gentle quiet.',
        bm: 'Lepaskan soalan bertalu-talu dan biarkan perjalanan kereta senyap dengan rasa selamat.',
      },
      {
        en: 'Silence behind headphones often protects teens from constant correction and lectures.',
        bm: 'Menyepi di balik fon kepala kerap melindungi remaja daripada teguran berterusan.',
      },
      {
        en: 'Keep five warm moments per correction and stay approachable in late kitchens.',
        bm: 'Kekalkan lima interaksi mesra bagi satu teguran serta sedia di dapur malam.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Why are you so cold and silent toward your own parents.',
        bm: 'Kenapa hati awak keras dan senyap sangat dengan ibu bapa sendiri.',
      },
      trySaying: {
        en: 'I miss just sitting with you. Coffee this weekend with zero lectures.',
        bm: 'Saya rindu duduk santai dengan awak. Jom minum petang tanpa sebarang ceramah.',
      },
    },
  },
  'substance-vape-addiction': {
    accentWord: { en: 'first ten minutes', bm: 'Sepuluh minit pertama' },
    points: [
      {
        en: 'Breathe through panic first so fear never drives your teen back underground.',
        bm: 'Tahan rasa panik dahulu agar ketakutan tidak menolak anak bersembunyi lebih jauh.',
      },
      {
        en: 'Nicotine and drugs hijack developing reward circuits chasing relief from hidden stress.',
        bm: 'Nikotin dan dadah merampas litar dopamin muda yang mencari penenang stres tersembunyi.',
      },
      {
        en: 'Stop unsupervised cash, stay closely involved, and bring clinical addiction help early.',
        bm: 'Kawal wang tunai tanpa pantauan, kekal mendampingi, dan dapatkan bantuan pakar awal.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Pack your bags and leave this house if you touch that again.',
        bm: 'Kemas beg dan keluar dari rumah ini jika sentuh benda itu lagi.',
      },
      trySaying: {
        en: 'I will never abandon you, yet addiction stops. Let us seek care.',
        bm: 'Saya tidak akan membuang awak, tetapi ketagihan berhenti. Mari jumpa pakar bersama.',
      },
    },
  },
  'zina-explicit-media-crisis': {
    accentWord: { en: 'life and safety', bm: 'nyawa dan emosi' },
    points: [
      {
        en: 'Guard your tongue from curses and protect physical safety above outside gossip.',
        bm: 'Kawal lidah daripada sumpahan dan utamakan keselamatan nyawa melebihi umpatan orang luar.',
      },
      {
        en: 'Strong infatuation dims judgment while lonely hearts fall prey to online coercion.',
        bm: 'Keghairahan melampau melemahkan pertimbangan manakala jiwa sunyi mudah terperangkap pemangsa siber.',
      },
      {
        en: 'Save threat screenshots, report blackmail swiftly, keep faults private, and renew boundaries.',
        bm: 'Simpan bukti ugutan, laporkan segera, tutup aib daripada umum, dan kukuhkan sempadan.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'How could you be so careless and disgrace our whole family name.',
        bm: 'Kenapa cuai sangat sampai sanggup memalukan maruah seluruh keluarga kita ini.',
      },
      trySaying: {
        en: 'You are safe beside me. Do not pay them; we report together.',
        bm: 'Awak selamat di sisi saya. Jangan bayar pelaku, kita lapor bersama sekarang.',
      },
    },
  },
  'stealing-property-accountability': {
    accentWord: { en: 'theft', bm: 'perbuatan mencuri' },
    points: [
      {
        en: 'Speak privately rather than exposing your child in front of shop clerks.',
        bm: 'Tegur secara berdua tanpa menjatuhkan air muka anak di hadapan orang ramai.',
      },
      {
        en: 'Early grabbing reflects weak impulse brakes; older theft hides debt or status pressure.',
        bm: 'Mengambil awal berkait impuls lemah; mencuri remaja sering menutup hutang atau tekanan.',
      },
      {
        en: 'Require calm return and honest repayment while teaching saving with weekly allowance.',
        bm: 'Wajibkan pemulangan tenang dan ganti rugi jujur sambil melatih tabungan wang saku.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'You are a thief and nobody will ever trust you again.',
        bm: 'Awak memang pencuri dan tiada siapa boleh percayakan awak lagi selepas ini.',
      },
      trySaying: {
        en: 'Taking without permission breaks trust. Let us return it and repay fully.',
        bm: 'Mengambil tanpa izin merosakkan amanah. Mari pulangkan dan ganti kembali sepenuhnya.',
      },
    },
  },
  'chronic-lying-deception': {
    accentWord: { en: 'trap questions', bm: 'soalan perangkap' },
    points: [
      {
        en: 'Drop prosecutor tones and state known facts plainly without staging confessions.',
        bm: 'Tinggalkan nada pendakwa raya dan nyatakan fakta jelas tanpa soalan perangkap.',
      },
      {
        en: 'Severe threats fail to build honesty; kids lie faster escaping parental rage.',
        bm: 'Ugutan keras gagal membina jujur; anak menipu pantas mengelak ledakan marah.',
      },
      {
        en: 'Verify tasks calmly first and let honest weeks rebuild trust step by step.',
        bm: 'Semak tugasan dengan tenang dahulu dan bina semula kepercayaan melalui jujur mingguan.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Look me in the eye and stop lying to my face.',
        bm: 'Pandang mata saya sekarang dan berhenti menipu di depan muka saya.',
      },
      trySaying: {
        en: 'I see crayon on the wall. Truth always makes fixing things gentler.',
        bm: 'Saya nampak krayon di dinding. Bercakap benar sentiasa memudahkan urusan kita.',
      },
    },
  },
  'bullying-aggressor-and-victim': {
    accentWord: { en: 'cruelty', bm: 'kezaliman' },
    points: [
      {
        en: 'Stay steady for victims and drop defensive denial if your child harmed someone.',
        bm: 'Kekal tenang membela mangsa dan buang penafian jika anak menyakiti orang lain.',
      },
      {
        en: 'Victims hide abuse in shame while aggressors copy harshness felt at home.',
        bm: 'Mangsa berahsia kerana malu manakala pembuli kerap meniru kekerasan di sekeliling.',
      },
      {
        en: 'Document abuse for school action and require written apology without weak excuses.',
        bm: 'Rekod bukti untuk tindakan sekolah dan wajibkan maaf bertulis tanpa alasan ringan.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'They were only joking around; your child is being too sensitive.',
        bm: 'Anak saya bergurau sahaja tadi; anak awak yang terlalu mudah terasa.',
      },
      trySaying: {
        en: 'Hurting someone weaker stops today. Delete it and apologize without excuses.',
        bm: 'Menyakiti orang lemah berhenti hari ini. Padam hantaran dan minta maaf jujur.',
      },
    },
  },
  'major-moral-fall-and-taubah': {
    accentWord: { en: 'dark season', bm: 'musim gelap' },
    points: [
      {
        en: 'Grieve privately through prayer before speaking so despair never predicts the ending.',
        bm: 'Luahkan sedih secara peribadi melalui doa agar kecewa tidak menutup masa depan.',
      },
      {
        en: 'Secret double lives sprout where terror of rejection meets unmonitored online traps.',
        bm: 'Kehidupan berganda tumbuh bila takut ditolak bertemu perangkap digital tanpa pantauan.',
      },
      {
        en: 'Refuse blind bailouts, face lawful repair beside them, and keep home open.',
        bm: 'Elak melunaskan salah secara buta, temani pembaikan sah, dan biarkan pintu terbuka.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Fine, leave this house since you are completely hopeless anyway.',
        bm: 'Baiklah, keluar terus dari rumah ini sebab awak memang sudah rosak.',
      },
      trySaying: {
        en: 'You face real consequences, and I walk into that room beside you.',
        bm: 'Awak hadapi akibat sebenar, dan saya melangkah bersama masuk ke bilik itu.',
      },
    },
  },
};
