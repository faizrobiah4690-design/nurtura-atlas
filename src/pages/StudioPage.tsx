import { useEffect, useState } from 'react';
import {
  Activity,
  Brain,
  Compass,
  GitBranch,
  MessageSquareQuote,
  SlidersHorizontal,
  Wind,
} from 'lucide-react';
import type {
  BookEntry,
  ChildProfile,
  FamilyProfile,
  Lang,
  StudioTab,
} from '../types/parenting';
import type { AudioTrack } from '../audio/speechEngine';
import { AGE_STAGE_LABELS, UI_COPY, t } from '../data/uiCopy';
import { STUDIO_VIDEOS } from '../data/videos/studioVideos';
import { CuratedVideoSection } from '../components/CuratedVideoSection';
import { BrainStateLab } from '../components/interactive/BrainStateLab';
import { ScenarioSimulatorLab } from '../components/interactive/ScenarioSimulatorLab';
import { TarbiyahWheelLab } from '../components/interactive/TarbiyahWheelLab';
import { ScriptTranslatorLab } from '../components/interactive/ScriptTranslatorLab';
import { LoveEmotionLab } from '../components/interactive/LoveEmotionLab';
import { BreathingResetWidget } from '../components/BreathingResetWidget';

const TABS: {
  id: StudioTab;
  label: { en: string; bm: string };
}[] = [
  { id: 'brain', label: { en: 'Brain State', bm: 'Keadaan Otak' } },
  { id: 'scenario', label: { en: 'Scenario Simulator', bm: 'Simulator Situasi' } },
  { id: 'tarbiyah', label: { en: '7-Pillar Wheel', bm: 'Roda 7 Teras' } },
  { id: 'translator', label: { en: 'Script Translator', bm: 'Penterjemah Skrip' } },
  { id: 'neurobiology', label: { en: 'Emotion, Love & Dignity', bm: 'Emosi, Cinta & Maruah' } },
  { id: 'reset', label: { en: '60s Reset & Sound', bm: 'Jeda 60s & Bunyi' } },
];

export function StudioPage({
  lang,
  profile,
  activeChild,
  initialTab = 'brain',
  booksByNumber,
  onOpenBook,
  onPlayAudio,
  onOpenProfile,
}: {
  lang: Lang;
  profile: FamilyProfile;
  activeChild: ChildProfile | null;
  initialTab?: StudioTab;
  booksByNumber?: Map<number, BookEntry>;
  onOpenBook: (n: number) => void;
  onPlayAudio: (track: AudioTrack) => void;
  onOpenProfile: () => void;
}) {
  const [activeTab, setActiveTab] = useState<StudioTab>(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const roleLabel =
    profile.role === 'abi'
      ? lang === 'bm'
        ? 'Ayah'
        : 'Father'
      : profile.role === 'ummi'
        ? lang === 'bm'
          ? 'Ibu'
          : 'Mother'
        : profile.role === 'single-father'
          ? lang === 'bm'
            ? 'Ayah Tunggal'
            : 'Single Father'
          : profile.role === 'single-mother'
            ? lang === 'bm'
              ? 'Ibu Tunggal'
              : 'Single Mother'
            : lang === 'bm'
              ? 'Ibu & Ayah'
              : 'Parents';

  return (
    <div className="mx-auto max-w-[1240px] px-4 py-8 sm:px-6">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-6">
        <div className="max-w-3xl">
          <h1 className="font-display text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
            {lang === 'bm'
              ? 'Kuatkan fikir, tenangkan jiwa sebelum mendidik anak.'
              : 'Practice calm leadership before the storm arrives.'}
          </h1>
          <p className="mt-2.5 text-base leading-relaxed text-[var(--ink-secondary)]">
            {lang === 'bm'
              ? 'Niat ibu dan ayah selalunya tulus, namun ketegangan mudah menguji kesabaran. Gunakan enam makmal amali ini untuk memahami otak anak, biologi emosi dan cinta, pilihan kata yang sampai ke hati, serta jeda tenang 60 saat.'
              : 'Six hands-on labs uniting brain visuals, emotion and love neurobiology, branching dilemmas, the seven-pillar nurture compass, script translation, and a 60-second reset.'}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenProfile}
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-primary)]"
        >
          <SlidersHorizontal className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
          <span>
            {activeChild
              ? `${roleLabel} · ${activeChild.name} (${t(AGE_STAGE_LABELS[activeChild.stage], lang)})`
              : lang === 'bm'
                ? 'Suaikan Profil Keluarga'
                : 'Personalize Family'}
          </span>
        </button>
      </header>

      <nav
        aria-label={lang === 'bm' ? 'Makmal studio interaktif' : 'Interactive studio labs'}
        className="mt-5 flex flex-nowrap gap-1 overflow-x-auto border-b border-[var(--border-hairline)] sm:gap-2"
      >
        {TABS.map((tab) => {
          const active = activeTab === tab.id;
          const Icon =
            tab.id === 'brain'
              ? Brain
              : tab.id === 'scenario'
                ? GitBranch
                : tab.id === 'tarbiyah'
                  ? Compass
                  : tab.id === 'translator'
                    ? MessageSquareQuote
                    : tab.id === 'neurobiology'
                      ? Activity
                      : Wind;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              aria-pressed={active}
              className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap border-b-2 px-3 py-2.5 text-sm transition-colors ${
                active
                  ? 'border-[var(--accent-primary)] font-semibold text-[var(--accent-primary)]'
                  : 'border-transparent font-medium text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{tab.label[lang]}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-6">
        {activeTab === 'brain' && (
          <BrainStateLab
            lang={lang}
            onOpenBook={onOpenBook}
            onPlayAudio={onPlayAudio}
          />
        )}
        {activeTab === 'scenario' && (
          <ScenarioSimulatorLab
            lang={lang}
            activeChildStage={activeChild?.stage}
            onOpenBook={onOpenBook}
            onPlayAudio={onPlayAudio}
          />
        )}
        {activeTab === 'tarbiyah' && (
          <TarbiyahWheelLab
            lang={lang}
            activeChildStage={activeChild?.stage}
            onOpenBook={onOpenBook}
            onPlayAudio={onPlayAudio}
          />
        )}
        {activeTab === 'translator' && (
          <ScriptTranslatorLab
            lang={lang}
            onOpenBook={onOpenBook}
            onPlayAudio={onPlayAudio}
          />
        )}
        {activeTab === 'neurobiology' && (
          <LoveEmotionLab
            lang={lang}
            activeChildStage={activeChild?.stage}
            onPlayAudio={onPlayAudio}
          />
        )}
        {activeTab === 'reset' && <BreathingResetWidget lang={lang} />}
      </div>

      <div className="mt-8">
        <CuratedVideoSection
          videos={STUDIO_VIDEOS[activeTab] ?? []}
          contextKey={`studio-${activeTab}`}
          lang={lang}
          traditionLens={profile.traditionLens}
          booksByNumber={booksByNumber}
          onSelectBook={onOpenBook}
          heading={UI_COPY.videos.studioHeading}
          subtitle={UI_COPY.videos.studioSubtitle}
        />
      </div>
    </div>
  );
}
