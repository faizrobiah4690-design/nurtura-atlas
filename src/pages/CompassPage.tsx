import { Headphones, Share2, Utensils } from 'lucide-react';
import type {
  AgeStageGuide,
  AgeStageId,
  BookEntry,
  FamilyProfile,
  Lang,
} from '../types/parenting';
import type { AudioTrack } from '../audio/speechEngine';
import {
  buildAgeCompassOverviewPoster,
  buildAgeStagePoster,
  type SharePosterPayload,
} from '../data/sharePosterCopy';
import { BROLL_VIDEOS } from '../data/mediaCatalog';
import { STAGE_VIDEOS } from '../data/videoCatalog';
import { UI_COPY, t } from '../data/uiCopy';
import { CuratedVideoSection } from '../components/CuratedVideoSection';
import { MediaHeroBanner } from '../components/MediaHeroBanner';
import { ScriptPair } from '../components/ScriptPair';
import { getPillarColorVar } from '../components/pillarMeta';

export function buildStageAudioTrack(stage: AgeStageGuide): AudioTrack {
  const firstScript = stage.keyScripts[0];
  return {
    id: `stage-audio-${stage.id}`,
    title: stage.title,
    subtitle: stage.ageRange,
    segments: [
      {
        heading: stage.title,
        text: stage.headline,
      },
      {
        heading: UI_COPY.compass.brainAndSoul,
        text: stage.brainAndSoulState,
      },
      {
        heading: UI_COPY.compass.primaryTask,
        text: stage.primaryDevelopmentalTask,
      },
      ...(firstScript
        ? [
            {
              heading: UI_COPY.compass.keyScripts,
              text: {
                en: `${firstScript.situation.en}. Try saying: ${firstScript.trySaying.en}`,
                bm: `${firstScript.situation.bm}. Cuba ucapkan: ${firstScript.trySaying.bm}`,
              },
            },
          ]
        : []),
    ],
  };
}

export function CompassPage({
  lang,
  profile,
  stages,
  selectedStageId,
  onSelectStage,
  booksByNumber,
  onSelectBook,
  onPlayAudio,
  onStopAudio,
  onSharePoster,
  onOpenKitchen,
}: {
  lang: Lang;
  profile: FamilyProfile;
  stages: AgeStageGuide[];
  selectedStageId: AgeStageId;
  onSelectStage: (stageId: AgeStageId) => void;
  booksByNumber: Map<number, BookEntry>;
  onSelectBook: (bookNumber: number) => void;
  onPlayAudio: (track: AudioTrack) => void;
  onStopAudio?: () => void;
  onSharePoster?: (payload: SharePosterPayload) => void;
  onOpenKitchen?: (stageId: AgeStageId) => void;
}) {
  const activeStage =
    stages.find((s) => s.id === selectedStageId) ?? stages[0];

  if (!activeStage) return null;

  const stageVideo = BROLL_VIDEOS[activeStage.id];

  return (
    <div className="mx-auto max-w-[1240px] px-4 py-10 sm:px-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl min-w-0">
          <h1 className="font-display text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
            {t(UI_COPY.compass.heading, lang)}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
            {t(UI_COPY.compass.intro, lang)}
          </p>
        </div>

        {onSharePoster && (
          <button
            type="button"
            onClick={() => onSharePoster(buildAgeCompassOverviewPoster())}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
          >
            <Share2 className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
            <span>{t(UI_COPY.controls.overviewPoster, lang)}</span>
          </button>
        )}
      </header>

      <div
        role="tablist"
        aria-label={t(UI_COPY.compass.heading, lang)}
        className="mt-8 grid grid-cols-2 gap-2 border-b border-[var(--border-hairline)] pb-4 sm:grid-cols-3 lg:grid-cols-6"
      >
        {stages.map((stage) => {
          const selected = stage.id === activeStage.id;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => onSelectStage(stage.id)}
              className={`rounded-md border px-3 py-2.5 text-left ${
                selected
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <span className="block text-xs font-medium text-[var(--accent-primary)] tabular-nums">
                {t(stage.ageRange, lang)}
              </span>
              <span className="mt-0.5 block font-display text-base font-semibold">
                {t(stage.title, lang)}
              </span>
            </button>
          );
        })}
      </div>

      <section className="mt-8 space-y-10">
        <MediaHeroBanner
          compact
          lang={lang}
          video={{
            src: stageVideo.src,
            poster: stageVideo.poster,
            alt: t(stageVideo.alt, lang),
          }}
        >
          <p className="text-sm font-semibold text-[var(--hero-ink-muted)] tabular-nums">
            {t(activeStage.ageRange, lang)}
          </p>
          <h2 className="mt-1 font-display text-3xl font-semibold text-[var(--hero-ink)] sm:text-4xl">
            {t(activeStage.title, lang)}
          </h2>
          <p className="mt-2 font-display text-lg text-[var(--hero-ink-muted)] sm:text-xl">
            {t(activeStage.headline, lang)}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onPlayAudio(buildStageAudioTrack(activeStage))}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90"
            >
              <Headphones className="h-4 w-4" aria-hidden="true" />
              <span>{t(UI_COPY.controls.listenStageGuide, lang)}</span>
            </button>

            {onSharePoster && (
              <button
                type="button"
                onClick={() => onSharePoster(buildAgeStagePoster(activeStage))}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border px-4 py-2 text-sm font-semibold backdrop-blur-xs hover:opacity-90"
                style={{
                  backgroundColor: 'var(--hero-control-bg)',
                  borderColor: 'var(--hero-control-border)',
                  color: 'var(--hero-ink)',
                }}
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
                <span>{t(UI_COPY.controls.shareInfographic, lang)}</span>
              </button>
            )}
          </div>
        </MediaHeroBanner>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="min-w-0 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6">
            <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
              {t(UI_COPY.compass.brainAndSoul, lang)}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {t(activeStage.brainAndSoulState, lang)}
            </p>
          </div>

          <div className="min-w-0 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6">
            <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
              {t(UI_COPY.compass.primaryTask, lang)}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {t(activeStage.primaryDevelopmentalTask, lang)}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="min-w-0 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-recess)] p-6">
            <h3 className="font-display text-xl font-semibold text-[var(--accent-primary)]">
              {t(UI_COPY.compass.stopDoing, lang)}
            </h3>
            <ul className="mt-3 divide-y divide-[var(--border-hairline)]">
              {activeStage.stopDoing.map((item, idx) => (
                <li
                  key={idx}
                  className="py-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]"
                >
                  {t(item, lang)}
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6">
            <h3 className="font-display text-xl font-semibold text-[var(--pillar-islamic)]">
              {t(UI_COPY.compass.startDoing, lang)}
            </h3>
            <ul className="mt-3 divide-y divide-[var(--border-hairline)]">
              {activeStage.startDoing.map((item, idx) => (
                <li
                  key={idx}
                  className="py-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]"
                >
                  {t(item, lang)}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="prose-measure">
          <h3 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
            {t(UI_COPY.compass.islamicMilestones, lang)}
          </h3>
          <ul className="mt-3 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
            {activeStage.islamicMilestones.map((item, idx) => (
              <li
                key={idx}
                className="py-3 text-base leading-relaxed text-[var(--ink-secondary)]"
              >
                {t(item, lang)}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
            {t(UI_COPY.compass.keyScripts, lang)}
          </h3>
          <div className="mt-4 space-y-5">
            {activeStage.keyScripts.map((script, idx) => (
              <ScriptPair key={idx} script={script} lang={lang} />
            ))}
          </div>
        </div>

        <CuratedVideoSection
          videos={STAGE_VIDEOS[activeStage.id] ?? []}
          contextKey={activeStage.id}
          lang={lang}
          traditionLens={profile.traditionLens}
          booksByNumber={booksByNumber}
          onSelectBook={onSelectBook}
          onBeforePlay={onStopAudio}
        />

        {onOpenKitchen && (
          <div className="flex flex-col gap-3 rounded-lg border-l-4 border-[var(--pillar-islamic)] bg-[var(--bg-recess)] p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--pillar-islamic)]">
                <Utensils className="h-4 w-4" aria-hidden="true" />
                <span>
                  {lang === 'bm'
                    ? 'Dapur Keluarga · Resepi Mengikut Usia'
                    : 'Family Kitchen · Recipes for This Stage'}
                </span>
              </div>
              <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                {lang === 'bm'
                  ? 'Teroka 6 resepi sihat, lazat, dan mudah dicari khas untuk fasa usia ini lengkap dengan video YouTube & klip TikTok.'
                  : 'Explore 6 healthy, delicious everyday halal recipes matched to this age stage with verified YouTube & TikTok videos.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenKitchen(activeStage.id)}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90"
            >
              <span>
                {lang === 'bm' ? 'Buka Resepi Fasa Ini' : 'Open Stage Recipes'}
              </span>
            </button>
          </div>
        )}

        <div>
          <h3 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
            {t(UI_COPY.compass.essentialBooks, lang)}
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {activeStage.essentialBookNumbers.map((num) => {
              const book = booksByNumber.get(num);
              if (!book) return null;
              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => onSelectBook(num)}
                  className="min-w-0 rounded-lg border border-[var(--border-hairline)] border-l-4 bg-[var(--bg-elevated)] p-4 text-left hover:border-[var(--border-strong)]"
                  style={{ borderLeftColor: getPillarColorVar(book.pillar) }}
                >
                  <p className="text-xs font-semibold text-[var(--ink-muted)] tabular-nums">
                    #{book.number}
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-[var(--ink-primary)]">
                    {book.title}
                  </p>
                  <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                    {book.authors.join(', ')}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
