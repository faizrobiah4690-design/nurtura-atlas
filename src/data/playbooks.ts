import type { CrisisPlaybook } from '../types/parenting';

export const CRISIS_PLAYBOOKS: CrisisPlaybook[] = [
  {
    id: 'tantrums-meltdowns',
    title: {
      en: 'Tantrums & Emotional Meltdowns',
      bm: 'Tantrum & Ledakan Emosi',
    },
    triggerMoment: {
      en: 'Your child drops to the floor screaming in a supermarket, over a broken biscuit, or at bedtime.',
      bm: 'Anak terbaring di lantai sambil menjerit di pasar raya, kerana biskut patah, atau ketika waktu tidur.',
    },
    ageStages: ['toddler', 'early', 'middle'],
    urgencyNote: {
      en: 'A full meltdown is an amygdala storm, not a reasoned debate. Wait for the wave to crest before teaching.',
      bm: 'Ledakan emosi penuh ialah badai di dalam otak rasa, bukan medan berdebat akal. Niat kita menegur selalunya benar, namun tunggulah gelombang emosi anak reda dahulu sebelum mendidik.',
    },
    step1RegulateParent: {
      en: 'Drop your shoulders, unclench your jaw, and take one slow exhale twice as long as your inhale. Remind yourself silently: "This is not an emergency, and onlookers do not raise my child."',
      bm: 'Turunkan bahu, kendurkan rahang, dan hembus nafas perlahan dua kali lebih panjang daripada tarikan nafas. Ingatkan diri secara diam: "Ini bukan kecemasan, dan pandangan orang luar tidak membesarkan anak saya."',
    },
    step2BeneathBehavior: {
      en: 'Behind the scream is usually an overloaded nervous system: hunger, fatigue, sensory noise, a sudden transition, or grief that their small wish was denied while their prefrontal brakes are still immature.',
      bm: 'Di sebalik jeritan lazimnya ada sistem saraf yang sarat: lapar, penat, bunyi bising, peralihan aktiviti yang mengejut, atau rasa sedih kerana kehendak kecil ditolak ketika brek otak logik masih belum matang.',
    },
    scripts: [
      {
        ageStages: ['toddler'],
        situation: {
          en: 'Your 3-year-old collapses crying because you peeled the banana instead of letting them do it.',
          bm: 'Anak berusia 3 tahun menangis terduduk kerana anda mengupas pisang dan bukan dia yang melakukannya.',
        },
        insteadOf: {
          en: 'Saying, "Stop crying! It is just a banana, do not be silly!"',
          bm: 'Berkata, "Berhenti menangis! Pisang sahaja pun, jangan mengada-ngada!"',
        },
        trySaying: {
          en: 'You really wanted to peel it yourself. That felt so upsetting. I am right here with you until your body feels ready.',
          bm: 'Adik memang hendak kupas sendiri tadi. Rasa kecewa sangat ya. Ibu ada di sini teman adik sampai badan adik tenang semula.',
        },
        whyItWorks: {
          en: 'Naming the emotion helps the left prefrontal brain soothe the amygdala (Siegel & Bryson), while steady presence restores safety.',
          bm: 'Menamakan emosi membantu otak kiri menenangkan amigdala, manakala kehadiran yang tenang memulihkan rasa selamat.',
        },
      },
      {
        ageStages: ['early'],
        situation: {
          en: 'Your 5-year-old melts down when leaving the playground and tries to kick.',
          bm: 'Anak berusia 5 tahun mengamuk ketika hendak pulang dari taman permainan dan cuba menyepak.',
        },
        insteadOf: {
          en: 'Shouting, "If you kick me, no playground for a whole month!"',
          bm: 'Menjerit, "Kalau sepak Ayah, sebulan tidak boleh datang taman lagi!"',
        },
        trySaying: {
          en: 'I will keep us both safe, so no kicking. Leaving fun places is hard. Do you want to walk holding my hand or ride on my back like a koala to the car?',
          bm: 'Ayah jaga keselamatan kita, jadi tidak boleh menyepak. Memang berat hati mahu tinggalkan tempat seronok. Adik mahu pegang tangan Ayah atau dukung macam koala sampai ke kereta?',
        },
        whyItWorks: {
          en: 'Holds the physical boundary firmly without anger (Markham) and offers a face-saving exit ramp once intensity dips.',
          bm: 'Mengekalkan sempadan fizikal dengan tegas tanpa marah serta memberi pilihan keluar yang menjaga maruah anak.',
        },
      },
      {
        ageStages: ['toddler'],
        situation: {
          en: 'Relatives whisper that your crying toddler is "spoiled" during a family gathering.',
          bm: 'Saudara-mara berbisik mengatakan anak kecil anda "terlalu dimanjakan" ketika majlis keluarga.',
        },
        insteadOf: {
          en: 'Snapping at your child out of embarrassment: "Look, everyone is watching you! Be quiet!"',
          bm: 'Memarahi anak kerana malu: "Tengok semua orang pandang! Diam sekarang!"',
        },
        trySaying: {
          en: 'He has hit his limit with noise today. Come, sweetheart, let\'s step outside to look at the trees and take a breather together.',
          bm: 'Dia sudah penat dengan suasana bising hari ini. Mari sayang, kita keluar sekejap tengok pokok dan ambil nafas tenang sama-sama.',
        },
        whyItWorks: {
          en: 'Protects your child\'s nervous system from sensory overload (Payne; Delahooke) and models Prophetic gentleness over public shaming.',
          bm: 'Melindungi sistem saraf anak daripada rangsangan berlebihan dan mencontohi kelembutan Nabi SAW berbanding memalukan anak di khalayak.',
        },
      },
      {
        ageStages: ['middle'],
        situation: {
          en: 'Your 8-year-old bursts into angry tears and throws their school bag right after getting home.',
          bm: 'Anak berusia 8 tahun tiba-tiba menangis marah dan membaling beg sekolah sebaik pulang ke rumah.',
        },
        insteadOf: {
          en: 'Saying, "You are too big to throw tantrums like a baby! Pick up your bag!"',
          bm: 'Berkata, "Kamu sudah besar, jangan buat perangai macam bayi! Angkat beg itu sekarang!"',
        },
        trySaying: {
          en: 'Holding it together all day at school takes huge energy. Take ten minutes for water and quiet rest, and then let\'s talk about what felt heavy today.',
          bm: 'Menahan diri sepanjang hari di sekolah memang memenatkan. Ambil masa sepuluh minit untuk minum air dan bertenang dahulu, selepas itu kita cerita apa yang terasa berat hari ini.',
        },
        whyItWorks: {
          en: 'Recognizes after-school restraint collapse in middle childhood, restoring safety before expecting reflection or tidying.',
          bm: 'Memahami keletihan emosi anak sekolah selepas seharian mengawal diri, lalu memulihkan rasa selamat sebelum berbincang atau mengemas.',
        },
      },
    ],
    sciencePerspective: {
      summary: {
        en: 'Siegel and Bryson explain that during a tantrum the downstairs brain hijacks the upstairs brain, while Delahooke highlights neuroception: the child\'s body reads threat and needs co-regulation before reasoning works.',
        bm: 'Siegel dan Bryson menjelaskan bahawa semasa tantrum, otak bawah menguasai otak atas, manakala Delahooke menekankan neuroception iaitu tubuh anak perlukan ketenangan yang dipinjamkan daripada kita (menenangkan bersama) sebelum nasihat boleh diterima.',
      },
      bookNumbers: [1, 2, 6, 7, 13, 20],
    },
    practicePerspective: {
      summary: {
        en: 'Laura Markham emphasizes regulating your own nervous system first, Kim John Payne warns against overstimulation, and Doucleff shows calm, quiet faces prevent escalation.',
        bm: 'Laura Markham menekankan pengawalan emosi ibu bapa terlebih dahulu, Kim John Payne mengingatkan tentang beban deria berlebihan, dan Doucleff menunjukkan wajah tenang menghalang ketegangan membesar.',
      },
      bookNumbers: [21, 24, 26, 27],
    },
    islamicPerspective: {
      summary: {
        en: 'Prophetic Parenting (Suwayd) records how the Prophet SAW met childhood distress with physical tenderness, whispering a brief soothing dua or holding the child rather than scolding during tears.',
        bm: 'Didikan Nabawi (Suwayd) merekodkan bagaimana Nabi SAW menyantuni keresahan kanak-kanak dengan pelukan lembut dan ketenangan, bukan herdikan ketika mereka sedang menangis.',
      },
      bookNumbers: [38, 40, 45],
    },
    longTermPrevention: [
      {
        en: 'Give 5-minute and 2-minute visual or timer warnings before leaving play or turning off activities.',
        bm: 'Beri amaran masa 5 minit dan 2 minit secara visual atau pemasa sebelum menukar aktiviti.',
      },
      {
        en: 'Protect regular meal, snack, hydration, and early bedtime rhythms to reduce physiological triggers.',
        bm: 'Jaga jadual makan, snek, minum air, dan waktu tidur awal bagi mengurangkan punca fizikal tantrum.',
      },
      {
        en: 'Debrief gently hours later when calm: "Remember when you were so mad? What helped your body cool down?"',
        bm: 'Bincang semula dengan lembut beberapa jam kemudian ketika tenang: "Ingat tadi waktu adik marah? Apa yang bantu badan adik tenang?"',
      },
    ],
  },
  {
    id: 'explosive-defiant-behavior',
    title: {
      en: 'Explosive, Defiant & Inflexible Behavior',
      bm: 'Tingkah Laku Meledak, Degil & Sukar Lentur',
    },
    triggerMoment: {
      en: 'A small request sparks huge rage, rigid refusal, slammed doors, or "You cannot make me!"',
      bm: 'Permintaan kecil mencetuskan kemarahan besar, penolakan keras, pintu dihempas, atau kata "Saya tidak mahu ikut!"',
    },
    ageStages: ['early', 'middle', 'teen'],
    urgencyNote: {
      en: 'Kids do well if they can. Chronic explosions signal lagging flexibility and frustration-tolerance skills, not bad character.',
      bm: 'Anak akan berkelakuan baik jika mereka mampu. Ledakan berulang menandakan kemahiran kelenturan dan kawalan kecewa yang masih lemah, bukan hati yang jahat.',
    },
    step1RegulateParent: {
      en: 'Refuse the bait of a power struggle. Lower your voice pitch and slow your tempo. Tell yourself: "My job is to stay the calm adult in the room, not win an argument in 10 seconds."',
      bm: 'Jangan masuk perangkap perebutan kuasa. Rendahkan nada suara dan perlahankan rentak percakapan. Katakan pada diri: "Tugas saya ialah menjadi orang dewasa yang tenang, bukan menang bertekak dalam 10 saat."',
    },
    step2BeneathBehavior: {
      en: 'Look for Ross Greene\'s "unsolved problems" and lagging skills: difficulty shifting gears, perfectionism, sensory distress, or feeling powerless when demands exceed current coping capacity.',
      bm: 'Kenal pasti masalah belum selesai dan kemahiran yang belum matang seperti sukar bertukar fokus, sifat terlalu mahu sempurna, tekanan deria, atau rasa tidak berdaya apabila tuntutan melebihi keupayaan semasa.',
    },
    scripts: [
      {
        ageStages: ['middle'],
        situation: {
          en: 'Your 8-year-old throws their pencil and screams "I am NOT doing this stupid worksheet!"',
          bm: 'Anak berusia 8 tahun membaling pensel dan menjerit "Saya TIDAK mahu buat latihan bodoh ini!"',
        },
        insteadOf: {
          en: 'Ordering, "Pick up that pencil right now or no dinner until it is finished!"',
          bm: 'Mengarah keras, "Angkat pensel itu sekarang atau tidak payah makan malam selagi belum siap!"',
        },
        trySaying: {
          en: 'I see this worksheet is hitting a wall right now. Let\'s press pause for 10 minutes and get some water. Once we are both calm, I want to hear what part feels stuck.',
          bm: 'Ayah nampak latihan ini buat adik rasa tersekat sekarang. Kita berhenti rehat 10 minit dan minum air dahulu. Bila kedua-duanya sudah tenang, Ayah mahu dengar bahagian mana yang rasa susah.',
        },
        whyItWorks: {
          en: 'Uses Greene\'s Plan C (temporary drop) in the heat of crisis so brain safety returns, preparing for collaborative Plan B problem-solving.',
          bm: 'Menggunakan Plan C sementara waktu ketika krisis memuncak supaya rasa selamat kembali, lalu membuka jalan kepada penyelesaian bersama (Plan B).',
        },
      },
      {
        ageStages: ['middle'],
        situation: {
          en: 'Later that evening when both of you are calm, addressing the daily homework battle with your primary-schooler.',
          bm: 'Pada malamnya ketika kedua-duanya sudah tenang, membincangkan isu kerja sekolah yang berulang dengan anak sekolah rendah.',
        },
        insteadOf: {
          en: 'Lecturing: "You have to obey me without arguing every single day."',
          bm: 'Membebel: "Setiap hari mesti ikut cakap Ibu tanpa membantah."',
        },
        trySaying: {
          en: 'I noticed starting math after school has been super tough lately. What is making it hard for you? (Listen first.) My concern is that you still get practice before bed. How can we solve this together?',
          bm: 'Ibu perasan susah sangat hendak mula buat matematik selepas balik sekolah kebelakangan ini. Apa yang buat adik rasa berat? (Dengar dahulu.) Kebimbangan Ibu ialah adik perlukan latihan sebelum tidur. Bagaimana kita boleh selesaikan bersama?',
        },
        whyItWorks: {
          en: 'The three steps of Ross Greene\'s Plan B: Empathy, Define Adult Concern, and Invitation to brainstorm a mutually realistic solution.',
          bm: 'Mengikuti tiga langkah Plan B oleh Ross Greene: Empati, Nyatakan Kebimbangan Ibu Bapa, dan Jemputan mencari penyelesaian yang realistik bersama.',
        },
      },
      {
        ageStages: ['early', 'middle'],
        situation: {
          en: 'Your child melts down whenever plans change unexpectedly (rain cancels an outing).',
          bm: 'Anak meledak setiap kali rancangan bertukar secara mengejut (hujan membatalkan aktiviti luar).',
        },
        insteadOf: {
          en: 'Saying, "Stop overreacting! You always ruin everything when things change."',
          bm: 'Berkata, "Jangan melampau! Adik memang selalu rosakkan suasana bila ada perubahan."',
        },
        trySaying: {
          en: 'Your brain had a whole picture of going to the park, and rain erased that picture. That hurts. Let\'s mourn the park for two minutes, then pick our Plan B indoor adventure.',
          bm: 'Otak adik sudah bayangkan suasana di taman, dan hujan memadamkan bayangan itu. Memang sedih. Kita kecewa sekejap dua minit, lepas itu kita pilih pengembaraan Plan B di dalam rumah.',
        },
        whyItWorks: {
          en: 'Validates cognitive inflexibility without shaming (Greene; Delahooke) and teaches flexible pivoting as a practiced muscle.',
          bm: 'Mengiktiraf kesukaran minda menerima perubahan tanpa memalukan, lalu melatih kelenturan berfikir secara berperingkat.',
        },
      },
      {
        ageStages: ['teen'],
        situation: {
          en: 'Your 14-year-old slams their door and shouts "You cannot control everything I do!" over a curfew or chore.',
          bm: 'Anak berusia 14 tahun menghempas pintu dan menjerit "Jangan kawal semua benda!" apabila ditegur soal waktu pulang atau tugas rumah.',
        },
        insteadOf: {
          en: 'Shouting back, "As long as you live under my roof, you obey without talking back!"',
          bm: 'Membalas jeritan, "Selagi duduk di rumah ini, ikut sahaja arahan tanpa menjawab!"',
        },
        trySaying: {
          en: 'I am not going to battle through a closed door. Let us both cool off, and tonight we will sit down so I can hear your side and share my safety concern clearly.',
          bm: 'Ayah tidak mahu bertekak melalui pintu yang tertutup. Kita masing-masing bertenang dahulu, dan malam ini kita duduk berbincang supaya Ayah dapat dengar pandangan kamu serta nyatakan kebimbangan keselamatan dengan jelas.',
        },
        whyItWorks: {
          en: 'De-escalates adolescent power struggles while shifting from unilateral Plan A orders to respectful Plan B consultation.',
          bm: 'Meredakan perebutan kuasa remaja sambil beralih daripada arahan sehala kepada perbincangan muafakat yang saling menghormati.',
        },
      },
    ],
    sciencePerspective: {
      summary: {
        en: 'Ross Greene\'s Collaborative & Proactive Solutions replaces rewards-and-punishments with identifying lagging skills, while Kazdin highlights practicing "positive opposites" during calm moments.',
        bm: 'Pendekatan Ross Greene menggantikan hukuman dengan mengenal pasti kemahiran yang belum matang, manakala Alan Kazdin menekankan latihan tingkah laku positif ketika keadaan tenang.',
      },
      bookNumbers: [8, 9, 10, 20],
    },
    practicePerspective: {
      summary: {
        en: 'Hunter Clarke-Fields and Laura Markham show that adult mindfulness interrupts inherited escalation cycles, turning defiance into curiosity about unmet needs.',
        bm: 'Hunter Clarke-Fields dan Laura Markham menunjukkan kesedaran tenang ibu bapa memutus kitaran marah berbalas marah dan menukar kedegilan kepada pemahaman keperluan anak.',
      },
      bookNumbers: [25, 26, 27],
    },
    islamicPerspective: {
      summary: {
        en: 'Noha Alshugairi and Ekram Beshir emphasize shura (consultation) and rifq (gentleness): Prophet Muhammad SAW advised not to give commands in anger and preserved children\'s dignity during correction.',
        bm: 'Noha Alshugairi dan Ekram Beshir menekankan syura dan sifat lemah lembut (rifq): Rasulullah SAW berpesan agar tidak mengarah dalam keadaan marah dan sentiasa memelihara maruah anak ketika menegur.',
      },
      bookNumbers: [38, 40, 41],
    },
    longTermPrevention: [
      {
        en: 'Keep an "Unsolved Problems" list and tackle only one recurring friction point per week using calm Plan B talks.',
        bm: 'Catat senarai masalah berulang dan selesaikan satu punca geseran sahaja setiap minggu melalui perbincangan tenang.',
      },
      {
        en: 'Practice small transitions and "positive opposite" routines through playful simulation when nobody is upset.',
        bm: 'Latih rutin peralihan aktiviti secara santai dan menyeronokkan ketika semua orang berada dalam mood yang baik.',
      },
      {
        en: 'Protect sleep, movement, and protein-rich snacks, because tired brains lose cognitive flexibility rapidly.',
        bm: 'Pastikan tidur yang cukup, pergerakan fizikal, dan makanan berkhasiat kerana otak yang letih cepat hilang kelenturan.',
      },
    ],
  },
  {
    id: 'discipline-without-yelling',
    title: {
      en: 'Discipline Without Yelling or Fear',
      bm: 'Mendidik Disiplin Tanpa Jeritan & Ketakutan',
    },
    triggerMoment: {
      en: 'You have asked nicely three times, nobody is listening, and a shout is rising in your throat.',
      bm: 'Anda sudah minta baik-baik tiga kali, tiada siapa mengendahkan, dan suara jeritan mula naik di kerongkong.',
    },
    ageStages: ['toddler', 'early', 'middle', 'teen'],
    urgencyNote: {
      en: 'Yelling wins short-term compliance through fear but shuts down the learning brain and teaches kids to fear you or shout back.',
      bm: 'Jeritan menghasilkan kepatuhan sementara melalui ketakutan tetapi menutup otak pembelajaran dan mengajar anak untuk takut atau menjerit semula.',
    },
    step1RegulateParent: {
      en: 'Stop talking from across the room. Walk calmly to your child, close your mouth for three seconds, and place a gentle hand on their shoulder before speaking.',
      bm: 'Berhenti menjerit dari jauh. Berjalan dengan tenang ke arah anak, diam tiga saat, dan sentuh bahu mereka dengan lembut sebelum bercakap.',
    },
    step2BeneathBehavior: {
      en: 'Children ignore distant repeated instructions because their focus is absorbed elsewhere or the routine lacks clear structure, not because shouting volume unlocks their ears.',
      bm: 'Anak mengabaikan arahan berulang dari jauh kerana tumpuan mereka sedang tenggelam dalam aktiviti lain atau rutin belum jelas, bukan kerana mereka perlukan suara tinggi untuk mendengar.',
    },
    scripts: [
      {
        ageStages: ['toddler'],
        situation: {
          en: 'Your 2-year-old keeps climbing onto the sofa table or throwing food after you already said stop.',
          bm: 'Anak berusia 2 tahun terus memanjat meja atau membaling makanan walaupun anda sudah melarang.',
        },
        insteadOf: {
          en: 'Yelling from across the kitchen, "No! Stop climbing! Bad boy!"',
          bm: 'Menjerit dari dapur, "Jangan panjat! Nakal betul!"',
        },
        trySaying: {
          en: '(Walk calmly close and lift them safely down): "Feet stay on the floor. It looks like your body wants to climb! Let us climb on the floor cushions instead."',
          bm: '(Berjalan tenang menghampiri dan turunkan dengan selamat): "Kaki di atas lantai. Nampaknya badan adik mahu memanjat! Jom kita panjat kusyen di lantai ini."',
        },
        whyItWorks: {
          en: 'Toddlers need calm physical action and immediate redirection rather than distant shouting or abstract warnings.',
          bm: 'Anak kecil memerlukan tindakan fizikal yang tenang dan pengalihan terus berbanding jeritan dari jauh atau amaran abstrak.',
        },
      },
      {
        ageStages: ['early'],
        situation: {
          en: 'Your 6-year-old leaves wet towels and shoes scattered across the hallway every day.',
          bm: 'Anak berusia 6 tahun meninggalkan tuala basah dan kasut berselerak di ruang masuk setiap hari.',
        },
        insteadOf: {
          en: 'Yelling, "How many times must I tell you?! You are so lazy!"',
          bm: 'Menjerit, "Berapa kali Ibu kena cakap?! Pemalas betul!"',
        },
        trySaying: {
          en: '(One calm word or brief description): "Wet towel on the sofa. Shoes in the doorway. Where do they belong?"',
          bm: '(Deskripsi ringkas tanpa ceramah): "Tuala basah atas sofa. Kasut di tengah pintu. Di mana tempat sepatutnya?"',
        },
        whyItWorks: {
          en: 'Faber & Mazlish\'s "Describe what you see" and "Say it with a word" invite thinking and ownership without shaming labels.',
          bm: 'Teknik menggambarkan apa yang dilihat tanpa melabel mengundang anak berfikir dan mengambil tanggungjawab tanpa rasa malu.',
        },
      },
      {
        ageStages: ['middle', 'teen'],
        situation: {
          en: 'Your 9-year-old or pre-teen speaks rudely when asked to pause a screen or chore.',
          bm: 'Anak berusia 9 tahun ke atas menjawab dengan nada kasar apabila diminta berhenti bermain skrin atau membuat tugas.',
        },
        insteadOf: {
          en: 'Screaming back, "Who taught you to talk to me like that?!"',
          bm: 'Membalas jeritan, "Siapa ajar cakap kurang ajar macam itu dengan Ayah?!"',
        },
        trySaying: {
          en: 'I love you too much to let us speak harshly to each other. Take a moment, and try asking me again in a respectful voice.',
          bm: 'Ayah terlalu sayangkan adik untuk biarkan kita bercakap kasar sesama sendiri. Ambil nafas sekejap, dan cuba cakap semula dengan suara yang beradab.',
        },
        whyItWorks: {
          en: 'Kindness and firmness simultaneously (Nelsen) preserves adab without modeling the exact shouting you are trying to stop.',
          bm: 'Kebaikan dan ketegasan serentak (Jane Nelsen) menjaga adab tanpa ibu bapa sendiri menunjukkan contoh menjerit.',
        },
      },
      {
        ageStages: ['early'],
        situation: {
          en: 'You need immediate action because safety or departure timing matters right now.',
          bm: 'Anda perlukan tindakan segera kerana faktor keselamatan atau masa bertolak yang kritikal.',
        },
        insteadOf: {
          en: 'Counting "One, two, three!" angrily with vague threats.',
          bm: 'Mengira "Satu, dua, tiga!" dengan marah bersama ugutan kosong.',
        },
        trySaying: {
          en: 'It is 7:15 and time to get in the car. Walk to the door yourself, or I will gently carry your backpack and guide you by the hand.',
          bm: 'Sudah pukul 7:15 dan masa masuk ke kereta. Jalan ke pintu sendiri, atau Ibu pegang beg sekolah dan pimpin tangan adik.',
        },
        whyItWorks: {
          en: 'Replaces empty threats with calm, respectful action and follow-through (Siegel & Bryson; Nelsen).',
          bm: 'Menggantikan ugutan kosong dengan tindakan tenang yang hormat dan konsisten.',
        },
      },
    ],
    sciencePerspective: {
      summary: {
        en: 'Discipline literally means "to teach." No-Drama Discipline and Positive Discipline prove fear activates fight-or-flight, whereas connection plus clear boundaries activates reflective learning.',
        bm: 'Disiplin bermaksud mendidik. Kajian menunjukkan ketakutan mengaktifkan mod lawan-atau-lari, sedangkan hubungan mesra bersama sempadan jelas mengaktifkan bahagian otak yang mampu belajar.',
      },
      bookNumbers: [2, 10, 11, 12],
    },
    practicePerspective: {
      summary: {
        en: 'Michaeleen Doucleff highlights Inuit and Mayan parents who never yell at children, using calm observation, humor, and natural participation instead of intimidation.',
        bm: 'Michaeleen Doucleff menunjukkan ibu bapa tradisi Inuit dan Maya mendidik tanpa menjerit dengan menggunakan pemerhatian tenang, jenaka ringan, dan kerjasama harian.',
      },
      bookNumbers: [21, 22, 26, 27],
    },
    islamicPerspective: {
      summary: {
        en: 'Anas ibn Malik served the Prophet SAW for ten years and testified he never once heard "Uff" or harsh rebuke; Imam al-Ghazali warned that frequent scolding dulls a child\'s sensitivity to truth.',
        bm: 'Anas ibn Malik berkhidmat kepada Nabi SAW selama sepuluh tahun dan bersaksi baginda tidak pernah mengucapkan "Ah" atau memarahi secara kasar; Imam al-Ghazali mengingatkan bahawa herdikan kerap menumpulkan hati anak.',
      },
      bookNumbers: [36, 38, 40, 46],
    },
    longTermPrevention: [
      {
        en: 'Replace shouting from other rooms with walking close, eye contact, and gentle physical cues.',
        bm: 'Gantikan jeritan dari bilik lain dengan berjalan mendekati anak, bertentang mata, dan sentuhan lembut.',
      },
      {
        en: 'Create visual routine charts with the kids so the chart, not Mother\'s voice, gives the reminder.',
        bm: 'Bina carta rutin bergambar bersama anak supaya carta tersebut menjadi pengingat, bukan suara bebelan ibu bapa.',
      },
      {
        en: 'Audit your own stress triggers: hungry, rushed, or sleep-deprived parents yell far more often.',
        bm: 'Periksa pencetus stres diri sendiri kerana ibu bapa yang lapar, terkejar-kejar, atau kurang tidur lebih mudah menjerit.',
      },
    ],
  },
  {
    id: 'sibling-rivalry-jealousy',
    title: {
      en: 'Sibling Rivalry & Jealousy',
      bm: 'Persaingan & Cemburu Sesama Adik-Beradik',
    },
    triggerMoment: {
      en: 'Constant tattling, fighting over seats or toys, or an older child saying "You love the baby more than me!"',
      bm: 'Aduan berterusan, bergaduh merebut tempat duduk atau mainan, atau anak sulung berkata "Ibu lagi sayang adik daripada abang!"',
    },
    ageStages: ['toddler', 'early', 'middle'],
    urgencyNote: {
      en: 'Treating kids "identically" fuels comparison. Each child needs to feel uniquely known, not mathematically measured.',
      bm: 'Melayan anak secara sama rata secara mekanikal menyuburkan perbandingan. Setiap anak perlu rasa disayangi secara unik, bukan diukur secara matematik.',
    },
    step1RegulateParent: {
      en: 'Step out of the courtroom judge role. Unless someone is getting hurt, pause before declaring who is guilty or innocent.',
      bm: 'Keluar daripada peranan hakim mahkamah. Selagi tiada sesiapa tercedera, berhenti sejenak sebelum memutuskan siapa salah dan siapa betul.',
    },
    step2BeneathBehavior: {
      en: 'Sibling conflict is often a bid for scarce parental attention, status, or reassurance of belonging, amplified by parent comparisons or fixed labels.',
      bm: 'Pertengkaran adik-beradik selalunya adalah usaha mencari perhatian ibu bapa, kedudukan dalam keluarga, atau kepastian rasa dipunyai, terutama jika ibu bapa gemar membandingkan.',
    },
    scripts: [
      {
        ageStages: ['toddler'],
        situation: {
          en: 'Your 2-year-old grabs or bites an older sibling over a toy.',
          bm: 'Anak berusia 2 tahun merampas mainan atau menggigit kakaknya kerana mahukan mainan.',
        },
        insteadOf: {
          en: 'Shouting, "Naughty! Go sit in the corner!" while forcing a fake apology.',
          bm: 'Menjerit, "Nakal! Pergi duduk di sudut!" sambil memaksa ucapan maaf.',
        },
        trySaying: {
          en: '(Step between them calmly): "Biting hurts; I keep everyone safe. You really want that car right now. Let us find another car or ask for a turn with gentle hands."',
          bm: '(Melangkah masuk di antara mereka dengan tenang): "Menggigit itu menyakitkan; Ibu jaga keselamatan semua. Adik memang mahu kereta itu sekarang. Mari cari kereta lain atau minta giliran dengan tangan yang lembut."',
        },
        whyItWorks: {
          en: 'Toddlers act impulsively before language catches up; calm physical buffering protects both children without shame.',
          bm: 'Anak kecil bertindak mengikut gerak hati sebelum kemahiran bahasa matang; perlindungan fizikal yang tenang menjaga kedua-duanya tanpa memalukan.',
        },
      },
      {
        ageStages: ['early'],
        situation: {
          en: 'Your 5-year-old pushes the toddler away and says, "Why did we have to have a baby?"',
          bm: 'Anak berusia 5 tahun menolak adik kecilnya dan berkata, "Kenapa kita perlu ada bayi ini?"',
        },
        insteadOf: {
          en: 'Scolding, "Do not say that! Allah will be sad if you do not love your baby sister!"',
          bm: 'Memarahi, "Jangan cakap macam itu! Allah marah kalau tidak sayang adik!"',
        },
        trySaying: {
          en: 'Having a baby around takes up so much of my hands and time. Sometimes you wish it were just you and me again. My love for you never shrank; let\'s have 15 minutes of just-us time after Maghrib.',
          bm: 'Ada bayi memang mengambil banyak masa dan tangan Ibu. Kadang-kadang abang rindu masa kita berdua sahaja kan? Kasih sayang Ibu pada abang tidak pernah berkurang; malam ini selepas Maghrib ada 15 minit khas untuk kita berdua.',
        },
        whyItWorks: {
          en: 'Faber & Mazlish show that validating taboo jealousy dissolves hostility, whereas moral lecturing drives resentment underground.',
          bm: 'Mengiktiraf rasa cemburu tanpa menghukum dapat meredakan permusuhan, sedangkan ceramah moral hanya memendamkan rasa sakit hati.',
        },
      },
      {
        ageStages: ['early', 'middle'],
        situation: {
          en: 'Two kids run to you screaming, "He hit me first!" "She took my marker!"',
          bm: 'Dua anak berlari mengadu sambil menjerit, "Dia pukul dulu!" "Dia ambil pen saya!"',
        },
        insteadOf: {
          en: 'Investigating like a detective or punishing both automatically.',
          bm: 'Menyiasat seperti detektif atau terus menghukum kedua-duanya sekaligus.',
        },
        trySaying: {
          en: 'Hands are not for hurting. You two sound furious at each other. Tell me both sides in turns without interrupting, and then I trust you to come up with a solution you both can live with.',
          bm: 'Tangan bukan untuk menyakiti. Nampaknya kamu berdua sangat marah sekarang. Ceritakan pandangan masing-masing secara bergilir tanpa mencelah, lepas itu Ayah yakin kamu boleh fikirkan jalan penyelesaian yang adil.',
        },
        whyItWorks: {
          en: 'Sportscasts the conflict neutrally and returns problem-solving ownership to the siblings.',
          bm: 'Menggambarkan konflik secara berkecuali dan memulangkan tanggungjawab mencari penyelesaian kepada mereka sendiri.',
        },
      },
      {
        ageStages: ['early', 'middle'],
        situation: {
          en: 'One child complains, "His slice of cake is bigger than mine!"',
          bm: 'Seorang anak merungut, "Potongan kek dia lebih besar daripada saya!"',
        },
        insteadOf: {
          en: 'Getting frustrated: "Stop counting everything! Be grateful!"',
          bm: 'Rimas lalu berkata, "Jangan berkira sangat! Bersyukurlah sikit!"',
        },
        trySaying: {
          en: 'Instead of equal, let\'s focus on what each of you needs. Today you wanted the corner piece with extra frosting, and he wanted a bigger sponge piece. Next time, one cuts and the other picks first.',
          bm: 'Daripada ukur sama tepat, kita tengok apa yang masing-masing perlukan. Hari ini kakak mahu bahagian tepi yang ada krim, adik mahu bahagian kek lebih besar. Lain kali, seorang potong dan seorang lagi pilih dahulu.',
        },
        whyItWorks: {
          en: 'Teaches kids to be loved uniquely rather than equally (Siblings Without Rivalry) and introduces fair turn-taking.',
          bm: 'Mengajar anak bahawa mereka disayangi mengikut keperluan unik masing-masing dan melatih sistem giliran yang adil.',
        },
      },
    ],
    sciencePerspective: {
      summary: {
        en: 'NurtureShock documents that coached sibling conflict resolution builds lasting social intelligence, whereas parental favoritism or automatic punishment worsens rivalry.',
        bm: 'NurtureShock membuktikan bimbingan penyelesaian konflik sesama adik-beradik membina kecerdasan sosial, manakala pilih kasih atau hukuman membuta tuli memburukkan persaingan.',
      },
      bookNumbers: [12, 16, 17],
    },
    practicePerspective: {
      summary: {
        en: 'Faber and Mazlish\'s Siblings Without Rivalry warns never to compare kids, never cast one as "the good one," and give each child dedicated one-on-one time.',
        bm: 'Siblings Without Rivalry mengingatkan agar tidak membandingkan anak, tidak melabel seorang sebagai "anak baik", dan sentiasa meluangkan masa berdua bersama setiap anak.',
      },
      bookNumbers: [21, 23, 28],
    },
    islamicPerspective: {
      summary: {
        en: 'The Quranic story of Prophet Yusuf AS warns how perceived parental favoritism wounds brothers, while Hadith commands absolute fairness (adl) in gifts, kisses, and affection among children.',
        bm: 'Kisah Nabi Yusuf AS dalam al-Quran mengingatkan kesan mendalam rasa pilih kasih dalam keluarga, manakala hadis menekankan keadilan dalam pemberian, ciuman, dan kasih sayang antara anak-anak.',
      },
      bookNumbers: [36, 48, 49],
    },
    longTermPrevention: [
      {
        en: 'Schedule 10-15 minutes of daily or alternate-day protected one-on-one "special time" with each child.',
        bm: 'Jadualkan 10-15 minit masa khas berdua secara bergilir dengan setiap anak tanpa gangguan telefon.',
      },
      {
        en: 'Never compare grades, eating habits, temperament, or memorization speed across siblings.',
        bm: 'Elakkan membandingkan keputusan akademik, tabiat makan, perangai, atau kelajuan hafazan antara adik-beradik.',
      },
      {
        en: 'Assign shared team missions (setting the iftar table, washing the car together) so siblings experience cooperation.',
        bm: 'Berikan tugasan berpasukan seperti menyediakan meja berbuka atau mencuci kereta bersama supaya mereka merasai nikmat kerjasama.',
      },
    ],
  },
  {
    id: 'sleep-exhaustion',
    title: {
      en: 'Baby & Child Sleep Exhaustion',
      bm: 'Keletihan Tidur Bayi & Kanak-Kanak',
    },
    triggerMoment: {
      en: 'Midnight wake-ups, bedtime stalling battles at 10:30 PM, or parents running on broken sleep.',
      bm: 'Anak terjaga tengah malam, drama melengahkan tidur pada 10:30 malam, atau ibu bapa keletihan akibat tidur terputus-putus.',
    },
    ageStages: ['newborn', 'toddler', 'early', 'middle'],
    urgencyNote: {
      en: 'Sleep deprivation impairs parental patience and child brain plasticity alike. Protect sleep as medical-grade restoration, not a luxury.',
      bm: 'Kurang tidur menjejaskan kesabaran ibu bapa serta perkembangan otak anak. Lindungi tidur sebagai keperluan pemulihan utama, bukan kemewahan.',
    },
    step1RegulateParent: {
      en: 'When exhausted at 3:00 AM, avoid making big life judgments or arguing with your spouse. Breathe slowly, tag-team if possible, and prioritize physical safety.',
      bm: 'Ketika sangat penat pada pukul 3:00 pagi, elakkan membuat kesimpulan besar atau bertengkar dengan pasangan. Bernafas perlahan, bergilir jika mampu, dan utamakan keselamatan.',
    },
    step2BeneathBehavior: {
      en: 'Overtired children trigger adrenaline and cortisol "second winds," making them look hyperactive when they desperately need sleep. Older kids often stall bedtime because it is their last quiet moment to connect with you.',
      bm: 'Anak yang terlalu penat merembeskan adrenalin dan kortisol sehingga kelihatan terlalu aktif walhal mereka sangat perlukan tidur. Anak lebih besar pula sering melengah waktu tidur kerana itulah masa sunyi terakhir untuk berhubung dengan anda.',
    },
    scripts: [
      {
        ageStages: ['newborn'],
        situation: {
          en: 'Your newborn wakes 45 minutes into every evening nap crying inconsolably.',
          bm: 'Bayi baru lahir terjaga setiap 45 minit pada waktu petang sambil menangis tidak berhenti.',
        },
        insteadOf: {
          en: 'Thinking the baby does not need sleep and keeping them up until 11 PM.',
          bm: 'Menyangka bayi tidak mahu tidur dan membiarkannya berjaga sehingga pukul 11 malam.',
        },
        trySaying: {
          en: 'To your spouse: "He missed his early sleep window and hit overtired crying. Let\'s dim the lights, swaddle snugly, use rhythmic shushing and gentle rocking, and move bedtime 30 minutes earlier tomorrow."',
          bm: 'Kepada pasangan: "Dia sudah terlepas waktu tidur awal dan terlalu letih. Jom kita malapkan lampu, bedung kemas, guna bunyi shush dan buaian lembut, dan esok kita awalkan tidur 30 minit."',
        },
        whyItWorks: {
          en: 'Applies Karp\'s 5 S\'s and Weissbluth\'s science of early sleep windows instead of accidentally worsening overtiredness.',
          bm: 'Mengaplikasikan teknik 5 S dan sains waktu tidur awal berbanding membiarkan keletihan berganda.',
        },
      },
      {
        ageStages: ['toddler'],
        situation: {
          en: 'Your 2-year-old refuses to stay in bed and pops back up or wakes at 2:00 AM wanting to play.',
          bm: 'Anak berusia 2 tahun berulang kali keluar dari katil atau terjaga pukul 2:00 pagi mahu bermain.',
        },
        insteadOf: {
          en: 'Turning on bright lights, handing over a phone, or arguing loudly at 2:00 AM.',
          bm: 'Membuka lampu terang, menghulurkan telefon, atau memarahi anak pada pukul 2:00 pagi.',
        },
        trySaying: {
          en: 'Keep the room dim, voice soft, and touch calm: "It is still nighttime, everyone is sleeping. Back to your pillow; I will rub your back quietly until your eyes get heavy."',
          bm: 'Kekalkan bilik redup, suara perlahan, dan sentuhan tenang: "Sekarang masih waktu malam, semua orang sedang tidur. Jom baring semula atas bantal; Ibu tepuk perlahan sampai mata adik lena."',
        },
        whyItWorks: {
          en: 'Protects circadian darkness cues and avoids rewarding night waking with stimulation or conflict (Weissbluth).',
          bm: 'Melindungi isyarat gelap jam biologi dan mengelakkan rangsangan atau konflik yang menyegarkan lagi anak kecil pada waktu malam.',
        },
      },
      {
        ageStages: ['early'],
        situation: {
          en: 'Your 4-year-old keeps calling out for water, hugs, and one more story after lights out.',
          bm: 'Anak berusia 4 tahun berulang kali memanggil mahu minum air, pelukan, dan satu lagi cerita selepas lampu dipadam.',
        },
        insteadOf: {
          en: 'Snapping, "If you get out of bed one more time, you are in big trouble!"',
          bm: 'Menengking, "Kalau keluar katil sekali lagi, siaplah kamu!"',
        },
        trySaying: {
          en: 'We did water, wudhu, story, and dua. Your body needs rest now so your brain can grow. I will check back quietly in five minutes to kiss your forehead while you stay cozy in bed.',
          bm: 'Kita sudah minum air, berwuduk, bercerita, dan berdoa. Badan adik perlukan rehat sekarang supaya otak boleh membesar. Ibu datang jenguk senyap-senyap dalam lima minit untuk cium dahi adik di atas katil.',
        },
        whyItWorks: {
          en: 'Fulfills connection proactively (check-in promise) while holding a predictable, calm boundary.',
          bm: 'Memenuhi keperluan hubungan terlebih dahulu melalui janji jenguk semula sambil mengekalkan sempadan waktu tidur yang konsisten.',
        },
      },
      {
        ageStages: ['middle'],
        situation: {
          en: 'Your 11-year-old wants to stay up past 10:30 PM scrolling or watching videos.',
          bm: 'Anak berusia 11 tahun mahu berjaga melepasi 10:30 malam untuk menonton video atau bermain telefon.',
        },
        insteadOf: {
          en: 'Giving up: "Fine, sleep whenever you want, just do not complain tomorrow."',
          bm: 'Mengalah: "Ikut sukalah mahu tidur pukul berapa, esok jangan merungut penat."',
        },
        trySaying: {
          en: 'Devices charge in the living room at 9:00 PM so your brain gets deep sleep and wakes easily for Subuh. You can read a comic or chat with me in bed until 9:30.',
          bm: 'Peranti dicas di ruang tamu pukul 9:00 malam supaya otak dapat tidur berkualiti dan mudah bangun Subuh. Adik boleh baca buku komik atau berbual dengan Ayah sampai pukul 9:30.',
        },
        whyItWorks: {
          en: 'Protects melatonin from blue light (NurtureShock; Stixrud) and links rest directly to spiritual and cognitive vitality.',
          bm: 'Melindungi hormon melatonin daripada cahaya biru skrin dan menghubungkan tidur yang cukup dengan kesegaran ibadah Subuh serta fokus belajar.',
        },
      },
    ],
    sciencePerspective: {
      summary: {
        en: 'Bronson & Merryman (NurtureShock) and John Medina show losing just one hour of sleep degrades emotional regulation and memory by two grade levels; Stixrud warns sleep debt drives teen anxiety.',
        bm: 'Kajian dalam NurtureShock dan Brain Rules for Baby menunjukkan kehilangan satu jam tidur menjejaskan kawalan emosi dan memori, manakala kurang tidur mencetuskan keresahan remaja.',
      },
      bookNumbers: [5, 6, 14, 16],
    },
    practicePerspective: {
      summary: {
        en: 'Marc Weissbluth emphasizes early bedtimes and respecting wake windows; Harvey Karp teaches calming the fourth-trimester nervous system; Pamela Druckerman highlights brief pauses (Le Pause) before intervening in light sleep cycles.',
        bm: 'Marc Weissbluth menekankan waktu tidur awal; Harvey Karp mengajar cara menenangkan bayi trimester keempat; Pamela Druckerman memperkenalkan jeda singkat sebelum terus mengangkat bayi yang merengek ringan.',
      },
      bookNumbers: [22, 24, 29, 30],
    },
    islamicPerspective: {
      summary: {
        en: 'The Sunnah models going to bed early after Isyak, performing wudhu, dusting the bed, reciting Ayat al-Kursi and the three Quls, and resting peacefully so the family rises fresh for Fajr.',
        bm: 'Sunnah mengajar untuk tidur awal selepas Isyak, berwuduk, mengibas tempat tidur, membaca Ayat al-Kursi serta tiga Qul, dan berehat tenang agar sekeluarga segar bangun Subuh.',
      },
      bookNumbers: [37, 38, 45],
    },
    longTermPrevention: [
      {
        en: 'Keep a consistent 20-30 minute wind-down sequence: dim lights, bath/wudhu, story, dua, lights out.',
        bm: 'Kekalkan urutan 20-30 minit sebelum tidur: malapkan lampu, mandi atau wuduk, cerita ringkas, doa tidur, dan padam lampu.',
      },
      {
        en: 'Remove all screens from bedrooms at least 60 minutes before sleep.',
        bm: 'Keluarkan semua skrin daripada bilik tidur sekurang-kurangnya 60 minit sebelum tidur.',
      },
      {
        en: 'Give dedicated undivided connection during the evening routine so children do not stall bedtime to seek closeness.',
        bm: 'Berikan perhatian penuh tanpa gangguan semasa rutin malam supaya anak tidak melengah tidur semata-mata untuk mencari perhatian.',
      },
    ],
  },
  {
    id: 'screens-clutter-overstimulation',
    title: {
      en: 'Screens, Toy Clutter & Overstimulation',
      bm: 'Skrin, Lambakan Mainan & Rangsangan Berlebihan',
    },
    triggerMoment: {
      en: 'Turning off the tablet causes explosive rage, the living room is buried in plastic toys, and everyone feels wired yet bored.',
      bm: 'Menutup tablet mencetuskan amukan, ruang tamu dipenuhi lambakan mainan plastik, dan anak masih merengek bosan.',
    },
    ageStages: ['toddler', 'early', 'middle', 'teen'],
    urgencyNote: {
      en: 'Short-form videos and noisy toys flood dopamine cheaply, shrinking patience for slow play, reading, and conversation.',
      bm: 'Video pendek dan mainan bising membanjiri dopamin secara mudah, sehingga mengecutkan kesabaran anak untuk permainan perlahan, membaca, dan berbual.',
    },
    step1RegulateParent: {
      en: 'Avoid snatching the device mid-video. Breathe, recognize that stopping a dopamine loop hurts the child\'s brain abruptly, and give a clear transition bridge.',
      bm: 'Elakkan merampas peranti secara tiba-tiba ketika video sedang berjalan. Tarik nafas, fahami bahawa menghentikan suapan dopamin mengejut terasa perit bagi otak anak, dan berikan jambatan peralihan yang jelas.',
    },
    step2BeneathBehavior: {
      en: 'Screen meltdowns happen because fast algorithms hijack attention circuits, while excessive toys and hectic schedules leave children sensory-overloaded and unable to enter deep, restorative play.',
      bm: 'Amukan skrin berlaku kerana algoritma pantas merampas litar tumpuan otak, manakala lambakan mainan serta jadual padat menyebabkan deria anak sarat dan sukar bermain secara mendalam.',
    },
    scripts: [
      {
        ageStages: ['toddler'],
        situation: {
          en: 'Your 2-year-old screams and arches their back when a phone video ends at a restaurant or in the car.',
          bm: 'Anak berusia 2 tahun menjerit apabila video telefon ditutup di restoran atau di dalam kereta.',
        },
        insteadOf: {
          en: 'Handing the phone right back so people at nearby tables stop looking.',
          bm: 'Menyerahkan telefon semula serta-merta supaya pelanggan meja sebelah tidak memandang.',
        },
        trySaying: {
          en: 'The video went night-night. You are sad because you wanted more. Let us look out the window together for red cars or tap spoons like a drum while we wait for food.',
          bm: 'Video sudah habis dan berehat. Adik sedih sebab mahu tengok lagi. Jom kita tengok kereta merah di luar tingkap atau bermain ketuk sudu perlahan sementara makanan sampai.',
        },
        whyItWorks: {
          en: 'Validates toddler disappointment briefly and pivots immediately into real-world sensory engagement.',
          bm: 'Mengakui rasa kecewa anak kecil secara ringkas dan terus mengalihkan tumpuan kepada interaksi dunia sebenar.',
        },
      },
      {
        ageStages: ['early'],
        situation: {
          en: 'Your 5-year-old screams and begs for "just five more minutes" when screen time ends.',
          bm: 'Anak berusia 5 tahun menjerit dan merayu "lima minit lagi!" apabila masa skrin tamat.',
        },
        insteadOf: {
          en: 'Yelling, "That is it! No iPad for a week because you cannot stop crying!"',
          bm: 'Menjerit, "Sudahlah! Seminggu tidak boleh sentuh iPad sebab tidak tahu berhenti menangis!"',
        },
        trySaying: {
          en: 'Your eyes and brain really love that show, and stopping feels tough. Let\'s press pause together at the end of this scene, say goodbye to the screen, and jump straight into building our Lego bridge.',
          bm: 'Mata dan otak adik memang seronok tengok cerita itu, dan memang susah mahu berhenti. Jom kita tekan henti bersama selepas babak ini, ucap selamat tinggal pada skrin, dan terus sambung bina jambatan Lego kita.',
        },
        whyItWorks: {
          en: 'Bridges from screen to hands-on connection and avoids reactive punishments that intensify device obsession.',
          bm: 'Menyambung peralihan daripada skrin kepada aktiviti sentuhan fizikal serta mengelakkan hukuman melulu yang menambah ketagihan.',
        },
      },
      {
        ageStages: ['early', 'middle'],
        situation: {
          en: 'Your 7-year-old says "I am bored!" in a room overflowing with toys.',
          bm: 'Anak berusia 7 tahun mengeluh "Saya bosan!" di dalam bilik yang penuh dengan mainan.',
        },
        insteadOf: {
          en: 'Handing over your phone just to get 20 minutes of quiet.',
          bm: 'Menyerahkan telefon pintar anda semata-mata mahu suasana senyap selama 20 minit.',
        },
        trySaying: {
          en: 'Boredom is your brain stretching its imagination muscles. Let\'s pack half these toys away in storage so you can see clearly, or head outside with a bucket and magnifying glass for 20 minutes.',
          bm: 'Rasa bosan ialah tanda otak sedang meregangkan otot imaginasi. Jom kita simpan separuh mainan ini ke dalam kotak supaya mudah nampak, atau keluar ke halaman dengan baldi dan kanta pembesar selama 20 minit.',
        },
        whyItWorks: {
          en: 'Combines Payne\'s toy simplification with Louv\'s nature restoration and Hirsh-Pasek\'s unstructured play.',
          bm: 'Menggabungkan pengurangan lambakan mainan, terapi alam semula jadi, dan ruang permainan bebas.',
        },
      },
      {
        ageStages: ['middle', 'teen'],
        situation: {
          en: 'Family dinner or Maghrib time is fragmented by everyone checking phones.',
          bm: 'Waktu makan malam keluarga atau waktu Maghrib terganggu kerana masing-masing sibuk melihat telefon.',
        },
        insteadOf: {
          en: 'Scolding only the kids while continuing to check work WhatsApp at the table.',
          bm: 'Memarahi anak sahaja sedangkan ibu bapa terus memeriksa WhatsApp kerja di meja makan.',
        },
        trySaying: {
          en: 'Starting tonight, our charging basket by the bookshelf is for everyone\'s phones, including Father and Mother, from Maghrib until after dinner.',
          bm: 'Mulai malam ini, bakul pengecas di rak buku ialah tempat telefon semua orang, termasuk Ibu dan Ayah, dari waktu Maghrib hingga selesai makan malam.',
        },
        whyItWorks: {
          en: 'Models qudwah (leading by example) and creates shared family sacred time without hypocrisy.',
          bm: 'Menunjukkan teladan qudwah yang telus dan membina waktu berkualiti keluarga tanpa sikap berat sebelah.',
        },
      },
    ],
    sciencePerspective: {
      summary: {
        en: 'Christakis, Hirsh-Pasek, and Galinsky demonstrate that deep play, real human conversation, and focused attention grow best without fast-paced digital interruptions.',
        bm: 'Christakis, Hirsh-Pasek, dan Galinsky membuktikan permainan mendalam, perbualan manusia sebenar, dan tumpuan kukuh berkembang paling baik tanpa gangguan digital berkelajuan tinggi.',
      },
      bookNumbers: [17, 18, 19],
    },
    practicePerspective: {
      summary: {
        en: 'Kim John Payne\'s Simplicity Parenting prescribes decluttering toys, slowing schedules, and filtering screens; Richard Louv shows outdoor green time restores depleted attention.',
        bm: 'Simplicity Parenting menyarankan pengurangan mainan, penjadualan yang lebih tenang, dan penapisan skrin; Richard Louv membuktikan masa di alam terbuka memulihkan keupayaan tumpuan.',
      },
      bookNumbers: [24, 31, 35],
    },
    islamicPerspective: {
      summary: {
        en: 'Altalib and Beshir warn parents to guard the eyes, ears, and heart of the household from "plug-in drugs," replacing passive consumption with wholesome stories, family presence, and moderation.',
        bm: 'Altalib dan Beshir mengingatkan ibu bapa agar menjaga pandangan, pendengaran, dan hati keluarga daripada ketagihan skrin, lalu menggantikannya dengan kisah bermakna, kebersamaan, dan kesederhanaan.',
      },
      bookNumbers: [42, 44, 46],
    },
    longTermPrevention: [
      {
        en: 'Rotate toys in 3 boxes so only 6-8 open-ended sets sit on low shelves at a time.',
        bm: 'Gilirkan mainan dalam 3 kotak simpanan supaya hanya 6-8 set permainan terbuka tersedia pada satu masa.',
      },
      {
        en: 'Establish clear "when/where" screen rules (e.g., weekends after chores, shared living room TV only, zero autoplay shorts).',
        bm: 'Tetapkan peraturan skrin yang jelas tentang bila dan di mana (contohnya hujung minggu selepas tugasan, di ruang tamu sahaja, tanpa video pendek automatik).',
      },
      {
        en: 'Keep a basket of art supplies, audiobooks, Lego, and outdoor gear ready as easy offline defaults.',
        bm: 'Sediakan bakul peralatan melukis, buku audio, Lego, dan alat main luar sebagai pilihan mudah tanpa skrin.',
      },
    ],
  },
  {
    id: 'praise-motivation-honesty',
    title: {
      en: 'Praise, Motivation, Honesty & Perfectionism',
      bm: 'Pujian, Motivasi, Kejujuran & Takut Silap',
    },
    triggerMoment: {
      en: 'Your child tears up their drawing because it is "not perfect," lies to avoid trouble, or quits anything they cannot master immediately.',
      bm: 'Anak mengoyakkan lukisannya kerana "tidak sempurna", berbohong untuk mengelak marah, atau terus mengalah apabila sesuatu terasa susah.',
    },
    ageStages: ['early', 'middle', 'teen'],
    urgencyNote: {
      en: 'Generic "You are so smart!" praise makes kids terrified of failure and more likely to cheat or lie to protect that label.',
      bm: 'Pujian umum seperti "Adik sangat pandai!" membuat anak takut gagal dan lebih cenderung menipu demi menjaga label tersebut.',
    },
    step1RegulateParent: {
      en: 'Catch the urge to fix the drawing, lecture about honesty immediately, or rush in with empty flattery. Take a breath and get curious about their fear.',
      bm: 'Tahan diri daripada membetulkan lukisan anak, terus membebel tentang kejujuran, atau memuji secara kosong. Tarik nafas dan fahami ketakutan mereka.',
    },
    step2BeneathBehavior: {
      en: 'Perfectionism and dishonesty often grow together when children feel love or worth depends on flawless performance, high marks, or avoiding parental anger.',
      bm: 'Sikap terlalu mengejar kesempurnaan dan tabiat menyorokkan kebenaran sering berpunca apabila anak berasa kasih sayang atau nilai diri bergantung kepada prestasi sempurna atau mengelak kemarahan ibu bapa.',
    },
    scripts: [
      {
        ageStages: ['early'],
        situation: {
          en: 'Your 6-year-old proudly shows you a messy painting and waits for approval.',
          bm: 'Anak berusia 6 tahun menunjukkan lukisannya dengan bangga dan menunggu pujian anda.',
        },
        insteadOf: {
          en: 'Saying mechanically, "Good job! You are the best artist ever!"',
          bm: 'Berkata secara automatik, "Bagusnya! Adik pelukis paling hebat!"',
        },
        trySaying: {
          en: 'Look at how carefully you blended the blue and green near the sky, and you kept working on the house even when the roof looked tricky. How did you get the idea?',
          bm: 'Tengok bagaimana teliti adik campurkan warna biru dan hijau di langit, dan adik terus siapkan rumah ini walaupun bumbungnya mencabar. Macam mana adik dapat idea ini?',
        },
        whyItWorks: {
          en: 'Descriptive praise (Faber & Mazlish) + effort/process praise (NurtureShock; Brain Rules) builds intrinsic pride and grit.',
          bm: 'Pujian deskriptif pada usaha dan proses membina kebanggaan dalaman serta ketabahan menghadapi cabaran.',
        },
      },
      {
        ageStages: ['early', 'middle'],
        situation: {
          en: 'You catch your 8-year-old lying about spilling juice on the rug.',
          bm: 'Anda mendapati anak berusia 8 tahun berbohong tentang air yang tertumpah di atas permaidani.',
        },
        insteadOf: {
          en: 'Setting a trap: "Tell me the truth, did you do this?! You are a liar!"',
          bm: 'Memasang perangkap soalan: "Cakap betul-betul, adik buat kan?! Penipu!"',
        },
        trySaying: {
          en: 'I see spilled juice on the rug. Accidents happen, and you never need to be scared to tell me the truth. Let\'s grab a cloth together and clean it up.',
          bm: 'Ayah nampak air tertumpah di permaidani. Kemalangan boleh berlaku, dan adik tidak perlu takut untuk bercakap benar dengan Ayah. Jom ambil kain kita lap sama-sama.',
        },
        whyItWorks: {
          en: 'Skips interrogation traps (NurtureShock) and reinforces that honesty brings guidance, not humiliation.',
          bm: 'Mengelakkan perangkap soal siasat dan meneguhkan hakikat bahawa kejujuran membawa bimbingan, bukan penghinaan.',
        },
      },
      {
        ageStages: ['middle'],
        situation: {
          en: 'Your 11-year-old refuses to join a school recital because they might make a mistake.',
          bm: 'Anak berusia 11 tahun enggan menyertai persembahan sekolah kerana takut tersilap.',
        },
        insteadOf: {
          en: 'Saying, "Why are you so shy? You are smart, just go up there!"',
          bm: 'Berkata, "Kenapa pemalu sangat? Kamu kan pandai, naik sajalah!"',
        },
        trySaying: {
          en: 'Trying something new in front of people feels scary when you want to do well. In Islam, Allah rewards sincere effort even when we stumble. What is one small practice step we can try tonight?',
          bm: 'Mencuba perkara baharu di hadapan orang memang mendebarkan apabila kita mahu buat sehabis baik. Dalam Islam, Allah menilai usaha yang ikhlas walaupun kita tersilap. Apa satu langkah latihan kecil yang boleh kita cuba malam ini?',
        },
        whyItWorks: {
          en: 'Replaces performance anxiety with process focus (Danish Way reframing; Lahey) and spiritual sincerity (ikhlas over ego).',
          bm: 'Menggantikan kebimbangan prestasi dengan fokus proses serta keikhlasan beramal berbanding mengejar pujian semata-mata.',
        },
      },
      {
        ageStages: ['teen'],
        situation: {
          en: 'Your 15-year-old hides a poor test score or wants to drop an activity because they cannot be top-ranked immediately.',
          bm: 'Anak berusia 15 tahun menyembunyikan keputusan ujian atau mahu berhenti daripada kelab kerana takut tidak dapat tempat terbaik.',
        },
        insteadOf: {
          en: 'Lecturing, "Why did you hide this from me? Quitters never succeed!"',
          bm: 'Membebel, "Kenapa sorok daripada Ibu? Orang yang mudah mengalah tidak akan berjaya!"',
        },
        trySaying: {
          en: 'Being imperfect in front of peers feels uncomfortable at fifteen. I care far more about honesty and steady growth than instant top scores. What did you learn from trying, and what is one skill worth building next?',
          bm: 'Berasa kurang sempurna di depan rakan memang tidak selesa pada usia lima belas tahun. Ibu jauh lebih menghargai kejujuran dan kemajuan berterusan berbanding markah tertinggi serta-merta. Apa yang adik pelajari daripada cubaan ini, dan kemahiran apa yang mahu diasah seterusnya?',
        },
        whyItWorks: {
          en: 'Dismantles fear of parental judgment, rewards truthfulness, and shifts adolescent motivation from ego protection to mastery.',
          bm: 'Meredakan ketakutan terhadap penilaian ibu bapa, mengukuhkan kejujuran, dan mengalihkan motivasi remaja daripada menjaga ego kepada penguasaan kemahiran.',
        },
      },
    ],
    sciencePerspective: {
      summary: {
        en: 'NurtureShock and Brain Rules for Baby reveal that praising fixed intelligence backfires, lowering persistence and increasing lying, whereas praising strategy and effort fosters resilience.',
        bm: 'NurtureShock dan Brain Rules for Baby menunjukkan pujian terhadap kepandaian semula jadi melemahkan daya usaha dan meningkatkan risiko berbohong, manakala pujian terhadap strategi membina ketahanan diri.',
      },
      bookNumbers: [5, 12, 16, 17],
    },
    practicePerspective: {
      summary: {
        en: 'The Danish Way of Parenting emphasizes reframing setbacks realistically and prioritizing genuine inner confidence over trophy-chasing.',
        bm: 'The Danish Way of Parenting menekankan pembingkaian semula kegagalan secara realistik serta mengutamakan keyakinan dalaman berbanding mengejar piala luaran.',
      },
      bookNumbers: [23, 33, 34],
    },
    islamicPerspective: {
      summary: {
        en: 'Islam centers niyyah (sincere intention), ihsan (striving well before Allah), and sidq (truthfulness): Prophet Muhammad SAW assured parents that honesty leads to righteousness and Allah loves steady sincere effort over perfection.',
        bm: 'Islam memusatkan niat ikhlas, ihsan dalam berusaha, dan sifat benar (sidq): Rasulullah SAW menegaskan kejujuran membawa kepada kebaikan, dan Allah mencintai usaha tulus yang berterusan.',
      },
      bookNumbers: [36, 40, 47, 48],
    },
    longTermPrevention: [
      {
        en: 'Describe what you notice and ask your child how they feel about their own work instead of evaluating everything.',
        bm: 'Huraikan apa yang anda perhatikan dan tanya perasaan anak terhadap hasil kerjanya sendiri berbanding sentiasa menilai.',
      },
      {
        en: 'Praise truth-telling visibly whenever a child confesses a mistake ("It took courage to tell me that").',
        bm: 'Hargai keberanian bercakap benar setiap kali anak mengaku kesilapan tanpa rasa takut.',
      },
      {
        en: 'Share your own small daily mistakes openly at dinner so children see grown-ups learning humbly.',
        bm: 'Kongsi kesilapan kecil harian anda secara terbuka semasa makan malam supaya anak melihat orang dewasa juga terus belajar.',
      },
    ],
  },
  {
    id: 'academic-pressure-failure',
    title: {
      en: 'Academic Pressure, Mistakes & Letting Them Fail',
      bm: 'Tekanan Akademik, Kesilapan & Belajar Daripada Gagal',
    },
    triggerMoment: {
      en: 'Exam anxiety tears, endless tuition schedules, or your temptation to redo your child\'s homework so they do not get a low grade.',
      bm: 'Tangisan tekanan peperiksaan, jadual tuisyen yang terlalu padat, atau keinginan anda menyiapkan kerja sekolah anak supaya markah tidak jatuh.',
    },
    ageStages: ['early', 'middle', 'teen', 'adult'],
    urgencyNote: {
      en: 'When parents rescue every grade and forgotten assignment, children gain spotless report cards and fragile adult confidence.',
      bm: 'Apabila ibu bapa menyelamatkan setiap markah dan tugasan yang terlupa, anak mendapat keputusan cantik tetapi keyakinan diri yang rapuh apabila dewasa.',
    },
    step1RegulateParent: {
      en: 'Separate your child\'s grade from your own ego or family pride. Breathe through your anxiety about their future and remember learning is a 20-year marathon.',
      bm: 'Pisahkan markah anak daripada ego atau kebanggaan diri anda. Tenangkan kebimbangan anda tentang masa depan mereka dan ingatlah pembelajaran ialah maraton 20 tahun.',
    },
    step2BeneathBehavior: {
      en: 'Overparenting sends a hidden message: "I do not trust you to handle struggle." Conversely, unchecked academic pressure turns curiosity into anxiety, burnout, and cheating.',
      bm: 'Kawalan berlebihan menghantar mesej tersirat: "Ayah tidak percaya kamu mampu urus kesusahan." Sebaliknya, tekanan akademik keterlaluan menukar minat belajar kepada keresahan, lesu upaya, dan penipuan.',
    },
    scripts: [
      {
        ageStages: ['middle'],
        situation: {
          en: 'Your 10-year-old forgot their science workbook at home and texts or asks you to drive it to school.',
          bm: 'Anak berusia 10 tahun tertinggal buku kerja sains di rumah dan meminta anda menghantarnya ke sekolah.',
        },
        insteadOf: {
          en: 'Dropping work to rescue them while lecturing the whole car ride.',
          bm: 'Meninggalkan kerja semata-mata untuk menghantar buku sambil membebel sepanjang jalan.',
        },
        trySaying: {
          en: 'I know forgetting feels uncomfortable, and I love you enough to let you handle it with your teacher today. Tonight let\'s set up a backpack check routine by the door together.',
          bm: 'Ibu tahu rasa tidak selesa bila tertinggal buku, dan Ibu percaya kamu mampu berterus terang dengan cikgu hari ini. Malam ini kita susun rutin semak beg sekolah di tepi pintu sama-sama.',
        },
        whyItWorks: {
          en: 'Jessica Lahey\'s Gift of Failure shows natural small consequences teach executive responsibility far better than parental lecturing.',
          bm: 'Kesan semula jadi yang kecil lebih berkesan membina tanggungjawab pengurusan diri berbanding bebelan ibu bapa.',
        },
      },
      {
        ageStages: ['teen'],
        situation: {
          en: 'Your 14-year-old gets a disappointing score after studying hard and feels crushed.',
          bm: 'Anak berusia 14 tahun mendapat markah yang mengecewakan walaupun sudah belajar bersungguh-sungguh.',
        },
        insteadOf: {
          en: 'Comparing: "Look at your cousin! Why did you waste all those tuition fees?"',
          bm: 'Membandingkan: "Tengok sepupu kamu! Membazir sahaja duit tuisyen!"',
        },
        trySaying: {
          en: 'Your disappointment makes complete sense because you put real hours in. Grades measure one day\'s paper, not your intelligence or worth before Allah. When you are ready, let\'s look at study strategy, not blame.',
          bm: 'Rasa kecewa itu sangat wajar sebab adik sudah berusaha bersungguh-sungguh. Markah hanya mengukur satu kertas peperiksaan, bukan nilai akal atau harga diri di sisi Allah. Bila sudah reda, kita semak semula strategi belajar, bukan mencari salah.',
        },
        whyItWorks: {
          en: 'De-escalates toxic comparison, protects mental health (Stixrud & Johnson), and turns failure into diagnostic feedback.',
          bm: 'Mengelakkan perbandingan yang merosakkan, menjaga kesihatan mental remaja, dan menukar kegagalan kepada maklum balas pembelajaran.',
        },
      },
      {
        ageStages: ['early'],
        situation: {
          en: 'A parent feels pressured by Malaysian peer chatter to enroll a 5-year-old in three extra enrichment classes.',
          bm: 'Ibu bapa berasa tertekan dengan perbualan rakan sebaya untuk mendaftarkan anak 5 tahun ke tiga kelas tambahan.',
        },
        insteadOf: {
          en: 'Overbooking the child\'s evenings out of fear of "falling behind" (kiasu pressure).',
          bm: 'Memenuhkan jadual malam anak kerana takut ketinggalan berbanding anak orang lain.',
        },
        trySaying: {
          en: 'To your spouse: "Research shows early play, conversation, sleep, and unhurried curiosity build stronger 12-year-old thinkers than rushed worksheets at age five. Let\'s keep afternoons open for play and Quran storytelling."',
          bm: 'Kepada pasangan: "Kajian membuktikan masa bermain, perbualan, tidur cukup, dan rasa ingin tahu tanpa tergesa-gesa membina pemikir yang lebih kuat pada usia 12 tahun berbanding lembaran kerja pada usia lima tahun. Jom biarkan waktu petang untuk bermain dan bercerita."',
        },
        whyItWorks: {
          en: 'Grounds decisions in Gopnik\'s Gardener model and Hirsh-Pasek\'s developmental science rather than herd anxiety.',
          bm: 'Berpijak pada sains perkembangan dan model tukang kebun berbanding mengikut kebimbangan orang ramai.',
        },
      },
      {
        ageStages: ['adult'],
        situation: {
          en: 'Your 20-year-old university student fails a module or misses an application deadline and panics.',
          bm: 'Anak berusia 20 tahun di universiti gagal satu subjek atau terlepas tarikh tutup permohonan dan berasa panik.',
        },
        insteadOf: {
          en: 'Calling the university lecturer yourself or saying, "You ruined everything! Why did you not listen to me?"',
          bm: 'Menelefon pensyarah sendiri atau berkata, "Kamu rosakkan semuanya! Kenapa tidak dengar cakap Ayah?"',
        },
        trySaying: {
          en: 'That hurts, and I know you are stressed. You are an adult now and I trust you to handle this with your academic advisor. Would you like to brainstorm your next steps together once you catch your breath?',
          bm: 'Memang perit rasanya, dan Ayah tahu kamu tertekan. Kamu sudah dewasa dan Ayah percaya kamu mampu menguruskan hal ini dengan penasihat akademik kamu. Mahu kita bincang langkah seterusnya bersama apabila kamu sudah bertenang?',
        },
        whyItWorks: {
          en: 'Refuses snowplow rescuing (Lythcott-Haims) while offering calm adult consultant support.',
          bm: 'Mengelak sikap menyelamatkan secara berlebihan sambil kekal menjadi penasihat yang tenang buat anak dewasa.',
        },
      },
    ],
    sciencePerspective: {
      summary: {
        en: 'William Stixrud (The Self-Driven Child), Alison Gopnik (The Gardener and the Carpenter), and Hirsh-Pasek show autonomy, low chronic stress, and intrinsic curiosity outperform micromanaged drilling.',
        bm: 'The Self-Driven Child, The Gardener and the Carpenter, dan kajian Hirsh-Pasek membuktikan kebebasan terpimpin, stres rendah, dan minat dalaman jauh mengatasi latih tubi yang dikawal ketat.',
      },
      bookNumbers: [14, 15, 18, 19],
    },
    practicePerspective: {
      summary: {
        en: 'Jessica Lahey (The Gift of Failure) and Julie Lythcott-Haims (How to Raise an Adult) prove stepping back from homework and grades builds competence, grit, and real adulthood readiness.',
        bm: 'The Gift of Failure dan How to Raise an Adult membuktikan tindakan berundur daripada mengawal kerja rumah membina kecekapan, ketabahan, dan kesediaan hidup dewasa.',
      },
      bookNumbers: [33, 34],
    },
    islamicPerspective: {
      summary: {
        en: 'Imam al-Ghazali (Ayyuhal Walad) teaches that knowledge (ilm) is meant to illuminate character and service, not vanity or status; parents entrust outcomes (tawakkul) to Allah after sincere effort.',
        bm: 'Imam al-Ghazali dalam Ayyuhal Walad mengingatkan bahawa ilmu bertujuan menyinari akhlak dan khidmat, bukan keangkuhan atau status; ibu bapa bertawakal kepada Allah selepas usaha yang jujur.',
      },
      bookNumbers: [39, 44, 47],
    },
    longTermPrevention: [
      {
        en: 'Shift from "Did you finish your homework?" to "What did you find interesting or puzzling in class today?"',
        bm: 'Tukar soalan daripada "Sudah siap kerja sekolah?" kepada "Apa perkara menarik atau mengelirukan di sekolah hari ini?"',
      },
      {
        en: 'Keep at least two unscheduled afternoons per week free from classes so kids can read, rest, and play outside.',
        bm: 'Kosongkan sekurang-kurangnya dua petang setiap minggu tanpa kelas tambahan supaya anak boleh berehat dan bermain di luar.',
      },
      {
        en: 'Let children manage their own school bags, emails to teachers (from upper primary/secondary), and exam revision checklists.',
        bm: 'Latih anak mengurus beg sekolah sendiri, berkomunikasi dengan guru mengikut tahap usia, dan menyusun jadual ulang kaji.',
      },
    ],
  },
  {
    id: 'repairing-after-losing-temper',
    title: {
      en: 'Repairing After You Lose Your Temper',
      bm: 'Membaik Pulih Selepas Hilang Sabar',
    },
    triggerMoment: {
      en: 'You yelled, slammed something, or said hurtful words, and now your child looks scared, shut down, or tearful.',
      bm: 'Anda sudah menjerit, menghempas barang, atau terlepas kata yang menyakitkan, dan anak kelihatan takut, senyap, atau menangis.',
    },
    ageStages: ['toddler', 'early', 'middle', 'teen', 'adult'],
    urgencyNote: {
      en: 'Ruptures happen in every human home. It is never the rupture alone that wounds deepest; it is leaving the rupture unrepaired.',
      bm: 'Ketegangan pasti berlaku dalam setiap rumah tangga, lebih-lebih lagi apabila kita keletihan. Niat kita sebagai ibu dan ayah selalunya benar, namun kebenaran mudah tewas apabila kesabaran telah kering; bukan kekhilafan itu semata-mata yang paling melukai, tetapi membiarkan luka itu tanpa pembaikan.',
    },
    step1RegulateParent: {
      en: 'Pause immediately once you notice you have lost control. Step into the bathroom or drink a glass of water, recite Istighfar and "A\'udhu billahi minash-shaytanir-rajim," and settle your pulse before approaching your child.',
      bm: 'Berhenti serta-merta sebaik menyedari anda sudah hilang kawalan. Ambil wuduk atau minum segelas air, beristighfar, dan tenangkan degupan jantung sebelum mendekati anak.',
    },
    step2BeneathBehavior: {
      en: 'Often our disproportionate explosion is Siegel\'s "shark music" from our own childhood wounds, exhaustion, or marital stress. Owning that without blaming the child restores their emotional safety.',
      bm: 'Sering kali kemarahan melampau berpunca daripada luka lama zaman kanak-kanak sendiri, keletihan, atau tekanan hidup. Mengakui hal ini tanpa menyalahkan anak memulihkan rasa selamat mereka.',
    },
    scripts: [
      {
        ageStages: ['toddler'],
        situation: {
          en: 'You snapped loudly at your 2-year-old for pulling books off the shelf, and they burst into startled tears.',
          bm: 'Anda tertengking anak berusia 2 tahun kerana menarik buku dari rak, lalu dia menangis terkejut.',
        },
        insteadOf: {
          en: 'Ignoring their tears or saying, "Good, now you know not to touch my things!"',
          bm: 'Membiarkan tangisannya atau berkata, "Padan muka, lain kali jangan sentuh barang!"',
        },
        trySaying: {
          en: '(Kneel down softly with open arms): "My voice got too loud and scared you. I am sorry, sayang. You are safe with me. Books stay on the shelf; let us put them back together."',
          bm: '(Melutut lembut sambil mendepakan tangan): "Suara Ibu terlalu kuat tadi sampai buat adik terkejut. Maafkan Ibu ya, sayang. Adik selamat dengan Ibu. Buku tempatnya di rak; jom kita susun balik sama-sama."',
        },
        whyItWorks: {
          en: 'Toddlers need immediate physical reassurance and simple words so loud parental anger never lingers as fear.',
          bm: 'Anak kecil perlukan dakapan segera dan ayat mudah agar suara keras ibu bapa tidak meninggalkan rasa takut.',
        },
      },
      {
        ageStages: ['early', 'middle'],
        situation: {
          en: '15 minutes after you yelled at your 6-year-old for spilling milk on a clean floor.',
          bm: '15 minit selepas anda menjerit kepada anak berusia 6 tahun kerana menumpahkan susu di lantai bersih.',
        },
        insteadOf: {
          en: 'Pretending nothing happened or saying, "Look what you made me do!"',
          bm: 'Berpura-pura tiada apa berlaku atau berkata, "Tengok apa adik buat sampai Ibu marah!"',
        },
        trySaying: {
          en: 'Earlier I yelled at you when the milk spilled, and my loud voice scared you. I am truly sorry. My frustration was mine to handle, not yours to carry. It is okay to feel upset with me. Can I give you a hug when you are ready?',
          bm: 'Tadi Ibu menjerit bila susu tumpah, dan suara kuat Ibu menakutkan adik. Ibu betul-betul minta maaf. Rasa penat itu tanggungjawab Ibu untuk kawal, bukan salah adik. Tidak mengapa kalau adik masih sedih. Boleh Ibu peluk bila adik sudah sedia?',
        },
        whyItWorks: {
          en: 'Takes 100% adult responsibility (Perry; Siegel & Hartzell) without shifting blame ("sorry, BUT you..."), repairing attachment security.',
          bm: 'Mengambil 100% tanggungjawab sebagai orang dewasa tanpa meletakkan syarat "maaf, TETAPI..." dan memulihkan keselamatan ikatan kasih.',
        },
      },
      {
        ageStages: ['teen'],
        situation: {
          en: 'You snapped unfairly at your teenager in front of siblings or guests.',
          bm: 'Anda memarahi anak remaja secara tidak adil di hadapan adik-beradik atau tetamu.',
        },
        insteadOf: {
          en: 'Refusing to apologize because "parents cannot lose face in front of children."',
          bm: 'Enggan memohon maaf kerana beranggapan "ibu bapa tidak boleh jatuh air muka di hadapan anak."',
        },
        trySaying: {
          en: 'I embarrassed you earlier in front of everyone and spoke harshly. You deserved respect and a private conversation. I am sorry. I want to listen to how that felt for you.',
          bm: 'Ayah memalukan kamu tadi di depan semua orang dan bercakap kasar. Kamu layak mendapat penghormatan dan teguran secara berdua. Ayah minta maaf, dan Ayah mahu dengar apa yang kamu rasa.',
        },
        whyItWorks: {
          en: 'Humble repair earns far deeper respect (haybah) than false infallibility ever could.',
          bm: 'Permohonan maaf yang tulus membina rasa hormat jauh lebih mendalam berbanding ego yang berpura-pura sentiasa betul.',
        },
      },
      {
        ageStages: ['adult'],
        situation: {
          en: 'You spoke sharply or criticized your adult child unfairly during a family visit or phone call.',
          bm: 'Anda terlepas kata tajam atau mengkritik anak dewasa secara tidak adil semasa kunjungan keluarga atau panggilan telefon.',
        },
        insteadOf: {
          en: 'Expecting them to swallow it because "I am still your parent and I know best."',
          bm: 'Mengharapkan mereka diam sahaja kerana beranggapan "aku tetap ibu bapa kamu."',
        },
        trySaying: {
          en: 'I replayed our conversation earlier, and my tone was harsh and critical. You deserve warmth and respect as an adult. I am truly sorry; I value our relationship more than winning a point.',
          bm: 'Ibu terfikir semula perbualan kita tadi, nada suara Ibu terlalu keras dan mengkritik. Kamu layak dihormati dengan mesra sebagai orang dewasa. Ibu betul-betul minta maaf; Ibu lebih menghargai hubungan kita berbanding menang hujah.',
        },
        whyItWorks: {
          en: 'Preserves mutual respect and birr al-walidayn out of genuine love rather than silent resentment (Perry; Siegel & Hartzell).',
          bm: 'Memelihara hormat timbal balik dan hubungan kasih sayang tulen tanpa membiarkan rasa jauh hati membarah.',
        },
      },
      {
        ageStages: ['toddler', 'early', 'middle', 'teen', 'adult'],
        situation: {
          en: 'Repairing with yourself after an exhausting day so guilt does not turn into more reactivity.',
          bm: 'Memujuk diri sendiri selepas hari yang meletihkan supaya rasa bersalah tidak bertukar menjadi marah berulang.',
        },
        insteadOf: {
          en: 'Spiraling into shame: "I am a terrible parent and ruining my kids."',
          bm: 'Tenggelam dalam rasa bersalah: "Saya ibu bapa yang gagal dan merosakkan anak."',
        },
        trySaying: {
          en: 'To your spouse or journal: "I hit my limit today and yelled. I repaired with my child, asked Allah for mercy and strength, and tomorrow I need a 20-minute break right after work before dinner prep."',
          bm: 'Kepada pasangan atau catatan diri: "Saya sudah sampai batas keletihan hari ini lalu menjerit. Saya sudah berbaik dengan anak, beristighfar memohon kekuatan Allah, dan esok saya perlukan rehat 20 minit selepas balik kerja sebelum masak."',
        },
        whyItWorks: {
          en: 'Turns toxic parental guilt into structural self-care and tawbah (repentance plus concrete change).',
          bm: 'Menukar rasa bersalah yang melemahkan kepada penjagaan diri yang nyata dan taubat yang disertai perubahan praktikal.',
        },
      },
    ],
    sciencePerspective: {
      summary: {
        en: 'Siegel & Hartzell (Parenting from the Inside Out) and Siegel & Bryson (The Power of Showing Up) prove repair after rupture builds earned security and teaches kids how healthy relationships mend.',
        bm: 'Parenting from the Inside Out dan The Power of Showing Up membuktikan pembaikan selepas ketegangan membina ikatan kasih yang selamat dan mengajar anak cara sebenar memulihkan hubungan.',
      },
      bookNumbers: [3, 4, 20],
    },
    practicePerspective: {
      summary: {
        en: 'Philippa Perry (The Book You Wish Your Parents Had Read) and Hunter Clarke-Fields stress that apologizing sincerely without excuses breaks generational cycles of silence and shame.',
        bm: 'Philippa Perry dan Hunter Clarke-Fields menekankan bahawa permohonan maaf yang tulus tanpa alasan memutuskan kitaran luka generasi.',
      },
      bookNumbers: [25, 26, 27],
    },
    islamicPerspective: {
      summary: {
        en: 'Hadith instructs the angry person to sit, lie down, or make wudhu, and Prophetic mercy welcomes instant return through istighfar and gentle reconciliation (islah) rather than stubborn pride.',
        bm: 'Hadis mengajar orang yang marah supaya duduk, berbaring, atau berwuduk, manakala akhlak Nabawi mengutamakan istighfar dan berbaik semula berbanding mempertahankan ego.',
      },
      bookNumbers: [38, 40, 48],
    },
    longTermPrevention: [
      {
        en: 'Learn your personal "early warning signs" (tight shoulders, clenched jaw, rising heat) and call a parent time-out early.',
        bm: 'Kenali tanda awal kemarahan diri (bahu tegang, rahang diketap, suara mula tinggi) dan ambil jeda bertenang lebih awal.',
      },
      {
        en: 'Use a co-parent code word ("Tap me in") when one parent is losing patience so the other takes over smoothly.',
        bm: 'Wujudkan kata isyarat pasangan ("Tolong ganti sekejap") apabila seorang hampir hilang sabar supaya pasangan dapat mengambil alih dengan lancar.',
      },
      {
        en: 'Reflect on your own childhood triggers using Parenting from the Inside Out prompts so past pain stops driving present reactions.',
        bm: 'Muhasabah pencetus emosi zaman kecil anda supaya luka silam tidak mengawal tindak balas hari ini.',
      },
    ],
  },
  {
    id: 'salah-quran-adab',
    title: {
      en: 'Building Salah, Quran & Adab Without Coercion',
      bm: 'Membina Solat, Al-Quran & Adab Tanpa Paksaan Keras',
    },
    triggerMoment: {
      en: 'Kids groan when called for prayer, rush through Quran recitation like a chore, or associate religion only with rules and scolding.',
      bm: 'Anak mengeluh apabila dipanggil solat, membaca al-Quran secara terburu-buru seperti beban, atau mengaitkan agama dengan marah dan larangan semata-mata.',
    },
    ageStages: ['toddler', 'early', 'middle', 'teen'],
    urgencyNote: {
      en: 'Fear can force mechanical bending up and down, but only love, beauty, and steady presence build lifelong prayer in the heart.',
      bm: 'Ketakutan boleh memaksa gerakan fizikal, tetapi hanya kasih sayang, keindahan suasana, dan teladan yang istiqamah membina solat dalam hati sepanjang hayat.',
    },
    step1RegulateParent: {
      en: 'Check your tone when adzan sounds. If prayer call triggers yelling ("STOP EVERYTHING AND PRAY NOW!"), your child\'s nervous system pairs salah with threat instead of serenity.',
      bm: 'Semak nada suara anda apabila azan berkumandang. Jika panggilan solat sering diiringi jeritan, sistem saraf anak akan mengaitkan solat dengan ancaman dan bukan ketenangan.',
    },
    step2BeneathBehavior: {
      en: 'Resistance usually stems from abrupt transitions, feeling disconnected from the meaning of prayer, or heavy adult anxiety disguised as religious urgency.',
      bm: 'Penolakan lazimnya berpunca daripada peralihan aktiviti yang mengejut, tidak merasai makna di sebalik ibadah, atau keresahan ibu bapa yang bertopengkan ketegasan agama.',
    },
    scripts: [
      {
        ageStages: ['toddler'],
        situation: {
          en: 'Your 2-year-old climbs onto your back during sujud or wanders away during short dua time.',
          bm: 'Anak berusia 2 tahun memanjat belakang anda ketika sujud atau berjalan ke sana sini semasa doa ringkas.',
        },
        insteadOf: {
          en: 'Hissing angrily or scolding them right after salam for disturbing your prayer.',
          bm: 'Mengherdik dengan marah sebaik memberi salam kerana menganggap dia mengganggu solat.',
        },
        trySaying: {
          en: 'Smile warmly and draw them into your lap after salam: "You stayed close while I prayed to Allah! Come say Amin and Alhamdulillah with me."',
          bm: 'Senyum mesra dan dakap anak selepas salam: "Sayang teman Ibu solat tadi ya! Jom sebut Amin dan Alhamdulillah sama-sama."',
        },
        whyItWorks: {
          en: 'Follows Prophetic warmth with al-Hasan, al-Husayn, and Umamah so toddlers associate prayer mats with safety and love.',
          bm: 'Meneladani kemesraan Nabi SAW bersama al-Hasan, al-Husayn, dan Umamah agar anak kecil mengaitkan sejadah dengan kasih sayang.',
        },
      },
      {
        ageStages: ['early', 'middle'],
        situation: {
          en: 'Your 7-year-old complains "I do not want to stop playing for Maghrib!"',
          bm: 'Anak berusia 7 tahun merungut "Saya tidak mahu berhenti bermain untuk Maghrib!"',
        },
        insteadOf: {
          en: 'Threatening, "Shaitan is controlling you! Go pray before Father gets the cane!"',
          bm: 'Mengugut, "Syaitan sudah kawal kamu! Pergi solat sebelum Ayah ambil rotan!"',
        },
        trySaying: {
          en: 'Leaving Lego right in the middle is tough. Let\'s put a safe "under construction" sign on your tower, make wudhu side by side, and thank Allah together for today before you return to it.',
          bm: 'Memang rasa berat mahu tinggalkan Lego di tengah jalan. Jom letak tanda "sedang dibina" di menara adik, kita ambil wuduk sama-sama, dan bersyukur kepada Allah dalam solat sebelum adik sambung semula.',
        },
        whyItWorks: {
          en: 'Honors the child\'s play dignity while warmly inviting them into sacred rhythm (Suwayd; Alshugairi).',
          bm: 'Menghormati dunia permainan anak sambil menjemput mereka ke dalam ritma ibadah dengan mesra.',
        },
      },
      {
        ageStages: ['middle'],
        situation: {
          en: 'Your 9-year-old rushes through prayers in 45 seconds or fakes wudhu.',
          bm: 'Anak berusia 9 tahun menunaikan solat terlalu laju dalam 45 saat atau berpura-pura mengambil wuduk.',
        },
        insteadOf: {
          en: 'Shaming them: "Allah will not accept your prayer! Do it again five times!"',
          bm: 'Memalukan: "Allah tidak terima solat macam itu! Ulang semula lima kali!"',
        },
        trySaying: {
          en: 'I noticed prayer felt rushed today. Sometimes we rush when we feel tired or want to get back to something. Today let\'s pray two rakaat together slowly and see how calm our hearts feel during sujud.',
          bm: 'Ibu perasan solat tadi agak tergesa-gesa. Kadang-kadang kita laju bila penat atau teringat perkara lain. Hari ini jom kita solat berdua perlahan-lahan dan rasa ketenangan ketika sujud.',
        },
        whyItWorks: {
          en: 'Avoids pushing kids into hiding or resentment (Al-Majeed; Ghazali), cultivating khushu through shared modeling.',
          bm: 'Mengelakkan anak menyembunyikan ibadah atau membenci teguran, sebaliknya memupuk khusyuk melalui contoh bersama.',
        },
      },
      {
        ageStages: ['early', 'middle'],
        situation: {
          en: 'Making daily Quran time warm instead of stressful rote correction.',
          bm: 'Menjadikan masa al-Quran harian hangat dan menggembirakan berbanding semakan yang menegangkan.',
        },
        insteadOf: {
          en: 'Sighing loudly at every tajwid slip: "Why do you keep forgetting this line?!"',
          bm: 'Mengeluh kuat setiap kali tersilap bacaan: "Kenapa asyik lupa baris yang sama sahaja?!"',
        },
        trySaying: {
          en: 'You kept trying even on that tricky word, and every letter you read earns reward from Allah. Let\'s listen to the meaning of this short ayah together before bed.',
          bm: 'Adik terus mencuba walaupun perkataan itu mencabar, dan setiap huruf yang dibaca ada ganjaran di sisi Allah. Jom kita dengar maksud satu ayat pendek ini sama-sama sebelum tidur.',
        },
        whyItWorks: {
          en: 'Aligns with Prophetic encouragement for those who struggle while reading Quran and connects sound to living meaning.',
          bm: 'Selari dengan galakan Nabi SAW bagi mereka yang bersusah payah membaca al-Quran serta menghubungkan bacaan dengan makna kehidupan.',
        },
      },
      {
        ageStages: ['teen'],
        situation: {
          en: 'Your 15-year-old struggles to get up for Subuh or says salah feels like a robotic routine.',
          bm: 'Anak berusia 15 tahun sukar bangun Subuh atau meluahkan solat terasa seperti rutin kosong.',
        },
        insteadOf: {
          en: 'Shaming them, "You are almost an adult and still lazy to pray? Do you have no fear of Allah?"',
          bm: 'Memarahi mereka, "Sudah besar pun masih malas solat? Tidak takut Allah ke?"',
        },
        trySaying: {
          en: 'Thank you for telling me honestly when prayer feels dry. Let us check two practical things together: bedtime sleep hours for Subuh, and picking one short dua or surah meaning that speaks directly to what you are going through right now.',
          bm: 'Terima kasih sebab berterus terang bila solat terasa hambar. Jom kita semak dua perkara praktikal bersama: waktu tidur malam supaya mudah bangun Subuh, dan pilih satu maksud surah atau doa yang dekat dengan ujian kamu sekarang.',
        },
        whyItWorks: {
          en: 'Replaces guilt with sincere mentorship (Beshir & Beshir; Stixrud), helping teens build personal yaqin and ownership.',
          bm: 'Menggantikan rasa bersalah dengan bimbingan jujur, membantu remaja membina keyakinan peribadi dan hubungan hidup dengan Allah.',
        },
      },
    ],
    sciencePerspective: {
      summary: {
        en: 'Neuroception (Delahooke) and Self-Determination Theory (Stixrud) show human habits stick when paired with safety, autonomy, and belonging rather than coercion.',
        bm: 'Sains saraf dan teori motivasi dalaman membuktikan tabiat jangka panjang melekat apabila digandingkan dengan rasa selamat, pilihan bermaruah, dan hubungan kasih sayang berbanding paksaan.',
      },
      bookNumbers: [3, 11, 14, 20],
    },
    practicePerspective: {
      summary: {
        en: 'Simplicity Parenting and Hunt, Gather, Parent highlight daily family rituals and calm shared participation: children adopt what the family joyfully practices together.',
        bm: 'Simplicity Parenting dan Hunt, Gather, Parent menekankan ritual harian dan penyertaan bersama: anak meneladani amalan yang dilakukan seisi keluarga dengan gembira.',
      },
      bookNumbers: [21, 24, 26],
    },
    islamicPerspective: {
      summary: {
        en: 'Ulwan\'s Tarbiyatul Aulad, Suwayd\'s Prophetic Parenting, and Ghazali\'s Riyadat al-Nafs teach gradual habit building (7-10 years), loving Allah before fear, and leading by lived qudwah.',
        bm: 'Tarbiyatul Aulad, Didikan Nabawi, dan Riyadat al-Nafs mengajar pembiasaan bertahap (7-10 tahun), menanam cinta Allah sebelum takut, dan membimbing melalui teladan hidup.',
      },
      bookNumbers: [36, 38, 40, 46],
    },
    longTermPrevention: [
      {
        en: 'Pray Maghrib or Isyak together as a family jamaah whenever home, keeping surahs child-friendly and warm.',
        bm: 'Solat Maghrib atau Isyak berjemaah sekeluarga apabila berada di rumah dengan bacaan surah yang sesuai dan suasana mesra.',
      },
      {
        en: 'Pair Friday (Jumuah), Ramadan, and Eid with joyful sensory traditions (special breakfast, charity box, family stories).',
        bm: 'Hiasi hari Jumaat, Ramadan, dan Aidilfitri dengan tradisi keluarga yang indah seperti sarapan istimewa, tabung sedekah, dan kisah teladan.',
      },
      {
        en: 'Let children see you turning to dua and salah calmly when stressed, so faith looks like refuge rather than a checklist.',
        bm: 'Biarkan anak melihat anda sendiri kembali kepada doa dan solat ketika diuji supaya agama dirasai sebagai tempat berteduh, bukan sekadar senarai tugasan.',
      },
    ],
  },
  {
    id: 'muslim-identity-peer-culture',
    title: {
      en: 'Muslim Identity, Peer Culture & Moral Courage',
      bm: 'Identiti Muslim, Budaya Rakan & Keberanian Moral',
    },
    triggerMoment: {
      en: 'Your pre-teen or teen feels embarrassed to pray at the mall, wants to follow questionable peer trends, or asks why Muslim boundaries matter.',
      bm: 'Anak praremaja atau remaja berasa malu untuk solat di pusat beli-belah, mahu mengikut trend rakan yang meragukan, atau mempersoalkan batas nilai Islam.',
    },
    ageStages: ['middle', 'teen', 'adult'],
    urgencyNote: {
      en: 'Isolation breeds secrecy, and blind assimilation erodes conviction. Raise confident Muslims who engage society with wisdom and backbone.',
      bm: 'Pengasingan melahirkan kerahsiaan, manakala penyerapan tanpa tapisan menghakis pegangan. Didik Muslim berkeyakinan yang menyumbang kepada masyarakat dengan prinsip teguh.',
    },
    step1RegulateParent: {
      en: 'Stay calm and welcoming whenever your child brings a hard cultural question. If you react with shock or outrage, they will simply stop asking you and ask TikTok or peers instead.',
      bm: 'Kekal tenang dan terbuka setiap kali anak membawa persoalan budaya yang sukar. Jika anda melatah terkejut atau marah, mereka hanya akan berhenti bertanya kepada anda dan beralih kepada TikTok atau rakan.',
    },
    step2BeneathBehavior: {
      en: 'Pre-teens and teens are wired to crave peer belonging intensely. Standing apart feels terrifying unless their Islamic identity feels meaningful, dignified, and socially supported at home and among good friends.',
      bm: 'Praremaja dan remaja sangat mendambakan penerimaan rakan sebaya. Berdiri berbeza terasa menakutkan melainkan identiti Muslim mereka dirasai bermakna, bermaruah, dan disokong oleh keluarga serta sahabat baik.',
    },
    scripts: [
      {
        ageStages: ['teen'],
        situation: {
          en: 'Your 13-year-old daughter feels awkward wearing hijab or modest clothes around trendy school friends.',
          bm: 'Anak perempuan berusia 13 tahun berasa kekok memakai hijab atau pakaian sopan dalam kalangan rakan sekolah yang bergaya.',
        },
        insteadOf: {
          en: 'Lecturing, "Do not care what people think! Fashion is from shaitan!"',
          bm: 'Membebel, "Jangan peduli apa orang kata! Fesyen semua itu melalaikan!"',
        },
        trySaying: {
          en: 'Wanting to fit in with friends is completely human, especially at thirteen. Let\'s talk about what modesty means as dignity and freedom from being judged as an object, and let\'s find clean styles you genuinely feel confident wearing.',
          bm: 'Keinginan untuk diterima rakan sangat manusiawi, lebih-lebih lagi pada usia tiga belas tahun. Jom kita bincang makna aurat dan haya sebagai maruah serta kebebasan daripada dinilai secara luaran, dan mari pilih gaya sopan yang membuatkan adik rasa yakin.',
        },
        whyItWorks: {
          en: 'Echoes Ali al-Tantawi\'s Ya Binti and Beshir & Beshir: honors developmental belonging while framing modesty as strength and self-respect.',
          bm: 'Selari dengan pesanan Ali al-Tantawi dan Beshir: menghormati keperluan penerimaan sebaya sambil membingkaikan kesopanan sebagai kekuatan dan harga diri.',
        },
      },
      {
        ageStages: ['teen'],
        situation: {
          en: 'Your teen is invited to a late-night hangout where alcohol, vaping, or unchaperoned mixing may happen.',
          bm: 'Anak remaja diajak ke lepak lewat malam yang berisiko melibatkan vape, alkohol, atau pergaulan bebas.',
        },
        insteadOf: {
          en: 'Saying, "If you go, do not come home!" without giving them an exit script.',
          bm: 'Berkata, "Kalau pergi juga, jangan balik rumah!" tanpa memberi jalan keluar yang menyelamatkan maruah.',
        },
        trySaying: {
          en: 'You know our family boundary on late unchaperoned outings. Anytime you ever feel pressured or uncomfortable, text me the letter "X" and I will call immediately as the strict parent excuse and pick you up no questions asked.',
          bm: 'Adik tahu sempadan keluarga kita tentang keluar lewat malam tanpa pengawasan. Bila-bila masa adik rasa tertekan atau tidak selesa, mesej sahaja huruf "X" dan Ayah akan terus telefon menjadi alasan tegas serta datang jemput tanpa banyak soal.',
        },
        whyItWorks: {
          en: 'Gives teens a practical face-saving safety net so moral courage never leaves them stranded.',
          bm: 'Memberi remaja pelan kecemasan yang menjaga air muka mereka agar keberanian moral sentiasa disokong.',
        },
      },
      {
        ageStages: ['middle'],
        situation: {
          en: 'Your 12-year-old asks why Muslims avoid certain viral challenges or music trends everyone else likes.',
          bm: 'Anak berusia 12 tahun bertanya mengapa Muslim mengelak cabaran tular atau trend tertentu yang digemari ramai.',
        },
        insteadOf: {
          en: 'Answering, "Because it is haram, end of discussion."',
          bm: 'Menjawab, "Sebab haram, titik."',
        },
        trySaying: {
          en: 'That is a fair question. Islam asks us to protect what enters our hearts and whether our choices respect human dignity. Let\'s look at this trend together and see what values it actually promotes.',
          bm: 'Soalan yang bagus. Islam mengajar kita menjaga apa yang masuk ke dalam hati dan menilai sama ada sesuatu pilihan itu memuliakan maruah manusia. Jom kita tengok trend ini sama-sama dan nilai mesej sebenar di sebaliknya.',
        },
        whyItWorks: {
          en: 'Builds critical thinking (Galinsky) and internal moral discernment rather than brittle blind obedience.',
          bm: 'Membina pemikiran kritis dan pertimbangan moral dalaman berbanding kepatuhan rapuh tanpa faham.',
        },
      },
      {
        ageStages: ['adult'],
        situation: {
          en: 'Your 20-year-old university student or young professional asks how to navigate workplace gatherings or campus peer pressure.',
          bm: 'Anak dewasa berusia 20 tahun di kampus atau tempat kerja bertanya cara mengurus majlis sosial atau tekanan rakan sekerja.',
        },
        insteadOf: {
          en: 'Ordering, "Avoid non-Muslims and never attend any work dinner!"',
          bm: 'Mengarah, "Jauhi semua majlis kerja dan jangan bercampur dengan orang lain!"',
        },
        trySaying: {
          en: 'You can be warm, collegial, and confident without compromising your values. Offer to help organize halal-friendly team lunches or arrive early with clear boundaries. How would you like to handle this one?',
          bm: 'Kamu boleh kekal mesra dan profesional tanpa menggadaikan prinsip diri. Boleh cadangkan tempat makan halal untuk pasukan atau hadir awal dengan sempadan jelas. Bagaimana cara yang kamu rasa paling selesa untuk kendalikan situasi ini?',
        },
        whyItWorks: {
          en: 'Equips emerging adults with principled social confidence (Beshir; Altalib) while trusting their adult judgment.',
          bm: 'Membekalkan anak dewasa muda keyakinan sosial berprinsip sambil mempercayai pertimbangan matang mereka.',
        },
      },
    ],
    sciencePerspective: {
      summary: {
        en: 'Galinsky (Mind in the Making) highlights critical thinking and perspective taking, while Stixrud & Johnson show teens internalize values when given respectful reasoning and agency.',
        bm: 'Mind in the Making menekankan pemikiran kritis dan keupayaan melihat perspektif lain, manakala Stixrud menunjukkan remaja menghayati nilai apabila diberi penjelasan berhemah dan ruang memilih.',
      },
      bookNumbers: [9, 14, 17],
    },
    practicePerspective: {
      summary: {
        en: 'Julie Lythcott-Haims and Jessica Joelle Alexander show identity confidence grows when parents model authenticity and allow young people to navigate real social dilemmas with support.',
        bm: 'How to Raise an Adult dan The Danish Way menunjukkan keyakinan identiti terbina apabila ibu bapa jujur dan membimbing anak mengemudi dilema sosial sebenar dengan sokongan.',
      },
      bookNumbers: [23, 33, 34],
    },
    islamicPerspective: {
      summary: {
        en: 'Ekram & Mohamed Rida Beshir (Meeting the Challenge; Muslim Teens), Hesham Al-Awadi (Children Around the Prophet), and Ali al-Tantawi champion rooted yet engaged Muslim youth who take pride in their faith.',
        bm: 'Karya keluarga Beshir, Hesham Al-Awadi, dan Ali al-Tantawi membentuk remaja Muslim yang berakar teguh pada iman namun yakin bergaul serta menyumbang secara positif dalam masyarakat.',
      },
      bookNumbers: [39, 42, 43, 50],
    },
    longTermPrevention: [
      {
        en: 'Cultivate righteous peer circles intentionally through youth halaqahs, sports clubs, volunteer projects, and welcoming friends to your home.',
        bm: 'Bina lingkungan sahabat yang baik secara sedar melalui usrah remaja, kelab sukan, projek sukarela, dan mengalu-alukan kawan anak ke rumah.',
      },
      {
        en: 'Discuss real news, media, and social trends warmly at the dinner table without preachy panic.',
        bm: 'Bincangkan isu semasa, media, dan trend sosial secara santai di meja makan tanpa nada panik.',
      },
      {
        en: 'Share stories of young companions (Usamah ibn Zayd, Asma bint Abi Bakr, Zayd ibn Thabit) who carried responsibility with courage.',
        bm: 'Kongsi kisah sahabat muda seperti Usamah bin Zaid, Asma binti Abi Bakr, dan Zaid bin Thabit yang memikul amanah dengan berani.',
      },
    ],
  },
  {
    id: 'reconnecting-distant-teen',
    title: {
      en: 'Reconnecting With a Shut-Down or Distant Teen',
      bm: 'Menyambung Semula Hati Remaja yang Menjauh',
    },
    triggerMoment: {
      en: 'Your teen answers only in grunts, stays locked in their room with headphones, and shuts down every conversation.',
      bm: 'Anak remaja hanya menjawab sepatah dua, berkurung di dalam bilik dengan fon kepala, dan menutup setiap usaha berbual.',
    },
    ageStages: ['teen', 'adult'],
    urgencyNote: {
      en: 'When you pursue a shut-down teen with interrogation and guilt, they retreat deeper. Shift to patient warmth, side-by-side time, and listening.',
      bm: 'Apabila anda mengejar remaja yang sedang menjauh dengan soal siasat dan rasa bersalah, mereka semakin menutup diri. Beralihlah kepada kehangatan sabar dan mendengar.',
    },
    step1RegulateParent: {
      en: 'Grieve quietly that your child is no longer nine years old, without taking their normal individuation as personal rejection. Breathe through the silence without filling every gap with questions.',
      bm: 'Terima dengan lapang dada bahawa anak bukan lagi berusia sembilan tahun tanpa menganggap proses berdikari mereka sebagai penolakan peribadi. Tenang menghadapi kesenyapan tanpa terus membanjiri soalan.',
    },
    step2BeneathBehavior: {
      en: 'Teen withdrawal often signals fear of lecture, feeling misunderstood, academic or social overwhelm, or exhaustion from constant parental correction.',
      bm: 'Sikap menyepi remaja sering menandakan takut diceramahi, rasa tidak difahami, beban tekanan sekolah atau rakan, atau keletihan akibat kerap ditegur.',
    },
    scripts: [
      {
        ageStages: ['teen'],
        situation: {
          en: 'Picking your 15-year-old up from school when they look exhausted and mute.',
          bm: 'Menjemput anak berusia 15 tahun dari sekolah ketika wajahnya kelihatan letih dan membisu.',
        },
        insteadOf: {
          en: 'Rapid-fire questions: "How was math? Did you pray Zohor? Why are you frowning?"',
          bm: 'Soalan bertalu-talu: "Macam mana matematik? Sudah solat Zohor? Kenapa masam muka?"',
        },
        trySaying: {
          en: 'Assalamu\'alaikum, glad to see you. I brought your favorite cold drink. No need to talk right now; tell me what playlist you want on for the drive home.',
          bm: 'Assalamu\'alaikum, seronok nampak adik. Ayah bawa air sejuk kegemaran adik. Tidak perlu cerita apa-apa sekarang; pilihlah lagu atau audio apa yang adik mahu pasang sepanjang perjalanan pulang.',
        },
        whyItWorks: {
          en: 'Removes interrogation pressure and turns the car into a safe, side-by-side decompression zone.',
          bm: 'Menghilangkan tekanan soal siasat dan menjadikan kereta ruang bertenang yang selamat secara bersebelahan.',
        },
      },
      {
        ageStages: ['teen'],
        situation: {
          en: 'You realize you and your teen have mostly only argued for the past two months.',
          bm: 'Anda menyedari sejak dua bulan lalu perbualan anda dengan remaja kebanyakannya hanya bertengkar.',
        },
        insteadOf: {
          en: 'Saying, "Why are you so cold to your own mother?!"',
          bm: 'Berkata, "Kenapa hati kamu keras sangat dengan mak sendiri?!"',
        },
        trySaying: {
          en: 'Hey, I have been thinking. Lately almost every time I talk to you, I am correcting homework, screens, or chores. I miss just enjoying your company. Can I take you for roti canai or coffee this Saturday, zero lectures allowed?',
          bm: 'Dik, Ibu terfikir kebelakangan ini hampir setiap kali kita bercakap, Ibu asyik tegur tentang sekolah, telefon, atau kerja rumah. Ibu rindu berbual santai dengan adik. Boleh Ibu belanja roti canai atau kopi Sabtu ini, janji tiada ceramah langsung?',
        },
        whyItWorks: {
          en: 'Names the negative pattern honestly, disarms defensiveness, and restores non-transactional warmth (Perry; Beshir).',
          bm: 'Mengakui corak hubungan yang tegang secara jujur, meruntuhkan tembok pertahanan, dan memulihkan kemesraan tanpa syarat.',
        },
      },
      {
        ageStages: ['teen'],
        situation: {
          en: 'Your teen finally opens up late at night about a mistake or peer hurt.',
          bm: 'Anak remaja akhirnya membuka cerita lewat malam tentang kesilapan atau luka hati dengan rakan.',
        },
        insteadOf: {
          en: 'Interrupting immediately with "See! I warned you not to hang out with them!"',
          bm: 'Terus memotong dengan "Tengok! Kan Ayah sudah pesan jangan kawan dengan mereka!"',
        },
        trySaying: {
          en: 'Wait, tell me more. That sounds really painful to carry alone. Thank you for trusting me with this. Do you want me just to listen tonight, or think through options together?',
          bm: 'Sekejap, cerita lagi. Bunyinya sangat berat untuk adik tanggung seorang diri. Terima kasih kerana masih percayakan Ayah untuk kongsi hal ini. Malam ini adik mahu Ayah dengar sahaja, atau mahu kita fikirkan jalan keluar bersama?',
        },
        whyItWorks: {
          en: 'Protects the fragile bridge of trust (Stixrud & Johnson; Al-Tantawi) so they return to you in future storms.',
          bm: 'Melindungi jambatan kepercayaan yang rapuh supaya remaja terus kembali kepada anda ketika badai masa depan.',
        },
      },
      {
        ageStages: ['adult'],
        situation: {
          en: 'Your 20-year-old at university or working away rarely calls home and keeps visits brief.',
          bm: 'Anak dewasa berusia 20 tahun di universiti atau sudah bekerja jarang menelefon dan pulang sekejap sahaja.',
        },
        insteadOf: {
          en: 'Guilt-tripping them: "You forgot your parents! After all we sacrificed for you!"',
          bm: 'Mengungkit rasa bersalah: "Sudah lupa ibu bapa ya! Penat sahaja kami besarkan kamu!"',
        },
        trySaying: {
          en: 'Voice note or text warmly: "Assalamu\'alaikum, no need to reply fast if life is busy. Just wanted to send a hug, let you know I made dua for your week, and ask when you are free for a quick catch-up."',
          bm: 'Hantar pesanan suara atau mesej mesra: "Assalamu\'alaikum, tidak perlu balas cepat kalau sibuk. Ibu/Ayah cuma mahu kirim salam sayang, beritahu kami doakan urusan minggu ini, dan tanya bila sesuai untuk bersembang sekejap."',
        },
        whyItWorks: {
          en: 'Replaces guilt-driven obligation with low-pressure warmth and heartfelt dua so adult children return willingly.',
          bm: 'Menggantikan tekanan rasa bersalah dengan kemesraan tanpa desakan serta doa agar anak dewasa pulang dengan hati yang lapang.',
        },
      },
    ],
    sciencePerspective: {
      summary: {
        en: 'Siegel & Hartzell highlight non-defensive listening and repair, Ross Greene replaces unilateral nagging with collaborative respect, and Stixrud urges being a calm consultant.',
        bm: 'Parenting from the Inside Out menekankan pendengaran tanpa mempertahankan diri, Ross Greene menggantikan bebelan dengan hormat kolaboratif, dan Stixrud menyarankan peranan penasihat yang tenang.',
      },
      bookNumbers: [4, 9, 14],
    },
    practicePerspective: {
      summary: {
        en: 'Philippa Perry and Julie Lythcott-Haims teach that dropping judgment and genuinely enjoying your teen\'s emerging interests rebuilds connection faster than any rule.',
        bm: 'Philippa Perry dan Julie Lythcott-Haims membuktikan sikap tidak menghakimi serta minat tulus terhadap dunia remaja membina semula ikatan lebih pantas daripada mana-mana peraturan.',
      },
      bookNumbers: [25, 33],
    },
    islamicPerspective: {
      summary: {
        en: 'Muslim Teens (Beshir & Beshir), Children Around the Prophet (Al-Awadi), and Ya Ibni (Al-Tantawi) model Prophet Yaqub AS and Prophet Muhammad SAW: patient listening, warm terms of endearment, and unwavering dua.',
        bm: 'Muslim Teens, Children Around the Prophet, dan Ya Ibni mencontohi teladan Nabi Yaakub AS dan Nabi SAW: mendengar dengan sabar, panggilan mesra penuh kasih, dan doa yang tidak pernah putus.',
      },
      bookNumbers: [39, 43, 48, 50],
    },
    longTermPrevention: [
      {
        en: 'Aim for a 5:1 ratio of warm, non-corrective interactions (jokes, shared meals, memes, hugs) to every one boundary reminder.',
        bm: 'Sasarkan nisbah 5:1 antara interaksi mesra tanpa teguran (bergurau, makan bersama, pelukan) berbanding satu teguran peraturan.',
      },
      {
        en: 'Show real curiosity about one hobby or interest your teen loves, even if it is unfamiliar to you.',
        bm: 'Tunjukkan minat yang tulus terhadap sekurang-kurangnya satu hobi atau minat remaja walaupun ia asing bagi anda.',
      },
      {
        en: 'Keep late-evening kitchen presence low-key and welcoming; teenagers frequently talk most honestly after 9:30 PM.',
        bm: 'Wujudkan suasana santai di dapur atau ruang tamu pada lewat malam kerana remaja sering paling jujur bercerita selepas 9:30 malam.',
      },
    ],
  },
  {
    id: 'substance-vape-addiction',
    severity: 'high-stakes',
    title: {
      en: 'Drugs, Vape & Substance Abuse',
      bm: 'Dadah, Vape & Ketagihan Bahan',
    },
    triggerMoment: {
      en: 'You find a vape pod, rolling papers, strange pills, unexplained cash loss, or bloodshot eyes in your child\'s bag or bedroom.',
      bm: 'Anda menemui peranti vape, bahan mencurigakan, kehilangan wang tunai yang tidak jelas, atau mata merah pada beg dan bilik anak.',
    },
    ageStages: ['middle', 'teen', 'adult'],
    urgencyNote: {
      en: 'The first 10 minutes determine whether your child turns toward help or hides deeper underground. Separate firm safety action from panic-driven rage.',
      bm: 'Sepuluh minit pertama menentukan sama ada anak melangkah ke arah pemulihan atau menyorok lebih dalam. Pisahkan tindakan keselamatan yang tegas daripada kemarahan melulu.',
    },
    step1RegulateParent: {
      en: 'Stop, breathe out slowly, and refuse to interrogate while your pulse is racing. Tell yourself: "My fear is real, yet screaming or throwing them out pushes my child straight into their dealer\'s or peers\' arms."',
      bm: 'Berhenti, hembuskan nafas perlahan, dan tahan diri daripada soal siasat ketika jantung berdegup kencang. Bisikkan kepada diri: "Ketakutan ini benar, tetapi mengherdik atau menghalau hanya menolak anak kembali ke pangkuan rakan yang merosakkan."',
    },
    step2BeneathBehavior: {
      en: 'Adolescent substance use is rarely simple rebellion; it is often an immature prefrontal brain seeking dopamine relief from anxiety, loneliness, peer pressure, or unhealed pain (Lembke; Sapolsky).',
      bm: 'Pengambilan vape atau dadah dalam kalangan anak muda jarang sekadar kedegilan; ia sering berpunca daripada otak prefrontal yang belum matang mencari kelegaan dopamin daripada tekanan emosi, kesunyian, atau pengaruh rakan.',
    },
    scripts: [
      {
        ageStages: ['middle'],
        situation: {
          en: 'You discover an 11-year-old or 12-year-old hiding a flavored disposable vape passed by older schoolmates.',
          bm: 'Anda mendapati anak berusia 11 atau 12 tahun menyembunyikan vape pakai buang yang diberikan oleh pelajar lebih senior.',
        },
        insteadOf: {
          en: 'Shouting, "You are a drug addict! Wait until I tell the whole family what a disgrace you are!"',
          bm: 'Menjerit, "Kamu budak rosak! Tunggu Ibu beritahu semua saudara betapa memalukannya kamu!"',
        },
        trySaying: {
          en: 'I found this vape in your bag, and my heart hurts because I care deeply about protecting your lungs and brain. You are not bad, and this device stops today. Tell me honestly how it reached your hands and who pressured you so we can protect you safely.',
          bm: 'Ibu jumpa vape ini dalam beg adik, dan hati Ibu sangat risau sebab Ibu sayangkan paru-paru dan otak adik yang sedang membesar. Adik bukan anak jahat, namun alat ini mesti berhenti hari ini. Ceritakan dengan jujur bagaimana ia sampai ke tangan adik supaya kita dapat lindungi adik.',
        },
        whyItWorks: {
          en: 'Combines zero-tolerance removal of the substance with protective alliance so a pre-teen reveals peer grooming or school blind spots.',
          bm: 'Menggabungkan ketegasan menghentikan bahan terlarang bersama pakatan perlindungan agar praremaja berani mendedahkan punca tekanan rakan.',
        },
      },
      {
        ageStages: ['teen'],
        situation: {
          en: 'Your 16-year-old has been vaping regularly or experimenting with cannabis/synthetic pods and denies it at first.',
          bm: 'Anak berusia 16 tahun sudah kerap menghisap vape atau mencuba bahan terlarang dan pada awalnya menafikan.',
        },
        insteadOf: {
          en: 'Threatening, "Pack your bags and leave this house if you touch that again!"',
          bm: 'Mengugut, "Kemas beg dan keluar dari rumah ini kalau buat lagi!"',
        },
        trySaying: {
          en: 'I am not asking to trap you; I already saw the pods. Nicotine and drugs hijack a teen brain\'s dopamine balance fast, and quitting alone is brutal. I will never abandon you, and I will not fund or hide addiction either. Starting tomorrow, we remove pocket-money cash traps, lock down late hangouts, and see a doctor or AADK counselor together.',
          bm: 'Ayah bukan bertanya untuk memerangkap kamu; Ayah sudah nampak buktinya. Nikotin dan dadah merampas keseimbangan dopamin otak remaja dengan pantas, dan berhenti seorang diri sangat perit. Ayah tidak akan sekali-kali membuang kamu, namun Ayah juga tidak akan membiarkan ketagihan ini berterusan. Mulai esok, kita susun semula wang saku, hentikan keluar lewat malam, dan berjumpa doktor atau kaunselor AADK bersama-sama.',
        },
        whyItWorks: {
          en: 'Balances Anna Lembke\'s clinical dopamine-recovery boundary (ending enabling) with unbreakable parental presence and professional care.',
          bm: 'Mengimbangi sempadan pemulihan klinikal (menghentikan ruang ketagihan) bersama kehadiran ibu bapa yang tidak berganjak serta bantuan profesional.',
        },
      },
      {
        ageStages: ['adult'],
        situation: {
          en: 'Your 19-year-old college student admits to relapsing into pills or substance use after exam stress.',
          bm: 'Anak dewasa berusia 19 tahun di kolej mengaku terjebak semula dengan pil atau bahan terlarang selepas tekanan peperiksaan.',
        },
        insteadOf: {
          en: 'Saying, "You are an adult now; sort out your own mess or drop out!"',
          bm: 'Berkata, "Kamu sudah dewasa; selesaikan sendiri masalah itu atau berhenti belajar!"',
        },
        trySaying: {
          en: 'Thank you for breaking the silence instead of disappearing in shame. Relapse is a signal that your stress load and environment need clinical support, not proof that your soul is finished. Let us call the clinic or AADK Careline today and put a transparent recovery plan in place.',
          bm: 'Terima kasih kerana berani berterus terang daripada terus hanyut dalam rasa malu. Terjatuh semula ialah petanda beban stres dan persekitaran kamu perlukan rawatan klinikal, bukan bukti jiwa kamu sudah musnah. Mari kita hubungi klinik atau AADK Careline hari ini dan susun pelan pemulihan yang telus.',
        },
        whyItWorks: {
          en: 'Replaces shame-driven relapse spirals with clinical recovery, transparent accountability, and Qur\'an 39:53 hope.',
          bm: 'Menggantikan kitaran malu yang menolak anak berahsia kepada rawatan klinikal, kebertanggungjawaban telus, dan harapan taubat.',
        },
      },
    ],
    sciencePerspective: {
      summary: {
        en: 'Anna Lembke (Dopamine Nation) explains how high-potency nicotine and drugs tilt the pleasure-pain balance into craving and anxiety, while Sapolsky shows immature teen PFC circuits struggle to resist without external guardrails.',
        bm: 'Anna Lembke (Dopamine Nation) menjelaskan bagaimana nikotin dan dadah berkepekatan tinggi mengganggu keseimbangan nikmat-sakit sehingga mencetuskan ketagihan, manakala Sapolsky menunjukkan PFC remaja perlukan perisai luaran.',
      },
      bookNumbers: [14, 16, 20],
    },
    practicePerspective: {
      summary: {
        en: 'Effective family recovery pairs warm connection with zero enabling: control unsupervised cash, verify whereabouts calmly, remove triggers for 30+ dopamine-reset days, and bring in medical/addiction specialists early.',
        bm: 'Pemulihan keluarga berkesan menggabungkan kasih yang hangat tanpa membiarkan ruang ketagihan: kawal tunai tanpa pantauan, sahkan pergerakan dengan tenang, buang pencetus selama 30 hari, dan dapatkan pakar lebih awal.',
      },
      bookNumbers: [25, 33, 34],
    },
    islamicPerspective: {
      summary: {
        en: 'Islam forbids intoxicants (khamr) to protect the intellect (hifz al-aql), yet welcomes sincere return (taubah nasuha) with mercy, dignity, and steady companionship (Qur\'an 39:53) rather than public disgrace.',
        bm: 'Islam mengharamkan bahan memabukkan demi memelihara akal (hifz al-aql), namun menyambut taubat nasuha dengan rahmat, maruah, dan pendampingan penuh kasih (Al-Quran 39:53) berbanding mengaibkan anak.',
      },
      bookNumbers: [40, 43, 46, 50],
    },
    longTermPrevention: [
      {
        en: 'Discuss nicotine, vape chemistry, and drug peer traps openly by age 10 before secondary school exposure.',
        bm: 'Bincangkan bahaya nikotin, bahan kimia vape, dan perangkap rakan secara terbuka sejak usia 10 tahun sebelum melangkah ke sekolah menengah.',
      },
      {
        en: 'Know your child\'s close friends, invite them for meals, and keep unsupervised pocket money and late nights tightly bounded.',
        bm: 'Kenali sahabat rapat anak, jemput mereka makan di rumah, dan kawal wang saku berlebihan serta aktiviti lewat malam.',
      },
      {
        en: 'Address underlying anxiety, ADHD, sleep debt, or loneliness early so your teen never self-medicates with substances.',
        bm: 'Rawat keresahan, masalah tidur, atau kesunyian lebih awal supaya remaja tidak mencari penenang palsu melalui bahan terlarang.',
      },
    ],
  },
  {
    id: 'zina-explicit-media-crisis',
    severity: 'high-stakes',
    title: {
      en: 'Premarital Sexual Crisis, Explicit Leaks & Moral Recovery',
      bm: 'Krisis Zina, Bahan Lucah & Pemulihan Maruah',
    },
    triggerMoment: {
      en: 'You uncover explicit chats, leaked intimate photos, sextortion threats, pornography addiction, or premarital sexual involvement.',
      bm: 'Anda terbongkar sembang lucah, kebocoran gambar aib, ugutan pemerasan siber, ketagihan pornografi, atau pergaulan bebas melampau.',
    },
    ageStages: ['teen', 'adult'],
    urgencyNote: {
      en: 'Protect physical life and emotional safety FIRST: extreme parental fury can drive a panicked teen toward self-harm, running away, or complying with a blackmailer.',
      bm: 'Lindungi nyawa dan keselamatan emosi anak DAHULU: kemarahan melampau boleh menolak remaja yang panik ke arah mencederakan diri, lari dari rumah, atau tunduk kepada pemeras ugut.',
    },
    step1RegulateParent: {
      en: 'Sit down, steady your breath, and guard your tongue from curses or threats of disownment. Repeat inwardly: "My child\'s life and eternal hope are worth infinitely more than family pride or neighborhood gossip."',
      bm: 'Duduk, tenangkan nafas, dan kawal lidah daripada sumpah seranah atau ugutan buang keluarga. Bisikkan dalam hati: "Nyawa dan masa depan jiwa anakku jauh lebih bernilai daripada air muka atau umpatan orang luar."',
    },
    step2BeneathBehavior: {
      en: 'Helen Fisher\'s brain imaging reveals infatuation temporarily suppresses prefrontal judgment, while Anna Lembke shows explicit media floods dopamine and Konnikova shows lonely teens fall prey to manipulative grooming and sextortion.',
      bm: 'Pengimejan otak Helen Fisher membuktikan cinta berahi melemahkan pertimbangan kritikal korteks prefrontal, manakala Anna Lembke menunjukkan bahan lucah membanjiri dopamin dan remaja kesunyian mudah diperangkap pemangsa siber.',
    },
    scripts: [
      {
        ageStages: ['teen'],
        situation: {
          en: 'Your 15-year-old is crying in terror because someone is threatening to leak a private photo unless they pay or send more (sextortion).',
          bm: 'Anak berusia 15 tahun menangis ketakutan kerana diugut gambar peribadinya akan disebarkan jika tidak membayar atau menghantar lagi gambar.',
        },
        insteadOf: {
          en: 'Screaming, "How could you be so stupid?! You brought shame on our whole family!"',
          bm: 'Menjerit, "Kenapa bodoh sangat buat benda macam ini?! Kamu malukan seluruh keluarga!"',
        },
        trySaying: {
          en: 'Stop and breathe with me. You are safe right now, and I am 100% on your side to stop this criminal. Do NOT pay them or delete anything. We are taking screenshots right now, blocking them, reporting to PDRM and Cyber999 together, and locking down your devices. We will talk calmly about boundaries once you are safe.',
          bm: 'Berhenti dan tarik nafas bersama Ibu. Kamu selamat sekarang, dan Ibu bersama kamu sepenuhnya untuk hentikan penjenayah ini. JANGAN bayar atau padam apa-apa. Kita ambil tangkap layar bukti sekarang, sekat pelaku, buat laporan kepada PDRM dan Cyber999 bersama, dan lindungi peranti kamu. Kita bincang tentang sempadan dengan tenang selepas kamu selamat.',
        },
        whyItWorks: {
          en: 'Halts sextortion compliance immediately, preserves digital forensics, and prevents teenage suicide/panic.',
          bm: 'Menghentikan kepatuhan kepada pemeras ugut serta-merta, memelihara bukti digital, dan mencegah panik berbahaya.',
        },
      },
      {
        ageStages: ['teen'],
        situation: {
          en: 'You discover your 16-year-old has been sneaking out for physical intimacy or immersed in regular pornography.',
          bm: 'Anda mendapati anak berusia 16 tahun terlibat dalam pergaulan seksual terlarang atau ketagihan pornografi.',
        },
        insteadOf: {
          en: 'Calling them filthy names or threatening to expose them at school or to relatives.',
          bm: 'Menggelar mereka dengan kata hina atau mengugut untuk mendedahkan aib kepada saudara dan sekolah.',
        },
        trySaying: {
          en: 'What happened is a serious boundary violation against Allah\'s command and your own dignity, and we are putting strict device and supervision guardrails in place today. At the same time, my love for you has not died, and we will never broadcast your sin. Let us start clean with medical/counseling support if needed and sincere taubah.',
          bm: 'Apa yang berlaku ialah pelanggaran batas yang besar terhadap perintah Allah dan maruah dirimu, dan hari ini kita mesti letakkan pengawasan peranti serta pergaulan yang tegas. Pada masa yang sama, kasih sayang Ayah tidak padam, dan kita tidak akan menjaja aib kamu. Mari mulakan lembaran baru dengan bantuan kaunselor dan taubat yang jujur.',
        },
        whyItWorks: {
          en: 'Practices Prophetic Satr (protecting dignity from public exposure) alongside firm protective restructuring and Qur\'an 39:53 renewal.',
          bm: 'Mengamalkan prinsip Satr (menutup aib daripada dijaja) bersama penyusunan semula sempadan yang tegas dan jalan taubat.',
        },
      },
      {
        ageStages: ['adult'],
        situation: {
          en: 'Your 20-year-old confesses a premarital sexual relationship or pregnancy crisis and fears coming home.',
          bm: 'Anak dewasa berusia 20 tahun mengaku terlanjur atau menghadapi krisis kehamilan luar nikah dan takut pulang ke rumah.',
        },
        insteadOf: {
          en: 'Cutting contact or rushing into a forced, abusive marriage just to hide gossip.',
          bm: 'Memutuskan hubungan atau memaksa perkahwinan terburu-buru dengan pasangan yang tidak bertanggungjawab semata-mata menutup malu.',
        },
        trySaying: {
          en: 'Come home. You are my child, and no mistake cancels your right to safety and mercy. Never rush into a bad marriage out of panic; let us take a deep breath, protect physical and medical health first, seek wise syariah and medical counsel, and walk step by step toward repair.',
          bm: 'Pulanglah ke rumah. Kamu tetap anak Ibu dan Ayah, dan tiada kesilapan memadamkan hak kamu untuk selamat dan disantuni. Jangan terburu-buru bernikah kerana panik; mari bertenang, jaga kesihatan fizikal dan perubatan dahulu, dapatkan bimbingan pakar perubatan serta syariah yang berhikmah, dan melangkah ke arah pemulihan.',
        },
        whyItWorks: {
          en: 'Protects mother and baby safety, avoids compounding one tragedy with an unsafe forced marriage, and models real rahmah.',
          bm: 'Melindungi keselamatan ibu dan nyawa, mengelak kesilapan berganda melalui perkahwinan paksa yang tidak selamat, dan menghidupkan rahmah sejati.',
        },
      },
    ],
    sciencePerspective: {
      summary: {
        en: 'Fisher\'s fMRI findings on PFC deactivation during infatuation, Lembke\'s dopamine hijacking research, and Haidt\'s smartphone exposure warnings explain how young brains lose judgment without structural guardrails.',
        bm: 'Penemuan fMRI Helen Fisher tentang kelemahan PFC ketika dilamun cinta, kajian ketagihan dopamin Lembke, dan amaran pendedahan telefon Haidt menjelaskan bagaimana akal anak muda mudah tergelincir tanpa perisai struktur.',
      },
      bookNumbers: [4, 14, 25],
    },
    practicePerspective: {
      summary: {
        en: 'Crisis responders emphasize: secure immediate safety, preserve sextortion screenshots, contact Cyber999/PDRM for illegal leaks, provide non-judgmental medical care, and rebuild structure without public shaming.',
        bm: 'Pengamal krisis menekankan: pastikan keselamatan segera, simpan tangkap layar bukti, hubungi Cyber999/PDRM untuk ugutan siber, dapatkan rawatan perubatan tanpa menghukum, dan bina semula rutin tanpa memalukan di khalayak.',
      },
      bookNumbers: [25, 26, 33],
    },
    islamicPerspective: {
      summary: {
        en: 'Qur\'an 17:32 warns away from pathways toward zina, yet when a fall occurs, the Sunnah commands Satr (concealing faults rather than viral shaming), safeguarding life, and Qur\'an 39:53 guarantees Allah forgives all sins upon sincere taubah.',
        bm: 'Al-Quran 17:32 melarang mendekati pintu zina, namun apabila tergelincir, Sunnah mengajar Satr (menutup aib, bukan menularkannya), memelihara nyawa, dan Al-Quran 39:53 menjamin keampunan penuh bagi taubat yang tulus.',
      },
      bookNumbers: [36, 42, 43, 50],
    },
    longTermPrevention: [
      {
        en: 'Have open, recurring biology-of-love and modesty conversations early using the Studio Neurobiology & Sex Ed roadmap.',
        bm: 'Adakan perbincangan terbuka tentang biologi cinta dan kesopanan sejak awal menggunakan panduan Neurosains & Pendidikan Seksual.',
      },
      {
        en: 'Enforce bedroom-free overnight device charging and zero tolerance for disappearing-photo apps.',
        bm: 'Tetapkan larangan mengecas peranti di bilik tidur pada waktu malam serta elakkan aplikasi gambar yang terpadam automatik.',
      },
      {
        en: 'Ensure daughters and sons feel deeply loved, respected, and affirmed at home so predators cannot exploit unmet affection.',
        bm: 'Pastikan anak perempuan dan lelaki kenyang dengan kasih sayang serta penghargaan di rumah agar pemangsa tidak memperguna kekosongan hati mereka.',
      },
    ],
  },
  {
    id: 'stealing-property-accountability',
    severity: 'high-stakes',
    title: {
      en: 'Stealing, Taking Without Permission & Restitution',
      bm: 'Mencuri, Mengambil Tanpa Izin & Memulihkan Amanah',
    },
    triggerMoment: {
      en: 'Money disappears from your wallet, a neighbor\'s toy turns up in a backpack, or a teen steals from a shop or online account.',
      bm: 'Wang hilang dari dompet, mainan jiran ditemui dalam beg sekolah, atau remaja mencuri dari kedai dan akaun dalam talian.',
    },
    ageStages: ['early', 'middle', 'teen'],
    urgencyNote: {
      en: 'Never stamp a child\'s identity with "You are a thief!" Address the act seriously, uncover the unmet need or impulse, and require real restitution.',
      bm: 'Jangan sekali-kali menampal label "Kamu pencuri!" pada jiwa anak. Tegur perbuatannya tanpa melukakan jiwanya, fahami punca sebenar, dan laksanakan pemulihan amanah secara nyata.',
    },
    step1RegulateParent: {
      en: 'Hold your shock and avoid setting dramatic spy traps. Speak privately rather than humiliating your child in front of siblings or store clerks.',
      bm: 'Kawal rasa terkejut dan elakkan perangkap soal siasat yang memalukan. Bercakap secara berdua berbanding menjatuhkan air muka anak di hadapan adik-beradik atau orang awam.',
    },
    step2BeneathBehavior: {
      en: 'For 4-6 year-olds, taking often reflects weak impulse brakes rather than malice. For 7-17 year-olds, covert stealing often signals peer status pressure, unaddressed debt, craving gaming/vape cash, or emotional hunger.',
      bm: 'Bagi usia 4-6 tahun, mengambil barang selalunya berpunca daripada brek impuls yang belum matang. Bagi usia 7-17 tahun, perbuatan mencuri secara sembunyi sering berkait dengan tekanan status rakan sebaya, hutang, atau keinginan wang untuk permainan dan vape.',
    },
    scripts: [
      {
        ageStages: ['early'],
        situation: {
          en: 'You discover your 5-year-old slipped a small chocolate or friend\'s eraser into their pocket.',
          bm: 'Anda mendapati anak berusia 5 tahun memasukkan coklat kecil atau pemadam kawan ke dalam poketnya.',
        },
        insteadOf: {
          en: 'Yelling, "Thief! Allah will cut off your hand and everyone will hate you!"',
          bm: 'Menjerit, "Pencuri! Allah marah nanti dan semua orang benci kamu!"',
        },
        trySaying: {
          en: 'Your eyes really wanted that bright eraser, and your hand grabbed it without asking. In our family, we only keep what we asked permission for or paid for. Right now we are going back together calmly so you can return it and say sorry.',
          bm: 'Mata adik teringin sangat pemadam cantik itu, lalu tangan terambil tanpa izin. Dalam keluarga kita, kita hanya ambil barang yang sudah dibayar atau diberi izin. Sekarang kita patah balik bersama dengan tenang untuk pulangkan dan ucapkan maaf.',
        },
        whyItWorks: {
          en: 'Teaches ownership boundaries and immediate dignified restitution without terrifying or labeling a young brain.',
          bm: 'Mengajar batas hak milik dan pemulangan segera secara bermaruah tanpa menakutkan atau melabel minda anak kecil.',
        },
      },
      {
        ageStages: ['middle'],
        situation: {
          en: 'Cash goes missing from your purse or an 10-year-old buys snacks for classmates using your card.',
          bm: 'Wang tunai hilang daripada beg tangan atau anak berusia 10 tahun menggunakan kad anda untuk belanja rakan sekelas.',
        },
        insteadOf: {
          en: 'Interrogating angrily: "Did you steal this?! Look me in the eye and confess!"',
          bm: 'Menyoal siasat dengan marah: "Kamu curi duit ini kan?! Pandang mata Ayah dan mengaku!"',
        },
        trySaying: {
          en: 'RM20 was taken from my wallet yesterday and spent on snacks. Taking without permission breaks amanah. I want to understand why it felt hard to ask or earn it. Then we will work out a plan for you to repay every ringgit through extra household jobs.',
          bm: 'RM20 telah diambil daripada dompet Ibu semalam dan dibelanjakan untuk snek. Mengambil tanpa izin merosakkan amanah. Ibu mahu faham mengapa kamu rasa sukar untuk meminta atau bersabar. Selepas ini kita susun pelan untuk kamu ganti semula setiap sen melalui kerja tambahan di rumah.',
        },
        whyItWorks: {
          en: 'Skips liar-making interrogation traps and links accountability to real restorative effort.',
          bm: 'Mengelak perangkap soal siasat yang memaksa penafian dan mengaitkan kesilapan dengan usaha memulihkan kerosakan.',
        },
      },
      {
        ageStages: ['teen'],
        situation: {
          en: 'Your 15-year-old is caught shoplifting or stealing money to keep up with peers.',
          bm: 'Anak berusia 15 tahun ditangkap mencuri di kedai atau mengambil wang demi mengikut gaya hidup rakan.',
        },
        insteadOf: {
          en: 'Paying the store quietly while lecturing nonstop, or disowning them.',
          bm: 'Membayar senyap-senyap sambil membebel tanpa henti, atau terus menghukum tanpa membimbing punca.',
        },
        trySaying: {
          en: 'Stealing carries real legal and moral consequences, and I will not pretend it is small. You will face the apology and full repayment plan, and I will stand beside you while we uncover what peer pressure or debt pushed you there.',
          bm: 'Mencuri membawa kesan undang-undang dan akhlak yang berat, dan Ayah tidak akan memandang ringan. Kamu mesti berdepan dengan permohonan maaf serta bayaran ganti rugi penuh, dan pada masa sama Ayah akan berdiri di sisi untuk merungkai tekanan rakan atau hutang yang mendorongmu ke situ.',
        },
        whyItWorks: {
          en: 'Holds mature natural consequences (Lahey) while addressing the hidden social pressure behind theft.',
          bm: 'Mengekalkan akibat semula jadi yang mendidik sambil merawat tekanan sosial tersembunyi di sebalik perbuatan mencuri.',
        },
      },
    ],
    sciencePerspective: {
      summary: {
        en: 'Bronson & Merryman (NurtureShock) and Jessica Lahey show punitive shaming drives concealment, whereas direct restitution plus impulse/peer coaching builds genuine moral internalizing.',
        bm: 'Kajian NurtureShock dan Jessica Lahey membuktikan hukuman memalukan mendorong anak menyembunyikan kesilapan, manakala pemulihan ganti rugi bersama bimbingan impuls membina kesedaran moral sebenar.',
      },
      bookNumbers: [11, 16, 34],
    },
    practicePerspective: {
      summary: {
        en: 'Positive Discipline teaches the 4 R\'s of logical consequences (Related, Respectful, Reasonable, Helpful) and avoiding soul-labeling ("you did a dishonest thing" vs "you are a thief").',
        bm: 'Disiplin Positif menekankan akibat logik yang berkaitan dan penuh hormat serta mengelakkan label jiwa ("perbuatan ini tidak amanah" berbanding "kamu pencuri").',
      },
      bookNumbers: [11, 12, 23],
    },
    islamicPerspective: {
      summary: {
        en: 'Islam places amanah (trustworthiness) and returning others\' rights (radd al-mazalim) at the core of character, pairing firm restitution with covering faults privately and cultivating qana\'ah (contentment).',
        bm: 'Islam meletakkan amanah dan mengembalikan hak orang lain sebagai teras akhlak, menggandingkan pemulangan hak secara tegas dengan menjaga maruah peribadi serta menyemai sifat qanaah.',
      },
      bookNumbers: [36, 40, 46, 48],
    },
    longTermPrevention: [
      {
        en: 'Give a small, predictable weekly allowance tied to budgeting lessons so kids learn waiting and saving legally.',
        bm: 'Berikan wang saku mingguan yang teratur bersama latihan menabung supaya anak belajar bersabar dan mengurus kehendak.',
      },
      {
        en: 'Keep cash, cards, and online store passwords protected rather than leaving open temptations around impulse-prone kids.',
        bm: 'Simpan wang tunai, kad bank, dan kata laluan pembelian dalam talian dengan rapi agar tidak menjadi godaan mudah.',
      },
      {
        en: 'Model strict amanah visibly at home (returning extra store change, honoring borrowed items, paying debts promptly).',
        bm: 'Tunjukkan contoh amanah secara nyata di rumah seperti memulangkan baki wang kedai yang terlebih dan menjaga barang pinjaman.',
      },
    ],
  },
  {
    id: 'chronic-lying-deception',
    severity: 'high-stakes',
    title: {
      en: 'Chronic Lying, Hiding & Rebuilding Trust',
      bm: 'Menipu Berulang, Berahsia & Membina Semula Kepercayaan',
    },
    triggerMoment: {
      en: 'Your child lies reflexively even when caught red-handed, deletes chat histories, or lives a secret life around homework, friends, or screens.',
      bm: 'Anak menipu secara spontan walaupun bukti di depan mata, memadam sejarah perbualan, atau menyembunyikan hal kerja sekolah, rakan, dan skrin.',
    },
    ageStages: ['early', 'middle', 'teen'],
    urgencyNote: {
      en: 'Harsh, terrifying punishments do not create honest children; research proves they simply train faster, sneakier liars.',
      bm: 'Hukuman yang menakutkan tidak melahirkan anak yang jujur; kajian membuktikan ia sekadar melatih anak menjadi pembohong yang lebih licik dan berahsia.',
    },
    step1RegulateParent: {
      en: 'Drop the courtroom prosecutor voice. When you already know the truth, do not ask trap questions designed to catch a lie ("Did you brush your teeth?"). State reality calmly.',
      bm: 'Tinggalkan nada pendakwa raya mahkamah. Apabila anda sudah mengetahui hakikat sebenar, jangan pasang soalan perangkap ("Sudah gosok gigi ke belum?"). Nyatakan fakta dengan tenang.',
    },
    step2BeneathBehavior: {
      en: 'Victoria Talwar\'s research in NurtureShock shows children lie primarily to escape parental explosion, avoid disappointing high-pressure parents, or protect fragile autonomy.',
      bm: 'Kajian Victoria Talwar dalam NurtureShock membuktikan anak menipu terutamanya untuk menyelamatkan diri daripada ledakan marah ibu bapa, mengelak mengecewakan jangkaan tinggi, atau menjaga ruang diri.',
    },
    scripts: [
      {
        ageStages: ['early'],
        situation: {
          en: 'Your 5-year-old holds a crayon behind their back and insists, "The baby drew on the wall, not me!"',
          bm: 'Anak berusia 5 tahun menyorokkan krayon di belakang badan dan berkeras, "Adik kecil yang conteng dinding, bukan saya!"',
        },
        insteadOf: {
          en: 'Scolding, "Liar! Why do you keep lying to my face?!"',
          bm: 'Memarahi, "Penipu! Kenapa suka tipu depan mata Ibu?!"',
        },
        trySaying: {
          en: 'I see blue crayon in your hand and on the wall. Telling the truth feels scary when you worry I will get mad. In our home, telling the truth always makes things gentler. Let us grab a wet sponge and clean the wall together.',
          bm: 'Ibu nampak krayon biru di tangan adik dan di dinding. Memang rasa takut mahu mengaku bila risau Ibu marah. Di rumah kita, bercakap benar sentiasa memudahkan urusan. Jom ambil span basah dan kita lap dinding sama-sama.',
        },
        whyItWorks: {
          en: 'Skips the denial battle and teaches a 5-year-old that confession brings problem-solving rather than explosive wrath.',
          bm: 'Melangkau pertengkaran menafikan fakta dan mengajar anak kecil bahawa pengakuan membawa penyelesaian, bukan amukan.',
        },
      },
      {
        ageStages: ['middle'],
        situation: {
          en: 'Your 10-year-old lies repeatedly about completing homework or prayers to get screen time.',
          bm: 'Anak berusia 10 tahun berulang kali menipu kononnya kerja sekolah atau solat sudah selesai demi mendapatkan masa skrin.',
        },
        insteadOf: {
          en: 'Saying, "I can never trust a single word you say anymore!"',
          bm: 'Berkata, "Ayah tidak boleh percaya satu patah pun cakap kamu lagi!"',
        },
        trySaying: {
          en: 'You really wanted screen time and felt overwhelmed by the homework, so you took a shortcut. I love you too much to accept dishonesty. For the next two weeks, we will verify homework and wudhu together cleanly before screens unlock, and each honest week earns trust back step by step.',
          bm: 'Kamu sangat mahu bermain skrin dan rasa berat dengan kerja sekolah, lalu memilih jalan pintas. Ayah terlalu sayangkan kamu untuk membiarkan tabiat tidak jujur ini. Selama dua minggu ini, kita semak kerja sekolah dan wuduk bersama sebelum waktu skrin dibuka, dan setiap minggu yang jujur membina semula kepercayaan langkah demi langkah.',
        },
        whyItWorks: {
          en: 'Replaces permanent distrust labels with an objective verification routine and clear Earned Trust Ladder.',
          bm: 'Menggantikan label tidak boleh dipercayai dengan rutin semakan yang telus serta Tangga Pemulihan Kepercayaan yang jelas.',
        },
      },
      {
        ageStages: ['teen'],
        situation: {
          en: 'You find out your 15-year-old lied about where they were after school and hid secondary social media accounts.',
          bm: 'Anda mendapati anak berusia 15 tahun menipu lokasi sebenar selepas sekolah dan menyembunyikan akaun media sosial rahsia.',
        },
        insteadOf: {
          en: 'Smashing their phone or banning them from ever leaving the house for months.',
          bm: 'Menghempas telefon atau mengurung mereka berbulan-bulan tanpa ruang berbincang.',
        },
        trySaying: {
          en: 'Trust takes years to build and moments to shake. Lying about where you are puts your physical safety at risk, so independent outings and private accounts pause until we rebuild reliability. Tell me honestly: what made you feel you had to hide this from me instead of asking directly?',
          bm: 'Kepercayaan mengambil masa bertahun untuk dibina dan sekelip mata untuk goyah. Menipu tentang lokasi meletakkan keselamatan dirimu dalam bahaya, jadi kebebasan keluar dan akaun rahsia mesti dihentikan sehingga kepercayaan dibina semula. Beritahu Ibu dengan jujur: apa yang membuatkan kamu rasa terpaksa menyorok hal ini daripada Ibu?',
        },
        whyItWorks: {
          en: 'Holds real safety consequences while bravely asking what parental fear or rigidity might be fueling secrecy.',
          bm: 'Mengekalkan akibat keselamatan yang tegas sambil berani menyemak punca ketakutan yang mendorong remaja berahsia.',
        },
      },
    ],
    sciencePerspective: {
      summary: {
        en: 'NurtureShock (Bronson & Merryman) and Kazdin show harsh, unpredictable punishment increases lying, while rewarding truth-telling ("thank you for being honest even though you were scared") dramatically increases honesty.',
        bm: 'Kajian NurtureShock dan Alan Kazdin membuktikan hukuman keras meningkatkan pembohongan, manakala mengiktiraf keberanian berkata benar mengurangkan penipuan secara ketara.',
      },
      bookNumbers: [10, 12, 16],
    },
    practicePerspective: {
      summary: {
        en: 'Faber & Mazlish urge skipping trap questions ("Don\'t ask what you already know"), checking routines neutrally, and establishing a transparent Earned Trust Ladder.',
        bm: 'Faber & Mazlish menyarankan agar mengelak soalan perangkap, menyemak tugasan secara tenang, dan membina Tangga Pemulihan Kepercayaan yang adil.',
      },
      bookNumbers: [12, 23, 34],
    },
    islamicPerspective: {
      summary: {
        en: 'Prophet Muhammad SAW taught that truthfulness (sidq) guides to righteousness and inner peace, while reminding Parents never to lie to children even playfully ("Come, I will give you something" when holding nothing, Abu Dawud 4991).',
        bm: 'Rasulullah SAW menegaskan kejujuran (sidq) memimpin kepada kebaikan dan ketenangan hati, sambil berpesan agar ibu bapa sendiri tidak menipu anak walaupun sekadar bergurau (Riwayat Abu Dawud 4991).',
      },
      bookNumbers: [38, 40, 48],
    },
    longTermPrevention: [
      {
        en: 'Praise honesty immediately whenever a child admits a fault before you reduce or calibrate the consequence.',
        bm: 'Ucapkan penghargaan segera setiap kali anak berani mengaku kesilapan sebelum menentukan langkah pembaikan.',
      },
      {
        en: 'Audit your own household honesty: keep promises to children and never tell "white lies" in front of them.',
        bm: 'Semak ketelusan diri sendiri: tepati janji kepada anak dan jangan sesekali menipu di hadapan mereka walaupun sekadar alasan ringan.',
      },
      {
        en: 'Replace interrogation questions with calm observations and predictable check-ins.',
        bm: 'Gantikan soalan perangkap dengan pemerhatian tenang dan semakan rutin yang konsisten.',
      },
    ],
  },
  {
    id: 'bullying-aggressor-and-victim',
    severity: 'high-stakes',
    title: {
      en: 'Bullying: When Your Child Is Bullied or Is the Bully',
      bm: 'Buli: Apabila Anak Dibuli Atau Menjadi Pembuli',
    },
    triggerMoment: {
      en: 'Your child comes home bruised, isolated, or dreads school, OR a teacher calls to say your child is mocking, excluding, or hurting others.',
      bm: 'Anak pulang dengan kesan lebam, murung, atau takut ke sekolah, ATAU guru menghubungi memaklumkan anak anda menghina, memulau, atau mencederakan rakan.',
    },
    ageStages: ['early', 'middle', 'teen'],
    urgencyNote: {
      en: 'Both sides are emergencies of dignity. Victims need fierce protection with zero blame; young bullies need zero parental denial, firm accountability, and help for hidden pain.',
      bm: 'Kedua-dua keadaan ialah kecemasan maruah. Mangsa perlukan perlindungan tanpa disalahkan; anak yang membuli pula perlukan ibu bapa yang tidak menafikan hakikat, tegas menegakkan kebertanggungjawaban, dan merawat luka hatinya.',
    },
    step1RegulateParent: {
      en: 'If your child was bullied, control rage so they do not worry about managing your meltdown on top of their trauma. If your child bullied someone, swallow defensive pride ("Not my kid!") so you can protect another child and rescue your child\'s conscience.',
      bm: 'Jika anak dibuli, kawal amarah supaya anak tidak terbeban menjaga emosi anda di atas lukanya. Jika anak anda membuli orang lain, telan ego mempertahankan diri ("Anak saya baik!") supaya anda dapat membela mangsa dan menyelamatkan hati nurani anak sendiri.',
    },
    step2BeneathBehavior: {
      en: 'Bullied children often blame themselves and hide abuse out of shame. Children who bully often mimic harshness witnessed at home or online, crave dominance over powerlessness, or lack empathy scaffolding.',
      bm: 'Anak yang dibuli sering menyalahkan diri dan berahsia kerana malu. Anak yang membuli pula lazimnya meniru kekerasan yang disaksikan di rumah atau skrin, mencari kuasa palsu kerana berasa tidak berdaya, atau belum terlatih berempati.',
    },
    scripts: [
      {
        ageStages: ['early'],
        situation: {
          en: 'Your 6-year-old says classmates keep grabbing their lunch or pushing them in the playground.',
          bm: 'Anak berusia 6 tahun mengadu rakan sekelas selalu merampas makanan atau menolaknya di taman permainan.',
        },
        insteadOf: {
          en: 'Saying, "Hit them back harder!" or "Stop being such a crybaby!"',
          bm: 'Berkata, "Balas pukul lebih kuat!" atau "Jangan jadi penakut dan cengeng sangat!"',
        },
        trySaying: {
          en: 'Thank you for telling me. Nobody has the right to push you or take your food, and it is never your fault. Let us practice a strong, steady voice ("Stop! Keep your hands off me!"), and tomorrow morning I will speak directly with your teacher so grown-ups protect the playground.',
          bm: 'Terima kasih kerana beritahu Ibu. Tiada siapa berhak menolak adik atau mengambil makanan adik, dan ini bukan salah adik. Mari kita latih suara yang kuat dan tegas ("Berhenti! Jangan sentuh saya!"), dan esok pagi Ibu akan terus berjumpa cikgu supaya orang dewasa mengawal padang.',
        },
        whyItWorks: {
          en: 'Reassures zero victim-blaming, builds assertive voice posture, and mobilizes adult school protection immediately.',
          bm: 'Menghilangkan rasa bersalah mangsa, melatih suara tegas yang yakin, dan menggerakkan perlindungan guru serta-merta.',
        },
      },
      {
        ageStages: ['middle'],
        situation: {
          en: 'You discover your 10-year-old is excluded or cyberbullied in a school WhatsApp/gaming group.',
          bm: 'Anda mendapati anak berusia 10 tahun dihina atau dipulau dalam kumpulan WhatsApp sekolah atau permainan dalam talian.',
        },
        insteadOf: {
          en: 'Taking away all devices as punishment for telling you, or telling them to ignore it silently.',
          bm: 'Merampas terus peranti sebagai hukuman apabila anak mengadu, atau menyuruhnya berdiam diri sahaja.',
        },
        trySaying: {
          en: 'I am so glad you showed me this. Being targeted online hurts deeply, and you will never lose my trust by coming to me. We are saving screenshots right now, exiting that toxic chat, reporting to the school discipline team in writing, and filling your week with real friends who treat you with respect.',
          bm: 'Ayah sangat bersyukur kamu tunjukkan hal ini. Diserang dalam talian memang amat menyakitkan, dan kamu tidak akan hilang hak bersuara bila mengadu kepada Ayah. Kita simpan tangkap layar bukti sekarang, keluar daripada kumpulan toksik itu, hantar laporan rasmi bertulis kepada pihak sekolah, dan bina semula lingkungan rakan dunia nyata yang sihat.',
        },
        whyItWorks: {
          en: 'Preserves evidence for school escalation without punishing the victim for reporting.',
          bm: 'Memelihara bukti untuk tindakan rasmi sekolah tanpa menghukum mangsa yang berani melapor.',
        },
      },
      {
        ageStages: ['teen'],
        situation: {
          en: 'A parent or teacher shows you proof that your 14-year-old mocked, physically intimidated, or spread humiliating posts about a peer.',
          bm: 'Ibu bapa lain atau guru menunjukkan bukti anak berusia 14 tahun anda mengejek, mengugut secara fizikal, atau menyebar aib rakan.',
        },
        insteadOf: {
          en: 'Making excuses: "They were just joking! That kid is too sensitive!"',
          bm: 'Mencari alasan: "Dia bergurau sahaja! Budak itu yang terlalu sensitif!"',
        },
        trySaying: {
          en: 'I saw the messages and heard the teacher\'s report, and I am not going to excuse cruelty as a joke. Hurting someone weaker is oppression (zulm), and it stops now. Tonight you will delete the post, write a sincere apology without excuses, face the school consequence, and tell me honestly what anger or peer pressure inside you made cruelty feel normal.',
          bm: 'Ibu sudah lihat mesej itu dan dengar laporan guru, dan Ibu tidak akan membela kezaliman sebagai gurauan. Menyakiti orang yang lebih lemah ialah kezaliman, dan ia mesti berhenti sekarang. Malam ini kamu padam hantaran itu, tulis permohonan maaf yang jujur tanpa alasan, terima tindakan sekolah, dan beritahu Ibu dengan jujur apa kemarahan atau pengaruh rakan yang membuatkan kekasaran terasa biasa bagimu.',
        },
        whyItWorks: {
          en: 'Breaks parental denial, enforces swift justice/restitution for the victim, and probes the bully\'s own inner pain or home modeling.',
          bm: 'Mematahkan penafian ibu bapa, menegakkan keadilan dan pemulihan untuk mangsa, serta merawat punca dalaman atau teladan kasar di sekeliling anak.',
        },
      },
    ],
    sciencePerspective: {
      summary: {
        en: 'Developmental research (Coloroso; Galinsky) shows bystander and adult intervention stops bullying fast, while empathy training without shame repairs aggressor behavior better than harsh humiliation at home.',
        bm: 'Kajian perkembangan menunjukkan campur tangan tegas orang dewasa menghentikan buli dengan pantas, manakala latihan empati tanpa penghinaan lebih berkesan memulihkan pelaku berbanding penderaan di rumah.',
      },
      bookNumbers: [2, 11, 17, 20],
    },
    practicePerspective: {
      summary: {
        en: 'For victims: document dates/screenshots, escalate formally to school leadership, and build confident posture plus outside-school friendships. For aggressors: audit harshness at home, online gaming/social feeds, and enforce clear restitution.',
        bm: 'Untuk mangsa: catat tarikh dan simpan tangkap layar, buat laporan rasmi kepada pengurusan sekolah, dan bina keyakinan serta persahabatan luar sekolah. Untuk pelaku: semak kekerasan di rumah atau media sosial dan wajibkan ganti rugi akhlak.',
      },
      bookNumbers: [25, 28, 33],
    },
    islamicPerspective: {
      summary: {
        en: 'Prophet Muhammad SAW forbade mockery, name-calling, and oppression (zulm), commanding believers: "Help your brother whether he is the oppressor or the oppressed" (stopping the oppressor from harming others is true love and loyalty, Bukhari 2444).',
        bm: 'Rasulullah SAW melarang keras ejekan, gelaran buruk, dan kezaliman, malah bersabda supaya menolong saudara sama ada yang dizalimi atau yang menzalimi (dengan menghalangnya daripada terus berlaku zalim, Riwayat Bukhari 2444).',
      },
      bookNumbers: [38, 40, 48],
    },
    longTermPrevention: [
      {
        en: 'Teach children early the difference between tattling (trying to get someone in trouble) and reporting (getting someone out of danger).',
        bm: 'Ajarkan anak sejak kecil perbezaan antara mengadu kosong (mahu menyusahkan orang) dengan melapor keselamatan (menyelamatkan orang daripada bahaya).',
      },
      {
        en: 'Model zero mockery, sarcasm, or sibling bullying inside your own living room.',
        bm: 'Tunjukkan teladan sifar ejekan, sindiran tajam, atau buli sesama adik-beradik di ruang tamu sendiri.',
      },
      {
        en: 'Monitor group chats and gaming voice channels closely until late adolescence.',
        bm: 'Pantau sembang kumpulan dan saluran suara permainan video sehingga usia remaja akhir.',
      },
    ],
  },
  {
    id: 'major-moral-fall-and-taubah',
    severity: 'high-stakes',
    title: {
      en: 'Major Sins, Secret Double Lives & The Door Back Home',
      bm: 'Dosa Besar, Kehidupan Berganda & Jalan Pulang',
    },
    triggerMoment: {
      en: 'You discover online gambling, theft/fraud, runaway threats, police involvement, or a long-hidden double life that leaves you heartbroken and terrified.',
      bm: 'Anda terbongkar judi dalam talian, penipuan wang, ugutan lari dari rumah, kes polis, atau kehidupan berganda yang meruntun hati.',
    },
    ageStages: ['middle', 'teen', 'adult'],
    urgencyNote: {
      en: 'Accountability before law and people still applies, yet a Father or Mother must NEVER close the door of hope and home. Walk beside them through real repair.',
      bm: 'Kebertanggungjawaban di sisi undang-undang dan manusia tetap berjalan, namun Ibu dan Ayah TIDAK BOLEH menutup pintu harapan dan pintu rumah. Temani anak menempuh pembaikan yang nyata.',
    },
    step1RegulateParent: {
      en: 'Grieve privately before speaking, make dua for clarity, and resist catastrophizing ("Everything I raised is ruined!"). One dark season is a chapter, not the final ending of your child\'s soul.',
      bm: 'Menangis dan luahkan kesedihan secara bersendirian atau melalui doa dahulu, dan tahan diri daripada berfikir bahawa segala didikan anda telah gagal. Satu musim gelap hanyalah satu bab, bukan penamat hidup anak anda.',
    },
    step2BeneathBehavior: {
      en: 'Double lives grow where fear of total rejection meets unmonitored digital temptation (gambling apps, loansharks, hidden chat groups) and an immature brain trapped in shame.',
      bm: 'Kehidupan berganda tumbuh apabila ketakutan ditolak keluarga bertemu godaan digital tanpa pantauan (aplikasi judi, pinjaman haram, kumpulan rahsia) serta minda yang terperangkap dalam rasa malu.',
    },
    scripts: [
      {
        ageStages: ['middle'],
        situation: {
          en: 'Your 12-year-old has been sneaking credit card top-ups for online loot boxes or secret gambling-style games and hiding messages.',
          bm: 'Anak berusia 12 tahun secara senyap menggunakan wang kad untuk pembelian permainan berunsur judi dan menyembunyikan mesej.',
        },
        insteadOf: {
          en: 'Threatening, "You are cursed! Wait until the police take you away!"',
          bm: 'Mengugut, "Kamu anak derhaka! Tunggu polis datang tangkap kamu!"',
        },
        trySaying: {
          en: 'Taking money secretly for these games is a serious violation of trust, and starting tonight all game devices and payment methods stay locked with me. Still, I am glad this came into the light today before it grew larger. Let us sit together, list every amount owed, and build an honest plan to work it back.',
          bm: 'Mengambil wang secara rahsia untuk permainan ini ialah pelanggaran amanah yang berat, dan mulai malam ini semua peranti permainan serta akses bayaran disimpan oleh Ayah. Namun Ayah bersyukur perkara ini terbongkar hari ini sebelum menjadi lebih parah. Mari duduk bersama, senaraikan semua jumlah terlibat, dan susun pelan jujur untuk menggantinya.',
        },
        whyItWorks: {
          en: 'Stops financial/dopamine escalation early while signaling that bringing darkness into daylight brings structured repair rather than abandonment.',
          bm: 'Menghentikan ketagihan kewangan dan dopamin lebih awal sambil menunjukkan bahawa pendedahan membawa pembaikan teratur, bukan penolakan.',
        },
      },
      {
        ageStages: ['teen'],
        situation: {
          en: 'Your 17-year-old is caught in legal trouble, vandalism, or heavy secret rebellion and says, "Just kick me out, I am hopeless anyway."',
          bm: 'Anak berusia 17 tahun berdepan kes disiplin berat atau undang-undang dan berkata, "Halau sahajalah saya, saya memang sudah rosak."',
        },
        insteadOf: {
          en: 'Agreeing in anger: "Fine! Leave! You are no longer my child!"',
          bm: 'Menyahut dalam marah: "Baik! Keluar sekarang! Kamu bukan anak aku lagi!"',
        },
        trySaying: {
          en: 'Listen to me clearly: I will never kick you out, and Allah Himself commands us never to despair of His mercy. You WILL face the lawful and practical consequences of what happened, and I WILL walk into that meeting, clinic, or court beside you as your Mother/Father. We rebuild your dignity one honest day at a time.',
          bm: 'Dengar cakap Ibu dengan jelas: Ibu tidak akan sekali-kali menghalau kamu, dan Allah sendiri melarang kita berputus asa daripada rahmat-Nya. Kamu MESTI menanggung akibat undang-undang dan pembaikan yang sepatutnya, dan Ibu AKAN melangkah ke sesi kaunseling atau perjumpaan itu di sebelah kamu sebagai Ibu. Kita bina semula maruah dirimu sehari demi sehari.',
        },
        whyItWorks: {
          en: 'Balances tough lawful accountability (no bailing out consequences) with unbreakable attachment and Qur\'an 39:53 hope.',
          bm: 'Mengimbangi kebertanggungjawaban tegas tanpa menyembunyikan kesilapan bersama ikatan kasih yang tidak terputus dan harapan taubat.',
        },
      },
      {
        ageStages: ['adult'],
        situation: {
          en: 'Your 21-year-old confesses crippling online gambling debt or a long secret moral crisis and wants to start fresh.',
          bm: 'Anak dewasa berusia 21 tahun mengaku menanggung hutang judi dalam talian atau krisis akhlak rahsia dan mahu memulakan hidup baharu.',
        },
        insteadOf: {
          en: 'Either handing over blank-check bailouts silently or cutting off family ties permanently.',
          bm: 'Sama ada melunaskan semua hutang tanpa syarat perubahan atau memutuskan silaturahim selama-lamanya.',
        },
        trySaying: {
          en: 'Thank you for choosing truth over disappearing into deeper debt. Our home and our dua are always open to you. We will not pay off debts blindly without change, because real love protects your recovery; instead, we will sit down with a financial advisor, lock down betting triggers, seek counseling or AKPK guidance, and rebuild step by step.',
          bm: 'Terima kasih kerana memilih kejujuran daripada terus tenggelam dalam hutang yang lebih dalam. Rumah dan doa kami sentiasa terbuka untukmu. Kami tidak akan melunaskan hutang secara membuta tuli tanpa perubahan kerana kasih sejati menjaga pemulihanmu; sebaliknya kita duduk bersama penasihat kewangan atau AKPK, putuskan punca judi, dapatkan bimbingan kaunseling, dan bangkit semula langkah demi langkah.',
        },
        whyItWorks: {
          en: 'Protects parents from enabling cycles while keeping relational doors wide open for genuine adult transformation.',
          bm: 'Melindungi ibu bapa daripada kitaran memanjakan kesilapan sambil mengekalkan pintu hubungan terbuka untuk perubahan dewasa yang tulus.',
        },
      },
    ],
    sciencePerspective: {
      summary: {
        en: 'Sapolsky, Lembke, and Siegel show shame isolates the nervous system and triggers relapse into double lives, whereas structured accountability paired with secure attachment restores executive control.',
        bm: 'Sapolsky, Lembke, dan Siegel menunjukkan rasa malu yang membinasakan memencilkan sistem saraf dan mencetuskan pengulangan kesilapan, manakala kebertanggungjawaban berstruktur bersama ikatan kasih memulihkan kawalan diri.',
      },
      bookNumbers: [4, 14, 33, 34],
    },
    practicePerspective: {
      summary: {
        en: 'Family recovery practitioners warn against two extremes: blind financial bailouts (enabling) and angry exile. Hold real restitution, bring in professional/legal/AKPK or clinical help, and keep the relationship intact.',
        bm: 'Pengamal pemulihan keluarga mengingatkan agar menjauhi dua ekstrem: menanggung akibat secara buta atau menghalau anak. Pegang prinsip pemulihan nyata, libatkan bantuan profesional atau kaunselor, dan kekalkan ikatan keluarga.',
      },
      bookNumbers: [25, 33, 34],
    },
    islamicPerspective: {
      summary: {
        en: 'Qur\'an 39:53 ("Do not despair of the mercy of Allah") and Prophetic mentoring of young companions teach that taubah erases past stain when paired with returning people\'s rights, changing bad company, and steady companionship.',
        bm: 'Al-Quran 39:53 ("Jangan berputus asa daripada rahmat Allah") dan bimbingan Nabi SAW terhadap pemuda mengajar bahawa taubat membersihkan masa lalu apabila digandingkan dengan mengembalikan hak, menukar lingkungan kawan, dan pendampingan berterusan.',
      },
      bookNumbers: [39, 43, 46, 50],
    },
    longTermPrevention: [
      {
        en: 'Keep weekly one-on-one warmth alive even when teens seem prickly so small struggles never fester into double lives.',
        bm: 'Kekalkan masa mesra berdua setiap minggu walaupun remaja kelihatan pendiam supaya masalah kecil tidak membarah menjadi kehidupan rahsia.',
      },
      {
        en: 'Teach financial literacy, the predatory math of gambling/loot boxes, and safe digital hygiene early.',
        bm: 'Ajarkan literasi kewangan, hakikat penipuan judi atau kotak ganjaran permainan, dan kebersihan digital sejak awal.',
      },
      {
        en: 'Never tie your parental love to flawless reputation; make home the safest place to confess before a crisis explodes.',
        bm: 'Jangan pernah mengikat kasih sayang ibu bapa pada imej sempurna di mata masyarakat; jadikan rumah tempat paling selamat untuk mengaku salah sebelum krisis meletup.',
      },
    ],
  },
];
