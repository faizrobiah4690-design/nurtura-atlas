import { useEffect, useMemo, useState } from 'react';
import { Bookmark, Headphones, PhoneCall, Search, Share2, SlidersHorizontal } from 'lucide-react';
import type {
  AgeStageId,
  BookEntry,
  ChildProfile,
  CrisisHelpline,
  CrisisPlaybook,
  FamilyProfile,
  Lang,
} from '../types/parenting';
import type { AudioTrack } from '../audio/speechEngine';
import { buildPlaybookPoster, type SharePosterPayload } from '../data/sharePosterCopy';
import { PLAYBOOK_VIDEOS } from '../data/videoCatalog';
import { AGE_STAGE_LABELS, PILLAR_LABELS, UI_COPY, t } from '../data/uiCopy';
import { CuratedVideoSection } from '../components/CuratedVideoSection';
import { ScriptPair } from '../components/ScriptPair';
import { BookCitationLinks, getPillarColorVar } from '../components/pillarMeta';

export function buildPlaybookAudioTrack(
  pb: CrisisPlaybook,
  stageFilter: AgeStageId | 'all' = 'all'
): AudioTrack {
  const matchedScript =
    stageFilter === 'all'
      ? pb.scripts[0]
      : pb.scripts.find((s) => !s.ageStages || s.ageStages.includes(stageFilter)) ??
        pb.scripts[0];

  return {
    id: `playbook-${pb.id}`,
    title: pb.title,
    subtitle: pb.triggerMoment,
    segments: [
      {
        heading: UI_COPY.playbooks.urgencyLabel,
        text: pb.urgencyNote,
      },
      {
        heading: UI_COPY.playbooks.step1Label,
        text: pb.step1RegulateParent,
      },
      {
        heading: UI_COPY.playbooks.step2Label,
        text: pb.step2BeneathBehavior,
      },
      ...(matchedScript
        ? [
            {
              heading: UI_COPY.playbooks.scriptsLabel,
              text: {
                en: `Say this calmly: ${matchedScript.trySaying.en}. ${matchedScript.whyItWorks.en}`,
                bm: `Ucapkan dengan tenang: ${matchedScript.trySaying.bm}. ${matchedScript.whyItWorks.bm}`,
              },
            },
          ]
        : []),
    ],
  };
}

export function PlaybooksPage({
  lang,
  profile,
  activeChild,
  playbooks,
  helplines,
  selectedPlaybookId,
  onSelectPlaybook,
  booksByNumber,
  onSelectBook,
  isPlaybookSaved,
  onSavePlaybook,
  onPlayAudio,
  onStopAudio,
  onSharePoster,
  onOpenStudioReset,
  onOpenHelplines,
}: {
  lang: Lang;
  profile: FamilyProfile;
  activeChild: ChildProfile | null;
  playbooks: CrisisPlaybook[];
  helplines: CrisisHelpline[];
  selectedPlaybookId: string;
  onSelectPlaybook: (id: string) => void;
  booksByNumber: Map<number, BookEntry>;
  onSelectBook: (bookNumber: number) => void;
  isPlaybookSaved: (id: string) => boolean;
  onSavePlaybook: (playbook: CrisisPlaybook) => void;
  onPlayAudio: (track: AudioTrack) => void;
  onStopAudio: () => void;
  onSharePoster: (payload: SharePosterPayload) => void;
  onOpenStudioReset: () => void;
  onOpenHelplines: () => void;
}) {
  const [query, setQuery] = useState('');
  const [ageFilter, setAgeFilter] = useState<AgeStageId | 'all'>('all');
  const [severityFilter, setSeverityFilter] = useState<
    'all' | 'everyday' | 'high-stakes'
  >('all');
  // Tired parents land on the fastest path first; the full view is one tap away.
  const [rescueMode, setRescueMode] = useState<boolean>(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const counts = useMemo(() => {
    const high = playbooks.filter((pb) => pb.severity === 'high-stakes').length;
    return {
      all: playbooks.length,
      everyday: playbooks.length - high,
      highStakes: high,
    };
  }, [playbooks]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return playbooks.filter((pb) => {
      const pbSeverity = pb.severity === 'high-stakes' ? 'high-stakes' : 'everyday';
      if (severityFilter !== 'all' && pbSeverity !== severityFilter) {
        return false;
      }
      if (ageFilter !== 'all' && !pb.ageStages.includes(ageFilter)) {
        return false;
      }
      if (!q) return true;
      const hay = [
        pb.title.en,
        pb.title.bm,
        pb.triggerMoment.en,
        pb.triggerMoment.bm,
        pb.urgencyNote.en,
        pb.urgencyNote.bm,
        pb.step1RegulateParent.en,
        pb.step2BeneathBehavior.en,
        pb.step2BeneathBehavior.bm,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [ageFilter, playbooks, query, severityFilter]);

  const active =
    filtered.find((pb) => pb.id === selectedPlaybookId) ?? filtered[0] ?? null;

  useEffect(() => {
    if (active && active.id !== selectedPlaybookId) {
      onSelectPlaybook(active.id);
    }
  }, [active, onSelectPlaybook, selectedPlaybookId]);

  const { matchingScripts, otherScripts } = useMemo(() => {
    if (!active) return { matchingScripts: [], otherScripts: [] };
    if (ageFilter === 'all') {
      return { matchingScripts: active.scripts, otherScripts: [] };
    }
    const matching = active.scripts.filter(
      (s) => !s.ageStages || s.ageStages.includes(ageFilter)
    );
    const others = active.scripts.filter(
      (s) => s.ageStages && !s.ageStages.includes(ageFilter)
    );
    if (matching.length === 0) {
      return { matchingScripts: active.scripts, otherScripts: [] };
    }
    return { matchingScripts: matching, otherScripts: others };
  }, [active, ageFilter]);

  const stages: (AgeStageId | 'all')[] = [
    'all',
    'newborn',
    'toddler',
    'early',
    'middle',
    'teen',
    'adult',
  ];

  const isHighStakes = active?.severity === 'high-stakes';

  return (
    <div className="mx-auto max-w-[1240px] px-4 py-6 sm:px-6 sm:py-10">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div className="max-w-2xl">
          <h1 className="font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
            {t(UI_COPY.playbooks.heading, lang)}
          </h1>
          <p className="mt-2 hidden text-base leading-relaxed text-[var(--ink-secondary)] sm:block">
            {t(UI_COPY.playbooks.intro, lang)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Playbook view mode"
            className="inline-flex rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-1"
          >
            <button
              type="button"
              aria-pressed={!rescueMode}
              onClick={() => setRescueMode(false)}
              className={`min-h-[44px] rounded px-3 py-2 text-xs font-medium sm:px-3.5 sm:text-sm ${
                !rescueMode
                  ? 'bg-[var(--accent-soft)] text-[var(--ink-primary)] font-semibold'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {t(UI_COPY.playbooks.modeFull, lang)}
            </button>
            <button
              type="button"
              aria-pressed={rescueMode}
              onClick={() => setRescueMode(true)}
              className={`min-h-[44px] rounded px-3 py-2 text-xs font-medium sm:px-3.5 sm:text-sm ${
                rescueMode
                  ? 'bg-[var(--accent-primary)] text-[var(--on-accent)] font-semibold'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {t(UI_COPY.playbooks.modeRescue, lang)}
            </button>
          </div>

          <button
            type="button"
            aria-expanded={mobileFiltersOpen}
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-md border px-3 py-1.5 text-sm font-medium sm:hidden ${
              mobileFiltersOpen
                ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-primary)]'
            }`}
          >
            <SlidersHorizontal className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
            <span>{t(UI_COPY.playbooks.filtersToggle, lang)}</span>
          </button>
        </div>
      </header>

      <div
        className={`${
          mobileFiltersOpen ? 'mt-4 flex' : 'hidden'
        } flex-col gap-3 border-b border-[var(--border-hairline)] sm:mt-5 sm:flex lg:flex-row lg:items-end lg:justify-between`}
      >
        <div
          role="tablist"
          aria-label="Playbook severity filter"
          className="-mb-px flex flex-wrap gap-x-5 gap-y-1 border-b border-[var(--border-hairline)] lg:border-b-0 shrink-0"
        >
          {(
            [
              {
                id: 'all' as const,
                label: `${t(UI_COPY.playbooks.severityAll, lang)} (${counts.all})`,
              },
              {
                id: 'everyday' as const,
                label: `${t(UI_COPY.playbooks.severityEveryday, lang)} (${counts.everyday})`,
              },
              {
                id: 'high-stakes' as const,
                label: `${t(UI_COPY.playbooks.severityHighStakes, lang)} (${counts.highStakes})`,
              },
            ] as const
          ).map((tab) => {
            const selected = severityFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setSeverityFilter(tab.id)}
                className={`min-h-[44px] border-b-2 px-1 py-2.5 text-sm font-medium tabular-nums whitespace-nowrap ${
                  selected
                    ? 'border-[var(--accent-primary)] text-[var(--ink-primary)] font-semibold'
                    : 'border-transparent text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 pb-3 lg:justify-end lg:pb-2.5">
          <div className="relative min-w-[180px] flex-1 sm:w-60 sm:flex-none">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t(UI_COPY.playbooks.searchPlaceholder, lang)}
              className="min-h-[44px] w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] py-2 pl-9 pr-3 text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] sm:text-sm"
            />
          </div>

          {activeChild && (
            <button
              type="button"
              onClick={() =>
                setAgeFilter((prev) =>
                  prev === activeChild.stage ? 'all' : activeChild.stage
                )
              }
              aria-pressed={ageFilter === activeChild.stage}
              className={`min-h-[44px] rounded-md border px-3 py-2 text-sm font-medium whitespace-nowrap ${
                ageFilter === activeChild.stage
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
              }`}
            >
              {activeChild.name}: {t(AGE_STAGE_LABELS[activeChild.stage], lang)}
            </button>
          )}

          <label htmlFor="playbook-age-filter" className="sr-only">
            {t(UI_COPY.playbooks.filterAllAges, lang)}
          </label>
          <select
            id="playbook-age-filter"
            value={ageFilter}
            onChange={(e) => setAgeFilter(e.target.value as AgeStageId | 'all')}
            className="min-h-[44px] rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-2 text-base text-[var(--ink-primary)] sm:text-sm"
          >
            {stages.map((stage) => (
              <option key={stage} value={stage}>
                {stage === 'all'
                  ? t(UI_COPY.playbooks.filterAllAges, lang)
                  : t(AGE_STAGE_LABELS[stage], lang)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-8 text-center">
          <p className="text-base text-[var(--ink-secondary)]">
            {t(UI_COPY.playbooks.emptyState, lang)}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setAgeFilter('all');
              setSeverityFilter('all');
            }}
            className="mt-4 min-h-[44px] rounded-md bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)]"
          >
            {t(UI_COPY.playbooks.clearFilters, lang)}
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
          {/* Mobile compact scenario picker (< lg) so scripts & calm guidance appear immediately above the fold */}
          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-recess)] p-3 lg:hidden">
            <label
              htmlFor="mobile-playbook-picker"
              className="block text-xs font-semibold text-[var(--ink-muted)] tabular-nums"
            >
              {t(UI_COPY.playbooks.changeScenario, lang)} ({filtered.length})
            </label>
            <select
              id="mobile-playbook-picker"
              value={active?.id ?? ''}
              onChange={(e) => onSelectPlaybook(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-2 text-base font-medium text-[var(--ink-primary)]"
            >
              {filtered.map((pb) => (
                <option key={pb.id} value={pb.id}>
                  {t(pb.title, lang)}
                </option>
              ))}
            </select>
          </div>

          {/* Desktop master-detail sidebar (>= lg) */}
          <nav
            aria-label={t(UI_COPY.playbooks.heading, lang)}
            className="hidden min-w-0 divide-y divide-[var(--border-hairline)] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] self-start lg:block"
          >
            {filtered.map((pb) => {
              const selected = active?.id === pb.id;
              const high = pb.severity === 'high-stakes';
              return (
                <button
                  key={pb.id}
                  type="button"
                  onClick={() => onSelectPlaybook(pb.id)}
                  aria-current={selected ? 'true' : undefined}
                  className={`block w-full px-4 py-3.5 text-left ${
                    selected
                      ? 'border-l-4 border-l-[var(--accent-primary)] bg-[var(--accent-soft)]'
                      : 'hover:bg-[var(--bg-recess)]'
                  }`}
                >
                  {high && (
                    <span className="block text-xs font-semibold text-[var(--accent-primary)]">
                      {t(UI_COPY.playbooks.highStakesLabel, lang)}
                    </span>
                  )}
                  <p className="font-display text-base font-semibold text-[var(--ink-primary)]">
                    {t(pb.title, lang)}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs text-[var(--ink-secondary)]">
                    {t(pb.triggerMoment, lang)}
                  </p>
                </button>
              );
            })}
          </nav>

          {active && (
            <article className="min-w-0 space-y-6 sm:space-y-8">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
                <div className="min-w-0">
                  {isHighStakes && (
                    <p className="mb-1 text-sm font-semibold text-[var(--accent-primary)]">
                      {t(UI_COPY.playbooks.highStakesLabel, lang)}
                    </p>
                  )}
                  <p className="text-sm text-[var(--ink-muted)]">
                    {active.ageStages
                      .map((s) => t(AGE_STAGE_LABELS[s], lang))
                      .join(' · ')}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
                    {t(active.title, lang)}
                  </h2>
                  <p className="mt-2 text-base leading-relaxed text-[var(--ink-secondary)]">
                    {t(active.triggerMoment, lang)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onPlayAudio(buildPlaybookAudioTrack(active, ageFilter))}
                    className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-3.5 py-2 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90"
                  >
                    <Headphones className="h-4 w-4" aria-hidden="true" />
                    <span>{t(UI_COPY.controls.talkMeThrough, lang)}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSharePoster(buildPlaybookPoster(active))}
                    className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-md border border-transparent px-3 py-2 text-sm font-medium text-[var(--ink-secondary)] hover:bg-[var(--bg-recess)] hover:text-[var(--ink-primary)]"
                  >
                    <Share2 className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                    <span>{t(UI_COPY.controls.sharePoster, lang)}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSavePlaybook(active)}
                    className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-md border px-3 py-2 text-sm font-medium ${
                      isPlaybookSaved(active.id)
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                        : 'border-transparent text-[var(--ink-secondary)] hover:bg-[var(--bg-recess)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    <Bookmark
                      className="h-4 w-4 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    <span>
                      {isPlaybookSaved(active.id)
                        ? t(UI_COPY.controls.pinnedNote, lang)
                        : t(UI_COPY.controls.pinNote, lang)}
                    </span>
                  </button>
                </div>
              </div>

              {isHighStakes && helplines.length > 0 && (
                <div className="rounded-lg border border-[var(--border-strong)] border-l-4 border-l-[var(--accent-primary)] bg-[var(--bg-recess)] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <PhoneCall
                        className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                        aria-hidden="true"
                      />
                      <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                        {t(UI_COPY.playbooks.helplineReminderHeading, lang)}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={onOpenHelplines}
                      className="text-sm font-semibold text-[var(--accent-primary)] underline underline-offset-4"
                    >
                      {t(UI_COPY.playbooks.helplineReminderAction, lang)}
                    </button>
                  </div>
                  <div className="mt-3 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
                    {helplines.map((line) => (
                      <div key={line.name} className="min-w-0">
                        <span className="font-semibold text-[var(--ink-primary)]">
                          {line.name}:{' '}
                        </span>
                        <span className="text-[var(--ink-secondary)] tabular-nums">
                          {line.contact}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {rescueMode ? (
                <div className="space-y-6">
                  <p
                    role="status"
                    aria-live="polite"
                    className="text-sm leading-relaxed text-[var(--ink-secondary)]"
                  >
                    {lang === 'bm'
                      ? 'Anda tidak perlukan ayat yang sempurna malam ini. Nafas dahulu, satu ayat tenang, kemudian sebab ia berkesan.'
                      : 'You do not need perfect words tonight. Breathe first, one calm script, then why it works.'}
                  </p>
                  <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl font-semibold text-[var(--accent-primary)]">
                        {t(UI_COPY.playbooks.rescueStep1, lang)}
                      </h3>
                      <button
                        type="button"
                        onClick={onOpenStudioReset}
                        className="text-sm font-semibold text-[var(--accent-primary)] underline underline-offset-4"
                      >
                        {t(UI_COPY.atlas.labResetTitle, lang)}
                      </button>
                    </div>
                    <p className="mt-2 text-base leading-relaxed text-[var(--ink-primary)]">
                      {t(active.step1RegulateParent, lang)}
                    </p>
                  </div>

                  <div>
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                        {t(UI_COPY.playbooks.rescueStep2, lang)}
                      </h3>
                      {matchingScripts[0] && (
                        <button
                          type="button"
                          onClick={() => {
                            const realIdx = active.scripts.indexOf(matchingScripts[0]);
                            onSharePoster(
                              buildPlaybookPoster(active, realIdx >= 0 ? realIdx : 0)
                            );
                          }}
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1.5 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                        >
                          <Share2 className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                          <span>{t(UI_COPY.controls.posterShort, lang)}</span>
                        </button>
                      )}
                    </div>
                    {matchingScripts[0] && (
                      <ScriptPair
                        script={matchingScripts[0]}
                        lang={lang}
                        showAgeLabel={ageFilter === 'all'}
                      />
                    )}
                  </div>

                  <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6">
                    <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                      {t(UI_COPY.playbooks.rescueStep3, lang)}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-[var(--ink-secondary)]">
                      {t(active.step2BeneathBehavior, lang)}
                    </p>
                    <button
                      type="button"
                      onClick={() => setRescueMode(false)}
                      className="mt-4 min-h-[44px] text-sm font-semibold text-[var(--accent-primary)] underline underline-offset-4"
                    >
                      {t(UI_COPY.playbooks.modeFull, lang)}
                    </button>
                  </div>

                  <CuratedVideoSection
                    compact
                    videos={PLAYBOOK_VIDEOS[active.id] ?? []}
                    contextKey={`playbook-rescue-${active.id}`}
                    lang={lang}
                    traditionLens={profile.traditionLens}
                    booksByNumber={booksByNumber}
                    onSelectBook={onSelectBook}
                    onBeforePlay={onStopAudio}
                    heading={UI_COPY.videos.playbookSectionHeading}
                    subtitle={UI_COPY.videos.playbookSectionSubtitle}
                  />
                </div>
              ) : (
                <>
                  <div className="border-l-4 border-[var(--accent-primary)] bg-[var(--bg-recess)] p-5 rounded-r-lg">
                    <p className="text-xs font-semibold text-[var(--accent-primary)]">
                      {t(UI_COPY.playbooks.urgencyLabel, lang)}
                    </p>
                    <p className="mt-1 text-base font-medium leading-relaxed text-[var(--ink-primary)]">
                      {t(active.urgencyNote, lang)}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className="min-w-0 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5">
                      <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                        {t(UI_COPY.playbooks.step1Label, lang)}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {t(active.step1RegulateParent, lang)}
                      </p>
                    </div>

                    <div className="min-w-0 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5">
                      <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                        {t(UI_COPY.playbooks.step2Label, lang)}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {t(active.step2BeneathBehavior, lang)}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                      {t(UI_COPY.playbooks.scriptsLabel, lang)}
                    </h3>
                    <div className="mt-4 space-y-4">
                      {matchingScripts.map((script, idx) => {
                        const realIdx = active.scripts.indexOf(script);
                        const safeIdx = realIdx >= 0 ? realIdx : idx;
                        return (
                          <div key={idx} className="space-y-2">
                            <ScriptPair
                              script={script}
                              lang={lang}
                              showAgeLabel={ageFilter === 'all'}
                            />
                            <div className="flex justify-end">
                              <button
                                type="button"
                                onClick={() =>
                                  onSharePoster(buildPlaybookPoster(active, safeIdx))
                                }
                                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-transparent px-3 py-1.5 text-xs font-medium text-[var(--ink-secondary)] hover:border-[var(--border-hairline)] hover:bg-[var(--bg-recess)] hover:text-[var(--ink-primary)]"
                              >
                                <Share2 className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                                <span>{t(UI_COPY.controls.posterShort, lang)}</span>
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {otherScripts.length > 0 && (
                      <details className="mt-5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4">
                        <summary className="cursor-pointer text-sm font-semibold text-[var(--accent-primary)]">
                          {lang === 'bm'
                            ? `Lihat skrip untuk usia lain (${otherScripts.length})`
                            : `View scripts for other ages (${otherScripts.length})`}
                        </summary>
                        <div className="mt-4 space-y-4">
                          {otherScripts.map((script, idx) => {
                            const realIdx = active.scripts.indexOf(script);
                            const safeIdx = realIdx >= 0 ? realIdx : idx;
                            return (
                              <div key={`other-${idx}`} className="space-y-2">
                                <ScriptPair
                                  script={script}
                                  lang={lang}
                                  showAgeLabel
                                />
                                <div className="flex justify-end">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      onSharePoster(buildPlaybookPoster(active, safeIdx))
                                    }
                                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-transparent px-3 py-1.5 text-xs font-medium text-[var(--ink-secondary)] hover:border-[var(--border-hairline)] hover:bg-[var(--bg-recess)] hover:text-[var(--ink-primary)]"
                                  >
                                    <Share2 className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                                    <span>{t(UI_COPY.controls.posterShort, lang)}</span>
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </details>
                    )}
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                      {t(UI_COPY.playbooks.perspectivesLabel, lang)}
                    </h3>
                    <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3">
                      {(
                        [
                          {
                            pillar: 'science' as const,
                            anchor: active.sciencePerspective,
                          },
                          {
                            pillar: 'practice' as const,
                            anchor: active.practicePerspective,
                          },
                          {
                            pillar: 'islamic' as const,
                            anchor: active.islamicPerspective,
                          },
                        ] as const
                      ).map(({ pillar, anchor }) => (
                        <div
                          key={pillar}
                          className="min-w-0 rounded-lg border border-[var(--border-hairline)] border-t-4 bg-[var(--bg-elevated)] p-5"
                          style={{ borderTopColor: getPillarColorVar(pillar) }}
                        >
                          <h4
                            className="font-display text-lg font-semibold"
                            style={{ color: getPillarColorVar(pillar) }}
                          >
                            {t(PILLAR_LABELS[pillar].name, lang)}
                          </h4>
                          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                            {t(anchor.summary, lang)}
                          </p>
                          <BookCitationLinks
                            bookNumbers={anchor.bookNumbers}
                            booksByNumber={booksByNumber}
                            lang={lang}
                            onSelectBook={onSelectBook}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <CuratedVideoSection
                    videos={PLAYBOOK_VIDEOS[active.id] ?? []}
                    contextKey={active.id}
                    lang={lang}
                    traditionLens={profile.traditionLens}
                    booksByNumber={booksByNumber}
                    onSelectBook={onSelectBook}
                    onBeforePlay={onStopAudio}
                    heading={UI_COPY.videos.playbookSectionHeading}
                    subtitle={UI_COPY.videos.playbookSectionSubtitle}
                  />

                  <div className="prose-measure">
                    <h3 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                      {t(UI_COPY.playbooks.preventionLabel, lang)}
                    </h3>
                    <ul className="mt-3 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                      {active.longTermPrevention.map((item, idx) => (
                        <li
                          key={idx}
                          className="py-3 text-sm leading-relaxed text-[var(--ink-secondary)]"
                        >
                          {t(item, lang)}
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}
            </article>
          )}
        </div>
      )}
    </div>
  );
}
