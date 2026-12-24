import { useMemo, useState } from 'react';
import { ArrowRight, Headphones, LayoutGrid, List, Search, Share2 } from 'lucide-react';
import type { AgeStageId, BookEntry, FamilyProfile, Lang, Pillar } from '../types/parenting';
import type { AudioTrack } from '../audio/speechEngine';
import {
  buildBookPoster,
  buildLibraryPillarPoster,
  type SharePosterPayload,
} from '../data/sharePosterCopy';
import { getRecommendedBooks } from '../hooks/useFamilyProfile';
import { AGE_STAGE_LABELS, PILLAR_LABELS, UI_COPY, t } from '../data/uiCopy';
import { LIBRARY_PILLAR_VIDEOS } from '../data/videos/pageSubpageVideos';
import { CuratedVideoSection } from '../components/CuratedVideoSection';
import { PillarLabel, getPillarColorVar } from '../components/pillarMeta';
import { buildBookAudioTrack } from '../components/BookDossierView';

export function LibraryPage({
  lang,
  profile,
  books,
  selectedPillar,
  onSelectPillar,
  onSelectBook,
  onPlayAudio,
  onSharePoster,
}: {
  lang: Lang;
  profile: FamilyProfile;
  books: BookEntry[];
  selectedPillar: Pillar | 'all';
  onSelectPillar: (pillar: Pillar | 'all') => void;
  onSelectBook: (bookNumber: number) => void;
  onPlayAudio: (track: AudioTrack) => void;
  onSharePoster?: (payload: SharePosterPayload) => void;
}) {
  const [query, setQuery] = useState('');
  const [stageFilter, setStageFilter] = useState<AgeStageId | 'all'>('all');
  const [viewMode, setViewMode] = useState<'visual' | 'ledger'>('ledger');

  const recommended = useMemo(
    () => getRecommendedBooks(profile, books).slice(0, 3),
    [profile, books]
  );

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return books.filter((book) => {
      if (selectedPillar !== 'all' && book.pillar !== selectedPillar) {
        return false;
      }
      if (stageFilter !== 'all' && !book.ageStages.includes(stageFilter)) {
        return false;
      }
      if (!q) return true;
      const hay = [
        String(book.number),
        book.title,
        book.subtitle ?? '',
        book.malayTitle ?? '',
        book.authors.join(' '),
        book.oneLineEssence.en,
        book.oneLineEssence.bm,
        book.topics.join(' '),
        ...book.signatureFrameworks.map((f) => f.name),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [books, query, selectedPillar, stageFilter]);

  const pillarTabs: { id: Pillar | 'all'; label: string }[] = [
    { id: 'all', label: t(UI_COPY.library.allPillars, lang) },
    { id: 'science', label: t(PILLAR_LABELS.science.name, lang) },
    { id: 'practice', label: t(PILLAR_LABELS.practice.name, lang) },
    { id: 'islamic', label: t(PILLAR_LABELS.islamic.name, lang) },
  ];

  const booksByNumber = useMemo(() => {
    const map = new Map<number, BookEntry>();
    for (const book of books) {
      map.set(book.number, book);
    }
    return map;
  }, [books]);

  const stages: (AgeStageId | 'all')[] = [
    'all',
    'newborn',
    'toddler',
    'early',
    'middle',
    'teen',
    'adult',
  ];

  return (
    <div className="mx-auto max-w-[1240px] px-4 py-10 sm:px-6">
      <header className="max-w-3xl">
        <h1 className="font-display text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
          {t(UI_COPY.library.heading, lang)}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
          {t(UI_COPY.library.intro, lang)}
        </p>
      </header>

      <div className="mt-8 space-y-4 border-b border-[var(--border-hairline)] pb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label={t(UI_COPY.library.heading, lang)}
            className="flex flex-wrap gap-2"
          >
            {pillarTabs.map((tab) => {
              const active = selectedPillar === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectPillar(tab.id)}
                  className={`min-h-[44px] rounded-md border px-3.5 py-2 text-sm font-medium ${
                    active
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {onSharePoster && (
            <button
              type="button"
              onClick={() => onSharePoster(buildLibraryPillarPoster(selectedPillar))}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm font-semibold text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
            >
              <Share2 className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>{t(UI_COPY.controls.shareInfographic, lang)}</span>
            </button>
          )}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-md">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t(UI_COPY.library.searchPlaceholder, lang)}
              className="min-h-[44px] w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] py-2 pl-9 pr-3 text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] sm:text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              aria-label={t(UI_COPY.library.allStages, lang)}
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value as AgeStageId | 'all')}
              className="min-h-[44px] rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-2 text-base text-[var(--ink-primary)] sm:text-sm"
            >
              {stages.map((stage) => (
                <option key={stage} value={stage}>
                  {stage === 'all'
                    ? t(UI_COPY.library.allStages, lang)
                    : t(AGE_STAGE_LABELS[stage], lang)}
                </option>
              ))}
            </select>

            <div
              role="group"
              aria-label="Library layout toggle"
              className="inline-flex rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-0.5"
            >
              <button
                type="button"
                aria-pressed={viewMode === 'visual'}
                onClick={() => setViewMode('visual')}
                className={`inline-flex items-center gap-1 rounded px-2.5 py-1.5 text-sm font-medium ${
                  viewMode === 'visual'
                    ? 'bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                    : 'text-[var(--ink-secondary)]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t(UI_COPY.library.viewVisual, lang)}</span>
              </button>
              <button
                type="button"
                aria-pressed={viewMode === 'ledger'}
                onClick={() => setViewMode('ledger')}
                className={`inline-flex items-center gap-1 rounded px-2.5 py-1.5 text-sm font-medium ${
                  viewMode === 'ledger'
                    ? 'bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                    : 'text-[var(--ink-secondary)]'
                }`}
              >
                <List className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t(UI_COPY.library.viewLedger, lang)}</span>
              </button>
            </div>

            <p className="text-sm text-[var(--ink-muted)] tabular-nums">
              {t(UI_COPY.library.showingCount, lang)} {filteredBooks.length}{' '}
              {t(UI_COPY.library.ofCount, lang)} {books.length}{' '}
              {t(UI_COPY.library.booksUnit, lang)}
            </p>
          </div>
        </div>
      </div>

      {!query.trim() && selectedPillar === 'all' && stageFilter === 'all' && recommended.length > 0 && (
        <section className="mt-6 rounded-lg bg-[var(--bg-recess)] p-5">
          <h2 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
            {t(UI_COPY.library.recommendedHeading, lang)}
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3">
            {recommended.map(({ book, reason }) => (
              <div
                key={book.id}
                className="flex min-w-0 flex-col justify-between border-t-2 pt-3"
                style={{ borderTopColor: getPillarColorVar(book.pillar) }}
              >
                <div>
                  <p className="text-xs font-semibold text-[var(--accent-primary)]">
                    {t(reason, lang)}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-[var(--ink-primary)]">
                    #{book.number} {book.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-sm text-[var(--ink-secondary)]">
                    {t(book.oneLineEssence, lang)}
                  </p>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onPlayAudio(buildBookAudioTrack(book))}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-primary)]"
                    >
                      <Headphones className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                      <span>{t(UI_COPY.library.listenOneTap, lang)}</span>
                    </button>
                    {onSharePoster && (
                      <button
                        type="button"
                        onClick={() => onSharePoster(buildBookPoster(book))}
                        className="inline-flex min-h-[44px] items-center gap-1 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--accent-primary)]"
                      >
                        <Share2 className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                        <span>{t(UI_COPY.controls.posterShort, lang)}</span>
                      </button>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectBook(book.number)}
                    className="inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold text-[var(--accent-primary)] hover:underline underline-offset-4"
                  >
                    <span>{t(UI_COPY.library.openDossier, lang)}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {filteredBooks.length === 0 ? (
        <div className="mt-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-8 text-center">
          <p className="text-base text-[var(--ink-secondary)]">
            {t(UI_COPY.library.emptyState, lang)}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setStageFilter('all');
              onSelectPillar('all');
            }}
            className="mt-4 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)]"
          >
            {t(UI_COPY.playbooks.clearFilters, lang)}
          </button>
        </div>
      ) : viewMode === 'ledger' ? (
        <div className="mt-8 divide-y divide-[var(--border-hairline)] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
          {filteredBooks.map((book) => (
            <div
              key={book.id}
              className="flex flex-col justify-between gap-4 border-l-4 p-4 sm:flex-row sm:items-center sm:p-5"
              style={{ borderLeftColor: getPillarColorVar(book.pillar) }}
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                  <span className="font-semibold text-[var(--ink-primary)] tabular-nums">
                    #{book.number}
                  </span>
                  <PillarLabel pillar={book.pillar} lang={lang} />
                  <span className="text-[var(--ink-muted)] tabular-nums">{book.year}</span>
                </div>
                <h2 className="mt-1 font-display text-xl font-semibold text-[var(--ink-primary)]">
                  {book.title}
                </h2>
                <p className="mt-0.5 text-sm text-[var(--ink-secondary)]">
                  {book.authors.join(', ')}
                </p>
                <p className="mt-1.5 line-clamp-2 text-sm text-[var(--ink-secondary)]">
                  {t(book.oneLineEssence, lang)}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onPlayAudio(buildBookAudioTrack(book))}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                >
                  <Headphones className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>{t(UI_COPY.library.listenOneTap, lang)}</span>
                </button>
                {onSharePoster && (
                  <button
                    type="button"
                    onClick={() => onSharePoster(buildBookPoster(book))}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                  >
                    <Share2 className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                    <span>{t(UI_COPY.controls.posterShort, lang)}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onSelectBook(book.number)}
                  className="inline-flex min-h-[44px] items-center gap-1 px-1 text-sm font-semibold text-[var(--accent-primary)] hover:underline underline-offset-4"
                >
                  <span>{t(UI_COPY.library.openDossier, lang)}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredBooks.map((book) => (
            <div
              key={book.id}
              className="flex min-w-0 flex-col justify-between overflow-hidden rounded-lg border border-[var(--border-hairline)] border-l-4 bg-[var(--bg-elevated)]"
              style={{ borderLeftColor: getPillarColorVar(book.pillar) }}
            >
              <div className="p-6 pb-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="font-semibold text-[var(--ink-primary)] tabular-nums">
                    #{book.number}
                  </span>
                  <PillarLabel pillar={book.pillar} lang={lang} />
                </div>

                <h2 className="mt-2.5 font-display text-2xl font-semibold leading-snug text-[var(--ink-primary)]">
                  {book.title}
                </h2>

                {book.malayTitle && (
                  <p className="mt-1 text-sm italic text-[var(--ink-muted)]">
                    {book.malayTitle}
                  </p>
                )}

                <p className="mt-1.5 text-sm font-medium text-[var(--ink-secondary)]">
                  {book.authors.join(', ')} ({book.year})
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {t(book.oneLineEssence, lang)}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] px-6 py-2.5 text-sm">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onPlayAudio(buildBookAudioTrack(book))}
                    className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-primary)]"
                  >
                    <Headphones className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                    <span>{t(UI_COPY.library.listenOneTap, lang)}</span>
                  </button>
                  {onSharePoster && (
                    <button
                      type="button"
                      onClick={() => onSharePoster(buildBookPoster(book))}
                      className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-[var(--ink-secondary)] hover:text-[var(--accent-primary)]"
                    >
                      <Share2 className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                      <span>{t(UI_COPY.controls.posterShort, lang)}</span>
                    </button>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => onSelectBook(book.number)}
                  className="inline-flex min-h-[44px] items-center gap-1 font-semibold text-[var(--accent-primary)] hover:underline underline-offset-4"
                >
                  <span>{t(UI_COPY.library.openDossier, lang)}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <section className="mt-12">
        <CuratedVideoSection
          videos={LIBRARY_PILLAR_VIDEOS[selectedPillar] ?? []}
          contextKey={`library-${selectedPillar}`}
          lang={lang}
          traditionLens={profile.traditionLens}
          booksByNumber={booksByNumber}
          onSelectBook={onSelectBook}
          heading={UI_COPY.videos.libraryHeading}
          subtitle={UI_COPY.videos.librarySubtitle}
        />
      </section>
    </div>
  );
}
