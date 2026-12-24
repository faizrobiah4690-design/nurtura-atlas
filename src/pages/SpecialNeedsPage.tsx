import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  ChevronDown,
  Headphones,
  HeartHandshake,
  Share2,
} from 'lucide-react';
import type {
  BilingualText,
  BookEntry,
  CrisisPlaybook,
  FamilyProfile,
  Lang,
} from '../types/parenting';
import type { AudioTrack } from '../audio/speechEngine';
import {
  buildSpecialNeedsPoster,
  type SharePosterPayload,
} from '../data/sharePosterCopy';
import {
  MALAYSIA_PATHWAY,
  SPECIAL_NEEDS_CONDITIONS,
  SPECIAL_NEEDS_OVERVIEW,
  getSpecialNeedsCondition,
} from '../data/specialNeeds';
import type {
  SpecialNeedsConditionGuide,
  SpecialNeedsSubpage,
} from '../data/specialNeeds/types';
import { SPECIAL_NEEDS_VIDEOS } from '../data/videos/specialNeedsVideos';
import { t } from '../data/uiCopy';
import { CuratedVideoSection } from '../components/CuratedVideoSection';
import { ScriptPair } from '../components/ScriptPair';
import { BookCitationLinks } from '../components/pillarMeta';
import { ObservationExplorer } from '../components/specialNeeds/ObservationExplorer';
import { DoctorVisitPrepChecklist } from '../components/specialNeeds/DoctorVisitPrepChecklist';

const PAGE_COPY = {
  hubTitle: {
    en: 'Special Needs & Neurodiversity Hub',
    bm: 'Pusat Keperluan Khas & Neurodiversiti',
  },
  hubIntro: {
    en: 'Calm, research-grounded, and compassionate guides for raising differently wired children in Malaysia, blending clinical clarity, daily home tools, and prophetic mercy.',
    bm: 'Panduan tenang, berasaskan kajian, dan penuh kasih untuk membesarkan anak yang berbeza cara pemprosesan di Malaysia, menggabungkan kejelasan klinikal, alat harian di rumah, dan rahmah Nabawi.',
  },
  reassuranceNote: {
    en: 'Educational guidance only, not medical diagnosis. Every child grows on a unique timeline, and seeking support early opens doors rather than limiting them.',
    bm: 'Panduan pendidikan sahaja, bukan diagnosis perubatan. Setiap anak berkembang mengikut garis masa tersendiri, dan mendapatkan sokongan awal membuka peluang, bukan mengehadkan masa depan mereka.',
  },
  tabsAria: {
    en: 'Special needs topic guides',
    bm: 'Panduan topik keperluan khas',
  },
  overviewTab: {
    en: 'Overview',
    bm: 'Ringkasan',
  },
  malaysiaTab: {
    en: 'Malaysia Pathway',
    bm: 'Laluan Malaysia',
  },
  pillarsHeading: {
    en: 'Three Foundations of Calm Support',
    bm: 'Tiga Asas Sokongan yang Tenang',
  },
  conditionsHeading: {
    en: 'Explore Condition Guides',
    bm: 'Terokai Panduan Keadaan',
  },
  conditionsIntro: {
    en: 'Choose any guide below for signs by age, nervous system insights, home toolkits, word-for-word scripts, and Malaysia support pathways.',
    bm: 'Pilih mana-mana panduan di bawah untuk tanda mengikut umur, kefahaman sistem saraf, alat praktikal di rumah, skrip perkataan demi perkataan, dan laluan sokongan di Malaysia.',
  },
  readGuide: {
    en: 'Open guide',
    bm: 'Buka panduan',
  },
  pathwayBannerTitle: {
    en: 'Malaysia Assessment, Kad OKU & School Pathway',
    bm: 'Laluan Penilaian, Kad OKU & Sekolah di Malaysia',
  },
  pathwayBannerBody: {
    en: 'Clear 5-step guide from Klinik Kesihatan screening to JKM Kad OKU facts, PPKI/PPI/PERMATA Kurnia access, verified support organizations, stigma scripts, and a printable doctor visit checklist.',
    bm: 'Panduan 5 langkah jelas daripada saringan Klinik Kesihatan hingga fakta Kad OKU JKM, akses PPKI/PPI/PERMATA Kurnia, organisasi sokongan sahih, skrip menghadapi stigma, dan senarai semak temu janji doktor boleh cetak.',
  },
  pathwayBannerCta: {
    en: 'Open Malaysia Pathway',
    bm: 'Buka Laluan Malaysia',
  },
  coOccurrenceHeading: {
    en: 'Why Traits Often Overlap',
    bm: 'Mengapa Ciri Sering Bertindih',
  },
  backToOverview: {
    en: 'All guides',
    bm: 'Semua panduan',
  },
  listenAudio: {
    en: 'Listen to Audio Brief',
    bm: 'Dengar Ringkasan Audio',
  },
  saveNote: {
    en: 'Save to Field Notes',
    bm: 'Simpan ke Nota Lapangan',
  },
  savedNote: {
    en: 'Saved to Notes',
    bm: 'Disimpan ke Nota',
  },
  sharePoster: {
    en: 'Share Poster',
    bm: 'Kongsi Poster',
  },
  compassLabel: {
    en: 'One-Line Compass',
    bm: 'Kompas Satu Baris',
  },
  jumpNavLabel: {
    en: 'Jump to section',
    bm: 'Lompat ke bahagian',
  },
  whatItIsHeading: {
    en: 'Understanding It Clearly',
    bm: 'Memahaminya Dengan Jelas',
  },
  subtypesHeading: {
    en: 'Presentations & Spectrum',
    bm: 'Bentuk & Spektrum',
  },
  brainHeading: {
    en: 'Brain & Nervous System',
    bm: 'Otak & Sistem Saraf',
  },
  strengthsHeading: {
    en: 'Hidden Strengths to Nurture',
    bm: 'Kekuatan Tersembunyi untuk Dipupuk',
  },
  coOccursLabel: {
    en: 'Common Overlaps & Co-Occurrences',
    bm: 'Pertindihan & Keadaan Bersama yang Lazim',
  },
  earlySignsHeading: {
    en: 'Early Signs by Age',
    bm: 'Tanda Awal Mengikut Umur',
  },
  toolkitHeading: {
    en: 'Daily Home Toolkit',
    bm: 'Alat Praktikal Harian di Rumah',
  },
  scriptsHeading: {
    en: 'Word-for-Word Parent Scripts',
    bm: 'Skrip Ibu Bapa Perkataan demi Perkataan',
  },
  mythsHeading: {
    en: 'Myths vs Reality',
    bm: 'Mitos lwn Realiti',
  },
  mythsSummaryMeta: {
    en: 'myths gently clarified',
    bm: 'mitos diperjelaskan dengan lembut',
  },
  mythLabel: {
    en: 'Common myth',
    bm: 'Mitos lazim',
  },
  realityLabel: {
    en: 'Reality',
    bm: 'Realiti',
  },
  schoolTherapyHeading: {
    en: 'School & Therapy Support (Malaysia Access)',
    bm: 'Sokongan Sekolah & Terapi (Akses Malaysia)',
  },
  schoolTherapyMeta: {
    en: 'support pathways',
    bm: 'laluan sokongan',
  },
  roleLabel: {
    en: 'How it helps',
    bm: 'Bagaimana ia membantu',
  },
  malaysiaAccessLabel: {
    en: 'Access in Malaysia',
    bm: 'Akses di Malaysia',
  },
  rahmahHeading: {
    en: 'Islamic & Prophetic Rahmah Lens',
    bm: 'Lensa Rahmah Islami & Nabawi',
  },
  worshipAdaptationLabel: {
    en: 'Gentle Worship Adaptation',
    bm: 'Penyesuaian Ibadah yang Lembut',
  },
  duaAnchorLabel: {
    en: 'Anchor & Dua',
    bm: 'Pegangan & Doa',
  },
  whenToSeekHeading: {
    en: 'When to Seek Immediate Evaluation',
    bm: 'Bila Perlu Dapatkan Penilaian Segera',
  },
  relatedBooksHeading: {
    en: 'Related Books in the Atlas',
    bm: 'Buku Berkaitan dalam Atlas',
  },
  relatedPlaybooksHeading: {
    en: 'Related Crisis Playbooks',
    bm: 'Panduan Situasi Berkaitan',
  },
  verifiedSourcesHeading: {
    en: 'Clinical & Verified Sources',
    bm: 'Sumber Klinikal & Sahih',
  },
  roadmapHeading: {
    en: '5-Step Malaysia Pathway',
    bm: 'Laluan 5 Langkah Malaysia',
  },
  stepLabel: {
    en: 'Step',
    bm: 'Langkah',
  },
  documentsLabel: {
    en: 'Documents to bring',
    bm: 'Dokumen perlu dibawa',
  },
  benefitsLabel: {
    en: 'Key benefits & notes',
    bm: 'Manfaat utama & nota',
  },
  kadOkuHeading: {
    en: 'Kad OKU: Myths vs Reality',
    bm: 'Kad OKU: Mitos lwn Realiti',
  },
  orgsHeading: {
    en: 'Verified Malaysia Support Organizations',
    bm: 'Organisasi Sokongan Sahih di Malaysia',
  },
  servicesLabel: {
    en: 'Services',
    bm: 'Perkhidmatan',
  },
  accessLabel: {
    en: 'How to access',
    bm: 'Cara akses',
  },
  stigmaHeading: {
    en: 'Family & Community Stigma Response Scripts',
    bm: 'Skrip Menjawab Stigma Keluarga & Masyarakat',
  },
  burnoutHeading: {
    en: 'Parent Burnout Shield',
    bm: 'Perisai Kelesuan Ibu Bapa',
  },
  microHabitLabel: {
    en: 'Daily micro-habit',
    bm: 'Tabiat mikro harian',
  },
  videoHeading: {
    en: 'Curated Video Guides',
    bm: 'Panduan Video Pilihan',
  },
  videoSubtitle: {
    en: 'Selected across brain science, daily practice, and compassionate Islamic wisdom.',
    bm: 'Dipilih merentas sains otak, amalan harian, dan hikmah Islami yang penuh kasih.',
  },
};

function getPillarBorderVar(idx: number): string {
  if (idx % 3 === 0) return 'var(--pillar-science)';
  if (idx % 3 === 1) return 'var(--pillar-practice)';
  return 'var(--pillar-islamic)';
}

function buildConditionAudioTrack(
  condition: SpecialNeedsConditionGuide
): AudioTrack {
  const firstScript = condition.parentScripts[0];
  return {
    id: `special-needs-${condition.id}`,
    title: condition.title,
    subtitle: condition.subtitle,
    sourceBookNumber: condition.relatedBookNumbers[0],
    segments: [
      {
        heading: PAGE_COPY.compassLabel,
        text: condition.oneLineCompass,
      },
      {
        heading: PAGE_COPY.whatItIsHeading,
        text: condition.whatItIs,
      },
      {
        heading: PAGE_COPY.brainHeading,
        text: condition.brainAndNervousSystem,
      },
      ...(firstScript
        ? [
            {
              heading: PAGE_COPY.scriptsHeading,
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

export function SpecialNeedsPage({
  lang,
  profile,
  booksByNumber,
  playbooks,
  activeSubpage,
  onSubpageChange,
  onSelectBook,
  onSelectPlaybook,
  onSaveNote,
  onPlayAudio,
  onSharePoster,
}: {
  lang: Lang;
  profile: FamilyProfile;
  booksByNumber: Map<number, BookEntry>;
  playbooks: CrisisPlaybook[];
  activeSubpage: SpecialNeedsSubpage;
  onSubpageChange: (subpage: SpecialNeedsSubpage) => void;
  onSelectBook: (bookNumber: number) => void;
  onSelectPlaybook: (playbookId: string) => void;
  onSaveNote: (title: string, body: string, bookNumber?: number) => void;
  onPlayAudio: (track: AudioTrack) => void;
  onSharePoster: (payload: SharePosterPayload) => void;
}) {
  const [savedSubpage, setSavedSubpage] = useState<string | null>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    setSavedSubpage(null);
  }, [activeSubpage]);

  const tabs = useMemo<{ id: SpecialNeedsSubpage; label: string }[]>(() => {
    return [
      { id: 'overview', label: t(PAGE_COPY.overviewTab, lang) },
      ...SPECIAL_NEEDS_CONDITIONS.map((cond) => ({
        id: cond.id as SpecialNeedsSubpage,
        label: t(cond.shortLabel, lang),
      })),
      { id: 'malaysia-pathway', label: t(PAGE_COPY.malaysiaTab, lang) },
    ];
  }, [lang]);

  const playbooksById = useMemo(() => {
    const map = new Map<string, CrisisPlaybook>();
    for (const pb of playbooks) {
      map.set(pb.id, pb);
    }
    return map;
  }, [playbooks]);

  const handleSelectSubpage = (subpage: SpecialNeedsSubpage) => {
    onSubpageChange(subpage);
    if (typeof window !== 'undefined' && topRef.current) {
      const rect = topRef.current.getBoundingClientRect();
      if (rect.top < 0) {
        const prefersReduced = window.matchMedia?.(
          '(prefers-reduced-motion: reduce)'
        ).matches;
        topRef.current.scrollIntoView({
          behavior: prefersReduced ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    }
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let targetIndex = -1;
    if (event.key === 'ArrowRight') {
      targetIndex = (index + 1) % tabs.length;
    } else if (event.key === 'ArrowLeft') {
      targetIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (event.key === 'Home') {
      targetIndex = 0;
    } else if (event.key === 'End') {
      targetIndex = tabs.length - 1;
    }

    if (targetIndex >= 0) {
      event.preventDefault();
      const targetTab = tabs[targetIndex];
      tabRefs.current[targetIndex]?.focus();
      if (targetTab) {
        handleSelectSubpage(targetTab.id);
      }
    }
  };

  const activeCondition =
    activeSubpage !== 'overview' && activeSubpage !== 'malaysia-pathway'
      ? getSpecialNeedsCondition(activeSubpage)
      : null;

  const handleSaveConditionNote = (condition: SpecialNeedsConditionGuide) => {
    const body = [
      t(condition.oneLineCompass, lang),
      '',
      `${t(PAGE_COPY.brainHeading, lang)}: ${t(condition.brainAndNervousSystem, lang)}`,
      ...(condition.parentScripts[0]
        ? [
            '',
            `${t(condition.parentScripts[0].situation, lang)}: ${t(
              condition.parentScripts[0].trySaying,
              lang
            )}`,
          ]
        : []),
    ].join('\n');

    onSaveNote(t(condition.title, lang), body, condition.relatedBookNumbers[0]);
    setSavedSubpage(condition.id);
  };

  const renderConditionView = (condition: SpecialNeedsConditionGuide) => {
    const isSaved = savedSubpage === condition.id;
    const relatedPlaybooks = condition.relatedPlaybookIds
      .map((id) => playbooksById.get(id))
      .filter((pb): pb is CrisisPlaybook => Boolean(pb));

    const jumpLinks: { href: string; label: BilingualText }[] = [
      { href: '#sn-understand', label: PAGE_COPY.whatItIsHeading },
      { href: '#sn-signs', label: PAGE_COPY.earlySignsHeading },
      { href: '#sn-toolkit', label: PAGE_COPY.toolkitHeading },
      { href: '#sn-scripts', label: PAGE_COPY.scriptsHeading },
      { href: '#sn-myths', label: PAGE_COPY.mythsHeading },
      { href: '#sn-support', label: PAGE_COPY.schoolTherapyHeading },
      { href: '#sn-rahmah', label: PAGE_COPY.rahmahHeading },
      { href: '#sn-seek', label: PAGE_COPY.whenToSeekHeading },
    ];

    return (
      <article className="mt-8 space-y-10 min-w-0">
        <div>
          <button
            type="button"
            onClick={() => handleSelectSubpage('overview')}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--accent-primary)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t(PAGE_COPY.backToOverview, lang)}</span>
          </button>

          <p className="mt-3 text-sm font-semibold text-[var(--pillar-science)]">
            {t(condition.shortLabel, lang)}
          </p>
          <h2 className="mt-1 font-display text-3xl font-semibold leading-tight text-[var(--ink-primary)] sm:text-4xl">
            {t(condition.title, lang)}
          </h2>
          <p className="mt-2 max-w-3xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            {t(condition.subtitle, lang)}
          </p>

          <div className="mt-5 max-w-3xl border-l-[3px] border-[var(--accent-primary)] bg-[var(--bg-recess)] p-5 rounded-r-lg">
            <p className="text-xs font-semibold text-[var(--accent-primary)]">
              {t(PAGE_COPY.compassLabel, lang)}
            </p>
            <p className="mt-1.5 font-display text-xl font-medium leading-snug text-[var(--ink-primary)]">
              {t(condition.oneLineCompass, lang)}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onPlayAudio(buildConditionAudioTrack(condition))}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90"
            >
              <Headphones className="h-4 w-4" aria-hidden="true" />
              <span>{t(PAGE_COPY.listenAudio, lang)}</span>
            </button>

            <button
              type="button"
              onClick={() => handleSaveConditionNote(condition)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-2 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
            >
              {isSaved ? (
                <Check
                  className="h-4 w-4 text-[var(--pillar-islamic)]"
                  aria-hidden="true"
                />
              ) : (
                <Bookmark className="h-4 w-4" aria-hidden="true" />
              )}
              <span>
                {isSaved
                  ? t(PAGE_COPY.savedNote, lang)
                  : t(PAGE_COPY.saveNote, lang)}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onSharePoster(buildSpecialNeedsPoster(condition))}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-2 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
            >
              <Share2 className="h-4 w-4" aria-hidden="true" />
              <span>{t(PAGE_COPY.sharePoster, lang)}</span>
            </button>
          </div>

          <nav
            aria-label={t(PAGE_COPY.jumpNavLabel, lang)}
            className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-y border-[var(--border-hairline)] py-3 text-sm"
          >
            {jumpLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-medium text-[var(--ink-secondary)] hover:text-[var(--accent-primary)] hover:underline underline-offset-4"
              >
                {t(link.label, lang)}
              </a>
            ))}
          </nav>
        </div>

        <section id="sn-understand" className="scroll-mt-20 space-y-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="min-w-0">
              <h3 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                {t(PAGE_COPY.whatItIsHeading, lang)}
              </h3>
              <p className="mt-3 prose-measure text-base leading-relaxed text-[var(--ink-secondary)]">
                {t(condition.whatItIs, lang)}
              </p>
            </div>

            <div className="min-w-0 border-t-2 border-t-[var(--pillar-science)] bg-[var(--bg-elevated)] p-6 rounded-b-lg">
              <h3 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                {t(PAGE_COPY.brainHeading, lang)}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                {t(condition.brainAndNervousSystem, lang)}
              </p>
            </div>
          </div>

          {condition.subtypesOrSpectrum.length > 0 && (
            <div className="border-t border-[var(--border-hairline)] pt-8">
              <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                {t(PAGE_COPY.subtypesHeading, lang)}
              </h3>
              <div className="mt-4 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                {condition.subtypesOrSpectrum.map((sub, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 gap-2 py-4 md:grid-cols-[minmax(0,240px)_minmax(0,1fr)] md:gap-6"
                  >
                    <p className="min-w-0 font-display text-lg font-semibold text-[var(--ink-primary)]">
                      {t(sub.name, lang)}
                    </p>
                    <p className="min-w-0 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                      {t(sub.detail, lang)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="min-w-0 rounded-lg bg-[var(--bg-recess)] p-6">
              <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                {t(PAGE_COPY.strengthsHeading, lang)}
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                {condition.hiddenStrengths.map((strength, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--pillar-islamic)]"
                    />
                    <span>{t(strength, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0 border-l-2 border-[var(--pillar-practice)] pl-5 flex flex-col justify-center">
              <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                {t(PAGE_COPY.coOccursLabel, lang)}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                {t(condition.commonCoOccurrences, lang)}
              </p>
            </div>
          </div>
        </section>

        <section
          id="sn-signs"
          className="scroll-mt-20 border-t border-[var(--border-hairline)] pt-10"
        >
          <h3 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
            {t(PAGE_COPY.earlySignsHeading, lang)}
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
            {condition.earlySignsByAge.map((band, idx) => (
              <div
                key={idx}
                className="min-w-0 border-t border-[var(--border-strong)] pt-4"
              >
                <p className="font-display text-lg font-semibold text-[var(--ink-primary)] tabular-nums">
                  {t(band.ageBand, lang)}
                </p>
                <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {band.signs.map((sign, sIdx) => (
                    <li key={sIdx} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                      />
                      <span>{t(sign, lang)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section
          id="sn-toolkit"
          className="scroll-mt-20 border-t border-[var(--border-hairline)] pt-10"
        >
          <h3 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
            {t(PAGE_COPY.toolkitHeading, lang)}
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
            {condition.dailyHomeToolkit.map((group, idx) => (
              <div
                key={idx}
                className="min-w-0 rounded-lg bg-[var(--bg-elevated)] border-t-[3px] p-5"
                style={{ borderTopColor: getPillarBorderVar(idx) }}
              >
                <h4 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                  {t(group.title, lang)}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {t(group.summary, lang)}
                </p>
                <ol className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--ink-primary)]">
                  {group.steps.map((step, sIdx) => (
                    <li key={sIdx} className="flex items-start gap-2.5">
                      <span className="mt-0.5 text-xs font-semibold text-[var(--accent-primary)] tabular-nums shrink-0">
                        {sIdx + 1}.
                      </span>
                      <span className="text-[var(--ink-secondary)]">
                        {t(step, lang)}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>

        <section
          id="sn-scripts"
          className="scroll-mt-20 border-t border-[var(--border-hairline)] pt-10"
        >
          <h3 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
            {t(PAGE_COPY.scriptsHeading, lang)}
          </h3>
          <div className="mt-5 space-y-4">
            {condition.parentScripts.map((script, idx) => (
              <ScriptPair key={idx} script={script} lang={lang} />
            ))}
          </div>
        </section>

        <section
          id="sn-myths"
          className="scroll-mt-20 border-t border-[var(--border-hairline)] pt-8"
        >
          <details className="group rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-hairline)]">
            <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-display text-xl font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-recess)] rounded-lg">
              <div className="min-w-0">
                <span>{t(PAGE_COPY.mythsHeading, lang)}</span>
                <span className="ml-3 font-sans text-sm font-normal text-[var(--ink-muted)] tabular-nums">
                  ({condition.mythsVsReality.length}{' '}
                  {t(PAGE_COPY.mythsSummaryMeta, lang)})
                </span>
              </div>
              <ChevronDown
                className="h-5 w-5 shrink-0 text-[var(--ink-muted)] transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <div className="divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)] px-5">
              {condition.mythsVsReality.map((item, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 gap-4 py-5 md:grid-cols-2 md:gap-6"
                >
                  <div className="min-w-0 border-l-2 border-[var(--border-strong)] pl-3.5">
                    <p className="text-xs font-semibold text-[var(--ink-muted)]">
                      {t(PAGE_COPY.mythLabel, lang)}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {t(item.myth, lang)}
                    </p>
                  </div>
                  <div className="min-w-0 border-l-2 border-[var(--pillar-science)] pl-3.5">
                    <p className="text-xs font-semibold text-[var(--pillar-science)]">
                      {t(PAGE_COPY.realityLabel, lang)}
                    </p>
                    <p className="mt-1 text-sm font-medium leading-relaxed text-[var(--ink-primary)]">
                      {t(item.reality, lang)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </details>
        </section>

        <section id="sn-support" className="scroll-mt-20">
          <details className="group rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-hairline)]">
            <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-display text-xl font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-recess)] rounded-lg">
              <div className="min-w-0">
                <span>{t(PAGE_COPY.schoolTherapyHeading, lang)}</span>
                <span className="ml-3 font-sans text-sm font-normal text-[var(--ink-muted)] tabular-nums">
                  ({condition.schoolAndTherapySupport.length}{' '}
                  {t(PAGE_COPY.schoolTherapyMeta, lang)})
                </span>
              </div>
              <ChevronDown
                className="h-5 w-5 shrink-0 text-[var(--ink-muted)] transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <div className="divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)] px-5">
              {condition.schoolAndTherapySupport.map((item, idx) => (
                <div key={idx} className="py-5 space-y-2.5">
                  <p className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                    {t(item.therapyOrSupport, lang)}
                  </p>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[var(--ink-muted)]">
                        {t(PAGE_COPY.roleLabel, lang)}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {t(item.role, lang)}
                      </p>
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[var(--accent-primary)]">
                        {t(PAGE_COPY.malaysiaAccessLabel, lang)}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--ink-primary)]">
                        {t(item.malaysiaAccess, lang)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              <div className="py-4">
                <button
                  type="button"
                  onClick={() => handleSelectSubpage('malaysia-pathway')}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:underline underline-offset-4"
                >
                  <span>{t(PAGE_COPY.pathwayBannerCta, lang)}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </details>
        </section>

        <section
          id="sn-rahmah"
          className="scroll-mt-20 rounded-lg border-t-[3px] border-t-[var(--pillar-islamic)] bg-[var(--bg-recess)] p-6 space-y-5"
        >
          <div className="flex items-center gap-2.5">
            <HeartHandshake
              className="h-5 w-5 text-[var(--pillar-islamic)] shrink-0"
              aria-hidden="true"
            />
            <h3 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
              {t(PAGE_COPY.rahmahHeading, lang)}
            </h3>
          </div>
          <p className="prose-measure text-base leading-relaxed text-[var(--ink-primary)]">
            {t(condition.islamicAndRahmahLens.principle, lang)}
          </p>
          <div className="grid grid-cols-1 gap-5 border-t border-[var(--border-hairline)] pt-5 md:grid-cols-2">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[var(--pillar-islamic)]">
                {t(PAGE_COPY.worshipAdaptationLabel, lang)}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {t(condition.islamicAndRahmahLens.worshipAdaptation, lang)}
              </p>
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[var(--pillar-islamic)]">
                {t(PAGE_COPY.duaAnchorLabel, lang)}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {t(condition.islamicAndRahmahLens.duaOrAnchor, lang)}
              </p>
            </div>
          </div>
        </section>

        <section
          id="sn-seek"
          className="scroll-mt-20 rounded-lg border-t-[3px] border-t-[var(--accent-primary)] bg-[var(--bg-elevated)] p-6"
        >
          <div className="flex items-center gap-2.5">
            <AlertCircle
              className="h-5 w-5 text-[var(--accent-primary)] shrink-0"
              aria-hidden="true"
            />
            <h3 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
              {t(PAGE_COPY.whenToSeekHeading, lang)}
            </h3>
          </div>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--ink-primary)] sm:text-base">
            {condition.whenToSeekImmediateEvaluation.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                />
                <span>{t(item, lang)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-t border-[var(--border-hairline)] pt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="min-w-0">
            <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
              {t(PAGE_COPY.relatedBooksHeading, lang)}
            </h3>
            <BookCitationLinks
              bookNumbers={condition.relatedBookNumbers}
              booksByNumber={booksByNumber}
              lang={lang}
              onSelectBook={onSelectBook}
            />
          </div>

          {relatedPlaybooks.length > 0 && (
            <div className="min-w-0">
              <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                {t(PAGE_COPY.relatedPlaybooksHeading, lang)}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {relatedPlaybooks.map((pb) => (
                  <button
                    key={pb.id}
                    type="button"
                    onClick={() => onSelectPlaybook(pb.id)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                  >
                    <span>{t(pb.title, lang)}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>

        <CuratedVideoSection
          videos={SPECIAL_NEEDS_VIDEOS[condition.id] ?? []}
          contextKey={`special-needs-${condition.id}`}
          lang={lang}
          traditionLens={profile.traditionLens}
          booksByNumber={booksByNumber}
          onSelectBook={onSelectBook}
          heading={PAGE_COPY.videoHeading}
          subtitle={PAGE_COPY.videoSubtitle}
        />

        {condition.verifiedSources.length > 0 && (
          <section className="border-t border-[var(--border-hairline)] pt-6">
            <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
              {t(PAGE_COPY.verifiedSourcesHeading, lang)}
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-sm text-[var(--ink-muted)]">
              {condition.verifiedSources.map((src, idx) => (
                <li key={idx}>{src}</li>
              ))}
            </ul>
          </section>
        )}
      </article>
    );
  };

  const renderMalaysiaPathwayView = () => (
    <article className="mt-8 space-y-12 min-w-0">
      <div>
        <button
          type="button"
          onClick={() => handleSelectSubpage('overview')}
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--accent-primary)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t(PAGE_COPY.backToOverview, lang)}</span>
        </button>

        <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-[var(--ink-primary)] sm:text-4xl">
          {t(MALAYSIA_PATHWAY.title, lang)}
        </h2>
        <p className="mt-2 max-w-3xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
          {t(MALAYSIA_PATHWAY.subtitle, lang)}
        </p>
        <p className="mt-4 prose-measure text-base leading-relaxed text-[var(--ink-primary)]">
          {t(MALAYSIA_PATHWAY.intro, lang)}
        </p>
        <p className="mt-4 max-w-3xl border-l-2 border-[var(--pillar-science)] pl-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
          {t(MALAYSIA_PATHWAY.clinicalDisclaimer, lang)}
        </p>
      </div>

      <section aria-labelledby="malaysia-roadmap-heading">
        <h3
          id="malaysia-roadmap-heading"
          className="font-display text-2xl font-semibold text-[var(--ink-primary)]"
        >
          {t(PAGE_COPY.roadmapHeading, lang)}
        </h3>
        <ol className="mt-6 space-y-6">
          {MALAYSIA_PATHWAY.steps.map((step) => (
            <li
              key={step.stepNumber}
              className="border-l-[3px] border-[var(--accent-primary)] bg-[var(--bg-elevated)] p-5 sm:p-6 rounded-r-lg"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm font-semibold text-[var(--accent-primary)] tabular-nums">
                  {t(PAGE_COPY.stepLabel, lang)} {step.stepNumber}
                </p>
                <span className="text-sm font-semibold text-[var(--ink-muted)]">
                  {step.agency}
                </span>
              </div>
              <h4 className="mt-1 font-display text-xl font-semibold text-[var(--ink-primary)] sm:text-2xl">
                {t(step.title, lang)}
              </h4>
              <p className="mt-2.5 prose-measure text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                {t(step.whatHappens, lang)}
              </p>
              <div className="mt-5 grid grid-cols-1 gap-6 border-t border-[var(--border-hairline)] pt-4 md:grid-cols-2">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[var(--ink-primary)]">
                    {t(PAGE_COPY.documentsLabel, lang)}
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {step.documentsToBring.map((doc, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--border-strong)]"
                        />
                        <span>{t(doc, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[var(--pillar-islamic)]">
                    {t(PAGE_COPY.benefitsLabel, lang)}
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {step.keyBenefitsOrNotes.map((note, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--pillar-islamic)]"
                        />
                        <span>{t(note, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-[var(--border-hairline)] pt-10">
        <h3 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
          {t(PAGE_COPY.kadOkuHeading, lang)}
        </h3>
        <div className="mt-5 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          {MALAYSIA_PATHWAY.kadOkuMyths.map((item, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 gap-4 py-5 md:grid-cols-2 md:gap-6"
            >
              <div className="min-w-0 border-l-2 border-[var(--border-strong)] pl-3.5">
                <p className="text-xs font-semibold text-[var(--ink-muted)]">
                  {t(PAGE_COPY.mythLabel, lang)}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {t(item.myth, lang)}
                </p>
              </div>
              <div className="min-w-0 border-l-2 border-[var(--pillar-science)] pl-3.5">
                <p className="text-xs font-semibold text-[var(--pillar-science)]">
                  {t(PAGE_COPY.realityLabel, lang)}
                </p>
                <p className="mt-1 text-sm font-medium leading-relaxed text-[var(--ink-primary)]">
                  {t(item.reality, lang)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-[var(--border-hairline)] pt-10">
        <h3 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
          {t(PAGE_COPY.orgsHeading, lang)}
        </h3>
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          {MALAYSIA_PATHWAY.supportOrganizations.map((org, idx) => (
            <div
              key={idx}
              className="min-w-0 rounded-lg bg-[var(--bg-elevated)] border-t-2 border-t-[var(--pillar-science)] p-5"
            >
              <h4 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                {org.name}
              </h4>
              <p className="mt-1 text-sm font-medium text-[var(--pillar-science)]">
                {t(org.focus, lang)}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                <span className="font-semibold text-[var(--ink-primary)]">
                  {t(PAGE_COPY.servicesLabel, lang)}:{' '}
                </span>
                {t(org.services, lang)}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                <span className="font-semibold text-[var(--ink-primary)]">
                  {t(PAGE_COPY.accessLabel, lang)}:{' '}
                </span>
                {t(org.accessNote, lang)}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-[var(--border-hairline)] pt-10">
        <h3 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
          {t(PAGE_COPY.stigmaHeading, lang)}
        </h3>
        <div className="mt-5 space-y-4">
          {MALAYSIA_PATHWAY.stigmaScripts.map((script, idx) => (
            <ScriptPair key={idx} script={script} lang={lang} />
          ))}
        </div>
      </section>

      <section className="border-t border-[var(--border-hairline)] pt-10">
        <h3 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
          {t(PAGE_COPY.burnoutHeading, lang)}
        </h3>
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {MALAYSIA_PATHWAY.parentBurnoutShield.map((pillar, idx) => (
            <div
              key={idx}
              className="flex min-w-0 flex-col justify-between rounded-lg bg-[var(--bg-recess)] p-5"
            >
              <div>
                <h4 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                  {t(pillar.title, lang)}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {t(pillar.detail, lang)}
                </p>
              </div>
              <p className="mt-4 border-t border-[var(--border-hairline)] pt-3 text-sm leading-relaxed text-[var(--ink-primary)]">
                <span className="font-semibold text-[var(--pillar-islamic)]">
                  {t(PAGE_COPY.microHabitLabel, lang)}:{' '}
                </span>
                {t(pillar.dailyMicroHabit, lang)}
              </p>
            </div>
          ))}
        </div>
      </section>

      <DoctorVisitPrepChecklist lang={lang} />

      <section className="border-t border-[var(--border-hairline)] pt-8">
        <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
          {t(PAGE_COPY.relatedBooksHeading, lang)}
        </h3>
        <BookCitationLinks
          bookNumbers={MALAYSIA_PATHWAY.relatedBookNumbers}
          booksByNumber={booksByNumber}
          lang={lang}
          onSelectBook={onSelectBook}
        />
      </section>

      <CuratedVideoSection
        videos={SPECIAL_NEEDS_VIDEOS['malaysia-pathway'] ?? []}
        contextKey="special-needs-malaysia-pathway"
        lang={lang}
        traditionLens={profile.traditionLens}
        booksByNumber={booksByNumber}
        onSelectBook={onSelectBook}
        heading={PAGE_COPY.videoHeading}
        subtitle={PAGE_COPY.videoSubtitle}
      />

      {MALAYSIA_PATHWAY.verifiedSources.length > 0 && (
        <section className="border-t border-[var(--border-hairline)] pt-6">
          <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
            {t(PAGE_COPY.verifiedSourcesHeading, lang)}
          </h3>
          <ul className="mt-2.5 space-y-1.5 text-sm text-[var(--ink-muted)]">
            {MALAYSIA_PATHWAY.verifiedSources.map((src, idx) => (
              <li key={idx}>{src}</li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );

  const renderOverviewView = () => (
    <div className="mt-8 space-y-12 min-w-0">
      <section className="max-w-3xl space-y-4">
        <h2 className="font-display text-3xl font-semibold leading-tight text-[var(--ink-primary)] sm:text-4xl">
          {t(SPECIAL_NEEDS_OVERVIEW.heroTitle, lang)}
        </h2>
        <p className="text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
          {t(SPECIAL_NEEDS_OVERVIEW.heroLead, lang)}
        </p>
        <p className="rounded-r-lg border-l-[3px] border-[var(--pillar-islamic)] bg-[var(--bg-recess)] p-5 font-display text-lg leading-relaxed text-[var(--ink-primary)]">
          {t(SPECIAL_NEEDS_OVERVIEW.compassionAnchor, lang)}
        </p>
        <p className="border-l-2 border-[var(--border-strong)] pl-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
          {t(SPECIAL_NEEDS_OVERVIEW.clinicalDisclaimer, lang)}
        </p>
      </section>

      <section className="border-t border-[var(--border-hairline)] pt-10">
        <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
          {t(PAGE_COPY.pillarsHeading, lang)}
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SPECIAL_NEEDS_OVERVIEW.neurodiversityPillars.map((pillar, idx) => (
            <div
              key={idx}
              className="min-w-0 border-t-[3px] pt-4"
              style={{ borderTopColor: getPillarBorderVar(idx) }}
            >
              <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                {t(pillar.title, lang)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                {t(pillar.detail, lang)}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-[var(--border-hairline)] pt-10">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
            {t(PAGE_COPY.conditionsHeading, lang)}
          </h2>
          <p className="mt-2 text-base leading-relaxed text-[var(--ink-secondary)]">
            {t(PAGE_COPY.conditionsIntro, lang)}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SPECIAL_NEEDS_CONDITIONS.map((cond, idx) => (
            <button
              key={cond.id}
              type="button"
              onClick={() => handleSelectSubpage(cond.id)}
              className="group flex min-w-0 flex-col justify-between rounded-lg border-t-[3px] bg-[var(--bg-elevated)] p-5 text-left hover:bg-[var(--bg-recess)]"
              style={{ borderTopColor: getPillarBorderVar(idx) }}
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[var(--ink-muted)]">
                  {t(cond.shortLabel, lang)}
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold leading-snug text-[var(--ink-primary)]">
                  {t(cond.title, lang)}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {t(cond.oneLineCompass, lang)}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)]">
                <span>{t(PAGE_COPY.readGuide, lang)}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </button>
          ))}
        </div>

        <div className="mt-6 rounded-lg border-l-4 border-[var(--accent-primary)] bg-[var(--accent-soft)] p-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0 max-w-2xl">
            <h3 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
              {t(PAGE_COPY.pathwayBannerTitle, lang)}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              {t(PAGE_COPY.pathwayBannerBody, lang)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleSelectSubpage('malaysia-pathway')}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-md bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90"
          >
            <span>{t(PAGE_COPY.pathwayBannerCta, lang)}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      <section className="border-t border-[var(--border-hairline)] pt-8 max-w-3xl">
        <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
          {t(PAGE_COPY.coOccurrenceHeading, lang)}
        </h2>
        <p className="mt-2.5 text-base leading-relaxed text-[var(--ink-secondary)]">
          {t(SPECIAL_NEEDS_OVERVIEW.coOccurrenceNote, lang)}
        </p>
      </section>

      <ObservationExplorer lang={lang} onSelectSubpage={handleSelectSubpage} />

      <section className="border-t border-[var(--border-hairline)] pt-8">
        <h2 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
          {t(PAGE_COPY.relatedBooksHeading, lang)}
        </h2>
        <BookCitationLinks
          bookNumbers={SPECIAL_NEEDS_OVERVIEW.relatedBookNumbers}
          booksByNumber={booksByNumber}
          lang={lang}
          onSelectBook={onSelectBook}
        />
      </section>

      <CuratedVideoSection
        videos={SPECIAL_NEEDS_VIDEOS.overview ?? []}
        contextKey="special-needs-overview"
        lang={lang}
        traditionLens={profile.traditionLens}
        booksByNumber={booksByNumber}
        onSelectBook={onSelectBook}
        heading={PAGE_COPY.videoHeading}
        subtitle={PAGE_COPY.videoSubtitle}
      />
    </div>
  );

  return (
    <div
      ref={topRef}
      className="mx-auto w-full max-w-6xl min-w-0 px-4 py-8 sm:px-6 sm:py-10"
    >
      <header className="max-w-3xl min-w-0">
        <h1 className="font-display text-3xl font-semibold leading-tight text-[var(--ink-primary)] sm:text-4xl">
          {t(PAGE_COPY.hubTitle, lang)}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
          {t(PAGE_COPY.hubIntro, lang)}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
          {t(PAGE_COPY.reassuranceNote, lang)}
        </p>
      </header>

      <div className="mt-7 min-w-0 overflow-x-auto border-b border-[var(--border-hairline)]">
        <div
          role="tablist"
          aria-label={t(PAGE_COPY.tabsAria, lang)}
          className="flex min-w-max items-center gap-1 pb-px"
        >
          {tabs.map((tab, idx) => {
            const active = activeSubpage === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                aria-selected={active}
                tabIndex={active ? 0 : -1}
                onClick={() => handleSelectSubpage(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`min-h-[44px] shrink-0 whitespace-nowrap border-b-2 px-3.5 py-2.5 text-sm font-medium ${
                  active
                    ? 'border-[var(--accent-primary)] font-semibold text-[var(--ink-primary)]'
                    : 'border-transparent text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {activeSubpage === 'overview' && renderOverviewView()}
      {activeSubpage === 'malaysia-pathway' && renderMalaysiaPathwayView()}
      {activeCondition && renderConditionView(activeCondition)}
    </div>
  );
}
