import { useMemo } from 'react';
import {
  ArrowRight,
  Headphones,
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
import { getRecommendedBooks, getRecommendedPlaybooks } from '../hooks/useFamilyProfile';
import type { LearningMomentumState } from '../hooks/useLearningMomentum';
import { useLocalStorageState } from '../hooks/usePersistentState';
import type { SharePosterPayload } from '../data/sharePosterCopy';
import { CURRICULUM_MODULES } from '../data/curriculum';
import { BROLL_VIDEOS } from '../data/mediaCatalog';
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
import { MoodCheckInBar } from '../components/MoodCheckInBar';
import { InsightSparkDeck } from '../components/InsightSparkDeck';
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
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1.5 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
        >
          <SlidersHorizontal className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
          <span>{t(UI_COPY.controls.personalize, lang)}</span>
        </button>
      </div>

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
                  className="inline-flex min-h-[40px] items-center gap-1.5 font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-primary)]"
                >
                  <Headphones className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>{t(UI_COPY.library.listenOneTap, lang)}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectBook(book.number)}
                  className="inline-flex min-h-[40px] items-center gap-1 font-semibold text-[var(--accent-primary)] underline-offset-4 hover:underline"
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
      </section>
    </div>
  );
}
