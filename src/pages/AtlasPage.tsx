import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Download,
  Headphones,
  Share2,
  SlidersHorizontal,
} from 'lucide-react';
import type {
  AgeStageGuide,
  BookEntry,
  ChildProfile,
  ConvergenceLaw,
  CrisisPlaybook,
  FamilyProfile,
  Lang,
  Pillar,
  ShortExploreTarget,
} from '../types/parenting';
import type { AudioTrack } from '../audio/speechEngine';
import type { AtlasTab, ParsedRoute } from '../utils/router';
import { getRecommendedBooks, getRecommendedPlaybooks } from '../hooks/useFamilyProfile';
import type { LearningMomentumState } from '../hooks/useLearningMomentum';
import { useLocalStorageState } from '../hooks/usePersistentState';
import {
  buildFlagshipTopicPosterPayload,
  type SharePosterPayload,
} from '../data/sharePosterCopy';
import {
  getAllFlagshipPosters,
  type FlagshipPosterSection,
} from '../data/topicPosterArt';
import { CURRICULUM_MODULES } from '../data/curriculum';
import { BROLL_VIDEOS } from '../data/mediaCatalog';
import { ATLAS_SUBPAGE_VIDEOS } from '../data/videos/pageSubpageVideos';
import { SPECIAL_NEEDS_CONDITIONS } from '../data/specialNeeds';
import { SPECIAL_NEEDS_PHOTOS } from '../data/specialNeeds/media';
import { FLAGSHIP_INFOGRAPHICS, MICRO_HABITS } from '../data/microHabits';
import {
  AGE_STAGE_LABELS,
  PILLAR_LABELS,
  ROLE_LABELS,
  UI_COPY,
  t,
  type AppView,
  type StudioTabId,
} from '../data/uiCopy';
import { MediaHeroBanner } from '../components/MediaHeroBanner';
import { AtlasShortsRail } from '../components/AtlasShortsRail';
import { SpecialNeedsShortsRail } from '../components/specialNeeds/SpecialNeedsShortsRail';
import { MoodCheckInBar } from '../components/MoodCheckInBar';
import { InsightSparkDeck } from '../components/InsightSparkDeck';
import { CuratedVideoSection } from '../components/CuratedVideoSection';
import { getPillarColorVar } from '../components/pillarMeta';
import { buildBookAudioTrack } from '../components/BookDossierView';

export function buildFamilyBriefTrack(
  profile: FamilyProfile,
  activeChild: ChildProfile | null,
  stages: AgeStageGuide[],
  topBooks: { book: BookEntry }[]
): AudioTrack {
  const roleEn = ROLE_LABELS[profile.role].en;
  const roleBm = ROLE_LABELS[profile.role].bm;
  const whoEn = profile.parentName.trim()
    ? `${roleEn} ${profile.parentName.trim()}`
    : roleEn;
  const whoBm = profile.parentName.trim()
    ? `${roleBm} ${profile.parentName.trim()}`
    : roleBm;

  const activeStageGuide =
    stages.find((s) => s.id === (activeChild?.stage ?? 'toddler')) ?? stages[1] ?? stages[0];

  const childContextEn = activeChild
    ? `for ${activeChild.name} (${activeStageGuide.ageRange.en})`
    : `for your family`;
  const childContextBm = activeChild
    ? `buat ${activeChild.name} (${activeStageGuide.ageRange.bm})`
    : `buat keluarga anda`;

  const topBook = topBooks[0]?.book;

  const isUniversal = profile.traditionLens === 'universal';
  const greetingEn = isUniversal ? 'Welcome' : 'Assalamu’alaikum';
  const greetingBm = isUniversal ? 'Salam sejahtera' : 'Assalamu’alaikum';

  return {
    id: `family-brief-${activeChild?.id ?? 'default'}`,
    title: UI_COPY.controls.listenBrief,
    subtitle: {
      en: `${whoEn} · ${activeStageGuide.title.en}`,
      bm: `${whoBm} · ${activeStageGuide.title.bm}`,
    },
    sourceBookNumber: topBook?.number,
    segments: [
      {
        heading: { en: greetingEn, bm: greetingBm },
        text: {
          en: `Welcome, ${whoEn}. Here is a short calm brief ${childContextEn}. Remember: your child borrows your steady nervous system before they can regulate their own.`,
          bm: `Selamat datang, ${whoBm}. Ini ialah ringkasan tenang yang ringkas ${childContextBm}. Ingatlah: anak meminjam ketenangan sistem saraf anda sebelum mereka mampu mengawal diri sendiri.`,
        },
      },
      {
        heading: activeStageGuide.title,
        text: {
          en: `${activeStageGuide.headline.en} Focus on: ${activeStageGuide.primaryDevelopmentalTask.en}`,
          bm: `${activeStageGuide.headline.bm} Fokus utama: ${activeStageGuide.primaryDevelopmentalTask.bm}`,
        },
      },
      ...(topBook
        ? [
            {
              heading: {
                en: `Key Book #${topBook.number}: ${topBook.title}`,
                bm: `Buku Teras #${topBook.number}: ${topBook.title}`,
              },
              text: topBook.oneLineEssence,
            },
          ]
        : []),
    ],
  };
}

export function AtlasPage({
  lang,
  profile,
  activeChild,
  books,
  stages,
  playbooks,
  laws,
  momentumState,
  activeTab: controlledTab,
  onTabChange,
  onOpenRoute,
  onAbsorbInsight,
  onSaveInsightNote,
  onSharePoster,
  onNavigate,
  onOpenStudioTab,
  onOpenProfile,
  onSelectActiveChild,
  onOpenPillarLibrary,
  onSelectStage,
  onSelectPlaybook,
  onSelectBook,
  onPlayAudio,
}: {
  lang: Lang;
  profile: FamilyProfile;
  activeChild: ChildProfile | null;
  books: BookEntry[];
  stages: AgeStageGuide[];
  playbooks: CrisisPlaybook[];
  laws: ConvergenceLaw[];
  momentumState: LearningMomentumState;
  activeTab?: AtlasTab;
  onTabChange?: (tab: AtlasTab) => void;
  onOpenRoute?: (route: ParsedRoute) => void;
  onAbsorbInsight: (id: string) => void;
  onSaveInsightNote: (title: string, body: string, bookNumber?: number) => void;
  onSharePoster: (payload: SharePosterPayload) => void;
  onNavigate: (view: AppView) => void;
  onOpenStudioTab: (tab: StudioTabId) => void;
  onOpenProfile: () => void;
  onSelectActiveChild: (childId: string) => void;
  onOpenPillarLibrary: (pillar: Pillar) => void;
  onSelectStage: (stageId: AgeStageGuide['id']) => void;
  onSelectPlaybook: (playbookId: string) => void;
  onSelectBook: (bookNumber: number) => void;
  onPlayAudio: (track: AudioTrack) => void;
}) {
  const [internalTab, setInternalTab] = useState<AtlasTab>('overview');
  const [flagshipFilter, setFlagshipFilter] = useState<
    'all' | 'curriculum-age' | 'studio-crisis' | 'family-special' | 'quick-guide'
  >('all');
  const activeTab = controlledTab ?? internalTab;
  const handleSelectTab = (tab: AtlasTab) => {
    if (controlledTab === undefined) {
      setInternalTab(tab);
    }
    onTabChange?.(tab);
  };

  const allFlagshipPosters = useMemo(() => getAllFlagshipPosters(), []);
  const filteredFlagshipPosters = useMemo(() => {
    if (flagshipFilter === 'all') return allFlagshipPosters;
    const sectionMap: Record<
      Exclude<typeof flagshipFilter, 'all'>,
      FlagshipPosterSection[]
    > = {
      'curriculum-age': ['start', 'compass', 'convergence'],
      'studio-crisis': ['studio', 'playbooks'],
      'family-special': ['library', 'abi-ummi', 'special-needs', 'kitchen'],
      'quick-guide': ['quick-guide'],
    };
    const allowed = sectionMap[flagshipFilter];
    return allFlagshipPosters.filter((poster) => allowed.includes(poster.section));
  }, [allFlagshipPosters, flagshipFilter]);

  const booksByNumber = useMemo(() => {
    const map = new Map<number, BookEntry>();
    for (const book of books) {
      map.set(book.number, book);
    }
    return map;
  }, [books]);

  const atlasTabs: { id: AtlasTab; label: string }[] = [
    { id: 'overview', label: t(UI_COPY.atlas.tabOverview, lang) },
    { id: 'shorts', label: t(UI_COPY.atlas.tabShorts, lang) },
    { id: 'sparks', label: t(UI_COPY.atlas.tabSparks, lang) },
    { id: 'explore', label: t(UI_COPY.atlas.tabExplore, lang) },
  ];

  const pillars: Pillar[] = ['science', 'practice', 'islamic'];
  const [completedSteps] = useLocalStorageState<number[]>(
    'roots-wings-curriculum-v1',
    []
  );
  const completedStepsCount = CURRICULUM_MODULES.filter((m) =>
    completedSteps.includes(m.stepNumber)
  ).length;
  const nextStepNumber =
    CURRICULUM_MODULES.find((m) => !completedSteps.includes(m.stepNumber))
      ?.stepNumber ?? 1;

  const recommendedBooks = useMemo(
    () => getRecommendedBooks(profile, books).slice(0, 3),
    [profile, books]
  );

  const urgentPlaybooks = useMemo(
    () => getRecommendedPlaybooks(profile, playbooks).slice(0, 3),
    [profile, playbooks]
  );

  const heroVideo = activeChild
    ? BROLL_VIDEOS[activeChild.stage]
    : BROLL_VIDEOS['hero-sanctuary'];

  const displayName = profile.parentName.trim()
    ? `${t(ROLE_LABELS[profile.role], lang)} ${profile.parentName.trim()}`
    : t(ROLE_LABELS[profile.role], lang);

  const greetingPrefix =
    profile.traditionLens === 'universal'
      ? lang === 'bm'
        ? 'Salam sejahtera'
        : 'Welcome'
      : 'Assalamu’alaikum';

  const isSoloParent =
    profile.role === 'single-mother' || profile.role === 'single-father';

  const personalizedHeading = profile.configured
    ? lang === 'bm'
      ? activeChild
        ? `${greetingPrefix}, ${displayName}. Panduan tenang buat ${activeChild.name}.`
        : `${greetingPrefix}, ${displayName}. Panduan tenang buat rumah anda.`
      : activeChild
        ? `${greetingPrefix}, ${displayName}. Steady guidance for ${activeChild.name}.`
        : `${greetingPrefix}, ${displayName}. Steady guidance for your home.`
    : t(UI_COPY.atlas.heading, lang);

  const heroSublead = isSoloParent
    ? lang === 'bm'
      ? 'Anda tidak memikul amanah ini seorang diri. Sains otak, amalan keluarga sejagat, dan hikmah sepanjang zaman disusun khusus buat ketenangan anda malam ini.'
      : 'You are not carrying this alone. Brain science, steady family craft, and timeless wisdom tailored for your home tonight.'
    : t(UI_COPY.atlas.lead, lang);

  const heroCurriculumLabel =
    completedStepsCount === 0
      ? t(UI_COPY.atlas.startHereCta, lang)
      : lang === 'bm'
        ? `Teruskan Langkah ${nextStepNumber}`
        : `Continue Step ${nextStepNumber}`;

  const activeLensText = profile.configured
    ? activeChild
      ? `${t(UI_COPY.atlas.activeChildLabel, lang)}: ${displayName} · ${activeChild.name} · ${t(AGE_STAGE_LABELS[activeChild.stage], lang)}`
      : `${t(UI_COPY.atlas.activeChildLabel, lang)}: ${displayName}`
    : lang === 'bm'
      ? 'Suaikan panduan mengikut usia anak anda'
      : "Tailor guides to your child's age";

  const labShortcuts: { tab: StudioTabId; title: string }[] = [
    { tab: 'brain', title: t(UI_COPY.atlas.labBrainTitle, lang) },
    { tab: 'scenario', title: t(UI_COPY.atlas.labScenarioTitle, lang) },
    { tab: 'reset', title: t(UI_COPY.atlas.labResetTitle, lang) },
    { tab: 'tarbiyah', title: t(UI_COPY.atlas.labTarbiyahTitle, lang) },
    { tab: 'translator', title: t(UI_COPY.atlas.labTranslatorTitle, lang) },
    { tab: 'neurobiology', title: t(UI_COPY.atlas.labNeuroTitle, lang) },
  ];

  const handleExploreShort = (target: ShortExploreTarget) => {
    switch (target.kind) {
      case 'playbook':
        onSelectPlaybook(target.playbookId);
        break;
      case 'studio':
        onOpenStudioTab(target.tab);
        break;
      case 'stage':
        onSelectStage(target.stageId);
        break;
      case 'view':
        onNavigate(target.view);
        break;
    }
  };

  return (
    <div className="mx-auto max-w-[1240px] px-4 py-8 sm:px-6 sm:py-10">
      <MediaHeroBanner
        lang={lang}
        video={{
          src: heroVideo.src,
          poster: heroVideo.poster,
          alt: t(heroVideo.alt, lang),
        }}
      >
        {profile.configured && activeChild && (
          <p className="mb-2 text-sm font-medium text-[var(--hero-ink-muted)] tabular-nums">
            {t(UI_COPY.atlas.activeChildLabel, lang)}: {activeChild.name} ·{' '}
            {t(AGE_STAGE_LABELS[activeChild.stage], lang)}
          </p>
        )}

        <h1 className="font-display text-3xl font-semibold leading-tight text-[var(--hero-ink)] sm:text-5xl">
          {personalizedHeading}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--hero-ink-muted)] sm:text-lg">
          {heroSublead}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('start')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90"
          >
            <span>{heroCurriculumLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('playbooks')}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border px-4 py-2.5 text-sm font-semibold backdrop-blur-xs"
            style={{
              backgroundColor: 'var(--hero-control-bg)',
              borderColor: 'var(--hero-control-border)',
              color: 'var(--hero-ink)',
            }}
          >
            <span>{t(UI_COPY.atlas.primaryAction, lang)}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() =>
              onPlayAudio(
                buildFamilyBriefTrack(profile, activeChild, stages, recommendedBooks)
              )
            }
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md px-2.5 py-2 text-sm font-medium underline-offset-4 hover:underline"
            style={{ color: 'var(--hero-ink)' }}
          >
            <Headphones className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t(UI_COPY.controls.listenBrief, lang)}</span>
          </button>
        </div>
      </MediaHeroBanner>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-sm text-[var(--ink-secondary)]">
            {activeLensText}
          </p>
          {profile.children.length >= 2 && (
            <div
              aria-label={lang === 'bm' ? 'Penukar profil anak' : 'Child profile switcher'}
              className="flex flex-wrap items-center gap-1.5"
            >
              {profile.children.map((child) => {
                const active = activeChild?.id === child.id;
                return (
                  <button
                    key={child.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onSelectActiveChild(child.id)}
                    className={`min-h-[36px] rounded-md border px-2.5 py-1 text-xs font-medium ${
                      active
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    {child.name} · {t(AGE_STAGE_LABELS[child.stage], lang)}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onOpenProfile}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1.5 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
        >
          <SlidersHorizontal className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
          <span>{t(UI_COPY.controls.personalize, lang)}</span>
        </button>
      </div>

      <nav
        aria-label={lang === 'bm' ? 'Bahagian utama Atlas' : 'Atlas sections'}
        className="mt-4 flex flex-nowrap gap-1 overflow-x-auto border-b border-[var(--border-hairline)] sm:gap-2"
      >
        {atlasTabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleSelectTab(tab.id)}
              aria-pressed={active}
              className={`min-h-[44px] shrink-0 whitespace-nowrap border-b-2 px-3 py-2.5 text-sm ${
                active
                  ? 'border-[var(--accent-primary)] font-semibold text-[var(--accent-primary)]'
                  : 'border-transparent font-medium text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>

      {activeTab === 'overview' && (
        <>
          <div className="mt-7">
            <AtlasShortsRail
              lang={lang}
              traditionLens={profile.traditionLens}
              onExplore={handleExploreShort}
            />
          </div>

          <div className="mt-7">
            <MoodCheckInBar
              lang={lang}
              nextStepNumber={nextStepNumber}
              onStartCurriculum={() => onNavigate('start')}
              onOpenPlaybook={onSelectPlaybook}
              onOpenReset={() => onOpenStudioTab('reset')}
              onPlayAudio={onPlayAudio}
            />
          </div>

          <section className="mt-10">
            <InsightSparkDeck
              lang={lang}
              absorbedIds={momentumState.insightsAbsorbed}
              onAbsorb={onAbsorbInsight}
              onSaveNote={onSaveInsightNote}
              onSharePoster={onSharePoster}
              onOpenBook={onSelectBook}
              onOpenStudioTab={onOpenStudioTab}
            />
          </section>

          <section className="mt-12 border-t border-[var(--border-hairline)] pt-10">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
                  {t(UI_COPY.atlas.recommendedHeading, lang)}
                </h2>
                <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                  {t(UI_COPY.atlas.recommendedSub, lang)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('library')}
                className="text-sm font-semibold text-[var(--accent-primary)] underline-offset-4 hover:underline"
              >
                {t(UI_COPY.atlas.secondaryAction, lang)}
              </button>
            </div>

            <div className="mt-5 divide-y divide-[var(--border-hairline)] overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
              {recommendedBooks.map(({ book, reason }) => (
                <article
                  key={book.id}
                  className="flex flex-col gap-3 border-l-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-5"
                  style={{ borderLeftColor: getPillarColorVar(book.pillar) }}
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-[var(--accent-primary)]">
                      {t(reason, lang)}
                    </p>
                    <h3 className="mt-0.5 font-display text-lg font-semibold leading-snug text-[var(--ink-primary)] sm:text-xl">
                      #{book.number} {book.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm text-[var(--ink-secondary)] sm:line-clamp-1">
                      {t(book.oneLineEssence, lang)}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap items-center gap-4 text-sm">
                    <button
                      type="button"
                      onClick={() => onPlayAudio(buildBookAudioTrack(book))}
                      className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-primary)]"
                    >
                      <Headphones className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                      <span>{t(UI_COPY.library.listenOneTap, lang)}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectBook(book.number)}
                      className="inline-flex min-h-[44px] items-center gap-1 font-semibold text-[var(--accent-primary)] underline-offset-4 hover:underline"
                    >
                      <span>{t(UI_COPY.library.openDossier, lang)}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-12 border-t border-[var(--border-hairline)] pt-10">
              <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
                {lang === 'bm' ? 'Teroka Mengikut Keperluan' : 'Explore by What You Need'}
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="flex min-w-0 flex-col justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 sm:p-6">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                      {lang === 'bm' ? 'Kompas Usia' : 'Age Compass'}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {lang === 'bm'
                        ? 'Panduan perkembangan dan fokus utama dari lahir hingga dewasa muda.'
                        : 'Developmental focus and steady guidance from birth to young adulthood.'}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                      {stages.map((stage) => (
                        <button
                          key={stage.id}
                          type="button"
                          onClick={() => onSelectStage(stage.id)}
                          className="font-medium text-[var(--ink-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent-primary)] hover:decoration-[var(--accent-primary)]"
                        >
                          {t(stage.ageRange, lang)}
                        </button>
                      ))}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('compass')}
                    className="mt-5 inline-flex items-center gap-1 self-start text-sm font-semibold text-[var(--accent-primary)] underline-offset-4 hover:underline"
                  >
                    <span>{t(UI_COPY.atlas.stagesAction, lang)}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex min-w-0 flex-col justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 sm:p-6">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                      {lang === 'bm' ? 'Panduan Saat Genting' : 'Crisis Playbooks'}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {t(UI_COPY.atlas.urgentSub, lang)}
                    </p>
                    <div className="mt-4 flex flex-col items-start gap-2 text-sm">
                      {urgentPlaybooks.map((pb) => (
                        <button
                          key={pb.id}
                          type="button"
                          onClick={() => onSelectPlaybook(pb.id)}
                          className="text-left font-medium text-[var(--ink-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent-primary)] hover:decoration-[var(--accent-primary)]"
                        >
                          {t(pb.title, lang)}
                        </button>
                      ))}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('playbooks')}
                    className="mt-5 inline-flex items-center gap-1 self-start text-sm font-semibold text-[var(--accent-primary)] underline-offset-4 hover:underline"
                  >
                    <span>{t(UI_COPY.atlas.primaryAction, lang)}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex min-w-0 flex-col justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 sm:p-6">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                      {lang === 'bm' ? 'Studio Interaktif' : 'Interactive Studio'}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {t(UI_COPY.atlas.interactiveLaunchSub, lang)}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                      {labShortcuts.map((item) => (
                        <button
                          key={item.tab}
                          type="button"
                          onClick={() => onOpenStudioTab(item.tab)}
                          className="font-medium text-[var(--ink-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent-primary)] hover:decoration-[var(--accent-primary)]"
                        >
                          {item.title}
                        </button>
                      ))}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('studio')}
                    className="mt-5 inline-flex items-center gap-1 self-start text-sm font-semibold text-[var(--accent-primary)] underline-offset-4 hover:underline"
                  >
                    <span>{t(UI_COPY.nav.studio, lang)}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex min-w-0 flex-col justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 sm:p-6">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                      {lang === 'bm'
                        ? 'Tiga Tunggak & Titik Temu'
                        : 'Three Pillars & Convergence'}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {lang === 'bm'
                        ? `Teroka ${books.length} buku mengikut tradisi atau lihat ${laws.length} hukum pertemuan.`
                        : `Browse all ${books.length} books by tradition or explore ${laws.length} convergence laws.`}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                      {pillars.map((pillar) => (
                        <button
                          key={pillar}
                          type="button"
                          onClick={() => onOpenPillarLibrary(pillar)}
                          className="font-medium text-[var(--ink-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent-primary)] hover:decoration-[var(--accent-primary)]"
                        >
                          {t(PILLAR_LABELS[pillar].name, lang)}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                    <button
                      type="button"
                      onClick={() => onNavigate('convergence')}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent-primary)] underline-offset-4 hover:underline"
                    >
                      <span>{t(UI_COPY.nav.convergence, lang)}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('abi-ummi')}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent-primary)] underline-offset-4 hover:underline"
                    >
                      <span>{t(UI_COPY.nav.abiUmmi, lang)}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-6 rounded-lg border border-[var(--border-hairline)] border-l-4 border-l-[var(--pillar-islamic)] bg-[var(--bg-elevated)] p-5 sm:p-6">
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,280px)_minmax(0,1fr)] lg:items-center lg:gap-7">
                <div className="min-w-0 overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-recess)]">
                  <img
                    src={SPECIAL_NEEDS_PHOTOS.overview.src}
                    alt={t(SPECIAL_NEEDS_PHOTOS.overview.alt, lang)}
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>

                <div className="flex min-w-0 flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="min-w-0 max-w-2xl">
                    <p className="text-xs font-semibold text-[var(--pillar-islamic)]">
                      {lang === 'bm'
                        ? 'Panduan Rahmah & Bukan Diagnostik'
                        : 'Compassionate, Non-Diagnostic Hub'}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-semibold text-[var(--ink-primary)] sm:text-2xl">
                      {t(UI_COPY.specialNeeds.atlasCardTitle, lang)}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {t(UI_COPY.specialNeeds.atlasCardDesc, lang)}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                      {[
                        ...SPECIAL_NEEDS_CONDITIONS.map((cond) => ({
                          subpage: cond.id,
                          label: cond.shortLabel,
                        })),
                        {
                          subpage: 'malaysia-pathway' as const,
                          label: { en: 'Malaysia Pathway', bm: 'Laluan Malaysia' },
                        },
                      ].map((item) => (
                        <button
                          key={item.subpage}
                          type="button"
                          onClick={() =>
                            onOpenRoute
                              ? onOpenRoute({
                                  view: 'special-needs',
                                  specialNeedsSubpage: item.subpage,
                                })
                              : onNavigate('special-needs')
                          }
                          className="min-h-[36px] font-medium text-[var(--ink-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent-primary)] hover:decoration-[var(--accent-primary)]"
                        >
                          {t(item.label, lang)}
                        </button>
                      ))}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenRoute
                        ? onOpenRoute({
                            view: 'special-needs',
                            specialNeedsSubpage: 'overview',
                          })
                        : onNavigate('special-needs')
                    }
                    className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 self-start rounded-md bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90 lg:self-center"
                  >
                    <span>{t(UI_COPY.specialNeeds.openHub, lang)}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="border-t border-[var(--border-hairline)] pt-6">
                <SpecialNeedsShortsRail
                  lang={lang}
                  traditionLens={profile.traditionLens}
                  compact
                  onOpenSubpage={(subpage) =>
                    onOpenRoute
                      ? onOpenRoute({
                          view: 'special-needs',
                          specialNeedsSubpage: subpage,
                        })
                      : onNavigate('special-needs')
                  }
                />
              </div>
            </div>
          </section>

          <section
            data-atlas-quick-guide
            className="mt-12 border-t border-[var(--border-hairline)] pt-10"
          >
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
                  {t(UI_COPY.quickGuide.atlasHeading, lang)}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                  {t(UI_COPY.quickGuide.atlasSubtitle, lang)}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onOpenRoute
                      ? onOpenRoute({ view: 'quick-guide', quickGuideTab: 'posters' })
                      : onNavigate('quick-guide')
                  }
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-primary)]"
                >
                  <span>{t(UI_COPY.quickGuide.openPosters, lang)}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenRoute
                      ? onOpenRoute({ view: 'quick-guide', quickGuideTab: 'all' })
                      : onNavigate('quick-guide')
                  }
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)] transition-opacity hover:opacity-90"
                >
                  <span>{t(UI_COPY.quickGuide.openAll, lang)}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {FLAGSHIP_INFOGRAPHICS.slice(0, 3).map((poster) => (
                <button
                  key={poster.id}
                  type="button"
                  onClick={() =>
                    onOpenRoute
                      ? onOpenRoute({ view: 'quick-guide', quickGuideTab: 'posters' })
                      : onNavigate('quick-guide')
                  }
                  className="group flex min-w-0 flex-col overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-left transition-colors hover:border-[var(--accent-primary)]"
                >
                  <div className="w-full overflow-hidden bg-[var(--bg-recess)]">
                    <img
                      src={poster.imageSrc}
                      alt={t(poster.imageAlt, lang)}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-display text-lg font-semibold leading-snug text-[var(--ink-primary)]">
                      {t(poster.title, lang)}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm text-[var(--ink-secondary)]">
                      {t(poster.subtitle, lang)}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--border-hairline)] pt-4 text-sm">
              <span className="font-semibold text-[var(--ink-muted)]">
                {lang === 'bm' ? 'Terus ke tip:' : 'Jump to habit:'}
              </span>
              {MICRO_HABITS.slice(0, 4).map((habit) => (
                <button
                  key={habit.id}
                  type="button"
                  onClick={() =>
                    onOpenRoute
                      ? onOpenRoute({
                          view: 'quick-guide',
                          quickGuideTab: 'all',
                          quickGuideHabitId: habit.id,
                        })
                      : onNavigate('quick-guide')
                  }
                  className="min-h-[36px] text-left font-medium text-[var(--ink-primary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--accent-primary)] hover:decoration-[var(--accent-primary)]"
                >
                  {t(habit.title, lang)}
                </button>
              ))}
            </div>
          </section>

          <section
            data-atlas-kitchen
            className="mt-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 sm:p-8"
          >
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="min-w-0 max-w-2xl">
                <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
                  {t(UI_COPY.kitchen.atlasHeading, lang)}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                  {t(UI_COPY.kitchen.atlasSubtitle, lang)}
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenRoute
                        ? onOpenRoute({ view: 'kitchen', kitchenTab: 'recipes' })
                        : onNavigate('kitchen')
                    }
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90"
                  >
                    <span>{t(UI_COPY.kitchen.openRecipes, lang)}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenRoute
                        ? onOpenRoute({ view: 'kitchen', kitchenTab: 'guide' })
                        : onNavigate('kitchen')
                    }
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                  >
                    <span>{t(UI_COPY.kitchen.openGuide, lang)}</span>
                  </button>
                </div>
              </div>
              <div className="w-full shrink-0 overflow-hidden rounded-md bg-[var(--bg-recess)] md:w-72">
                <img
                  src="/media/kitchen/kitchen-hero.jpg"
                  alt={
                    lang === 'bm'
                      ? 'Dapur Keluarga Nurtura Atlas'
                      : 'Nurtura Atlas Family Kitchen'
                  }
                  className="aspect-video w-full object-cover"
                />
              </div>
            </div>
          </section>

          <section
            data-atlas-flagship-gallery
            className="mt-12 border-t border-[var(--border-hairline)] pt-10"
          >
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl min-w-0">
                <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
                  {t(UI_COPY.flagshipGallery.heading, lang)}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                  {t(UI_COPY.flagshipGallery.subtitle, lang)}
                </p>
              </div>
              <p className="text-sm font-medium text-[var(--ink-muted)] tabular-nums">
                {filteredFlagshipPosters.length}{' '}
                {t(UI_COPY.flagshipGallery.countUnit, lang)}
              </p>
            </div>

            <div
              role="tablist"
              aria-label={t(UI_COPY.flagshipGallery.heading, lang)}
              className="mt-5 flex flex-wrap gap-2"
            >
              {(
                [
                  {
                    id: 'all' as const,
                    label: t(UI_COPY.flagshipGallery.filterAll, lang),
                  },
                  {
                    id: 'curriculum-age' as const,
                    label: t(UI_COPY.flagshipGallery.filterCurriculum, lang),
                  },
                  {
                    id: 'studio-crisis' as const,
                    label: t(UI_COPY.flagshipGallery.filterStudio, lang),
                  },
                  {
                    id: 'family-special' as const,
                    label: t(UI_COPY.flagshipGallery.filterFamily, lang),
                  },
                  {
                    id: 'quick-guide' as const,
                    label: t(UI_COPY.flagshipGallery.filterQuickGuide, lang),
                  },
                ] as const
              ).map((tab) => {
                const selected = flagshipFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setFlagshipFilter(tab.id)}
                    className={`min-h-[44px] rounded-md border px-3.5 py-2 text-sm font-medium ${
                      selected
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] font-semibold text-[var(--ink-primary)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredFlagshipPosters.map((poster) => (
                <article
                  key={poster.id}
                  className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)]"
                >
                  <button
                    type="button"
                    onClick={() =>
                      onSharePoster(buildFlagshipTopicPosterPayload(poster))
                    }
                    className="group block w-full overflow-hidden bg-[var(--bg-recess)] text-left"
                    aria-label={`${t(UI_COPY.flagshipGallery.openPoster, lang)}: ${t(poster.title, lang)}`}
                  >
                    <img
                      src={poster.imageSrc}
                      alt={t(poster.imageAlt, lang)}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>
                  <div className="flex flex-1 flex-col justify-between gap-4 p-4">
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-semibold leading-snug text-[var(--ink-primary)]">
                        {t(poster.title, lang)}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {t(poster.subtitle, lang)}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border-hairline)] pt-3">
                      <button
                        type="button"
                        onClick={() =>
                          onSharePoster(buildFlagshipTopicPosterPayload(poster))
                        }
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-3 py-2 text-xs font-semibold text-[var(--on-accent)] hover:opacity-90"
                      >
                        <Share2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{t(UI_COPY.flagshipGallery.openPoster, lang)}</span>
                      </button>
                      <a
                        href={poster.imageSrc}
                        download={`${poster.id}.jpg`}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                        aria-label={`${t(UI_COPY.flagshipGallery.downloadPoster, lang)}: ${t(poster.title, lang)}`}
                      >
                        <Download className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                        <span>{t(UI_COPY.flagshipGallery.downloadPoster, lang)}</span>
                      </a>
                      {onOpenRoute && (
                        <button
                          type="button"
                          onClick={() => onOpenRoute(poster.targetRoute)}
                          className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-2 text-xs font-medium text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                          aria-label={`${t(UI_COPY.flagshipGallery.openTopic, lang)}: ${t(poster.title, lang)}`}
                        >
                          <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <div className="mt-10">
            <CuratedVideoSection
              videos={ATLAS_SUBPAGE_VIDEOS.overview}
              contextKey="atlas-overview"
              lang={lang}
              traditionLens={profile.traditionLens}
              booksByNumber={booksByNumber}
              onSelectBook={onSelectBook}
              heading={UI_COPY.videos.atlasHeading}
              subtitle={UI_COPY.videos.atlasSubtitle}
            />
          </div>
        </>
      )}

      {activeTab === 'shorts' && (
        <div className="mt-7">
          <AtlasShortsRail
            lang={lang}
            traditionLens={profile.traditionLens}
            onExplore={handleExploreShort}
          />
        </div>
      )}

      {activeTab === 'sparks' && (
        <div className="mt-7 space-y-8">
          <InsightSparkDeck
            lang={lang}
            absorbedIds={momentumState.insightsAbsorbed}
            onAbsorb={onAbsorbInsight}
            onSaveNote={onSaveInsightNote}
            onSharePoster={onSharePoster}
            onOpenBook={onSelectBook}
            onOpenStudioTab={onOpenStudioTab}
          />
          <CuratedVideoSection
            videos={ATLAS_SUBPAGE_VIDEOS.sparks}
            contextKey="atlas-sparks"
            lang={lang}
            traditionLens={profile.traditionLens}
            booksByNumber={booksByNumber}
            onSelectBook={onSelectBook}
            heading={UI_COPY.videos.atlasHeading}
            subtitle={UI_COPY.videos.atlasSubtitle}
          />
        </div>
      )}

      {activeTab === 'explore' && (
        <section className="mt-7 space-y-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
              {t(UI_COPY.atlas.directoryHeading, lang)}
            </h2>
            <p className="mt-1.5 text-base leading-relaxed text-[var(--ink-secondary)]">
              {t(UI_COPY.atlas.directoryIntro, lang)}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {(
              [
                {
                  title: t(UI_COPY.nav.atlas, lang),
                  desc:
                    lang === 'bm'
                      ? 'Halaman utama, klip 60 saat, percikan hikmah, dan peta topik.'
                      : 'Overview home, 60-second clips, insight sparks, and topic directory.',
                  primary: () => handleSelectTab('overview'),
                  links: [
                    { label: t(UI_COPY.atlas.tabShorts, lang), action: () => handleSelectTab('shorts') },
                    { label: t(UI_COPY.atlas.tabSparks, lang), action: () => handleSelectTab('sparks') },
                  ],
                },
                {
                  title: t(UI_COPY.startHere.heading, lang),
                  desc:
                    lang === 'bm'
                      ? 'Kurikulum 7 langkah, isu pantas, dan koleksi ayat serta doa.'
                      : 'Seven-step curriculum, quick issues, and sacred verses and prayers.',
                  primary: () => onNavigate('start'),
                  links: [
                    {
                      label: t(UI_COPY.startHere.tabCurriculum, lang),
                      action: () =>
                        onOpenRoute
                          ? onOpenRoute({ view: 'start', startTab: 'curriculum', startStep: nextStepNumber })
                          : onNavigate('start'),
                    },
                    {
                      label: t(UI_COPY.startHere.tabQuickIssues, lang),
                      action: () =>
                        onOpenRoute
                          ? onOpenRoute({ view: 'start', startTab: 'quick' })
                          : onNavigate('start'),
                    },
                    {
                      label: t(UI_COPY.startHere.tabWisdom, lang),
                      action: () =>
                        onOpenRoute
                          ? onOpenRoute({ view: 'start', startTab: 'wisdom' })
                          : onNavigate('start'),
                    },
                  ],
                },
                {
                  title: t(UI_COPY.playbooks.heading, lang),
                  desc:
                    lang === 'bm'
                      ? `${playbooks.length} panduan saat genting termasuk Mod Pantas 2 Pagi.`
                      : `${playbooks.length} crisis playbooks including 2 AM Quick Rescue Mode.`,
                  primary: () => onNavigate('playbooks'),
                  links: urgentPlaybooks.map((pb) => ({
                    label: t(pb.title, lang),
                    action: () => onSelectPlaybook(pb.id),
                  })),
                },
                {
                  title: t(UI_COPY.nav.studio, lang),
                  desc:
                    lang === 'bm'
                      ? 'Enam makmal interaktif dengan video terarah bagi setiap subtopik.'
                      : 'Six hands-on labs with tailored talks for every sub-topic.',
                  primary: () => onNavigate('studio'),
                  links: labShortcuts.map((item) => ({
                    label: item.title,
                    action: () => onOpenStudioTab(item.tab),
                  })),
                },
                {
                  title: t(UI_COPY.library.heading, lang),
                  desc:
                    lang === 'bm'
                      ? `${books.length} buku disemak merentasi tiga tunggak ilmu.`
                      : `${books.length} curated books organized across three pillars.`,
                  primary: () => onNavigate('library'),
                  links: pillars.map((pillar) => ({
                    label: t(PILLAR_LABELS[pillar].name, lang),
                    action: () => onOpenPillarLibrary(pillar),
                  })),
                },
                {
                  title: t(UI_COPY.abiUmmi.heading, lang),
                  desc:
                    lang === 'bm'
                      ? 'Peranan ayah dan ibu, pasangan, ibu ayah tunggal, pemulihan, dan syura.'
                      : 'Fatherhood, motherhood, co-parenting, single parents, repair, and shura.',
                  primary: () => onNavigate('abi-ummi'),
                  links: [
                    {
                      label: t(UI_COPY.abiUmmi.tabSingleParent, lang),
                      action: () =>
                        onOpenRoute
                          ? onOpenRoute({ view: 'abi-ummi', parentsSubpage: 'single-parent' })
                          : onNavigate('abi-ummi'),
                    },
                    {
                      label: t(UI_COPY.abiUmmi.tabRepair, lang),
                      action: () =>
                        onOpenRoute
                          ? onOpenRoute({ view: 'abi-ummi', parentsSubpage: 'repair' })
                          : onNavigate('abi-ummi'),
                    },
                    {
                      label: t(UI_COPY.abiUmmi.tabShura, lang),
                      action: () =>
                        onOpenRoute
                          ? onOpenRoute({ view: 'abi-ummi', parentsSubpage: 'shura' })
                          : onNavigate('abi-ummi'),
                    },
                  ],
                },
                {
                  title: t(UI_COPY.compass.heading, lang),
                  desc:
                    lang === 'bm'
                      ? 'Peta perkembangan daripada lahir hingga dewasa muda.'
                      : 'Developmental roadmap from newborn to young adulthood.',
                  primary: () => onNavigate('compass'),
                  links: stages.map((stage) => ({
                    label: t(stage.ageRange, lang),
                    action: () => onSelectStage(stage.id),
                  })),
                },
                {
                  title: t(UI_COPY.convergence.heading, lang),
                  desc:
                    lang === 'bm'
                      ? `${laws.length} hukum titik temu antara sains, amalan, dan hikmah.`
                      : `${laws.length} convergence laws linking science, practice, and wisdom.`,
                  primary: () => onNavigate('convergence'),
                  links: laws.slice(0, 4).map((law) => ({
                    label: t(law.title, lang),
                    action: () =>
                      onOpenRoute
                        ? onOpenRoute({ view: 'convergence', lawId: law.id })
                        : onNavigate('convergence'),
                  })),
                },
                {
                  title: t(UI_COPY.specialNeeds.title, lang),
                  desc: t(UI_COPY.specialNeeds.atlasCardDesc, lang),
                  primary: () =>
                    onOpenRoute
                      ? onOpenRoute({
                          view: 'special-needs',
                          specialNeedsSubpage: 'overview',
                        })
                      : onNavigate('special-needs'),
                  links: [
                    {
                      label: lang === 'bm' ? 'Ringkasan' : 'Overview',
                      action: () =>
                        onOpenRoute
                          ? onOpenRoute({
                              view: 'special-needs',
                              specialNeedsSubpage: 'overview',
                            })
                          : onNavigate('special-needs'),
                    },
                    ...SPECIAL_NEEDS_CONDITIONS.map((cond) => ({
                      label: t(cond.shortLabel, lang),
                      action: () =>
                        onOpenRoute
                          ? onOpenRoute({
                              view: 'special-needs',
                              specialNeedsSubpage: cond.id,
                            })
                          : onNavigate('special-needs'),
                    })),
                    {
                      label:
                        lang === 'bm' ? 'Laluan Malaysia' : 'Malaysia Pathway',
                      action: () =>
                        onOpenRoute
                          ? onOpenRoute({
                              view: 'special-needs',
                              specialNeedsSubpage: 'malaysia-pathway',
                            })
                          : onNavigate('special-needs'),
                    },
                  ],
                },
                {
                  title: t(UI_COPY.quickGuide.atlasHeading, lang),
                  desc: t(UI_COPY.quickGuide.exploreDesc, lang),
                  primary: () =>
                    onOpenRoute
                      ? onOpenRoute({ view: 'quick-guide', quickGuideTab: 'all' })
                      : onNavigate('quick-guide'),
                  links: [
                    {
                      label: lang === 'bm' ? 'Semua 12 Tip' : 'All 12 Micro-Habits',
                      action: () =>
                        onOpenRoute
                          ? onOpenRoute({ view: 'quick-guide', quickGuideTab: 'all' })
                          : onNavigate('quick-guide'),
                    },
                    {
                      label: lang === 'bm' ? 'Urus Karenah' : 'Handling Karenah',
                      action: () =>
                        onOpenRoute
                          ? onOpenRoute({ view: 'quick-guide', quickGuideTab: 'calm-karenah' })
                          : onNavigate('quick-guide'),
                    },
                    {
                      label: lang === 'bm' ? 'Rutin & Sempadan' : 'Routines & Boundaries',
                      action: () =>
                        onOpenRoute
                          ? onOpenRoute({ view: 'quick-guide', quickGuideTab: 'routines-boundaries' })
                          : onNavigate('quick-guide'),
                    },
                    {
                      label: lang === 'bm' ? '6 Poster Infografik' : '6 Infographic Posters',
                      action: () =>
                        onOpenRoute
                          ? onOpenRoute({ view: 'quick-guide', quickGuideTab: 'posters' })
                          : onNavigate('quick-guide'),
                    },
                  ],
                },
                {
                  title: t(UI_COPY.kitchen.atlasHeading, lang),
                  desc: t(UI_COPY.kitchen.exploreDesc, lang),
                  primary: () =>
                    onOpenRoute
                      ? onOpenRoute({ view: 'kitchen', kitchenTab: 'recipes' })
                      : onNavigate('kitchen'),
                  links: [
                    {
                      label: lang === 'bm' ? '36 Resepi 6 Usia' : '36 Stage Recipes',
                      action: () =>
                        onOpenRoute
                          ? onOpenRoute({ view: 'kitchen', kitchenTab: 'recipes' })
                          : onNavigate('kitchen'),
                    },
                    {
                      label: lang === 'bm' ? 'Panduan Rasa & Pantas' : 'Flavor & Speed Guide',
                      action: () =>
                        onOpenRoute
                          ? onOpenRoute({ view: 'kitchen', kitchenTab: 'guide' })
                          : onNavigate('kitchen'),
                    },
                    {
                      label: lang === 'bm' ? 'Pantri & Prep 1 Jam' : 'Smart Pantry & Prep',
                      action: () =>
                        onOpenRoute
                          ? onOpenRoute({ view: 'kitchen', kitchenTab: 'pantry' })
                          : onNavigate('kitchen'),
                    },
                    {
                      label: lang === 'bm' ? 'Keselamatan & Cerewet' : 'Safety & Picky Eaters',
                      action: () =>
                        onOpenRoute
                          ? onOpenRoute({ view: 'kitchen', kitchenTab: 'safety' })
                          : onNavigate('kitchen'),
                    },
                  ],
                },
              ]
            ).map((entry) => (
              <div
                key={entry.title}
                className="flex min-w-0 flex-col justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 sm:p-6"
              >
                <div>
                  <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                    {entry.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {entry.desc}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                    {entry.links.map((lk) => (
                      <button
                        key={lk.label}
                        type="button"
                        onClick={lk.action}
                        className="text-left font-medium text-[var(--ink-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent-primary)] hover:decoration-[var(--accent-primary)]"
                      >
                        {lk.label}
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={entry.primary}
                  className="mt-5 inline-flex min-h-[44px] items-center gap-1 self-start text-sm font-semibold text-[var(--accent-primary)] underline-offset-4 hover:underline"
                >
                  <span>{entry.title}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>

          <CuratedVideoSection
            videos={ATLAS_SUBPAGE_VIDEOS.explore}
            contextKey="atlas-explore"
            lang={lang}
            traditionLens={profile.traditionLens}
            booksByNumber={booksByNumber}
            onSelectBook={onSelectBook}
            heading={UI_COPY.videos.atlasHeading}
            subtitle={UI_COPY.videos.atlasSubtitle}
          />
        </section>
      )}
    </div>
  );
}
