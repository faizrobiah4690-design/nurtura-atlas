import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Share2 } from 'lucide-react';
import type { BookEntry, ConvergenceLaw, Lang, TraditionLens } from '../types/parenting';
import {
  buildConvergenceLawPoster,
  buildConvergenceOverviewPoster,
  type SharePosterPayload,
} from '../data/sharePosterCopy';
import { UI_COPY, t } from '../data/uiCopy';
import { CONVERGENCE_VIDEOS } from '../data/videos/convergenceVideos';
import { CuratedVideoSection } from '../components/CuratedVideoSection';
import { BookCitationLinks, getPillarColorVar } from '../components/pillarMeta';

export function ConvergencePage({
  lang,
  laws,
  booksByNumber,
  traditionLens = 'integrated',
  activeLawId: controlledLawId,
  onSelectLaw,
  onSelectBook,
  onSharePoster,
}: {
  lang: Lang;
  laws: ConvergenceLaw[];
  booksByNumber: Map<number, BookEntry>;
  traditionLens?: TraditionLens;
  activeLawId?: string | null;
  onSelectLaw?: (lawId: string | null) => void;
  onSelectBook: (bookNumber: number) => void;
  onSharePoster?: (payload: SharePosterPayload) => void;
}) {
  const [internalLawId, setInternalLawId] = useState<string | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const selectedLawId =
    controlledLawId !== undefined ? controlledLawId : internalLawId;

  const setSelectedLawId = (lawId: string | null) => {
    if (controlledLawId === undefined) {
      setInternalLawId(lawId);
    }
    onSelectLaw?.(lawId);
  };

  const activeIndex = selectedLawId
    ? laws.findIndex((law) => law.id === selectedLawId)
    : -1;
  const focusedLaw = activeIndex >= 0 ? laws[activeIndex] : null;
  const visibleLaws = focusedLaw ? [focusedLaw] : laws;

  const jumpToLaw = (index: number) => {
    const next = laws[index];
    if (!next) return;
    setSelectedLawId(next.id);
    contentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="mx-auto max-w-[1240px] px-4 py-10 sm:px-6">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-8">
        <div className="max-w-3xl min-w-0">
          <h1 className="font-display text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
            {t(UI_COPY.convergence.heading, lang)}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
            {t(UI_COPY.convergence.intro, lang)}
          </p>
        </div>

        {onSharePoster && (
          <button
            type="button"
            onClick={() => onSharePoster(buildConvergenceOverviewPoster())}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm font-semibold text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
          >
            <Share2 className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
            <span>{t(UI_COPY.controls.shareInfographic, lang)}</span>
          </button>
        )}
      </header>

      <div
        ref={contentRef}
        className="mt-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-5"
      >
        <div
          aria-label={t(UI_COPY.convergence.heading, lang)}
          className="flex flex-wrap items-center gap-2"
        >
          {laws.map((law, idx) => {
            const selected = focusedLaw?.id === law.id;
            return (
              <button
                key={law.id}
                type="button"
                aria-current={selected ? 'true' : undefined}
                aria-label={`${t(UI_COPY.convergence.lawLabel, lang)} ${idx + 1}: ${t(law.title, lang)}`}
                onClick={() => setSelectedLawId(law.id)}
                className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border px-3 py-2 text-sm font-semibold tabular-nums ${
                  selected
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--on-accent)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
          {focusedLaw && (
            <span className="ml-1 text-sm font-medium text-[var(--ink-muted)] tabular-nums">
              {t(UI_COPY.convergence.lawLabel, lang)} {activeIndex + 1} / {laws.length}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => setSelectedLawId(focusedLaw ? null : (laws[0]?.id ?? null))}
          className="min-h-[44px] text-sm font-semibold text-[var(--accent-primary)] underline underline-offset-4"
        >
          {focusedLaw
            ? t(UI_COPY.convergence.showAllLaws, lang)
            : t(UI_COPY.convergence.focusOneLaw, lang)}
        </button>
      </div>

      <div className="mt-10 space-y-10">
        {visibleLaws.map((law) => {
          const actualIndex = laws.findIndex((item) => item.id === law.id);
          const safeIndex = actualIndex >= 0 ? actualIndex : 0;
          return (
          <section
            key={law.id}
            className="border-b border-[var(--border-hairline)] pb-10 last:border-b-0"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-3xl min-w-0">
                <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
                  {t(law.title, lang)}
                </h2>
                <p className="mt-2.5 text-base leading-relaxed text-[var(--ink-secondary)]">
                  {t(law.principle, lang)}
                </p>
              </div>
              {onSharePoster && (
                <button
                  type="button"
                  onClick={() => onSharePoster(buildConvergenceLawPoster(law, safeIndex))}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                >
                  <Share2 className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>{t(UI_COPY.controls.shareInfographic, lang)}</span>
                </button>
              )}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              <div
                className="min-w-0 rounded-lg border border-[var(--border-hairline)] border-t-4 bg-[var(--bg-elevated)] p-5"
                style={{ borderTopColor: getPillarColorVar('science') }}
              >
                <h3
                  className="font-display text-lg font-semibold"
                  style={{ color: getPillarColorVar('science') }}
                >
                  {t(UI_COPY.convergence.scienceAnchor, lang)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {t(law.scienceAnchor.summary, lang)}
                </p>
                <BookCitationLinks
                  bookNumbers={law.scienceAnchor.bookNumbers}
                  booksByNumber={booksByNumber}
                  lang={lang}
                  onSelectBook={onSelectBook}
                />
              </div>

              <div
                className="min-w-0 rounded-lg border border-[var(--border-hairline)] border-t-4 bg-[var(--bg-elevated)] p-5"
                style={{ borderTopColor: getPillarColorVar('practice') }}
              >
                <h3
                  className="font-display text-lg font-semibold"
                  style={{ color: getPillarColorVar('practice') }}
                >
                  {t(UI_COPY.convergence.practiceAnchor, lang)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {t(law.practiceAnchor.summary, lang)}
                </p>
                <BookCitationLinks
                  bookNumbers={law.practiceAnchor.bookNumbers}
                  booksByNumber={booksByNumber}
                  lang={lang}
                  onSelectBook={onSelectBook}
                />
              </div>

              <div
                className="min-w-0 rounded-lg border border-[var(--border-hairline)] border-t-4 bg-[var(--bg-elevated)] p-5"
                style={{ borderTopColor: getPillarColorVar('islamic') }}
              >
                <h3
                  className="font-display text-lg font-semibold"
                  style={{ color: getPillarColorVar('islamic') }}
                >
                  {t(UI_COPY.convergence.islamicAnchor, lang)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {t(law.islamicAnchor.summary, lang)}
                </p>
                <BookCitationLinks
                  bookNumbers={law.islamicAnchor.bookNumbers}
                  booksByNumber={booksByNumber}
                  lang={lang}
                  onSelectBook={onSelectBook}
                />
              </div>
            </div>

            <div className="mt-5 rounded-lg bg-[var(--bg-recess)] p-5">
              <p className="text-sm leading-relaxed text-[var(--ink-primary)]">
                <span className="font-semibold text-[var(--accent-primary)]">
                  {t(UI_COPY.convergence.dailyHabit, lang)}:{' '}
                </span>
                {t(law.dailyHabit, lang)}
              </p>
            </div>

            <CuratedVideoSection
              videos={CONVERGENCE_VIDEOS[law.id] ?? []}
              contextKey={law.id}
              lang={lang}
              traditionLens={traditionLens}
              booksByNumber={booksByNumber}
              onSelectBook={onSelectBook}
              heading={UI_COPY.videos.convergenceHeading}
              subtitle={UI_COPY.videos.convergenceSubtitle}
            />

            {focusedLaw && (
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-5">
                <button
                  type="button"
                  disabled={activeIndex <= 0}
                  onClick={() => jumpToLaw(activeIndex - 1)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-2 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)] disabled:opacity-40"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>{t(UI_COPY.convergence.prevLaw, lang)}</span>
                </button>

                <button
                  type="button"
                  disabled={activeIndex >= laws.length - 1}
                  onClick={() => jumpToLaw(activeIndex + 1)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90 disabled:opacity-40"
                >
                  <span>{t(UI_COPY.convergence.nextLaw, lang)}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </section>
          );
        })}
      </div>
    </div>
  );
}
