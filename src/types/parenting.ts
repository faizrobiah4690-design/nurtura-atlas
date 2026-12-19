export type Pillar = 'science' | 'practice' | 'islamic';

export type AgeStageId =
  | 'newborn'
  | 'toddler'
  | 'early'
  | 'middle'
  | 'teen'
  | 'adult';

export type Lang = 'en' | 'bm';

export interface BilingualText {
  en: string;
  bm: string;
}

export interface BookFramework {
  name: string;
  arabicTerm?: string;
  summary: BilingualText;
  howToApply: BilingualText;
}

export interface ParentScript {
  situation: BilingualText;
  insteadOf: BilingualText;
  trySaying: BilingualText;
  whyItWorks: BilingualText;
  ageStages?: AgeStageId[];
}

export interface BookEntry {
  id: string;
  number: number;
  title: string;
  subtitle?: string;
  malayTitle?: string;
  authors: string[];
  year: number | string;
  pillar: Pillar;
  ageStages: AgeStageId[];
  topics: string[];
  oneLineEssence: BilingualText;
  coreThesis: BilingualText;
  signatureFrameworks: BookFramework[];
  keyTakeaways: BilingualText[];
  inTheMomentScripts: ParentScript[];
  abiLens: BilingualText;
  ummiLens: BilingualText;
  ageShift: BilingualText;
  nuanceAndIntegration: BilingualText;
  malaysianContext?: BilingualText;
  verifiedSources: string[];
}

export interface AgeStageGuide {
  id: AgeStageId;
  ageRange: BilingualText;
  title: BilingualText;
  headline: BilingualText;
  brainAndSoulState: BilingualText;
  primaryDevelopmentalTask: BilingualText;
  stopDoing: BilingualText[];
  startDoing: BilingualText[];
  islamicMilestones: BilingualText[];
  keyScripts: ParentScript[];
  essentialBookNumbers: number[];
}

export interface PerspectiveAnchor {
  summary: BilingualText;
  bookNumbers: number[];
}

export interface CrisisPlaybook {
  id: string;
  severity?: 'everyday' | 'high-stakes';
  title: BilingualText;
  triggerMoment: BilingualText;
  ageStages: AgeStageId[];
  urgencyNote: BilingualText;
  step1RegulateParent: BilingualText;
  step2BeneathBehavior: BilingualText;
  scripts: ParentScript[];
  sciencePerspective: PerspectiveAnchor;
  practicePerspective: PerspectiveAnchor;
  islamicPerspective: PerspectiveAnchor;
  longTermPrevention: BilingualText[];
}

export interface ConvergenceLaw {
  id: string;
  title: BilingualText;
  principle: BilingualText;
  scienceAnchor: PerspectiveAnchor;
  practiceAnchor: PerspectiveAnchor;
  islamicAnchor: PerspectiveAnchor;
  dailyHabit: BilingualText;
}

export interface ParentPillarItem {
  title: BilingualText;
  summary: BilingualText;
  practice?: BilingualText;
  bookNumbers?: number[];
}

export interface RuptureRepairStep {
  stepTitle: BilingualText;
  detail: BilingualText;
  script: BilingualText;
}

export interface ShuraAgendaItem {
  title: BilingualText;
  minutes: number | string;
  purpose: BilingualText;
  prompt: BilingualText;
}

export interface SingleParentTrack {
  id: 'single-mother-son' | 'single-father-daughter' | 'solo-village';
  title: BilingualText;
  subtitle: BilingualText;
  realityCheck: BilingualText;
  keyPrinciples: BilingualText[];
  avoidTraps: BilingualText[];
  mentorVillagePlan: BilingualText;
  scripts: ParentScript[];
  bookNumbers: number[];
}

export interface CrisisHelpline {
  name: string;
  contact: string;
  region: BilingualText;
  whenToCall: BilingualText;
}

export interface SingleParentGuide {
  intro: BilingualText;
  tracks: SingleParentTrack[];
  helplines: CrisisHelpline[];
}

export interface AbiUmmiSection {
  fatherhoodPillars: ParentPillarItem[];
  motherhoodPillars: ParentPillarItem[];
  coParentingAlignment: ParentPillarItem[];
  ruptureRepairSteps: RuptureRepairStep[];
  innerChildReflectionPrompts: BilingualText[];
  weeklyFamilyShuraAgenda: ShuraAgendaItem[];
  singleParentGuide: SingleParentGuide;
}

export type ParentRole =
  | 'abi'
  | 'ummi'
  | 'both'
  | 'single-father'
  | 'single-mother';
export type LearningStyle = 'visual' | 'audio' | 'quick' | 'scholar';
export type TraditionLens = 'integrated' | 'devotional' | 'universal';
export type ChallengeFocus =
  | 'calm'
  | 'emotions'
  | 'sleep'
  | 'screens'
  | 'siblings'
  | 'faith'
  | 'teens'
  | 'healing';

export interface ChildProfile {
  id: string;
  name: string;
  stage: AgeStageId;
}

export interface FamilyProfile {
  configured: boolean;
  role: ParentRole;
  parentName: string;
  children: ChildProfile[];
  activeChildId: string | null;
  learningStyle: LearningStyle;
  traditionLens: TraditionLens;
  focuses: ChallengeFocus[];
}

export type StudioTab =
  | 'brain'
  | 'scenario'
  | 'tarbiyah'
  | 'translator'
  | 'reset'
  | 'neurobiology';

export interface CurriculumModule {
  id: string;
  stepNumber: number;
  estimatedMinutes: number;
  title: BilingualText;
  subtitle: BilingualText;
  oldMyth: BilingualText;
  newUnderstanding: BilingualText;
  actionSteps: BilingualText[];
  universalReflection: BilingualText;
  scienceAndTraditionNote: BilingualText;
  recommendedLab: StudioTab;
  bookNumbers: number[];
  wisdomIds: string[];
}

export interface QuickIssueLink {
  id: string;
  title: BilingualText;
  subtitle: BilingualText;
  targetType: 'playbook' | 'lab';
  targetId: string;
}

export interface SacredWisdomItem {
  id: string;
  category: 'quran' | 'dua' | 'prophetic';
  sourceRef: BilingualText;
  title: BilingualText;
  arabic: string;
  transliteration: string;
  translation: BilingualText;
  universalReflection: BilingualText;
  scienceBridge: BilingualText;
  whenToUse: BilingualText;
  relatedBookNumbers: number[];
}

export interface NeurobiologyThinker {
  id: string;
  name: string;
  landmarkWork: string;
  field: BilingualText;
  coreDiscovery: BilingualText;
  forParentsInConflict: BilingualText;
  forUnderstandingChildren: BilingualText;
  cautionOrBridge: BilingualText;
  verifiedSource: string;
}

export interface SexEdStageGuide {
  id: AgeStageId;
  ageRange: BilingualText;
  title: BilingualText;
  coreTheme: BilingualText;
  whatToTeach: BilingualText[];
  digitalAndSocialGuardrails: BilingualText[];
  parentScript: ParentScript;
  islamicAndUniversalAnchor: BilingualText;
}

export interface LovePathwayComparison {
  id: 'unregulated-infatuation' | 'covenant-first-love';
  title: BilingualText;
  subtitle: BilingualText;
  dopamineState: BilingualText;
  prefrontalJudgment: BilingualText;
  oxytocinAttachment: BilingualText;
  cognitiveAndSocialOutcome: BilingualText;
  protectiveGuidance: BilingualText[];
}

export interface CuratedVideo {
  id: string;
  youtubeId: string;
  pillar: Pillar;
  title: string;
  channel: string;
  durationLabel: string;
  videoLang: 'en' | 'bm';
  whyItHelps: BilingualText;
  relatedBookNumbers: number[];
}

export type ShortExploreTarget =
  | { kind: 'playbook'; playbookId: string }
  | { kind: 'studio'; tab: StudioTab }
  | { kind: 'stage'; stageId: AgeStageId }
  | {
      kind: 'view';
      view:
        | 'start'
        | 'compass'
        | 'playbooks'
        | 'library'
        | 'abi-ummi'
        | 'convergence';
    };

export interface AtlasShort {
  id: string;
  youtubeId: string;
  pillar: Pillar;
  title: string;
  channel: string;
  durationLabel: string;
  videoLang: 'en' | 'bm';
  hook: BilingualText;
  exploreLabel: BilingualText;
  target: ShortExploreTarget;
}

