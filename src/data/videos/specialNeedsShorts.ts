import type { BilingualText, Pillar } from '../../types/parenting';
import type { SpecialNeedsSubpage } from '../specialNeeds/types';

export interface SpecialNeedsShort {
  id: string;
  youtubeId: string;
  pillar: Pillar;
  title: string;
  channel: string;
  durationLabel: string;
  videoLang: 'en' | 'bm';
  hook: BilingualText;
  exploreLabel: BilingualText;
  targetSubpage: SpecialNeedsSubpage;
}

export const SPECIAL_NEEDS_SHORTS: SpecialNeedsShort[] = [
  {
    id: 'sn-short-adhd',
    youtubeId: '2BkqtyZyDEE',
    pillar: 'science',
    title: 'ADHD and Time Blindness',
    channel: 'Russell Barkley, PhD - Dedicated to ADHD Science+',
    durationLabel: '2:10',
    videoLang: 'en',
    hook: {
      en: 'Why kids with ADHD genuinely lose track of time right in front of you.',
      bm: 'Mengapa anak ADHD benar-benar hilang rasa masa walaupun jam di depan mata.',
    },
    exploreLabel: {
      en: 'Open ADHD guide',
      bm: 'Buka panduan ADHD',
    },
    targetSubpage: 'adhd',
  },
  {
    id: 'sn-short-autism',
    youtubeId: '2mdd232GIfA',
    pillar: 'practice',
    title: 'Meltdown vs Tantrum: How to Tell the Difference #Shorts',
    channel: 'Autism Parent Guide',
    durationLabel: '0:37',
    videoLang: 'en',
    hook: {
      en: 'Spot the quick signs of nervous-system overload before you discipline.',
      bm: 'Kenali tanda beban sistem saraf dengan pantas sebelum menegur anak.',
    },
    exploreLabel: {
      en: 'Open Autism guide',
      bm: 'Buka panduan Autisme',
    },
    targetSubpage: 'autism',
  },
  {
    id: 'sn-short-dyslexia',
    youtubeId: '4b6Ok00qeoI',
    pillar: 'science',
    title: "Slow reader doesn't mean slow thinker #shorts",
    channel: 'Brain Check',
    durationLabel: '0:33',
    videoLang: 'en',
    hook: {
      en: 'Reading speed never measures your child intelligence or curiosity.',
      bm: 'Kelajuan membaca tidak pernah mengukur kepintaran atau minat anak.',
    },
    exploreLabel: {
      en: 'Open Dyslexia guide',
      bm: 'Buka panduan Disleksia',
    },
    targetSubpage: 'dyslexia-learning',
  },
  {
    id: 'sn-short-speech',
    youtubeId: 'CmUM5WSv5dA',
    pillar: 'islamic',
    title: 'Dua of prophet musa (AS) | Mufti Menk',
    channel: 'Hope',
    durationLabel: '0:25',
    videoLang: 'en',
    hook: {
      en: 'A 25-second prophetic dua for ease in speech and calm understanding.',
      bm: 'Doa Nabi Musa AS selama 25 saat memohon kelancaran lidah dan ketenangan.',
    },
    exploreLabel: {
      en: 'Open Speech Delay guide',
      bm: 'Buka panduan Lewat Pertuturan',
    },
    targetSubpage: 'speech-delay',
  },
  {
    id: 'sn-short-sensory',
    youtubeId: 'm3vY0jtlUUk',
    pillar: 'practice',
    title: 'Try Heavy Work Activities Before and After Vestibular Input',
    channel: 'Harkla - Parenting & Child Development Tips',
    durationLabel: '0:44',
    videoLang: 'en',
    hook: {
      en: 'Use quick heavy-work pushes and pulls to steady sensory highs fast.',
      bm: 'Gunakan aktiviti berat ringkas untuk menstabilkan lonjakan deria anak.',
    },
    exploreLabel: {
      en: 'Open Sensory guide',
      bm: 'Buka panduan Deria (SPD)',
    },
    targetSubpage: 'sensory-spd',
  },
  {
    id: 'sn-short-malaysia',
    youtubeId: '0AkKaP_Q1OY',
    pillar: 'islamic',
    title: 'Anak istimewa adalah tiket ke syurga.',
    channel: 'Podcast Broku',
    durationLabel: '1:21',
    videoLang: 'bm',
    hook: {
      en: 'A short Malay reminder honoring the patience of special needs parents.',
      bm: 'Pesanan ringkas memuliakan kesabaran ibu bapa kepada anak istimewa.',
    },
    exploreLabel: {
      en: 'Open Malaysia pathway',
      bm: 'Buka laluan Malaysia',
    },
    targetSubpage: 'malaysia-pathway',
  },
];
