import type { BilingualText } from '../../types/parenting';

export interface RichPosterMeta {
  accentWord: BilingualText;
  points: BilingualText[];
  scriptSwap?: {
    insteadOf: BilingualText;
    trySaying: BilingualText;
  };
  line?: BilingualText;
  hook?: BilingualText;
}

export const BOOK_POSTER_META: Record<number, RichPosterMeta> = {
  1: {
    accentWord: { en: 'flooded brain', bm: 'otaknya sedang banjir' },
    points: [
      {
        en: 'Naming big feelings helps left logic soothe right-brain emotional storms.',
        bm: 'Menamakan perasaan besar membantu otak logik menenangkan badai emosi kanan.',
      },
      {
        en: 'Downstairs meltdowns need warm comfort before upstairs rules can land.',
        bm: 'Tantrum otak bawah memerlukan dakapan selamat sebelum peraturan dapat diterima.',
      },
      {
        en: 'Short physical movement resets stuck anger faster than long lectures.',
        bm: 'Pergerakan fizikal ringkas melegakan marah tersekat lebih pantas daripada leteran.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Stop crying. It is just plastic blocks over nothing.',
        bm: 'Berhenti menangis. Blok plastik sahaja pun bukan benda besar.',
      },
      trySaying: {
        en: 'Your tall tower crashed all at once. Let me hold you until your chest feels steady again.',
        bm: 'Menara tinggi itu runtuh sekali gus. Mari berpelukan sebentar sehingga dada kembali lega semula.',
      },
    },
  },
  2: {
    accentWord: { en: 'to teach', bm: 'mendidik' },
    points: [
      {
        en: 'Chasing compliance with fear breeds hiding rather than lasting character.',
        bm: 'Mengejar patuh melalui takut melahirkan sikap berahsia, bukan akhlak kekal.',
      },
      {
        en: 'Fewer calm words during flare-ups prevent sensory overload and preserve dignity.',
        bm: 'Kurangkan kata ketika anak tegang supaya deria tidak sarat.',
      },
      {
        en: 'Staying nearby in time-in wires self-regulation better than lonely exile.',
        bm: 'Menemani anak di sisi membina kawalan diri berbanding pengasingan.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Go to your room right now. Bad kids hit and lose dessert.',
        bm: 'Masuk bilik sekarang. Budak jahat suka pukul dan tiada pencuci mulut.',
      },
      trySaying: {
        en: 'I will not let you hit. Let us breathe slowly together, then check on your sister.',
        bm: 'Ibu tidak benarkan pukul. Mari tarik nafas perlahan bersama sebelum jenguk adik.',
      },
    },
  },
  3: {
    accentWord: { en: 'presence', bm: 'kehadiran anda' },
    points: [
      {
        en: 'Showing up safely, seen, and soothed builds stronger resilience than classes.',
        bm: 'Hadir dengan selamat dan memahami membina ketabahan melebihi kelas tambahan.',
      },
      {
        en: 'Look past surface defiance to notice the need hiding beneath behavior.',
        bm: 'Lihat keperluan yang tersembunyi di sebalik sikap membantah anak.',
      },
      {
        en: 'Standing beside hard tears teaches children painful waves remain survivable.',
        bm: 'Menemani tangisan mengajar anak bahawa rasa perit mampu dilalui.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'If you put shoes on faster, I would not have yelled earlier.',
        bm: 'Kalau kamu pakai kasut cepat tadi, Ibu tidak akan menjerit.',
      },
      trySaying: {
        en: 'I yelled when I felt rushed. That was on me, not you. Can we hug and restart?',
        bm: 'Ibu menjerit sebab tergesa-gesa tadi. Itu silap Ibu. Boleh kita peluk dan mula semula?',
      },
    },
  },
  4: {
    accentWord: { en: 'healed story', bm: 'luka silam' },
    points: [
      {
        en: 'Unprocessed childhood wounds often return as sudden snapping or rigid control.',
        bm: 'Luka kecil yang terpendam kerap muncul sebagai amarah atau kawalan ketat.',
      },
      {
        en: 'Making coherent sense of your past protects your child from repeating it.',
        bm: 'Memahami kisah silam diri melindungi anak daripada mewarisi pola sama.',
      },
      {
        en: 'Naming an old trigger silently gives you freedom to respond gently.',
        bm: 'Menyedari pencetus lama dalam diam membuka ruang reaksi lebih lembut.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Stop crying right now or I will leave you here alone.',
        bm: 'Berhenti menangis sekarang atau Ibu tinggalkan kamu di sini.',
      },
      trySaying: {
        en: 'I am right here beside you. Take your time to breathe, then tell me what feels hard.',
        bm: 'Ibu ada tepat di sini. Tarik nafas dahulu, kemudian ceritakan apa yang terasa berat.',
      },
    },
  },
  5: {
    accentWord: { en: 'safety', bm: 'rasa selamat' },
    points: [
      {
        en: 'Calm pregnancy support and maternal rest protect early infant brain wiring.',
        bm: 'Sokongan tenang dan rehat ibu ketika hamil menjaga saraf awal bayi.',
      },
      {
        en: 'Warm touch, breastfeeding, and responsive care steady lifelong stress pathways.',
        bm: 'Sentuhan hangat dan penjagaan responsif menstabilkan tindak balas stres awal.',
      },
      {
        en: 'Early screen exposure steals face-to-face chatter needed for expressive speech.',
        bm: 'Skrin awal merampas bualan dua hala yang diperlukan bagi bahasa bayi.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Here is a tablet so you stop falling behind other babies.',
        bm: 'Ambil tablet ini supaya kamu tidak ketinggalan dengan bayi lain.',
      },
      trySaying: {
        en: 'Your brain builds language from real voices and warm eyes. Let us talk about this fruit.',
        bm: 'Otak adik bina bahasa melalui suara dan pandangan mata. Mari bualkan buah ini.',
      },
    },
  },
  6: {
    accentWord: { en: 'held tears', bm: 'tangisan yang didakap' },
    points: [
      {
        en: 'Young infants learn self-soothing only after reliable comfort from caring adults.',
        bm: 'Bayi belajar menenangkan diri selepas kerap ditenangkan orang dewasa.',
      },
      {
        en: 'Shouting and shaming flood cortisol and pause curiosity and moral learning.',
        bm: 'Jeritan dan penghinaan menaikkan kortisol lalu menutup minat belajar.',
      },
      {
        en: 'Rough-and-tumble joyful play releases brain chemicals that soften anxiety naturally.',
        bm: 'Permainan aktif penuh tawa melepaskan bahan kimia otak penenang cemas.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Wait outside the door and cry until you learn to stop.',
        bm: 'Tunggu luar pintu dan menangis sampai berhenti sendiri.',
      },
      trySaying: {
        en: 'I hear you, sayang. I am holding you close and you are completely safe with me.',
        bm: 'Ibu dengar, sayang. Ibu peluk rapat di sini dan kamu benar-benar selamat.',
      },
    },
  },
  7: {
    accentWord: { en: 'every feeling', bm: 'semua perasaan' },
    points: [
      {
        en: 'Welcome anger, grief, and fear fully while keeping unsafe hands firmly stopped.',
        bm: 'Terima rasa marah dan sedih sambil hentikan perbuatan kasar secara tegas.',
      },
      {
        en: 'Catch small frowns early so emotion coaching stays calm and brief.',
        bm: 'Kesan riak muram awal supaya bimbingan emosi kekal ringkas dan tenang.',
      },
      {
        en: 'Sit inside disappointment quietly before rushing to cheerfulness or quick fixes.',
        bm: 'Temani kekecewaan seketika sebelum tergesa-gesa menawarkan penyelesaian pantas.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Why cry over a tiny contest? You simply did not practice enough.',
        bm: 'Kenapa menangis kerana pertandingan kecil? Mungkin kurang berlatih.',
      },
      trySaying: {
        en: 'Feeling left out stings after working hard. Let us sit together quietly while you feel sad.',
        bm: 'Pedih rasanya disisihkan selepas penat berlatih. Mari duduk bersama sementara hati bersedih.',
      },
    },
  },
  8: {
    accentWord: { en: 'do well', bm: 'berkelakuan baik' },
    points: [
      {
        en: 'Sticker charts and harsh consequences never fix a missing flexibility skill.',
        bm: 'Carta bintang dan hukuman keras tidak merawat kemahiran belum matang.',
      },
      {
        en: 'Solve recurring flashpoints together during calm evenings before friction returns.',
        bm: 'Selesaikan isu berulang pada waktu tenang sebelum geseran muncul lagi.',
      },
      {
        en: 'Dropping minor battles strategically preserves trust for your highest home priorities.',
        bm: 'Melepaskan isu kecil sementara memelihara hubungan bagi keutamaan utama rumah.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Put that shirt on now or weekend outings are cancelled.',
        bm: 'Pakai baju itu sekarang atau aktiviti hujung minggu dibatalkan.',
      },
      trySaying: {
        en: 'Let us skip the blue shirt debate today and plan smoother mornings together tonight.',
        bm: 'Kita ketepikan baju biru hari ini dan rancang pagi lebih lancar malam nanti.',
      },
    },
  },
  9: {
    accentWord: { en: 'feel heard', bm: 'rasa didengari' },
    points: [
      {
        en: 'Children accept parental guidance far more willingly after feeling genuinely understood.',
        bm: 'Anak lebih rela menerima teguran selepas suara mereka benar-benar difahami.',
      },
      {
        en: 'Clashes over rooms or homework shrink when both concerns sit openly.',
        bm: 'Pertengkaran rutin reda apabila kedua-dua kebimbangan dibentang secara jujur.',
      },
      {
        en: 'Safe respectful disagreement at home prepares teens to resist peer pressure.',
        bm: 'Ruang berbeza pandangan secara hormat melatih remaja menolak tekanan rakan.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'You have no choice. Every kid goes to extra tuition classes.',
        bm: 'Tiada pilihan. Semua kawan pergi kelas tuisyen tambahan.',
      },
      trySaying: {
        en: 'Saturday tuition looks heavy for you. Tell me what feels hard so we can adjust.',
        bm: 'Tuisyen Sabtu nampak berat. Ceritakan kesukaran kamu supaya jadual boleh disesuaikan.',
      },
    },
  },
  10: {
    accentWord: { en: 'calm habits', bm: 'tabiat tenang' },
    points: [
      {
        en: 'Positive opposite rehearsals wire lasting habits far better than anger.',
        bm: 'Latihan perlakuan positif menanam tabiat kekal melebihi marah.',
      },
      {
        en: 'Repeating requests three times trains children to wait for shouting.',
        bm: 'Mengulang arahan berkali-kali melatih anak menunggu suara naik.',
      },
      {
        en: 'Specific warm praise right after effort reinforces cooperation immediately.',
        bm: 'Pujian tepat serta-merta selepas usaha mengukuhkan kerjasama anak.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Turn that screen off right now or lose television all week.',
        bm: 'Tutup skrin sekarang atau tiada televisyen sepanjang minggu.',
      },
      trySaying: {
        en: 'Let us practice handing over the remote calmly when our timer rings this afternoon.',
        bm: 'Mari berlatih serah alat kawalan dengan tenang apabila pemasa berbunyi petang ini.',
      },
    },
  },
  11: {
    accentWord: { en: 'kind and firm', bm: 'mesra dan tegas' },
    points: [
      {
        en: 'Encouragement changes conduct more durably than making children feel worse.',
        bm: 'Galakan membina mengubah sikap lebih kekal daripada rasa malu.',
      },
      {
        en: 'Safe natural consequences teach accountability without lecturing or scolding.',
        bm: 'Akibat semula jadi yang selamat mengajar tanggungjawab tanpa bebelan.',
      },
      {
        en: 'A child-chosen calm corner helps feelings settle before returning to repair.',
        bm: 'Sudut tenang pilihan anak meredakan emosi sebelum kembali berbaik.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'You never listen. Go thirsty and stop complaining to me later.',
        bm: 'Tidak pernah dengar cakap. Biar haus dan jangan mengadu nanti.',
      },
      trySaying: {
        en: 'What is your plan to stay hydrated today if you leave your bottle behind?',
        bm: 'Apa rancangan kamu menjaga minum hari ini jika botol tertinggal?',
      },
    },
  },
  12: {
    accentWord: { en: 'fewer words', bm: 'kurang berleter' },
    points: [
      {
        en: 'Dismissing small upsets pushes kids to shout louder to prove pain.',
        bm: 'Menafikan rasa kecil membuatkan anak menjerit lebih kuat agar difahami.',
      },
      {
        en: 'Describe what you see objectively instead of attacking character or motives.',
        bm: 'Nyatakan keadaan dilihat secara tenang tanpa menyerang peribadi anak.',
      },
      {
        en: 'Choices and making amends preserve dignity while teaching real responsibility.',
        bm: 'Pilihan dan langkah pembaikan memelihara maruah sambil menyemai amanah.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'How many times must I tell you about your muddy shoes?',
        bm: 'Berapa kali perlu diulang tentang kasut berlumpur kamu itu?',
      },
      trySaying: {
        en: 'I see muddy shoes on the clean rug. They belong neatly on the wooden rack.',
        bm: 'Ibu nampak kasut berlumpur atas permaidani bersih. Tempatnya kemas di rak kayu.',
      },
    },
  },
  13: {
    accentWord: { en: 'play reaches', bm: 'bermain lebih berkesan' },
    points: [
      {
        en: 'Hungry, tired, or rushed preschoolers literally lack brakes to cooperate.',
        bm: 'Anak prasekolah yang lapar atau letih belum punya brek bekerjasama.',
      },
      {
        en: 'Concrete actions, silly voices, and stories outperform long adult logic.',
        bm: 'Tindakan nyata dan cerita ceria mengatasi hujah panjang orang dewasa.',
      },
      {
        en: 'Turning transitions into quick games saves time over morning battles.',
        bm: 'Menukar rutin peralihan kepada permainan jimat masa daripada bergaduh.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Stop stalling and climb into the car right now.',
        bm: 'Berhenti melengah dan masuk ke dalam kereta sekarang.',
      },
      trySaying: {
        en: 'Hop in like a frog or fly like an airplane to buckle safely.',
        bm: 'Lompat macam katak atau terbang macam kapal terbang untuk duduk selamat.',
      },
    },
  },
  14: {
    accentWord: { en: 'calm consultant', bm: 'penasihat yang tenang' },
    points: [
      {
        en: 'Low perceived control triggers deeper childhood stress than tough tasks.',
        bm: 'Kurang ruang kawalan diri mencetus stres melebihi tugasan sukar.',
      },
      {
        en: 'Small study stumbles at twelve prevent severe burnout at university.',
        bm: 'Tersilap kecil usia dua belas mengelakkan lesu besar di universiti.',
      },
      {
        en: 'Internal motivation awakens when teens own their schedules and rest.',
        bm: 'Motivasi dalaman subur bila remaja mengurus jadual serta rehat sendiri.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Stay up till midnight finishing every page while I watch over you.',
        bm: 'Berjaga tengah malam habiskan semua bab sementara Ayah mengawal.',
      },
      trySaying: {
        en: 'How will you use forty-five minutes before lights out? Want help quizzing or solo focus?',
        bm: 'Bagaimana mahu guna empat puluh lima minit sebelum tidur? Mahu dibantu atau sendiri?',
      },
    },
  },
  15: {
    accentWord: { en: 'tend the soil', bm: 'suburkan tanah jiwa' },
    points: [
      {
        en: 'Forcing children toward rigid blueprints fills parents with constant anxiety.',
        bm: 'Memahat anak ikut acuan kaku membenihkan resah dalam diri ibu bapa.',
      },
      {
        en: 'Long human childhoods exist so minds adapt, invent, and explore freely.',
        bm: 'Zaman kanak-kanak panjang wujud agar minda bebas meneroka dan mencipta.',
      },
      {
        en: 'Daily apprenticeship beside parents teaches deeper wisdom than scripted drills.',
        bm: 'Menyertai hidup harian bersama ibu bapa mengajar melebihi latih tubi.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Trees are green. Build your bridge straight exactly like mine.',
        bm: 'Pokok berwarna hijau. Susun jambatan lurus sama seperti contoh Ibu.',
      },
      trySaying: {
        en: 'Tell me about your purple tree, and test how two cars cross your bridge.',
        bm: 'Ceritakan pokok ungu itu, dan uji dua kereta melintasi jambatan adik.',
      },
    },
  },
  16: {
    accentWord: { en: 'praise the effort', bm: 'puji usaha' },
    points: [
      {
        en: 'Inflated smart labels make kids fear tough challenges and hide errors.',
        bm: 'Label pandai membuat anak takut mencuba dan gemar menyorok silap.',
      },
      {
        en: 'Losing one hour of sleep drains mood, focus, and working memory.',
        bm: 'Kurang sejam tidur melemahkan emosi, tumpuan, dan memori kerja.',
      },
      {
        en: 'Punishment threats encourage clever lying; safe honesty builds real courage.',
        bm: 'Ugutan hukuman menyuburkan tipu helah; ruang jujur memupuk keberanian.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'You are a natural genius and everything comes easily to you.',
        bm: 'Kamu memang genius semula jadi dan semuanya mudah bagi kamu.',
      },
      trySaying: {
        en: 'You checked each math step carefully. Which problem stretched your brain the most?',
        bm: 'Kamu menyemak setiap langkah dengan teliti. Soalan mana yang paling mencabar?',
      },
    },
  },
  17: {
    accentWord: { en: 'life skills', bm: 'kemahiran hidup' },
    points: [
      {
        en: 'Focus and self-control predict adult stability beyond early alphabet drills.',
        bm: 'Fokus dan kawalan diri meramal kestabilan dewasa melebihi hafalan awal.',
      },
      {
        en: 'Pretend play, music, and stories grow working memory more deeply.',
        bm: 'Main peranan, irama, dan cerita menguatkan memori kerja lebih dalam.',
      },
      {
        en: 'Seeing another perspective reduces aggression while deepening classroom friendship.',
        bm: 'Memahami sudut pandang lain mengurangkan agresif dan merapatkan persahabatan.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Because of gravity. Now go play while I am busy.',
        bm: 'Sebab ada graviti. Pergi bermain sana, Ibu sedang sibuk.',
      },
      trySaying: {
        en: 'Great question. What is your guess before we test it with a ball tonight?',
        bm: 'Soalan menarik. Apa tekaan adik sebelum kita uji dengan bola malam ini?',
      },
    },
  },
  18: {
    accentWord: { en: 'hands and stories', bm: 'sentuhan tangan dan cerita' },
    points: [
      {
        en: 'Flashcards train rote tricks without deep reading comprehension or wonder.',
        bm: 'Kad imbas melatih tekaan visual tanpa kefahaman atau minat membaca.',
      },
      {
        en: 'Pouring cups and sharing snacks build real mathematical intuition naturally.',
        bm: 'Menuang air dan berkongsi snek membina asas matematik secara semula jadi.',
      },
      {
        en: 'Social playground negotiation prepares children better than solo memorizing.',
        bm: 'Berunding ketika bermain menyediakan anak lebih baik daripada hafalan.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Sit still for thirty minutes and drill these five flashcard packs.',
        bm: 'Duduk diam tiga puluh minit untuk latih lima set kad imbas.',
      },
      trySaying: {
        en: 'Let us grab a picture book, build a cushion fort, and count pillows together.',
        bm: 'Mari ambil buku cerita, bina kubu bantal, dan kira bantal bersama.',
      },
    },
  },
  19: {
    accentWord: { en: 'genuinely little', bm: 'benar-benar menikmati' },
    points: [
      {
        en: 'Pushing school drills down to preschoolers sparks anxiety without lasting gain.',
        bm: 'Tekanan akademik prasekolah mencetus resah tanpa manfaat jangka panjang.',
      },
      {
        en: 'Rich everyday conversation builds literacy deeper than silent desk worksheets.',
        bm: 'Perbualan harian yang kaya membina bahasa lebih kuat daripada lembaran kerja.',
      },
      {
        en: 'Calm natural spaces restore tired young attention far better than noise.',
        bm: 'Ruang semula jadi tenang memulihkan tumpuan anak berbanding suasana bising.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Hurry up. Stop staring at dirt and bugs right now.',
        bm: 'Cepat berjalan. Berhenti melihat tanah kotor dan serangga itu.',
      },
      trySaying: {
        en: 'Watch that ant carry a huge crumb. Let us pause one minute before walking.',
        bm: 'Lihat semut membawa serbuk besar. Mari berhenti seminit sebelum berjalan.',
      },
    },
  },
  20: {
    accentWord: { en: 'safety signal', bm: 'isyarat keselamatan' },
    points: [
      {
        en: 'Reward charts fail when behavior springs from nervous system survival.',
        bm: 'Carta ganjaran gagal bila kelakuan berpunca daripada mod bertahan.',
      },
      {
        en: 'Your facial softness communicates safety before spoken words are decoded.',
        bm: 'Wajah lembut menyampaikan rasa selamat sebelum kata-kata sempat difahami.',
      },
      {
        en: 'A quiet withdrawn child may feel overwhelmed rather than peacefully compliant.',
        bm: 'Anak yang terlalu diam mungkin terbeban, bukan sekadar menurut tenang.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Stop embarrassing us. Come greet everyone nicely right now.',
        bm: 'Jangan malukan keluarga. Mari bersalam dengan semua orang sekarang.',
      },
      trySaying: {
        en: 'Too much noise at once. Let us sit in this quiet hallway until steady.',
        bm: 'Terlalu bising sekali gus. Mari duduk di ruang tenang sehingga stabil.',
      },
    },
  },
  21: {
    accentWord: { en: 'real family work', bm: 'kerja sebenar keluarga' },
    points: [
      {
        en: 'Children learn most readily through quiet observation and shared chores.',
        bm: 'Anak paling cepat belajar melalui pemerhatian tenang dan kerja bersama.',
      },
      {
        en: 'Refusing clumsy toddler help extinguishes natural eagerness to contribute later.',
        bm: 'Menolak bantuan kekok anak kecil memadam minat membantu ketika besar.',
      },
      {
        en: 'Refusing to match anger teaches steadiness without nagging or bribes.',
        bm: 'Tidak membalas marah mengajar ketenangan tanpa bebelan atau rasuah.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Pick up every block now or lose your tablet all week.',
        bm: 'Kemas blok sekarang atau tiada tablet sepanjang minggu ini.',
      },
      trySaying: {
        en: 'I am straightening cushions before Maghrib. Can you rescue wooden blocks into their basket?',
        bm: 'Ayah menyusun bantal sebelum Maghrib. Boleh kamu simpan blok kayu dalam bakul?',
      },
    },
  },
  22: {
    accentWord: { en: 'clear frames', bm: 'sempadan yang jelas' },
    points: [
      {
        en: 'Certainty in a quiet tone carries stronger weight than shouting.',
        bm: 'Ketegasan pada nada rendah membawa wibawa lebih kuat daripada jeritan.',
      },
      {
        en: 'Brief patient waiting builds frustration tolerance and protects adult rest.',
        bm: 'Latihan menunggu sebentar membina sabar dan menjaga tenaga ibu bapa.',
      },
      {
        en: 'Focused connection hours make adult mealtime conversations calm and easy.',
        bm: 'Perhatian penuh berkualiti memudahkan waktu rehat dewasa tanpa gangguan.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Stop bothering me and watch videos while adults talk.',
        bm: 'Jangan ganggu sekarang dan tonton video sementara dewasa berbual.',
      },
      trySaying: {
        en: 'We are finishing one thought, then it is your turn. Count ten fingers softly.',
        bm: 'Kami habiskan satu ayat dahulu, kemudian giliran adik. Kira sepuluh jari perlahan.',
      },
    },
  },
  23: {
    accentWord: { en: 'warm evenings', bm: 'malam keluarga yang hangat' },
    points: [
      {
        en: 'Free play teaches risk judgment and friendship deeper than packed classes.',
        bm: 'Main bebas mengajar pertimbangan risiko dan persahabatan melebihi kelas.',
      },
      {
        en: 'Honest encouragement nurtures authentic confidence stronger than inflated praise.',
        bm: 'Galakan jujur membina keyakinan tulen melebihi pujian yang melambung.',
      },
      {
        en: 'Reframing setbacks calmly stops perfectionism from crushing young curiosity.',
        bm: 'Membingkai semula kegagalan menghalang sifat sempurna mematikan minat.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Winners never quit. Stop crying and try harder next time.',
        bm: 'Pemenang tidak mengalah. Berhenti menangis dan berlatih lebih keras.',
      },
      trySaying: {
        en: 'Losing stings when you trained hard. Tonight let us rest and review proud moments.',
        bm: 'Pedih kalah selepas penat berlatih. Malam ini rehat dan kenang usaha terbaik.',
      },
    },
  },
  24: {
    accentWord: { en: 'fewer toys', bm: 'kurang mainan' },
    points: [
      {
        en: 'Rotating toys out of sight produces deeper, longer imaginative focus.',
        bm: 'Menggilir mainan melahirkan tumpuan imaginasi yang lebih lama.',
      },
      {
        en: 'Steady daily rhythms soothe nerves and shrink bedtime transition battles.',
        bm: 'Rentak harian teratur menenangkan saraf serta kurangkan perang tidur.',
      },
      {
        en: 'Unhurried boredom becomes the fertile doorway where real creativity wakes.',
        bm: 'Rasa bosan tenang menjadi pintu subur bagi kreativiti semula jadi.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Take the tablet for thirty minutes so you stop whining.',
        bm: 'Ambil tablet tiga puluh minit supaya tidak merengek lagi.',
      },
      trySaying: {
        en: 'Boredom wakes new ideas. Paper and blocks wait, or help water the garden.',
        bm: 'Bosan mencetus idea baharu. Kertas sedia, atau ikut siram pokok.',
      },
    },
  },
  25: {
    accentWord: { en: 'sit inside', bm: 'temani rasa sakit hati' },
    points: [
      {
        en: 'Parental self-awareness protects children from absorbing unresolved household stress.',
        bm: 'Kesedaran diri ibu bapa melindungi anak daripada beban stres lama.',
      },
      {
        en: 'Suppressed childhood feelings return later as quiet anxiety or sudden defiance.',
        bm: 'Perasaan yang ditekan kembali kemudian sebagai resah atau sikap melawan.',
      },
      {
        en: 'Honest repair strengthens bond far deeper than acting faultless forever.',
        bm: 'Maaf jujur mengukuhkan ikatan melebihi lakonan sentiasa sempurna.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'I only yell because I care so much about your future.',
        bm: 'Ayah menjerit sebab terlalu sayangkan masa depan kamu.',
      },
      trySaying: {
        en: 'Work stress spilled into my voice. You deserved patience. Can we restart together?',
        bm: 'Stres kerja terbawa ke suara Ayah. Kamu berhak sabar. Boleh mula semula?',
      },
    },
  },
  26: {
    accentWord: { en: 'steady your own storm', bm: 'redakan ribut diri' },
    points: [
      {
        en: 'Bringing adult panic into a tantrum doubles the room temperature.',
        bm: 'Membawa panik dewasa ke dalam tantrum menggandakan bahang emosi.',
      },
      {
        en: 'Misbehavior signals disconnection, tired bodies, or unmet emotional closeness.',
        bm: 'Salah laku menandakan hubungan renggang, letih, atau dahaga perhatian.',
      },
      {
        en: 'Fifteen daily connected minutes soften sibling clashes and bedtime fights.',
        bm: 'Lima belas minit mesra harian mengurangkan gaduh dan liat tidur.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'How many times must I warn you? Sit in the corner.',
        bm: 'Sudah berapa kali dipesan? Pergi duduk di sudut sekarang.',
      },
      trySaying: {
        en: 'Hands stay gentle. You feel furious your tower fell. Let us step back safely.',
        bm: 'Tangan kekal lembut. Kamu marah menara roboh. Mari berundur dengan selamat.',
      },
    },
  },
  27: {
    accentWord: { en: 'hit pause', bm: 'tekan brek' },
    points: [
      {
        en: 'Body calming stops emotional hijacks before rational thoughts return online.',
        bm: 'Menenangkan badan meredakan rampasan emosi sebelum fikiran logik kembali.',
      },
      {
        en: 'Daily brief stillness practices build reliable brakes for chaotic evenings.',
        bm: 'Latihan diam ringkas harian membina brek ketika malam kelam-kabut.',
      },
      {
        en: 'Sharing observations, feelings, and clear requests replaces harsh daily nagging.',
        bm: 'Menyatakan fakta, rasa, dan permintaan jelas menggantikan leteran.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Why are you so inconsiderate leaving junk across the walkway?',
        bm: 'Kenapa tidak fikir orang lain biarkan barang bersepah di laluan?',
      },
      trySaying: {
        en: 'Seeing shoes in the path makes me tense. Please rack them within two minutes.',
        bm: 'Kasut di laluan membuat Ayah tegang. Mohon susun di rak dalam dua minit.',
      },
    },
  },
  28: {
    accentWord: { en: 'fairness', bm: 'adil itu' },
    points: [
      {
        en: 'Both critical and flattering comparisons spark quiet resentment between siblings.',
        bm: 'Perbandingan memuji atau mengkritik tetap menyemai cemburu adik-beradik.',
      },
      {
        en: 'Meeting each child uniquely honors fairness more than identical portions.',
        bm: 'Menyantuni keperluan berbeza lebih adil daripada bahagian sama rata.',
      },
      {
        en: 'Putting angry sibling feelings into words keeps hands completely safe.',
        bm: 'Meluahkan marah adik-beradik melalui kata memelihara tangan agar selamat.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Who started this fight? Older sibling must always give in.',
        bm: 'Siapa mula dahulu? Abang mesti sentiasa mengalah kepada adik.',
      },
      trySaying: {
        en: 'Both of you want the red marker. Return when you agree on a fair turn.',
        bm: 'Kedua-duanya mahukan pen merah. Beritahu Ibu selepas capai giliran adil.',
      },
    },
  },
  29: {
    accentWord: { en: 'noisy womb', bm: 'suasana rahim' },
    points: [
      {
        en: 'Answering newborn cries builds trust and never spoils tiny babies.',
        bm: 'Menyahut tangisan membina rasa percaya dan tidak memanjakan bayi.',
      },
      {
        en: 'Steady rhythmic shushing mirrors familiar womb sound and eases startles.',
        bm: 'Bunyi desiran sekata meniru bunyi rahim serta mengurangkan terkejut.',
      },
      {
        en: 'Always lay sleeping babies flat on backs for safe rest.',
        bm: 'Sentiasa baringkan bayi tidur terlentang demi keselamatan rehat malam.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Why do you keep crying? Maybe my milk is never enough.',
        bm: 'Kenapa tidak berhenti menangis? Mungkin susu Ibu tidak mencukupi.',
      },
      trySaying: {
        en: 'You miss the cozy womb. Let us swaddle snugly and shush until calm.',
        bm: 'Adik merindui rahim hangat. Mari bedung kemas dan berdesir perlahan.',
      },
    },
  },
  30: {
    accentWord: { en: 'missed sleep', bm: 'terlewat tidur' },
    points: [
      {
        en: 'Zooming evening energy signals overtired cortisol rather than extra stamina.',
        bm: 'Tenaga melompat waktu malam tanda terlalu letih, bukan belum mengantuk.',
      },
      {
        en: 'Morning daylight and dim evenings tune natural biological sleep clocks.',
        bm: 'Cahaya pagi dan malam redup menyelaras jam biologi tidur anak.',
      },
      {
        en: 'Predictable quiet bedtime steps cue the brain toward deeper rest.',
        bm: 'Rutin tidur tenang memberi isyarat keselamatan untuk lena mendalam.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'He still runs fast, so let him stay awake another hour.',
        bm: 'Dia masih aktif berlari, biarlah berjaga satu jam lagi.',
      },
      trySaying: {
        en: 'Sudden zoom energy means tired bodies need dim lights and one short story now.',
        bm: 'Tenaga mengejut tanda badan letih perlukan lampu redup dan cerita ringkas.',
      },
    },
  },
  31: {
    accentWord: { en: 'independence', bm: 'belajar berdikari' },
    points: [
      {
        en: 'Low reachable shelves invite toddlers to practice real daily care.',
        bm: 'Rak rendah mengundang anak kecil melatih kemahiran harian sendiri.',
      },
      {
        en: 'Slowing your morning pace removes half of toddler transition clashes.',
        bm: 'Memperlahankan rentak pagi menghapus separuh pertelingkahan peralihan.',
      },
      {
        en: 'Clear yes-spaces guide curiosity better than repeating no all day.',
        bm: 'Ruang boleh-buat memandu minat lebih baik daripada larangan berulang.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'We have no time to be slow. Let me dress you.',
        bm: 'Tiada masa menunggu kamu lambat. Duduk diam biar dipakaikan.',
      },
      trySaying: {
        en: 'You want to dress yourself today. Slide your arm in first, then point for help.',
        bm: 'Adik mahu pakai baju sendiri hari ini. Masukkan tangan dahulu sebelum minta bantu.',
      },
    },
  },
  32: {
    accentWord: { en: 'quietly absorb', bm: 'menyerap suasana rumah' },
    points: [
      {
        en: 'First six years shape language, emotional safety, and character roots.',
        bm: 'Enam tahun pertama membentuk bahasa, rasa selamat, dan akar akhlak.',
      },
      {
        en: 'Calm orderly shelves cultivate steady clarity inside young absorbing minds.',
        bm: 'Susunan bilik kemas memupuk kejernihan dalam minda kecil yang menyerap.',
      },
      {
        en: 'Unnecessary adult rescue blocks the child from building self-mastery.',
        bm: 'Bantuan berlebihan menghalang anak membina keyakinan dan kecekapan diri.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Stop crying over a silly blue plate and eat quickly.',
        bm: 'Jangan merengek pasal pinggan biru itu dan makan cepat.',
      },
      trySaying: {
        en: 'You expected the green plate in its spot. Order feels calming right now.',
        bm: 'Adik jangka pinggan hijau di tempat biasa. Keteraturan terasa menenangkan.',
      },
    },
  },
  33: {
    accentWord: { en: 'over-helping', bm: 'membantu berlebihan' },
    points: [
      {
        en: 'Childhood is never a parent second chance at outside prestige.',
        bm: 'Zaman anak bukan peluang kedua ibu bapa mengejar pujian luar.',
      },
      {
        en: 'Regular household chores strongly predict adult empathy and workplace grit.',
        bm: 'Tugasan rumah harian meramal empati dan daya tahan alam kerja.',
      },
      {
        en: 'Teach practical cooking, budgeting, and laundry well before college arrives.',
        bm: 'Ajar memasak, bajet, dan membasuh jauh sebelum masuk universiti.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'I will rush out of work to drop your forgotten book.',
        bm: 'Ayah tinggalkan kerja untuk hantar buku yang kamu lupa.',
      },
      trySaying: {
        en: 'Tell your teacher honestly what happened, and tonight build a door checklist together.',
        bm: 'Beritahu guru dengan jujur, dan malam ini bina senarai semak bersama.',
      },
    },
  },
  34: {
    accentWord: { en: 'safe failures', bm: 'kegagalan kecil' },
    points: [
      {
        en: 'Constant hovering quietly tells children we doubt their growing strength.',
        bm: 'Mengawal berlebihan membisikkan bahawa kita meragui kemampuan anak.',
      },
      {
        en: 'Low-stakes school slips prepare teens to weather larger adult storms.',
        bm: 'Kesilapan kecil sekolah menyediakan remaja menempuh ujian dewasa.',
      },
      {
        en: 'Heavy bribes gradually replace genuine curiosity with shallow point chasing.',
        bm: 'Ganjaran melampau menukar minat tulen kepada sekadar mengejar mata.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'I will email the teacher and demand extra marks for you.',
        bm: 'Ibu akan mesej guru menuntut markah tambahan untuk kamu.',
      },
      trySaying: {
        en: 'That grade disappoints. Which timeline step slipped, and what shifts next project?',
        bm: 'Gred itu mengecewakan. Langkah mana tergelincir dan apa mahu diubah nanti?',
      },
    },
  },
  35: {
    accentWord: { en: 'outdoors', bm: 'di luar' },
    points: [
      {
        en: 'Daily green contact restores sensory balance beyond pretty park views.',
        bm: 'Sentuhan alam hijau memulihkan deria melebihi sekadar pemandangan indah.',
      },
      {
        en: 'Natural play lowers attention fatigue and calms restless school minds.',
        bm: 'Bermain luar kurangkan penat tumpuan dan tenangkan minda gelisah.',
      },
      {
        en: 'Dirt, sticks, and rain spark deeper invention than flashing gadgets.',
        bm: 'Tanah, ranting, dan hujan mencetus kreativiti melebihi gajet berkilau.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Stay quiet on the sofa with tablets during dinner prep.',
        bm: 'Duduk diam di sofa dengan tablet sementara Ibu memasak.',
      },
      trySaying: {
        en: 'Put on sandals and enjoy twenty breezy minutes watching grasshoppers before dinner.',
        bm: 'Sarung selipar dan nikmati dua puluh minit angin petang sebelum makan.',
      },
    },
  },
  36: {
    accentWord: { en: 'good example', bm: 'teladan baik' },
    points: [
      {
        en: 'Care begins early through lawful sustenance, sincere dua, and chosen character.',
        bm: 'Didikan bermula awal melalui rezeki halal, doa, dan akhlak baik.',
      },
      {
        en: 'Root faith in love for Allah before anxious rule enforcement.',
        bm: 'Tautkan iman pada cinta Allah sebelum peraturan penuh rasa cemas.',
      },
      {
        en: 'Living integrity quietly shapes children across all seven nurture pillars.',
        bm: 'Teladan hidup membentuk anak merentas ketujuh-tujuh teras tarbiyah.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Stop being lazy or Allah will punish you for skipping prayer.',
        bm: 'Jangan malas nanti Allah hukum sebab melengahkan waktu solat.',
      },
      trySaying: {
        en: 'Pause five minutes, sayang. Let us take wudu together before finishing your round.',
        bm: 'Berhenti lima minit, sayang. Mari berwuduk bersama sebelum sambung bermain.',
      },
    },
  },
  37: {
    accentWord: { en: 'equal gratitude', bm: 'syukur yang sama' },
    points: [
      {
        en: 'Gentle newborn rites weave tawhid and charity into week one.',
        bm: 'Adab menyambut bayi menyemai tauhid dan sedekah sejak minggu pertama.',
      },
      {
        en: 'Noble meaningful names carry lifelong dignity, hope, and gentle honor.',
        bm: 'Nama baik bermakna membawa kemuliaan, harapan, dan maruah sepanjang hayat.',
      },
      {
        en: 'Balanced habits beat both spoiling neglect and harsh fearful correction.',
        bm: 'Kebiasaan seimbang mengatasi sikap memanjakan mahupun kekerasan melampau.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Never mind, maybe our next baby will finally be a boy.',
        bm: 'Tidak mengapa, mungkin zuriat seterusnya dapat anak lelaki pula.',
      },
      trySaying: {
        en: 'Alhamdulillah, Allah gifted this precious daughter as a mercy for our home.',
        bm: 'Alhamdulillah, Allah kurniakan puteri mulia ini sebagai rahmat rumah kita.',
      },
    },
  },
  38: {
    accentWord: { en: 'mercy and play', bm: 'kasih sayang dan keceriaan' },
    points: [
      {
        en: 'Open affection toward children reflects prophetic mercy, never soft weakness.',
        bm: 'Kasih sayang terbuka mencerminkan rahmah Nabawi, bukan tanda kelemahan.',
      },
      {
        en: 'Shortening prayer for a crying baby honors mothers and infants.',
        bm: 'Memendekkan solat ketika bayi menangis memuliakan ibu dan anak.',
      },
      {
        en: 'Greeting children first affirms full dignity inside every household gathering.',
        bm: 'Memberi salam dahulu mengiktiraf maruah anak di dalam majlis keluarga.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Move away and stop ruining my prayer right now.',
        bm: 'Pergi jauh dan berhenti mengganggu solat Ayah sekarang.',
      },
      trySaying: {
        en: 'Sit gently beside me until salam, then we make dua together warmly.',
        bm: 'Duduk tenang di sisi hingga salam, nanti kita berdoa bersama.',
      },
    },
  },
  39: {
    accentWord: { en: 'tiny grief', bm: 'kesedihan kecil' },
    points: [
      {
        en: 'Honoring small losses shows children Allah and parents value their hearts.',
        bm: 'Menyantuni kehilangan kecil membuktikan hati anak sentiasa dihargai.',
      },
      {
        en: 'Welcoming youth inside adult circles builds poise faster than screens.',
        bm: 'Menyertakan anak dalam majlis beradab membina kematangan melebihi skrin.',
      },
      {
        en: 'Entrusting real leadership duties alongside mentorship grows brave young character.',
        bm: 'Memberi amanah nyata bersama bimbingan melahirkan keberanian anak muda.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'It is just paper. Stop crying over something so tiny.',
        bm: 'Itu sekadar kertas sahaja. Berhenti menangis hal remeh begini.',
      },
      trySaying: {
        en: 'You cared deeply about that drawing. Let me hold you before fixing it.',
        bm: 'Kamu bersungguh melukisnya. Biar dipeluk dahulu sebelum cuba tampal.',
      },
    },
  },
  40: {
    accentWord: { en: 'conscience', bm: 'suara hati' },
    points: [
      {
        en: 'Respectful boundaries cultivate inner taqwa beyond temporary five-minute compliance.',
        bm: 'Sempadan beradab menyemai takwa dalaman melebihi patuh sementara.',
      },
      {
        en: 'Examining inherited harshness first opens calmer leadership across stressful days.',
        bm: 'Menyemak ketegasan lama membuka ruang kepimpinan lebih tenang.',
      },
      {
        en: 'Treating mistakes as repair chances replaces shame with sincere istighfar.',
        bm: 'Menjadikan silap ruang pembaikan mengganti malu dengan istighfar.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Pick that up now. With this attitude you will never succeed.',
        bm: 'Kutip sekarang. Dengan perangai begini kamu tidak akan berjaya.',
      },
      trySaying: {
        en: 'That question feels frustrating. Sip water, then let us check it calmly together.',
        bm: 'Soalan itu terasa mencabar. Minum air, lalu semak bersama dengan tenang.',
      },
    },
  },
  41: {
    accentWord: { en: 'untrained skill', bm: 'kemahiran yang belum sempat dilatih' },
    points: [
      {
        en: 'Indicate, educate, and train patiently before expecting steady daily habits.',
        bm: 'Tunjuk, didik, dan latih sabar sebelum mengharap tabiat konsisten.',
      },
      {
        en: 'Calm follow-through outlasts raised voices or empty repeated household threats.',
        bm: 'Tindakan tekal lebih berkesan daripada jeritan atau ugutan kosong.',
      },
      {
        en: 'Pairing Islamic values with humor fits realistic developmental benchmarks.',
        bm: 'Menggandingkan nilai Islam dan keceriaan menepati tahap usia anak.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Give that back right now or we go straight home.',
        bm: 'Bagi balik sekarang atau kita terus pulang ke rumah.',
      },
      trySaying: {
        en: 'Let us return this kindly and practice asking for a turn politely.',
        bm: 'Mari pulangkan dahulu dan latih meminta giliran dengan sopan.',
      },
    },
  },
  42: {
    accentWord: { en: 'feels safe', bm: 'terasa selamat' },
    points: [
      {
        en: 'Fear of the outside world breeds fragile confidence and quiet resentment.',
        bm: 'Ketakutan terhadap dunia luar melahirkan keyakinan rapuh dan dendam.',
      },
      {
        en: 'Warm Muslim friendships and youth circles anchor proud, healthy belonging.',
        bm: 'Sahabat dan komuniti Muslim hangat menjadi sauh jati diri anak.',
      },
      {
        en: 'Distinguishing faith essentials from custom fosters honest, resilient moral clarity.',
        bm: 'Membezakan tuntutan agama dan adat memelihara kefahaman yang jujur.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Stop copying them and never mention that question again.',
        bm: 'Jangan ikut mereka dan jangan sebut lagi perkara itu.',
      },
      trySaying: {
        en: 'Standing out feels hard. I am glad you spoke up; let us host friends.',
        bm: 'Rasa berbeza memang sukar. Syukur kamu jujur; mari jemput kawan.',
      },
    },
  },
  43: {
    accentWord: { en: 'trusted', bm: 'diberi kepercayaan' },
    points: [
      {
        en: 'Adolescence shifts faith from inherited habit into personal heartfelt conviction.',
        bm: 'Remaja mengalihkan iman daripada ikut-ikutan kepada keyakinan peribadi.',
      },
      {
        en: 'Calm reactions keep confessions open when real-world dilemmas arrive.',
        bm: 'Reaksi tenang membuka pintu pengakuan ketika ujian sebenar tiba.',
      },
      {
        en: 'Service camps, sports, and mentors channel teen energy toward purpose.',
        bm: 'Khidmat masyarakat, sukan, dan mentor menyalur tenaga remaja bermakna.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'After everything we taught you, hand over your phone immediately.',
        bm: 'Selepas semua didikan kami, serahkan telefon itu sekarang juga.',
      },
      trySaying: {
        en: 'Thank you for telling me truthfully. How can we protect prayer and friendships?',
        bm: 'Terima kasih kerana jujur. Bagaimana kita lindungi solat dan persahabatan?',
      },
    },
  },
  44: {
    accentWord: { en: 'love for Allah', bm: 'cinta kepada Allah' },
    points: [
      {
        en: 'Fear without love slowly drains prayer into resentment or secret drift.',
        bm: 'Takut tanpa cinta melemahkan ibadah menjadi penat dan menjauh.',
      },
      {
        en: 'Healthy homes serve as primary sanctuaries for emotion and moral clarity.',
        bm: 'Rumah sihat menjadi pelabuhan utama bagi emosi dan nilai mulia.',
      },
      {
        en: 'Sons and daughters deserve equal learning encouragement, chores, and modesty.',
        bm: 'Anak lelaki dan perempuan berhak galakan ilmu dan tugas saksama.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Do it simply because your mother ordered you to.',
        bm: 'Buat sahaja sebab Ibu sudah arahkan kamu tadi.',
      },
      trySaying: {
        en: 'The Prophet helped at home. Sharing housework builds honorable strength for us all.',
        bm: 'Rasulullah SAW membantu di rumah. Kerja bersama membina kekuatan mulia.',
      },
    },
  },
  45: {
    accentWord: { en: 'sincere dua', bm: 'doa ikhlas' },
    points: [
      {
        en: 'Learning newborn Sunnah before birth removes anxious postpartum guesswork.',
        bm: 'Mempelajari sunnah bayi sebelum lahir meredakan resah selepas bersalin.',
      },
      {
        en: 'Quranic verses and prophetic supplications replace fearful superstitions and amulets.',
        bm: 'Ayat suci al-Quran dan doa Nabawi menggantikan pantang larang karut.',
      },
      {
        en: 'Bestowing a dignified name stands among a child first sacred rights.',
        bm: 'Memberi nama yang mulia termasuk hak terawal seorang anak.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Argue loudly beside the bed about outdated family customs.',
        bm: 'Bertekak kuat di sisi katil tentang amalan lama keluarga.',
      },
      trySaying: {
        en: 'Thank you for loving our baby. We recite Quranic protection and prophetic dua.',
        bm: 'Terima kasih menyayangi bayi kami. Kami amalkan bacaan al-Quran dan doa.',
      },
    },
  },
  46: {
    accentWord: { en: 'precious jewel', bm: 'permata berharga' },
    points: [
      {
        en: 'Steady habits and gentle surroundings polish hearts deeper than abstract sermons.',
        bm: 'Tabiat harian dan suasana lembut menggilap hati melebihi ceramah.',
      },
      {
        en: 'Daily free play refreshes tired minds and preserves joyful learning.',
        bm: 'Main bebas harian menyegarkan minda serta mengekalkan seronok belajar.',
      },
      {
        en: 'Excess luxury and boastful comparisons quietly weaken gratitude and empathy.',
        bm: 'Kemewahan melampau dan perbandingan megah melemahkan syukur serta empati.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Stop showing off. You are turning arrogant and spoiled.',
        bm: 'Berhenti berlagak. Kamu makin sombong dan suka menunjuk.',
      },
      trySaying: {
        en: 'Alhamdulillah for blessings. Real honor grows from kindness, not things owned.',
        bm: 'Alhamdulillah atas nikmat ini. Mulia sebenar tumbuh daripada kebaikan hati.',
      },
    },
  },
  47: {
    accentWord: { en: 'without action', bm: 'tanpa amal' },
    points: [
      {
        en: 'Facts and degrees ring hollow when pride crowds out humble service.',
        bm: 'Ilmu dan sijil menjadi kosong apabila sombong mengatasi khidmat.',
      },
      {
        en: 'Hard truths land smoothly when wrapped inside patient parental affection.',
        bm: 'Nasihat berat mudah dihadam jika dibalut kasih dan kesabaran.',
      },
      {
        en: 'Guarding pure intention protects youth from chasing hollow public applause.',
        bm: 'Menjaga niat ikhlas melindungi remaja daripada lelah mengejar pujian.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'You have to beat everyone next exam. Why slip now?',
        bm: 'Kamu mesti kalahkan semua orang nanti. Kenapa jatuh sekarang?',
      },
      trySaying: {
        en: 'Allah values sincere effort and honesty. Your worth never shrinks to marks.',
        bm: 'Allah menilai usaha ikhlas dan jujur. Nilaimu tidak terhad pada angka.',
      },
    },
  },
  48: {
    accentWord: { en: 'honor elders', bm: 'memuliakan warga emas' },
    points: [
      {
        en: 'Elders show active mercy while children grow reverence across generations.',
        bm: 'Warga emas menyemai rahmah sementara anak memupuk hormat merentas generasi.',
      },
      {
        en: 'Kids learn filial devotion by watching parents serve aging grandparents gently.',
        bm: 'Anak meniru bakti apabila melihat ibu bapa menyantuni warga tua.',
      },
      {
        en: 'Parental honor always pairs with strict justice and tenderness toward children.',
        bm: 'Menghormati ibu bapa sentiasa seiring keadilan dan lembut kepada anak.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'You are so disrespectful. Go straight to your room now.',
        bm: 'Biadab sungguh kata-katamu. Masuk bilik tidur kamu sekarang.',
      },
      trySaying: {
        en: 'Pause and soften your voice. We greet elders politely; try again kindly.',
        bm: 'Berhenti dan lembutkan suara. Kita hormati warga emas; cuba ulang sopan.',
      },
    },
  },
  49: {
    accentWord: { en: 'never returns empty', bm: 'tidak pernah pulang' },
    points: [
      {
        en: 'Never demand prayerfulness or patience we fail to practice at home.',
        bm: 'Jangan tuntut solat atau sabar yang gagal kita amalkan sendiri.',
      },
      {
        en: 'Parental sincerity opens accepted supplications guarding children across every season.',
        bm: 'Keikhlasan ibu bapa membuka doa mustajab yang memelihara anak.',
      },
      {
        en: 'United warmth between spouses creates a child deepest sense of security.',
        bm: 'Keharmonian ibu dan ayah membina rasa selamat paling mendalam.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'You are always too soft while I stay strict here.',
        bm: 'Awak sentiasa terlalu lembut sementara saya sahaja yang tegas.',
      },
      trySaying: {
        en: 'Let us step aside two minutes and return with one united answer.',
        bm: 'Biar kami berbincang dua minit sebelum beri satu jawapan sepakat.',
      },
    },
  },
  50: {
    accentWord: { en: 'dignity', bm: 'maruah remaja' },
    points: [
      {
        en: 'Youth listen when adults speak to conscience and higher purpose.',
        bm: 'Remaja mendengar apabila dewasa menyapa akal serta tujuan mulia.',
      },
      {
        en: 'Honest empathy disarms teen defensiveness faster than shocked moral scolding.',
        bm: 'Empati jujur melembutkan pertahanan remaja lebih pantas daripada marah.',
      },
      {
        en: 'Modesty shields sons and daughters alike from hollow fleeting approval.',
        bm: 'Sifat malu memelihara anak lelaki dan perempuan daripada pujian palsu.',
      },
    ],
    scriptSwap: {
      insteadOf: {
        en: 'Why copy those friends? Have you forgotten your faith?',
        bm: 'Kenapa sibuk meniru kawan? Sudah lupa ajaran agama sendiri?',
      },
      trySaying: {
        en: 'Your worth is too precious for fleeting likes. Let us talk openly.',
        bm: 'Harga dirimu terlalu tinggi bagi pujian sementara. Mari berbincang tenang.',
      },
    },
  },
};
