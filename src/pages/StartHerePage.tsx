import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CloudRain,
  Eye,
  Headphones,
  Share2,
} from 'lucide-react';
import type {
  BookEntry,
  CrisisPlaybook,
  CurriculumModule,
  FamilyProfile,
  Lang,
  SacredWisdomItem,
  StudioTab,
} from '../types/parenting';
import type { AudioTrack } from '../audio/speechEngine';
import type { StartTab } from '../utils/router';
import type { SpecialNeedsSubpage } from '../data/specialNeeds/types';
import { startAmbient, stopAmbient } from '../audio/soundEngine';
import {
  buildCurriculumOverviewPoster,
  buildCurriculumStepPoster,
  buildWisdomPoster,
  type SharePosterPayload,
} from '../data/sharePosterCopy';
import { CURRICULUM_MODULES, QUICK_ISSUE_LINKS } from '../data/curriculum';
import { SACRED_WISDOM } from '../data/sacredWisdom';
import { CURRICULUM_VIDEOS } from '../data/videoCatalog';
import { START_SUBPAGE_VIDEOS } from '../data/videos/pageSubpageVideos';
import { UI_COPY, t } from '../data/uiCopy';
import { BookCitationLinks } from '../components/pillarMeta';
import { CuratedVideoSection } from '../components/CuratedVideoSection';
import { useLocalStorageState } from '../hooks/usePersistentState';

function buildModuleAudioTrack(mod: CurriculumModule): AudioTrack {
  return {
    id: `curriculum-module-${mod.id}`,
    title: {
      en: `Step ${mod.stepNumber}: ${mod.title.en}`,
      bm: `Langkah ${mod.stepNumber}: ${mod.title.bm}`,
    },
    subtitle: mod.subtitle,
    sourceBookNumber: mod.bookNumbers[0],
    segments: [
      {
        heading: UI_COPY.startHere.oldMyth,
        text: mod.oldMyth,
      },
      {
        heading: UI_COPY.startHere.newUnderstanding,
        text: mod.newUnderstanding,
      },
      {
        heading: UI_COPY.startHere.actionSteps,
        text: {
          en: mod.actionSteps.map((s) => s.en).join('. '),
          bm: mod.actionSteps.map((s) => s.bm).join('. '),
        },
      },
      {
        heading: UI_COPY.startHere.universalReflection,
        text: mod.universalReflection,
      },
    ],
  };
}

function buildWisdomAudioTrack(item: SacredWisdomItem): AudioTrack {
  return {
    id: `wisdom-audio-${item.id}`,
    title: item.title,
    subtitle: item.sourceRef,
    sourceBookNumber: item.relatedBookNumbers[0],
    segments: [
      {
        heading: item.sourceRef,
        text: item.translation,
      },
      {
        heading: UI_COPY.startHere.universalReflection,
        text: item.universalReflection,
      },
      {
        heading: UI_COPY.startHere.scienceBridge,
        text: item.scienceBridge,
      },
    ],
  };
}

export function StartHerePage({
  lang,
  profile,
  booksByNumber,
  playbooks,
  activeTab: controlledTab,
  onTabChange,
  activeStepNum: controlledStepNum,
  onStepChange,
  onSelectBook,
  onOpenPlaybook,
  onOpenStudioTab,
  onPlayAudio,
  onStopAudio,
  onSharePoster,
  onStepCompleted,
  onOpenSpecialNeeds,
}: {
  lang: Lang;
  profile: FamilyProfile;
  booksByNumber: Map<number, BookEntry>;
  playbooks: CrisisPlaybook[];
  activeTab?: StartTab;
  onTabChange?: (tab: StartTab) => void;
  activeStepNum?: number;
  onStepChange?: (stepNumber: number) => void;
  onSelectBook: (bookNumber: number) => void;
  onOpenPlaybook: (playbookId: string) => void;
  onOpenStudioTab: (tab: StudioTab) => void;
  onPlayAudio: (track: AudioTrack) => void;
  onStopAudio?: () => void;
  onSharePoster: (payload: SharePosterPayload) => void;
  onStepCompleted?: (stepNumber: number) => void;
  onOpenSpecialNeeds?: (subpage: SpecialNeedsSubpage) => void;
}) {
  const [completedSteps, setCompletedSteps] = useLocalStorageState<number[]>(
    'roots-wings-curriculum-v1',
    []
  );
  const [internalTab, setInternalTab] = useState<StartTab>('curriculum');
  const [internalStepNum, setInternalStepNum] = useState<number>(() => {
    const firstIncomplete = CURRICULUM_MODULES.find(
      (m) => !completedSteps.includes(m.stepNumber)
    );
    return firstIncomplete?.stepNumber ?? 1;
  });

  const activeTab = controlledTab ?? internalTab;
  const activeStepNum = controlledStepNum ?? internalStepNum;

  const setActiveTab = (tab: StartTab) => {
    if (controlledTab === undefined) {
      setInternalTab(tab);
    }
    onTabChange?.(tab);
  };

  const setActiveStepNum = (stepNumber: number) => {
    if (controlledStepNum === undefined) {
      setInternalStepNum(stepNumber);
    }
    onStepChange?.(stepNumber);
  };
  const [showAllSteps, setShowAllSteps] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [rainActive, setRainActive] = useState(false);
  const [quickFilter, setQuickFilter] = useState<
    'all' | 'everyday' | 'high-stakes' | 'lab'
  >('all');
  const [wisdomFilter, setWisdomFilter] = useState<
    'all' | 'quran' | 'dua' | 'prophetic'
  >('all');
  const stepPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return () => {
      if (rainActive) {
        stopAmbient();
      }
    };
  }, [rainActive]);

  const toggleRain = () => {
    if (rainActive) {
      stopAmbient();
      setRainActive(false);
    } else {
      void startAmbient('rain');
      setRainActive(true);
    }
  };

  const toggleFocusMode = () => {
    if (focusMode && rainActive) {
      stopAmbient();
      setRainActive(false);
    }
    if (!focusMode) {
      setActiveTab('curriculum');
      setShowAllSteps(false);
    }
    setFocusMode((prev) => !prev);
  };

  const toggleStep = (stepNumber: number) => {
    const willComplete = !completedSteps.includes(stepNumber);
    setCompletedSteps((prev) =>
      prev.includes(stepNumber)
        ? prev.filter((s) => s !== stepNumber)
        : [...prev, stepNumber]
    );
    if (willComplete) {
      onStepCompleted?.(stepNumber);
    }
  };

  const completedCount = CURRICULUM_MODULES.filter((m) =>
    completedSteps.includes(m.stepNumber)
  ).length;
  const progressRatio =
    CURRICULUM_MODULES.length > 0 ? completedCount / CURRICULUM_MODULES.length : 0;

  const nextIncompleteStep =
    CURRICULUM_MODULES.find((m) => !completedSteps.includes(m.stepNumber))
      ?.stepNumber ?? 1;

  const playbookSeverityMap = useMemo(() => {
    const map = new Map<string, 'everyday' | 'high-stakes'>();
    for (const pb of playbooks) {
      map.set(pb.id, pb.severity === 'high-stakes' ? 'high-stakes' : 'everyday');
    }
    return map;
  }, [playbooks]);

  const filteredQuickLinks = useMemo(() => {
    if (quickFilter === 'all') return QUICK_ISSUE_LINKS;
    if (quickFilter === 'lab') {
      return QUICK_ISSUE_LINKS.filter((l) => l.targetType === 'lab');
    }
    return QUICK_ISSUE_LINKS.filter(
      (l) =>
        l.targetType === 'playbook' &&
        playbookSeverityMap.get(l.targetId) === quickFilter
    );
  }, [playbookSeverityMap, quickFilter]);

  const filteredWisdom = useMemo(() => {
    if (wisdomFilter === 'all') return SACRED_WISDOM;
    return SACRED_WISDOM.filter((w) => w.category === wisdomFilter);
  }, [wisdomFilter]);

  const wisdomVideos = useMemo(() => {
    if (wisdomFilter === 'all') {
      return START_SUBPAGE_VIDEOS['wisdom-all'] ?? [];
    }
    return START_SUBPAGE_VIDEOS[`wisdom-${wisdomFilter}`] ?? [];
  }, [wisdomFilter]);

  const isUniversalLens = profile.traditionLens === 'universal';

  const focusedModule =
    CURRICULUM_MODULES.find((m) => m.stepNumber === activeStepNum) ??
    CURRICULUM_MODULES[0];

  const handleHeroStartClick = () => {
    setActiveTab('curriculum');
    setActiveStepNum(nextIncompleteStep);
    window.setTimeout(() => {
      stepPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 30);
  };

  const handleMarkAndNext = (stepNumber: number) => {
    if (!completedSteps.includes(stepNumber)) {
      setCompletedSteps((prev) => [...prev, stepNumber]);
      onStepCompleted?.(stepNumber);
    }
    if (stepNumber < CURRICULUM_MODULES.length) {
      setActiveStepNum(stepNumber + 1);
      stepPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const wisdomTabs: { id: 'all' | 'quran' | 'dua' | 'prophetic'; label: string }[] = [
    { id: 'all', label: t(UI_COPY.startHere.filterAll, lang) },
    { id: 'quran', label: t(UI_COPY.startHere.filterQuran, lang) },
    { id: 'dua', label: t(UI_COPY.startHere.filterDua, lang) },
    { id: 'prophetic', label: t(UI_COPY.startHere.filterProphetic, lang) },
  ];

  const renderModuleCard = (mod: CurriculumModule, focusedSingleMode: boolean) => {
    const done = completedSteps.includes(mod.stepNumber);
    const checkboxId = `curriculum-step-${mod.stepNumber}`;
    const titleText = t(mod.title, lang);

    return (
      <article
        key={mod.id}
        className="space-y-6 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
          <div className="flex min-w-0 items-start gap-3.5">
            <div className="relative mt-1 flex h-6 w-6 shrink-0 items-center justify-center">
              <input
                id={checkboxId}
                type="checkbox"
                checked={done}
                onChange={() => toggleStep(mod.stepNumber)}
                aria-label={titleText}
                className="h-5 w-5 cursor-pointer appearance-none rounded border border-[var(--border-strong)] bg-[var(--bg-canvas)] checked:border-[var(--accent-primary)] checked:bg-[var(--accent-primary)]"
              />
              {done && (
                <Check
                  className="pointer-events-none absolute h-3.5 w-3.5 text-[var(--on-accent)]"
                  aria-hidden="true"
                />
              )}
            </div>

            <div className="min-w-0">
              <p className="text-sm font-medium text-[var(--accent-primary)] tabular-nums">
                {lang === 'bm' ? `Langkah ${mod.stepNumber}` : `Step ${mod.stepNumber}`} ·{' '}
                {mod.estimatedMinutes} {t(UI_COPY.startHere.minutesUnit, lang)}
              </p>
              <h3 className="mt-0.5 font-display text-2xl font-semibold text-[var(--ink-primary)]">
                <label htmlFor={checkboxId} className="cursor-pointer">
                  {titleText}
                </label>
              </h3>
              <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                {t(mod.subtitle, lang)}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onPlayAudio(buildModuleAudioTrack(mod))}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm font-semibold text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
            >
              <Headphones className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>{t(UI_COPY.startHere.listenModule, lang)}</span>
            </button>
            <button
              type="button"
              onClick={() => onSharePoster(buildCurriculumStepPoster(mod))}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm font-semibold text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
            >
              <Share2 className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>{t(UI_COPY.controls.shareInfographic, lang)}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="min-w-0 border-l-2 border-[var(--border-strong)] pl-4">
            <p className="text-xs font-semibold text-[var(--ink-muted)]">
              {t(UI_COPY.startHere.oldMyth, lang)}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {t(mod.oldMyth, lang)}
            </p>
          </div>
          <div className="min-w-0 border-l-2 border-[var(--accent-primary)] pl-4">
            <p className="text-xs font-semibold text-[var(--accent-primary)]">
              {t(UI_COPY.startHere.newUnderstanding, lang)}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--ink-primary)]">
              {t(mod.newUnderstanding, lang)}
            </p>
          </div>
        </div>

        <div className="rounded-lg bg-[var(--bg-recess)] p-5">
          <h4 className="text-sm font-semibold text-[var(--ink-primary)]">
            {t(UI_COPY.startHere.actionSteps, lang)}
          </h4>
          <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {mod.actionSteps.map((step, i) => (
              <li key={i}>{t(step, lang)}</li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <h4 className="text-sm font-semibold text-[var(--ink-primary)]">
              {t(UI_COPY.startHere.universalReflection, lang)}
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {t(mod.universalReflection, lang)}
            </p>
          </div>
          {!isUniversalLens && (
            <div>
              <h4 className="text-sm font-semibold text-[var(--pillar-islamic)]">
                {t(UI_COPY.startHere.scienceAndTradition, lang)}
              </h4>
              <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {t(mod.scienceAndTraditionNote, lang)}
              </p>
            </div>
          )}
        </div>

        <CuratedVideoSection
          videos={CURRICULUM_VIDEOS[mod.id] ?? []}
          contextKey={mod.id}
          lang={lang}
          traditionLens={profile.traditionLens}
          compact={focusMode}
          booksByNumber={booksByNumber}
          onSelectBook={onSelectBook}
          onBeforePlay={onStopAudio}
        />

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-4">
          <BookCitationLinks
            bookNumbers={mod.bookNumbers}
            booksByNumber={booksByNumber}
            lang={lang}
            onSelectBook={onSelectBook}
          />
          <button
            type="button"
            onClick={() => onOpenStudioTab(mod.recommendedLab)}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:underline underline-offset-4"
          >
            <span>{t(UI_COPY.startHere.openMatchingLab, lang)}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {focusedSingleMode && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-5">
            <button
              type="button"
              disabled={mod.stepNumber <= 1}
              onClick={() => {
                setActiveStepNum(Math.max(1, mod.stepNumber - 1));
                stepPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)] disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{t(UI_COPY.startHere.prevStepBtn, lang)}</span>
            </button>

            <button
              type="button"
              onClick={() => handleMarkAndNext(mod.stepNumber)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90"
            >
              <span>
                {mod.stepNumber < CURRICULUM_MODULES.length
                  ? t(UI_COPY.startHere.markNextStepBtn, lang)
                  : t(UI_COPY.startHere.markCompleteBtn, lang)}
              </span>
              {mod.stepNumber < CURRICULUM_MODULES.length && (
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        )}
      </article>
    );
  };

  return (
    <div
      className={`mx-auto px-4 py-6 sm:px-6 sm:py-8 ${
        focusMode ? 'max-w-[68ch]' : 'max-w-[1240px]'
      }`}
    >
      <header
        className={`border-b border-[var(--border-hairline)] ${
          focusMode ? 'pb-6' : ''
        }`}
      >
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h1 className="font-display text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
              {t(UI_COPY.startHere.heading, lang)}
            </h1>
            {!focusMode && (
              <p className="mt-2 text-base leading-relaxed text-[var(--ink-secondary)]">
                {t(UI_COPY.startHere.intro, lang)}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:shrink-0">
            {!focusMode && (
              <div className="min-w-[200px]">
                <p className="text-sm font-medium text-[var(--ink-secondary)] tabular-nums">
                  {t(UI_COPY.startHere.progressLabel, lang)}: {completedCount}{' '}
                  {t(UI_COPY.startHere.stepsDoneUnit, lang)}
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-[var(--ink-muted)]">
                  {completedCount >= CURRICULUM_MODULES.length
                    ? lang === 'bm'
                      ? 'Ketujuh-tujuh langkah selesai. Ulang mana-mana langkah bila-bila masa.'
                      : 'All seven steps completed. Revisit any step whenever you like.'
                    : lang === 'bm'
                      ? `Langkah seterusnya: ${nextIncompleteStep}. Tiada tarikh akhir dan tiada hari yang terlepas — teruskan mengikut rentak anda.`
                      : `Next step: ${nextIncompleteStep}. No deadline and no missed days — continue at your own pace.`}
                </p>
                <div
                  role="progressbar"
                  aria-label={t(UI_COPY.startHere.progressLabel, lang)}
                  aria-valuemin={0}
                  aria-valuemax={CURRICULUM_MODULES.length}
                  aria-valuenow={completedCount}
                  className="mt-1.5 h-2.5 w-full overflow-hidden rounded-sm bg-[var(--bg-recess)]"
                >
                  <div
                    className="h-full w-full origin-left bg-[var(--accent-primary)]"
                    style={{
                      transform: `scaleX(${progressRatio})`,
                      transitionProperty: 'transform',
                      transitionDuration: '240ms',
                    }}
                  />
                </div>
              </div>
            )}

            <button
              type="button"
              aria-pressed={focusMode}
              onClick={toggleFocusMode}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-md border px-3 py-2 text-sm font-medium ${
                focusMode
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                  : 'border-transparent bg-transparent text-[var(--ink-secondary)] hover:bg-[var(--bg-recess)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <Eye className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>
                {focusMode
                  ? t(UI_COPY.controls.focusModeExit, lang)
                  : t(UI_COPY.controls.focusModeOn, lang)}
              </span>
            </button>

            {focusMode && (
              <button
                type="button"
                aria-pressed={rainActive}
                onClick={toggleRain}
                className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-md border px-3.5 py-2 text-sm font-medium ${
                  rainActive
                    ? 'border-[var(--pillar-science)] bg-[var(--bg-recess)] text-[var(--ink-primary)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
                }`}
              >
                <CloudRain className="h-4 w-4" aria-hidden="true" />
                <span>
                  {rainActive
                    ? t(UI_COPY.controls.rainSoundOff, lang)
                    : t(UI_COPY.controls.rainSoundOn, lang)}
                </span>
              </button>
            )}

            {!focusMode && (
              <button
                type="button"
                onClick={handleHeroStartClick}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90 whitespace-nowrap"
              >
                <span>
                  {completedCount === 0
                    ? t(UI_COPY.startHere.startStepBtn, lang)
                    : `${t(UI_COPY.startHere.continueStepBtn, lang)} ${nextIncompleteStep}`}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {!focusMode && (
          <div
            role="tablist"
            aria-label="Start Here sections"
            className="mt-6 -mb-px flex flex-wrap gap-x-6 gap-y-1"
          >
            {(
              [
                {
                  id: 'curriculum' as const,
                  label: t(UI_COPY.startHere.tabCurriculum, lang),
                },
                {
                  id: 'quick' as const,
                  label: `${t(UI_COPY.startHere.tabQuickIssues, lang)} (${QUICK_ISSUE_LINKS.length})`,
                },
                {
                  id: 'wisdom' as const,
                  label: `${t(UI_COPY.startHere.tabWisdom, lang)} (${SACRED_WISDOM.length})`,
                },
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[44px] border-b-2 px-1 py-2.5 text-sm font-medium tabular-nums whitespace-nowrap ${
                    active
                      ? 'border-[var(--accent-primary)] text-[var(--ink-primary)] font-semibold'
                      : 'border-transparent text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {activeTab === 'curriculum' && (
        <section ref={stepPanelRef} className="mt-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {!showAllSteps ? (
              <div
                aria-label="Curriculum step selector"
                className="flex flex-wrap items-center gap-2"
              >
                {CURRICULUM_MODULES.map((mod) => {
                  const selected = mod.stepNumber === activeStepNum;
                  const done = completedSteps.includes(mod.stepNumber);
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => setActiveStepNum(mod.stepNumber)}
                      aria-current={selected ? 'step' : undefined}
                      aria-label={`${lang === 'bm' ? 'Langkah' : 'Step'} ${mod.stepNumber}: ${t(mod.title, lang)}`}
                      className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1 rounded-md border px-3 py-2 text-sm font-semibold tabular-nums ${
                        selected
                          ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--on-accent)]'
                          : done
                            ? 'border-[var(--pillar-islamic)] bg-[var(--bg-recess)] text-[var(--ink-primary)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <span>{mod.stepNumber}</span>
                      {done && !selected && (
                        <Check className="h-3.5 w-3.5 text-[var(--pillar-islamic)]" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
                <span className="ml-1 text-sm font-medium text-[var(--ink-muted)] tabular-nums">
                  {lang === 'bm'
                    ? `Langkah ${activeStepNum} / ${CURRICULUM_MODULES.length}`
                    : `Step ${activeStepNum} of ${CURRICULUM_MODULES.length}`}
                </span>
              </div>
            ) : (
              <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                {t(UI_COPY.startHere.curriculumHeading, lang)}
              </h2>
            )}

            {!focusMode && (
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onSharePoster(buildCurriculumOverviewPoster())}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                >
                  <Share2 className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>{t(UI_COPY.controls.shareInfographic, lang)}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowAllSteps((prev) => !prev)}
                  className="min-h-[44px] text-sm font-semibold text-[var(--accent-primary)] underline underline-offset-4"
                >
                  {showAllSteps
                    ? t(UI_COPY.startHere.focusOneStep, lang)
                    : t(UI_COPY.startHere.showAllSteps, lang)}
                </button>
              </div>
            )}
          </div>

          {showAllSteps && !focusMode ? (
            <div className="space-y-6">
              {CURRICULUM_MODULES.map((mod) => renderModuleCard(mod, false))}
            </div>
          ) : (
            focusedModule && renderModuleCard(focusedModule, true)
          )}
        </section>
      )}

      {!focusMode && activeTab === 'quick' && (
        <>
          <section className="mt-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
              {t(UI_COPY.startHere.quickLinksHeading, lang)}
            </h2>

            <div
              role="group"
              aria-label="Filter quick issues"
              className="flex flex-wrap gap-2"
            >
              {(
                [
                  { id: 'all' as const, label: t(UI_COPY.startHere.quickFilterAll, lang) },
                  {
                    id: 'everyday' as const,
                    label: t(UI_COPY.startHere.quickFilterEveryday, lang),
                  },
                  {
                    id: 'high-stakes' as const,
                    label: t(UI_COPY.startHere.quickFilterHighStakes, lang),
                  },
                  { id: 'lab' as const, label: t(UI_COPY.startHere.quickFilterLabs, lang) },
                ] as const
              ).map((f) => {
                const active = quickFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setQuickFilter(f.id)}
                    className={`min-h-[40px] rounded-md border px-3 py-1.5 text-sm font-medium ${
                      active
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredQuickLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => {
                  if (link.targetType === 'playbook') {
                    onOpenPlaybook(link.targetId);
                  } else {
                    onOpenStudioTab(link.targetId as StudioTab);
                  }
                }}
                className="group flex min-w-0 min-h-[110px] flex-col justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 text-left hover:border-[var(--border-strong)]"
              >
                <div>
                  <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)] group-hover:text-[var(--accent-primary)]">
                    {t(link.title, lang)}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                    {t(link.subtitle, lang)}
                  </p>
                </div>
                <ArrowRight
                  className="mt-3 h-4 w-4 text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>

          {onOpenSpecialNeeds && (
            <div className="rounded-lg border border-[var(--border-hairline)] border-l-4 border-l-[var(--pillar-islamic)] bg-[var(--bg-elevated)] p-5 sm:p-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="min-w-0 max-w-2xl">
                  <p className="text-xs font-semibold text-[var(--pillar-islamic)]">
                    {t(UI_COPY.nav.specialNeeds, lang)}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[var(--ink-primary)]">
                    {t(UI_COPY.specialNeeds.quickIssueTitle, lang)}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {t(UI_COPY.specialNeeds.quickIssueDesc, lang)}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onOpenSpecialNeeds('overview')}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90"
                  >
                    <span>{t(UI_COPY.specialNeeds.openHub, lang)}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenSpecialNeeds('adhd')}
                    className="inline-flex min-h-[44px] items-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                  >
                    ADHD
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenSpecialNeeds('malaysia-pathway')}
                    className="inline-flex min-h-[44px] items-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                  >
                    {lang === 'bm' ? 'Laluan Malaysia' : 'Malaysia Pathway'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>

        <div className="mt-8">
          <CuratedVideoSection
            videos={START_SUBPAGE_VIDEOS.quick}
            contextKey="start-quick"
            lang={lang}
            traditionLens={profile.traditionLens}
            booksByNumber={booksByNumber}
            onSelectBook={onSelectBook}
            onBeforePlay={onStopAudio}
            heading={UI_COPY.videos.startQuickHeading}
            subtitle={UI_COPY.videos.startQuickSubtitle}
          />
        </div>
        </>
      )}

      {!focusMode && activeTab === 'wisdom' && (
        <section className="mt-6">
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
              {t(UI_COPY.startHere.wisdomHeading, lang)}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-[var(--ink-secondary)]">
              {t(UI_COPY.startHere.wisdomIntro, lang)}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t(UI_COPY.startHere.wisdomHeading, lang)}
            className="mt-5 flex flex-wrap gap-2"
          >
            {wisdomTabs.map((tab) => {
              const active = wisdomFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setWisdomFilter(tab.id)}
                  className={`min-h-[44px] rounded-md border px-3.5 py-2 text-sm font-medium ${
                    active
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredWisdom.map((item) => (
              <article
                key={item.id}
                className="flex min-w-0 flex-col justify-between rounded-lg border border-[var(--border-hairline)] border-t-4 bg-[var(--bg-elevated)] p-6"
                style={{ borderTopColor: 'var(--pillar-islamic)' }}
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-[var(--pillar-islamic)]">
                        {t(item.sourceRef, lang)}
                      </p>
                      <h3 className="mt-1 font-display text-xl font-semibold text-[var(--ink-primary)]">
                        {t(item.title, lang)}
                      </h3>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onPlayAudio(buildWisdomAudioTrack(item))}
                        className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                      >
                        <Headphones className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                        <span>{t(UI_COPY.startHere.listenWisdom, lang)}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onSharePoster(buildWisdomPoster(item))}
                        className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                      >
                        <Share2 className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                        <span>{t(UI_COPY.controls.sharePoster, lang)}</span>
                      </button>
                    </div>
                  </div>

                  {isUniversalLens ? (
                    <>
                      <div className="mt-4 space-y-3">
                        <div>
                          <h4 className="text-sm font-semibold text-[var(--ink-primary)]">
                            {t(UI_COPY.startHere.universalReflection, lang)}
                          </h4>
                          <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                            {t(item.universalReflection, lang)}
                          </p>
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-[var(--pillar-science)]">
                            {t(UI_COPY.startHere.scienceBridge, lang)}
                          </h4>
                          <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                            {t(item.scienceBridge, lang)}
                          </p>
                        </div>
                      </div>

                      <details className="mt-4 border-t border-[var(--border-hairline)] pt-3">
                        <summary className="cursor-pointer text-sm font-medium text-[var(--accent-primary)]">
                          {t(UI_COPY.startHere.showSourceToggle, lang)}
                        </summary>
                        <p
                          lang="ar"
                          dir="rtl"
                          className="mt-3 font-arabic text-2xl leading-loose text-[var(--ink-primary)]"
                        >
                          {item.arabic}
                        </p>
                        <p className="mt-1 text-sm italic text-[var(--ink-muted)]">
                          {item.transliteration}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                          “{t(item.translation, lang)}”
                        </p>
                      </details>
                    </>
                  ) : (
                    <>
                      <p
                        lang="ar"
                        dir="rtl"
                        className="mt-4 rounded-lg bg-[var(--bg-recess)] p-4 font-arabic text-2xl leading-loose text-[var(--ink-primary)]"
                      >
                        {item.arabic}
                      </p>
                      <p className="mt-2 text-sm italic text-[var(--ink-muted)]">
                        {item.transliteration}
                      </p>
                      <p className="mt-2 text-base leading-relaxed text-[var(--ink-primary)]">
                        “{t(item.translation, lang)}”
                      </p>
                      <div className="mt-4 space-y-2.5 border-t border-[var(--border-hairline)] pt-4">
                        <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                          <span className="font-semibold text-[var(--ink-primary)]">
                            {t(UI_COPY.startHere.universalReflection, lang)}:{' '}
                          </span>
                          {t(item.universalReflection, lang)}
                        </p>
                        <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                          <span className="font-semibold text-[var(--pillar-science)]">
                            {t(UI_COPY.startHere.scienceBridge, lang)}:{' '}
                          </span>
                          {t(item.scienceBridge, lang)}
                        </p>
                      </div>
                    </>
                  )}
                </div>

                <div className="mt-4 border-t border-[var(--border-hairline)] pt-3">
                  <p className="text-xs text-[var(--ink-muted)]">
                    <span className="font-semibold text-[var(--ink-primary)]">
                      {t(UI_COPY.startHere.whenToUse, lang)}:{' '}
                    </span>
                    {t(item.whenToUse, lang)}
                  </p>
                  <BookCitationLinks
                    bookNumbers={item.relatedBookNumbers}
                    booksByNumber={booksByNumber}
                    lang={lang}
                    onSelectBook={onSelectBook}
                  />
                </div>
              </article>
            ))}
          </div>

          <CuratedVideoSection
            filterAsGroup
            videos={wisdomVideos}
            contextKey={`start-wisdom-${wisdomFilter}`}
            lang={lang}
            traditionLens={profile.traditionLens}
            booksByNumber={booksByNumber}
            onSelectBook={onSelectBook}
            onBeforePlay={onStopAudio}
            heading={UI_COPY.videos.startWisdomHeading}
            subtitle={UI_COPY.videos.startWisdomSubtitle}
          />
        </section>
      )}
    </div>
  );
}
