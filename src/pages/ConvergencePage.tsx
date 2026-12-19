import type { BookEntry, ConvergenceLaw, Lang, TraditionLens } from '../types/parenting';
import { UI_COPY, t } from '../data/uiCopy';
import { CONVERGENCE_VIDEOS } from '../data/videos/convergenceVideos';
import { CuratedVideoSection } from '../components/CuratedVideoSection';
import { BookCitationLinks, getPillarColorVar } from '../components/pillarMeta';

export function ConvergencePage({
  lang,
  laws,
  booksByNumber,
  traditionLens = 'integrated',
  onSelectBook,
}: {
  lang: Lang;
  laws: ConvergenceLaw[];
  booksByNumber: Map<number, BookEntry>;
  traditionLens?: TraditionLens;
  onSelectBook: (bookNumber: number) => void;
}) {
  return (
    <div className="mx-auto max-w-[1240px] px-4 py-10 sm:px-6">
      <header className="max-w-3xl border-b border-[var(--border-hairline)] pb-8">
        <h1 className="font-display text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
          {t(UI_COPY.convergence.heading, lang)}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
          {t(UI_COPY.convergence.intro, lang)}
        </p>
      </header>

      <div className="mt-10 space-y-10">
        {laws.map((law) => (
          <section
            key={law.id}
            className="border-b border-[var(--border-hairline)] pb-10 last:border-b-0"
          >
            <div className="max-w-3xl">
              <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
                {t(law.title, lang)}
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-[var(--ink-secondary)]">
                {t(law.principle, lang)}
              </p>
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
          </section>
        ))}
      </div>
    </div>
  );
}
