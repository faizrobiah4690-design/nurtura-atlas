import type {
  AgeStageId,
  Pillar,
  SingleParentTrack,
  StudioTab,
} from '../types/parenting';
import type { AppView } from '../data/uiCopy';
import type { AtlasSubpageId } from '../data/videos/pageSubpageVideos';
import type {
  StudioBrainZoneId,
  StudioNeuroSubView,
  StudioTranslatorCategory,
} from '../data/videos/studioDeepLabVideos';
import type {
  StudioScenarioId,
  StudioTarbiyahId,
} from '../data/videos/studioScenarioTarbiyahVideos';
import type { SpecialNeedsSubpage } from '../data/specialNeeds/types';

export type { SpecialNeedsSubpage };

export type AtlasTab = AtlasSubpageId;
export type StartTab = 'curriculum' | 'quick' | 'wisdom';
export type ParentsSubpage =
  | 'all'
  | 'pillars'
  | 'co-parenting'
  | 'single-parent'
  | 'repair'
  | 'shura';
export type ResetSubView = 'breath' | 'soundscape';
export type QuickGuideTab =
  | 'all'
  | 'calm-karenah'
  | 'routines-boundaries'
  | 'connection-character'
  | 'posters';
export type KitchenTab = 'recipes' | 'guide' | 'pantry' | 'safety';

export interface ParsedRoute {
  view: AppView;
  atlasTab?: AtlasTab;
  startTab?: StartTab;
  startStep?: number;
  playbookId?: string;
  studioTab?: StudioTab;
  studioSubTopic?: string;
  pillar?: Pillar | 'all';
  bookNumber?: number;
  parentsSubpage?: ParentsSubpage;
  singleParentTrackId?: SingleParentTrack['id'];
  stageId?: AgeStageId;
  lawId?: string;
  specialNeedsSubpage?: SpecialNeedsSubpage;
  quickGuideTab?: QuickGuideTab;
  quickGuideHabitId?: string;
  kitchenTab?: KitchenTab;
  kitchenStage?: AgeStageId;
  kitchenRecipeId?: string;
}

const VALID_ATLAS_TABS: readonly AtlasTab[] = [
  'overview',
  'shorts',
  'sparks',
  'explore',
];

const VALID_START_TABS: readonly StartTab[] = ['curriculum', 'quick', 'wisdom'];

const VALID_STUDIO_TABS: readonly StudioTab[] = [
  'brain',
  'scenario',
  'tarbiyah',
  'translator',
  'neurobiology',
  'reset',
];

const VALID_BRAIN_ZONES: readonly StudioBrainZoneId[] = [
  'calm',
  'spark',
  'flipping',
  'storm',
];

const VALID_SCENARIO_IDS: readonly StudioScenarioId[] = [
  'toddler-dinner-throw',
  'sibling-hitting',
  'bedtime-stall',
  'age8-lying',
  'salah-refusal',
  'teen-slammed-door',
];

const VALID_TARBIYAH_IDS: readonly StudioTarbiyahId[] = [
  'iman',
  'akhlaq',
  'jasmani',
  'aqli',
  'nafsiyyah',
  'ijtimai',
  'haya',
];

const VALID_TRANSLATOR_CATEGORIES: readonly ('all' | StudioTranslatorCategory)[] = [
  'all',
  'calm',
  'emotions',
  'siblings',
  'faith',
  'screens',
  'teens',
];

const VALID_NEURO_SUBVIEWS: readonly StudioNeuroSubView[] = [
  'conflict',
  'love',
  'sexed',
  'pioneers',
];

const VALID_RESET_SUBVIEWS: readonly ResetSubView[] = [
  'breath',
  'soundscape',
];

const VALID_PILLARS: readonly (Pillar | 'all')[] = [
  'all',
  'science',
  'practice',
  'islamic',
];

const VALID_PARENTS_SUBPAGES: readonly ParentsSubpage[] = [
  'all',
  'pillars',
  'co-parenting',
  'single-parent',
  'repair',
  'shura',
];

const VALID_SINGLE_PARENT_TRACKS: readonly SingleParentTrack['id'][] = [
  'single-mother-son',
  'single-father-daughter',
  'solo-village',
];

const VALID_STAGE_IDS: readonly AgeStageId[] = [
  'newborn',
  'toddler',
  'early',
  'middle',
  'teen',
  'adult',
];

const VALID_SPECIAL_NEEDS_SUBPAGES: readonly SpecialNeedsSubpage[] = [
  'overview',
  'adhd',
  'autism',
  'dyslexia-learning',
  'speech-delay',
  'sensory-spd',
  'gdd-down-syndrome',
  'malaysia-pathway',
];

const VALID_QUICK_GUIDE_TABS: readonly QuickGuideTab[] = [
  'all',
  'calm-karenah',
  'routines-boundaries',
  'connection-character',
  'posters',
];

const VALID_KITCHEN_TABS: readonly KitchenTab[] = [
  'recipes',
  'guide',
  'pantry',
  'safety',
];

function includesString<T extends string>(list: readonly T[], value: string): value is T {
  return (list as readonly string[]).includes(value);
}

function isValidStudioSubTopic(tab: StudioTab, value: string): boolean {
  switch (tab) {
    case 'brain':
      return includesString(VALID_BRAIN_ZONES, value);
    case 'scenario':
      return includesString(VALID_SCENARIO_IDS, value);
    case 'tarbiyah':
      return includesString(VALID_TARBIYAH_IDS, value);
    case 'translator':
      return includesString(VALID_TRANSLATOR_CATEGORIES, value);
    case 'neurobiology':
      return includesString(VALID_NEURO_SUBVIEWS, value);
    case 'reset':
      return includesString(VALID_RESET_SUBVIEWS, value);
  }
}

export function parseAppRoute(pathname: string): ParsedRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (cleaned === '/' || cleaned === '/index.html') {
    return { view: 'atlas', atlasTab: 'overview' };
  }

  const segments = cleaned
    .split('/')
    .filter(Boolean)
    .map((seg) => {
      try {
        return decodeURIComponent(seg);
      } catch {
        return seg;
      }
    });

  const [head, second, third] = segments;

  if (head === 'atlas') {
    const atlasTab: AtlasTab =
      second && includesString(VALID_ATLAS_TABS, second) ? second : 'overview';
    return { view: 'atlas', atlasTab };
  }

  if (head === 'start') {
    const startTab: StartTab =
      second && includesString(VALID_START_TABS, second) ? second : 'curriculum';
    if (startTab === 'curriculum' && third) {
      const match = /^step-([1-7])$/.exec(third);
      if (match) {
        return {
          view: 'start',
          startTab: 'curriculum',
          startStep: Number(match[1]),
        };
      }
    }
    return { view: 'start', startTab };
  }

  if (head === 'playbooks') {
    return second ? { view: 'playbooks', playbookId: second } : { view: 'playbooks' };
  }

  if (head === 'studio') {
    const studioTab: StudioTab =
      second && includesString(VALID_STUDIO_TABS, second) ? second : 'brain';
    if (third && isValidStudioSubTopic(studioTab, third)) {
      return { view: 'studio', studioTab, studioSubTopic: third };
    }
    return { view: 'studio', studioTab };
  }

  if (head === 'library') {
    if (second === 'book' && third) {
      const num = Number(third);
      if (Number.isInteger(num) && num >= 1 && num <= 50) {
        return { view: 'library', pillar: 'all', bookNumber: num };
      }
    }
    const pillar: Pillar | 'all' =
      second && includesString(VALID_PILLARS, second) ? second : 'all';
    return { view: 'library', pillar };
  }

  if (head === 'parents') {
    const parentsSubpage: ParentsSubpage =
      second && includesString(VALID_PARENTS_SUBPAGES, second) ? second : 'all';
    if (
      parentsSubpage === 'single-parent' &&
      third &&
      includesString(VALID_SINGLE_PARENT_TRACKS, third)
    ) {
      return {
        view: 'abi-ummi',
        parentsSubpage: 'single-parent',
        singleParentTrackId: third,
      };
    }
    return { view: 'abi-ummi', parentsSubpage };
  }

  if (head === 'compass') {
    const stageId: AgeStageId | undefined =
      second && includesString(VALID_STAGE_IDS, second) ? second : undefined;
    return stageId ? { view: 'compass', stageId } : { view: 'compass' };
  }

  if (head === 'convergence') {
    return second ? { view: 'convergence', lawId: second } : { view: 'convergence' };
  }

  if (head === 'special-needs') {
    const specialNeedsSubpage: SpecialNeedsSubpage =
      second && includesString(VALID_SPECIAL_NEEDS_SUBPAGES, second)
        ? second
        : 'overview';
    return { view: 'special-needs', specialNeedsSubpage };
  }

  if (head === 'quick-guide') {
    if (second === 'habit' && third) {
      return {
        view: 'quick-guide',
        quickGuideTab: 'all',
        quickGuideHabitId: third,
      };
    }
    const quickGuideTab: QuickGuideTab =
      second && includesString(VALID_QUICK_GUIDE_TABS, second)
        ? second
        : 'all';
    return { view: 'quick-guide', quickGuideTab };
  }

  if (head === 'kitchen') {
    if (second === 'recipe' && third) {
      return {
        view: 'kitchen',
        kitchenTab: 'recipes',
        kitchenRecipeId: third,
      };
    }
    if (second === 'recipes') {
      const kitchenStage: AgeStageId | undefined =
        third && includesString(VALID_STAGE_IDS, third) ? third : undefined;
      return { view: 'kitchen', kitchenTab: 'recipes', kitchenStage };
    }
    const kitchenTab: KitchenTab =
      second && includesString(VALID_KITCHEN_TABS, second) ? second : 'recipes';
    return { view: 'kitchen', kitchenTab };
  }

  return { view: 'atlas', atlasTab: 'overview' };
}

export function buildAppPath(route: ParsedRoute): string {
  switch (route.view) {
    case 'atlas': {
      const tab = route.atlasTab ?? 'overview';
      return tab === 'overview' ? '/' : `/atlas/${tab}`;
    }
    case 'start': {
      const tab = route.startTab ?? 'curriculum';
      if (tab === 'curriculum') {
        if (
          typeof route.startStep === 'number' &&
          Number.isInteger(route.startStep) &&
          route.startStep >= 1 &&
          route.startStep <= 7
        ) {
          return `/start/curriculum/step-${route.startStep}`;
        }
        return '/start/curriculum';
      }
      return `/start/${tab}`;
    }
    case 'playbooks': {
      return route.playbookId
        ? `/playbooks/${encodeURIComponent(route.playbookId)}`
        : '/playbooks';
    }
    case 'studio': {
      const tab = route.studioTab ?? 'brain';
      if (tab === 'reset') {
        return route.studioSubTopic === 'soundscape'
          ? '/studio/reset/soundscape'
          : '/studio/reset';
      }
      if (route.studioSubTopic && isValidStudioSubTopic(tab, route.studioSubTopic)) {
        return `/studio/${tab}/${route.studioSubTopic}`;
      }
      return `/studio/${tab}`;
    }
    case 'library': {
      if (
        typeof route.bookNumber === 'number' &&
        Number.isInteger(route.bookNumber) &&
        route.bookNumber >= 1 &&
        route.bookNumber <= 50
      ) {
        return `/library/book/${route.bookNumber}`;
      }
      const pillar = route.pillar ?? 'all';
      return pillar === 'all' ? '/library' : `/library/${pillar}`;
    }
    case 'abi-ummi': {
      const subpage = route.parentsSubpage ?? 'all';
      if (
        subpage === 'single-parent' &&
        route.singleParentTrackId &&
        includesString(VALID_SINGLE_PARENT_TRACKS, route.singleParentTrackId)
      ) {
        return `/parents/single-parent/${route.singleParentTrackId}`;
      }
      return subpage === 'all' ? '/parents' : `/parents/${subpage}`;
    }
    case 'compass': {
      return route.stageId ? `/compass/${route.stageId}` : '/compass';
    }
    case 'convergence': {
      return route.lawId
        ? `/convergence/${encodeURIComponent(route.lawId)}`
        : '/convergence';
    }
    case 'special-needs': {
      const subpage = route.specialNeedsSubpage ?? 'overview';
      return subpage === 'overview'
        ? '/special-needs'
        : `/special-needs/${subpage}`;
    }
    case 'quick-guide': {
      if (route.quickGuideHabitId) {
        return `/quick-guide/habit/${encodeURIComponent(route.quickGuideHabitId)}`;
      }
      const tab = route.quickGuideTab ?? 'all';
      return tab === 'all' ? '/quick-guide' : `/quick-guide/${tab}`;
    }
    case 'kitchen': {
      if (route.kitchenRecipeId) {
        return `/kitchen/recipe/${encodeURIComponent(route.kitchenRecipeId)}`;
      }
      const tab = route.kitchenTab ?? 'recipes';
      if (tab === 'recipes') {
        return route.kitchenStage
          ? `/kitchen/recipes/${route.kitchenStage}`
          : '/kitchen';
      }
      return `/kitchen/${tab}`;
    }
  }
}
