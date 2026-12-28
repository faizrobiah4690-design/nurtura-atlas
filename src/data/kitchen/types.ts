import type { AgeStageId, BilingualText } from '../../types/parenting';
import type { SpecialNeedsSubpage } from '../specialNeeds/types';

export type KitchenTab = 'recipes' | 'guide' | 'pantry' | 'safety';

export type MealType = 'breakfast' | 'main' | 'snack-bekal';

export type CookingGear =
  | 'stove'
  | 'air-fryer'
  | 'rice-cooker'
  | 'one-pot'
  | 'no-cook';

export interface KitchenVideoRef {
  id: string;
  youtubeId: string;
  origin: 'malaysia' | 'international';
  format?: 'video' | 'short';
  title: string;
  channel: string;
  durationLabel: string;
  videoLang: 'bm' | 'en';
  whyItHelps: BilingualText;
  youtubeShortsQuery?: string;
  tiktokSearchQuery: string;
  tiktokUrl?: string;
}

export interface RecipeIngredient {
  amount?: number;
  amountMax?: number;
  unit?: BilingualText;
  item: BilingualText;
  note?: BilingualText;
}

export interface KitchenRecipe {
  id: string;
  stage: AgeStageId;
  mealType: MealType;
  gear: CookingGear[];
  prepMinutes: number;
  cookMinutes: number;
  totalMinutes: number;
  baseServings: number;
  servingUnit: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  nutritionHighlight: BilingualText;
  halalSunnahNote?: BilingualText;
  ingredients: RecipeIngredient[];
  steps: BilingualText[];
  makeItTastier: BilingualText;
  quickShortcut: BilingualText;
  easySwap: BilingualText;
  familyAdaptation: BilingualText;
  safetyNote?: BilingualText;
  tags: string[];
  artSrc: string;
  videos: KitchenVideoRef[];
}

export interface StageKitchenMeta {
  stage: AgeStageId;
  label: BilingualText;
  ageRange: BilingualText;
  shortLabel: BilingualText;
  headline: BilingualText;
  summary: BilingualText;
  artSrc: string;
  artAlt: BilingualText;
  textureNote: BilingualText;
  stageVideos: KitchenVideoRef[];
}

export interface CookingGuideTip {
  id: string;
  title: BilingualText;
  whyItWorks: BilingualText;
  howToDoIt: BilingualText;
}

export interface KidKitchenTask {
  id: string;
  ageGroup: BilingualText;
  supervision: BilingualText;
  safeTasks: BilingualText[];
  skillBuilt: BilingualText;
}

export interface FridgeRescueFormula {
  id: string;
  name: BilingualText;
  formula: BilingualText;
  example: BilingualText;
  timeLabel: BilingualText;
}

export interface CookingGuidePillar {
  id:
    | 'flavor-alchemy'
    | 'speed-gear'
    | 'healthy-swaps'
    | 'kids-in-kitchen'
    | 'fridge-rescue'
    | 'kitchen-cleanup'
    | 'tired-parent-system'
    | 'cooking-basics';
  title: BilingualText;
  subtitle: BilingualText;
  summary: BilingualText;
  artSrc: string;
  artAlt: BilingualText;
  tips: CookingGuideTip[];
  kidTasks?: KidKitchenTask[];
  rescueFormulas?: FridgeRescueFormula[];
  videos: KitchenVideoRef[];
}

export interface PantryItem {
  id: string;
  name: BilingualText;
  whyKeep: BilingualText;
  shelfLife: BilingualText;
}

export interface PantryCategory {
  id: 'dry' | 'fridge' | 'freezer' | 'flavor-boosters';
  title: BilingualText;
  description: BilingualText;
  items: PantryItem[];
}

export interface WeekendPrepStep {
  id: string;
  windowLabel: BilingualText;
  title: BilingualText;
  task: BilingualText;
  savesTimeNote: BilingualText;
}

export interface IngredientSwapRow {
  id: string;
  original: BilingualText;
  swap: BilingualText;
  bestFor: BilingualText;
}

export interface StorageFreshnessItem {
  id: string;
  category: BilingualText;
  items: BilingualText;
  method: BilingualText;
  shelfLife: BilingualText;
  safetyTip: BilingualText;
}

export interface WeeklyMealPlanDay {
  id: string;
  day: BilingualText;
  theme: BilingualText;
  breakfast: BilingualText;
  dinner: BilingualText;
  nextDayBekal: BilingualText;
  linkedRecipeId: string;
}

export interface SafetyRuleCard {
  id: string;
  severity: 'critical' | 'important' | 'guideline';
  ageWindow: BilingualText;
  title: BilingualText;
  rule: BilingualText;
  whyItMatters: BilingualText;
}

export interface ChokingCutGuideItem {
  id: string;
  food: BilingualText;
  avoidShape: BilingualText;
  safeShape6to12m: BilingualText;
  safeShape1to4y: BilingualText;
}

export interface PickyEaterStrategy {
  id: string;
  title: BilingualText;
  principle: BilingualText;
  insteadOf: BilingualText;
  tryThis: BilingualText;
  relatedPlaybookId: string;
  relatedSpecialNeedsSubpage?: SpecialNeedsSubpage;
}

export interface MealtimeDuaItem {
  id: string;
  title: BilingualText;
  arabic: string;
  transliteration: string;
  meaning: BilingualText;
  whenToSay: BilingualText;
}

export interface PlateProportionItem {
  id: string;
  fractionLabel: BilingualText;
  group: BilingualText;
  examples: BilingualText;
  role: BilingualText;
}
