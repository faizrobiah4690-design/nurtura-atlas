import type { CurriculumModule, QuickIssueLink } from '../types/parenting';

export const CURRICULUM_MODULES: CurriculumModule[] = [
  {
    id: 'step-1-understand-yourself-first',
    stepNumber: 1,
    estimatedMinutes: 8,
    title: {
      en: 'Understand Yourself First',
      bm: 'Fahami Diri Anda Terlebih Dahulu',
    },
    subtitle: {
      en: 'Why calm leadership starts with your own nervous system, triggers, and unspoken history.',
      bm: 'Mengapa kepimpinan tenang bermula dengan sistem saraf, pencetus emosi, dan kisah silam anda sendiri.',
    },
    oldMyth: {
      en: 'A good Father or Mother should never feel angry, and when chaos hits, the first job is to fix the child immediately.',
      bm: 'Ayah atau Ibu yang baik tidak sepatutnya marah, dan apabila kekecohan berlaku, tugas pertama ialah membetulkan anak serta-merta.',
    },
    newUnderstanding: {
      en: 'Your child borrows your nervous system before they can regulate their own. Understanding your own stress cues ("shark music") and pausing for 60 seconds breaks generational cycles of yelling and shame.',
      bm: 'Anak meminjam ketenangan sistem saraf anda sebelum mereka mampu mengawal diri sendiri. Mengenali isyarat stres diri dan berhenti sejenak selama 60 saat memutus kitaran jeritan serta rasa malu merentasi generasi.',
    },
    actionSteps: [
      {
        en: 'Notice your earliest body alarm today (tight jaw, raised shoulders, fast breathing) and take one slow double-length exhale before speaking.',
        bm: 'Perhatikan amaran awal tubuh anda hari ini (rahang tegang, bahu terangkat, nafas laju) dan hembuskan nafas panjang dua kali ganda sebelum bersuara.',
      },
      {
        en: 'Ask yourself gently after a hard moment: "Was this reaction really about the spilled milk, or about my exhaustion and upbringing?"',
        bm: 'Tanya diri dengan lembut selepas detik mencabar: "Adakah reaksi ini benar-benar tentang susu tertumpah, atau tentang keletihan dan sejarah didikan saya?"',
      },
      {
        en: 'Practice one honest, blame-free repair within the hour if you snap ("I lost my temper; my loud voice was mine to handle, not yours to carry").',
        bm: 'Lakukan satu pembaikan hubungan yang jujur tanpa menyalahkan dalam tempoh sejam jika terlepas marah ("Ibu hilang sabar tadi; suara kuat itu tanggungjawab Ibu untuk mengawalnya, bukan beban untuk adik pikul").',
      },
    ],
    universalReflection: {
      en: 'Every Parent enters parenthood carrying invisible habits from how they were raised. Self-awareness and self-compassion are not selfish detours; they are the foundation of a peaceful home.',
      bm: 'Setiap Ibu & Ayah melangkah ke alam keibubapaan dengan membawa tabiat tersirat daripada cara mereka dibesarkan dahulu. Niat kita selalunya benar, namun kebenaran mudah tewas apabila kesabaran telah kering. Menyantuni hati sendiri ialah asas cuaca yang tenang dalam rumah tangga.',
    },
    scienceAndTraditionNote: {
      en: 'Siegel & Hartzell\'s attachment science, Markham\'s co-regulation, and Imam al-Ghazali\'s muraqabah (self-observation) all converge: tending the adult heart first is the fastest lever for transforming a child\'s behavior.',
      bm: 'Sains ikatan kasih (Siegel & Hartzell), penenangan bersama (Markham), dan konsep muraqabah Imam al-Ghazali sepakat: menjaga hati dan ketenangan orang dewasa dahulu ialah kunci terpantas menyuburkan perubahan tingkah laku anak.',
    },
    recommendedLab: 'reset',
    bookNumbers: [4, 25, 26, 27, 46],
    wisdomIds: ['dua-calmness-bukhari-6369', 'quran-14-40-41', 'quran-39-53-mercy-taubah'],
  },
  {
    id: 'step-2-child-brain-and-heart',
    stepNumber: 2,
    estimatedMinutes: 10,
    title: {
      en: "How a Child's Brain & Heart Work",
      bm: 'Bagaimana Otak & Hati Anak Berfungsi',
    },
    subtitle: {
      en: 'Decoding meltdowns, lagging skills, and emotional flooding through brain development and mercy.',
      bm: 'Membaca ledakan emosi, kemahiran yang belum matang, dan limpahan perasaan melalui sains otak serta rahmah.',
    },
    oldMyth: {
      en: 'When a child melts down, refuses, or screams, they are being manipulative, spoiled, or willfully disrespectful.',
      bm: 'Apabila anak meragam, membantah, atau menjerit, mereka sengaja memanipulasi, mengada-ngada, atau berniat kurang ajar.',
    },
    newUnderstanding: {
      en: 'Children do well when they can. During a meltdown, the survival brain hijacks the thinking prefrontal cortex (which keeps developing into the mid-20s). Behavior is a signal of capacity and unmet needs, not bad character.',
      bm: 'Anak berkelakuan baik apabila mereka berupaya. Semasa ledakan emosi, otak kelangsungan hidup mengambil alih otak logik (yang terus matang hingga usia pertengahan 20-an). Tingkah laku ialah isyarat keupayaan dan keperluan, bukan hati yang jahat.',
    },
    actionSteps: [
      {
        en: 'During a storm, pause lectures and ask one silent question: "Is my child hungry, overtired, sensory-overloaded, or stuck without the skill to cope?"',
        bm: 'Ketika badai emosi melanda, tangguhkan leteran dan tanya satu soalan dalam hati: "Adakah anak saya lapar, terlalu penat, sarat deria, atau belum ada kemahiran mengatasinya?"',
      },
      {
        en: 'Match your expectation to your child\'s real developmental stage (a 2-year-old cannot share calmly like a 9-year-old; an 8-year-old still needs scaffolding to switch tasks).',
        bm: 'Selaraskan jangkaan anda dengan tahap perkembangan sebenar anak (anak 2 tahun belum mampu berkongsi dengan tenang seperti anak 9 tahun; anak 8 tahun masih perlukan bimbingan menukar tugasan).',
      },
      {
        en: 'Use "Name it to tame it": briefly describe the feeling ("You are furious the tower fell") before asking for problem-solving once the storm passes.',
        bm: 'Gunakan pendekatan menamakan emosi secara ringkas ("Adik marah sangat menara itu runtuh") sebelum meminta penyelesaian setelah gelombang emosi reda.',
      },
    ],
    universalReflection: {
      en: 'Seeing a struggling child as "having a hard time" rather than "giving you a hard time" instantly softens the atmosphere in the room. Compassion opens doors that intimidation locks shut.',
      bm: 'Melihat anak yang sedang bergelut sebagai "sedang melalui waktu sukar" berbanding "sengaja menyusahkan kita" serta-merta melembutkan cuaca dalam rumah tangga. Belas ihsan membuka pintu hati yang terkunci oleh ketakutan, lalu membolehkan kita menegur perbuatannya tanpa melukakan jiwanya.',
    },
    scienceAndTraditionNote: {
      en: 'Whole-brain neuroscience (Siegel, Medina), Mona Delahooke\'s neuroception, Ross Greene\'s "kids do well if they can," and Prophetic mercy (Bukhari 5997) teach that emotional safety precedes moral reasoning.',
      bm: 'Neurosains otak menyeluruh (Siegel, Medina), neuroception (Delahooke), prinsip Ross Greene, serta kasih sayang Nabawi (Bukhari 5997) menegaskan rasa selamat emosi mendahului keupayaan menerima nasihat.',
    },
    recommendedLab: 'brain',
    bookNumbers: [1, 5, 6, 8, 20, 38],
    wisdomIds: ['prophetic-mercy-bukhari-5997', 'quran-19-13-14'],
  },
  {
    id: 'step-3-unshakable-security-warmth',
    stepNumber: 3,
    estimatedMinutes: 8,
    title: {
      en: 'Building Unshakable Security & Warmth',
      bm: 'Membina Rasa Selamat & Kehangatan Tanpa Syarat',
    },
    subtitle: {
      en: 'Showing up consistently so your child knows they are safe, seen, soothed, and deeply cherished.',
      bm: 'Hadir secara konsisten agar anak yakin mereka dilindungi, difahami, ditenangkan, dan amat disayangi.',
    },
    oldMyth: {
      en: 'Too much affection, hugging, or comforting tears will spoil children and make them fragile.',
      bm: 'Terlalu banyak kasih sayang, pelukan, atau memujuk tangisan akan memanjakan anak dan menjadikan mereka lemah.',
    },
    newUnderstanding: {
      en: 'Consistent warmth does not spoil children; it builds the secure inner base that makes real courage and independence possible. Children who know they are unconditionally loved recover faster from failure and stress.',
      bm: 'Kehangatan yang konsisten tidak memanjakan anak; ia membina tapak keselamatan dalaman yang melahirkan keberanian dan berdikari sebenar. Anak yang yakin disayangi tanpa syarat lebih cepat pulih daripada kegagalan dan tekanan.',
    },
    actionSteps: [
      {
        en: 'Offer 10 minutes of phone-free "Special Time" today where your child chooses the game or conversation and you simply delight in them.',
        bm: 'Luangkan 10 minit "Masa Khas" tanpa telefon hari ini di mana anak memilih permainan atau topik perbualan dan anda memberi perhatian penuh.',
      },
      {
        en: 'Make reunions warm: when waking up, picking up from school, or coming home from work, greet with eye contact, a smile, and physical warmth before giving instructions.',
        bm: 'Hangatkan detik pertemuan semula: sewaktu bangun tidur, menjemput dari sekolah, atau pulang kerja, sambut dengan pandangan mata, senyuman, dan pelukan sebelum memberi arahan.',
      },
      {
        en: 'Keep a steady bedtime or departure ritual of blessing, calm voice, and tenderness so your child ends every day feeling emotionally held.',
        bm: 'Kekalkan rutin waktu tidur atau keluar rumah yang tenang dengan kata restu, doa, dan kelembutan supaya anak menutup hari dengan hati yang tenang.',
      },
    ],
    universalReflection: {
      en: 'Whether a Mother is soothing a crying infant or a Father is listening quietly to a teenager at midnight, steady presence tells every child: "You do not have to earn your place in this family."',
      bm: 'Sama ada Ibu memujuk bayi yang menangis atau Ayah tekun mendengar luahan remaja pada lewat malam, kehadiran yang stabil berbisik ke dalam jiwa anak: "Kamu ialah amanah yang amat disayangi di rumah ini, bukan sekadar dinilai melalui pencapaian."',
    },
    scienceAndTraditionNote: {
      en: 'Attachment science (Siegel & Bryson), Gottman\'s emotion coaching, Danish warmth (hygge), and the Prophetic tradition of kissing, carrying, and praying tenderly for children show affection is emotional armor.',
      bm: 'Sains ikatan kasih (Siegel & Bryson), bimbingan emosi Gottman, kehangatan keluarga Denmark, dan teladan Nabi SAW memeluk serta mendoakan anak membuktikan kasih sayang ialah perisai jiwa yang mengukuhkan akar peribadi.',
    },
    recommendedLab: 'reset',
    bookNumbers: [3, 7, 23, 39, 48],
    wisdomIds: ['quran-17-23-24', 'dua-protection-bukhari-3371'],
  },
  {
    id: 'step-4-boundaries-without-yelling',
    stepNumber: 4,
    estimatedMinutes: 10,
    title: {
      en: 'Boundaries & Communication Without Yelling',
      bm: 'Sempadan Tegas & Komunikasi Tanpa Menjerit',
    },
    subtitle: {
      en: 'Pairing calm firmness with deep respect so children listen, cooperate, and keep their dignity.',
      bm: 'Menggabungkan ketegasan tenang dengan penghormatan agar anak mendengar, bekerjasama, dan terpelihara maruahnya.',
    },
    oldMyth: {
      en: 'If you stop yelling, spanking, or threatening, the only alternative left is permissive parenting with zero rules.',
      bm: 'Jika anda berhenti menjerit, merotan, atau mengugut, satu-satunya pilihan lain ialah membiarkan anak bebas tanpa peraturan.',
    },
    newUnderstanding: {
      en: 'Gentle parenting is never weak parenting. You can validate a child\'s feeling completely ("You are mad screen time ended") while holding the boundary 100% ("and the tablet stays off now") using calm presence and fewer words.',
      bm: 'Didikan lembut bukan bererti tiada peraturan. Anda boleh mengiktiraf perasaan anak sepenuhnya ("Adik marah masa skrin sudah tamat") sambil mengekalkan sempadan 100% ("dan tablet tetap disimpan sekarang") dengan kehadiran tenang dan ayat yang ringkas.',
    },
    actionSteps: [
      {
        en: 'Stop issuing instructions from across the house: walk close, make gentle eye contact, and describe what needs doing in one calm sentence.',
        bm: 'Hentikan memberi arahan dari bilik berasingan: dekati anak, bertentang mata dengan lembut, dan nyatakan apa yang perlu dibuat dalam satu ayat tenang.',
      },
      {
        en: 'Trade threats and labels ("Why are you so lazy?") for respectful choices or collaborative problem-solving ("Do you want to tidy books first or shoes first?").',
        bm: 'Gantikan ugutan dan label negatif ("Kenapa pemalas sangat?") dengan pilihan bermaruah atau penyelesaian bersama ("Mahu kemas buku dahulu atau kasut dahulu?").',
      },
      {
        en: 'Use the Parent-Child Translator lab on one recurring daily friction point (morning rush, homework, or cleanup) to prepare calm scripts ahead of time.',
        bm: 'Gunakan makmal Penterjemah Kata Ibu & Ayah untuk satu titik geseran harian (kelam-kabut pagi, kerja sekolah, atau mengemas) bagi menyediakan ayat tenang lebih awal.',
      },
    ],
    universalReflection: {
      en: 'Volume is rarely authority. When Parents lower their voice, protect a child\'s dignity in front of others, and follow through calmly without humiliation, respect grows from trust instead of fear.',
      bm: 'Suara yang tinggi jarang membawa kewibawaan sebenar. Mendidik dari hati agar sampai ke hati bermakna Ibu & Ayah merendahkan nada suara, menjaga air muka anak di hadapan orang lain, dan menegur perbuatannya tanpa melukakan jiwanya.',
    },
    scienceAndTraditionNote: {
      en: 'Positive Discipline (Nelsen), Faber & Mazlish\'s communication tools, Kazdin\'s positive practice, and Qur\'an 3:159 & 31:13-19 all unite kindness and firmness simultaneously.',
      bm: 'Disiplin Positif (Nelsen), teknik komunikasi Faber & Mazlish, amalan positif Kazdin, serta Al-Quran 3:159 dan 31:13-19 menyatukan kelembutan dan ketegasan secara serentak.',
    },
    recommendedLab: 'translator',
    bookNumbers: [2, 9, 10, 11, 12, 13, 40, 41],
    wisdomIds: ['quran-3-159', 'quran-31-13-19'],
  },
  {
    id: 'step-5-rhythm-sleep-play-environment',
    stepNumber: 5,
    estimatedMinutes: 12,
    title: {
      en: 'Rhythm, Sleep, Play & Prepared Environments',
      bm: 'Ritma Harian, Tidur, Bermain & Persekitaran Tersusun',
    },
    subtitle: {
      en: 'Designing home space, rest, outdoor play, and daily flow so peace happens naturally.',
      bm: 'Menyusun ruang rumah, rehat, permainan luar, dan aliran harian agar ketenangan berlaku secara semula jadi.',
    },
    oldMyth: {
      en: 'Good behavior is purely willpower, and toddlers or school kids thrive on packed enrichment schedules, flashing toys, and early academic drills.',
      bm: 'Tingkah laku baik bergantung semata-mata pada kehendak diri, dan kanak-kanak lebih maju dengan jadual kelas padat, mainan elektronik, serta latih tubi awal.',
    },
    newUnderstanding: {
      en: 'Environment shapes 80% of daily friction. Predictable sleep windows, uncluttered toy shelves, real household participation, unhurried free play, and daily outdoor green time calm the developing nervous system far better than constant policing.',
      bm: 'Persekitaran membentuk 80% geseran harian. Waktu tidur yang konsisten, rak mainan yang tidak berserabut, penglibatan kerja rumah sebenar, permainan bebas, dan masa di alam semula jadi menenangkan sistem saraf jauh lebih baik daripada kawalan berterusan.',
    },
    actionSteps: [
      {
        en: 'Protect an early, screen-free 20-minute wind-down before bed so overtiredness stops disguising itself as evening hyperactivity.',
        bm: 'Lindungi waktu tenang 20 minit tanpa skrin sebelum tidur supaya anak tidak menjadi terlalu letih sehingga kelihatan sukar dikawal pada waktu malam.',
      },
      {
        en: 'Simplify one play corner: rotate half of excess plastic toys into storage and place real, child-sized daily tools within reach so kids feel capable.',
        bm: 'Ringkaskan satu sudut mainan: simpan separuh mainan berlebihan secara bergilir dan letakkan alat harian bersaiz anak di tempat mudah dicapai supaya mereka berasa berupaya.',
      },
      {
        en: 'Invite children into real shared family work (washing vegetables, sorting socks, watering plants) and guard unscheduled outdoor play time each week.',
        bm: 'Libatkan anak dalam kerja keluarga sebenar (membasuh sayur, melipat stokin, menyiram pokok) dan pertahankan masa bermain di luar rumah setiap minggu.',
      },
    ],
    universalReflection: {
      en: 'You are a gardener tending soil, light, and rhythm, not a carpenter carving wood to a rigid blueprint. When the home rhythm slows down, both Parents and children breathe easier.',
      bm: 'Anda umpama pekebun yang menjaga kesuburan tanah, cahaya, dan ritma, bukan tukang kayu yang memahat mengikut acuan kaku. Apabila rentak rumah menjadi tenang, kuatkan fikir dan tenangkan jiwa seisi keluarga bersama-sama.',
    },
    scienceAndTraditionNote: {
      en: 'Gopnik\'s gardener model, Hirsh-Pasek & Galinsky\'s playful learning, Karp & Weissbluth\'s sleep science, Montessori prepared environments, Simplicity Parenting, and Louv\'s nature cure all point to rhythm over rush.',
      bm: 'Model pekebun (Gopnik), pembelajaran melalui bermain (Hirsh-Pasek & Galinsky), sains tidur (Karp & Weissbluth), persekitaran Montessori, dan terapi alam (Louv) semuanya mengutamakan ritma berbanding tergesa-gesa.',
    },
    recommendedLab: 'brain',
    bookNumbers: [15, 17, 18, 19, 21, 22, 24, 29, 30, 31, 32, 35],
    wisdomIds: ['quran-25-74', 'dua-calmness-bukhari-6369'],
  },
  {
    id: 'step-6-resilient-honest-capable-humans',
    stepNumber: 6,
    estimatedMinutes: 10,
    title: {
      en: 'Raising Resilient, Honest & Capable Humans',
      bm: 'Membesarkan Insan Tahan Uji, Jujur & Berdikari',
    },
    subtitle: {
      en: 'Stepping back from over-rescuing, praising effort over labels, and building sibling and teen trust.',
      bm: 'Mengelakkan kawalan berlebihan, memuji usaha berbanding label, serta membina kepercayaan adik-beradik dan remaja.',
    },
    oldMyth: {
      en: 'Praising kids as "so smart," fixing every forgotten assignment, and forcing siblings to be treated identically builds high self-esteem.',
      bm: 'Memuji anak "sangat pandai", menyelamatkan setiap tugasan yang terlupa, dan melayan adik-beradik secara sama rata mutlak membina keyakinan diri.',
    },
    newUnderstanding: {
      en: 'Over-rescuing breeds anxiety and helplessness, while fixed "smart" praise makes children fear mistakes and hide the truth. Resilience grows when Parents coach sibling conflict calmly, praise strategy and effort, and let kids handle safe, age-appropriate struggles.',
      bm: 'Menyelamatkan anak setiap masa menyuburkan keresahan dan rasa tidak berdaya, manakala pujian "pandai" membuatkan anak takut silap lalu menipu. Daya tahan terbina apabila Ibu & Ayah membimbing usaha, menghargai kejujuran, dan memberi ruang anak mengurus cabaran sesuai usia.',
    },
    actionSteps: [
      {
        en: 'Swap "You are so smart!" for specific effort praise ("You tried three ways until that puzzle clicked") and thank children when they tell an uncomfortable truth.',
        bm: 'Tukar pujian "Adik sangat pandai!" kepada pujian usaha khusus ("Adik cuba tiga cara sampai berjaya") dan hargai anak apabila mereka berani berkata benar.',
      },
      {
        en: 'During sibling fights, refuse the detective role: describe both perspectives, hold safety limits, and ask how they want to solve it fairly.',
        bm: 'Semasa adik-beradik bergaduh, elakkan peranan detektif: gambarkan kedua-dua sudut pandangan, kekalkan keselamatan, dan minta mereka mencadangkan penyelesaian adil.',
      },
      {
        en: 'Identify one small task you currently rescue (packing school bags, emailing a teacher, managing study time) and gently hand ownership back with a calm check-in.',
        bm: 'Kenal pasti satu tugasan yang anda masih selamatkan setiap hari (mengemas beg sekolah atau jadual ulang kaji) dan pulangkan tanggungjawab itu secara berperingkat.',
      },
    ],
    universalReflection: {
      en: 'Our goal is not a spotless childhood report card; it is an adult who knows how to stumble, repair, speak the truth, negotiate fairly, and stand steady when we are not in the room.',
      bm: 'Matlamat kita bukanlah rekod sempurna sewaktu kecil, tetapi seorang dewasa yang tahu bangkit selepas jatuh, bercakap benar, berunding secara adil, dan berdiri teguh walaupun tanpa pengawasan kita.',
    },
    scienceAndTraditionNote: {
      en: 'NurtureShock, Stixrud & Johnson\'s Self-Driven Child, Lahey\'s Gift of Failure, Lythcott-Haims, Siblings Without Rivalry, and Beshir\'s teen guidance show autonomy plus warm mentorship creates true capability.',
      bm: 'NurtureShock, The Self-Driven Child, The Gift of Failure, How to Raise an Adult, Siblings Without Rivalry, dan panduan remaja Beshir membuktikan kebebasan terpimpin bersama bimbingan mesra melahirkan kecekapan sejati.',
    },
    recommendedLab: 'scenario',
    bookNumbers: [14, 16, 28, 33, 34, 43, 44],
    wisdomIds: ['quran-31-13-19', 'quran-3-159', 'quran-24-58'],
  },
  {
    id: 'step-7-character-purpose-timeless-wisdom',
    stepNumber: 7,
    estimatedMinutes: 10,
    title: {
      en: 'Character, Purpose, Gratitude & Timeless Wisdom',
      bm: 'Akhlak, Makna Hidup, Syukur & Hikmah Sepanjang Zaman',
    },
    subtitle: {
      en: 'Passing down living ethics, gratitude, service, and spiritual roots through example rather than coercion.',
      bm: 'Mewariskan akhlak mulia, kesyukuran, khidmat masyarakat, dan akar kerohanian melalui teladan hidup tanpa paksaan.',
    },
    oldMyth: {
      en: 'Character and faith are built by strict lectures, fear-based warnings, and isolating children from the wider world.',
      bm: 'Akhlak dan keimanan dibina melalui ceramah keras, amaran berasaskan ketakutan, dan pengasingan anak daripada masyarakat.',
    },
    newUnderstanding: {
      en: 'Values become lifelong inner anchors when experienced as beauty, meaning, service, and love. Children absorb gratitude, honesty, humility, and spiritual connection when they witness Parents living those virtues calmly at home.',
      bm: 'Nilai murni menjadi pasak jiwa sepanjang hayat apabila dirasai sebagai keindahan, makna, khidmat, dan kasih sayang. Anak menyerap syukur, amanah, rendah hati, dan hubungan dengan Tuhan apabila melihat Ibu & Ayah menghidupkannya dengan tenang di rumah.',
    },
    actionSteps: [
      {
        en: 'Begin one joyful weekly family tradition (a gratitude circle at dinner, baking for a neighbor, charity jar, or unhurried storytelling) that carries your deepest values.',
        bm: 'Mulakan satu tradisi mingguan keluarga yang menggembirakan (bulatan syukur di meja makan, berkongsi makanan dengan jiran, tabung sedekah, atau kisah teladan) yang membawa nilai teras anda.',
      },
      {
        en: 'Answer hard questions about faith, ethics, or peer trends with curiosity and reasoned dignity rather than "Because I said so."',
        bm: 'Jawab soalan sukar anak tentang nilai, agama, atau budaya rakan dengan sikap terbuka dan penjelasan bermaruah, bukan sekadar "Sebab Ibu kata begitu."',
      },
      {
        en: 'Explore the 7 Pillars of Holistic Nurture (Tarbiyah) lab to balance spiritual, moral, emotional, intellectual, physical, and social care across your family week.',
        bm: 'Teroka makmal 7 Tonggak Didikan Menyeluruh (Tarbiyah) bagi mengimbangi penjagaan rohani, akhlak, emosi, akal, jasmani, dan sosial dalam minggu keluarga anda.',
      },
    ],
    universalReflection: {
      en: 'Every family, Muslim or of any background, longs to raise children with rooted character ("roots") and courageous purpose ("wings"). When love and wisdom walk together, values become a refuge rather than a burden.',
      bm: 'Setiap keluarga, sama ada Muslim atau daripada apa jua latar belakang, mendambakan anak yang memiliki akar jati diri yang kukuh serta sayap keberanian untuk terbang menyumbang kepada masyarakat. Apabila kasih sayang dan hikmah berjalan seiring, nilai murni menjadi tempat berteduh dan bukan beban.',
    },
    scienceAndTraditionNote: {
      en: 'Classical Islamic tarbiyah (Ulwan, Ibn Qayyim, Imam al-Ghazali, Ali al-Tantawi) and contemporary character & identity research converge: lived qudwah (example), gratitude, and sincere intention outlast fear.',
      bm: 'Khazanah tarbiyah Islam klasik (Ulwan, Ibn Qayyim, Imam al-Ghazali, Ali al-Tantawi) dan kajian pembinaan identiti moden sepakat: teladan hidup (qudwah), kesyukuran, dan keikhlasan bertahan lebih lama daripada ketakutan.',
    },
    recommendedLab: 'tarbiyah',
    bookNumbers: [36, 37, 42, 45, 47, 49, 50],
    wisdomIds: ['quran-46-15', 'quran-25-74', 'quran-19-13-14', 'quran-30-21'],
  },
];

export const QUICK_ISSUE_LINKS: QuickIssueLink[] = [
  {
    id: 'quick-tantrums',
    title: {
      en: 'Tantrums & Meltdowns',
      bm: 'Tantrum & Ledakan Emosi',
    },
    subtitle: {
      en: 'Calm the nervous system storm first, then teach.',
      bm: 'Tenangkan badai sistem saraf dahulu sebelum membimbing.',
    },
    targetType: 'playbook',
    targetId: 'tantrums-meltdowns',
  },
  {
    id: 'quick-yelling',
    title: {
      en: 'Stop Yelling & Power Struggles',
      bm: 'Berhenti Menjerit & Perebutan Kuasa',
    },
    subtitle: {
      en: 'Hold clear boundaries without fear or shame.',
      bm: 'Kekalkan sempadan jelas tanpa ketakutan atau memalukan.',
    },
    targetType: 'playbook',
    targetId: 'discipline-without-yelling',
  },
  {
    id: 'quick-reset',
    title: {
      en: '60-Second Parent Calm Reset',
      bm: 'Reset Tenang Ibu & Ayah 60 Saat',
    },
    subtitle: {
      en: 'Interactive breathing pause before you respond.',
      bm: 'Latihan pernafasan interaktif sebelum anda bertindak balas.',
    },
    targetType: 'lab',
    targetId: 'reset',
  },
  {
    id: 'quick-sleep',
    title: {
      en: 'Bedtime Battles & Exhaustion',
      bm: 'Drama Waktu Tidur & Keletihan',
    },
    subtitle: {
      en: 'Newborn wake windows, toddler stalls & teen screens.',
      bm: 'Tidur bayi, anak kecil melengah masa & skrin malam.',
    },
    targetType: 'playbook',
    targetId: 'sleep-exhaustion',
  },
  {
    id: 'quick-screens',
    title: {
      en: 'Screen Time & Overstimulation',
      bm: 'Ketagihan Skrin & Rangsangan Saraf',
    },
    subtitle: {
      en: 'Transition off tablets smoothly without explosions.',
      bm: 'Alih perhatian daripada peranti dengan lancar tanpa amukan.',
    },
    targetType: 'playbook',
    targetId: 'screens-clutter-overstimulation',
  },
  {
    id: 'quick-siblings',
    title: {
      en: 'Sibling Fighting & Jealousy',
      bm: 'Pergaduhan & Cemburu Adik-Beradik',
    },
    subtitle: {
      en: 'Step out of judge mode and coach fair repair.',
      bm: 'Keluar daripada peranan hakim dan latih penyelesaian adil.',
    },
    targetType: 'playbook',
    targetId: 'sibling-rivalry-jealousy',
  },
  {
    id: 'quick-repair',
    title: {
      en: 'Repair After Losing Your Temper',
      bm: 'Baik Pulih Selepas Hilang Sabar',
    },
    subtitle: {
      en: 'Sincere adult apology scripts that rebuild trust.',
      bm: 'Skrip permohonan maaf dewasa yang memulihkan kepercayaan.',
    },
    targetType: 'playbook',
    targetId: 'repairing-after-losing-temper',
  },
  {
    id: 'quick-translator',
    title: {
      en: 'Harsh-to-Calm Word Translator',
      bm: 'Penterjemah Kata Kasar ke Tenang',
    },
    subtitle: {
      en: 'Transform reactive phrases into respectful connection.',
      bm: 'Tukar ayat terburu-buru kepada hubungan penuh hormat.',
    },
    targetType: 'lab',
    targetId: 'translator',
  },
  {
    id: 'quick-academic',
    title: {
      en: 'Homework, Grades & Perfectionism',
      bm: 'Kerja Sekolah, Markah & Takut Gagal',
    },
    subtitle: {
      en: 'Build intrinsic grit without micromanaging.',
      bm: 'Bina ketabahan dalaman tanpa mengawal secara berlebihan.',
    },
    targetType: 'playbook',
    targetId: 'academic-pressure-failure',
  },
  {
    id: 'quick-teens',
    title: {
      en: 'Distant or Shut-Down Teens',
      bm: 'Remaja Menjauh atau Mendiamkan Diri',
    },
    subtitle: {
      en: 'Reconnect with warmth instead of interrogation.',
      bm: 'Sambung semula hati dengan mesra, bukan soal siasat.',
    },
    targetType: 'playbook',
    targetId: 'reconnecting-distant-teen',
  },
  {
    id: 'quick-emotional-hijack',
    title: {
      en: 'Emotional Hijack & Conflict Lab',
      bm: 'Makmal Rampasan Emosi & Konflik',
    },
    subtitle: {
      en: 'Explore refractory periods, body budgets & calm repair.',
      bm: 'Teroka tempoh refraktori, bajet tubuh & pembaikan tenang.',
    },
    targetType: 'lab',
    targetId: 'neurobiology',
  },
  {
    id: 'quick-love-modesty',
    title: {
      en: 'Biology of Love & Modesty/Sex Ed',
      bm: 'Biologi Cinta & Pendidikan Seksual Bermaruah',
    },
    subtitle: {
      en: 'Prefrontal judgment, covenant love & 6-stage body safety.',
      bm: 'Pertimbangan akal, cinta akad & keselamatan tubuh 6 tahap.',
    },
    targetType: 'lab',
    targetId: 'neurobiology',
  },
  {
    id: 'quick-substance-vape',
    title: {
      en: 'Drugs, Vape & Substance Abuse',
      bm: 'Dadah, Vape & Ketagihan Bahan',
    },
    subtitle: {
      en: 'First 10 minutes without pushing your teen underground.',
      bm: '10 minit pertama tanpa menolak remaja berahsia.',
    },
    targetType: 'playbook',
    targetId: 'substance-vape-addiction',
  },
  {
    id: 'quick-zina-explicit',
    title: {
      en: 'Premarital Crisis & Explicit Leaks',
      bm: 'Krisis Zina, Bahan Lucah & Maruah',
    },
    subtitle: {
      en: 'Protect life, stop sextortion & walk the road of taubah.',
      bm: 'Lindungi nyawa, hentikan ugutan siber & buka jalan taubat.',
    },
    targetType: 'playbook',
    targetId: 'zina-explicit-media-crisis',
  },
  {
    id: 'quick-bullying',
    title: {
      en: 'Bullying: Victim or Aggressor',
      bm: 'Buli: Anak Dibuli atau Membuli',
    },
    subtitle: {
      en: 'Zero victim-blaming, school escalation & firm empathy.',
      bm: 'Tiada menyalahkan mangsa, tindakan sekolah & empati tegas.',
    },
    targetType: 'playbook',
    targetId: 'bullying-aggressor-and-victim',
  },
  {
    id: 'quick-stealing',
    title: {
      en: 'Stealing & Restoring Trust',
      bm: 'Mencuri & Memulihkan Amanah',
    },
    subtitle: {
      en: 'Address covert taking with restitution, not soul-labeling.',
      bm: 'Tangani perbuatan mengambil tanpa izin melalui pemulihan.',
    },
    targetType: 'playbook',
    targetId: 'stealing-property-accountability',
  },
];
