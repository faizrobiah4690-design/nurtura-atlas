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
  StorageFreshnessItem,
  WeekendPrepStep,
  WeeklyMealPlanDay,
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
    stageVideos: [
      {
        id: "kv-stage-newborn-my",
        youtubeId: "bsretkOXfyk",
        origin: "malaysia",
        title: "7 Resepi Puree Makanan Bayi 6 Bulan | Tips Penyediaan Makanan Bayi 6 hingga 7 Bulan |Puri Sayur Buah",
        channel: "khalisah hazrina",
        durationLabel: "4:30",
        videoLang: "bm",
        whyItHelps: {
          bm: "7 idea puri makanan bayi 6-7 bulan daripada kreator Malaysia lengkap dengan tip penyediaan tanpa garam dan gula.",
          en: "Malaysian creator sharing 7 healthy 6-month baby puree ideas with gentle salt-free preparation tips.",
        },
        tiktokSearchQuery: "resepi puri makanan bayi 6 bulan malaysia",
      },
      {
        id: "kv-stage-newborn-intl",
        youtubeId: "cmcYiCurnho",
        origin: "international",
        format: 'short',
        title: "6 Healthy Baby Puree Ideas for 6+ Months | Easy Baby Food Recipes #shortvideo #baby",
        channel: "The Fit Nourish",
        durationLabel: "0:50",
        videoLang: "en",
        whyItHelps: {
          bm: "6 idea puri buah dan sayur sihat luar negara untuk bayi 6 bulan ke atas sebagai variasi rasa.",
          en: "International guide with 6 healthy puree ideas for 6+ month babies starting solids.",
        },
        tiktokSearchQuery: "6 months baby food puree ideas healthy",
      },
    ],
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
    stageVideos: [
      {
        id: "kv-stage-toddler-my",
        youtubeId: "_TszubS1g2k",
        origin: "malaysia",
        title: "NASI TAK HABIS KITA BUAT NUGGET NASI ,LEBIH SIHAT UNTUK ANAK-ANAK",
        channel: "Limau Nipis",
        durationLabel: "3:22",
        videoLang: "bm",
        whyItHelps: {
          bm: "Idea kreatif Limau Nipis menukar nasi lebihan menjadi nuget nasi sihat yang digemari anak kecil 1-3 tahun.",
          en: "Malaysian creator Limau Nipis turning leftover rice into soft, healthy homemade rice nuggets toddlers love.",
        },
        tiktokSearchQuery: "resepi makanan anak 1 hingga 3 tahun malaysia sihat",
      },
      {
        id: "kv-stage-toddler-intl",
        youtubeId: "MVww-p68Tpg",
        origin: "international",
        title: "8 Dinner Recipes For (1 - 3 years)Toddlers & Kids | White Pot",
        channel: "White Pot",
        durationLabel: "19 min",
        videoLang: "en",
        whyItHelps: {
          bm: "Himpunan 8 idea makan malam luar negara untuk anak kecil 1-3 tahun yang lembut, seimbang, dan tidak pedas.",
          en: "Collection of 8 gentle, balanced international dinner ideas tailored to 1-3 year old toddlers.",
        },
        tiktokSearchQuery: "toddler dinner ideas 1 to 3 years healthy",
      },
    ],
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
    stageVideos: [
      {
        id: "kv-stage-early-my",
        youtubeId: "S6lNWJKsWxk",
        origin: "malaysia",
        format: 'short',
        title: "Bekal Sekolah Sihat, Macam Mana Nak Susun?",
        channel: "Nabil Mazri",
        durationLabel: "0:50",
        videoLang: "bm",
        whyItHelps: {
          bm: "Klip ringkas kreator Malaysia menunjukkan cara menyusun bekal sekolah sihat dan seimbang untuk anak.",
          en: "Quick Malaysian creator clip on packing balanced, nutritious school lunchboxes kids actually finish.",
        },
        tiktokSearchQuery: "idea bekal sekolah sihat tadika malaysia",
      },
      {
        id: "kv-stage-early-intl",
        youtubeId: "jHlliyT176o",
        origin: "international",
        title: "What I Pack for School Lunch All Week | Healthy Bento Boxes for Kids",
        channel: "HealthNut Nutrition",
        durationLabel: "17:27",
        videoLang: "en",
        whyItHelps: {
          bm: "Inspirasi bekal bento sihat seminggu dari luar negara yang ceria dan mudah disediakan pagi sekolah.",
          en: "Full week of colorful, balanced international bento lunchbox ideas that keep school mornings calm.",
        },
        tiktokSearchQuery: "healthy bento lunchbox ideas kids school",
      },
    ],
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
    stageVideos: [
      {
        id: "kv-stage-middle-my",
        youtubeId: "Q6yvl70pBAk",
        origin: "malaysia",
        format: 'short',
        title: "Lauk Sahur Paling Sedap | Telur Masak Kicap #shorts",
        channel: "Malina Lina Pg",
        durationLabel: "0:50",
        videoLang: "bm",
        whyItHelps: {
          bm: "Idea lauk pantas dan sedap daripada kreator Malaysia (Malina Lina Pg) yang sangat disukai anak sekolah.",
          en: "Fast Malaysian family dish by Malina Lina Pg that school-age kids happily finish with warm rice.",
        },
        tiktokSearchQuery: "idea lauk mudah anak sekolah rendah malaysia",
      },
      {
        id: "kv-stage-middle-intl",
        youtubeId: "_tqK8GBbvyI",
        origin: "international",
        title: "School Lunchbox Ideas | Meatless Monday - Breakfast for Lunch",
        channel: "Winny Hayes",
        durationLabel: "0:36",
        videoLang: "en",
        whyItHelps: {
          bm: "Idea bento bekal sekolah tanpa daging (100% halal & sihat) daripada kreator antarabangsa Winny Hayes.",
          en: "International school lunchbox inspiration from Winny Hayes (100% meatless & halal-friendly).",
        },
        tiktokSearchQuery: "healthy school lunchbox ideas kids bento",
      },
    ],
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
    stageVideos: [
      {
        id: "kv-stage-teen-my",
        youtubeId: "T4u3vMiQSiE",
        origin: "malaysia",
        title: "MENU SIHAT UNTUK DIET | SIMPLE DAN SENANG",
        channel: "madi ha",
        durationLabel: "4:30",
        videoLang: "bm",
        whyItHelps: {
          bm: "Idea menu sihat ringkas dan mudah daripada kreator Malaysia yang sesuai remaja masak sendiri di rumah.",
          en: "Simple, balanced Malaysian healthy meal ideas teens can confidently cook on their own.",
        },
        tiktokSearchQuery: "menu sihat tinggi protein remaja malaysia",
      },
      {
        id: "kv-stage-teen-intl",
        youtubeId: "izWRBNSVlc0",
        origin: "international",
        title: "HEALTHY FOOD IS NOT BORING! Let me show you how",
        channel: "growingannanas",
        durationLabel: "6:00",
        videoLang: "en",
        whyItHelps: {
          bm: "Inspirasi luar negara membuktikan hidangan sihat tinggi protein boleh kelihatan moden dan sedap.",
          en: "International inspiration showing teens how high-protein healthy meals look fresh and taste great.",
        },
        tiktokSearchQuery: "healthy high protein teen meals easy",
      },
    ],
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
    stageVideos: [
      {
        id: "kv-stage-adult-my",
        youtubeId: "cRDjxbd3XQ8",
        origin: "malaysia",
        title: "Ayam Masak Sos Cili Thai | Resipi Che Nom",
        channel: "Che Nom",
        durationLabel: "6:00",
        videoLang: "bm",
        whyItHelps: {
          bm: "Contoh lauk keluarga Malaysia beraroma segar oleh Che Nom yang cepat disediakan di dapur harian.",
          en: "Bright, aromatic Malaysian family dish by Che Nom showing how home-cooked meals stay flavorful.",
        },
        tiktokSearchQuery: "resepi lauk harian keluarga malaysia che nom",
      },
      {
        id: "kv-stage-adult-intl",
        youtubeId: "kxWsu-UVP60",
        origin: "international",
        title: "A dinner that doesn’t require your entire spice cabinet",
        channel: "Sara - Nutrient Matters",
        durationLabel: "4:30",
        videoLang: "en",
        whyItHelps: {
          bm: "Idea makan malam seimbang luar negara yang ringkas tanpa memerlukan banyak rempah rumit.",
          en: "Simple, nourishing international weeknight dinner idea without complicated spice cabinets.",
        },
        tiktokSearchQuery: "healthy easy family dinner chicken veggies",
      },
    ],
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
        id: "kv-guide-flavor-my",
        youtubeId: "-VSTIdl7-34",
        origin: "malaysia",
        title: "Chef Alwi Kongsi Rahsia Masak Steak Confirm Sedap! | Alwi's Food",
        channel: "DESTINASI TV",
        durationLabel: "23:22",
        videoLang: "bm",
        whyItHelps: {
          bm: "Cef tempatan Malaysia berkongsi rahsia mengawal haba, perapan, dan teknik keperangan supaya masakan rumah lebih sedap.",
          en: "Malaysian chef shares heat-control, seasoning, and browning secrets that elevate everyday home cooking.",
        },
        tiktokSearchQuery: "rahsia masakan sedap tip dapur chef malaysia",
      },
      {
        id: "kv-guide-flavor-intl",
        youtubeId: "gZsclS1ucko",
        origin: "international",
        format: 'short',
        title: "Healthy Cooking That Actually Tastes Great #shorts",
        channel: "Kammy Burnett",
        durationLabel: "0:15",
        videoLang: "en",
        whyItHelps: {
          bm: "Klip pantas 15 saat dari luar negara mengingatkan cara menaikkan rasa masakan sihat tanpa sos berat.",
          en: "Quick 15-second international reminder on making healthy everyday cooking genuinely delicious.",
        },
        tiktokSearchQuery: "how to make healthy food taste amazing cooking tips",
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
        id: "kv-guide-speed-my",
        youtubeId: "-FeA1HfP9ag",
        origin: "malaysia",
        title: "Tips Penting Sebelum Beli Air Fryer !",
        channel: "Siakap Keli",
        durationLabel: "6:45",
        videoLang: "bm",
        whyItHelps: {
          bm: "Panduan praktikal Malaysia tentang cara memilih dan memanfaatkan air fryer untuk masakan harian yang pantas.",
          en: "Practical Malaysian guide on choosing and getting the best everyday speed out of an air fryer.",
        },
        tiktokSearchQuery: "tips guna air fryer masak cepat malaysia",
      },
      {
        id: "kv-guide-speed-intl",
        youtubeId: "e0hZZUlDuBE",
        origin: "international",
        format: 'short',
        title: "Air Fryer Cleaning Hack | Basket Stays Clean While Cooking 😱",
        channel: "Our Food Lab",
        durationLabel: "0:46",
        videoLang: "en",
        whyItHelps: {
          bm: "Tip pantas 46 saat dari luar negara memastikan bakul air fryer kekal bersih supaya ibu bapa jimat masa menyental.",
          en: "Practical 46-second international air-fryer hack that cuts post-dinner scrubbing dramatically.",
        },
        tiktokSearchQuery: "air fryer hacks save time cleaning",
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
        id: "kv-guide-swaps-my",
        youtubeId: "jnsNr781R8Q",
        origin: "malaysia",
        format: 'short',
        title: "KKM & Persatuan Kanser Kebangsaan Malaysia (NCSM) Lancar Buku Resipi ‘Mai Kurang' #shorts",
        channel: "PERMAI",
        durationLabel: "0:50",
        videoLang: "bm",
        whyItHelps: {
          bm: "Inisiatif KKM dan Persatuan Kanser Kebangsaan Malaysia (NCSM) berkongsi panduan resipi sihat kurangkan gula, garam, dan minyak.",
          en: "Ministry of Health Malaysia and NCSM sharing practical lower-sugar, lower-oil healthy recipe swaps.",
        },
        tiktokSearchQuery: "tip masak sihat kurangkan gula garam kkm malaysia",
      },
      {
        id: "kv-guide-swaps-intl",
        youtubeId: "__sVp0x8nY0",
        origin: "international",
        format: 'short',
        title: "Cooking Ingredients Swaps | Top 5 Healthy Swaps for Cooking Ingredients #shorts #healthycooking .",
        channel: "Healthybite",
        durationLabel: "0:33",
        videoLang: "en",
        whyItHelps: {
          bm: "5 pertukaran bahan masakan sihat paling ringkas dari luar negara dalam 33 saat.",
          en: "Top 5 simple international healthy cooking ingredient swaps summarized in 33 seconds.",
        },
        tiktokSearchQuery: "healthy cooking ingredient swaps tips",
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
      {
        id: 'kk-station-setup',
        title: { bm: 'Sediakan Stesen Rendah Yang Selamat', en: 'Set Up a Safe Low Prep Station' },
        whyItWorks: {
          bm: 'Anak yang mempunyai ruang stabil pada paras pinggang bekerja lebih tenang tanpa mengganggu dapur api.',
          en: 'A stable waist-high station away from stove heat lets kids help safely while parents cook.',
        },
        howToDoIt: {
          bm: 'Guna kerusi kukuh atau meja makan untuk tugasan membasuh sayur, mengoyak daun, atau menyusun bekal.',
          en: 'Use the dining table or a sturdy stool for washing greens, tearing leaves, or packing bento boxes.',
        },
      },
      {
        id: 'kk-one-job-rule',
        title: { bm: 'Beri 1 Tugasan Jelas Pada Hari Sibuk', en: 'Assign One Clear Job on Busy Nights' },
        whyItWorks: {
          bm: 'Tidak perlu ajak anak memasak dari awal hingga akhir setiap hari; satu tugasan 3 minit sudah mencukupi.',
          en: 'You do not need a full cooking class every night; one 3-minute job still builds pride and appetite.',
        },
        howToDoIt: {
          bm: 'Lantik anak sebagai "Ketua Basuh Beras", "Pengacau Telur", atau "Penyusun Sudu" sebelum makan.',
          en: 'Make them the official rice rinser, egg whisker, or table setter while you handle the stove.',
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
        id: "kv-guide-kids-my",
        youtubeId: "NcCv_58DqvU",
        origin: "malaysia",
        title: "[CLIP] MHI (25 Dec 2026): Masakan Melayu Untuk Anak-Anak Di Australia | Tonton",
        channel: "TV3MALAYSIA Official",
        durationLabel: "9:43",
        videoLang: "bm",
        whyItHelps: {
          bm: "Segmen Malaysia Hari Ini (TV3) memaparkan bagaimana masakan Melayu di rumah membina ikatan mesra bersama anak-anak.",
          en: "Malaysian broadcast feature celebrating family cooking traditions that connect parents and children warmly.",
        },
        tiktokSearchQuery: "ajar anak memasak di dapur aktiviti keluarga malaysia",
      },
      {
        id: "kv-guide-kids-intl",
        youtubeId: "S1Mp561gopg",
        origin: "international",
        title: "Why we love Montessori - practical life #cookingwithkids #montessoriathome #montessoritoddler",
        channel: "Home and on the Way",
        durationLabel: "6:00",
        videoLang: "en",
        whyItHelps: {
          bm: "Panduan Montessori luar negara menunjukkan bagaimana kerja dapur harian membina fokus dan keyakinan anak kecil.",
          en: "International Montessori guide showing how everyday kitchen work builds focus and healthy eating habits.",
        },
        tiktokSearchQuery: "montessori kids cooking safely by age",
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
      {
        id: 'fr-stock-bag',
        title: { bm: 'Beg Stok Sayur & Tulang Dalam Freezer', en: 'Freezer Stock Bag for Scraps' },
        whyItWorks: {
          bm: 'Hujung lobak, batang daun sup, kulit bawang bersih, dan tulang ayam menghasilkan stok sup manis percuma.',
          en: 'Clean carrot ends, celery stems, and chicken bones simmer into rich, free homemade broth.',
        },
        howToDoIt: {
          bm: 'Simpan dalam satu beg zip di bahagian beku; bila penuh, rebus 45 minit dan tapis untuk sup anak.',
          en: 'Collect in one freezer bag; once full, simmer 45 minutes and strain for nourishing family soups.',
        },
      },
      {
        id: 'fr-wilted-revive',
        title: { bm: 'Segarkan Sayur Layu Dengan Ais 10 Minit', en: 'Revive Wilted Greens in Ice Water' },
        whyItWorks: {
          bm: 'Sayur berdaun yang lembik biasanya hanya kekurangan air, bukan sudah rosak.',
          en: 'Limp leafy greens and carrots are usually just dehydrated, not spoiled.',
        },
        howToDoIt: {
          bm: 'Rendam sawi, salad, atau lobak merah dalam air sejuk berais selama 10-15 minit sebelum dimasak.',
          en: 'Soak wilted greens or soft carrots in an ice-water bath for 10-15 minutes to restore crispness.',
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
        id: "kv-guide-fridge-my",
        youtubeId: "Sg4ZEsXolcY",
        origin: "malaysia",
        format: 'short',
        title: "Cara Jimat Duit Dapur: Check Peti Sejuk Setiap Ahad #shorts",
        channel: "Rumahyana",
        durationLabel: "0:50",
        videoLang: "bm",
        whyItHelps: {
          bm: "Tip ringkas kreator Malaysia menyemak peti sejuk setiap Ahad untuk mengelakkan pembaziran dan jimat belanja dapur.",
          en: "Malaysian creator tip on running a Sunday fridge audit to slash food waste and grocery spending.",
        },
        tiktokSearchQuery: "cara jimat belanja dapur elak bazir malaysia",
      },
      {
        id: "kv-guide-fridge-intl",
        youtubeId: "1yXFMPLX_7A",
        origin: "international",
        format: 'short',
        title: "Leftover Roast Vegetables Are Gold, Not Garbage #shorts",
        channel: "Pantry Nest",
        durationLabel: "0:44",
        videoLang: "en",
        whyItHelps: {
          bm: "Idea pantas 44 saat dari luar negara menukar baki sayur semalam menjadi hidangan lazat tanpa membazir.",
          en: "44-second international spark for turning leftover veggies into rich meals instead of bin waste.",
        },
        tiktokSearchQuery: "zero waste leftover vegetables kitchen hacks",
      },
    ],
  },
  {
    id: 'kitchen-cleanup',
    title: {
      bm: '6. Tip Dapur, Asas Pisau & "Kemas Sambil Masak"',
      en: '6. Kitchen Hacks, Knife Safety & Clean-As-You-Go',
    },
    subtitle: {
      bm: 'Kurangkan beban menyental periuk dan gunungan pinggan selepas makan malam.',
      en: 'Slash sink piles, speed up chopping safely, and finish dinner with a calm kitchen.',
    },
    summary: {
      bm: 'Ramai ibu bapa bukan penat memasak, tetapi penat mengemas dapur selepas itu. Tiga tabiat dapur ini mengurangkan kerja basuh separuh.',
      en: 'Most parents are not exhausted by cooking itself, but by the mountain of cleanup afterward. These habits cut sink time in half.',
    },
    artSrc: '/media/kitchen/guide-speed-gear.jpg',
    artAlt: {
      bm: 'Alatan dapur tersusun kemas untuk kerja memasak pantas',
      en: 'Organized kitchen prep tools for calm clean-as-you-go cooking',
    },
    tips: [
      {
        id: 'kc-scrap-bowl',
        title: { bm: 'Mangkuk Sisa & Basuh Waktu Mereneh', en: 'Counter Scrap Bowl & Simmer-Wait Wash' },
        whyItWorks: {
          bm: 'Mengelakkan ulang-alik ke tong sampah dan memanfaatkan 5 minit menunggu sup mendidih untuk mencuci papan potong.',
          en: 'Eliminates constant bin trips and turns 5-minute simmer waits into effortless washing windows.',
        },
        howToDoIt: {
          bm: 'Letak satu mangkuk besar di sebelah papan potong untuk kulit bawang dan sayur; bilas pisau dan papan sebaik lauk masuk kuali.',
          en: 'Keep one scrap bowl beside your board and rinse knife, board, and prep bowls the moment food hits the pan.',
        },
      },
      {
        id: 'kc-damp-towel-claw',
        title: { bm: 'Tuala Basah Bawah Papan & "Claw Grip"', en: 'Damp Towel Anchor & Claw Grip' },
        whyItWorks: {
          bm: 'Papan potong yang tidak licin menghalang kemalangan manakala lipatan hujung jari ("claw grip") menggandakan kelajuan menghiris.',
          en: 'An anchored board prevents slips while curling fingertips inward protects hands and speeds up chopping.',
        },
        howToDoIt: {
          bm: 'Lapik tisu atau tuala lembap di bawah papan potong, gunakan pisau tajam, dan potong bahagian rata sayur dahulu supaya stabil.',
          en: 'Place a damp cloth under your board, halve round veggies flat-side down, and tuck fingertips safely.',
        },
      },
      {
        id: 'kc-odor-grease',
        title: { bm: 'Hilang Bau Hanyir Ikan, Bawang & Sinki Berminyak', en: 'Erase Fish Smells, Garlic Hands & Grease' },
        whyItWorks: {
          bm: 'Asid semula jadi dan tepung gandum mengikat minyak hanyir tanpa bahan kimia keras yang tidak selamat untuk keluarga.',
          en: 'Natural acid and flour lift fishy oils and kitchen odors gently without harsh chemicals.',
        },
        howToDoIt: {
          bm: 'Gaul ikan dengan tepung gandum atau air asam jawa 5 minit sebelum bilas; gosok tangan pada sudu keluli tahan karat di bawah air paip untuk hilangkan bau bawang putih.',
          en: 'Rub fish with tamarind water or flour for 5 minutes before rinsing; rub hands on stainless steel under cool water to remove garlic smell.',
        },
      },
    ],
    videos: [
      {
        id: "kv-guide-cleanup-my",
        youtubeId: "sJ_A4dvEc8Y",
        origin: "malaysia",
        format: 'short',
        title: "Cara hilangkan bau hanyir ikan,tukang masak kongsi rahsia.",
        channel: "Cerita Viral",
        durationLabel: "0:50",
        videoLang: "bm",
        whyItHelps: {
          bm: "Petua dapur Malaysia berkongsi cara mudah menghilangkan bau hanyir ikan sebelum memasak.",
          en: "Malaysian kitchen tip showing simple natural ways to remove fishy odor cleanly during prep.",
        },
        tiktokSearchQuery: "petua hilang bau hanyir ikan tip dapur malaysia",
      },
      {
        id: "kv-guide-cleanup-intl",
        youtubeId: "-YE9lzWpOBw",
        origin: "international",
        format: 'short',
        title: "Clean As You Go! CAYG! Restaurant tips for home cooks #shorts",
        channel: "Wolters World Eats",
        durationLabel: "0:36",
        videoLang: "en",
        whyItHelps: {
          bm: "Rahsia cef restoran luar negara dalam 36 saat bagaimana mengemas sambil memasak agar malam ibu bapa lebih lapang.",
          en: "36-second international restaurant secret for wiping and washing as you cook so parents actually rest.",
        },
        tiktokSearchQuery: "clean as you go kitchen hacks parents",
      },
    ],
  },
  {
    id: 'tired-parent-system',
    title: {
      bm: '7. Sistem "Malam Penat 0% Tenaga" & Masak Sekali Makan 2 Kali',
      en: '7. Zero-Energy Night Survival & Cook-Once Systems',
    },
    subtitle: {
      bm: 'Pelan sandaran sihat tanpa rasa bersalah apabila ibu bapa demam, penat kerja, atau balik lewat.',
      en: 'Guilt-free 5-minute backup meals and double-batch tricks for nights when parental energy is at zero.',
    },
    summary: {
      bm: 'Ibu bapa yang letih tidak perlukan resepi rumit. Makanan ringkas dan berkhasiat yang siap 5-10 minit jauh lebih baik daripada stres atau memesan makanan segera setiap hari.',
      en: 'Exhausted parents do not need gourmet recipes. A calm 5-minute nourishing plate beats burnout or nightly fast food every time.',
    },
    artSrc: '/media/kitchen/guide-pantry-prep.jpg',
    artAlt: {
      bm: 'Bekas lauk siap masak untuk makan malam dan bekal esok',
      en: 'Batch-cooked family meal containers for stress-free busy nights',
    },
    tips: [
      {
        id: 'tp-5min-backup',
        title: { bm: 'Formula Makan Malam 5 Minit Tanpa Rasa Bersalah', en: 'Guilt-Free 5-Minute Backup Formula' },
        whyItWorks: {
          bm: 'Gabungan protein pantas + karbohidrat sedia ada + sayur/buah mentah sudah cukup memenuhi khasiat KKM.',
          en: 'Pairing an instant protein + easy carb + zero-chop fruit or cucumber still hits balanced nutrition.',
        },
        howToDoIt: {
          bm: 'Cth: Nasi panas + telur mata/dadar kicap + timun & tomato ceri belah 4; atau roti gandum penuh + tuna yogurt + pisang.',
          en: 'Ex: Hot rice + quick omelette + sliced cucumber; or wholemeal toast + yogurt tuna + banana.',
        },
      },
      {
        id: 'tp-cook-once-morph',
        title: { bm: 'Masak Protein Berganda, Olah 2 Hidangan', en: 'Cook Protein Double, Morph Tomorrow' },
        whyItWorks: {
          bm: 'Memasak 2 kali ganda ayam panggang atau sup malam ini menghapuskan separuh kerja memasak esok pagi.',
          en: 'Cooking double chicken or broth tonight erases half of tomorrow morning lunchbox and dinner work.',
        },
        howToDoIt: {
          bm: 'Malam ini makan Ayam Air Fryer + nasi; baki ayam dicarik terus jadi inti Wrap Bekal atau Sup Makaroni 8 minit esok.',
          en: 'Serve Air-Fryer Chicken with rice tonight; shred the extra batch into 6-minute wraps or noodle soup tomorrow.',
        },
      },
      {
        id: 'tp-theme-nights',
        title: { bm: 'Putaran Tema 5 Malam (Tamat Pening "Masak Apa?")', en: '5-Night Theme Rotation (End Decision Fatigue)' },
        whyItWorks: {
          bm: 'Keletihan paling besar di dapur ialah memikirkan menu pada pukul 6 petang. Tema tetap menjimatkan tenaga otak.',
          en: 'The hardest part of dinner is deciding at 6 PM. Simple theme nights eliminate daily decision fatigue.',
        },
        howToDoIt: {
          bm: 'Isnin: Sup/Mi 1 Periuk · Selasa: Air Fryer + Sayur · Rabu: Nasi Goreng/1 Kuali · Khamis: Ikan Singgang/Bakar · Jumaat: Selamatkan Peti Sejuk.',
          en: 'Mon: 1-Pot Soup · Tue: Air Fryer + Veg · Wed: 1-Pan Stir-Fry · Thu: Fish Night · Fri: Fridge Rescue.',
        },
      },
    ],
    videos: [
      {
        id: "kv-guide-tired-my",
        youtubeId: "a01uw8DwrjU",
        origin: "malaysia",
        format: 'short',
        title: "Resepi Ayam Air Fryer Daun Ketumbar - Mudah & Sihat!",
        channel: "YurikaYulie",
        durationLabel: "0:50",
        videoLang: "bm",
        whyItHelps: {
          bm: "Idea lauk air fryer ringkas dan sihat daripada kreator Malaysia untuk malam penat tanpa berdiri lama di dapur.",
          en: "Quick, healthy Malaysian air-fryer dinner clip ideal for tired weeknights with zero stove babysitting.",
        },
        tiktokSearchQuery: "resepi cepat 10 minit ibu bekerja malaysia",
      },
      {
        id: "kv-guide-tired-intl",
        youtubeId: "8PRu1CnrEJE",
        origin: "international",
        format: 'short',
        title: "Black Bean Quesadillas, Pantry Hero 🌮 #shorts",
        channel: "Easy Dinner Club",
        durationLabel: "0:48",
        videoLang: "en",
        whyItHelps: {
          bm: "Idea pantas 48 saat dari luar negara menggunakan stok pantri menjadi makan malam hangat yang digemari anak.",
          en: "48-second international pantry-hero dinner idea turning shelf staples into a warm meal fast.",
        },
        tiktokSearchQuery: "5 minute lazy healthy family dinner pantry",
      },
    ],
  },
  {
    id: 'cooking-basics',
    title: {
      bm: '8. Asas Memasak Harian & Kawalan Api Untuk Ibu Bapa Baru',
      en: '8. Everyday Cooking Basics & Heat Control for Beginners',
    },
    subtitle: {
      bm: 'Panduan asas tanpa istilah rumit supaya sesiapa pun boleh memasak makanan rumah yang menjadi.',
      en: 'Friendly, jargon-free cooking fundamentals so any parent can cook confident home meals from scratch.',
    },
    summary: {
      bm: 'Tidak pernah lewat belajar memasak untuk keluarga. Kuasai tiga asas ini: kawalan api, masa masak bahan utama, dan ujian rasa 3 langkah.',
      en: 'It is never too late to learn home cooking for your family. Master heat control, core cook times, and the 3-step taste check.',
    },
    artSrc: '/media/kitchen/guide-flavor.jpg',
    artAlt: {
      bm: 'Bahan masakan asas segar untuk panduan memasak di rumah',
      en: 'Fresh everyday staples for beginner home cooking confidence',
    },
    tips: [
      {
        id: 'cb-heat-control',
        title: { bm: 'Kenali 3 Tahap Api & Jangan Penuhkan Kuali', en: 'Master 3 Heat Levels & Avoid Crowding' },
        whyItWorks: {
          bm: 'Bawang putih hangus menjadi pahit pada api besar, manakala kuali terlalu penuh menjadikan ayam rebus lembik dan tidak garing.',
          en: 'High heat scorches garlic bitter, while an overcrowded pan steams meat gray instead of browning it.',
        },
        howToDoIt: {
          bm: 'Tumis bawang pada api sederhana-perlahan, kuatkan api seketika bila sayur berdaun masuk supaya kekal hijau rangup, dan masak ayam dalam ruang lapang.',
          en: 'Saute aromatics on medium-low, bump heat briefly for crisp greens, and give protein room to sear.',
        },
      },
      {
        id: 'cb-cook-times',
        title: { bm: 'Panduan Masa Masak Bahan Harian', en: 'Cheat Sheet for Everyday Cook Times' },
        whyItWorks: {
          bm: 'Mengetahui masa anggaran mengelakkan sayur terlalu lembik hilang zat atau ayam masih mentah di tengah.',
          en: 'Knowing reliable cook windows prevents mushy overcooked veggies or undercooked centers.',
        },
        howToDoIt: {
          bm: 'Telur rebus: 6 min (cair) / 9 min (keras) · Brokoli/sawi kukus: 3-4 min · Isi ayam dadu: 8-10 min · Isi ikan air fryer 180C: 10-12 min.',
          en: 'Boiled eggs: 6m soft / 9m hard · Steamed broccoli: 3-4m · Diced chicken: 8-10m · Fish fillet air fryer 180C: 10-12m.',
        },
      },
      {
        id: 'cb-taste-3step',
        title: { bm: 'Uji Rasa 3 Langkah Sebelum Tambah Garam', en: '3-Step Taste Check Before Adding More Salt' },
        whyItWorks: {
          bm: 'Masakan yang rasa "kurang sesuatu" selalunya perlukan asid (limau), kehangatan (lada/halia), atau umami, bukan garam semata-mata.',
          en: 'Dishes that taste flat usually need bright acid, peppery warmth, or herbs rather than extra salt.',
        },
        howToDoIt: {
          bm: 'Rasa kuah sebelum tutup api: semak cukup masin ringan dahulu, jika masih mendatar tambah perahan limau, secubit lada sulah, atau daun sup.',
          en: 'Taste before serving: check gentle salt first, then brighten with lime, white pepper, or fresh herbs.',
        },
      },
    ],
    videos: [
      {
        id: "kv-guide-basics-my",
        youtubeId: "nwqTHrBk-Is",
        origin: "malaysia",
        title: "Tip Memasak untuk Beginner",
        channel: "ML Studios",
        durationLabel: "3:35",
        videoLang: "bm",
        whyItHelps: {
          bm: "Perkongsian santai ML Studios (Malaysia) tentang tip asas memasak untuk pemula supaya yakin di dapur.",
          en: "Friendly Malaysian guide by ML Studios covering core kitchen fundamentals for beginner home cooks.",
        },
        tiktokSearchQuery: "tip asas belajar memasak untuk pemula malaysia",
      },
      {
        id: "kv-guide-basics-intl",
        youtubeId: "MklKZjL4ZJU",
        origin: "international",
        format: 'short',
        title: "Garlic Burnout? Keep Your Aromatics Perfect!",
        channel: "Clever Cookware Corner",
        durationLabel: "0:15",
        videoLang: "en",
        whyItHelps: {
          bm: "Tip kilat 15 saat dari luar negara mengawal api semasa menumis bawang putih supaya wangi dan tidak hangus.",
          en: "15-second international heat-control tip so sauteed garlic stays sweet and aromatic, never burnt.",
        },
        tiktokSearchQuery: "beginner cooking tips heat control garlic",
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

export const STORAGE_FRESHNESS_GUIDES: StorageFreshnessItem[] = [
  {
    id: 'sf-leafy',
    category: { bm: 'Sayur Berdaun & Ulam', en: 'Leafy Greens & Herbs' },
    items: { bm: 'Sawi, bayam, salad, daun sup, daun bawang, daun limau purut', en: 'Choy sum, spinach, lettuce, celery leaf, spring onions, kaffir lime' },
    method: {
      bm: 'Basuh bersih, keringkan betul-betul, kemudian simpan dalam bekas kedap udara beralas tisu dapur kering (tukar tisu jika lembap).',
      en: 'Wash, spin or pat thoroughly dry, then store in an airtight box lined with dry paper towels (swap towel if damp).',
    },
    shelfLife: { bm: '7-12 hari rangup', en: '7-12 days crisp' },
    safetyTip: {
      bm: 'Kelembapan berlebihan punca sayur cepat lembik berlendir; jangan simpan bersama buah epal/pisang yang membebaskan gas etilena.',
      en: 'Trapped moisture causes slimy rot; keep separate from ethylene-releasing apples and bananas.',
    },
  },
  {
    id: 'sf-aromatics',
    category: { bm: 'Halia, Serai, Lengkuas & Cili', en: 'Ginger, Lemongrass & Chillies' },
    items: { bm: 'Halia, kunyit hidup, serai, lengkuas, cili padi/merah', en: 'Ginger, fresh turmeric, lemongrass, galangal, chillies' },
    method: {
      bm: 'Rendam serai/halia bersih dalam bekas air bertutup di peti sejuk (tukar air seminggu sekali), atau hiris dan bekukan terus dalam beg zip.',
      en: 'Submerge cleaned ginger/lemongrass in a lidded water jar in the fridge (change water weekly), or slice and freeze flat.',
    },
    shelfLife: { bm: '3-4 minggu (chiller) / 3 bulan (beku)', en: '3-4 weeks chilled / 3 months frozen' },
    safetyTip: {
      bm: 'Buang tangkai cili dan letak seulas bawang putih di dalam bekas beralas tisu untuk melambatkan kulat.',
      en: 'Remove chilli stems and store dry on paper towel with one peeled garlic clove to slow spoilage.',
    },
  },
  {
    id: 'sf-protein',
    category: { bm: 'Ayam, Ikan & Daging Segar', en: 'Fresh Chicken, Fish & Meat' },
    items: { bm: 'Isi ayam, ikan kembung/siakap, udang, daging hiris', en: 'Chicken cuts, mackerel/sea bass, prawns, sliced beef' },
    method: {
      bm: 'Bersihkan sebaik pulang dari pasar, bahagi terus mengikut saiz 1 kali masak (250-350g), leperkan dalam bekas/beg, dan tulis tarikh.',
      en: 'Clean right after shopping, portion into single-meal packs (250-350g), press flat, and label the date.',
    },
    shelfLife: { bm: '1-2 hari (chiller) / 2-3 bulan (beku)', en: '1-2 days fridge / 2-3 months freezer' },
    safetyTip: {
      bm: 'Jangan pernah bekukan semula daging mentah yang sudah dinyahbeku sepenuhnya; bahagi pek kecil mengelakkan pembaziran.',
      en: 'Never refreeze fully thawed raw meat; small meal-sized packs prevent waste and speed thawing.',
    },
  },
  {
    id: 'sf-defrost',
    category: { bm: 'Teknik Nyahbeku Selamat', en: 'Safe Defrosting Rules' },
    items: { bm: 'Semua lauk beku, pes kisar, dan stok bubur bayi', en: 'All frozen proteins, blended pastes, and baby puree cubes' },
    method: {
      bm: 'Pindahkan lauk dari freezer ke rak bawah peti sejuk malam sebelumnya. Jika terdesak, rendam pek bertutup rapat dalam mangkuk air paip sejuk (tukar air setiap 30 minit).',
      en: 'Move frozen packs to the bottom fridge shelf the night before. In a hurry, submerge sealed pack in cold tap water, refreshing every 30 min.',
    },
    shelfLife: { bm: 'Masak dalam 24 jam selepas cair', en: 'Cook within 24 hours of thawing' },
    safetyTip: {
      bm: 'Elakkan meninggalkan ayam/ikan beku di atas kaunter suhu bilik melebihi 2 jam kerana bakteria membiak pantas pada suhu 5-60C.',
      en: 'Never leave frozen meat thawing on the counter over 2 hours; bacteria multiply rapidly between 5-60C.',
    },
  },
  {
    id: 'sf-leftovers',
    category: { bm: 'Baki Lauk, Nasi & Bekal Selamat', en: 'Leftovers & Lunchbox Food Safety' },
    items: { bm: 'Nasi masak, sup, lauk berkuah, bekal sekolah', en: 'Cooked rice, soups, stews, school lunchboxes' },
    method: {
      bm: 'Sejukkan makanan panas dalam bekas leper cetek dan masukkan ke peti sejuk dalam tempoh 2 jam (1 jam jika cuaca panas).',
      en: 'Cool hot food in shallow containers and refrigerate within 2 hours (1 hour in hot weather).',
    },
    shelfLife: { bm: '2-3 hari (chiller) / panaskan sekali sahaja', en: '2-3 days chilled / reheat once only' },
    safetyTip: {
      bm: 'Nasi sejuk mesti disimpan di peti sejuk (bukan dibiar semalaman di luar) untuk mengelakkan keracunan bakteria Bacillus cereus.',
      en: 'Always refrigerate leftover rice promptly rather than leaving it out overnight to prevent Bacillus cereus.',
    },
  },
  {
    id: 'sf-dry-fridge',
    category: { bm: 'Makanan Bayi Kiub & Santan Baki', en: 'Baby Puree Cubes & Leftover Coconut Milk' },
    items: { bm: 'Puri keledek/labu, stok ayam tanpa garam, baki santan kotak', en: 'Sweet potato/pumpkin cubes, unsalted broth, leftover coconut milk' },
    method: {
      bm: 'Bekukan dalam dulang kiub ais silikon bertutup, kemudian pindahkan kiub beku ke beg zip berlabel tarikh dan bahan.',
      en: 'Freeze in covered silicone ice-cube trays, then pop frozen cubes into dated freezer bags.',
    },
    shelfLife: { bm: '1-2 bulan dalam freezer', en: '1-2 months frozen' },
    safetyTip: {
      bm: 'Panaskan kiub bayi hingga benar-benar berwap, kacau rata elak bahagian panas tersembunyi, dan uji suhu sebelum suap.',
      en: 'Reheat baby cubes until piping hot, stir thoroughly to eliminate hot spots, and cool to warm before serving.',
    },
  },
];

export const WEEKLY_MEAL_PLAN_TEMPLATE: WeeklyMealPlanDay[] = [
  {
    id: 'mp-mon',
    day: { bm: 'Isnin', en: 'Monday' },
    theme: { bm: '1 Periuk Sup & Hangat', en: '1-Pot Comfort Soup' },
    breakfast: { bm: 'Oat semalaman pisang mentega kacang + buah potong', en: 'Banana peanut-butter overnight oats + fresh fruit' },
    dinner: { bm: 'Sup Ayam Rempah Periuk Nasi + nasi putih + sawi celur', en: 'Rice Cooker Spiced Chicken Soup + steamed rice + greens' },
    nextDayBekal: { bm: 'Asingkan sedikit isi ayam & kuah sup untuk mi sup ringkas esok pagi.', en: 'Set aside extra chicken & broth for fast morning noodle soup.' },
    linkedRecipeId: 'adult-rice-cooker-spiced-chicken-soup',
  },
  {
    id: 'mp-tue',
    day: { bm: 'Selasa', en: 'Tuesday' },
    theme: { bm: 'Air Fryer Pantas & Segar', en: 'Fast Air-Fryer Night' },
    breakfast: { bm: 'Roti bakar pisang kayu manis + telur rebus prep Ahad', en: 'Cinnamon banana toast + Sunday boiled eggs' },
    dinner: { bm: 'Ayam Madu Limau Air Fryer (masak 2x) + brokoli kukus', en: 'Air-Fryer Honey Lime Chicken (double batch) + steamed broccoli' },
    nextDayBekal: { bm: 'Carik baki ayam air fryer terus masuk wrap tortilla + timun untuk bekal Rabu.', en: 'Shred extra air-fryer chicken straight into Wednesday lunchbox wraps.' },
    linkedRecipeId: 'middle-airfryer-honey-lime-chicken',
  },
  {
    id: 'mp-wed',
    day: { bm: 'Rabu', en: 'Wednesday' },
    theme: { bm: '1 Kuali Penuh Sayur', en: '1-Pan Colorful Stir-Fry' },
    breakfast: { bm: 'Sandwic telur yogurt (guna baki telur rebus) + oren', en: 'Yogurt egg salad sandwich + orange slices' },
    dinner: { bm: 'Ayam Paprik Ringkas 1 Kuali (guna pes kisar Ahad) + nasi panas', en: '1-Pan Healthy Chicken Paprik (using weekend paste) + rice' },
    nextDayBekal: { bm: 'Bungkus lebihan nasi dan paprik sedikit untuk bekalan kerja ibu bapa.', en: 'Pack leftover paprik and rice as an easy parent work lunch.' },
    linkedRecipeId: 'middle-onepan-chicken-paprik',
  },
  {
    id: 'mp-thu',
    day: { bm: 'Khamis', en: 'Thursday' },
    theme: { bm: 'Malam Ikan & Omega-3', en: 'Omega-3 Fish Night' },
    breakfast: { bm: 'Smoothie kurma pisang oat 5 minit', en: '5-minute date, banana & oat smoothie' },
    dinner: { bm: 'Ikan Singgang Kunyit + telur dadar + ulam timun', en: 'Turmeric Fish Singgang + quick omelette + crunchy cucumber' },
    nextDayBekal: { bm: 'Mufin telur brokoli bakar 15 minit atau roti bakar telur hancur.', en: 'Quick broccoli egg muffins or scrambled egg wholemeal toast.' },
    linkedRecipeId: 'early-turmeric-fish-singgang',
  },
  {
    id: 'mp-fri',
    day: { bm: 'Jumaat', en: 'Friday' },
    theme: { bm: 'Selamatkan Peti Sejuk (Sifar Bazir)', en: 'Zero-Waste Fridge Rescue' },
    breakfast: { bm: 'Lempeng oat pisang lembut tanpa gula', en: 'Soft no-sugar banana oat pancakes' },
    dinner: { bm: 'Nasi Goreng Telur Sayur (kosongkan semua baki sayur minggu ini)', en: 'Veggie Egg Fried Rice (clearing every leftover veggie from the week)' },
    nextDayBekal: { bm: 'Hujung minggu: semak senarai pantri dan prep 1 jam untuk minggu depan.', en: 'Weekend reset: check pantry list and run the 1-hour prep loop.' },
    linkedRecipeId: 'toddler-veggie-egg-fried-rice',
  },
];

export const PANTRY_CHECKLIST_VIDEOS: KitchenVideoRef[] = [
  {
    id: "kv-pantry-checklist-my",
    youtubeId: "z36LzhmTcZk",
    origin: "malaysia",
    format: 'short',
    title: "Bajet RM50 Boleh Beli Barang Dapur Apa?",
    channel: "Direct Lending",
    durationLabel: "0:59",
    videoLang: "bm",
    whyItHelps: {
      bm: "Panduan bajet Malaysia menunjukkan cara memilih barang dapur asas yang berkhasiat dan jimat poket keluarga.",
      en: "Malaysian budget grocery guide showing smart essential pantry picks that stretch family rings.",
    },
    tiktokSearchQuery: "barang dapur asas jimat bajet malaysia",
  },
  {
    id: "kv-pantry-checklist-intl",
    youtubeId: "ZW9f3rYKoIY",
    origin: "international",
    title: "PANTRY ESSENTIALS » + printable grocery shopping list",
    channel: "Pick Up Limes",
    durationLabel: "8:33",
    videoLang: "en",
    whyItHelps: {
      bm: "Panduan antarabangsa (100% berasaskan tumbuhan) menyusun stok kering sihat di rumah agar mudah masak setiap hari.",
      en: "International plant-based guide to stocking versatile healthy pantry staples on a calm budget.",
    },
    tiktokSearchQuery: "healthy pantry essentials budget family",
  },
];

export const WEEKEND_PREP_VIDEOS: KitchenVideoRef[] = [
  {
    id: "kv-pantry-weekend-my",
    youtubeId: "_ZMRWTvs5Xg",
    origin: "malaysia",
    title: "Tips Pes Kisar tahan lama, sempena Ramadan.",
    channel: "Che Nom",
    durationLabel: "8:03",
    videoLang: "bm",
    whyItHelps: {
      bm: "Panduan Che Nom menyimpan pes bawang dan cili kisar tahan lama untuk menjimatkan masa memasak harian.",
      en: "Trusted Malaysian guide by Che Nom to keeping blended onion and chilli pastes fresh for weeks.",
    },
    tiktokSearchQuery: "prep pes bawang cili frozen tahan lama che nom",
  },
  {
    id: "kv-pantry-weekend-intl",
    youtubeId: "Q08mDrirEPg",
    origin: "international",
    title: "1-HOUR HIGH PROTEIN MEAL PREP | super easy, healthy meals for the week (macro friendly)!",
    channel: "Feelin' Fab With Kayla",
    durationLabel: "16:33",
    videoLang: "en",
    whyItHelps: {
      bm: "Tunjuk rentak penyediaan 1 jam hujung minggu dari luar negara supaya protein dan sayur siap untuk seminggu.",
      en: "Realistic 1-hour international weekend prep workflow for balanced protein-first family weeks.",
    },
    tiktokSearchQuery: "1 hour healthy family meal prep week",
  },
];

export const STORAGE_FRESHNESS_VIDEOS: KitchenVideoRef[] = [
  {
    id: "kv-pantry-storage-my",
    youtubeId: "SPXcLw8b_0M",
    origin: "malaysia",
    title: "TIPS SIMPAN SAYUR AGAR TAHAN BERMINGGU BERBULAN | Tips to store vegetables to stay fresh longer",
    channel: "Limau Nipis",
    durationLabel: "4:27",
    videoLang: "bm",
    whyItHelps: {
      bm: "Panduan dapur Malaysia oleh Limau Nipis cara menyimpan sawi, cili, halia, dan sayur supaya tahan berminggu.",
      en: "Practical Malaysian guide by Limau Nipis to storing greens, chillies, and produce fresh for weeks.",
    },
    tiktokSearchQuery: "cara simpan sayur tahan lama peti sejuk malaysia",
  },
  {
    id: "kv-pantry-storage-intl",
    youtubeId: "f9Q-DBI6k60",
    origin: "international",
    format: 'short',
    title: "DO THESE TIPS TO KEEP YOUR VEGETABLES FRESH LONGER!! #shorts #tips",
    channel: "Delish Tube",
    durationLabel: "0:54",
    videoLang: "en",
    whyItHelps: {
      bm: "Klip 54 saat dari luar negara menunjukkan teknik simpan sayur yang menjimatkan duit pasar setiap bulan.",
      en: "54-second international visual produce-storage checklist that stretches your weekly grocery budget.",
    },
    tiktokSearchQuery: "keep vegetables fresh longer fridge hacks",
  },
];

export const MEAL_PLAN_VIDEOS: KitchenVideoRef[] = [
  {
    id: "kv-pantry-mealplan-my",
    youtubeId: "-t_TFerai_k",
    origin: "malaysia",
    title: "SET BEKAL SEMINGGU, STOK MAKANAN, MEAL PREP, MASAKAN HARIAN FROZEN, FOOD PREP",
    channel: "dapurkecilmungil lidya",
    durationLabel: "7:27",
    videoLang: "bm",
    whyItHelps: {
      bm: "Contoh praktikal food prep dan penyusunan stok bekal serta lauk seminggu ala dapur Malaysia.",
      en: "Practical Malaysian weekly food prep and lunchbox stocking system to save weekday evenings.",
    },
    tiktokSearchQuery: "meal prep stok makanan seminggu malaysia",
  },
  {
    id: "kv-pantry-mealplan-intl",
    youtubeId: "LMwDlnbS9xs",
    origin: "international",
    title: "5 Tips to Make Meal Planning EASY (that you can actually stick to! 😉)",
    channel: "Angela Braniff",
    durationLabel: "17 min",
    videoLang: "en",
    whyItHelps: {
      bm: "5 strategi luar negara merancang menu mingguan keluarga yang realistik dan mudah dikekalkan ibu bapa sibuk.",
      en: "5 realistic international family meal-planning tips parents can actually stick to every week.",
    },
    tiktokSearchQuery: "weekly family meal planning tips busy parents",
  },
];

export const INGREDIENT_SWAPS_VIDEOS: KitchenVideoRef[] = [
  {
    id: "kv-pantry-swaps-my",
    youtubeId: "fM5HrsOZ6IY",
    origin: "malaysia",
    format: 'short',
    title: "Nasi lemak versi sihat sedap 😋 X santan X minyak",
    channel: "Water Mummy",
    durationLabel: "0:30",
    videoLang: "bm",
    whyItHelps: {
      bm: "Klip pantas kreator Malaysia menunjukkan contoh pertukaran sihat memasak hidangan tempatan tanpa santan pekat dan minyak.",
      en: "Fast Malaysian clip demonstrating a lighter healthy local dish swap without heavy coconut milk or oil.",
    },
    tiktokSearchQuery: "tip ganti bahan masakan sihat tanpa santan malaysia",
  },
  {
    id: "kv-pantry-swaps-intl",
    youtubeId: "o0Wy2kQ3J0Y",
    origin: "international",
    title: "37 MUST-KNOW Ingredient Substitutions - What To Use When You're OUT!",
    channel: "Melissa K. Norris - Modern Homesteading",
    durationLabel: "5:00",
    videoLang: "en",
    whyItHelps: {
      bm: "Rujukan lengkap 37 ganti bahan dapur dari luar negara apabila bahan habis di tengah memasak.",
      en: "Comprehensive 37-swap international kitchen reference so missing one ingredient never derails dinner.",
    },
    tiktokSearchQuery: "kitchen ingredient substitutions baking cooking tips",
  },
];

export const PANTRY_PREP_VIDEOS: KitchenVideoRef[] = [
  ...WEEKEND_PREP_VIDEOS,
  ...PANTRY_CHECKLIST_VIDEOS,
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
    food: { bm: 'Sosej Ayam & Bebola Ikan', en: 'Halal Chicken Sausages & Fishballs' },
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

export const SAFETY_RULES_VIDEOS: KitchenVideoRef[] = [
  {
    id: "kv-safety-rules-my",
    youtubeId: "x4eLy8CEjRc",
    origin: "malaysia",
    format: 'short',
    title: "Idea Menu Bayi 6 Bulan 👼🏻 #shorts #cutebaby  #auffamily",
    channel: "Auf Family",
    durationLabel: "0:50",
    videoLang: "bm",
    whyItHelps: {
      bm: "Perkongsian ibu bapa Malaysia mengenai penyediaan menu bayi 6 bulan pertama yang bersih dan selamat.",
      en: "Malaysian family clip sharing clean, safe first-food meal ideas for 6-month babies.",
    },
    tiktokSearchQuery: "makanan bayi 6 bulan pertama selamat malaysia",
  },
  {
    id: "kv-safety-rules-intl",
    youtubeId: "0uvIYRJJW7E",
    origin: "international",
    format: 'short',
    title: "Starting Solids? 5 Hard Food Safety Rules Under 12 Months (AAP) #shorts",
    channel: "MaternalGuide",
    durationLabel: "0:40",
    videoLang: "en",
    whyItHelps: {
      bm: "Ringkasan pantas 40 saat luar negara mengenai 5 peraturan keselamatan makanan wajib untuk bayi bawah 12 bulan.",
      en: "40-second international checklist of the 5 non-negotiable food safety rules under 12 months.",
    },
    tiktokSearchQuery: "starting solids 5 food safety rules baby",
  },
];

export const CHOKING_CUT_VIDEOS: KitchenVideoRef[] = [
  {
    id: "kv-safety-choking-my",
    youtubeId: "3xnnjJSCnQg",
    origin: "malaysia",
    format: 'short',
    title: "Rawatan Kecemasan Tercekik Untuk Kanak-kanak",
    channel: "Official APM",
    durationLabel: "0:40",
    videoLang: "bm",
    whyItHelps: {
      bm: "Panduan rasmi Angkatan Pertahanan Awam Malaysia (APM) menunjukkan langkah rawatan kecemasan kanak-kanak tercekik.",
      en: "Official Malaysian Civil Defence Force (APM) clip demonstrating emergency choking first aid for children.",
    },
    tiktokSearchQuery: "pertolongan cemas kanak kanak tercekik apm malaysia",
  },
  {
    id: "kv-safety-choking-intl",
    youtubeId: "KwGB7ZBINK4",
    origin: "international",
    format: 'short',
    title: "How to Cut Grapes  For Your Little One🍇",
    channel: "Well Bebe",
    durationLabel: "0:13",
    videoLang: "en",
    whyItHelps: {
      bm: "Demonstrasi visual 13 saat dari luar negara memotong anggur belah empat memanjang dengan selamat untuk anak kecil.",
      en: "13-second international visual demonstration of safe lengthwise quartering for grapes.",
    },
    tiktokSearchQuery: "how to cut grapes safely toddlers choking",
  },
];

export const PLATE_PROPORTION_VIDEOS: KitchenVideoRef[] = [
  {
    id: "kv-safety-plate-my",
    youtubeId: "cGFdHj-yQy8",
    origin: "malaysia",
    title: "Suku Suku Separuh",
    channel: "Kementerian Kesihatan Malaysia",
    durationLabel: "2:16",
    videoLang: "bm",
    whyItHelps: {
      bm: "Video rasmi Kementerian Kesihatan Malaysia menerangkan Pinggan Sihat Malaysia Suku-Suku Separuh.",
      en: "Official Ministry of Health Malaysia video explaining the Suku-Suku Separuh balanced plate.",
    },
    tiktokSearchQuery: "suku suku separuh kkm pinggan sihat malaysia",
  },
  {
    id: "kv-safety-plate-intl",
    youtubeId: "jabRUvqXiFM",
    origin: "international",
    format: 'short',
    title: "How the 10-Second Plate Method Makes Healthy Eating Easy",
    channel: "Slim & Simple",
    durationLabel: "0:34",
    videoLang: "en",
    whyItHelps: {
      bm: "Kaedah visual 34 saat dari luar negara menyusun separuh sayur, suku protein, dan suku karbohidrat dengan mudah.",
      en: "34-second international visual plate proportion method for balanced family meals.",
    },
    tiktokSearchQuery: "balanced healthy plate method easy family",
  },
];

export const PICKY_EATER_VIDEOS: KitchenVideoRef[] = [
  {
    id: "kv-safety-picky-my",
    youtubeId: "mYTPz9KIAn0",
    origin: "malaysia",
    title: "Parents Buntu Anak Cerewet Makan?",
    channel: "Pa&Ma",
    durationLabel: "1:39",
    videoLang: "bm",
    whyItHelps: {
      bm: "Perkongsian Pa&Ma Malaysia membantu ibu bapa memahami dan menangani anak cerewet makan secara tenang.",
      en: "Malaysian parenting platform Pa&Ma guiding parents through picky-eating challenges calmly.",
    },
    tiktokSearchQuery: "cara atasi anak cerewet makan pa&ma malaysia",
  },
  {
    id: "kv-safety-picky-intl",
    youtubeId: "k2KFnQJLfm0",
    origin: "international",
    format: 'short',
    title: "Toddler Picky Eater Tips: 8 to 15 Tries, No Pressure #shorts",
    channel: "HeartNest Family",
    durationLabel: "0:36",
    videoLang: "en",
    whyItHelps: {
      bm: "Peringatan lembut 36 saat dari luar negara mengapa anak perlukan 8-15 kali pendedahan tanpa paksaan.",
      en: "36-second international calm reminder on pressure-free repeated food exposure for hesitant eaters.",
    },
    tiktokSearchQuery: "toddler picky eater tips no pressure",
  },
];

export const MEALTIME_ADAB_VIDEOS: KitchenVideoRef[] = [
  {
    id: "kv-safety-adab-my",
    youtubeId: "srPizSaWszI",
    origin: "malaysia",
    title: "Omar & Hana | Adab Makan | Lagu Kanak-Kanak Islam",
    channel: "Omar & Hana - Lagu Kanak-Kanak Islam",
    durationLabel: "5:09",
    videoLang: "bm",
    whyItHelps: {
      bm: "Lagu dan kisah ceria Omar & Hana (Malaysia) mengajar anak doa sebelum makan dan adab sunnah di meja makan.",
      en: "Beloved Malaysian Islamic kids song by Omar & Hana teaching mealtime duas and Sunnah table manners.",
    },
    tiktokSearchQuery: "omar dan hana adab makan doa sebelum makan",
  },
  {
    id: "kv-safety-adab-intl",
    youtubeId: "0NnxDKphKtk",
    origin: "international",
    format: 'short',
    title: "The Sunnah Way of Eating | Islamic Table Manners for Kids by Aafia #shorts",
    channel: "YouQaria Kids Nursery Rhymes & Islamic Cartoons",
    durationLabel: "1:06",
    videoLang: "en",
    whyItHelps: {
      bm: "Klip ringkas Bahasa Inggeris 1 minit mengajak anak mengamalkan Bismillah, tangan kanan, dan syukur di meja makan.",
      en: "Cheerful 1-minute international English clip helping kids practice Bismillah, right-hand eating, and gratitude.",
    },
    tiktokSearchQuery: "sunnah way of eating islamic table manners kids",
  },
];

export const SAFETY_NUTRITION_VIDEOS: KitchenVideoRef[] = [
  ...SAFETY_RULES_VIDEOS,
  ...CHOKING_CUT_VIDEOS,
  ...PLATE_PROPORTION_VIDEOS,
  ...PICKY_EATER_VIDEOS,
  ...MEALTIME_ADAB_VIDEOS,
];
