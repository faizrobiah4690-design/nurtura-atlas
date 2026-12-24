export * from './types';

import type { SpecialNeedsConditionGuide, SpecialNeedsConditionId } from './types';
import { SPECIAL_NEEDS_OVERVIEW } from './overview';
import { ADHD_GUIDE } from './adhd';
import { AUTISM_GUIDE } from './autism';
import { DYSLEXIA_GUIDE } from './dyslexia';
import { SPEECH_DELAY_GUIDE } from './speechDelay';
import { SENSORY_GUIDE } from './sensory';
import { GDD_DOWN_SYNDROME_GUIDE } from './gddDownSyndrome';
import { MALAYSIA_PATHWAY } from './malaysiaPathway';

export { SPECIAL_NEEDS_OVERVIEW, MALAYSIA_PATHWAY };

export const SPECIAL_NEEDS_CONDITIONS: SpecialNeedsConditionGuide[] = [
  ADHD_GUIDE,
  AUTISM_GUIDE,
  DYSLEXIA_GUIDE,
  SPEECH_DELAY_GUIDE,
  SENSORY_GUIDE,
  GDD_DOWN_SYNDROME_GUIDE,
];

export const SPECIAL_NEEDS_BY_ID: Record<
  SpecialNeedsConditionId,
  SpecialNeedsConditionGuide
> = {
  adhd: ADHD_GUIDE,
  autism: AUTISM_GUIDE,
  'dyslexia-learning': DYSLEXIA_GUIDE,
  'speech-delay': SPEECH_DELAY_GUIDE,
  'sensory-spd': SENSORY_GUIDE,
  'gdd-down-syndrome': GDD_DOWN_SYNDROME_GUIDE,
};

export function getSpecialNeedsCondition(
  id: SpecialNeedsConditionId
): SpecialNeedsConditionGuide {
  return SPECIAL_NEEDS_BY_ID[id];
}
