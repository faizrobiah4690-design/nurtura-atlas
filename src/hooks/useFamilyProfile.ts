import { useCallback, useMemo } from 'react';
import type {
  AgeStageId,
  BilingualText,
  BookEntry,
  ChallengeFocus,
  ChildProfile,
  CrisisPlaybook,
  FamilyProfile,
  ParentRole,
} from '../types/parenting';
import { useLocalStorageState } from './usePersistentState';

export const FAMILY_PROFILE_STORAGE_KEY = 'abi-ummi-family-profile-v1';

export const DEFAULT_FAMILY_PROFILE: FamilyProfile = {
  configured: false,
  role: 'both',
  parentName: '',
  children: [],
  activeChildId: null,
  learningStyle: 'visual',
  traditionLens: 'integrated',
  focuses: [],
};

const FOCUS_TOPIC_KEYWORDS: Record<ChallengeFocus, string[]> = {
  calm: [
    'emotional-regulation',
    'calm-discipline',
    'reactivity',
    'yelling',
    'co-regulation',
    'mindfulness',
    'calm',
    'shark-music',
    'patience',
  ],
  emotions: [
    'emotion-coaching',
    'empathy',
    'big-feelings',
    'validation',
    'emotional-intelligence',
    'tantrums',
    'mindsight',
    'emotional-warmth',
  ],
  sleep: [
    'sleep',
    'sleep-science',
    'newborn-soothing',
    'fourth-trimester',
    'circadian-rhythm',
    'naps',
    'overtiredness',
    'bedtime',
  ],
  screens: [
    'screens',
    'overstimulation',
    'nature',
    'outdoor-play',
    'attention',
    'screen-time',
    'radical-downtime',
    'rhythm',
    'decluttering',
  ],
  siblings: [
    'siblings',
    'jealousy',
    'fairness',
    'conflict-resolution',
    'justice-among-children',
    'labeling',
  ],
  faith: [
    'tarbiyah',
    'aqeedah',
    'akhlak',
    'prophetic-mercy',
    'quran-sunnah',
    'tazkiyah',
    'adab',
    'fitrah',
    'loving-allah',
    'seerah',
  ],
  teens: [
    'adolescence',
    'teen-communication',
    'peer-pressure',
    'muslim-identity',
    'autonomy',
    'intrinsic-motivation',
    'youth-counsel',
    'mentoring',
  ],
  healing: [
    'self-reflection',
    'intergenerational',
    'intergenerational-healing',
    'rupture-and-repair',
    'rupture-repair',
    'triggers',
    'self-compassion',
    'spousal-harmony',
  ],
};

const FOCUS_CURATED_BOOKS: Record<ChallengeFocus, number[]> = {
  calm: [1, 2, 20, 26, 27, 40],
  emotions: [1, 7, 12, 13, 25, 38],
  sleep: [29, 30, 5, 22, 45],
  screens: [24, 35, 14, 17, 44],
  siblings: [28, 12, 37, 49, 11],
  faith: [36, 38, 39, 40, 41, 46, 48],
  teens: [43, 42, 14, 33, 50, 9],
  healing: [3, 4, 25, 27, 46, 49],
};

const FOCUS_LABELS: Record<ChallengeFocus, BilingualText> = {
  calm: { en: 'Staying calm', bm: 'Ketenangan diri' },
  emotions: { en: 'Big emotions', bm: 'Emosi mendalam' },
  sleep: { en: 'Sleep & newborn rhythm', bm: 'Tidur & bayi' },
  screens: { en: 'Screens & focus', bm: 'Skrin & fokus' },
  siblings: { en: 'Sibling harmony', bm: 'Harmoni adik-beradik' },
  faith: { en: 'Living faith & adab', bm: 'Iman & adab hidup' },
  teens: { en: 'Guiding teens', bm: 'Bimbingan remaja' },
  healing: { en: 'Healing & repair', bm: 'Pemulihan & pembaikan' },
};

const STAGE_SHORT_LABELS: Record<AgeStageId, BilingualText> = {
  newborn: { en: 'Newborn (0-12m)', bm: 'Bayi (0-12 bln)' },
  toddler: { en: 'Toddler (1-3y)', bm: 'Anak Kecil (1-3 thn)' },
  early: { en: 'Early Childhood (4-6y)', bm: 'Awal Kanak-Kanak (4-6 thn)' },
  middle: { en: 'Middle Childhood (7-12y)', bm: 'Pertengahan (7-12 thn)' },
  teen: { en: 'Teen (13-17y)', bm: 'Remaja (13-17 thn)' },
  adult: { en: 'Young Adult (18+y)', bm: 'Dewasa Muda (18+ thn)' },
};

const ROLE_BOOST_BOOKS: Record<ParentRole, number[]> = {
  abi: [36, 38, 49, 50, 1, 2, 14, 34],
  ummi: [3, 5, 6, 20, 26, 29, 31, 49],
  both: [1, 3, 11, 12, 21, 36, 40, 49],
  'single-father': [3, 4, 25, 26, 39, 36, 49, 50],
  'single-mother': [3, 4, 25, 26, 39, 36, 43, 49],
};

const FOCUS_PLAYBOOK_IDS: Record<ChallengeFocus, string[]> = {
  calm: ['discipline-without-yelling', 'repairing-after-losing-temper', 'tantrums-meltdowns'],
  emotions: ['tantrums-meltdowns', 'explosive-defiant-behavior', 'repairing-after-losing-temper'],
  sleep: ['sleep-exhaustion', 'screens-clutter-overstimulation'],
  screens: ['screens-clutter-overstimulation', 'academic-pressure-failure', 'zina-explicit-media-crisis'],
  siblings: ['sibling-rivalry-jealousy', 'discipline-without-yelling', 'bullying-aggressor-and-victim'],
  faith: ['salah-quran-adab', 'muslim-identity-peer-culture', 'major-moral-fall-and-taubah'],
  teens: [
    'reconnecting-distant-teen',
    'muslim-identity-peer-culture',
    'substance-vape-addiction',
    'zina-explicit-media-crisis',
    'bullying-aggressor-and-victim',
  ],
  healing: [
    'repairing-after-losing-temper',
    'reconnecting-distant-teen',
    'chronic-lying-deception',
    'major-moral-fall-and-taubah',
  ],
};

export function useFamilyProfile() {
  const [rawProfile, setProfile] = useLocalStorageState<FamilyProfile>(
    FAMILY_PROFILE_STORAGE_KEY,
    DEFAULT_FAMILY_PROFILE
  );

  const profile: FamilyProfile = useMemo(
    () => ({
      ...DEFAULT_FAMILY_PROFILE,
      ...rawProfile,
      traditionLens: rawProfile.traditionLens ?? 'integrated',
      children: Array.isArray(rawProfile.children) ? rawProfile.children : [],
      focuses: Array.isArray(rawProfile.focuses) ? rawProfile.focuses : [],
    }),
    [rawProfile]
  );

  const activeChild: ChildProfile | null = useMemo(() => {
    if (!profile.children.length) return null;
    if (profile.activeChildId) {
      const found = profile.children.find((c) => c.id === profile.activeChildId);
      if (found) return found;
    }
    return profile.children[0] ?? null;
  }, [profile.children, profile.activeChildId]);

  const saveProfile = useCallback(
    (next: FamilyProfile) => {
      const validActiveId =
        next.activeChildId && next.children.some((c) => c.id === next.activeChildId)
          ? next.activeChildId
          : next.children[0]?.id ?? null;
      setProfile({
        ...next,
        configured: true,
        traditionLens: next.traditionLens ?? 'integrated',
        activeChildId: validActiveId,
        focuses: next.focuses.slice(0, 3),
      });
    },
    [setProfile]
  );

  const setActiveChild = useCallback(
    (childId: string | null) => {
      setProfile((prev) => ({
        ...prev,
        activeChildId: childId,
      }));
    },
    [setProfile]
  );

  const resetProfile = useCallback(() => {
    setProfile(DEFAULT_FAMILY_PROFILE);
  }, [setProfile]);

  return {
    profile,
    activeChild,
    saveProfile,
    setActiveChild,
    resetProfile,
  };
}

export function getRecommendedBooks(
  profile: FamilyProfile,
  books: BookEntry[]
): { book: BookEntry; reason: BilingualText }[] {
  const activeChild =
    profile.children.find((c) => c.id === profile.activeChildId) ??
    profile.children[0] ??
    null;

  const scored = books.map((book) => {
    let score = 0;
    const matchedReasonsEn: string[] = [];
    const matchedReasonsBm: string[] = [];

    if (activeChild && book.ageStages.includes(activeChild.stage)) {
      score += 6;
      const stageLabel = STAGE_SHORT_LABELS[activeChild.stage];
      matchedReasonsEn.push(`fits ${activeChild.name || stageLabel.en}`);
      matchedReasonsBm.push(`sesuai untuk ${activeChild.name || stageLabel.bm}`);
    } else if (
      profile.children.some((c) => book.ageStages.includes(c.stage))
    ) {
      score += 3;
    }

    const matchedFocuses: ChallengeFocus[] = [];
    for (const focus of profile.focuses) {
      const keywords = FOCUS_TOPIC_KEYWORDS[focus];
      const curated = FOCUS_CURATED_BOOKS[focus];
      let focusHit = false;

      if (curated.includes(book.number)) {
        score += 5;
        focusHit = true;
      }
      if (book.topics.some((topic) => keywords.includes(topic))) {
        score += 3;
        focusHit = true;
      }
      if (focus === 'faith' && book.pillar === 'islamic') {
        score += 3;
        focusHit = true;
      }
      if (focus === 'teens' && book.ageStages.includes('teen')) {
        score += 2;
        focusHit = true;
      }
      if (focusHit) {
        matchedFocuses.push(focus);
      }
    }

    if (matchedFocuses.length > 0) {
      const firstFocus = FOCUS_LABELS[matchedFocuses[0]];
      matchedReasonsEn.push(
        `supports your focus on ${firstFocus.en.toLowerCase()}`
      );
      matchedReasonsBm.push(
        `menyokong fokus anda pada ${firstFocus.bm.toLowerCase()}`
      );
    }

    if (ROLE_BOOST_BOOKS[profile.role].includes(book.number)) {
      score += 2;
      if (matchedReasonsEn.length === 0) {
        const roleLabel =
          profile.role === 'abi'
            ? { en: 'speaks to your fatherhood lens', bm: 'sesuai dengan lensa keayahan anda' }
            : profile.role === 'ummi'
              ? { en: 'speaks to your motherhood lens', bm: 'sesuai dengan lensa keibuan anda' }
              : profile.role === 'single-father'
                ? { en: 'speaks to your solo-fatherhood and repair lens', bm: 'sesuai dengan lensa ayah tunggal dan pemulihan anda' }
                : profile.role === 'single-mother'
                  ? { en: 'speaks to your solo-motherhood and repair lens', bm: 'sesuai dengan lensa ibu tunggal dan pemulihan anda' }
                  : { en: 'supports your shared-parent anchor', bm: 'menyokong teras bersama Ibu dan Ayah' };
        matchedReasonsEn.push(roleLabel.en);
        matchedReasonsBm.push(roleLabel.bm);
      }
    }

    if (!profile.configured && [1, 2, 12, 26, 36, 38].includes(book.number)) {
      score += 4;
    }

    const reason: BilingualText =
      matchedReasonsEn.length > 0
        ? {
            en: `Selected because it ${matchedReasonsEn.slice(0, 2).join(' and ')}.`,
            bm: `Dipilih kerana ${matchedReasonsBm.slice(0, 2).join(' serta ')}.`,
          }
        : {
            en: 'Core foundational guide across science, craft, and Prophetic mercy.',
            bm: 'Panduan asas merentas sains, praktik keluarga, dan rahmah Nabawi.',
          };

    return { book, score, reason };
  });

  scored.sort((a, b) => b.score - a.score || a.book.number - b.book.number);

  return scored.slice(0, 6).map(({ book, reason }) => ({ book, reason }));
}

export function getRecommendedPlaybooks(
  profile: FamilyProfile,
  playbooks: CrisisPlaybook[]
): CrisisPlaybook[] {
  const activeChild =
    profile.children.find((c) => c.id === profile.activeChildId) ??
    profile.children[0] ??
    null;

  const isSingleParent =
    profile.role === 'single-father' || profile.role === 'single-mother';
  const hasOlderChild =
    activeChild?.stage === 'middle' ||
    activeChild?.stage === 'teen' ||
    profile.children.some((c) => c.stage === 'middle' || c.stage === 'teen');

  const scored = playbooks.map((pb, idx) => {
    let score = 0;

    if (activeChild && pb.ageStages.includes(activeChild.stage)) {
      score += 5;
    } else if (profile.children.some((c) => pb.ageStages.includes(c.stage))) {
      score += 2;
    }

    for (const focus of profile.focuses) {
      if (FOCUS_PLAYBOOK_IDS[focus].includes(pb.id)) {
        score += 6;
      }
    }

    if (hasOlderChild && pb.severity === 'high-stakes') {
      score += 3;
    }

    if (
      isSingleParent &&
      (pb.id === 'repairing-after-losing-temper' ||
        pb.id === 'sleep-exhaustion' ||
        (hasOlderChild && pb.severity === 'high-stakes'))
    ) {
      score += 2;
    }

    if (!profile.configured && idx < 4) {
      score += 3;
    }

    return { pb, score, idx };
  });

  scored.sort((a, b) => b.score - a.score || a.idx - b.idx);
  return scored.slice(0, 4).map((item) => item.pb);
}
