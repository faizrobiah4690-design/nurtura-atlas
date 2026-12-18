import type { BilingualText } from '../types/parenting';

export interface MediaVideoAsset {
  id: string;
  src: string;
  poster: string;
  alt: BilingualText;
  credit: string;
  license: string;
  sourceUrl: string;
}

export interface MediaPhotoAsset {
  id: string;
  src: string;
  alt: BilingualText;
  credit: string;
  license: string;
  sourceUrl: string;
}

export const BROLL_VIDEOS: Record<
  'hero-sanctuary' | 'newborn' | 'toddler' | 'early' | 'middle' | 'teen' | 'adult',
  MediaVideoAsset
> = {
  'hero-sanctuary': {
    id: 'broll-hero-sanctuary',
    src: '/media/broll/hero-sanctuary.mp4',
    poster: '/media/posters/hero-sanctuary.jpg',
    alt: {
      en: 'Mother and father walking hand in hand with their young child along a golden autumn park path',
      bm: 'Ibu dan ayah berjalan berpegangan tangan bersama anak kecil mereka di laluan taman musim luruh yang keemasan',
    },
    credit: 'Mixkit Stock Video',
    license: 'Mixkit Free License',
    sourceUrl: 'https://mixkit.co/free-stock-video/family-walking-in-the-park-full-shot-33729/',
  },
  newborn: {
    id: 'broll-newborn',
    src: '/media/broll/newborn.mp4',
    poster: '/media/posters/newborn.jpg',
    alt: {
      en: 'Tiny newborn fingers gently gripping a mother hand in calm warmth',
      bm: 'Jari kecil bayi baru lahir menggenggam lembut tangan ibu dalam kehangatan yang tenang',
    },
    credit: 'Mixkit Stock Video',
    license: 'Mixkit Free License',
    sourceUrl: 'https://mixkit.co/free-stock-video/a-mothers-hand-holding-her-babys-8575/',
  },
  toddler: {
    id: 'broll-toddler',
    src: '/media/broll/toddler.mp4',
    poster: '/media/posters/toddler.jpg',
    alt: {
      en: 'Father playfully lifting a smiling toddler while the mother claps beneath sunlit birch trees',
      bm: 'Ayah mengangkat anak kecil yang tersenyum mesra sambil ibu bertepuk tangan di bawah pepohon bercahaya matahari',
    },
    credit: 'Mixkit Stock Video',
    license: 'Mixkit Free License',
    sourceUrl: 'https://mixkit.co/free-stock-video/parents-playing-with-their-little-son-in-the-park-33784/',
  },
  early: {
    id: 'broll-early',
    src: '/media/broll/early.mp4',
    poster: '/media/posters/early.jpg',
    alt: {
      en: 'Father and young son sitting close together reading a storybook on a bright bed',
      bm: 'Ayah dan anak lelaki duduk rapat membaca buku cerita bersama di atas katil yang terang',
    },
    credit: 'Mixkit Stock Video',
    license: 'Mixkit Free License',
    sourceUrl: 'https://mixkit.co/free-stock-video/father-and-son-reading-a-book-together-4542/',
  },
  middle: {
    id: 'broll-middle',
    src: '/media/broll/middle.mp4',
    poster: '/media/posters/middle.jpg',
    alt: {
      en: 'Youth reading quietly in a sunlit green park on a wooden bench',
      bm: 'Anak membaca dengan tenang di taman hijau yang disinari matahari di atas bangku kayu',
    },
    credit: 'Mixkit Stock Video',
    license: 'Mixkit Free License',
    sourceUrl: 'https://mixkit.co/free-stock-video/girl-reading-a-book-in-nature-4897/',
  },
  teen: {
    id: 'broll-teen',
    src: '/media/broll/teen.mp4',
    poster: '/media/posters/teen.jpg',
    alt: {
      en: 'Teenager turning the pages of a study book at a calm desk in front of bookshelves',
      bm: 'Remaja menyelak halaman buku pelajaran di meja belajar yang tenang di hadapan rak buku',
    },
    credit: 'Mixkit Stock Video',
    license: 'Mixkit Free License',
    sourceUrl: 'https://mixkit.co/free-stock-video/a-young-student-turns-the-page-of-a-book-and-50128/',
  },
  adult: {
    id: 'broll-adult',
    src: '/media/broll/adult.mp4',
    poster: '/media/posters/adult.jpg',
    alt: {
      en: 'Family gathered peacefully beneath a wide tree overlooking calm golden water at sunset',
      bm: 'Keluarga berkumpul dengan damai di bawah pohon rendang menghadap air keemasan ketika matahari terbenam',
    },
    credit: 'Mixkit Stock Video',
    license: 'Mixkit Free License',
    sourceUrl: 'https://mixkit.co/free-stock-video/a-family-at-the-sunset-on-the-seashore-26716/',
  },
};

export const EDITORIAL_PHOTOS: Record<
  | 'science'
  | 'practice'
  | 'islamic'
  | 'abi'
  | 'ummi'
  | 'studio'
  | 'newborn'
  | 'toddler'
  | 'early'
  | 'middle'
  | 'teen'
  | 'adult',
  MediaPhotoAsset
> = {
  science: {
    id: 'photo-science',
    src: '/media/photos/science.jpg',
    alt: {
      en: 'Father and young son leaning in together with magnifying glasses to examine natural rocks',
      bm: 'Ayah dan anak lelaki menunduk bersama menggunakan kanta pembesar untuk memerhati batu semula jadi',
    },
    credit: 'Web_Anna via Openverse',
    license: 'CC BY-SA 2.0',
    sourceUrl: 'https://www.flickr.com/photos/15576835@N00/3607697571',
  },
  practice: {
    id: 'photo-practice',
    src: '/media/photos/practice.jpg',
    alt: {
      en: 'Young child hands holding an open illustrated picture book on warm linen bedding',
      bm: 'Tangan anak kecil memegang buku bergambar yang terbuka di atas cadar yang hangat',
    },
    credit: 'kenwall via Openverse',
    license: 'CC BY-SA 2.0',
    sourceUrl: 'https://www.flickr.com/photos/14879802@N07/16504453862',
  },
  islamic: {
    id: 'photo-islamic',
    src: '/media/photos/islamic.jpg',
    alt: {
      en: 'Warm glowing glass oil lantern casting soft evening light in a quiet sanctuary',
      bm: 'Lentera minyak kaca yang menyala hangat memancarkan cahaya senja lembut di ruang yang tenang',
    },
    credit: 'Mixkit Stock Video Frame',
    license: 'Mixkit Free License',
    sourceUrl: 'https://mixkit.co/free-stock-video/oil-lantern-on-a-cafe-table-22166/',
  },
  abi: {
    id: 'photo-abi',
    src: '/media/photos/abi.jpg',
    alt: {
      en: 'Father kneeling patiently beside his young child to play with a wooden abacus toy',
      bm: 'Ayah berlutut dengan sabar di sisi anak kecil untuk bermain bersama abakus kayu',
    },
    credit: 'Mixkit Stock Video Frame',
    license: 'Mixkit Free License',
    sourceUrl: 'https://mixkit.co/free-stock-video/father-and-son-with-a-didactic-toy-4553/',
  },
  ummi: {
    id: 'photo-ummi',
    src: '/media/photos/ummi.jpg',
    alt: {
      en: 'Mother gently cradling and soothing her infant against soft morning window light',
      bm: 'Ibu mendakap dan menenangkan bayinya dengan lembut berlatarbelakangkan cahaya tingkap pagi',
    },
    credit: 'Mixkit Stock Video Frame',
    license: 'Mixkit Free License',
    sourceUrl: 'https://mixkit.co/free-stock-video/loving-mother-holding-and-lulling-her-baby-49970/',
  },
  studio: {
    id: 'photo-studio',
    src: '/media/photos/studio.jpg',
    alt: {
      en: 'Warm amber tea poured slowly into a clear glass cup for a quiet mindful pause',
      bm: 'Teh perang hangat dituang perlahan ke dalam cawan kaca jernih untuk detik jeda yang tenang',
    },
    credit: 'Mixkit Stock Video Frame',
    license: 'Mixkit Free License',
    sourceUrl: 'https://mixkit.co/free-stock-video/pouring-tea-in-a-glass-cup-9267/',
  },
  newborn: {
    id: 'photo-newborn',
    src: '/media/photos/newborn.jpg',
    alt: {
      en: 'Close-up of a newborn infant hand holding onto a parent finger in quiet trust',
      bm: 'Pandangan dekat tangan bayi baru lahir menggenggam jari ibu atau ayah penuh kepercayaan',
    },
    credit: 'Mixkit Stock Video Frame',
    license: 'Mixkit Free License',
    sourceUrl: 'https://mixkit.co/free-stock-video/a-mothers-hand-holding-her-babys-8575/',
  },
  toddler: {
    id: 'photo-toddler',
    src: '/media/photos/toddler.jpg',
    alt: {
      en: 'Mother joyfully lifting her laughing toddler inside a warm sunlit bedroom',
      bm: 'Ibu mengangkat anak kecilnya yang ketawa riang di dalam bilik tidur yang cerah',
    },
    credit: 'Mixkit Stock Video Frame',
    license: 'Mixkit Free License',
    sourceUrl: 'https://mixkit.co/free-stock-video/mother-and-son-playing-in-their-room-49944/',
  },
  early: {
    id: 'photo-early',
    src: '/media/photos/early.jpg',
    alt: {
      en: 'Young child absorbed in reading an illustrated storybook on a soft home rug',
      bm: 'Anak kecil khusyuk membaca buku cerita bergambar di atas permaidani lembut di rumah',
    },
    credit: 'Widad.sirkhotte via Openverse',
    license: 'CC BY 4.0',
    sourceUrl: 'https://commons.wikimedia.org/w/index.php?curid=81801599',
  },
  middle: {
    id: 'photo-middle',
    src: '/media/photos/middle.jpg',
    alt: {
      en: 'Sunlit green forest pathway inviting outdoor exploration and calm reflection',
      bm: 'Laluan hutan hijau yang disinari cahaya matahari mengundang penerokaan luar dan renungan tenang',
    },
    credit: 'Mixkit Stock Video Frame',
    license: 'Mixkit Free License',
    sourceUrl:
      'https://mixkit.co/free-stock-video/the-camera-slowly-slides-into-the-tranquil-forest-on-a-50847/',
  },
  teen: {
    id: 'photo-teen',
    src: '/media/photos/teen.jpg',
    alt: {
      en: 'Teenager sketching calmly at a wooden desk surrounded by potted houseplants',
      bm: 'Remaja melakar dengan tenang di meja kayu yang dikelilingi tumbuhan hijau dalam rumah',
    },
    credit: 'Mixkit Stock Video Frame',
    license: 'Mixkit Free License',
    sourceUrl: 'https://mixkit.co/free-stock-video/teenager-drawing-in-a-sketchbook-47164/',
  },
  adult: {
    id: 'photo-adult',
    src: '/media/photos/adult.jpg',
    alt: {
      en: 'Silhouette of a young adult lifting a glowing lantern against a calm twilight horizon',
      bm: 'Bayangan anak muda mengangkat lentera bercahaya di hadapan ufuk senja yang tenang',
    },
    credit: 'Mixkit Stock Video Frame',
    license: 'Mixkit Free License',
    sourceUrl:
      'https://mixkit.co/free-stock-video/silhouette-of-a-boy-holding-a-lantern-in-the-countryside-46276/',
  },
};

export const MEDIA_CREDITS_LINE: BilingualText = {
  en: 'Motion loops and editorial photography curated under free-to-use licenses from Mixkit and Openverse creators (Web_Anna, kenwall, Widad.sirkhotte).',
  bm: 'Klip video dan fotografi editorial dikurasi di bawah lesen bebas guna daripada pencipta Mixkit dan Openverse (Web_Anna, kenwall, Widad.sirkhotte).',
};
