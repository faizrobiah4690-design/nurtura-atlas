import type { AtlasShort } from '../../types/parenting';

export function getYouTubeShortsUrl(youtubeId: string): string {
  return `https://www.youtube.com/shorts/${youtubeId}`;
}

export function getShortsEmbedUrl(youtubeId: string): string {
  return `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
}

export const ATLAS_SHORTS: AtlasShort[] = [
  {
    id: 'short-flip-your-lid',
    youtubeId: 'L7r87f1F9Pg',
    pillar: 'science',
    title: 'Therapy Tips | Why You React Big to Small Things (Flip Your Lid)',
    channel: 'WellPower Mental Health',
    durationLabel: '1:29',
    videoLang: 'en',
    hook: {
      en: 'Why small moments trigger huge reactions inside your brain.',
      bm: 'Kenapa perkara kecil boleh meletupkan emosi besar dalam otak kita.',
    },
    exploreLabel: {
      en: 'Open Brain State Lab',
      bm: 'Buka Makmal Keadaan Otak',
    },
    target: { kind: 'studio', tab: 'brain' },
  },
  {
    id: 'short-tantrum-calm',
    youtubeId: 'X-_bzBwQ2K0',
    pillar: 'practice',
    title: 'For young kids, parents help do the work their brains can’t yet do on their own.',
    channel: 'Child Mind Institute',
    durationLabel: '0:38',
    videoLang: 'en',
    hook: {
      en: 'Young kids borrow your calm brain before they build their own.',
      bm: 'Anak kecil meminjam ketenangan otak kita sebelum mampu mengawal sendiri.',
    },
    exploreLabel: {
      en: 'Open the tantrum guide',
      bm: 'Buka panduan amukan',
    },
    target: { kind: 'playbook', playbookId: 'tantrums-meltdowns' },
  },
  {
    id: 'short-repair-after-yelling',
    youtubeId: 'Gh2IVkK2FYM',
    pillar: 'practice',
    title: 'Why parents yell and how to repair it afterwards',
    channel: 'New Parenting Toolkit',
    durationLabel: '0:50',
    videoLang: 'en',
    hook: {
      en: 'Lost your temper today? Repair matters more than perfection.',
      bm: 'Terlepas marah hari ini? Memohon maaf jauh lebih bermakna.',
    },
    exploreLabel: {
      en: 'Open the repair guide',
      bm: 'Buka panduan berbaik semula',
    },
    target: { kind: 'playbook', playbookId: 'repairing-after-losing-temper' },
  },
  {
    id: 'short-serve-and-return',
    youtubeId: 'wRUeSafZtQg',
    pillar: 'science',
    title: 'Learn About Serve & Return',
    channel: 'Center on the Developing Child at Harvard University',
    durationLabel: '0:35',
    videoLang: 'en',
    hook: {
      en: 'Five tiny everyday back-and-forth moves build lifelong security.',
      bm: 'Lima respons kecil setiap hari membina asas rasa selamat anak.',
    },
    exploreLabel: {
      en: 'Start the 7-step journey',
      bm: 'Mulakan panduan 7 langkah',
    },
    target: { kind: 'view', view: 'start' },
  },
  {
    id: 'short-connect-with-teens',
    youtubeId: '16smgGYh4ew',
    pillar: 'practice',
    title: 'The #1 Way to Connect with Teens | Lisa Damour #teenmentalhealth #teens  #mentalhealth',
    channel: 'Nemours',
    durationLabel: '0:55',
    videoLang: 'en',
    hook: {
      en: 'When your teen goes quiet, try this gentle shift first.',
      bm: 'Apabila remaja mula menyepi, cuba perubahan kecil yang lembut ini.',
    },
    exploreLabel: {
      en: 'Reconnect with a teen',
      bm: 'Buka panduan dekati remaja',
    },
    target: { kind: 'playbook', playbookId: 'reconnecting-distant-teen' },
  },
  {
    id: 'short-bm-jaga-iman-anak',
    youtubeId: 'lY4kJLa4Pk8',
    pillar: 'islamic',
    title: 'Bagaimana Nak Jaga Iman Anak Anak? - Ustaz Azhar Idrus',
    channel: 'Ustaz Azhar Idrus Official',
    durationLabel: '0:57',
    videoLang: 'bm',
    hook: {
      en: 'A 57-second Malay reminder on guarding your child’s heart.',
      bm: 'Pesanan ringkas menjaga iman dan hati anak di rumah.',
    },
    exploreLabel: {
      en: 'Explore parent pillars',
      bm: 'Lihat peranan Ibu & Ayah',
    },
    target: { kind: 'view', view: 'abi-ummi' },
  },
  {
    id: 'short-teach-salah-gently',
    youtubeId: '5x2rZGCvqFw',
    pillar: 'islamic',
    title: 'Stop Forcing Your Child to Pray! 3 Gentle Ways to Teach Salah #shorts',
    channel: 'Me & Maryam Kids',
    durationLabel: '0:57',
    videoLang: 'en',
    hook: {
      en: 'Three gentle ways to invite children to love salah.',
      bm: 'Tiga cara lembut memupuk cinta anak terhadap solat.',
    },
    exploreLabel: {
      en: 'Open the salah guide',
      bm: 'Buka panduan solat & adab',
    },
    target: { kind: 'playbook', playbookId: 'salah-quran-adab' },
  },
];
