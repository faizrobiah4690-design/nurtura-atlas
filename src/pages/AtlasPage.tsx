import { useMemo } from 'react';
import {
  Activity,
  ArrowRight,
  Brain,
  Compass,
  Headphones,
  HeartHandshake,
  MessageSquareText,
  SlidersHorizontal,
  Wind,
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
} from '../types/parenting';
import type { AudioTrack } from '../audio/speechEngine';
import { getRecommendedBooks, getRecommendedPlaybooks } from '../hooks/useFamilyProfile';
import type { LearningMomentumState } from '../hooks/useLearningMomentum';
import { useLocalStorageState } from '../hooks/usePersistentState';
import type { SharePosterPayload } from '../data/sharePosterCopy';
import { CURRICULUM_MODULES } from '../data/curriculum';
import { BROLL_VIDEOS, EDITORIAL_PHOTOS } from '../data/mediaCatalog';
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
import { MoodCheckInBar } from '../components/MoodCheckInBar';
import { InsightSparkDeck } from '../components/InsightSparkDeck';
import { PillarLabel, getPillarColorVar } from '../components/pillarMeta';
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
          en: `Welcome, ${whoEn}. Here is a 90-second calm brief ${childContextEn}. Remember: your child borrows your steady nervous system before they can regulate their own.`,
          bm: `Selamat datang, ${whoBm}. Ini ialah ringkasan tenang 90 saat ${childContextBm}. Ingatlah: anak meminjam ketenangan sistem saraf anda sebelum mereka mampu mengawal diri sendiri.`,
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
    () => getRecommendedBooks(profile, books).slice(0, 4),
    [profile, books]
  );

  const urgentPlaybooks = useMemo(
    () => getRecommendedPlaybooks(profile, playbooks).slice(0, 4),
    [profile, playbooks]
  );

  const featuredLaws = laws.slice(0, 2);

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

  const labShortcuts: {
    tab: StudioTabId;
    title: string;
    desc: string;
    icon: typeof Brain;
  }[] = [
    {
      tab: 'brain',
      title: t(UI_COPY.atlas.labBrainTitle, lang),
      desc: t(UI_COPY.atlas.labBrainDesc, lang),
      icon: Brain,
    },
    {
      tab: 'scenario',
      title: t(UI_COPY.atlas.labScenarioTitle, lang),
      desc: t(UI_COPY.atlas.labScenarioDesc, lang),
      icon: Activity,
    },
    {
      tab: 'reset',
      title: t(UI_COPY.atlas.labResetTitle, lang),
      desc: t(UI_COPY.atlas.labResetDesc, lang),
      icon: Wind,
    },
    {
      tab: 'translator',
      title: t(UI_COPY.atlas.labTranslatorTitle, lang),
      desc: t(UI_COPY.atlas.labTranslatorDesc, lang),
      icon: MessageSquareText,
    },
    {
      tab: 'neurobiology',
      title: t(UI_COPY.atlas.labNeuroTitle, lang),
      desc: t(UI_COPY.atlas.labNeuroDesc, lang),
      icon: HeartHandshake,
    },
  ];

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
            <span>{t(UI_COPY.atlas.startHereCta, lang)}</span>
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
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md border px-4 py-2.5 text-sm font-semibold backdrop-blur-xs"
            style={{
              backgroundColor: 'var(--hero-control-bg)',
              borderColor: 'var(--hero-control-border)',
              color: 'var(--hero-ink)',
            }}
          >
            <Headphones className="h-4 w-4" aria-hidden="true" />
            <span>{t(UI_COPY.controls.listenBrief, lang)}</span>
          </button>

          <button
            type="button"
            onClick={onOpenProfile}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md border px-4 py-2.5 text-sm font-semibold backdrop-blur-xs"
            style={{
              backgroundColor: 'var(--hero-control-bg)',
              borderColor: 'var(--hero-control-border)',
              color: 'var(--hero-ink)',
            }}
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            <span>{t(UI_COPY.controls.personalize, lang)}</span>
          </button>
        </div>
      </MediaHeroBanner>

      {profile.children.length >= 2 && (
        <div
          aria-label="Child profile switcher"
          className="mt-5 flex flex-wrap items-center gap-2 border-b border-[var(--border-hairline)] pb-4"
        >
          {profile.children.map((child) => {
            const active = activeChild?.id === child.id;
            return (
              <button
                key={child.id}
                type="button"
                aria-pressed={active}
                onClick={() => onSelectActiveChild(child.id)}
                className={`min-h-[44px] rounded-md border px-3 py-1.5 text-sm font-medium ${
                  active
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
                }`}
              >
                {child.name} ({t(AGE_STAGE_LABELS[child.stage], lang)})
              </button>
            );
          })}
        </div>
      )}

      <div className="mt-8">
        <MoodCheckInBar
          lang={lang}
          nextStepNumber={nextStepNumber}
          onStartCurriculum={() => onNavigate('start')}
          onOpenPlaybook={onSelectPlaybook}
          onOpenReset={() => onOpenStudioTab('reset')}
          onPlayAudio={onPlayAudio}
        />
      </div>

      <section className="mt-10 space-y-5">
        <div className="grid grid-cols-3 divide-x divide-[var(--border-hairline)] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
          <div className="px-4 py-3.5 sm:px-6">
            <p className="text-xs font-medium text-[var(--ink-muted)]">
              {t(UI_COPY.momentum.insightsAbsorbed, lang)}
            </p>
            <p className="mt-1 font-display text-2xl font-semibold text-[var(--ink-primary)] tabular-nums">
              {momentumState.insightsAbsorbed.length}
            </p>
          </div>
          <div className="px-4 py-3.5 sm:px-6">
            <p className="text-xs font-medium text-[var(--ink-muted)]">
              {t(UI_COPY.momentum.stepsDone, lang)}
            </p>
            <p className="mt-1 font-display text-2xl font-semibold text-[var(--ink-primary)] tabular-nums">
              {completedStepsCount} / {CURRICULUM_MODULES.length}
            </p>
          </div>
          <div className="px-4 py-3.5 sm:px-6">
            <p className="text-xs font-medium text-[var(--ink-muted)]">
              {t(UI_COPY.momentum.streakDays, lang)}
            </p>
            <p className="mt-1 font-display text-2xl font-semibold text-[var(--accent-primary)] tabular-nums">
              {momentumState.streakDays} {t(UI_COPY.momentum.daysUnit, lang)}
            </p>
          </div>
        </div>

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

      <section className="mt-12">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
              {t(UI_COPY.atlas.interactiveLaunchHeading, lang)}
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
              {t(UI_COPY.atlas.interactiveLaunchSub, lang)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('studio')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:underline underline-offset-4"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>{t(UI_COPY.nav.studio, lang)}</span>
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {labShortcuts.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.tab}
                type="button"
                onClick={() => onOpenStudioTab(item.tab)}
                className="group flex min-w-0 flex-col justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 text-left hover:border-[var(--border-strong)]"
              >
                <div>
                  <Icon
                    className="h-5 w-5 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-3 font-display text-xl font-semibold text-[var(--ink-primary)] group-hover:text-[var(--accent-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {item.desc}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent-primary)]">
                  <span>{t(UI_COPY.atlas.openLab, lang)}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="mt-14 border-t border-[var(--border-hairline)] pt-12">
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
            className="text-sm font-semibold text-[var(--accent-primary)] hover:underline underline-offset-4"
          >
            {t(UI_COPY.atlas.secondaryAction, lang)}
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {recommendedBooks.map(({ book, reason }) => {
            const photo = EDITORIAL_PHOTOS[book.pillar];
            return (
              <div
                key={book.id}
                className="flex min-w-0 flex-col justify-between overflow-hidden rounded-lg border border-[var(--border-hairline)] border-t-4 bg-[var(--bg-elevated)]"
                style={{ borderTopColor: getPillarColorVar(book.pillar) }}
              >
                <div>
                  <img
                    src={photo.src}
                    alt={t(photo.alt, lang)}
                    decoding="async"
                    className="h-32 w-full object-cover"
                  />
                  <div className="p-4">
                    <p className="text-xs font-semibold text-[var(--accent-primary)]">
                      {t(reason, lang)}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-[var(--ink-primary)]">
                      #{book.number} {book.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm text-[var(--ink-secondary)]">
                      {t(book.oneLineEssence, lang)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-[var(--border-hairline)] px-4 py-3 text-sm">
                  <button
                    type="button"
                    onClick={() => onPlayAudio(buildBookAudioTrack(book))}
                    className="inline-flex items-center gap-1 font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-primary)]"
                  >
                    <Headphones className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                    <span>{t(UI_COPY.library.listenOneTap, lang)}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectBook(book.number)}
                    className="inline-flex items-center gap-1 font-semibold text-[var(--accent-primary)] hover:underline underline-offset-4"
                  >
                    <span>{t(UI_COPY.library.openDossier, lang)}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-14 border-t border-[var(--border-hairline)] pt-12">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
            {t(UI_COPY.atlas.stagesHeading, lang)}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('compass')}
            className="text-sm font-semibold text-[var(--accent-primary)] hover:underline underline-offset-4"
          >
            {t(UI_COPY.atlas.stagesAction, lang)}
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stages.map((stage) => {
            const stagePhoto = EDITORIAL_PHOTOS[stage.id];
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => onSelectStage(stage.id)}
                className="group min-w-0 overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-left hover:border-[var(--border-strong)]"
              >
                <img
                  src={stagePhoto.src}
                  alt={t(stagePhoto.alt, lang)}
                  decoding="async"
                  className="h-36 w-full object-cover"
                />
                <div className="p-5">
                  <p className="text-sm font-medium text-[var(--accent-primary)] tabular-nums">
                    {t(stage.ageRange, lang)}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[var(--ink-primary)] group-hover:text-[var(--accent-primary)]">
                    {t(stage.title, lang)}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {t(stage.headline, lang)}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="mt-14 border-t border-[var(--border-hairline)] pt-12">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
            {t(UI_COPY.atlas.pillarsHeading, lang)}
          </h2>
          <span className="text-sm text-[var(--ink-muted)] tabular-nums">
            {books.length} {t(UI_COPY.library.booksUnit, lang)}
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {pillars.map((pillar) => {
            const meta = PILLAR_LABELS[pillar];
            return (
              <div
                key={pillar}
                className="flex min-w-0 flex-col justify-between rounded-lg border border-[var(--border-hairline)] border-t-4 bg-[var(--bg-elevated)] p-6"
                style={{ borderTopColor: getPillarColorVar(pillar) }}
              >
                <div>
                  <PillarLabel pillar={pillar} lang={lang} showRange />
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {t(meta.subtitle, lang)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenPillarLibrary(pillar)}
                  className="mt-6 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[var(--accent-primary)] hover:underline underline-offset-4"
                >
                  <span>{t(UI_COPY.atlas.pillarsAction, lang)}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-14 border-t border-[var(--border-hairline)] pt-12">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
              {t(UI_COPY.atlas.urgentHeading, lang)}
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
              {t(UI_COPY.atlas.urgentSub, lang)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('playbooks')}
            className="text-sm font-semibold text-[var(--accent-primary)] hover:underline underline-offset-4"
          >
            {t(UI_COPY.atlas.primaryAction, lang)}
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {urgentPlaybooks.map((pb) => (
            <button
              key={pb.id}
              type="button"
              onClick={() => onSelectPlaybook(pb.id)}
              className="group min-w-0 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 text-left hover:border-[var(--border-strong)]"
            >
              <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)] group-hover:text-[var(--accent-primary)]">
                {t(pb.title, lang)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {t(pb.triggerMoment, lang)}
              </p>
            </button>
          ))}
        </div>
      </section>

      <section className="mt-14 border-t border-[var(--border-hairline)] pt-12">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
            {t(UI_COPY.atlas.featuredConvergenceHeading, lang)}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('convergence')}
            className="text-sm font-semibold text-[var(--accent-primary)] hover:underline underline-offset-4"
          >
            {t(UI_COPY.atlas.featuredConvergenceAction, lang)}
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {featuredLaws.map((law) => (
            <div
              key={law.id}
              className="min-w-0 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-recess)] p-6"
            >
              <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                {t(law.title, lang)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {t(law.principle, lang)}
              </p>
              <p className="mt-4 border-t border-[var(--border-hairline)] pt-3 text-sm text-[var(--ink-primary)]">
                <span className="font-semibold">
                  {t(UI_COPY.convergence.dailyHabit, lang)}:{' '}
                </span>
                {t(law.dailyHabit, lang)}
              </p>
              <div className="mt-3 flex flex-wrap gap-3 text-sm">
                {[
                  ...law.scienceAnchor.bookNumbers.slice(0, 1),
                  ...law.practiceAnchor.bookNumbers.slice(0, 1),
                  ...law.islamicAnchor.bookNumbers.slice(0, 1),
                ].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => onSelectBook(num)}
                    className="font-medium text-[var(--accent-primary)] underline underline-offset-4 tabular-nums"
                  >
                    #{num}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
