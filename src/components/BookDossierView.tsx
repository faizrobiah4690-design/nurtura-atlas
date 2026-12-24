import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  CloudRain,
  Eye,
  Headphones,
  Share2,
} from 'lucide-react';
import type { BookEntry, FamilyProfile, Lang } from '../types/parenting';
import type { AudioTrack } from '../audio/speechEngine';
import { startAmbient, stopAmbient } from '../audio/soundEngine';
import { buildBookPoster, type SharePosterPayload } from '../data/sharePosterCopy';
import { topicArtPair, type TopicArtId } from '../data/topicPosterArt';
import { AGE_STAGE_LABELS, UI_COPY, t } from '../data/uiCopy';
import { BOOK_VIDEOS } from '../data/videos/bookVideos';
import { CuratedVideoSection } from './CuratedVideoSection';
import { PillarLabel, getPillarColorVar } from './pillarMeta';
import { ScriptPair } from './ScriptPair';

export function buildBookAudioTrack(book: BookEntry): AudioTrack {
  const topFrameworks = book.signatureFrameworks.slice(0, 2);
  const firstScript = book.inTheMomentScripts[0];

  return {
    id: `book-audio-${book.number}`,
    sourceBookNumber: book.number,
    title: {
      en: `#${book.number} ${book.title}`,
      bm: `#${book.number} ${book.title}`,
    },
    subtitle: {
      en: `${book.authors.join(', ')} (${book.year})`,
      bm: `${book.authors.join(', ')} (${book.year})`,
    },
    segments: [
      {
        heading: UI_COPY.dossier.oneLineEssence,
        text: book.oneLineEssence,
      },
      {
        heading: UI_COPY.dossier.coreThesis,
        text: book.coreThesis,
      },
      ...topFrameworks.map((fw) => ({
        heading: { en: fw.name, bm: fw.name },
        text: {
          en: `${fw.summary.en} At home: ${fw.howToApply.en}`,
          bm: `${fw.summary.bm} Di rumah: ${fw.howToApply.bm}`,
        },
      })),
      ...(firstScript
        ? [
            {
              heading: UI_COPY.dossier.scripts,
              text: {
                en: `${firstScript.situation.en}. Try saying: ${firstScript.trySaying.en}. ${firstScript.whyItWorks.en}`,
                bm: `${firstScript.situation.bm}. Cuba ucapkan: ${firstScript.trySaying.bm}. ${firstScript.whyItWorks.bm}`,
              },
            },
          ]
        : []),
    ],
  };
}

export function BookDossierView({
  book,
  lang,
  profile,
  onClose,
  onSelectBook,
  totalBooks,
  isSaved,
  onSaveBook,
  onPlayAudio,
  onSharePoster,
}: {
  book: BookEntry;
  lang: Lang;
  profile: FamilyProfile;
  onClose: () => void;
  onSelectBook: (bookNumber: number) => void;
  totalBooks: number;
  isSaved: boolean;
  onSaveBook: (book: BookEntry) => void;
  onPlayAudio: (track: AudioTrack) => void;
  onSharePoster: (payload: SharePosterPayload) => void;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [focusMode, setFocusMode] = useState(false);
  const [rainActive, setRainActive] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    headingRef.current?.focus();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (focusMode) setFocusMode(false);
        else onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [book.number, focusMode, onClose]);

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
    setFocusMode((prev) => !prev);
  };

  const pillarColor = getPillarColorVar(book.pillar);
  const bookArtId = `book-${String(book.number).padStart(2, '0')}` as TopicArtId;
  const bookPlatePair = topicArtPair(bookArtId);
  const bookPlateSrc =
    lang === 'en' && bookPlatePair.en ? bookPlatePair.en : bookPlatePair.bm;
  const bookPlateAlt =
    lang === 'bm'
      ? `Ilustrasi plat buku #${book.number}: ${book.malayTitle ?? book.title}`
      : `Archival bookplate illustration for Book #${book.number}: ${book.title}`;
  const isQuickMode = profile.learningStyle === 'quick';
  const ummiFirst = profile.role === 'ummi' || profile.role === 'single-mother';

  const roleLenses = (
    <section
      className={`mt-10 grid grid-cols-1 gap-6 ${
        focusMode ? '' : 'md:grid-cols-2'
      }`}
    >
      {ummiFirst ? (
        <>
          <div className="min-w-0 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6">
            <h2 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
              {t(UI_COPY.dossier.ummiLens, lang)}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {t(book.ummiLens, lang)}
            </p>
          </div>
          <div className="min-w-0 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6">
            <h2 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
              {t(UI_COPY.dossier.abiLens, lang)}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {t(book.abiLens, lang)}
            </p>
          </div>
        </>
      ) : (
        <>
          <div className="min-w-0 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6">
            <h2 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
              {t(UI_COPY.dossier.abiLens, lang)}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {t(book.abiLens, lang)}
            </p>
          </div>
          <div className="min-w-0 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6">
            <h2 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
              {t(UI_COPY.dossier.ummiLens, lang)}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {t(book.ummiLens, lang)}
            </p>
          </div>
        </>
      )}
    </section>
  );

  const deepAnalysis = (
    <>
      <section className="mt-8 prose-measure">
        <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
          {t(UI_COPY.dossier.coreThesis, lang)}
        </h2>
        <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
          {t(book.coreThesis, lang)}
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
          {t(UI_COPY.dossier.frameworks, lang)}
        </h2>
        <div
          className={`mt-4 grid grid-cols-1 gap-5 ${
            focusMode ? '' : 'md:grid-cols-2'
          }`}
        >
          {book.signatureFrameworks.map((fw) => (
            <div
              key={fw.name}
              className="min-w-0 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                  {fw.name}
                </h3>
                {fw.arabicTerm && (
                  <span
                    lang="ar"
                    dir="rtl"
                    className="font-arabic text-xl text-[var(--pillar-islamic)]"
                  >
                    {fw.arabicTerm}
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {t(fw.summary, lang)}
              </p>
              <p className="mt-3 border-t border-[var(--border-hairline)] pt-3 text-sm leading-relaxed text-[var(--ink-primary)]">
                <span className="font-semibold text-[var(--accent-primary)]">
                  {t(UI_COPY.dossier.howToApply, lang)}:{' '}
                </span>
                {t(fw.howToApply, lang)}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 prose-measure">
        <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
          {t(UI_COPY.dossier.takeaways, lang)}
        </h2>
        <ul className="mt-4 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          {book.keyTakeaways.map((item, idx) => (
            <li
              key={idx}
              className="py-3.5 text-base leading-relaxed text-[var(--ink-secondary)]"
            >
              {t(item, lang)}
            </li>
          ))}
        </ul>
      </section>
    </>
  );

  const deepContextAndSources = (
    <section className="mt-10 space-y-6 prose-measure">
      <div>
        <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
          {t(UI_COPY.dossier.ageShift, lang)}
        </h2>
        <p className="mt-2 text-base leading-relaxed text-[var(--ink-secondary)]">
          {t(book.ageShift, lang)}
        </p>
      </div>

      <div>
        <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
          {t(UI_COPY.dossier.nuance, lang)}
        </h2>
        <p className="mt-2 text-base leading-relaxed text-[var(--ink-secondary)]">
          {t(book.nuanceAndIntegration, lang)}
        </p>
      </div>

      {book.malaysianContext && (
        <div className="border-l-2 border-[var(--pillar-islamic)] pl-4">
          <h2 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
            {t(UI_COPY.dossier.malaysianContext, lang)}
          </h2>
          <p className="mt-2 text-base leading-relaxed text-[var(--ink-secondary)]">
            {t(book.malaysianContext, lang)}
          </p>
        </div>
      )}

      <div className="border-t border-[var(--border-hairline)] pt-6">
        <h2 className="text-sm font-semibold text-[var(--ink-muted)]">
          {t(UI_COPY.dossier.sources, lang)}
        </h2>
        <ul className="mt-2 space-y-1 text-sm text-[var(--ink-secondary)]">
          {book.verifiedSources.map((src, idx) => (
            <li key={idx}>{src}</li>
          ))}
        </ul>
      </div>
    </section>
  );

  const bookVideos = (
    <CuratedVideoSection
      videos={BOOK_VIDEOS[book.number] ?? []}
      contextKey={`book-${book.number}`}
      lang={lang}
      traditionLens={profile.traditionLens}
      compact={focusMode}
      heading={UI_COPY.videos.bookHeading}
      subtitle={UI_COPY.videos.bookSubtitle}
    />
  );

  return (
    <article
      className={`mx-auto px-4 py-8 sm:px-6 sm:py-10 ${
        focusMode ? 'max-w-[68ch]' : 'max-w-4xl'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t(UI_COPY.controls.backToLibrary, lang)}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-pressed={focusMode}
            onClick={toggleFocusMode}
            className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-md border px-3 py-1.5 text-sm font-medium ${
              focusMode
                ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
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
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-md border px-3 py-1.5 text-sm font-medium ${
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

          <button
            type="button"
            onClick={() => onPlayAudio(buildBookAudioTrack(book))}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-3.5 py-1.5 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90"
          >
            <Headphones className="h-4 w-4" aria-hidden="true" />
            <span>{t(UI_COPY.controls.listenAudioBrief, lang)}</span>
          </button>

          <button
            type="button"
            onClick={() => onSharePoster(buildBookPoster(book))}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1.5 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
          >
            <Share2 className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
            <span>{t(UI_COPY.controls.sharePoster, lang)}</span>
          </button>

          <button
            type="button"
            onClick={() => onSaveBook(book)}
            className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-md border px-3 py-1.5 text-sm font-medium ${
              isSaved
                ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
            }`}
          >
            <Bookmark className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
            <span>
              {isSaved
                ? t(UI_COPY.controls.pinnedNote, lang)
                : t(UI_COPY.controls.pinNote, lang)}
            </span>
          </button>

          {!focusMode && book.number > 1 && (
            <button
              type="button"
              onClick={() => onSelectBook(book.number - 1)}
              className="inline-flex min-h-[44px] items-center gap-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-sm text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">{t(UI_COPY.controls.previousBook, lang)} </span>
              <span className="tabular-nums">#{book.number - 1}</span>
            </button>
          )}

          {!focusMode && book.number < totalBooks && (
            <button
              type="button"
              onClick={() => onSelectBook(book.number + 1)}
              className="inline-flex min-h-[44px] items-center gap-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-sm text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
            >
              <span className="sr-only">{t(UI_COPY.controls.nextBook, lang)} </span>
              <span className="tabular-nums">#{book.number + 1}</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {!focusMode && (
        <figure className="mt-6 overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-recess)] p-3 sm:p-4">
          <div className="mx-auto flex max-w-2xl items-center justify-center overflow-hidden rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-2 sm:p-3">
            <img
              src={bookPlateSrc}
              alt={bookPlateAlt}
              className="max-h-72 w-full object-contain sm:max-h-80"
              loading="eager"
            />
          </div>
        </figure>
      )}

      <header
        className="mt-8 border-l-4 pl-5"
        style={{ borderColor: pillarColor }}
      >
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--ink-secondary)]">
          <span className="font-semibold text-[var(--ink-primary)] tabular-nums">
            {t(UI_COPY.dossier.bookPrefix, lang)} #{book.number}
          </span>
          <span aria-hidden="true">·</span>
          <PillarLabel pillar={book.pillar} lang={lang} />
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{book.year}</span>
        </div>

        <h1
          ref={headingRef}
          tabIndex={-1}
          className="mt-3 font-display text-3xl font-semibold leading-tight text-[var(--ink-primary)] focus:outline-none sm:text-4xl"
        >
          {book.title}
        </h1>

        {book.subtitle && (
          <p className="mt-2 font-display text-xl text-[var(--ink-secondary)]">
            {book.subtitle}
          </p>
        )}

        <p className="mt-3 text-base font-medium text-[var(--ink-primary)]">
          {book.authors.join(', ')}
        </p>

        {book.malayTitle && (
          <p className="mt-1 text-sm text-[var(--ink-secondary)]">
            <span className="font-semibold">{t(UI_COPY.dossier.malayEdition, lang)}: </span>
            {book.malayTitle}
          </p>
        )}

        <p className="mt-3 text-sm text-[var(--ink-muted)]">
          {book.ageStages.map((s) => t(AGE_STAGE_LABELS[s], lang)).join(' · ')}
        </p>
      </header>

      <section className="mt-8 rounded-lg bg-[var(--bg-recess)] p-6">
        <h2 className="text-sm font-semibold text-[var(--ink-muted)]">
          {t(UI_COPY.dossier.oneLineEssence, lang)}
        </h2>
        <p className="mt-2 font-display text-xl leading-relaxed text-[var(--ink-primary)] sm:text-2xl">
          {t(book.oneLineEssence, lang)}
        </p>
      </section>

      {isQuickMode ? (
        <>
          <section className="mt-10">
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
              {t(UI_COPY.dossier.scripts, lang)}
            </h2>
            <div className="mt-4 space-y-5">
              {book.inTheMomentScripts.map((script, idx) => (
                <ScriptPair key={idx} script={script} lang={lang} />
              ))}
            </div>
          </section>

          {roleLenses}
          {bookVideos}

          <details className="mt-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6">
            <summary className="cursor-pointer font-display text-xl font-semibold text-[var(--accent-primary)]">
              {t(UI_COPY.dossier.deepSectionsToggle, lang)}
            </summary>
            {deepAnalysis}
            {deepContextAndSources}
          </details>
        </>
      ) : (
        <>
          {deepAnalysis}

          <section className="mt-10">
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
              {t(UI_COPY.dossier.scripts, lang)}
            </h2>
            <div className="mt-4 space-y-5">
              {book.inTheMomentScripts.map((script, idx) => (
                <ScriptPair key={idx} script={script} lang={lang} />
              ))}
            </div>
          </section>

          {roleLenses}
          {bookVideos}
          {deepContextAndSources}
        </>
      )}
    </article>
  );
}
