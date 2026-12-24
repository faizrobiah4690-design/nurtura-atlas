import { useEffect, useState } from 'react';
import { Bookmark, Check, Headphones, PhoneCall, RotateCcw, Share2 } from 'lucide-react';
import type {
  AbiUmmiSection,
  BookEntry,
  FamilyProfile,
  Lang,
  SingleParentTrack,
} from '../types/parenting';
import type { AudioTrack } from '../audio/speechEngine';
import {
  buildParentsSubpagePoster,
  buildSingleParentTrackPoster,
  type SharePosterPayload,
} from '../data/sharePosterCopy';
import type { ParentsSubpage } from '../utils/router';
import { EDITORIAL_PHOTOS } from '../data/mediaCatalog';
import { UI_COPY, t } from '../data/uiCopy';
import { PARENT_VIDEOS } from '../data/videos/parentVideos';
import { CuratedVideoSection } from '../components/CuratedVideoSection';
import { BookCitationLinks } from '../components/pillarMeta';
import { BreathingResetWidget } from '../components/BreathingResetWidget';
import { ScriptPair, formatScriptQuote } from '../components/ScriptPair';
import { useLocalStorageState } from '../hooks/usePersistentState';

function buildSingleParentTrackAudio(track: SingleParentTrack): AudioTrack {
  const firstScript = track.scripts[0];
  return {
    id: `single-parent-${track.id}`,
    title: track.title,
    subtitle: track.subtitle,
    sourceBookNumber: track.bookNumbers[0],
    segments: [
      {
        heading: UI_COPY.abiUmmi.singleParentReality,
        text: track.realityCheck,
      },
      {
        heading: UI_COPY.abiUmmi.singleParentPrinciples,
        text: {
          en: track.keyPrinciples.map((p) => p.en).join(' '),
          bm: track.keyPrinciples.map((p) => p.bm).join(' '),
        },
      },
      {
        heading: UI_COPY.abiUmmi.singleParentVillage,
        text: track.mentorVillagePlan,
      },
      ...(firstScript
        ? [
            {
              heading: UI_COPY.abiUmmi.singleParentScripts,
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

export function AbiUmmiPage({
  lang,
  profile,
  guide,
  booksByNumber,
  initialTrackId,
  activeSubpage: controlledSubpage,
  onSubpageChange,
  onTrackChange,
  onSelectBook,
  onSavePrompt,
  onPlayAudio,
  onSharePoster,
}: {
  lang: Lang;
  profile: FamilyProfile;
  guide: AbiUmmiSection;
  booksByNumber: Map<number, BookEntry>;
  initialTrackId?: SingleParentTrack['id'] | null;
  activeSubpage?: ParentsSubpage;
  onSubpageChange?: (subpage: ParentsSubpage) => void;
  onTrackChange?: (trackId: SingleParentTrack['id']) => void;
  onSelectBook: (bookNumber: number) => void;
  onSavePrompt: (promptText: string) => void;
  onPlayAudio: (track: AudioTrack) => void;
  onSharePoster?: (payload: SharePosterPayload) => void;
}) {
  const [checkedItems, setCheckedItems] = useLocalStorageState<number[]>(
    'abi-ummi-shura-checks-v1',
    []
  );
  const [shuraNotes, setShuraNotes] = useLocalStorageState<string>(
    'abi-ummi-shura-notes-v1',
    ''
  );
  const [internalSubpage, setInternalSubpage] = useState<ParentsSubpage>('all');
  const activeSubpage = controlledSubpage ?? internalSubpage;

  const handleSelectSubpage = (subpage: ParentsSubpage) => {
    if (controlledSubpage === undefined) {
      setInternalSubpage(subpage);
    }
    onSubpageChange?.(subpage);
  };

  const defaultTrackId: SingleParentTrack['id'] =
    initialTrackId ??
    (profile.role === 'single-father'
      ? 'single-father-daughter'
      : 'single-mother-son');

  const [selectedTrackId, setSelectedTrackId] =
    useState<SingleParentTrack['id']>(defaultTrackId);

  useEffect(() => {
    if (initialTrackId) {
      setSelectedTrackId(initialTrackId);
    } else if (profile.role === 'single-father') {
      setSelectedTrackId('single-father-daughter');
    } else if (profile.role === 'single-mother') {
      setSelectedTrackId('single-mother-son');
    }
  }, [initialTrackId, profile.role]);

  const handleSelectTrack = (trackId: SingleParentTrack['id']) => {
    setSelectedTrackId(trackId);
    onTrackChange?.(trackId);
  };

  const toggleCheck = (index: number) => {
    setCheckedItems((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const abiPhoto = EDITORIAL_PHOTOS.abi;
  const ummiPhoto = EDITORIAL_PHOTOS.ummi;
  const isSoloParent =
    profile.role === 'single-mother' || profile.role === 'single-father';

  const activeTrack =
    guide.singleParentGuide.tracks.find((tr) => tr.id === selectedTrackId) ??
    guide.singleParentGuide.tracks[0];

  const subpageTabs: { id: ParentsSubpage; label: string }[] = [
    { id: 'all', label: t(UI_COPY.abiUmmi.tabAll, lang) },
    { id: 'pillars', label: t(UI_COPY.abiUmmi.tabPillars, lang) },
    { id: 'co-parenting', label: t(UI_COPY.abiUmmi.tabCoParenting, lang) },
    { id: 'single-parent', label: t(UI_COPY.abiUmmi.tabSingleParent, lang) },
    { id: 'repair', label: t(UI_COPY.abiUmmi.tabRepair, lang) },
    { id: 'shura', label: t(UI_COPY.abiUmmi.tabShura, lang) },
  ];

  const showPillars = activeSubpage === 'all' || activeSubpage === 'pillars';
  const showCoParenting =
    activeSubpage === 'all' || activeSubpage === 'co-parenting';
  const showSingleParent =
    activeSubpage === 'all' || activeSubpage === 'single-parent';
  const showRepair = activeSubpage === 'all' || activeSubpage === 'repair';
  const showShura = activeSubpage === 'all' || activeSubpage === 'shura';

  const singleParentSection = (
    <section
      id="single-parent-companion"
      className="mt-10 scroll-mt-20 border-t border-[var(--border-hairline)] pt-10"
    >
      <div className="max-w-3xl">
        <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
          {t(UI_COPY.abiUmmi.singleParentHeading, lang)}
        </h2>
        <p className="mt-2 text-base leading-relaxed text-[var(--ink-secondary)]">
          {t(guide.singleParentGuide.intro, lang)}
        </p>
      </div>

      <div
        role="tablist"
        aria-label={t(UI_COPY.abiUmmi.singleParentHeading, lang)}
        className="mt-6 flex flex-wrap gap-2"
      >
        {guide.singleParentGuide.tracks.map((track) => {
          const active = activeTrack?.id === track.id;
          return (
            <button
              key={track.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleSelectTrack(track.id)}
              className={`min-h-[44px] rounded-md border px-3.5 py-2 text-sm font-medium text-left ${
                active
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
              }`}
            >
              {t(track.title, lang)}
            </button>
          );
        })}
      </div>

      {activeTrack && (
        <div className="mt-6 space-y-6 rounded-lg border-t-2 border-t-[var(--accent-primary)] bg-[var(--bg-elevated)] p-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
            <div className="max-w-2xl">
              <h3 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                {t(activeTrack.title, lang)}
              </h3>
              <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                {t(activeTrack.subtitle, lang)}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onPlayAudio(buildSingleParentTrackAudio(activeTrack))}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-3.5 py-2 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90"
              >
                <Headphones className="h-4 w-4" aria-hidden="true" />
                <span>{t(UI_COPY.abiUmmi.listenTrack, lang)}</span>
              </button>
              {onSharePoster && (
                <button
                  type="button"
                  onClick={() => onSharePoster(buildSingleParentTrackPoster(activeTrack))}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                >
                  <Share2 className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>{t(UI_COPY.controls.shareInfographic, lang)}</span>
                </button>
              )}
            </div>
          </div>

          <div className="border-l-4 border-[var(--accent-primary)] bg-[var(--bg-recess)] p-5 rounded-r-lg">
            <p className="text-xs font-semibold text-[var(--accent-primary)]">
              {t(UI_COPY.abiUmmi.singleParentReality, lang)}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--ink-primary)]">
              {t(activeTrack.realityCheck, lang)}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="min-w-0">
              <h4 className="font-display text-lg font-semibold text-[var(--pillar-islamic)]">
                {t(UI_COPY.abiUmmi.singleParentPrinciples, lang)}
              </h4>
              <ul className="mt-2.5 divide-y divide-[var(--border-hairline)]">
                {activeTrack.keyPrinciples.map((item, idx) => (
                  <li
                    key={idx}
                    className="py-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]"
                  >
                    {t(item, lang)}
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0">
              <h4 className="font-display text-lg font-semibold text-[var(--accent-primary)]">
                {t(UI_COPY.abiUmmi.singleParentAvoid, lang)}
              </h4>
              <ul className="mt-2.5 divide-y divide-[var(--border-hairline)]">
                {activeTrack.avoidTraps.map((item, idx) => (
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

          <div className="rounded-lg bg-[var(--bg-recess)] p-5">
            <h4 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
              {t(UI_COPY.abiUmmi.singleParentVillage, lang)}
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {t(activeTrack.mentorVillagePlan, lang)}
            </p>
          </div>

          <div>
            <h4 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
              {t(UI_COPY.abiUmmi.singleParentScripts, lang)}
            </h4>
            <div className="mt-3 space-y-4">
              {activeTrack.scripts.map((script, idx) => (
                <ScriptPair key={idx} script={script} lang={lang} />
              ))}
            </div>
          </div>

          <div className="border-t border-[var(--border-hairline)] pt-3">
            <BookCitationLinks
              bookNumbers={activeTrack.bookNumbers}
              booksByNumber={booksByNumber}
              lang={lang}
              onSelectBook={onSelectBook}
            />
          </div>

          <CuratedVideoSection
            videos={PARENT_VIDEOS[activeTrack.id] ?? []}
            contextKey={`parent-${activeTrack.id}`}
            lang={lang}
            traditionLens={profile.traditionLens}
            booksByNumber={booksByNumber}
            onSelectBook={onSelectBook}
            heading={UI_COPY.videos.parentHeading}
            subtitle={UI_COPY.videos.parentSubtitle}
          />
        </div>
      )}

      <div
        id="crisis-helplines"
        className="mt-8 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-recess)] p-6"
      >
        <div className="flex items-center gap-2">
          <PhoneCall
            className="h-5 w-5 shrink-0 text-[var(--accent-primary)]"
            aria-hidden="true"
          />
          <h3 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
            {t(UI_COPY.abiUmmi.helplinesHeading, lang)}
          </h3>
        </div>
        <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
          {t(UI_COPY.abiUmmi.helplinesSub, lang)}
        </p>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {guide.singleParentGuide.helplines.map((line) => (
            <div
              key={line.name}
              className="min-w-0 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4"
            >
              <p className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                {line.name}
              </p>
              <p className="mt-1 text-base font-semibold text-[var(--accent-primary)] tabular-nums">
                {line.contact}
              </p>
              <p className="mt-1 text-xs font-medium text-[var(--ink-muted)]">
                {t(line.region, lang)}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {t(line.whenToCall, lang)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  return (
    <div className="mx-auto max-w-[1240px] px-4 py-10 sm:px-6">
      <header className="max-w-3xl pb-6">
        <h1 className="font-display text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
          {t(UI_COPY.abiUmmi.heading, lang)}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
          {t(UI_COPY.abiUmmi.intro, lang)}
        </p>
      </header>

      <nav
        aria-label={lang === 'bm' ? 'Subhalaman Ibu & Ayah' : 'Parents subpages'}
        className="flex flex-nowrap gap-1 overflow-x-auto border-b border-[var(--border-hairline)] sm:gap-2"
      >
        {subpageTabs.map((tab) => {
          const active = activeSubpage === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={active}
              onClick={() => handleSelectSubpage(tab.id)}
              className={`min-h-[44px] shrink-0 whitespace-nowrap border-b-2 px-3 py-2.5 text-sm ${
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

      {isSoloParent && showSingleParent && singleParentSection}

      {showPillars && (
        <>
          <section
            id="parent-pillars"
            className="mt-10 scroll-mt-20 space-y-6"
          >
            {onSharePoster && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => onSharePoster(buildParentsSubpagePoster('pillars', guide))}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                >
                  <Share2 className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>{t(UI_COPY.controls.shareInfographic, lang)}</span>
                </button>
              </div>
            )}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="min-w-0">
          <div className="mb-4 overflow-hidden rounded-lg border border-[var(--border-hairline)]">
            <img
              src={abiPhoto.src}
              alt={t(abiPhoto.alt, lang)}
              className="h-48 w-full object-cover"
            />
          </div>
          <h2 className="font-display text-2xl font-semibold text-[var(--pillar-science)]">
            {t(UI_COPY.abiUmmi.fatherhood, lang)}
          </h2>
          <div className="mt-4 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
            {guide.fatherhoodPillars.map((item, idx) => (
              <div key={idx} className="py-5">
                <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                  {t(item.title, lang)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {t(item.summary, lang)}
                </p>
                {item.practice && (
                  <p className="mt-2 text-sm text-[var(--ink-primary)]">
                    {t(item.practice, lang)}
                  </p>
                )}
                {item.bookNumbers && item.bookNumbers.length > 0 && (
                  <BookCitationLinks
                    bookNumbers={item.bookNumbers}
                    booksByNumber={booksByNumber}
                    lang={lang}
                    onSelectBook={onSelectBook}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="min-w-0">
          <div className="mb-4 overflow-hidden rounded-lg border border-[var(--border-hairline)]">
            <img
              src={ummiPhoto.src}
              alt={t(ummiPhoto.alt, lang)}
              className="h-48 w-full object-cover"
            />
          </div>
          <h2 className="font-display text-2xl font-semibold text-[var(--pillar-islamic)]">
            {t(UI_COPY.abiUmmi.motherhood, lang)}
          </h2>
          <div className="mt-4 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
            {guide.motherhoodPillars.map((item, idx) => (
              <div key={idx} className="py-5">
                <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                  {t(item.title, lang)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {t(item.summary, lang)}
                </p>
                {item.practice && (
                  <p className="mt-2 text-sm text-[var(--ink-primary)]">
                    {t(item.practice, lang)}
                  </p>
                )}
                {item.bookNumbers && item.bookNumbers.length > 0 && (
                  <BookCitationLinks
                    bookNumbers={item.bookNumbers}
                    booksByNumber={booksByNumber}
                    lang={lang}
                    onSelectBook={onSelectBook}
                  />
                )}
              </div>
            ))}
          </div>
            </div>
            </div>
          </section>

      <section className="mt-6 space-y-6">
        <CuratedVideoSection
          videos={PARENT_VIDEOS.fatherhood ?? []}
          contextKey="parent-fatherhood"
          lang={lang}
          traditionLens={profile.traditionLens}
          booksByNumber={booksByNumber}
          onSelectBook={onSelectBook}
          heading={UI_COPY.videos.fatherhoodHeading}
          subtitle={UI_COPY.videos.parentSubtitle}
        />
        <CuratedVideoSection
          videos={PARENT_VIDEOS.motherhood ?? []}
          contextKey="parent-motherhood"
          lang={lang}
          traditionLens={profile.traditionLens}
          booksByNumber={booksByNumber}
          onSelectBook={onSelectBook}
          heading={UI_COPY.videos.motherhoodHeading}
          subtitle={UI_COPY.videos.parentSubtitle}
        />
      </section>
        </>
      )}

      {showCoParenting && (
      <section className="mt-12 border-t border-[var(--border-hairline)] pt-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
            {t(UI_COPY.abiUmmi.alignment, lang)}
          </h2>
          {onSharePoster && (
            <button
              type="button"
              onClick={() => onSharePoster(buildParentsSubpagePoster('co-parenting', guide))}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
            >
              <Share2 className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>{t(UI_COPY.controls.shareInfographic, lang)}</span>
            </button>
          )}
        </div>
        <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
          {guide.coParentingAlignment.map((item, idx) => (
            <div
              key={idx}
              className="min-w-0 border-t border-[var(--border-hairline)] pt-5"
            >
              <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                {t(item.title, lang)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {t(item.summary, lang)}
              </p>
              {item.practice && (
                <p className="mt-3 border-t border-[var(--border-hairline)] pt-3 text-sm text-[var(--ink-primary)]">
                  {t(item.practice, lang)}
                </p>
              )}
              {item.bookNumbers && item.bookNumbers.length > 0 && (
                <BookCitationLinks
                  bookNumbers={item.bookNumbers}
                  booksByNumber={booksByNumber}
                  lang={lang}
                  onSelectBook={onSelectBook}
                />
              )}
            </div>
          ))}
        </div>

        <CuratedVideoSection
          videos={PARENT_VIDEOS['co-parenting'] ?? []}
          contextKey="parent-co-parenting"
          lang={lang}
          traditionLens={profile.traditionLens}
          booksByNumber={booksByNumber}
          onSelectBook={onSelectBook}
          heading={UI_COPY.videos.parentHeading}
          subtitle={UI_COPY.videos.parentSubtitle}
        />
      </section>
      )}

      {!isSoloParent && showSingleParent && singleParentSection}

      {showRepair && (
        <>
          <section
            id="repair-and-reflection"
            className="mt-12 scroll-mt-20 border-t border-[var(--border-hairline)] pt-10"
          >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
            {t(UI_COPY.abiUmmi.repair, lang)}
          </h2>
          {onSharePoster && (
            <button
              type="button"
              onClick={() => onSharePoster(buildParentsSubpagePoster('repair', guide))}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
            >
              <Share2 className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>{t(UI_COPY.controls.shareInfographic, lang)}</span>
            </button>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)]">
          <div className="min-w-0 self-start">
            <h3 className="mb-3 font-display text-lg font-semibold text-[var(--ink-primary)]">
              {t(UI_COPY.abiUmmi.resetWidgetHeading, lang)}
            </h3>
            <BreathingResetWidget lang={lang} compact />
          </div>

          <div className="min-w-0 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
            {guide.ruptureRepairSteps.map((step, idx) => (
              <div key={idx} className="py-5">
                <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                  {t(step.stepTitle, lang)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {t(step.detail, lang)}
                </p>
                <p className="mt-3 border-l-2 border-[var(--accent-primary)] pl-3.5 text-sm font-medium text-[var(--ink-primary)]">
                  {formatScriptQuote(t(step.script, lang))}
                </p>
              </div>
            ))}
          </div>
        </div>

        <CuratedVideoSection
          videos={PARENT_VIDEOS['rupture-repair'] ?? []}
          contextKey="parent-rupture-repair"
          lang={lang}
          traditionLens={profile.traditionLens}
          booksByNumber={booksByNumber}
          onSelectBook={onSelectBook}
          heading={UI_COPY.videos.parentHeading}
          subtitle={UI_COPY.videos.parentSubtitle}
        />
      </section>

      <section className="mt-12 border-t border-[var(--border-hairline)] pt-10">
        <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
          {t(UI_COPY.abiUmmi.innerChild, lang)}
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {guide.innerChildReflectionPrompts.map((prompt, idx) => {
            const text = t(prompt, lang);
            return (
              <div
                key={idx}
                className="flex min-w-0 flex-col justify-between rounded-lg bg-[var(--bg-recess)] p-5"
              >
                <p className="text-base leading-relaxed text-[var(--ink-primary)]">
                  {text}
                </p>
                <button
                  type="button"
                  onClick={() => onSavePrompt(text)}
                  className="mt-4 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[var(--accent-primary)] hover:underline underline-offset-4"
                >
                  <Bookmark className="h-4 w-4" aria-hidden="true" />
                  <span>{t(UI_COPY.controls.pinNote, lang)}</span>
                </button>
              </div>
            );
          })}
        </div>

        <CuratedVideoSection
          videos={PARENT_VIDEOS['inner-child'] ?? []}
          contextKey="parent-inner-child"
          lang={lang}
          traditionLens={profile.traditionLens}
          booksByNumber={booksByNumber}
          onSelectBook={onSelectBook}
          heading={UI_COPY.videos.parentHeading}
          subtitle={UI_COPY.videos.parentSubtitle}
        />
      </section>
        </>
      )}

      {showShura && (
      <section
        id="family-shura"
        className="mt-12 scroll-mt-20 border-t border-[var(--border-hairline)] pt-10"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
              {t(UI_COPY.abiUmmi.shuraHeading, lang)}
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
              {t(UI_COPY.abiUmmi.shuraSub, lang)}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {onSharePoster && (
              <button
                type="button"
                onClick={() => onSharePoster(buildParentsSubpagePoster('shura', guide))}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
              >
                <Share2 className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>{t(UI_COPY.controls.shareInfographic, lang)}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setCheckedItems([])}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1.5 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{t(UI_COPY.abiUmmi.shuraReset, lang)}</span>
            </button>
          </div>
        </div>

        <div className="mt-5 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          {guide.weeklyFamilyShuraAgenda.map((item, idx) => {
            const done = checkedItems.includes(idx);
            const checkboxId = `shura-agenda-item-${idx}`;
            const labelText = t(item.title, lang);
            return (
              <div key={idx} className="flex items-start gap-4 py-5">
                <div className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                  <input
                    id={checkboxId}
                    type="checkbox"
                    checked={done}
                    onChange={() => toggleCheck(idx)}
                    aria-label={labelText}
                    className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-[var(--border-strong)] bg-[var(--bg-canvas)] checked:border-[var(--accent-primary)] checked:bg-[var(--accent-primary)]"
                  />
                  {done && (
                    <Check
                      className="pointer-events-none absolute h-3.5 w-3.5 text-[var(--on-accent)]"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3
                      className={`font-display text-lg font-semibold ${
                        done
                          ? 'line-through text-[var(--ink-muted)]'
                          : 'text-[var(--ink-primary)]'
                      }`}
                    >
                      <label htmlFor={checkboxId} className="cursor-pointer">
                        {labelText}
                      </label>
                    </h3>
                    <span className="text-sm font-medium text-[var(--accent-primary)] tabular-nums">
                      {item.minutes} {t(UI_COPY.abiUmmi.minutesUnit, lang)}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                    {t(item.purpose, lang)}
                  </p>
                  <p className="mt-2 text-sm font-medium text-[var(--ink-primary)]">
                    {t(item.prompt, lang)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 rounded-lg bg-[var(--bg-recess)] p-5">
          <label
            htmlFor="shura-notes"
            className="block text-sm font-semibold text-[var(--ink-primary)]"
          >
            {t(UI_COPY.abiUmmi.shuraNotesLabel, lang)}
          </label>
          <textarea
            id="shura-notes"
            rows={4}
            value={shuraNotes}
            onChange={(e) => setShuraNotes(e.target.value)}
            placeholder={t(UI_COPY.abiUmmi.shuraNotesPlaceholder, lang)}
            className="mt-2 w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
          />
        </div>

        <CuratedVideoSection
          videos={PARENT_VIDEOS['family-shura'] ?? []}
          contextKey="parent-family-shura"
          lang={lang}
          traditionLens={profile.traditionLens}
          booksByNumber={booksByNumber}
          onSelectBook={onSelectBook}
          heading={UI_COPY.videos.parentHeading}
          subtitle={UI_COPY.videos.parentSubtitle}
        />
      </section>
      )}
    </div>
  );
}
