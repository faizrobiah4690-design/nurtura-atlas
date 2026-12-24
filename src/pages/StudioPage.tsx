import { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  Brain,
  Compass,
  GitBranch,
  MessageSquareQuote,
  SlidersHorizontal,
  Wind,
} from 'lucide-react';
import type {
  BilingualText,
  BookEntry,
  ChildProfile,
  CuratedVideo,
  FamilyProfile,
  Lang,
  StudioTab,
} from '../types/parenting';
import type { AudioTrack } from '../audio/speechEngine';
import type { ResetSubView } from '../utils/router';
import type { SharePosterPayload } from '../data/sharePosterCopy';
import {
  BRAIN_STATE_ZONES,
  SCENARIO_DILEMMAS,
  TARBIYAH_WEDGES,
} from '../data/interactiveLabs';
import { AGE_STAGE_LABELS, UI_COPY, t } from '../data/uiCopy';
import { STUDIO_VIDEOS } from '../data/videos/studioVideos';
import {
  STUDIO_BRAIN_ZONE_VIDEOS,
  STUDIO_NEURO_VIDEOS,
  STUDIO_RESET_SOUNDSCAPE_VIDEOS,
  STUDIO_TRANSLATOR_VIDEOS,
  type StudioBrainZoneId,
  type StudioNeuroSubView,
  type StudioTranslatorCategory,
} from '../data/videos/studioDeepLabVideos';
import {
  STUDIO_SCENARIO_VIDEOS,
  STUDIO_TARBIYAH_VIDEOS,
  type StudioScenarioId,
  type StudioTarbiyahId,
} from '../data/videos/studioScenarioTarbiyahVideos';
import { CuratedVideoSection } from '../components/CuratedVideoSection';
import { BrainStateLab } from '../components/interactive/BrainStateLab';
import { ScenarioSimulatorLab } from '../components/interactive/ScenarioSimulatorLab';
import { TarbiyahWheelLab } from '../components/interactive/TarbiyahWheelLab';
import { ScriptTranslatorLab } from '../components/interactive/ScriptTranslatorLab';
import { LoveEmotionLab } from '../components/interactive/LoveEmotionLab';
import { BreathingResetWidget } from '../components/BreathingResetWidget';

const TABS: {
  id: StudioTab;
  label: { en: string; bm: string };
}[] = [
  { id: 'brain', label: { en: 'Brain State', bm: 'Keadaan Otak' } },
  { id: 'scenario', label: { en: 'Scenario Simulator', bm: 'Simulator Situasi' } },
  { id: 'tarbiyah', label: { en: '7-Pillar Wheel', bm: 'Roda 7 Teras' } },
  { id: 'translator', label: { en: 'Script Translator', bm: 'Penterjemah Skrip' } },
  { id: 'neurobiology', label: { en: 'Emotion, Love & Dignity', bm: 'Emosi, Cinta & Maruah' } },
  { id: 'reset', label: { en: '60s Reset & Sound', bm: 'Jeda 60s & Bunyi' } },
];

const BRAIN_ZONE_IDS: readonly StudioBrainZoneId[] = [
  'calm',
  'spark',
  'flipping',
  'storm',
];
const SCENARIO_IDS: readonly StudioScenarioId[] = [
  'toddler-dinner-throw',
  'sibling-hitting',
  'bedtime-stall',
  'age8-lying',
  'salah-refusal',
  'teen-slammed-door',
];
const TARBIYAH_IDS: readonly StudioTarbiyahId[] = [
  'iman',
  'akhlaq',
  'jasmani',
  'aqli',
  'nafsiyyah',
  'ijtimai',
  'haya',
];
const TRANSLATOR_CATEGORIES: readonly ('all' | StudioTranslatorCategory)[] = [
  'all',
  'calm',
  'emotions',
  'siblings',
  'faith',
  'screens',
  'teens',
];
const NEURO_SUBVIEWS: readonly StudioNeuroSubView[] = [
  'conflict',
  'love',
  'sexed',
  'pioneers',
];
const RESET_SUBVIEWS: readonly ResetSubView[] = ['breath', 'soundscape'];

const TRANSLATOR_LABELS: Record<'all' | StudioTranslatorCategory, BilingualText> = {
  all: { en: 'All 12 Phrases', bm: 'Semua 12 Ayat' },
  calm: { en: 'Calm & Limits', bm: 'Tenang & Batas' },
  emotions: { en: 'Big Emotions', bm: 'Emosi Besar' },
  siblings: { en: 'Siblings', bm: 'Adik-Beradik' },
  faith: { en: 'Faith & Salah', bm: 'Iman & Solat' },
  screens: { en: 'Screens', bm: 'Skrin' },
  teens: { en: 'School & Teens', bm: 'Sekolah & Remaja' },
};

const NEURO_LABELS: Record<StudioNeuroSubView, BilingualText> = {
  conflict: { en: 'Conflict & Hijack', bm: 'Konflik & Rampasan Emosi' },
  love: { en: 'Biology of Love', bm: 'Biologi Cinta' },
  sexed: { en: 'Modesty & Sex Ed (0-18+)', bm: 'Maruah & Pendidikan Seksual' },
  pioneers: { en: '10 Neurobiology Pioneers', bm: '10 Perintis Neurobiologi' },
};

export function StudioPage({
  lang,
  profile,
  activeChild,
  initialTab = 'brain',
  subTopic,
  onTabChange,
  onSubTopicChange,
  booksByNumber,
  onOpenBook,
  onPlayAudio,
  onOpenProfile,
  onSharePoster,
}: {
  lang: Lang;
  profile: FamilyProfile;
  activeChild: ChildProfile | null;
  initialTab?: StudioTab;
  subTopic?: string;
  onTabChange?: (tab: StudioTab) => void;
  onSubTopicChange?: (tab: StudioTab, subTopic: string) => void;
  booksByNumber?: Map<number, BookEntry>;
  onOpenBook: (n: number) => void;
  onPlayAudio: (track: AudioTrack) => void;
  onOpenProfile: () => void;
  onSharePoster?: (payload: SharePosterPayload) => void;
}) {
  const [activeTab, setActiveTab] = useState<StudioTab>(initialTab);
  const [brainZone, setBrainZone] = useState<StudioBrainZoneId>('flipping');
  const [scenarioId, setScenarioId] = useState<StudioScenarioId>(() => {
    const matched =
      activeChild &&
      SCENARIO_DILEMMAS.find((s) => s.stage === activeChild.stage)?.id;
    return (matched as StudioScenarioId | undefined) ?? 'toddler-dinner-throw';
  });
  const [tarbiyahId, setTarbiyahId] = useState<StudioTarbiyahId>('iman');
  const [translatorCategory, setTranslatorCategory] = useState<
    'all' | StudioTranslatorCategory
  >('all');
  const [neuroSubView, setNeuroSubView] =
    useState<StudioNeuroSubView>('conflict');
  const [resetSubView, setResetSubView] = useState<ResetSubView>('breath');

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (!subTopic) return;
    if (
      initialTab === 'brain' &&
      (BRAIN_ZONE_IDS as readonly string[]).includes(subTopic)
    ) {
      setBrainZone(subTopic as StudioBrainZoneId);
    } else if (
      initialTab === 'scenario' &&
      (SCENARIO_IDS as readonly string[]).includes(subTopic)
    ) {
      setScenarioId(subTopic as StudioScenarioId);
    } else if (
      initialTab === 'tarbiyah' &&
      (TARBIYAH_IDS as readonly string[]).includes(subTopic)
    ) {
      setTarbiyahId(subTopic as StudioTarbiyahId);
    } else if (
      initialTab === 'translator' &&
      (TRANSLATOR_CATEGORIES as readonly string[]).includes(subTopic)
    ) {
      setTranslatorCategory(subTopic as 'all' | StudioTranslatorCategory);
    } else if (
      initialTab === 'neurobiology' &&
      (NEURO_SUBVIEWS as readonly string[]).includes(subTopic)
    ) {
      setNeuroSubView(subTopic as StudioNeuroSubView);
    } else if (
      initialTab === 'reset' &&
      (RESET_SUBVIEWS as readonly string[]).includes(subTopic)
    ) {
      setResetSubView(subTopic as ResetSubView);
    }
  }, [initialTab, subTopic]);

  const handleSelectTab = (tab: StudioTab) => {
    setActiveTab(tab);
    onTabChange?.(tab);
  };

  const activeSubTopic = useMemo(() => {
    switch (activeTab) {
      case 'brain':
        return brainZone;
      case 'scenario':
        return scenarioId;
      case 'tarbiyah':
        return tarbiyahId;
      case 'translator':
        return translatorCategory;
      case 'neurobiology':
        return neuroSubView;
      case 'reset':
        return resetSubView;
    }
  }, [
    activeTab,
    brainZone,
    neuroSubView,
    resetSubView,
    scenarioId,
    tarbiyahId,
    translatorCategory,
  ]);

  const activeVideoBundle = useMemo<{
    videos: CuratedVideo[];
    heading: BilingualText;
    subtitle: BilingualText;
  }>(() => {
    switch (activeTab) {
      case 'brain': {
        const zone =
          BRAIN_STATE_ZONES.find((z) => z.id === brainZone) ??
          BRAIN_STATE_ZONES[0];
        return {
          videos:
            brainZone === 'flipping'
              ? STUDIO_VIDEOS.brain
              : (STUDIO_BRAIN_ZONE_VIDEOS[brainZone] ?? STUDIO_VIDEOS.brain),
          heading: {
            en: `${UI_COPY.videos.studioBrainHeading.en}: ${zone.stateName.en}`,
            bm: `${UI_COPY.videos.studioBrainHeading.bm}: ${zone.stateName.bm}`,
          },
          subtitle: UI_COPY.videos.studioSubtitle,
        };
      }
      case 'scenario': {
        const sc =
          SCENARIO_DILEMMAS.find((s) => s.id === scenarioId) ??
          SCENARIO_DILEMMAS[0];
        return {
          videos: STUDIO_SCENARIO_VIDEOS[scenarioId] ?? STUDIO_VIDEOS.scenario,
          heading: {
            en: `${UI_COPY.videos.studioScenarioHeading.en}: ${sc.title.en}`,
            bm: `${UI_COPY.videos.studioScenarioHeading.bm}: ${sc.title.bm}`,
          },
          subtitle: {
            en: `Three curated talks tailored to "${sc.title.en}" across brain science, practical scripts, and timeless wisdom.`,
            bm: `Tiga video pilihan khusus untuk "${sc.title.bm}" merangkumi sains otak, skrip praktikal, dan hikmah sepanjang zaman.`,
          },
        };
      }
      case 'tarbiyah': {
        const wedge =
          TARBIYAH_WEDGES.find((w) => w.id === tarbiyahId) ?? TARBIYAH_WEDGES[0];
        return {
          videos: STUDIO_TARBIYAH_VIDEOS[tarbiyahId] ?? STUDIO_VIDEOS.tarbiyah,
          heading: {
            en: `${UI_COPY.videos.studioTarbiyahHeading.en}: ${wedge.name.en}`,
            bm: `${UI_COPY.videos.studioTarbiyahHeading.bm}: ${wedge.name.bm}`,
          },
          subtitle: {
            en: `Three curated talks focused on nurturing ${wedge.shortLabel.en} across science, practice, and Islamic tradition.`,
            bm: `Tiga video pilihan untuk memupuk teras ${wedge.shortLabel.bm} merangkumi sains, amalan, dan tradisi Islam.`,
          },
        };
      }
      case 'translator': {
        const label = TRANSLATOR_LABELS[translatorCategory];
        return {
          videos:
            translatorCategory === 'all'
              ? STUDIO_VIDEOS.translator
              : (STUDIO_TRANSLATOR_VIDEOS[translatorCategory] ??
                STUDIO_VIDEOS.translator),
          heading: {
            en: `${UI_COPY.videos.studioTranslatorHeading.en}: ${label.en}`,
            bm: `${UI_COPY.videos.studioTranslatorHeading.bm}: ${label.bm}`,
          },
          subtitle: UI_COPY.videos.studioSubtitle,
        };
      }
      case 'neurobiology': {
        const label = NEURO_LABELS[neuroSubView];
        return {
          videos:
            neuroSubView === 'sexed'
              ? STUDIO_VIDEOS.neurobiology
              : (STUDIO_NEURO_VIDEOS[neuroSubView] ?? STUDIO_VIDEOS.neurobiology),
          heading: {
            en: `${UI_COPY.videos.studioNeuroHeading.en}: ${label.en}`,
            bm: `${UI_COPY.videos.studioNeuroHeading.bm}: ${label.bm}`,
          },
          subtitle: UI_COPY.videos.studioSubtitle,
        };
      }
      case 'reset': {
        return {
          videos:
            resetSubView === 'soundscape'
              ? STUDIO_RESET_SOUNDSCAPE_VIDEOS
              : STUDIO_VIDEOS.reset,
          heading: UI_COPY.videos.studioResetHeading,
          subtitle: UI_COPY.videos.studioSubtitle,
        };
      }
    }
  }, [
    activeTab,
    brainZone,
    neuroSubView,
    resetSubView,
    scenarioId,
    tarbiyahId,
    translatorCategory,
  ]);

  const roleLabel =
    profile.role === 'abi'
      ? lang === 'bm'
        ? 'Ayah'
        : 'Father'
      : profile.role === 'ummi'
        ? lang === 'bm'
          ? 'Ibu'
          : 'Mother'
        : profile.role === 'single-father'
          ? lang === 'bm'
            ? 'Ayah Tunggal'
            : 'Single Father'
          : profile.role === 'single-mother'
            ? lang === 'bm'
              ? 'Ibu Tunggal'
              : 'Single Mother'
            : lang === 'bm'
              ? 'Ibu & Ayah'
              : 'Parents';

  return (
    <div className="mx-auto max-w-[1240px] px-4 py-8 sm:px-6">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-6">
        <div className="max-w-3xl">
          <h1 className="font-display text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
            {lang === 'bm'
              ? 'Kuatkan fikir, tenangkan jiwa sebelum mendidik anak.'
              : 'Practice calm leadership before the storm arrives.'}
          </h1>
          <p className="mt-2.5 text-base leading-relaxed text-[var(--ink-secondary)]">
            {lang === 'bm'
              ? 'Niat ibu dan ayah selalunya tulus, namun ketegangan mudah menguji kesabaran. Gunakan enam makmal amali ini untuk memahami otak anak, biologi emosi dan cinta, pilihan kata yang sampai ke hati, serta jeda tenang 60 saat.'
              : 'Six hands-on labs uniting brain visuals, emotion and love neurobiology, branching dilemmas, the seven-pillar nurture compass, script translation, and a 60-second reset.'}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenProfile}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-primary)]"
        >
          <SlidersHorizontal className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
          <span>
            {activeChild
              ? `${roleLabel} · ${activeChild.name} (${t(AGE_STAGE_LABELS[activeChild.stage], lang)})`
              : lang === 'bm'
                ? 'Suaikan Profil Keluarga'
                : 'Personalize Family'}
          </span>
        </button>
      </header>

      <nav
        aria-label={lang === 'bm' ? 'Makmal studio interaktif' : 'Interactive studio labs'}
        className="mt-5 flex flex-nowrap gap-1 overflow-x-auto border-b border-[var(--border-hairline)] sm:gap-2"
      >
        {TABS.map((tab) => {
          const active = activeTab === tab.id;
          const Icon =
            tab.id === 'brain'
              ? Brain
              : tab.id === 'scenario'
                ? GitBranch
                : tab.id === 'tarbiyah'
                  ? Compass
                  : tab.id === 'translator'
                    ? MessageSquareQuote
                    : tab.id === 'neurobiology'
                      ? Activity
                      : Wind;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleSelectTab(tab.id)}
              aria-pressed={active}
              className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap border-b-2 px-3 py-2.5 text-sm transition-colors ${
                active
                  ? 'border-[var(--accent-primary)] font-semibold text-[var(--accent-primary)]'
                  : 'border-transparent font-medium text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{tab.label[lang]}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-6">
        {activeTab === 'brain' && (
          <BrainStateLab
            lang={lang}
            activeZoneId={brainZone}
            onZoneChange={(zone) => {
              setBrainZone(zone);
              onSubTopicChange?.('brain', zone);
            }}
            onOpenBook={onOpenBook}
            onPlayAudio={onPlayAudio}
            onSharePoster={onSharePoster}
          />
        )}
        {activeTab === 'scenario' && (
          <ScenarioSimulatorLab
            lang={lang}
            activeChildStage={activeChild?.stage}
            selectedScenarioId={scenarioId}
            onScenarioChange={(id) => {
              setScenarioId(id);
              onSubTopicChange?.('scenario', id);
            }}
            onOpenBook={onOpenBook}
            onPlayAudio={onPlayAudio}
            onSharePoster={onSharePoster}
          />
        )}
        {activeTab === 'tarbiyah' && (
          <TarbiyahWheelLab
            lang={lang}
            activeChildStage={activeChild?.stage}
            selectedWedgeId={tarbiyahId}
            onWedgeChange={(id) => {
              setTarbiyahId(id);
              onSubTopicChange?.('tarbiyah', id);
            }}
            onOpenBook={onOpenBook}
            onPlayAudio={onPlayAudio}
            onSharePoster={onSharePoster}
          />
        )}
        {activeTab === 'translator' && (
          <ScriptTranslatorLab
            lang={lang}
            activeCategory={translatorCategory}
            onCategoryChange={(cat) => {
              setTranslatorCategory(cat);
              onSubTopicChange?.('translator', cat);
            }}
            onOpenBook={onOpenBook}
            onPlayAudio={onPlayAudio}
            onSharePoster={onSharePoster}
          />
        )}
        {activeTab === 'neurobiology' && (
          <LoveEmotionLab
            lang={lang}
            activeChildStage={activeChild?.stage}
            activeSubView={neuroSubView}
            onSubViewChange={(sv) => {
              setNeuroSubView(sv);
              onSubTopicChange?.('neurobiology', sv);
            }}
            onPlayAudio={onPlayAudio}
            onSharePoster={onSharePoster}
          />
        )}
        {activeTab === 'reset' && (
          <BreathingResetWidget
            lang={lang}
            subView={resetSubView}
            onSubViewChange={(sv) => {
              setResetSubView(sv);
              onSubTopicChange?.('reset', sv);
            }}
            onSharePoster={onSharePoster}
          />
        )}
      </div>

      <div className="mt-8">
        <CuratedVideoSection
          videos={activeVideoBundle.videos}
          contextKey={`studio-${activeTab}-${activeSubTopic}`}
          lang={lang}
          traditionLens={profile.traditionLens}
          booksByNumber={booksByNumber}
          onSelectBook={onOpenBook}
          heading={activeVideoBundle.heading}
          subtitle={activeVideoBundle.subtitle}
        />
      </div>
    </div>
  );
}
