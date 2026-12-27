import type {
  ChokingCutGuideItem,
  CookingGuidePillar,
  IngredientSwapRow,
  KitchenVideoRef,
  MealtimeDuaItem,
  PantryCategory,
  PickyEaterStrategy,
  PlateProportionItem,
  SafetyRuleCard,
  StageKitchenMeta,
  WeekendPrepStep,
} from './types';

export const KITCHEN_STAGE_META: StageKitchenMeta[] = [
  {
    stage: 'newborn',
    label: { bm: 'Bayi (6-12 bln)', en: 'Baby (6-12m)' },
    shortLabel: { bm: 'Bayi', en: 'Baby' },
    ageRange: { bm: '6-12 bln', en: '6-12m' },
    headline: {
      bm: 'Makanan Pertama Penuh Zat Besi & Lembut',
      en: 'Iron-Rich Gentle First Foods',
    },
    summary: {
      bm: 'Bermula 6 bulan (0-6 bulan susu sahaja), kenalkan rasa asli tanpa garam, gula, atau madu bagi melatih deria rasa dan tekstur secara tenang.',
      en: 'Starting at 6 months (0-6m exclusive milk only), introduce pure natural flavors with zero salt, sugar, or honey.',
    },
    textureNote: {
      bm: 'Tekstur: puri licin (6-7 bln) ke lecek kasar dan jejari lembut boleh dipicit (8-12 bln).',
      en: 'Texture: smooth purees (6-7m) to soft mash and squish-tested finger strips (8-12m).',
    },
    artSrc: '/media/kitchen/stage-baby.jpg',
    artAlt: {
      bm: 'Mangkuk puri bayi keledek, avokado, dan bubur ayam',
      en: 'Ceramic bowls of baby sweet potato puree, avocado mash, and chicken porridge',
    },
  },
  {
    stage: 'toddler',
    label: { bm: 'Anak Kecil (1-3 thn)', en: 'Toddler (1-3y)' },
    shortLabel: { bm: 'Anak Kecil', en: 'Toddler' },
    ageRange: { bm: '1-3 thn', en: '1-3y' },
    headline: {
      bm: 'Mudah Dipegang, Lembut & Rendah Garam',
      en: 'Easy-to-Grip, Soft & Low-Sodium Bites',
    },
    summary: {
      bm: 'Selera anak kecil memang turun naik. Sediakan pinggan berwarna dengan potongan selamat dan satu makanan yang mereka biasa.',
      en: 'Toddler appetites naturally fluctuate. Serve colorful plates with safe bite sizes alongside one familiar food.',
    },
    textureNote: {
      bm: 'Tekstur: ketulan lembut, jejari rangup lembut, kuah tidak terlalu pedas.',
      en: 'Texture: tender bite-sized pieces, soft crispy strips, and mild gentle sauces.',
    },
    artSrc: '/media/kitchen/stage-toddler.jpg',
    artAlt: {
      bm: 'Pinggan bersekat anak kecil dengan jejari ayam oat, nasi goreng telur, lobak dan anggur belah empat',
      en: 'Divided toddler plate with oat chicken strips, veggie egg rice, carrots, and quartered grapes',
    },
  },
  {
    stage: 'early',
    label: { bm: 'Awal Kanak-Kanak (4-6 thn)', en: 'Early Childhood (4-6y)' },
    shortLabel: { bm: 'Prasekolah', en: '4-6y Kids' },
    ageRange: { bm: '4-6 thn', en: '4-6y' },
    headline: {
      bm: 'Bekal Menarik & Bina Tabiat Rasa Sihat',
      en: 'Colorful Lunchboxes & Happy Eating Habits',
    },
    summary: {
      bm: 'Fasa terbaik melibatkan anak memilih sayur, menyusun roti, dan menikmati makanan sebenar berbanding snek kotak.',
      en: 'Golden years to involve children in packing lunchboxes and building genuine enjoyment of real food.',
    },
    textureNote: {
      bm: 'Fokus: sarapan pantas, bekal tanpa tumpah, dan sup keluarga yang menenangkan.',
      en: 'Focus: fast breakfasts, mess-free school wraps, and comforting family broths.',
    },
    artSrc: '/media/kitchen/stage-early.jpg',
    artAlt: {
      bm: 'Bekas bekal bento dengan wrap ayam, mufin telur brokoli, telur rebus dan oren',
      en: 'Open kid bento lunchbox with chicken wraps, broccoli egg muffins, egg, and orange slices',
    },
  },
  {
    stage: 'middle',
    label: { bm: 'Sekolah (7-12 thn)', en: 'School Kids (7-12y)' },
    shortLabel: { bm: 'Sekolah', en: '7-12y Kids' },
    ageRange: { bm: '7-12 thn', en: '7-12y' },
    headline: {
      bm: 'Bahan Bakar Otak & Bekal Tahan Lapar',
      en: 'Steady Brain Fuel & Satisfying School Bekal',
    },
    summary: {
      bm: 'Anak sekolah perlukan gabungan karbohidrat stabil, protein, dan vitamin supaya fokus di kelas serta bertenaga semasa kokurikulum.',
      en: 'Growing school kids thrive on balanced protein, slow carbs, and crisp vegetables for focus and play.',
    },
    textureNote: {
      bm: 'Fokus: hidangan satu periuk, ayam air fryer, dan sarapan smoothie 5 minit.',
      en: 'Focus: one-pot favorites, air-fryer chicken glazes, and 5-minute morning smoothies.',
    },
    artSrc: '/media/kitchen/stage-middle.jpg',
    artAlt: {
      bm: 'Mangkuk nasi ayam periuk nasi bersama sup sawi dan smoothie pisang kurma',
      en: 'One-pot chicken rice bowl with clear greens soup and date-banana smoothie',
    },
  },
  {
    stage: 'teen',
    label: { bm: 'Remaja (13-17 thn)', en: 'Teens (13-17y)' },
    shortLabel: { bm: 'Remaja', en: 'Teens' },
    ageRange: { bm: '13-17 thn', en: '13-17y' },
    headline: {
      bm: 'Tinggi Protein & Kemahiran Masak Sendiri',
      en: 'High-Protein Fuel & Independent Cooking Skills',
    },
    summary: {
      bm: 'Resepi 10-18 minit gaya kafe yang murah, sedap, halal, dan mudah remaja masak sendiri sebelum atau selepas sekolah.',
      en: 'Fast 10-18 minute cafe-style halal dishes teens actually crave and can confidently cook solo.',
    },
    textureNote: {
      bm: 'Fokus: protein kenyang, sos buatan sendiri halal, dan pengganti mi segera malam.',
      en: 'Focus: filling protein, homemade halal sauces, and smarter late-night upgrades.',
    },
    artSrc: '/media/kitchen/stage-teen.jpg',
    artAlt: {
      bm: 'Kuali nasi ayam teriyaki halal bersama kacang panjang, bijan dan telur rebus',
      en: 'Skillet halal teriyaki chicken rice bowl with crisp long beans, sesame, and boiled egg',
    },
  },
  {
    stage: 'adult',
    label: { bm: 'Dewasa & Keluarga (18+)', en: 'Adult & Family (18+)' },
    shortLabel: { bm: 'Dewasa', en: '18+ Family' },
    ageRange: { bm: '18+ thn', en: '18+y' },
    headline: {
      bm: 'Meja Makan Seimbang & Tahan Kenyang',
      en: 'Balanced Family Table & Sustainable Energy',
    },
    summary: {
      bm: 'Lauk harian Malaysia yang ringan minyak, kaya serat dan rempah asli, serta mudah disesuaikan untuk makan sekeluarga.',
      en: 'Nourishing Malaysian everyday dinners light on oil, bold with fresh herbs, and built for the whole table.',
    },
    textureNote: {
      bm: 'Fokus: Suku-Suku Separuh, omega-3, kekacang bajet, dan pek meal prep kerja.',
      en: 'Focus: KKM balanced plate, omega-3 fish, budget legumes, and workweek meal prep.',
    },
    artSrc: '/media/kitchen/stage-adult.jpg',
    artAlt: {
      bm: 'Hidangan keluarga Malaysia: ayam masak halia, ikan bakar, ulam, dan dalca',
      en: 'Malaysian family spread with ginger chicken, grilled fish, ulam greens, and lentil dalca',
    },
  },
];

export const COOKING_GUIDE_PILLARS: CookingGuidePillar[] = [
  {
    id: 'flavor-alchemy',
    title: {
      bm: '1. Alkimia Rasa: Makanan Sihat Pun Boleh Sedap',
      en: '1. Flavor Alchemy: Making Healthy Food Delicious',
    },
    subtitle: {
      bm: 'Rahsia mengapa masakan rumah terasa hidup tanpa bergantung pada garam, gula, atau MSG berlebihan.',
      en: 'How real kitchens build irresistible flavor without heavy salt, sugar, or MSG.',
    },
    summary: {
      bm: 'Makanan sihat menjadi hambar hanya apabila kita lupa empat tiang rasa: aromatik tumis, keperangan (Maillard), asid segar, dan kontras rangup.',
      en: 'Healthy food only tastes bland when we skip four pillars: bloomed aromatics, golden browning, bright acid, and crunch contrast.',
    },
    artSrc: '/media/kitchen/guide-flavor.jpg',
    artAlt: {
      bm: 'Lesung batu bersama bawang putih, halia, serai, limau kasturi, ikan bilis, dan minyak zaitun',
      en: 'Stone mortar with garlic, shallots, ginger, lemongrass, lime, anchovies, and olive oil',
    },
    tips: [
      {
        id: 'fa-aromatics',
        title: { bm: 'Tumis Aromatik Hingga Wangi Sebelum Garam', en: 'Bloom Aromatics First' },
        whyItWorks: {
          bm: 'Minyak memindahkan aroma bawang putih, halia, serai, dan rempah ke seluruh hidangan secara semula jadi.',
          en: 'Gentle oil heat carries fat-soluble flavor from garlic, ginger, shallots, and spices into every bite.',
        },
        howToDoIt: {
          bm: 'Tumis bawang di api sederhana 2-3 minit hingga jernih harum sebelum protein dan air masuk.',
          en: 'Sweat aromatics 2-3 minutes over medium heat until fragrant before adding protein or liquid.',
        },
      },
      {
        id: 'fa-acid',
        title: { bm: 'Perahan Limau di Akhir Masakan', en: 'Bright Acid at the Finish' },
        whyItWorks: {
          bm: 'Setitik limau nipis atau cuka epal menaikkan rasa masakan seperti menambah garam tambahan.',
          en: 'A final squeeze of lime or splash of vinegar brightens flat dishes instantly without extra sodium.',
        },
        howToDoIt: {
          bm: 'Perah setengah limau kasturi di atas sup, ikan bakar, atau ayam panggang sejurus tutup api.',
          en: 'Squeeze lime over soups, grilled fish, or roasted chicken right after killing the heat.',
        },
      },
      {
        id: 'fa-umami',
        title: { bm: 'Umami Asli Dapur Malaysia', en: 'Natural Malaysian Umami' },
        whyItWorks: {
          bm: 'Ikan bilis sangai, cendawan shiitake, dan tomato masak memberi kedalaman rasa tanpa MSG.',
          en: 'Toasted anchovies, shiitake mushrooms, and ripe tomatoes deliver savory depth naturally.',
        },
        howToDoIt: {
          bm: 'Simpan serbuk ikan bilis buatan sendiri dan tabur 1/2 sudu kecil dalam sup, bubur, atau sayur tumis.',
          en: 'Stir half a teaspoon of homemade anchovy powder into soups, porridges, or veggie stir-fries.',
        },
      },
    ],
    videos: [
      {
        id: 'kv-guide-flavor-alchemy',
        youtubeId: 'lLNH-JnbigM',
        title: 'How To Make Food Taste Good',
        channel: 'Joshua Weissman Recipes',
        durationLabel: '15:14',
        videoLang: 'en',
        whyItHelps: {
          bm: 'Menjelaskan keseimbangan masin, lemak, asid, tekstur, dan haba supaya masakan sihat benar-benar sedap.',
          en: 'Breaks down salt, acid, fat, texture, and browning so everyday home cooking pops.',
        },
        tiktokSearchQuery: 'how to make healthy food taste amazing cooking tips',
      },
    ],
  },
  {
    id: 'speed-gear',
    title: {
      bm: '2. Teknik 15 Minit & Kuasa Alatan Dapur',
      en: '2. 15-Min Speed & Everyday Gear Hacks',
    },
    subtitle: {
      bm: 'Guna air fryer, periuk nasi, dan teknik 1 kuali untuk masak tanpa letih di hari bekerja.',
      en: 'Put your air fryer, rice cooker, and one-pot setup to work on busy weeknights.',
    },
    summary: {
      bm: 'Bukan perlu jadi cef untuk masak cepat. Dengan urutan kerja yang betul dan alatan ringkas, makan malam segar boleh siap dalam 15-20 minit.',
      en: 'Fast cooking is about workflow, not stress. Pair simple appliances with smart prep to beat delivery time.',
    },
    artSrc: '/media/kitchen/guide-speed-gear.jpg',
    artAlt: {
      bm: 'Air fryer, periuk nasi, periuk satu kuali, dan balang kaca pes asas',
      en: 'Compact air fryer, rice cooker, one-pot Dutch oven, and glass prep paste jars',
    },
    tips: [
      {
        id: 'sg-potong-kecil',
        title: { bm: 'Potong Nipis & Sekata = Masak Separuh Masa', en: 'Cut Smaller to Cook Faster' },
        whyItWorks: {
          bm: 'Luas permukaan lebih besar membolehkan haba menembusi ayam dan sayur dalam beberapa minit sahaja.',
          en: 'Bite-sized pieces cook twice as fast and absorb marinade deeply.',
        },
        howToDoIt: {
          bm: 'Hiris ayam 1 cm tebal atau dadu kecil sebelum menggoreng atau memasukkan ke air fryer.',
          en: 'Slice chicken 1 cm thick or cube small before stir-frying or air-frying.',
        },
      },
      {
        id: 'sg-airfryer-layer',
        title: { bm: 'Guna Kertas Parchment & Jangan Bertindih', en: 'Air Fryer Single-Layer Rule' },
        whyItWorks: {
          bm: 'Udara panas beredar rata menjadikan luar rangup garing dalam masa singkat tanpa melekat.',
          en: 'Airflow creates crisp golden browning in less time while parchment slashes cleanup.',
        },
        howToDoIt: {
          bm: 'Susun lauk selapis dan goncang bakul sekali di pertengahan masa.',
          en: 'Cook in a single flat layer and shake or flip once halfway through.',
        },
      },
      {
        id: 'sg-ricecooker-stack',
        title: { bm: 'Masak 2 Lauk Serentak Dalam Periuk Nasi', en: 'Rice Cooker Double-Duty' },
        whyItWorks: {
          bm: 'Wap nasi memasak telur rebus, sayur kukus, atau ikan serentak tanpa menjaga api.',
          en: 'Rising rice steam cooks eggs, veggies, or dumplings simultaneously hands-free.',
        },
        howToDoIt: {
          bm: 'Guna bakul pengukus di atas beras untuk lobak merah, brokoli, atau telur.',
          en: 'Rest veggies or washed eggs in the steamer tray above your simmering rice.',
        },
      },
    ],
    videos: [
      {
        id: 'kv-guide-speed-gear',
        youtubeId: 'lEzTIwdSaJw',
        title: '15-Minute Easy Weeknight Meals',
        channel: 'Alyssia Sheikh',
        durationLabel: '6:40',
        videoLang: 'en',
        whyItHelps: {
          bm: 'Menunjukkan rentak sebenar memasak makan malam sihat dalam 15 minit tanpa tekanan.',
          en: 'Shows realistic fast weeknight cooking rhythm from chopping to plating.',
        },
        tiktokSearchQuery: '15 minute healthy malaysian dinner air fryer',
      },
    ],
  },
  {
    id: 'healthy-swaps',
    title: {
      bm: '3. Tukar Sihat Tanpa Hilang Nikmat',
      en: '3. Healthy Swaps Without Losing Taste',
    },
    subtitle: {
      bm: 'Perubahan kecil pada minyak, pemanis, dan sayur tersorok memberi impak besar jangka panjang.',
      en: 'Small upgrades to fats, sauces, and veggies boost nutrition while keeping meals delicious.',
    },
    summary: {
      bm: 'Keluarga tidak perlu berhenti makan lauk kegemaran; cuma ubah sedikit teknik agar lebih mesra jantung, usus, dan otak anak.',
      en: 'Keep beloved family classics on the menu with smart swaps that support steady energy and long-term health.',
    },
    artSrc: '/media/kitchen/guide-flavor.jpg',
    artAlt: {
      bm: 'Bahan segar dan minyak zaitun',
      en: 'Fresh ingredients and olive oil',
    },
    tips: [
      {
        id: 'hs-mayo-yogurt',
        title: { bm: 'Separuh Yogurt Asli Dalam Sandwic & Sos', en: 'Half Greek Yogurt in Creamy Dips' },
        whyItWorks: {
          bm: 'Mengurangkan lemak tepu sambil menambah protein dan rasa masam lembut yang segar.',
          en: 'Cuts heavy oil while boosting protein and pleasant tang.',
        },
        howToDoIt: {
          bm: 'Campur 1:1 yogurt asli dengan mayo ringan untuk sandwic telur, ayam, atau coleslaw.',
          en: 'Mix plain yogurt 1:1 with light mayo for egg salad, wraps, and slaw.',
        },
      },
      {
        id: 'hs-hidden-veg',
        title: { bm: 'Sayur Manis Tersembunyi Dalam Sos', en: 'Blend Sweet Veggies into Sauces' },
        whyItWorks: {
          bm: 'Lobak merah, labu, dan tomato memberi rasa manis semula jadi dan memekatkan sos tanpa tepung.',
          en: 'Cooked carrot, pumpkin, and tomato thicken sauces naturally and add sweet depth.',
        },
        howToDoIt: {
          bm: 'Kisar halus bersama kuah pasta, paprik, atau sup berkrim anak kecil.',
          en: 'Puree straight into pasta sauces, soups, or mild curries.',
        },
      },
      {
        id: 'hs-sweeteners',
        title: { bm: 'Manis Buah Sebelum Gula Putih', en: 'Fruit Sweetness First' },
        whyItWorks: {
          bm: 'Pisang berbintik dan kurma lembut membawa serta serat supaya gula darah tidak melonjak.',
          en: 'Whole bananas and dates deliver fiber alongside gentle natural sweetness.',
        },
        howToDoIt: {
          bm: 'Ganti gula dalam lempeng, oat, dan smoothie dengan pisang masak atau puri kurma.',
          en: 'Sweeten pancakes, oats, and shakes with mashed ripe banana or soaked dates.',
        },
      },
    ],
    videos: [
      {
        id: 'kv-guide-healthy-swaps',
        youtubeId: '580e5vP-oO0',
        title: 'Food Hacks | Eat Yummy Healthy Food | Healthy Swaps by So Yummy',
        channel: 'So Yummy',
        durationLabel: '13:12',
        videoLang: 'en',
        whyItHelps: {
          bm: 'Kumpulan idea visual kreatif menukar snek dan sos berat kepada versi lebih sihat.',
          en: 'Fun visual ideas for lighter everyday swaps kids genuinely enjoy.',
        },
        tiktokSearchQuery: 'healthy cooking swaps tasty kids meals',
      },
    ],
  },
  {
    id: 'kids-in-kitchen',
    title: {
      bm: '4. Anak Di Dapur Mengikut Usia (2-17 Tahun)',
      en: '4. Age-by-Age Kids in the Kitchen (2-17y)',
    },
    subtitle: {
      bm: 'Anak yang menyentuh dan membantu memasak lebih bersedia mencuba makanan sihat baharu.',
      en: 'Children who wash, tear, and stir food are far more willing to taste healthy dishes.',
    },
    summary: {
      bm: 'Pilih julat usia anak di bawah untuk melihat tugas dapur yang selamat serta kemahiran hidup yang terbina.',
      en: 'Pick your child’s age group below for safe, real cooking tasks that build lifelong competence.',
    },
    artSrc: '/media/kitchen/kitchen-hero.jpg',
    artAlt: {
      bm: 'Keluarga memasak bersama di dapur',
      en: 'Family cooking together at the kitchen table',
    },
    tips: [
      {
        id: 'kk-expect-mess',
        title: { bm: 'Jangka Sedikit Sepah, Raikan Usaha', en: 'Expect Small Mess, Praise Effort' },
        whyItWorks: {
          bm: 'Kemahiran motor halus dan keyakinan diri berkembang melalui latihan nyata bersama ibu bapa.',
          en: 'Practical life tasks wire motor coordination and quiet pride alongside family warmth.',
        },
        howToDoIt: {
          bm: 'Sediakan tisu dapur basah di sebelah dan beri pujian khusus ("Rajin adik basuh sawi sampai bersih").',
          en: 'Keep a damp cloth nearby and name their exact contribution aloud.',
        },
      },
    ],
    kidTasks: [
      {
        id: 'kk-2-3',
        ageGroup: { bm: '2-3 Tahun', en: '2-3 Years' },
        supervision: { bm: 'Sentiasa di sisi (tangan ke tangan)', en: 'Side-by-side constant guidance' },
        safeTasks: [
          { bm: 'Membasuh brokoli, anggur, atau daun salad dalam mangkuk air', en: 'Washing broccoli, berries, or salad leaves in a bowl' },
          { bm: 'Mengoyak daun bayam atau salad dengan tangan', en: 'Tearing spinach or lettuce leaves by hand' },
          { bm: 'Menggaul adunan lempeng atau oat dalam mangkuk besar', en: 'Stirring pancake or oat batter in a sturdy bowl' },
          { bm: 'Menyusun hirisan pisang di atas roti', en: 'Arranging banana slices on toast' },
        ],
        skillBuilt: { bm: 'Koordinasi tangan-mata, rasa ingin tahu deria, dan semangat membantu.', en: 'Sensory comfort with real food and joyful helping identity.' },
      },
      {
        id: 'kk-4-6',
        ageGroup: { bm: '4-6 Tahun', en: '4-6 Years' },
        supervision: { bm: 'Berdekatan & tunjuk sekali dahulu', en: 'Close supervision after one demo' },
        safeTasks: [
          { bm: 'Memotong pisang atau timun lembut dengan pisau mentega tumpul', en: 'Slicing banana or soft cucumber with a dull butter knife' },
          { bm: 'Menyukat cawan beras, oat, atau air', en: 'Measuring cups of rice, oats, or water' },
          { bm: 'Memecah telur ke dalam mangkuk kecil berasingan', en: 'Cracking eggs into a separate small bowl' },
          { bm: 'Membantu menyusun bekas bekal sendiri', en: 'Helping pack their own bento lunchbox' },
        ],
        skillBuilt: { bm: 'Konsep asas matematik (sukatan), tumpuan langkah demi langkah, dan berdikari.', en: 'Early measuring math, sequencing focus, and self-reliance.' },
      },
      {
        id: 'kk-7-12',
        ageGroup: { bm: '7-12 Tahun', en: '7-12 Years' },
        supervision: { bm: 'Pantauan separa (keselamatan haba & pisau)', en: 'Light check-ins around heat and knives' },
        safeTasks: [
          { bm: 'Menyediakan sandwic telur yogurt dan smoothie sendiri', en: 'Making yogurt egg sandwiches and smoothies independently' },
          { bm: 'Memotong sayur sederhana keras dengan pisau kecil mesra kanak-kanak', en: 'Chopping soft-medium veggies using safe claw-grip' },
          { bm: 'Mengendalikan periuk nasi dan air fryer dengan panduan suhu', en: 'Operating rice cooker and air fryer with written temp guide' },
          { bm: 'Memasak telur hancur atau nasi goreng ringkas di dapur', en: 'Cooking scrambled eggs or simple fried rice with supervision' },
        ],
        skillBuilt: { bm: 'Tanggungjawab sebenar, kesedaran keselamatan api, dan pengurusan masa.', en: 'Real ownership, heat safety awareness, and planning ahead.' },
      },
      {
        id: 'kk-13-17',
        ageGroup: { bm: '13-17 Tahun', en: '13-17 Years' },
        supervision: { bm: 'Berdikari (bertindak sebagai penasihat)', en: 'Independent with parent as calm consultant' },
        safeTasks: [
          { bm: 'Merancang dan memasak 1 makan malam sekeluarga setiap minggu', en: 'Planning and cooking one full family dinner per week' },
          { bm: 'Menyediakan hidangan protein pantas (teriyaki, aglio olio, ayam kunyit)', en: 'Mastering fast meals like teriyaki bowls, pasta, and air-fryer chicken' },
          { bm: 'Mengira bajet bahan pasar & menyemak stok peti sejuk', en: 'Checking pantry inventory and helping build weekly grocery lists' },
          { bm: 'Membersihkan dapur dan menyimpan baki makanan dengan selamat', en: 'Handling safe food storage and full kitchen cleanup' },
        ],
        skillBuilt: { bm: 'Persediaan matang sebelum alam universiti, kewangan, dan tanggungjawab dewasa.', en: 'Adult readiness before college, budgeting sense, and family contribution.' },
      },
    ],
    videos: [
      {
        id: 'kv-guide-kids-in-kitchen',
        youtubeId: 'lhXfIGx153w',
        title: 'What age do you think kids should start learning how to cook? 👀 #kidapproved #shorts #kidscooking',
        channel: 'Lunch by kyla',
        durationLabel: '0:28',
        videoLang: 'en',
        whyItHelps: {
          bm: 'Peringatan visual ringkas bagaimana melibatkan anak kecil dalam aktiviti memasak sejak awal.',
          en: 'Short motivating glimpse at inviting kids into real kitchen tasks early.',
        },
        tiktokSearchQuery: 'montessori kids cooking safely by age',
      },
    ],
  },
  {
    id: 'fridge-rescue',
    title: {
      bm: '5. Bajet Jimat & Formula "Selamatkan Peti Sejuk"',
      en: '5. Budget & Zero-Waste Fridge Rescue',
    },
    subtitle: {
      bm: 'Ubah baki nasi, sayur layu, dan separuh pek protein menjadi lauk sedap tanpa membazir.',
      en: 'Turn leftover rice, stray greens, and half-used protein into dinner before anything spoils.',
    },
    summary: {
      bm: 'Sebelum membeli barang basah baru setiap minggu, gunakan empat formula universal di bawah untuk mengosongkan peti sejuk.',
      en: 'Once a week, run one of these four flexible formulas to rescue straggling ingredients and slash grocery waste.',
    },
    artSrc: '/media/kitchen/guide-pantry-prep.jpg',
    artAlt: {
      bm: 'Bekas penyediaan makanan tersusun rapi',
      en: 'Organized meal-prep glass containers',
    },
    tips: [
      {
        id: 'fr-box',
        title: { bm: 'Sediakan Kotak "Guna Dahulu" Dalam Peti Sejuk', en: 'Keep an "Eat First" Fridge Bin' },
        whyItWorks: {
          bm: 'Barang basah cepat rosak bila tersembunyi di belakang rak peti sejuk.',
          en: 'Visible food gets cooked; hidden bags in the crisper get forgotten.',
        },
        howToDoIt: {
          bm: 'Kumpulkan sayur berbaki, separuh tomato, dan tauhu terbuka di satu dulang hadapan paras mata.',
          en: 'Group opened veggies, herbs, and proteins in one eye-level tray at the front.',
        },
      },
    ],
    rescueFormulas: [
      {
        id: 'rf-fried-rice',
        name: { bm: 'Formula Nasi Goreng Peti Sejuk', en: 'Fridge Clean-Out Fried Rice' },
        formula: { bm: 'Nasi sejuk + 2 telur + apa-apa sayur dadu + bawang putih + sedikit kicap/lada sulah', en: 'Cooled rice + 2 eggs + any diced veg + garlic + light soy/pepper' },
        example: { bm: 'Cth: baki lobak merah, daun sup layu, dan separuh ketul ayam panggang semalam.', en: 'Ex: stray carrot, wilting greens, and half a leftover roast chicken breast.' },
        timeLabel: { bm: '12 min', en: '12 min' },
      },
      {
        id: 'rf-soup-pot',
        name: { bm: 'Formula Sup Satu Periuk', en: 'Any-Veggie One-Pot Soup' },
        formula: { bm: 'Stok/air + bawang halia + sayur keras dulu + sayur berdaun akhir + protein/mi', en: 'Water/stock + garlic-ginger + firm veg first + leafy greens last + protein/noodles' },
        example: { bm: 'Cth: kentang terakhir, sawi, cendawan baki, dan tauhu lembut.', en: 'Ex: last potato, choy sum, leftover mushrooms, and soft tofu.' },
        timeLabel: { bm: '15 min', en: '15 min' },
      },
      {
        id: 'rf-egg-bake',
        name: { bm: 'Formula Telur Dadar / Mufin Peti Sejuk', en: 'Clear-the-Drawer Egg Bake' },
        formula: { bm: '4 telur + 2 sudu susu + apa-apa sayur cincang halus + sedikit keju', en: '4 eggs + 2 tbsp milk + any finely chopped veg + sprinkle of cheese' },
        example: { bm: 'Cth: brokoli, capsicum baki, dan bawang besar dadu.', en: 'Ex: leftover broccoli, bell pepper, and diced onion.' },
        timeLabel: { bm: '15 min', en: '15 min' },
      },
      {
        id: 'rf-wrap',
        name: { bm: 'Formula Wrap / Roti Bakar Segera', en: 'Leftover Wrap or Toast Melt' },
        formula: { bm: 'Tortilla/roti + baki protein carik + timun/salad + yogurt/mayo + limau', en: 'Tortilla/bread + leftover shredded protein + crunchy veg + yogurt dip + lime' },
        example: { bm: 'Cth: baki ikan bakar atau ayam kunyit makan tengah hari.', en: 'Ex: leftover lunch turmeric chicken or flaked grilled fish.' },
        timeLabel: { bm: '8 min', en: '8 min' },
      },
    ],
    videos: [
      {
        id: 'kv-guide-fridge-rescue',
        youtubeId: '3wNKli5iyf8',
        title: 'End of the Month-Pantry, Freezer, Fridge Clean Out.  Zero Waste Kitchen.  Breakfast, Lunch, Dinner',
        channel: 'All Things Mandy',
        durationLabel: '22:39',
        videoLang: 'en',
        whyItHelps: {
          bm: 'Inspirasi nyata mengosongkan pantri dan peti sejuk tanpa membazir sambil jimat bajet hujung bulan.',
          en: 'Real-life zero-waste pantry and fridge clean-out inspiration to stretch groceries.',
        },
        tiktokSearchQuery: 'zero waste fridge clean out budget meals',
      },
    ],
  },
];

export const PANTRY_CATEGORIES: PantryCategory[] = [
  {
    id: 'dry',
    title: { bm: 'Stok Kering Asas', en: 'Dry Staples' },
    description: {
      bm: 'Asas tenaga tahan lama untuk sarapan dan lauk segera.',
      en: 'Long-shelf foundations for fast breakfasts and weeknight bases.',
    },
    items: [
      { id: 'p-rice', name: { bm: 'Beras wangi / basmati', en: 'Jasmine or basmati rice' }, whyKeep: { bm: 'Asas bubur bayi hingga nasi ayam keluarga', en: 'Base for baby porridge to family bowls' }, shelfLife: { bm: '6 bulan', en: '6 months' } },
      { id: 'p-oats', name: { bm: 'Rolled oats & oat segera', en: 'Rolled & quick oats' }, whyKeep: { bm: 'Lempeng bayi, oat semalaman & salutan ayam', en: 'Pancakes, overnight oats, crispy coatings' }, shelfLife: { bm: '6-12 bulan', en: '6-12 months' } },
      { id: 'p-lentils', name: { bm: 'Kacang dal merah (masoor dal)', en: 'Red split lentils' }, whyKeep: { bm: 'Dalca 15 minit tinggi protein bajet', en: 'Fast 15-min plant-protein stew' }, shelfLife: { bm: '12 bulan', en: '12 months' } },
      { id: 'p-pasta', name: { bm: 'Pasta pendek & spageti / bihun', en: 'Short pasta, spaghetti & bee hoon' }, whyKeep: { bm: 'Penyelamat makan malam bawah 15 minit', en: '15-minute weeknight dinner lifelines' }, shelfLife: { bm: '12 bulan', en: '12 months' } },
      { id: 'p-dates', name: { bm: 'Kurma lembut & madu asli', en: 'Soft dates & pure honey (1y+)' }, whyKeep: { bm: 'Pemanis semula jadi tanpa gula putih', en: 'Wholesome sweetness without refined sugar' }, shelfLife: { bm: '6-12 bulan', en: '6-12 months' } },
    ],
  },
  {
    id: 'fridge',
    title: { bm: 'Stok Peti Sejuk Harian', en: 'Everyday Fridge' },
    description: {
      bm: 'Protein segar dan sayur tahan lama untuk kegunaan mingguan.',
      en: 'Versatile fresh proteins and hearty vegetables that stay crisp all week.',
    },
    items: [
      { id: 'p-eggs', name: { bm: 'Telur ayam segar', en: 'Fresh eggs' }, whyKeep: { bm: 'Protein terpantas untuk semua usia', en: 'Fastest complete protein for every age' }, shelfLife: { bm: '3 minggu', en: '3 weeks' } },
      { id: 'p-yogurt', name: { bm: 'Yogurt asli / Greek yogurt', en: 'Plain / Greek yogurt' }, whyKeep: { bm: 'Perapan ayam, sandwic, & pengganti mayo', en: 'Tender marinades, dips & mayo swap' }, shelfLife: { bm: '1-2 minggu', en: '1-2 weeks' } },
      { id: 'p-tofu', name: { bm: 'Tauhu lembut & tauhu keras', en: 'Silken & firm tofu' }, whyKeep: { bm: 'Sup bayi, tumis sayur & sumber kalsium', en: 'Baby steamed egg, stir-fries & calcium' }, shelfLife: { bm: '5-7 hari', en: '5-7 days' } },
      { id: 'p-carrot', name: { bm: 'Lobak merah, kubis & brokoli', en: 'Carrots, cabbage & broccoli' }, whyKeep: { bm: 'Sayur tahan lama & manis semula jadi', en: 'Long-lasting naturally sweet crisp greens' }, shelfLife: { bm: '1-2 minggu', en: '1-2 weeks' } },
    ],
  },
  {
    id: 'freezer',
    title: { bm: 'Penyejuk Beku Penyelamat', en: 'Lifesaver Freezer' },
    description: {
      bm: 'Bahan siap pek yang menyelamatkan malam penat tanpa memesan makanan luar.',
      en: 'Pre-portioned backups that rescue exhausting nights in minutes.',
    },
    items: [
      { id: 'p-chicken', name: { bm: 'Isi ayam potong pek 250g', en: 'Chicken cut into 250g meal packs' }, whyKeep: { bm: 'Cepat dinyahbeku untuk lauk 15 minit', en: 'Thaws fast for quick single-meal portions' }, shelfLife: { bm: '3 bulan', en: '3 months' } },
      { id: 'p-frozen-veg', name: { bm: 'Sayur campur beku & jagung manis', en: 'Frozen mixed veg & sweet corn' }, whyKeep: { bm: 'Nasi goreng & sup pantas bila pasar habis', en: 'Instant veggies when fresh runs low' }, shelfLife: { bm: '6 bulan', en: '6 months' } },
      { id: 'p-pes', name: { bm: 'Kiub pes bawang / halia / cili kisar', en: 'Frozen garlic, onion & mild chilli cubes' }, whyKeep: { bm: 'Jimat 10 minit mengupas setiap malam', en: 'Saves 10 minutes of chopping every night' }, shelfLife: { bm: '2 bulan', en: '2 months' } },
      { id: 'p-banana', name: { bm: 'Hirisan pisang masak beku', en: 'Frozen ripe banana slices' }, whyKeep: { bm: 'Smoothie pagi & lempeng kilat', en: 'Instant creamy shakes and pancakes' }, shelfLife: { bm: '3 bulan', en: '3 months' } },
    ],
  },
  {
    id: 'flavor-boosters',
    title: { bm: 'Penggalak Rasa Alami', en: 'Natural Flavor Boosters' },
    description: {
      bm: 'Kunci menjadikan masakan ringkas terasa hidup dan wangi.',
      en: 'Pantry secrets that turn simple healthy meals vibrant fast.',
    },
    items: [
      { id: 'p-bilis', name: { bm: 'Ikan bilis berkualiti / serbuk bilis', en: 'Dried anchovies / unsalted powder' }, whyKeep: { bm: 'Umami dan kalsium semula jadi tanpa MSG', en: 'Natural savory depth and calcium' }, shelfLife: { bm: '6 bulan', en: '6 months' } },
      { id: 'p-olive', name: { bm: 'Minyak zaitun extra virgin & minyak bijan', en: 'Extra virgin olive oil & sesame oil' }, whyKeep: { bm: 'Lemak sihat & kemasan aroma restoran', en: 'Healthy fats and instant restaurant finish' }, shelfLife: { bm: '12 bulan', en: '12 months' } },
      { id: 'p-spices', name: { bm: 'Kunyit, paprika, lada putih, kayu manis', en: 'Turmeric, paprika, white pepper, cinnamon' }, whyKeep: { bm: 'Warna cantik & aroma panas alami', en: 'Rich color and warm depth without sodium' }, shelfLife: { bm: '12 bulan', en: '12 months' } },
      { id: 'p-lime', name: { bm: 'Limau nipis / kasturi & kicap cair', en: 'Fresh limes & light soy sauce' }, whyKeep: { bm: 'Seimbang rasa masam-umami dalam 2 saat', en: 'Instant bright acid + savory balance' }, shelfLife: { bm: '2-12 minggu', en: '2-12 weeks' } },
    ],
  },
];

export const WEEKEND_PREP_STEPS: WeekendPrepStep[] = [
  {
    id: 'wp-1',
    windowLabel: { bm: 'Minit 0-15', en: 'Min 0-15' },
    title: { bm: 'Kisar Pes Asas Dapur', en: 'Blend Aromatic Base Pastes' },
    task: {
      bm: 'Kisar 1 mangkuk bawang merah + bawang putih + halia, dan 1 balang kecil pes cili kering ringan. Simpan dalam bekas kaca atau dulang kiub ais.',
      en: 'Blend one batch of shallot-garlic-ginger paste and one mild chilli paste. Store chilled in glass jars or ice-cube trays.',
    },
    savesTimeNote: { bm: 'Jimat 10 minit setiap kali memasak!', en: 'Saves 10 minutes every single dinner!' },
  },
  {
    id: 'wp-2',
    windowLabel: { bm: 'Minit 15-35', en: 'Min 15-35' },
    title: { bm: 'Potong & Perap Protein', en: 'Portion & Marinate Proteins' },
    task: {
      bm: 'Potong ayam mengikut 3 kegunaan (jejari, dadu, kepingan grill). Perap satu pek dengan kunyit + paprika dan satu pek dengan bawang putih + halia.',
      en: 'Cut chicken into strips, cubes, and slices. Marinate one pack turmeric-paprika and one ginger-garlic before storing.',
    },
    savesTimeNote: { bm: 'Terus masuk air fryer atau kuali!', en: 'Straight into pan or air fryer!' },
  },
  {
    id: 'wp-3',
    windowLabel: { bm: 'Minit 35-50', en: 'Min 35-50' },
    title: { bm: 'Basuh, Kering & Potong Sayur', en: 'Wash, Dry & Prep Veggies' },
    task: {
      bm: 'Potong bunga brokoli, hiris lobak merah, dan basuh bayam/salad. Alas bekas kaca dengan tisu dapur kering supaya kekal rangup 5-6 hari.',
      en: 'Cut broccoli florets, slice carrots, and wash greens. Line containers with a dry paper towel so veggies stay crisp 5-6 days.',
    },
    savesTimeNote: { bm: 'Sayur kekal rangup tidak layu!', en: 'Greens stay crisp all week!' },
  },
  {
    id: 'wp-4',
    windowLabel: { bm: 'Minit 50-60', en: 'Min 50-60' },
    title: { bm: 'Stok Bayi & Telur Rebus', en: 'Baby Cubes & Boiled Eggs' },
    task: {
      bm: 'Kukus seketul keledek/labu untuk bekalan kiub bayi, dan rebus 6 biji telur sekali gus untuk sarapan atau sandwic bekal Isnin-Rabu.',
      en: 'Steam sweet potato/pumpkin for baby puree cubes and hard-boil 6 eggs for grab-and-go school mornings.',
    },
    savesTimeNote: { bm: 'Pagi sekolah jauh lebih tenang!', en: 'Calm, stress-free school mornings!' },
  },
];

export const INGREDIENT_SWAPS: IngredientSwapRow[] = [
  { id: 'sw-1', original: { bm: 'Santan pekat', en: 'Rich coconut milk' }, swap: { bm: 'Separuh santan + air, atau susu sejat rendah lemak', en: 'Half coconut milk + water, or light evaporated milk' }, bestFor: { bm: 'Nasi lemak, dalca & kari harian', en: 'Daily nasi lemak, dalca & curries' } },
  { id: 'sw-2', original: { bm: 'Mayonis penuh lemak', en: 'Full-fat mayo' }, swap: { bm: 'Greek yogurt asli (1:1 atau 100%)', en: 'Plain Greek yogurt (half or full)' }, bestFor: { bm: 'Sandwic telur & sos wrap', en: 'Egg sandwiches & wrap spreads' } },
  { id: 'sw-3', original: { bm: 'Gula putih dalam sarapan', en: 'White sugar in breakfasts' }, swap: { bm: 'Pisang masak lenyek, puri kurma, atau madu (1y+)', en: 'Mashed ripe banana, date puree, or honey (1y+)' }, bestFor: { bm: 'Oat, lempeng & smoothie', en: 'Oats, pancakes & smoothies' } },
  { id: 'sw-4', original: { bm: 'Kiub pati ayam (MSG)', en: 'MSG stock cubes' }, swap: { bm: 'Serbuk ikan bilis tanpa garam / stok tulang rumah', en: 'Unsalted anchovy powder / homemade bone broth' }, bestFor: { bm: 'Bubur bayi, sup & mi sup', en: 'Baby porridge, soups & noodles' } },
  { id: 'sw-5', original: { bm: 'Mirin (masakan Jepun)', en: 'Mirin (Japanese cooking wine)' }, swap: { bm: 'Madu asli + sedikit cuka epal / jus oren', en: 'Pure honey + splash of apple cider vinegar' }, bestFor: { bm: 'Sos ayam teriyaki halal', en: 'Halal teriyaki bowls' } },
  { id: 'sw-6', original: { bm: 'Serbuk roti putih', en: 'White breadcrumbs' }, swap: { bm: 'Oat segera dikisar kasar', en: 'Coarsely pulsed quick oats' }, bestFor: { bm: 'Jejari ayam air fryer rangup', en: 'Crispy air-fryer chicken strips' } },
  { id: 'sw-7', original: { bm: 'Tepung gandum penuh', en: 'Plain white flour' }, swap: { bm: 'Campur 50% tepung oat kisar sendiri', en: 'Blend 50% homemade ground oat flour' }, bestFor: { bm: 'Cucur sayur & lempeng lembut', en: 'Veggie fritters & soft pancakes' } },
  { id: 'sw-8', original: { bm: 'Minyak goreng dalam', en: 'Deep-frying oil' }, swap: { bm: 'Renjisan minyak zaitun dalam air fryer', en: 'Light olive oil mist in air fryer' }, bestFor: { bm: 'Ayam kunyit & ikan bakar', en: 'Turmeric chicken & grilled fish' } },
  { id: 'sw-9', original: { bm: 'Sos pasta dalam botol', en: 'Sugary jarred pasta sauce' }, swap: { bm: 'Tomato segar + lobak merah + labu kisar', en: 'Blended ripe tomato + carrot + pumpkin' }, bestFor: { bm: 'Pasta sayur tersembunyi', en: 'Hidden-veggie pasta nights' } },
  { id: 'sw-10', original: { bm: 'Daun ketumbar / selasih', en: 'Fresh cilantro / basil' }, swap: { bm: 'Daun sup atau daun bawang tempatan', en: 'Local celery leaf or spring onion' }, bestFor: { bm: 'Sup, bubur & kemasan lauk', en: 'Soups, porridge & dish finishes' } },
];

export const PANTRY_PREP_VIDEOS: KitchenVideoRef[] = [
  {
    id: 'kv-pantry-malaysian-pes-prep',
    youtubeId: '_ZMRWTvs5Xg',
    title: 'Tips Pes Kisar tahan lama, sempena Ramadan.',
    channel: 'Che Nom',
    durationLabel: '8:03',
    videoLang: 'bm',
    whyItHelps: {
      bm: 'Panduan menyimpan pes bawang dan cili kisar tahan lama untuk memudahkan masakan harian.',
      en: 'Trusted Malaysian guide to keeping blended onion and chilli pastes fresh for weeks.',
    },
    tiktokSearchQuery: 'prep pes bawang cili frozen tahan lama malaysia',
  },
  {
    id: 'kv-pantry-healthy-meal-prep',
    youtubeId: 'Q08mDrirEPg',
    title: '1-HOUR HIGH PROTEIN MEAL PREP | super easy, healthy meals for the week (macro friendly)!',
    channel: "Feelin' Fab With Kayla",
    durationLabel: '16:33',
    videoLang: 'en',
    whyItHelps: {
      bm: 'Tunjuk rentak penyediaan 1 jam hujung minggu supaya protein dan sayur siap untuk seminggu.',
      en: 'Realistic 1-hour weekend prep workflow for balanced protein-first family weeks.',
    },
    tiktokSearchQuery: '1 hour healthy family meal prep week',
  },
  {
    id: 'kv-pantry-budget-grocery-smart',
    youtubeId: 'ZW9f3rYKoIY',
    title: 'PANTRY ESSENTIALS » + printable grocery shopping list',
    channel: 'Pick Up Limes',
    durationLabel: '8:33',
    videoLang: 'en',
    whyItHelps: {
      bm: 'Menyusun stok kering sihat di rumah agar mudah masak tanpa bergantung makanan proses.',
      en: 'Clear guide to stocking versatile healthy pantry staples on a calm budget.',
    },
    tiktokSearchQuery: 'healthy pantry essentials budget family',
  },
];

export const SAFETY_RULES: SafetyRuleCard[] = [
  {
    id: 'sr-0-6m',
    severity: 'critical',
    ageWindow: { bm: '0-6 Bulan', en: '0-6 Months' },
    title: { bm: 'Susu Ibu atau Formula Sahaja', en: 'Exclusive Milk Only' },
    rule: {
      bm: 'Jangan beri air kosong, bubur, puri, atau snek sebelum bayi genap 6 bulan dan menunjukkan tanda bersedia.',
      en: 'No water, porridge, purees, or cereal before 6 months and clear developmental readiness.',
    },
    whyItMatters: {
      bm: 'Buah pinggang dan usus bayi bawah 6 bulan masih belum matang memproses makanan pejal atau air berlebihan.',
      en: 'Immature infant kidneys and guts are built strictly for breastmilk or infant formula under 6 months.',
    },
  },
  {
    id: 'sr-honey',
    severity: 'critical',
    ageWindow: { bm: 'Bawah 12 Bulan', en: 'Under 12 Months' },
    title: { bm: 'Tiada Madu Di Bawah 1 Tahun', en: 'Zero Honey Under Age 1' },
    rule: {
      bm: 'Elakkan madu mentah atau madu dimasak dalam bubur, biskut, dan roti untuk semua bayi bawah setahun.',
      en: 'Avoid raw and cooked honey in all baby purees, breads, and treats until after the first birthday.',
    },
    whyItMatters: {
      bm: 'Risiko spora Clostridium botulinum yang boleh menyebabkan keracunan saraf serius (botulisme bayi).',
      en: 'Carries risk of Clostridium botulinum spores causing serious infant botulism.',
    },
  },
  {
    id: 'sr-salt-sugar',
    severity: 'important',
    ageWindow: { bm: 'Bawah 12 Bulan (Hadkan 1-3 thn)', en: 'Under 12m (Limit 1-3y)' },
    title: { bm: 'Tiada Garam & Gula Tambahan', en: 'No Added Salt or Sugar' },
    rule: {
      bm: 'Guna rasa manis alami buah/keledek dan umami ikan bilis direndam tanpa menambah garam, kicap, atau gula.',
      en: 'Rely on natural veggie sweetness and desalted herbs instead of salt, soy sauce, or added sugar.',
    },
    whyItMatters: {
      bm: 'Melindungi buah pinggang bayi yang halus dan melatih selera makanan sebenar sejak kecil.',
      en: 'Protects developing kidneys and prevents lifelong preference for overly salty or sugary snacks.',
    },
  },
  {
    id: 'sr-allergens',
    severity: 'guideline',
    ageWindow: { bm: '6-12 Bulan', en: '6-12 Months' },
    title: { bm: 'Kenalkan Alergen Secara Tenang', en: 'Calm Early Allergen Introduction' },
    rule: {
      bm: 'Kenalkan telur masak, mentega kacang cair, ikan, dan gandum sedikit dahulu pada waktu siang selama 2-3 hari.',
      en: 'Offer fully cooked egg, thinned peanut butter, fish, or wheat in tiny daytime tastes while observing.',
    },
    whyItMatters: {
      bm: 'Pendedahan awal yang selamat membantu menurunkan risiko alahan makanan (rujuk doktor jika ekzema teruk).',
      en: 'Safe early exposure supports immune tolerance (consult pediatrician first if severe eczema exists).',
    },
  },
];

export const CHOKING_CUT_GUIDE: ChokingCutGuideItem[] = [
  {
    id: 'ck-grape',
    food: { bm: 'Anggur & Tomato Ceri', en: 'Grapes & Cherry Tomatoes' },
    avoidShape: { bm: 'Sebiji bulat licin', en: 'Whole round slippery' },
    safeShape6to12m: { bm: 'Belah 4 memanjang atau lenyek ringan', en: 'Quartered lengthwise or softly squished' },
    safeShape1to4y: { bm: 'Belah 4 memanjang (bukan potong bulat)', en: 'Always quarter lengthwise until age 4' },
  },
  {
    id: 'ck-carrot',
    food: { bm: 'Lobak Merah & Epal', en: 'Carrots & Apples' },
    avoidShape: { bm: 'Hirisan bulat keras atau mentah', en: 'Raw hard chunks or thick coins' },
    safeShape6to12m: { bm: 'Kukus lembut bentuk jejari boleh dipicit jari', en: 'Steamed soft into squish-tested strips' },
    safeShape1to4y: { bm: 'Sagat halus, hiris sangat nipis, atau kukus empuk', en: 'Finely grated, paper-thin slices, or soft cooked' },
  },
  {
    id: 'ck-sausage',
    food: { bm: 'Sosej & Bebola Ikan', en: 'Sausages & Fishballs' },
    avoidShape: { bm: 'Potongan syiling bulat', en: 'Round coin-shaped slices' },
    safeShape6to12m: { bm: 'Elakkan makanan proses tinggi garam', en: 'Avoid salty ultra-processed meats under 1y' },
    safeShape1to4y: { bm: 'Belah 4 memanjang dahulu kemudian dadu kecil', en: 'Quarter lengthwise first, then chop small' },
  },
  {
    id: 'ck-nuts',
    food: { bm: 'Kacang Bulat & Popcorn', en: 'Whole Nuts & Popcorn' },
    avoidShape: { bm: 'Sebiji keras atau kulit tajam', en: 'Whole hard pieces or sharp hulls' },
    safeShape6to12m: { bm: 'Hancur halus atau mentega kacang dicairkan', en: 'Finely ground or smoothly thinned in oats' },
    safeShape1to4y: { bm: 'Elak kacang bulat & popcorn sehingga umur 4-5 tahun', en: 'Avoid whole nuts & popcorn until age 4-5' },
  },
  {
    id: 'ck-pb',
    food: { bm: 'Mentega Kacang Pekat', en: 'Thick Peanut Butter' },
    avoidShape: { bm: 'Sesudu pekat melekat di lelangit', en: 'Thick sticky spoonfuls' },
    safeShape6to12m: { bm: 'Cairkan dengan air suam, susu, atau oat', en: 'Thin completely with warm water, milk, or oats' },
    safeShape1to4y: { bm: 'Sapu sangat nipis pada roti bakar hangat', en: 'Spread paper-thin onto warm toast' },
  },
  {
    id: 'ck-blueberry',
    food: { bm: 'Beri Biru (Blueberry)', en: 'Blueberries' },
    avoidShape: { bm: 'Bulat penuh licin', en: 'Whole firm spheres' },
    safeShape6to12m: { bm: 'Picit leper satu persatu dengan jari', en: 'Flatten each berry gently between fingers' },
    safeShape1to4y: { bm: 'Belah dua atau picit leper hingga 3-4 tahun', en: 'Halve or flatten until confident chewing at 3-4y' },
  },
];

export const PLATE_PROPORTIONS: PlateProportionItem[] = [
  {
    id: 'pp-carb',
    fractionLabel: { bm: '1/4 Suku Pinggan', en: '1/4 Quarter Plate' },
    group: { bm: 'Karbohidrat Tenaga', en: 'Energy Carbs' },
    examples: { bm: 'Nasi, keledek, oat, roti gandum penuh, mi', en: 'Rice, sweet potato, oats, wholemeal bread, noodles' },
    role: { bm: 'Membekalkan glukosa stabil untuk otak belajar dan bergerak aktif.', en: 'Steady brain glucose for focus, mood, and active play.' },
  },
  {
    id: 'pp-protein',
    fractionLabel: { bm: '1/4 Suku Pinggan', en: '1/4 Quarter Plate' },
    group: { bm: 'Protein Pembina', en: 'Building Protein' },
    examples: { bm: 'Ayam, ikan kembung, telur, tauhu, kacang dal, udang', en: 'Chicken, fish, eggs, tofu, lentils, prawns' },
    role: { bm: 'Membina otot, imuniti, hormon, dan membantu rasa kenyang tahan lama.', en: 'Builds muscles, immunity, and keeps hunger calm between meals.' },
  },
  {
    id: 'pp-veg',
    fractionLabel: { bm: '1/2 Separuh Pinggan', en: '1/2 Half Plate' },
    group: { bm: 'Sayur & Buah', en: 'Veggies & Fruit' },
    examples: { bm: 'Brokoli, sawi, bayam, ulam, pisang, betik, oren', en: 'Broccoli, choy sum, spinach, ulam, banana, papaya, orange' },
    role: { bm: 'Kaya serat usus, vitamin, mineral, dan antioksidan pelindung tubuh.', en: 'Rich in gut fiber, vitamins, minerals, and protective antioxidants.' },
  },
];

export const PICKY_EATER_STRATEGIES: PickyEaterStrategy[] = [
  {
    id: 'pe-dor',
    title: { bm: 'Bahagian Tanggungjawab (Division of Responsibility)', en: 'Ellyn Satter Division of Responsibility' },
    principle: {
      bm: 'Ibu bapa tentukan APA, BILA, dan DI MANA makanan dihidang. Anak tentukan SAMA ADA hendak makan dan BANYAK MANA.',
      en: 'Parents decide WHAT, WHEN, and WHERE food is offered. Children decide WHETHER and HOW MUCH to eat.',
    },
    insteadOf: {
      bm: 'Memaksa "Satu sudu lagi untuk Ibu!" atau merayu sampai menangis.',
      en: 'Coaxing "Just three more bites for Mom!" until tension spikes.',
    },
    tryThis: {
      bm: 'Letak pinggan dengan tenang: "Makan malam siap; makan ikut rasa lapar adik."',
      en: 'Set the plate calmly: "Dinner is served; listen to your tummy for how much you need."',
    },
    relatedPlaybookId: 'discipline-without-yelling',
  },
  {
    id: 'pe-safe-food',
    title: { bm: 'Sentiasa Ada 1 "Makanan Selamat"', en: 'Always Serve One Safe Familiar Food' },
    principle: {
      bm: 'Otak anak lebih berani meneroka lauk baharu apabila terdapat sekurang-kurangnya satu makanan yang mereka biasa.',
      en: 'Nervous systems explore new foods more calmly when one familiar favorite sits right on the plate.',
    },
    insteadOf: {
      bm: 'Memasak menu khas kedua setiap kali anak menolak lauk keluarga.',
      en: 'Becoming a short-order cook making separate dinners every night.',
    },
    tryThis: {
      bm: 'Sertakan nasi putih, roti, timun, atau telur rebus bersama hidangan baharu.',
      en: 'Include plain rice, bread, cucumber, or boiled egg alongside the family main.',
    },
    relatedPlaybookId: 'tantrums-meltdowns',
  },
  {
    id: 'pe-exposure',
    title: { bm: 'Pendedahan Tanpa Tekanan (10-15 Kali)', en: 'Pressure-Free Exposure (10-15 Times)' },
    principle: {
      bm: 'Ramai anak perlukan 10 hingga 15 kali melihat, menghidu, dan menyentuh makanan baharu sebelum berani merasa.',
      en: 'Children often need 10-15 neutral exposures (seeing, smelling, touching) before tasting comfortably.',
    },
    insteadOf: {
      bm: 'Melabel "Adik memang tak suka brokoli" selepas sekali cuba.',
      en: 'Labeling "He hates broccoli" after a single refusal.',
    },
    tryThis: {
      bm: 'Letak satu kuntum kecil brokoli di pinggan kongsi dan puji rasa ingin tahu, bukan jumlah suapan.',
      en: 'Place a tiny learning portion calmly on the table without pressuring a bite.',
    },
    relatedPlaybookId: 'praise-motivation-honesty',
  },
  {
    id: 'pe-sensory',
    title: { bm: 'Hormati Kepekaan Tekstur & Sensori', en: 'Honor Sensory Texture Differences' },
    principle: {
      bm: 'Bagi sesetengah anak (terutama anak istimewa atau sensori sensitif), bau kuat atau tekstur lembik benar-benar menyakitkan deria.',
      en: 'For sensory-sensitive children, mushy blends or strong aromas can genuinely overwhelm their nervous system.',
    },
    insteadOf: {
      bm: 'Menganggap mereka sengaja degil atau mencampur semua lauk menjadi basah.',
      en: 'Assuming stubborn defiance or forcing mixed wet plates.',
    },
    tryThis: {
      bm: 'Guna pinggan bersekat, asingkan kuah, dan biarkan mereka pilih tekstur rangup atau lembut.',
      en: 'Use divided plates, serve sauces on the side, and offer predictable crisp vs soft options.',
    },
    relatedPlaybookId: 'explosive-defiant-behavior',
    relatedSpecialNeedsSubpage: 'sensory-spd',
  },
];

export const MEALTIME_DUAS: MealtimeDuaItem[] = [
  {
    id: 'dua-before',
    title: { bm: 'Doa Sebelum Makan', en: 'Supplication Before Eating' },
    arabic: 'اللَّهُمَّ بَارِكْ لَنَا فِيمَا رَزَقْتَنَا وَقِنَا عَذَابَ النَّارِ',
    transliteration: 'Allahumma barik lana fima razaqtana wa qina azabannar.',
    meaning: {
      bm: 'Ya Allah, berkatilah kami dalam rezeki yang Engkau kurniakan kepada kami dan peliharalah kami daripada azab neraka.',
      en: 'O Allah, bless us in what You have provided for us and protect us from the punishment of the Fire.',
    },
    whenToSay: {
      bm: 'Bacalah dengan suara lembut bersama anak sebelum suapan pertama; mulakan juga dengan Bismillah.',
      en: 'Recite softly together with children before the first bite, beginning with Bismillah.',
    },
  },
  {
    id: 'dua-after',
    title: { bm: 'Doa Selepas Makan', en: 'Supplication After Eating' },
    arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ',
    transliteration: 'Alhamdulillahillazi at-amana wa saqana wa ja-alana muslimin.',
    meaning: {
      bm: 'Segala puji bagi Allah yang telah memberi kami makan dan minum serta menjadikan kami daripada kalangan orang Islam.',
      en: 'All praise is due to Allah who has fed us, given us drink, and made us among the Muslims.',
    },
    whenToSay: {
      bm: 'Ucapkan selepas selesai makan sebagai latihan syukur harian walaupun hanya makan ringkas.',
      en: 'Say together after finishing meals to cultivate daily gratitude even for simple food.',
    },
  },
];

export const SAFETY_NUTRITION_VIDEOS: KitchenVideoRef[] = [
  {
    id: 'kv-safety-starting-solids-6m',
    youtubeId: 'LAfn4s8Jcps',
    title: 'Baby’s First Food - The Complete Guide to Starting Solids',
    channel: 'Emma Hubbard',
    durationLabel: '8:57',
    videoLang: 'en',
    whyItHelps: {
      bm: 'Panduan lengkap tanda bayi bersedia memulakan makanan pejal pada usia 6 bulan secara selamat.',
      en: 'Complete pediatric OT walkthrough of 6-month readiness signs and starting solids safely.',
    },
    tiktokSearchQuery: 'starting solids 6 months readiness signs baby',
  },
  {
    id: 'kv-safety-choking-cut-sizes',
    youtubeId: 'wCjZLbejZm8',
    title: 'Preparing Food Safely for Young Children',
    channel: 'Early Start Nutrition',
    durationLabel: '3:24',
    videoLang: 'en',
    whyItHelps: {
      bm: 'Tunjuk visual tepat cara memotong anggur, lobak, dan buah agar selamat daripada tercekik.',
      en: 'Visual guide showing exact safe cut shapes for grapes, carrots, and toddler foods.',
    },
    tiktokSearchQuery: 'how to cut grapes carrots safely babies toddlers',
  },
  {
    id: 'kv-safety-kkm-suku-suku-separuh',
    youtubeId: 'cGFdHj-yQy8',
    title: 'Suku Suku Separuh',
    channel: 'Kementerian Kesihatan Malaysia',
    durationLabel: '2:16',
    videoLang: 'bm',
    whyItHelps: {
      bm: 'Video rasmi Kementerian Kesihatan Malaysia menerangkan Pinggan Sihat Malaysia Suku-Suku Separuh.',
      en: 'Official Ministry of Health Malaysia video explaining the Suku-Suku Separuh balanced plate.',
    },
    tiktokSearchQuery: 'suku suku separuh kkm pinggan sihat malaysia',
  },
  {
    id: 'kv-safety-picky-eater-division',
    youtubeId: '93ZEhcr1BPE',
    title: 'How to Raise a Healthy Intuitive Eater & Stop Picky Eating (Division of Responsibility of Feeding)',
    channel: 'Abbey Sharp',
    durationLabel: '32:24',
    videoLang: 'en',
    whyItHelps: {
      bm: 'Menghuraikan strategi tenang Division of Responsibility bagi menghentikan perang waktu makan.',
      en: 'Deep dive into calm Division of Responsibility strategies to end mealtime power struggles.',
    },
    tiktokSearchQuery: 'division of responsibility picky eaters calm meals',
  },
];
