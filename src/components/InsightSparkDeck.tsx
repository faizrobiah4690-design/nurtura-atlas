import { useMemo, useState } from 'react';
import {
  BookmarkPlus,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  FlaskConical,
  Share2,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import type { BilingualText, Lang, StudioTab } from '../types/parenting';
import { INSIGHT_SPARKS, type InsightSpark } from '../data/insightSparks';
import {
  buildSparkPoster,
  type SharePosterPayload,
} from '../data/sharePosterCopy';

const CATEGORY_LABELS: Record<InsightSpark['category'], BilingualText> = {
  brain: { en: 'Brain Science', bm: 'Sains Otak' },
  emotion: { en: 'Emotion & Calm', bm: 'Emosi & Tenang' },
  love: { en: 'Biology of Love', bm: 'Biologi Cinta' },
  discipline: { en: 'Calm Boundaries', bm: 'Sempadan Tenang' },
  tarbiyah: { en: 'Timeless Tarbiyah', bm: 'Tarbiyah & Fitrah' },
};

export function InsightSparkDeck({
  lang,
  absorbedIds,
  onAbsorb,
  onSaveNote,
  onOpenBook,
  onOpenStudioTab,
  onSharePoster,
}: {
  lang: Lang;
  absorbedIds: string[];
  onAbsorb: (id: string) => void;
  onSaveNote: (title: string, body: string, bookNumber?: number) => void;
  onOpenBook: (n: number) => void;
  onOpenStudioTab: (tab: StudioTab) => void;
  onSharePoster?: (payload: SharePosterPayload) => void;
}) {
  const [cardIndex, setCardIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [savedNoticeId, setSavedNoticeId] = useState<string | null>(null);

  const total = INSIGHT_SPARKS.length;
  const activeSpark = INSIGHT_SPARKS[cardIndex] ?? INSIGHT_SPARKS[0];
  const isAbsorbed = absorbedIds.includes(activeSpark.id);
  const absorbedCount = useMemo(
    () =>
      INSIGHT_SPARKS.filter((spark) => absorbedIds.includes(spark.id)).length,
    [absorbedIds]
  );

  const progressPct = Math.round((absorbedCount / Math.max(1, total)) * 100);

  const goPrev = () => {
    setRevealed(false);
    setCardIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setRevealed(false);
    setCardIndex((prev) => (prev + 1) % total);
  };

  const handleShuffle = () => {
    setRevealed(false);
    const unabsorbedIndices = INSIGHT_SPARKS.map((s, idx) =>
      absorbedIds.includes(s.id) ? -1 : idx
    ).filter((idx) => idx >= 0 && idx !== cardIndex);

    const pool =
      unabsorbedIndices.length > 0
        ? unabsorbedIndices
        : INSIGHT_SPARKS.map((_, i) => i).filter((i) => i !== cardIndex);

    const nextIdx = pool[Math.floor(Math.random() * pool.length)] ?? 0;
    setCardIndex(nextIdx);
  };

  const handleGotIt = () => {
    onAbsorb(activeSpark.id);
    setRevealed(false);
    setCardIndex((prev) => (prev + 1) % total);
  };

  const handleSaveToNotes = () => {
    onSaveNote(
      activeSpark.mythPrompt[lang],
      `${activeSpark.truthReveal[lang]} ${activeSpark.oneSentenceToday[lang]}`,
      activeSpark.bookNumber
    );
    setSavedNoticeId(activeSpark.id);
    window.setTimeout(() => {
      setSavedNoticeId((curr) => (curr === activeSpark.id ? null : curr));
    }, 2200);
  };

  return (
    <section
      aria-labelledby="insight-spark-deck-heading"
      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 sm:p-7"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--pillar-islamic)]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {lang === 'bm'
                ? 'Kad Hikmah 1 Minit (24 Mitos vs. Hakikat)'
                : '1-Minute Insight Deck (24 Myths vs. Truths)'}
            </span>
          </p>
          <h2
            id="insight-spark-deck-heading"
            className="mt-1 font-display text-2xl font-semibold text-[var(--ink-primary)]"
          >
            {lang === 'bm'
              ? 'Satu Kebenaran Tenang Sehari'
              : 'One Calm Truth a Day'}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-xs font-semibold tabular-nums text-[var(--ink-primary)]">
              {absorbedCount} / {total}{' '}
              {lang === 'bm' ? 'hikmah difahami' : 'insights absorbed'}
            </p>
            <div className="mt-1 h-2 w-36 overflow-hidden rounded-full bg-[var(--bg-recess)]">
              <div
                className="h-full bg-[var(--pillar-islamic)]"
                style={{
                  width: `${progressPct}%`,
                  transitionProperty: 'width',
                  transitionDuration: '280ms',
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-primary)]">
            {CATEGORY_LABELS[activeSpark.category][lang]}
          </span>
          <span className="text-xs font-semibold tabular-nums text-[var(--ink-muted)]">
            {cardIndex + 1} / {total}
            {isAbsorbed
              ? lang === 'bm'
                ? ' · Sudah difahami'
                : ' · Absorbed'
              : ''}
          </span>
        </div>

        <p className="mt-3 font-display text-xl font-semibold leading-snug text-[var(--ink-primary)] sm:text-2xl">
          {activeSpark.mythPrompt[lang]}
        </p>

        {!revealed ? (
          <div className="mt-6">
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--on-accent)]"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              <span>
                {lang === 'bm' ? 'Ketik untuk Lihat Hakikat' : 'Tap to Reveal Truth'}
              </span>
            </button>
          </div>
        ) : (
          <div className="mt-5 space-y-4 border-t border-[var(--border-hairline)] pt-5">
            <div className="rounded-lg border-l-4 border-[var(--pillar-islamic)] bg-[var(--bg-elevated)] p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--pillar-islamic)]">
                {lang === 'bm' ? 'Hakikat Sains & Hikmah' : 'Science & Wisdom Truth'}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-primary)]">
                {activeSpark.truthReveal[lang]}
              </p>
            </div>

            <div className="rounded-lg bg-[var(--bg-recess)] p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--pillar-science)]">
                {lang === 'bm' ? 'Cuba Hari Ini' : 'Try Today'}
              </p>
              <p className="mt-1 text-sm font-medium leading-relaxed text-[var(--ink-primary)]">
                {activeSpark.oneSentenceToday[lang]}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleGotIt}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--pillar-islamic)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)]"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>
                  {lang === 'bm'
                    ? 'Faham! (+1 Hikmah)'
                    : 'Got It! (+1 Insight)'}
                </span>
              </button>

              <button
                type="button"
                onClick={handleSaveToNotes}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-primary)]"
              >
                <BookmarkPlus className="h-4 w-4" aria-hidden="true" />
                <span>
                  {savedNoticeId === activeSpark.id
                    ? lang === 'bm'
                      ? 'Disimpan ke Nota'
                      : 'Saved to Notes'
                    : lang === 'bm'
                      ? 'Simpan ke Nota'
                      : 'Save to Notes'}
                </span>
              </button>

              {activeSpark.bookNumber !== undefined && (
                <button
                  type="button"
                  onClick={() => onOpenBook(activeSpark.bookNumber!)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-semibold tabular-nums text-[var(--ink-primary)] hover:border-[var(--pillar-science)]"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {lang === 'bm'
                      ? `Buka Buku #${activeSpark.bookNumber}`
                      : `Open Book #${activeSpark.bookNumber}`}
                  </span>
                </button>
              )}

              {activeSpark.studioTab && (
                <button
                  type="button"
                  onClick={() => onOpenStudioTab(activeSpark.studioTab!)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-primary)]"
                >
                  <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'bm' ? 'Cuba Makmal' : 'Try Lab'}</span>
                </button>
              )}

              {onSharePoster && (
                <button
                  type="button"
                  onClick={() => onSharePoster(buildSparkPoster(activeSpark))}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--pillar-islamic)]"
                >
                  <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'bm' ? 'Kongsi Poster' : 'Share Poster'}</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>
              {lang === 'bm' ? 'Sebelum' : 'Prev'}{' '}
              <span className="sr-only">
                {lang === 'bm' ? 'kad' : 'card'}
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={goNext}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
          >
            <span>
              {lang === 'bm' ? 'Seterusnya' : 'Next'}{' '}
              <span className="sr-only">
                {lang === 'bm' ? 'kad' : 'card'}
              </span>
            </span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleShuffle}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
        >
          <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{lang === 'bm' ? 'Rawak Kad' : 'Shuffle'}</span>
        </button>
      </div>
    </section>
  );
}
