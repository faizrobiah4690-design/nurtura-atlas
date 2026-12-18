import type { BilingualText, StudioTab } from '../types/parenting';

export interface InsightSpark {
  id: string;
  category: 'brain' | 'emotion' | 'love' | 'discipline' | 'tarbiyah';
  mythPrompt: BilingualText;
  truthReveal: BilingualText;
  oneSentenceToday: BilingualText;
  bookNumber?: number;
  studioTab?: StudioTab;
}

export const INSIGHT_SPARKS: InsightSpark[] = [
  {
    id: 'spark-01',
    category: 'brain',
    mythPrompt: {
      en: 'Myth: If a screaming toddler refuses to listen to reason, they are choosing to disrespect you.',
      bm: 'Mitos: Jika anak kecil yang menjerit enggan mendengar nasihat logik, dia sengaja melawan anda.',
    },
    truthReveal: {
      en: 'During a full meltdown, the thinking prefrontal lid lifts offline while the survival amygdala sounds an alarm. Reasoning cannot land until their body feels safe beside yours.',
      bm: 'Ketika ledakan emosi memuncak, otak atas yang berfikir terputus buat sementara manakala amigdala membunyikan penggera. Nasihat tidak akan masuk selagi tubuh anak belum berasa selamat di sisi anda.',
    },
    oneSentenceToday: {
      en: 'Say: "Your feelings are huge right now. I am right here until your body feels steady."',
      bm: 'Ucapkan: "Perasaan adik sangat besar sekarang. Ayah/Ibu ada di sini menemani sampai badan tenang."',
    },
    bookNumber: 1,
    studioTab: 'brain',
  },
  {
    id: 'spark-02',
    category: 'brain',
    mythPrompt: {
      en: 'Myth: By age 13, a teenager already has an adult brain and should never act impulsively.',
      bm: 'Mitos: Menjelang usia 13 tahun, otak remaja sudah matang sepenuhnya dan sepatutnya tidak lagi bertindak melulu.',
    },
    truthReveal: {
      en: 'Robert Sapolsky notes the prefrontal cortex (impulse brakes and long-term judgment) keeps wiring until the mid-20s. Teens feel adult-intensity emotions with under-construction brakes.',
      bm: 'Robert Sapolsky menjelaskan bahawa korteks prefrontal (brek impuls dan pertimbangan jauh) masih dibina sehingga pertengahan usia 20-an. Remaja merasai emosi sebesar orang dewasa dengan brek yang belum siap.',
    },
    oneSentenceToday: {
      en: 'Say: "Let us sleep on this tonight and decide calmly together tomorrow afternoon."',
      bm: 'Ucapkan: "Mari kita berehat dahulu malam ini dan buat keputusan dengan tenang esok petang."',
    },
    bookNumber: 14,
    studioTab: 'neurobiology',
  },
  {
    id: 'spark-03',
    category: 'emotion',
    mythPrompt: {
      en: 'Myth: Winning an argument while both parent and child are furious solves the problem faster.',
      bm: 'Mitos: Menang berhujah ketika ibu bapa dan anak sama-sama marah akan mempercepatkan penyelesaian.',
    },
    truthReveal: {
      en: 'Paul Ekman discovered the Emotional Refractory Period: during acute anger, the brain filters out evidence that contradicts its threat story. Pausing 10 minutes restores real listening.',
      bm: 'Paul Ekman mendapati wujudnya Fasa Refrakter Emosi: ketika marah memuncak, otak menolak bukti yang bercanggah dengan rasa terancam. Berehat 10 minit memulihkan keupayaan mendengar.',
    },
    oneSentenceToday: {
      en: 'Say: "My voice is getting sharp. I care about us too much to argue angry, let us pause ten minutes."',
      bm: 'Ucapkan: "Suara saya mula keras. Saya terlalu sayangkan hubungan kita untuk bertengkar ketika marah; mari berhenti sepuluh minit."',
    },
    bookNumber: 26,
    studioTab: 'neurobiology',
  },
  {
    id: 'spark-04',
    category: 'emotion',
    mythPrompt: {
      en: 'Myth: Hunger, exhaustion, and rushing have nothing to do with how sharply we judge our children.',
      bm: 'Mitos: Rasa lapar, letih, dan tergesa-gesa tiada kaitan dengan cara kita menghukum anak.',
    },
    truthReveal: {
      en: 'Lisa Feldman Barrett’s Body Budget (allostasis) science shows depleted sleep and glucose make neutral child noise feel like personal defiance. Tend your body budget before disciplining.',
      bm: 'Kajian Bajet Badan oleh Lisa Feldman Barrett menunjukkan kurang tidur dan keletihan menjadikan suara anak yang biasa terasa seperti cabaran peribadi. Jaga tenaga tubuh sebelum menegur.',
    },
    oneSentenceToday: {
      en: 'Say: "I am running on empty right now. Let me drink water and breathe before I answer."',
      bm: 'Ucapkan: "Tenaga saya sedang rendah sekarang. Beri saya seminit minum air dan bernafas sebelum menjawab."',
    },
    bookNumber: 4,
    studioTab: 'reset',
  },
  {
    id: 'spark-05',
    category: 'discipline',
    mythPrompt: {
      en: 'Myth: Gentle parenting means avoiding firm limits so your child never feels frustrated.',
      bm: 'Mitos: Keibubapaan lembut bermaksud tiada sempadan tegas supaya anak tidak berasa kecewa.',
    },
    truthReveal: {
      en: 'Calm boundaries are essential for safety; warmth without limits leaves children anxious. True leadership pairs unwavering kindness with non-negotiable structure without yelling.',
      bm: 'Sempadan yang tenang sangat penting untuk keselamatan; kasih tanpa batas membuat anak cemas. Kepimpinan sejati menggabungkan kelembutan dengan ketegasan yang jelas tanpa menengking.',
    },
    oneSentenceToday: {
      en: 'Say: "I love you too much to let you hit, and I will sit right here while you are mad about the rule."',
      bm: 'Ucapkan: "Ayah/Ibu sayangkan adik, jadi tidak boleh memukul; ayah/ibu temani di sini sementara adik melepaskan rasa marah."',
    },
    bookNumber: 2,
    studioTab: 'scenario',
  },
  {
    id: 'spark-06',
    category: 'discipline',
    mythPrompt: {
      en: 'Myth: Harsh punishment for lying teaches children to tell the truth next time.',
      bm: 'Mitos: Hukuman keras terhadap pembohongan mendidik anak supaya bercakap benar selepas itu.',
    },
    truthReveal: {
      en: 'NurtureShock research reveals fear of harsh anger trains children to conceal evidence more skillfully. Making truth emotionally safe ("honesty keeps trust strong") doubles confession rates.',
      bm: 'Kajian dalam NurtureShock membuktikan ketakutan terhadap hukuman keras melatih anak menyembunyikan bukti dengan lebih kemas. Ruang jujur yang selamat menggandakan keberanian mengaku salah.',
    },
    oneSentenceToday: {
      en: 'Say: "I promise not to explode if you tell me the truth. Mistakes can be fixed together."',
      bm: 'Ucapkan: "Saya janji tidak akan menjerit jika awak berterus terang. Kesilapan boleh dibaiki bersama-sama."',
    },
    bookNumber: 16,
    studioTab: 'scenario',
  },
  {
    id: 'spark-07',
    category: 'love',
    mythPrompt: {
      en: 'Myth: Intense pre-marital romantic infatuation proves clear-headed compatibility for marriage.',
      bm: 'Mitos: Perasaan cinta membuak-buak sebelum nikah membuktikan keserasian akal yang jelas untuk berumah tangga.',
    },
    truthReveal: {
      en: 'Helen Fisher’s fMRI studies show early infatuation floods VTA dopamine while suppressing prefrontal critical judgment. Waiting for covenant protects clear-headed vetting before emotional surrender.',
      bm: 'Kajian fMRI Helen Fisher menunjukkan keghairahan awal membanjiri dopamin sambil merendahkan pertimbangan kritis prefrontal. Menjaga batas sebelum ikatan sah memelihara kejernihan akal.',
    },
    oneSentenceToday: {
      en: 'Say: "Real love honors your dignity and waits until both minds and hearts are guarded in covenant."',
      bm: 'Ucapkan: "Cinta sejati memelihara maruah dirimu dan menunggu ikatan yang sah agar akal serta hati sentiasa terjaga."',
    },
    bookNumber: 43,
    studioTab: 'neurobiology',
  },
  {
    id: 'spark-08',
    category: 'love',
    mythPrompt: {
      en: 'Myth: Ignoring explicit media or awkward puberty questions protects children’s innocence.',
      bm: 'Mitos: Mendiamkan persoalan akil baligh atau bahaya bahan lucah memelihara kesucian anak.',
    },
    truthReveal: {
      en: 'Anna Lembke and Jonathan Haidt show phones deliver hyper-stimulating explicit content to developing dopamine pathways early. Calm, dignified parent talks beat peers and algorithms every time.',
      bm: 'Anna Lembke dan Jonathan Haidt mengingatkan bahawa telefon mendedahkan bahan rangsangan melampau kepada laluan dopamin anak terlalu awal. Bimbingan ibu bapa yang tenang jauh lebih selamat daripada rakan atau algoritma.',
    },
    oneSentenceToday: {
      en: 'Say: "Whenever you see anything confusing or uncomfortable on a screen, you can bring it to me without shame."',
      bm: 'Ucapkan: "Bila-bila masa awak ternampak perkara mengelirukan di skrin, bawa kepada ayah/ibu tanpa rasa malu atau takut."',
    },
    bookNumber: 36,
    studioTab: 'neurobiology',
  },
  {
    id: 'spark-09',
    category: 'tarbiyah',
    mythPrompt: {
      en: 'Myth: Islamic tarbiyah is mostly memorizing rules and religious drills before age seven.',
      bm: 'Mitos: Tarbiyah Islami hanyalah menghafal peraturan dan latih tubi ibadah sebelum usia tujuh tahun.',
    },
    truthReveal: {
      en: 'Abdullah Nasih Ulwan organizes Tarbiyah across seven holistic pillars: Faith, Character, Body, Mind, Emotional Security, Social Service, and Modesty, led first by parental example (qudwah).',
      bm: 'Abdullah Nasih Ulwan menyusun Tarbiyah merentas tujuh teras menyeluruh: Iman, Akhlak, Jasmani, Akal, Kesejahteraan Jiwa, Sosial, dan Haya, yang didahului oleh teladan ibu bapa.',
    },
    oneSentenceToday: {
      en: 'Say: "Let us thank Allah for this rain and walk outside together for twenty minutes."',
      bm: 'Ucapkan: "Mari kita syukuri hujan rahmat Allah ini dan berjalan menikmati udara luar bersama dua puluh minit."',
    },
    bookNumber: 36,
    studioTab: 'tarbiyah',
  },
  {
    id: 'spark-10',
    category: 'tarbiyah',
    mythPrompt: {
      en: 'Myth: Threatening children with God’s anger builds lifelong devotion to Salah.',
      bm: 'Mitos: Menakut-nakutkan anak dengan kemurkaan Tuhan membina kecintaan sepanjang hayat terhadap solat.',
    },
    truthReveal: {
      en: 'The Prophet SAW built seven years of gentle affection, joyful masjid belonging, and calm parental companionship before expecting consistency at age ten. Fear breeds avoidance; warmth breeds love.',
      bm: 'Nabi SAW membina tujuh tahun kasih sayang, rasa mesra di masjid, dan teladan lembut sebelum ketekunan usia sepuluh tahun. Rasa takut melahirkan pelarian; kehangatan melahirkan cinta.',
    },
    oneSentenceToday: {
      en: 'Say: "Salah is our five-minute rest with Allah who loves us. Come stand right beside me."',
      bm: 'Ucapkan: "Solat ialah rehat lima minit kita bersama Allah yang Maha Penyayang. Mari berdiri di sebelah ayah/ibu."',
    },
    bookNumber: 38,
    studioTab: 'scenario',
  },
  {
    id: 'spark-11',
    category: 'brain',
    mythPrompt: {
      en: 'Myth: Talking about painful feelings makes children dwell on them longer.',
      bm: 'Mitos: Menyebut perasaan sedih atau takut membuat anak semakin larut dalam kesedihan.',
    },
    truthReveal: {
      en: '"Name It to Tame It" shows putting raw right-brain emotion into simple language engages left-brain soothing circuits and measurably reduces amygdala alarm.',
      bm: 'Prinsip "Name It to Tame It" membuktikan menamakan emosi dengan kata-kata ringkas mengaktifkan litar penenang otak kiri dan meredakan amigdala.',
    },
    oneSentenceToday: {
      en: 'Say: "It looks like your heart felt left out at school today. Tell me the hardest part."',
      bm: 'Ucapkan: "Nampak macam hati awak rasa tersisih di sekolah hari ini. Ceritakan bahagian yang paling berat tadi."',
    },
    bookNumber: 1,
    studioTab: 'translator',
  },
  {
    id: 'spark-12',
    category: 'emotion',
    mythPrompt: {
      en: 'Myth: Apologizing to your child weakens parental authority.',
      bm: 'Mitos: Memohon maaf kepada anak menjatuhkan wibawa ibu bapa.',
    },
    truthReveal: {
      en: 'Rupture without repair teaches children that power means never taking responsibility. Sincere parental apology models humility, emotional safety, and real-life repentance (tawbah).',
      bm: 'Ketegangan tanpa pembaikan mengajar anak bahawa kuasa bermakna tidak pernah mengaku salah. Permohonan maaf yang tulus menunjukkan tawaduk dan taubat yang hidup.',
    },
    oneSentenceToday: {
      en: 'Say: "I yelled earlier because I was overwhelmed, not because you are bad. I am sorry, let us restart."',
      bm: 'Ucapkan: "Tadi ayah/ibu terjerit kerana terlalu penat, bukan kerana awak jahat. Maafkan ayah/ibu, mari kita mula semula."',
    },
    bookNumber: 3,
    studioTab: 'translator',
  },
  {
    id: 'spark-13',
    category: 'discipline',
    mythPrompt: {
      en: 'Myth: Calling a sibling "the smart one" or "the naughty one" motivates them to improve.',
      bm: 'Mitos: Melabel anak sebagai "yang rajin" atau "yang degil" mendorong mereka berubah.',
    },
    truthReveal: {
      en: 'Faber and Mazlish ("Siblings Without Rivalry") show comparison and role labels freeze sibling resentment. Describe the concrete action needed without branding their character.',
      bm: 'Faber dan Mazlish menunjukkan perbandingan dan label membekukan iri hati adik-beradik. Nyatakan tindakan yang diperlukan tanpa menghukum sifat diri mereka.',
    },
    oneSentenceToday: {
      en: 'Say: "Toys stay on the mat and hands stay gentle. How can you two divide the track fairly?"',
      bm: 'Ucapkan: "Mainan kekal di tikar dan tangan kekal lembut. Bagaimana kamu berdua boleh bahagikan laluan ini dengan adil?"',
    },
    bookNumber: 28,
    studioTab: 'scenario',
  },
  {
    id: 'spark-14',
    category: 'brain',
    mythPrompt: {
      en: 'Myth: Flashcards and early academic drills build smarter toddlers than free outdoor play.',
      bm: 'Mitos: Kad imbasan dan latihan akademik awal lebih mencerdaskan anak kecil berbanding bermain bebas di luar.',
    },
    truthReveal: {
      en: 'Golinkoff and Hirsh-Pasek ("Einstein Never Used Flashcards") plus Louv ("Last Child in the Woods") prove playful exploration, conversation, and nature grow executive attention far deeper.',
      bm: 'Kajian membuktikan penerokaan melalui permainan, perbualan mesra, dan alam semula jadi membina tumpuan eksekutif jauh lebih kukuh daripada hafalan tergesa-gesa.',
    },
    oneSentenceToday: {
      en: 'Say: "Let us leave the workbook for twenty minutes and see what insects live under that log."',
      bm: 'Ucapkan: "Kita rehatkan buku latihan dua puluh minit dan lihat makhluk kecil di taman."',
    },
    bookNumber: 18,
    studioTab: 'tarbiyah',
  },
  {
    id: 'spark-15',
    category: 'emotion',
    mythPrompt: {
      en: 'Myth: When our minds jump to "Why are you always lazy?", we are being objective.',
      bm: 'Mitos: Apabila terlintas fikiran "Kenapa awak selalu malas?", kita sedang menilai secara objektif.',
    },
    truthReveal: {
      en: 'Steven Pinker highlights motivated reasoning and myside bias: under stress, our minds invent harsh character stories to justify impatience. Look for lagging skills or fatigue first.',
      bm: 'Steven Pinker menjelaskan bias alasan bermotif: ketika tertekan, minda mencipta label watak yang keras untuk membenarkan ketidaksabaran. Periksa keletihan atau kemahiran yang belum cukup dahulu.',
    },
    oneSentenceToday: {
      en: 'Say: "Starting big chores feels overwhelming alone. Let us do the first five minutes side by side."',
      bm: 'Ucapkan: "Memulakan kerja besar seorang diri memang terasa berat. Mari kita buat lima minit pertama bersama-sama."',
    },
    bookNumber: 8,
    studioTab: 'neurobiology',
  },
  {
    id: 'spark-16',
    category: 'tarbiyah',
    mythPrompt: {
      en: 'Myth: Holding a crying newborn spoils them and makes them clingy.',
      bm: 'Mitos: Mendukung bayi yang menangis akan memanjakannya dan menjadikannya mengada-ngada.',
    },
    truthReveal: {
      en: 'During the fourth trimester, Harvey Karp and developmental neuroscience show responsive holding and the 5 S’s womb shush calm immature nervous systems and wire lifelong security.',
      bm: 'Pada trimester keempat, dakapan responsif dan bunyi rahim 5 S menenangkan sistem saraf bayi yang masih baharu serta menanam rasa selamat sepanjang hayat.',
    },
    oneSentenceToday: {
      en: 'Say (or whisper softly): "You are safe in my arms, little amanah. I hear you."',
      bm: 'Bisikkan perlahan: "Anak amanah yang disayangi, awak selamat dalam dakapan ini."',
    },
    bookNumber: 29,
    studioTab: 'reset',
  },
  {
    id: 'spark-17',
    category: 'discipline',
    mythPrompt: {
      en: 'Myth: Rescuing kids from every small homework struggle or B grade protects their future.',
      bm: 'Mitos: Menyelamatkan anak daripada setiap kesukaran kerja rumah atau markah B melindungi masa depan mereka.',
    },
    truthReveal: {
      en: 'Jessica Lahey ("The Gift of Failure") and Julie Lythcott-Haims show small, safe setbacks build real-world competence, whereas anxious hovering fuels adult helplessness.',
      bm: 'Kegagalan kecil yang selamat membina kecekapan diri sebenar, manakala kawalan melampau menyuburkan rasa tidak berdaya apabila dewasa.',
    },
    oneSentenceToday: {
      en: 'Say: "I know that problem feels tough. Try your way first, and tell me what strategy you want to test next."',
      bm: 'Ucapkan: "Soalan itu memang mencabar. Cuba cara awak dahulu, kemudian kongsikan langkah mana yang mahu diuji seterusnya."',
    },
    bookNumber: 34,
    studioTab: 'translator',
  },
  {
    id: 'spark-18',
    category: 'love',
    mythPrompt: {
      en: 'Myth: Single mothers or single fathers must somehow become two people at once.',
      bm: 'Mitos: Ibu tunggal atau ayah tunggal mesti memaksa diri menjadi dua orang serentak.',
    },
    truthReveal: {
      en: 'Strong solo parenting relies on steady calm rather than exhaustion, plus recruiting a vetted village of uncles, aunts, grandparents, or mentors so teens receive healthy role models without parentification.',
      bm: 'Keibubapaan tunggal yang teguh bergantung pada ketenangan yang terjaga serta sokongan "kampung" yang dipercayai seperti datuk nenek, ibu saudara, atau mentor agar anak mendapat teladan sihat.',
    },
    oneSentenceToday: {
      en: 'Say: "You do not have to carry adult worries for me. My job is to parent; your job is to grow."',
      bm: 'Ucapkan: "Awak tidak perlu memikul kerisauan orang dewasa untuk ayah/ibu. Tugas ayah/ibu memimpin; tugas awak membesar dengan tenang."',
    },
    bookNumber: 3,
    studioTab: 'reset',
  },
  {
    id: 'spark-19',
    category: 'emotion',
    mythPrompt: {
      en: 'Myth: Children learn how to handle stress from what we preach on calm weekends.',
      bm: 'Mitos: Anak belajar mengurus tekanan daripada nasihat panjang kita pada hujung minggu.',
    },
    truthReveal: {
      en: 'Jaak Panksepp and attachment science show children absorb emotional regulation from how we handle our own 6 PM exhaustion. Your 60-second breath teaches louder than any lecture.',
      bm: 'Anak menyerap cara mengurus tekanan daripada sikap kita ketika penat di waktu petang. Tarikan nafas tenang anda selama 60 saat mengajar lebih kuat daripada seribu leteran.',
    },
    oneSentenceToday: {
      en: 'Say: "Wait five seconds while I take one long exhale so I can answer you kindly."',
      bm: 'Ucapkan: "Tunggu lima saat, ayah/ibu tarik dan hembus nafas perlahan dahulu supaya dapat menjawab dengan lembut."',
    },
    bookNumber: 27,
    studioTab: 'reset',
  },
  {
    id: 'spark-20',
    category: 'brain',
    mythPrompt: {
      en: 'Myth: Emotional sensitivity in teens is manipulation; logical reasoning should override feelings.',
      bm: 'Mitos: Kepekaan emosi remaja hanyalah helah; akal logik sepatutnya memadamkan perasaan.',
    },
    truthReveal: {
      en: 'Antonio Damasio ("Descartes’ Error") proved healthy emotion is essential for sound decision-making. Validating feelings does not surrender wisdom; it unlocks prefrontal clarity.',
      bm: 'Antonio Damasio membuktikan emosi yang sihat penting untuk membuat keputusan bijak. Mengakui perasaan bukan bermakna mengalah; ia membuka pintu akal yang jernih.',
    },
    oneSentenceToday: {
      en: 'Say: "I hear how strongly this matters to you. Let us look at the facts together once we both feel heard."',
      bm: 'Ucapkan: "Ayah/Ibu dengar betapa pentingnya perkara ini buat awak. Mari kita semak langkah seterusnya bersama setelah hati lega."',
    },
    bookNumber: 9,
    studioTab: 'neurobiology',
  },
  {
    id: 'spark-21',
    category: 'discipline',
    mythPrompt: {
      en: 'Myth: Kids cooperate better when parents offer big rewards or constant praise ("You are a genius!").',
      bm: 'Mitos: Anak lebih rajin apabila dipuji melangit ("Awak memang budak paling bijak!").',
    },
    truthReveal: {
      en: 'Descriptive praise ("You focused for 20 minutes and finished every line") builds resilience, whereas inflated talent labels make kids terrified of trying harder challenges.',
      bm: 'Pujian yang spesifik kepada usaha ("Awak tekun dua puluh minit hingga siap") membina daya tahan, manakala label "paling bijak" membuat anak takut mencuba cabaran baharu.',
    },
    oneSentenceToday: {
      en: 'Say: "I noticed you kept trying even when the third step felt frustrating."',
      bm: 'Ucapkan: "Ayah/Ibu nampak awak terus mencuba walaupun langkah ketiga tadi agak sukar."',
    },
    bookNumber: 12,
    studioTab: 'translator',
  },
  {
    id: 'spark-22',
    category: 'tarbiyah',
    mythPrompt: {
      en: 'Myth: Household privacy rules (knocking, dressing behind doors) are awkward topics to delay until puberty.',
      bm: 'Mitos: Adab privasi rumah (mengetuk pintu, batas aurat bilik) ialah topik kekok yang perlu ditangguh hingga baligh.',
    },
    truthReveal: {
      en: 'Guided by Surah al-Nur (24:58), normalizing knocking, body-safety names, and respectful privacy from age four builds calm modesty (haya) without secrecy or shame.',
      bm: 'Berpandukan Surah al-Nur (24:58), membiasakan mengetuk pintu dan batas tubuh sejak usia empat tahun menanam sifat malu yang sihat tanpa rasa takut atau berahsia.',
    },
    oneSentenceToday: {
      en: 'Say: "In our home everyone knocks before opening a closed door, parents and kids alike."',
      bm: 'Ucapkan: "Di rumah kita semua orang mengetuk pintu sebelum masuk bilik bertutup, termasuk ibu, ayah, dan anak-anak."',
    },
    bookNumber: 36,
    studioTab: 'tarbiyah',
  },
  {
    id: 'spark-23',
    category: 'love',
    mythPrompt: {
      en: 'Myth: If a teen falls into a major mistake, strict distance teaches them how serious it was.',
      bm: 'Mitos: Jika remaja melakukan kesilapan besar, menjauhkan diri secara keras mengajar mereka betapa berat kesalahan itu.',
    },
    truthReveal: {
      en: 'Isolation drives desperate teens deeper into secret double lives and predatory peers. Qur’an 39:53 pairs clear moral accountability with an unshakable door of mercy and return home.',
      bm: 'Pengasingan menolak remaja yang terdesak ke dalam kehidupan berganda dan pengaruh luar. Surah al-Zumar 39:53 menggandingkan kebertanggungjawaban dengan pintu taubat dan pulang yang sentiasa terbuka.',
    },
    oneSentenceToday: {
      en: 'Say: "What happened is serious and we will face consequences honestly, yet you will never lose my home or mercy."',
      bm: 'Ucapkan: "Perkara ini berat dan kita akan hadapi akibatnya dengan jujur, namun rumah ini tidak akan pernah menutup pintu untukmu."',
    },
    bookNumber: 43,
    studioTab: 'scenario',
  },
  {
    id: 'spark-24',
    category: 'emotion',
    mythPrompt: {
      en: 'Myth: Distracting our attention across phones during dinner does not affect our children’s trust.',
      bm: 'Mitos: Membahagikan tumpuan dengan telefon ketika makan malam tidak menjejaskan kepercayaan anak.',
    },
    truthReveal: {
      en: 'Maria Konnikova and Daniel Siegel show undivided presence is the currency of attachment. Ten screen-free minutes of warm eye contact fills a child’s emotional tank faster than an hour of divided company.',
      bm: 'Kehadiran penuh tanpa gangguan skrin ialah nadi ikatan kasih. Sepuluh minit bertentang mata tanpa telefon mengisi tangki emosi anak jauh lebih penuh daripada sejam bersama sambil melayari skrin.',
    },
    oneSentenceToday: {
      en: 'Say: "My phone is parked on the shelf for the next twenty minutes. I am all yours."',
      bm: 'Ucapkan: "Telefon ayah/ibu berehat di rak dua puluh minit ini. Masa ini sepenuhnya untuk kita berdua."',
    },
    bookNumber: 3,
    studioTab: 'brain',
  },
];
