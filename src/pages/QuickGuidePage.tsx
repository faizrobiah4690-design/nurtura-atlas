import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Copy,
  Download,
  ImagePlus,
  Search,
  X,
} from 'lucide-react';
import type { BookEntry, FamilyProfile, Lang } from '../types/parenting';
import {
  FLAGSHIP_INFOGRAPHICS,
  KARENAH_QUICK_PROMPTS,
  MICRO_HABIT_CATEGORIES,
  MICRO_HABITS,
  type FlagshipInfographicPoster,
  type MicroHabitGuide,
  type QuickGuideTab,
} from '../data/microHabits';
import { UI_COPY, t } from '../data/uiCopy';
import { BookCitationLinks, getPillarColorVar } from '../components/pillarMeta';
import { MicroPosterModal } from '../components/MicroPosterModal';

export function QuickGuidePage({
  lang,
  profile,
  booksByNumber,
  activeTab,
  selectedHabitId,
  onTabChange,
  onSelectHabit,
  onSelectBook,
  onSelectPlaybook,
  onSaveNote,
}: {
  lang: Lang;
  profile: FamilyProfile;
  booksByNumber: Map<number, BookEntry>;
  activeTab: QuickGuideTab;
  selectedHabitId?: string;
  onTabChange: (tab: QuickGuideTab) => void;
  onSelectHabit: (habitId?: string) => void;
  onSelectBook: (bookNumber: number) => void;
  onSelectPlaybook: (playbookId: string) => void;
  onSaveNote: (title: string, body: string, bookNumber?: number) => void;
}) {
  const [query, setQuery] = useState('');
  const [expandedHabitIds, setExpandedHabitIds] = useState<string[]>(() =>
    selectedHabitId ? [selectedHabitId] : []
  );
  const [posterHabit, setPosterHabit] = useState<MicroHabitGuide | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [savedHabitId, setSavedHabitId] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedHabitId) return;
    setExpandedHabitIds((prev) =>
      prev.includes(selectedHabitId) ? prev : [...prev, selectedHabitId]
    );
    const timer = window.setTimeout(() => {
      document
        .getElementById(`habit-${selectedHabitId}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 90);
    return () => window.clearTimeout(timer);
  }, [selectedHabitId]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((curr) =>
          curr === null ? null : (curr + 1) % FLAGSHIP_INFOGRAPHICS.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((curr) =>
          curr === null
            ? null
            : (curr - 1 + FLAGSHIP_INFOGRAPHICS.length) %
              FLAGSHIP_INFOGRAPHICS.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex]);

  const filteredHabits = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MICRO_HABITS.filter((habit) => {
      if (activeTab !== 'all' && activeTab !== 'posters' && habit.category !== activeTab) {
        return false;
      }
      if (!q) return true;
      const hay = [
        habit.title.en,
        habit.title.bm,
        habit.posterHeadline.en,
        habit.posterHeadline.bm,
        habit.whyItFeelsSmall.en,
        habit.whyItFeelsSmall.bm,
        habit.hiddenBigImpact.en,
        habit.hiddenBigImpact.bm,
        habit.script.insteadOf.en,
        habit.script.insteadOf.bm,
        habit.script.trySaying.en,
        habit.script.trySaying.bm,
        ...habit.karenahTags.flatMap((tag) => [tag.en, tag.bm]),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [activeTab, query]);

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const h of MICRO_HABITS) {
      map[h.category] = (map[h.category] ?? 0) + 1;
    }
    return map;
  }, []);

  const tabs: { id: QuickGuideTab; label: string }[] = [
    {
      id: 'all',
      label:
        lang === 'bm'
          ? `Semua (${MICRO_HABITS.length})`
          : `All (${MICRO_HABITS.length})`,
    },
    ...MICRO_HABIT_CATEGORIES.map((cat) => ({
      id: cat.id as QuickGuideTab,
      label: `${t(cat.label, lang)} (${categoryCounts[cat.id] ?? 0})`,
    })),
    {
      id: 'posters',
      label:
        lang === 'bm'
          ? `Poster Infografik (${FLAGSHIP_INFOGRAPHICS.length})`
          : `Infographic Posters (${FLAGSHIP_INFOGRAPHICS.length})`,
    },
  ];

  const handleToggleExpand = (habitId: string) => {
    setExpandedHabitIds((prev) =>
      prev.includes(habitId)
        ? prev.filter((id) => id !== habitId)
        : [...prev, habitId]
    );
  };

  const handleQuickPrompt = (habitId: string) => {
    setQuery('');
    if (activeTab !== 'all') {
      onTabChange('all');
    }
    setExpandedHabitIds((prev) =>
      prev.includes(habitId) ? prev : [...prev, habitId]
    );
    onSelectHabit(habitId);
    window.setTimeout(() => {
      document
        .getElementById(`habit-${habitId}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 90);
  };

  const handleJumpToHabit = (habitId: string) => {
    setQuery('');
    onTabChange('all');
    setExpandedHabitIds((prev) =>
      prev.includes(habitId) ? prev : [...prev, habitId]
    );
    onSelectHabit(habitId);
    window.setTimeout(() => {
      document
        .getElementById(`habit-${habitId}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 90);
  };

  const handleCopyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((curr) => (curr === id ? null : curr));
      }, 2200);
    } catch {
      // Clipboard optional in restricted contexts
    }
  };

  const handleSaveHabitNote = (habit: MicroHabitGuide) => {
    const body = `${habit.whyItFeelsSmall[lang]} -> ${habit.hiddenBigImpact[lang]}\n${
      lang === 'bm' ? 'Cuba ini:' : 'Try saying:'
    } "${habit.script.trySaying[lang]}"`;
    onSaveNote(habit.title[lang], body, habit.relatedBookNumbers[0]);
    setSavedHabitId(habit.id);
    window.setTimeout(() => {
      setSavedHabitId((curr) => (curr === habit.id ? null : curr));
    }, 2200);
  };

  const activeLightboxPoster: FlagshipInfographicPoster | null =
    lightboxIndex !== null ? FLAGSHIP_INFOGRAPHICS[lightboxIndex] ?? null : null;

  const renderInfographicGallery = (showSectionHeader: boolean) => (
    <section
      data-infographic-gallery
      className={
        showSectionHeader
          ? 'mt-12 border-t border-[var(--border-hairline)] pt-10'
          : 'mt-8'
      }
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
            {t(UI_COPY.quickGuide.postersHeading, lang)}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            {t(UI_COPY.quickGuide.postersSubtitle, lang)}
          </p>
        </div>
        {showSectionHeader && (
          <button
            type="button"
            onClick={() => onTabChange('posters')}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] underline-offset-4 hover:underline"
          >
            <span>
              {lang === 'bm'
                ? 'Lihat galeri penuh'
                : 'Open posters tab'}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {FLAGSHIP_INFOGRAPHICS.map((poster, index) => {
          const isCopied = copiedId === poster.id;
          return (
            <article
              key={poster.id}
              className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)]"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={
                  lang === 'bm'
                    ? `Besarkan poster ${poster.title.bm}`
                    : `Open fullscreen poster ${poster.title.en}`
                }
                className="block w-full overflow-hidden bg-[var(--bg-recess)] text-left focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]"
              >
                <img
                  src={poster.imageSrc}
                  alt={t(poster.imageAlt, lang)}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                />
              </button>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-xl font-semibold leading-snug text-[var(--ink-primary)]">
                  {t(poster.title, lang)}
                </h3>
                <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                  {t(poster.subtitle, lang)}
                </p>

                <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-[var(--ink-primary)]">
                  {poster.keyTakeaways.slice(0, 3).map((point) => (
                    <li
                      key={point.en}
                      className="flex items-start gap-2"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                      />
                      <span>{t(point, lang)}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
                  <a
                    href={poster.imageSrc}
                    download={`${poster.id}.jpg`}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-3 py-2 text-xs font-semibold text-[var(--on-accent)] transition-opacity hover:opacity-90"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {lang === 'bm' ? 'Muat Turun HD' : 'Download HD'}
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      void handleCopyText(poster.id, poster.shareCaption[lang])
                    }
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
                  >
                    {isCopied ? (
                      <Check
                        className="h-4 w-4 text-[var(--pillar-islamic)]"
                        aria-hidden="true"
                      />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>
                      {isCopied
                        ? lang === 'bm'
                          ? 'Disalin'
                          : 'Copied'
                        : lang === 'bm'
                          ? 'Salin Kapsyen'
                          : 'Copy Caption'}
                    </span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => handleJumpToHabit(poster.relatedHabitId)}
                  className="mt-2.5 inline-flex min-h-[44px] items-center gap-1.5 self-start text-sm font-semibold text-[var(--accent-primary)] underline-offset-4 hover:underline"
                >
                  <span>{lang === 'bm' ? 'Baca Panduan' : 'Read Guide'}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );

  return (
    <div className="mx-auto max-w-[1240px] px-4 py-8 sm:px-6 sm:py-10">
      <header className="flex flex-col gap-5 border-b border-[var(--border-hairline)] pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0 max-w-3xl">
          <h1 className="font-display text-3xl font-semibold leading-tight text-[var(--ink-primary)] sm:text-5xl">
            {t(UI_COPY.quickGuide.heading, lang)}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            {t(UI_COPY.quickGuide.intro, lang)}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onTabChange('posters')}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-md bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--on-accent)] transition-opacity hover:opacity-90 lg:self-end"
        >
          <span>
            {lang === 'bm'
              ? 'Lihat Poster Infografik'
              : 'Browse Infographic Posters'}
          </span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </header>

      <section
        aria-labelledby="karenah-matcher-heading"
        className="mt-7 border-b border-[var(--border-hairline)] pb-7"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id="karenah-matcher-heading"
              className="font-display text-xl font-semibold text-[var(--ink-primary)] sm:text-2xl"
            >
              {t(UI_COPY.quickGuide.matcherHeading, lang)}
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
              {t(UI_COPY.quickGuide.matcherSubtitle, lang)}
            </p>
          </div>

          <div className="relative w-full lg:max-w-xs">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                if (activeTab === 'posters' && e.target.value.trim()) {
                  onTabChange('all');
                }
              }}
              placeholder={t(UI_COPY.quickGuide.searchPlaceholder, lang)}
              aria-label={t(UI_COPY.quickGuide.searchPlaceholder, lang)}
              className="min-h-[44px] w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] py-2 pl-9 pr-3 text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-primary)] focus:outline-none sm:text-sm"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {KARENAH_QUICK_PROMPTS.map((prompt) => {
            const active = selectedHabitId === prompt.habitId;
            return (
              <button
                key={prompt.id}
                type="button"
                onClick={() => handleQuickPrompt(prompt.habitId)}
                className={`min-h-[44px] rounded-md border px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
                }`}
              >
                {t(prompt.label, lang)}
              </button>
            );
          })}
        </div>
      </section>

      <nav
        aria-label={
          lang === 'bm'
            ? 'Kategori Panduan Ringkas'
            : 'Quick Guide categories'
        }
        className="mt-4 flex flex-nowrap gap-1 overflow-x-auto border-b border-[var(--border-hairline)] sm:gap-2"
      >
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              aria-pressed={active}
              className={`min-h-[44px] shrink-0 whitespace-nowrap border-b-2 px-3 py-2.5 text-sm transition-colors ${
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

      {activeTab === 'posters' ? (
        renderInfographicGallery(false)
      ) : (
        <>
          <section className="mt-8">
            {filteredHabits.length === 0 ? (
              <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-5 py-10 text-center">
                <p className="text-sm text-[var(--ink-secondary)]">
                  {lang === 'bm'
                    ? 'Tiada panduan ringkas sepadan dengan carian anda.'
                    : 'No micro-habits match your search.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    onTabChange('all');
                  }}
                  className="mt-4 min-h-[44px] rounded-md border border-[var(--border-strong)] px-4 py-2 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-primary)]"
                >
                  {lang === 'bm' ? 'Lihat semua panduan' : 'Show all guides'}
                </button>
              </div>
            ) : (
              <div
                data-quick-guide-grid
                className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
              >
                {filteredHabits.map((habit) => {
                  const isExpanded = expandedHabitIds.includes(habit.id);
                  const isHighlighted = selectedHabitId === habit.id;
                  const isSaved = savedHabitId === habit.id;

                  return (
                    <article
                      key={habit.id}
                      id={`habit-${habit.id}`}
                      style={{ borderTopColor: getPillarColorVar(habit.pillar) }}
                      className={`flex min-w-0 flex-col overflow-hidden rounded-lg border border-t-[3px] bg-[var(--bg-elevated)] transition-colors ${
                        isHighlighted
                          ? 'border-[var(--accent-primary)] ring-2 ring-[var(--accent-soft)]'
                          : 'border-[var(--border-hairline)]'
                      }`}
                    >
                      <div className="bg-[var(--bg-recess)]">
                        <img
                          src={habit.artSrc}
                          alt={t(habit.artAlt, lang)}
                          loading="lazy"
                          className="aspect-[4/3] w-full object-contain"
                        />
                      </div>

                      <div className="flex flex-1 flex-col p-5">
                        <h3 className="font-display text-xl font-semibold leading-snug text-[var(--ink-primary)]">
                          {t(habit.title, lang)}
                        </h3>

                        <dl className="mt-4 space-y-2.5 border-b border-[var(--border-hairline)] pb-4 text-sm leading-relaxed">
                          <div>
                            <dt className="font-semibold text-[var(--ink-muted)]">
                              {lang === 'bm' ? 'Nampak Leceh' : 'Feels small'}
                            </dt>
                            <dd className="text-[var(--ink-secondary)]">
                              {t(habit.whyItFeelsSmall, lang)}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-semibold text-[var(--accent-primary)]">
                              {lang === 'bm' ? 'Impak Besar' : 'Hidden impact'}
                            </dt>
                            <dd className="text-[var(--ink-primary)]">
                              {t(habit.hiddenBigImpact, lang)}
                            </dd>
                          </div>
                        </dl>

                        <div className="mt-4 space-y-2.5 text-sm leading-relaxed">
                          <div className="border-l-2 border-[var(--border-strong)] pl-3">
                            <p className="text-xs font-semibold text-[var(--ink-muted)]">
                              {lang === 'bm' ? 'Daripada' : 'Instead of'}
                            </p>
                            <p className="text-[var(--ink-secondary)]">
                              {t(habit.script.insteadOf, lang)}
                            </p>
                          </div>
                          <div className="border-l-2 border-[var(--accent-primary)] pl-3">
                            <p className="text-xs font-semibold text-[var(--accent-primary)]">
                              {lang === 'bm' ? 'Cuba Ini' : 'Try saying'}
                            </p>
                            <p className="font-medium text-[var(--ink-primary)]">
                              {t(habit.script.trySaying, lang)}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleToggleExpand(habit.id)}
                          aria-expanded={isExpanded}
                          className="mt-4 inline-flex min-h-[44px] items-center justify-between border-t border-[var(--border-hairline)] pt-3 text-left text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-primary)]"
                        >
                          <span>
                            {lang === 'bm'
                              ? 'Baca Langkah & Sains'
                              : 'Read Steps & Science'}
                          </span>
                          {isExpanded ? (
                            <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                          )}
                        </button>

                        {isExpanded && (
                          <div className="mt-2 space-y-4 border-b border-[var(--border-hairline)] pb-4 text-sm leading-relaxed">
                            <div>
                              <p className="font-semibold text-[var(--ink-primary)]">
                                {lang === 'bm'
                                  ? '3 Langkah Malam Ini'
                                  : '3 Micro-Steps Tonight'}
                              </p>
                              <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-[var(--ink-secondary)]">
                                {habit.microSteps.map((step) => (
                                  <li key={step.en}>{t(step, lang)}</li>
                                ))}
                              </ol>
                            </div>

                            <div>
                              <p className="font-semibold text-[var(--pillar-science)]">
                                {lang === 'bm'
                                  ? 'Sandaran Sains'
                                  : 'Science Anchor'}
                              </p>
                              <p className="mt-1 text-[var(--ink-secondary)]">
                                {t(habit.scienceAnchor, lang)}
                              </p>
                            </div>

                            {profile.traditionLens !== 'universal' && (
                              <div>
                                <p className="font-semibold text-[var(--pillar-islamic)]">
                                  {lang === 'bm'
                                    ? 'Hikmah & Rahmah'
                                    : 'Islamic Wisdom'}
                                </p>
                                <p className="mt-1 text-[var(--ink-secondary)]">
                                  {t(habit.islamicAnchor, lang)}
                                </p>
                              </div>
                            )}

                            <div>
                              <p className="text-xs font-semibold text-[var(--ink-muted)]">
                                {lang === 'bm'
                                  ? 'Rujukan Buku'
                                  : 'Related Books'}
                              </p>
                              <BookCitationLinks
                                bookNumbers={habit.relatedBookNumbers}
                                booksByNumber={booksByNumber}
                                lang={lang}
                                onSelectBook={onSelectBook}
                              />
                            </div>

                            <button
                              type="button"
                              onClick={() =>
                                onSelectPlaybook(habit.relatedPlaybookId)
                              }
                              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] underline-offset-4 hover:underline"
                            >
                              <span>
                                {lang === 'bm'
                                  ? 'Buka Panduan Krisis Berkaitan'
                                  : 'Open Related Crisis Playbook'}
                              </span>
                              <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                        )}

                        <div className="mt-auto flex flex-wrap gap-2 pt-4">
                          <button
                            type="button"
                            onClick={() => setPosterHabit(habit)}
                            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-3 py-2 text-xs font-semibold text-[var(--on-accent)] transition-opacity hover:opacity-90"
                          >
                            <ImagePlus className="h-4 w-4" aria-hidden="true" />
                            <span>
                              {lang === 'bm'
                                ? 'Cipta Poster HD'
                                : 'Create HD Poster'}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleSaveHabitNote(habit)}
                            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
                          >
                            {isSaved ? (
                              <Check
                                className="h-4 w-4 text-[var(--pillar-islamic)]"
                                aria-hidden="true"
                              />
                            ) : (
                              <Bookmark
                                className="h-4 w-4 text-[var(--accent-primary)]"
                                aria-hidden="true"
                              />
                            )}
                            <span>
                              {isSaved
                                ? lang === 'bm'
                                  ? 'Disimpan'
                                  : 'Saved'
                                : lang === 'bm'
                                  ? 'Simpan Nota'
                                  : 'Save Note'}
                            </span>
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          {activeTab === 'all' && renderInfographicGallery(true)}
        </>
      )}

      <MicroPosterModal
        habit={posterHabit}
        lang={lang}
        onClose={() => setPosterHabit(null)}
      />

      {activeLightboxPoster && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIndex(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="poster-lightbox-title"
            className="flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <h2
                  id="poster-lightbox-title"
                  className="truncate font-display text-lg font-semibold sm:text-xl"
                >
                  {t(activeLightboxPoster.title, lang)}
                </h2>
                <p className="text-xs tabular-nums text-[var(--ink-muted)]">
                  {lightboxIndex + 1} / {FLAGSHIP_INFOGRAPHICS.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label={
                  lang === 'bm' ? 'Tutup paparan penuh' : 'Close fullscreen view'
                }
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-auto bg-[var(--bg-recess)] p-3 sm:p-5">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + FLAGSHIP_INFOGRAPHICS.length) %
                      FLAGSHIP_INFOGRAPHICS.length
                  )
                }
                aria-label={
                  lang === 'bm' ? 'Poster sebelumnya' : 'Previous poster'
                }
                className="absolute left-3 top-1/2 inline-flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/90 text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-primary)]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <img
                src={activeLightboxPoster.imageSrc}
                alt={t(activeLightboxPoster.imageAlt, lang)}
                className="max-h-[68vh] w-auto rounded-md object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex + 1) % FLAGSHIP_INFOGRAPHICS.length
                  )
                }
                aria-label={
                  lang === 'bm' ? 'Poster seterusnya' : 'Next poster'
                }
                className="absolute right-3 top-1/2 inline-flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/90 text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-primary)]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] px-4 py-3 sm:px-5">
              <p className="min-w-0 flex-1 text-sm text-[var(--ink-secondary)]">
                {t(activeLightboxPoster.subtitle, lang)}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={activeLightboxPoster.imageSrc}
                  download={`${activeLightboxPoster.id}.jpg`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)] transition-opacity hover:opacity-90"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {lang === 'bm' ? 'Muat Turun HD' : 'Download HD'}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    const targetId = activeLightboxPoster.relatedHabitId;
                    setLightboxIndex(null);
                    handleJumpToHabit(targetId);
                  }}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-primary)]"
                >
                  <span>{lang === 'bm' ? 'Baca Panduan' : 'Read Guide'}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
