import type { BilingualText, ParentScript } from '../../types/parenting';
import type { PosterArtId } from '../posterCopy/types';

export type SpecialNeedsSubpage =
  | 'overview'
  | 'adhd'
  | 'autism'
  | 'dyslexia-learning'
  | 'speech-delay'
  | 'sensory-spd'
  | 'gdd-down-syndrome'
  | 'malaysia-pathway';

export type SpecialNeedsConditionId = Exclude<
  SpecialNeedsSubpage,
  'overview' | 'malaysia-pathway'
>;

export interface ConditionMythReality {
  myth: BilingualText;
  reality: BilingualText;
}

export interface ConditionAgeSign {
  ageBand: BilingualText;
  signs: BilingualText[];
}

export interface ConditionStrategyGroup {
  title: BilingualText;
  summary: BilingualText;
  steps: BilingualText[];
}

export interface ConditionSubtype {
  name: BilingualText;
  detail: BilingualText;
}

export interface ConditionSupportPath {
  therapyOrSupport: BilingualText;
  role: BilingualText;
  malaysiaAccess: BilingualText;
}

export interface ConditionRahmahLens {
  principle: BilingualText;
  worshipAdaptation: BilingualText;
  duaOrAnchor: BilingualText;
}

export interface SpecialNeedsConditionGuide {
  id: SpecialNeedsConditionId;
  shortLabel: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  oneLineCompass: BilingualText;
  posterHook: BilingualText;
  posterLine: BilingualText;
  posterArtId: PosterArtId;
  whatItIs: BilingualText;
  subtypesOrSpectrum: ConditionSubtype[];
  brainAndNervousSystem: BilingualText;
  hiddenStrengths: BilingualText[];
  commonCoOccurrences: BilingualText;
  earlySignsByAge: ConditionAgeSign[];
  mythsVsReality: ConditionMythReality[];
  dailyHomeToolkit: ConditionStrategyGroup[];
  parentScripts: ParentScript[];
  schoolAndTherapySupport: ConditionSupportPath[];
  islamicAndRahmahLens: ConditionRahmahLens;
  whenToSeekImmediateEvaluation: BilingualText[];
  relatedBookNumbers: number[];
  relatedPlaybookIds: string[];
  verifiedSources: string[];
}

export type ObservationCategory =
  | 'attention-impulse'
  | 'social-communication'
  | 'reading-writing'
  | 'speech-language'
  | 'sensory-motor'
  | 'global-milestones';

export interface ObservationSignal {
  id: string;
  category: ObservationCategory;
  prompt: BilingualText;
  suggestsSubpages: SpecialNeedsConditionId[];
  gentleTip: BilingualText;
}

export interface SpecialNeedsOverviewData {
  heroTitle: BilingualText;
  heroLead: BilingualText;
  compassionAnchor: BilingualText;
  clinicalDisclaimer: BilingualText;
  neurodiversityPillars: {
    title: BilingualText;
    detail: BilingualText;
  }[];
  coOccurrenceNote: BilingualText;
  observationSignals: ObservationSignal[];
  relatedBookNumbers: number[];
}

export interface MalaysiaPathwayStep {
  stepNumber: number;
  agency: string;
  title: BilingualText;
  whatHappens: BilingualText;
  documentsToBring: BilingualText[];
  keyBenefitsOrNotes: BilingualText[];
}

export interface MalaysiaSupportOrg {
  name: string;
  focus: BilingualText;
  services: BilingualText;
  accessNote: BilingualText;
}

export interface DoctorVisitPrepItem {
  id: string;
  category: BilingualText;
  item: BilingualText;
  whyItHelps: BilingualText;
}

export interface ParentBurnoutPillar {
  title: BilingualText;
  detail: BilingualText;
  dailyMicroHabit: BilingualText;
}

export interface MalaysiaPathwayGuide {
  title: BilingualText;
  subtitle: BilingualText;
  intro: BilingualText;
  clinicalDisclaimer: BilingualText;
  steps: MalaysiaPathwayStep[];
  kadOkuMyths: ConditionMythReality[];
  supportOrganizations: MalaysiaSupportOrg[];
  stigmaScripts: ParentScript[];
  parentBurnoutShield: ParentBurnoutPillar[];
  doctorVisitChecklist: DoctorVisitPrepItem[];
  relatedBookNumbers: number[];
  verifiedSources: string[];
}
