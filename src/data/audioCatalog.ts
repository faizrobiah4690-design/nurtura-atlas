import type { Lang } from '../types/parenting';
import { CURRICULUM_MODULES } from './curriculum';
import { SACRED_WISDOM } from './sacredWisdom';
import { CRISIS_PLAYBOOKS } from './playbooks';
import { ABI_UMMI_GUIDE } from './abiUmmi';
import { AGE_STAGES } from './stages';
import { ALL_BOOKS } from './books';
import {
  BRAIN_STATE_ZONES,
  SCENARIO_DILEMMAS,
  SCRIPT_TRANSLATIONS,
  TARBIYAH_WEDGES,
} from './interactiveLabs';
import {
  LOVE_PATHWAYS,
  NEUROBIOLOGY_THINKERS,
  SEX_ED_STAGES,
} from './neurobiologyLove';

const AUDIO_CACHE_VERSION = 'full392v1';

const CONFLICT_BUCKETS = ['high-parent', 'high-child', 'medium', 'low'] as const;

function makeTrackUrls(id: string): { en: string; bm: string } {
  return {
    en: `/media/audio/${id}-en.mp3`,
    bm: `/media/audio/${id}-bm.mp3`,
  };
}

function buildAudioTrackUrls(): Record<string, { en: string; bm: string }> {
  const urls: Record<string, { en: string; bm: string }> = {
    'family-brief': makeTrackUrls('family-brief'),
  };

  for (const mod of CURRICULUM_MODULES) {
    const id = `curriculum-module-${mod.id}`;
    urls[id] = makeTrackUrls(id);
  }

  for (const item of SACRED_WISDOM) {
    const id = `wisdom-audio-${item.id}`;
    urls[id] = makeTrackUrls(id);
  }

  for (const pb of CRISIS_PLAYBOOKS) {
    const id = `playbook-${pb.id}`;
    urls[id] = makeTrackUrls(id);
  }

  for (const track of ABI_UMMI_GUIDE.singleParentGuide.tracks) {
    const id = `single-parent-${track.id}`;
    urls[id] = makeTrackUrls(id);
  }

  for (const stage of AGE_STAGES) {
    const id = `stage-audio-${stage.id}`;
    urls[id] = makeTrackUrls(id);
  }

  for (const book of ALL_BOOKS) {
    const id = `book-audio-${book.number}`;
    urls[id] = makeTrackUrls(id);
  }

  for (const zone of BRAIN_STATE_ZONES) {
    const id = `brain-zone-${zone.id}`;
    urls[id] = makeTrackUrls(id);
  }

  for (const dilemma of SCENARIO_DILEMMAS) {
    for (const choice of dilemma.choices) {
      const id = `scenario-${dilemma.id}-${choice.id}`;
      urls[id] = makeTrackUrls(id);
    }
  }

  for (const item of SCRIPT_TRANSLATIONS) {
    const id = `script-translator-${item.id}`;
    urls[id] = makeTrackUrls(id);
  }

  for (const wedge of TARBIYAH_WEDGES) {
    for (const stage of AGE_STAGES) {
      const id = `tarbiyah-${wedge.id}-${stage.id}`;
      urls[id] = makeTrackUrls(id);
    }
  }

  for (const pathway of LOVE_PATHWAYS) {
    const id = `love-pathway-${pathway.id}`;
    urls[id] = makeTrackUrls(id);
  }

  for (const stage of SEX_ED_STAGES) {
    const id = `sexed-${stage.id}`;
    urls[id] = makeTrackUrls(id);
  }

  for (const thinker of NEUROBIOLOGY_THINKERS) {
    const id = `thinker-${thinker.id}`;
    urls[id] = makeTrackUrls(id);
  }

  for (const bucket of CONFLICT_BUCKETS) {
    const id = `neurobiology-conflict-${bucket}`;
    urls[id] = makeTrackUrls(id);
  }

  return urls;
}

export const AUDIO_TRACK_URLS: Record<string, { en: string; bm: string }> =
  buildAudioTrackUrls();

const PLAYBOOK_STAGE_SUFFIX_RE = /-(all|newborn|toddler|early|middle|teen|adult)$/;

export function getPreRenderedAudioUrl(trackId: string, lang: Lang): string | null {
  let rawUrl: string | null = null;
  if (AUDIO_TRACK_URLS[trackId]) {
    rawUrl = AUDIO_TRACK_URLS[trackId][lang];
  } else if (trackId.startsWith('family-brief-') && AUDIO_TRACK_URLS['family-brief']) {
    rawUrl = AUDIO_TRACK_URLS['family-brief'][lang];
  } else if (
    trackId === 'playbook-repair-after-yelling' &&
    AUDIO_TRACK_URLS['playbook-repairing-after-losing-temper']
  ) {
    rawUrl = AUDIO_TRACK_URLS['playbook-repairing-after-losing-temper'][lang];
  } else if (trackId.startsWith('playbook-audio-')) {
    const baseId = trackId.slice('playbook-audio-'.length).replace(PLAYBOOK_STAGE_SUFFIX_RE, '');
    const key = `playbook-${baseId}`;
    if (AUDIO_TRACK_URLS[key]) {
      rawUrl = AUDIO_TRACK_URLS[key][lang];
    }
  } else if (trackId.startsWith('playbook-')) {
    const stripped = trackId.replace(PLAYBOOK_STAGE_SUFFIX_RE, '');
    if (AUDIO_TRACK_URLS[stripped]) {
      rawUrl = AUDIO_TRACK_URLS[stripped][lang];
    }
  }
  return rawUrl ? `${rawUrl}?v=${AUDIO_CACHE_VERSION}` : null;
}
