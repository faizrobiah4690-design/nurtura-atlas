import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Share2, Volume2 } from 'lucide-react';
import type { BilingualText, Lang } from '../../types/parenting';
import type { AudioTrack } from '../../audio/speechEngine';
import type { StudioTranslatorCategory } from '../../data/videos/studioDeepLabVideos';
import {
  SCRIPT_TRANSLATIONS,
  buildScriptTranslationAudioTrack,
} from '../../data/interactiveLabs';
import {
  buildScriptTranslatorPoster,
  buildTranslatorCategoryPoster,
  type SharePosterPayload,
} from '../../data/sharePosterCopy';

type CategoryFilter = 'all' | StudioTranslatorCategory;

const CATEGORY_LABELS: Record<CategoryFilter, BilingualText> = {
  all: { en: 'All 12 Phrases', bm: 'Semua 12 Ayat' },
  calm: { en: 'Calm & Limits', bm: 'Tenang & Batas' },
  emotions: { en: 'Big Emotions', bm: 'Emosi Besar' },
  siblings: { en: 'Siblings', bm: 'Adik-Beradik' },
  faith: { en: 'Faith & Salah', bm: 'Iman & Solat' },
  screens: { en: 'Screens', bm: 'Skrin' },
  teens: { en: 'School & Teens', bm: 'Sekolah & Remaja' },
};

export function ScriptTranslatorLab({
  lang,
  activeCategory: controlledCategory,
  onCategoryChange,
  onOpenBook,
  onPlayAudio,
  onSharePoster,
}: {
  lang: Lang;
  activeCategory?: CategoryFilter;
  onCategoryChange?: (category: CategoryFilter) => void;
  onOpenBook: (n: number) => void;
  onPlayAudio: (track: AudioTrack) => void;
  onSharePoster?: (payload: SharePosterPayload) => void;
}) {
  const [internalCategory, setInternalCategory] = useState<CategoryFilter>(
    controlledCategory ?? 'all'
  );
  const [selectedId, setSelectedId] = useState<string>(SCRIPT_TRANSLATIONS[0].id);

  const category = controlledCategory ?? internalCategory;

  const filteredItems = useMemo(() => {
    if (category === 'all') return SCRIPT_TRANSLATIONS;
    return SCRIPT_TRANSLATIONS.filter((item) => item.category === category);
  }, [category]);

  useEffect(() => {
    if (!filteredItems.some((item) => item.id === selectedId) && filteredItems[0]) {
      setSelectedId(filteredItems[0].id);
    }
  }, [filteredItems, selectedId]);

  const handleSelectCategory = (cat: CategoryFilter) => {
    if (controlledCategory === undefined) {
      setInternalCategory(cat);
    }
    onCategoryChange?.(cat);
    const firstMatch =
      cat === 'all'
        ? SCRIPT_TRANSLATIONS[0]
        : SCRIPT_TRANSLATIONS.find((i) => i.category === cat);
    if (firstMatch) setSelectedId(firstMatch.id);
  };

  const activeItem =
    filteredItems.find((item) => item.id === selectedId) ??
    filteredItems[0] ??
    SCRIPT_TRANSLATIONS[0];

  return (
    <section
      aria-labelledby="script-translator-heading"
      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-primary)]">
            {lang === 'bm'
              ? '12 Ayat Reaktif Harian -> Bahasa Sambungan Hati'
              : '12 Common Reactive Sentences -> Connected Calm Scripts'}
          </p>
          <h2
            id="script-translator-heading"
            className="mt-1 font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl"
          >
            {lang === 'bm'
              ? 'Penterjemah Skrip Ibu & Ayah'
              : 'Parent Script Translator'}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {lang === 'bm'
              ? 'Klik mana-mana ayat reaktif yang sering terlepas ketika penat untuk melihat apa yang didengar oleh sistem saraf anak serta gantian berhikmahnya.'
              : 'Click any common reactive phrase said under exhaustion to see what a child’s nervous system hears, and transform it into calm leadership.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onSharePoster && (
            <button
              type="button"
              onClick={() => onSharePoster(buildTranslatorCategoryPoster(category))}
              aria-label={
                lang === 'bm'
                  ? `Poster Infografik: ${CATEGORY_LABELS[category].bm}`
                  : `Infographic Poster: ${CATEGORY_LABELS[category].en}`
              }
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-primary)]"
            >
              <Share2 className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>{lang === 'bm' ? 'Poster Infografik' : 'Infographic Poster'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onPlayAudio(buildScriptTranslationAudioTrack(activeItem))}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)]"
          >
            <Volume2 className="h-4 w-4" aria-hidden="true" />
            <span>{lang === 'bm' ? 'Dengar Skrip Tenang' : 'Play Calm Script'}</span>
          </button>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {(Object.keys(CATEGORY_LABELS) as CategoryFilter[]).map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => handleSelectCategory(cat)}
              aria-pressed={active}
              className={`min-h-[44px] rounded-md border px-3 py-1.5 text-xs font-semibold ${
                active
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--on-accent)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {CATEGORY_LABELS[cat][lang]}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-2 lg:col-span-5">
          {filteredItems.map((item) => {
            const selected = item.id === activeItem.id;
            return (
              <div
                key={item.id}
                className={`flex w-full items-stretch gap-2 rounded-lg border p-1.5 ${
                  selected
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  aria-pressed={selected}
                  className="flex min-w-0 flex-1 items-start justify-between gap-3 rounded-md p-2 text-left"
                >
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                      {item.ageLabel[lang]}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[var(--ink-primary)]">
                      {item.reactivePhrase[lang]}
                    </p>
                  </div>
                  <ArrowRight
                    className={`mt-1 h-4 w-4 shrink-0 ${
                      selected ? 'text-[var(--accent-primary)]' : 'text-[var(--ink-muted)]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {onSharePoster && (
                  <button
                    type="button"
                    onClick={() => onSharePoster(buildScriptTranslatorPoster(item))}
                    aria-label={
                      lang === 'bm'
                        ? `Poster skrip: ${item.reactivePhrase.bm}`
                        : `Script poster: ${item.reactivePhrase.en}`
                    }
                    className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 self-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-primary)]"
                  >
                    <Share2 className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                    <span>Poster</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className="space-y-4 lg:col-span-7">
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recess)] p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
              {lang === 'bm' ? '1. Ayat Reaktif Biasa' : '1. Reactive Phrase'}
            </p>
            <p className="mt-1.5 font-display text-xl font-semibold text-[var(--ink-primary)]">
              {activeItem.reactivePhrase[lang]}
            </p>
          </div>

          <div className="rounded-xl border-l-4 border-[var(--accent-primary)] bg-[var(--bg-canvas)] p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-primary)]">
              {lang === 'bm'
                ? '2. Apa Yang Sistem Saraf Anak Dengar'
                : '2. What the Child’s Nervous System Hears'}
            </p>
            <p className="mt-1.5 text-sm italic leading-relaxed text-[var(--ink-primary)]">
              {activeItem.whatChildHears[lang]}
            </p>
          </div>

          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--pillar-science)]">
              {lang === 'bm'
                ? '3. Mengapa Penukaran Ini Berkesan (Sains + Hikmah)'
                : '3. Science + Wisdom Reframe'}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {activeItem.reframeExplanation[lang]}
            </p>
          </div>

          <div className="rounded-xl border-l-4 border-[var(--pillar-islamic)] bg-[var(--bg-recess)] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--pillar-islamic)]">
                {lang === 'bm'
                  ? '4. Cuba Ucapkan Ini Dengan Tenang'
                  : '4. Say This Calmly Instead'}
              </p>
              <button
                type="button"
                onClick={() => onPlayAudio(buildScriptTranslationAudioTrack(activeItem))}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--pillar-islamic)]"
              >
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'bm' ? 'Dengar' : 'Listen'}</span>
              </button>
            </div>
            <p className="mt-2 font-display text-lg font-medium leading-relaxed text-[var(--ink-primary)]">
              {activeItem.calmScript[lang]}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border-hairline)] pt-3">
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-muted)]">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                {lang === 'bm' ? 'Rujukan Buku:' : 'Source Books:'}
              </span>
              {activeItem.bookNumbers.map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => onOpenBook(num)}
                  className="rounded border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-xs font-semibold tabular-nums text-[var(--ink-primary)] hover:border-[var(--pillar-islamic)]"
                >
                  #{num}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
