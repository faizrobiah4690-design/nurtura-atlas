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
  buildMalaysiaPathwayPoster,
  buildSpecialNeedsOverviewPoster,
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
import { SPECIAL_NEEDS_PHOTOS } from '../data/specialNeeds/media';
import { SPECIAL_NEEDS_VIDEOS } from '../data/videos/specialNeedsVideos';
import {
  SPECIAL_NEEDS_SUBTOPIC_META,
  SPECIAL_NEEDS_SUBTOPIC_VIDEOS,
  type SpecialNeedsSubtopicId,
} from '../data/videos/specialNeedsSubtopicVideos';
import { UI_COPY, t } from '../data/uiCopy';
import { CuratedVideoSection } from '../components/CuratedVideoSection';
import { ScriptPair } from '../components/ScriptPair';
import { BookCitationLinks } from '../components/pillarMeta';
import { ObservationExplorer } from '../components/specialNeeds/ObservationExplorer';
import { DoctorVisitPrepChecklist } from '../components/specialNeeds/DoctorVisitPrepChecklist';
import { SpecialNeedsInfographic } from '../components/specialNeeds/SpecialNeedsInfographics';
import { SpecialNeedsShortsRail } from '../components/specialNeeds/SpecialNeedsShortsRail';

const PAGE_COPY = {
  hubTitle: {
    en: 'Special Needs & Neurodiversity Hub',
    bm: 'Pusat Keperluan Khas & Neurodiversiti',
  },
  hubIntro: {
    en: 'Calm, evidence-based guides for raising differently wired children in Malaysia, blending clinical clarity, daily home tools, and prophetic mercy.',
    bm: 'Panduan tenang berasaskan bukti untuk membesarkan anak berbeza pendawaian di Malaysia, menggabungkan kejelasan klinikal, alat harian, dan rahmah Nabawi.',
  },
  reassuranceNote: {
    en: 'Educational guidance only, not medical diagnosis. Seeking support early opens doors rather than limiting your child.',
    bm: 'Panduan pendidikan sahaja, bukan diagnosis perubatan. Sokongan awal membuka peluang, bukan mengehadkan masa depan anak.',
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
  breadcrumbRoot: {
    en: 'Special Needs',
    bm: 'Keperluan Khas',
  },
  tocTitle: {
    en: 'On this guide',
    bm: 'Dalam panduan ini',
  },
  previousGuide: {
    en: 'Previous guide',
    bm: 'Panduan sebelum',
  },
  nextGuide: {
    en: 'Next guide',
    bm: 'Panduan seterusnya',
  },
  returnToOverview: {
    en: 'Back to Overview',
    bm: 'Kembali ke Ringkasan',
  },
  jumpToChecklist: {
    en: 'Jump to Doctor Visit Checklist',
    bm: 'Ke Senarai Semak Doktor',
  },
  jumpToStigma: {
    en: 'Jump to Stigma Scripts',
    bm: 'Ke Skrip Stigma',
  },
  quickLinkChecklist: {
    en: 'Doctor Visit Checklist',
    bm: 'Senarai Semak Doktor',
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
    en: 'Start with the guide that feels closest to home for signs by age, daily tools, scripts, and Malaysia pathways.',
    bm: 'Mula dengan panduan yang paling hampir dengan situasi anak untuk tanda mengikut umur, alat harian, skrip, dan laluan Malaysia.',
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
    en: '5-step guide from Klinik Kesihatan to Kad OKU facts, PPKI/PPI/PERMATA Kurnia, support organisations, stigma scripts, and a printable doctor visit checklist.',
    bm: 'Panduan 5 langkah dari Klinik Kesihatan ke fakta Kad OKU, PPKI/PPI/PERMATA Kurnia, organisasi sokongan, skrip stigma, dan senarai semak doktor boleh cetak.',
  },
  pathwayBannerCta: {
    en: 'Open Malaysia Pathway',
    bm: 'Buka Laluan Malaysia',
  },
  coOccurrenceHeading: {
    en: 'Why Traits Often Overlap',
    bm: 'Mengapa Ciri Sering Bertindih',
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
  tocVisual: { en: 'Visual Guide', bm: 'Panduan Visual' },
  videoTopicTabsAria: { en: 'Choose a video topic', bm: 'Pilih topik video' },
  videoOverviewTab: { en: 'Overview', bm: 'Ringkasan' },
  tocUnderstand: { en: 'Understanding', bm: 'Kefahaman' },
  tocSigns: { en: 'Early Signs', bm: 'Tanda Awal' },
  tocToolkit: { en: 'Home Toolkit', bm: 'Alat Harian' },
  tocScripts: { en: 'Parent Scripts', bm: 'Skrip Ibu Bapa' },
  tocMyths: { en: 'Myths vs Reality', bm: 'Mitos & Realiti' },
  tocSupport: { en: 'School & Therapy', bm: 'Sekolah & Terapi' },
  tocRahmah: { en: 'Rahmah Lens', bm: 'Lensa Rahmah' },
  tocSeek: { en: 'When to Seek Help', bm: 'Penilaian Segera' },
  tocRoadmap: { en: '5-Step Roadmap', bm: 'Peta 5 Langkah' },
  tocKadOku: { en: 'Kad OKU Facts', bm: 'Fakta Kad OKU' },
  tocOrgs: { en: 'Support Orgs', bm: 'Organisasi' },
  tocStigma: { en: 'Stigma Scripts', bm: 'Skrip Stigma' },
  tocBurnout: { en: 'Burnout Shield', bm: 'Perisai Kelesuan' },
  tocChecklist: { en: 'Visit Checklist', bm: 'Senarai Doktor' },
};

type TocItem = {
  id: string;
  label: BilingualText;
};

const CONDITION_TOC_ITEMS: TocItem[] = [
  { id: 'sn-visual', label: PAGE_COPY.tocVisual },
  { id: 'sn-understand', label: PAGE_COPY.tocUnderstand },
  { id: 'sn-signs', label: PAGE_COPY.tocSigns },
  { id: 'sn-toolkit', label: PAGE_COPY.tocToolkit },
  { id: 'sn-scripts', label: PAGE_COPY.tocScripts },
  { id: 'sn-myths', label: PAGE_COPY.tocMyths },
  { id: 'sn-support', label: PAGE_COPY.tocSupport },
  { id: 'sn-rahmah', label: PAGE_COPY.tocRahmah },
  { id: 'sn-seek', label: PAGE_COPY.tocSeek },
];

const MALAYSIA_TOC_ITEMS: TocItem[] = [
  { id: 'malaysia-visual', label: PAGE_COPY.tocVisual },
  { id: 'malaysia-roadmap', label: PAGE_COPY.tocRoadmap },
  { id: 'malaysia-kad-oku', label: PAGE_COPY.tocKadOku },
  { id: 'malaysia-orgs', label: PAGE_COPY.tocOrgs },
  { id: 'malaysia-stigma', label: PAGE_COPY.tocStigma },
  { id: 'malaysia-burnout', label: PAGE_COPY.tocBurnout },
  { id: 'doctor-visit-prep', label: PAGE_COPY.tocChecklist },
];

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
  const [activeSectionId, setActiveSectionId] = useState<string>('');
  const [videoTopicId, setVideoTopicId] = useState<
    'overview' | SpecialNeedsSubtopicId
  >('overview');
  const topRef = useRef<HTMLDivElement>(null);
  const tabScrollRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const isOverview = activeSubpage === 'overview';
  const isMalaysiaPathway = activeSubpage === 'malaysia-pathway';

  const activeTocItems = useMemo<TocItem[]>(() => {
    if (isOverview) return [];
    if (isMalaysiaPathway) return MALAYSIA_TOC_ITEMS;
    return CONDITION_TOC_ITEMS;
  }, [isOverview, isMalaysiaPathway]);

  useEffect(() => {
    setSavedSubpage(null);
    setVideoTopicId('overview');
  }, [activeSubpage]);

  // Keep active tab horizontally visible inside the tab strip without vertical scroll jumps.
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

  useEffect(() => {
    const idx = tabs.findIndex((item) => item.id === activeSubpage);
    const scroller = tabScrollRef.current;
    const activeBtn = idx >= 0 ? tabRefs.current[idx] : null;
    if (!scroller || !activeBtn) return;

    const btnLeft = activeBtn.offsetLeft;
    const btnRight = btnLeft + activeBtn.offsetWidth;
    const viewLeft = scroller.scrollLeft;
    const viewRight = viewLeft + scroller.clientWidth;

    if (btnLeft < viewLeft || btnRight > viewRight - 40) {
      scroller.scrollTo({
        left: Math.max(0, btnLeft - 16),
        behavior: 'auto',
      });
    }
  }, [activeSubpage, tabs]);

  // Scroll-spy for the editorial left TOC rail and mobile quick-jump strip.
  useEffect(() => {
    if (activeTocItems.length === 0) {
      setActiveSectionId('');
      return;
    }

    setActiveSectionId(activeTocItems[0].id);

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    const visibleMap = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleMap.set(entry.target.id, entry.boundingClientRect.top);
          } else {
            visibleMap.delete(entry.target.id);
          }
        }

        if (visibleMap.size > 0) {
          let bestId = '';
          let bestTop = Number.POSITIVE_INFINITY;
          for (const [id, top] of visibleMap.entries()) {
            const dist = Math.abs(top - 104);
            if (dist < bestTop) {
              bestTop = dist;
              bestId = id;
            }
          }
          if (bestId) setActiveSectionId(bestId);
        }
      },
      {
        rootMargin: '-96px 0px -58% 0px',
        threshold: [0, 0.1, 0.5],
      }
    );

    const rafId = window.requestAnimationFrame(() => {
      for (const item of activeTocItems) {
        const el = document.getElementById(item.id);
        if (el) observer.observe(el);
      }
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [activeSubpage, activeTocItems]);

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
    !isOverview && !isMalaysiaPathway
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

  const renderMobileJumpStrip = (items: TocItem[]) => (
    <div className="relative min-w-0 border-y border-[var(--border-hairline)] lg:hidden">
      <nav
        aria-label={t(PAGE_COPY.jumpNavLabel, lang)}
        className="flex overflow-x-auto whitespace-nowrap pr-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => {
          const active = activeSectionId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setActiveSectionId(item.id)}
              className={`inline-flex min-h-[44px] shrink-0 items-center border-b-2 px-3 text-sm transition-colors ${
                active
                  ? 'border-[var(--accent-primary)] font-semibold text-[var(--ink-primary)]'
                  : 'border-transparent font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {t(item.label, lang)}
            </a>
          );
        })}
      </nav>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[var(--bg-canvas)] to-transparent"
      />
    </div>
  );

  const renderDesktopTocRail = (
    items: TocItem[],
    quickAction: 'malaysia-pathway' | 'doctor-visit-prep'
  ) => (
    <aside className="hidden min-w-0 lg:block lg:sticky lg:top-24 lg:self-start">
      <p className="mb-2 pl-3 text-[13px] font-semibold text-[var(--ink-muted)]">
        {t(PAGE_COPY.tocTitle, lang)}
      </p>
      <nav
        aria-label={t(PAGE_COPY.jumpNavLabel, lang)}
        className="flex flex-col"
      >
        {items.map((item) => {
          const active = activeSectionId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setActiveSectionId(item.id)}
              className={`flex min-h-[44px] items-center border-l-2 py-2 pl-3 pr-2 text-sm leading-snug transition-colors ${
                active
                  ? 'border-[var(--accent-primary)] font-semibold text-[var(--ink-primary)]'
                  : 'border-[var(--border-hairline)] font-medium text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {t(item.label, lang)}
            </a>
          );
        })}
      </nav>

      <div className="mt-4 border-t border-[var(--border-hairline)] pt-3 pl-3">
        {quickAction === 'malaysia-pathway' ? (
          <button
            type="button"
            onClick={() => handleSelectSubpage('malaysia-pathway')}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:underline underline-offset-4"
          >
            <span>{t(PAGE_COPY.malaysiaTab, lang)}</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </button>
        ) : (
          <a
            href="#doctor-visit-prep"
            onClick={() => setActiveSectionId('doctor-visit-prep')}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:underline underline-offset-4"
          >
            <span>{t(PAGE_COPY.quickLinkChecklist, lang)}</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        )}
      </div>
    </aside>
  );

  const renderChapterFooter = (currentId: SpecialNeedsSubpage) => {
    const idx = tabs.findIndex((item) => item.id === currentId);
    const prevTab = idx > 0 ? tabs[idx - 1] : null;
    const nextTab = idx >= 0 && idx < tabs.length - 1 ? tabs[idx + 1] : null;

    return (
      <nav
        aria-label={t(PAGE_COPY.tabsAria, lang)}
        className="mt-12 grid grid-cols-1 gap-4 border-t border-[var(--border-hairline)] pt-8 sm:grid-cols-2"
      >
        <div className="min-w-0">
          {prevTab && (
            <button
              type="button"
              onClick={() => handleSelectSubpage(prevTab.id)}
              className="group flex min-h-[64px] w-full flex-col items-start justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-5 py-3.5 text-left transition-colors hover:border-[var(--accent-primary)] hover:bg-[var(--bg-recess)]"
            >
              <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--ink-muted)]">
                <ArrowLeft
                  className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
                <span>{t(PAGE_COPY.previousGuide, lang)}</span>
              </span>
              <span className="mt-1 font-display text-lg font-semibold leading-snug text-[var(--ink-primary)]">
                {prevTab.label}
              </span>
            </button>
          )}
        </div>

        <div className="min-w-0">
          {nextTab ? (
            <button
              type="button"
              onClick={() => handleSelectSubpage(nextTab.id)}
              className="group flex min-h-[64px] w-full flex-col items-end justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-5 py-3.5 text-right transition-colors hover:border-[var(--accent-primary)] hover:bg-[var(--bg-recess)]"
            >
              <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--ink-muted)]">
                <span>{t(PAGE_COPY.nextGuide, lang)}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
              <span className="mt-1 font-display text-lg font-semibold leading-snug text-[var(--ink-primary)]">
                {nextTab.label}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleSelectSubpage('overview')}
              className="group flex min-h-[64px] w-full flex-col items-end justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-5 py-3.5 text-right transition-colors hover:border-[var(--accent-primary)] hover:bg-[var(--bg-recess)]"
            >
              <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--ink-muted)]">
                <span>{t(PAGE_COPY.returnToOverview, lang)}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
              <span className="mt-1 font-display text-lg font-semibold leading-snug text-[var(--ink-primary)]">
                {t(PAGE_COPY.overviewTab, lang)}
              </span>
            </button>
          )}
        </div>
      </nav>
    );
  };

  const renderSubpageVideoSection = (
    subpage: Exclude<SpecialNeedsSubpage, 'overview'>
  ) => {
    const matchingSubtopics = SPECIAL_NEEDS_SUBTOPIC_META.filter(
      (meta) => meta.parentSubpage === subpage
    );
    const activeSubtopicMeta =
      videoTopicId === 'overview'
        ? null
        : matchingSubtopics.find((meta) => meta.id === videoTopicId) ?? null;
    const activeVideos = activeSubtopicMeta
      ? SPECIAL_NEEDS_SUBTOPIC_VIDEOS[activeSubtopicMeta.id]
      : SPECIAL_NEEDS_VIDEOS[subpage] ?? [];
    const effectiveTopicId = activeSubtopicMeta ? activeSubtopicMeta.id : 'overview';

    return (
      <section className="space-y-4">
        {matchingSubtopics.length > 0 && (
          <div className="space-y-2.5 border-b border-[var(--border-hairline)] pb-3">
            <div
              role="tablist"
              aria-label={t(PAGE_COPY.videoTopicTabsAria, lang)}
              className="flex flex-wrap gap-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={effectiveTopicId === 'overview'}
                data-sn-video-topic="overview"
                onClick={() => setVideoTopicId('overview')}
                className={`min-h-[44px] rounded-md border px-3.5 py-2 text-sm font-medium transition-colors ${
                  effectiveTopicId === 'overview'
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] font-semibold text-[var(--ink-primary)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {t(PAGE_COPY.videoOverviewTab, lang)}
              </button>
              {matchingSubtopics.map((meta) => {
                const selected = effectiveTopicId === meta.id;
                return (
                  <button
                    key={meta.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    data-sn-video-topic={meta.id}
                    onClick={() => setVideoTopicId(meta.id)}
                    className={`min-h-[44px] rounded-md border px-3.5 py-2 text-left text-sm font-medium transition-colors ${
                      selected
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] font-semibold text-[var(--ink-primary)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {t(meta.label, lang)}
                  </button>
                );
              })}
            </div>
            {activeSubtopicMeta && (
              <p className="max-w-3xl text-sm leading-relaxed text-[var(--ink-secondary)]">
                {t(activeSubtopicMeta.description, lang)}
              </p>
            )}
          </div>
        )}

        <CuratedVideoSection
          videos={activeVideos}
          contextKey={`special-needs-${subpage}-${effectiveTopicId}`}
          lang={lang}
          traditionLens={profile.traditionLens}
          booksByNumber={booksByNumber}
          onSelectBook={onSelectBook}
          heading={PAGE_COPY.videoHeading}
          subtitle={PAGE_COPY.videoSubtitle}
        />
      </section>
    );
  };

  const renderConditionView = (condition: SpecialNeedsConditionGuide) => {
    const isSaved = savedSubpage === condition.id;
    const conditionPhoto = SPECIAL_NEEDS_PHOTOS[condition.id];
    const relatedPlaybooks = condition.relatedPlaybookIds
      .map((id) => playbooksById.get(id))
      .filter((pb): pb is CrisisPlaybook => Boolean(pb));

    return (
      <article className="mt-2 min-w-0 sm:mt-4">
        <header className="grid min-w-0 grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(280px,380px)] lg:items-center lg:gap-8">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-sm text-[var(--ink-muted)]">
              <button
                type="button"
                onClick={() => handleSelectSubpage('overview')}
                className="inline-flex min-h-[44px] items-center gap-1 font-medium text-[var(--ink-secondary)] hover:text-[var(--accent-primary)]"
              >
                <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{t(PAGE_COPY.breadcrumbRoot, lang)}</span>
              </button>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-[var(--pillar-science)]">
                {t(condition.shortLabel, lang)}
              </span>
            </div>

            <h1 className="font-display text-[26px] font-semibold leading-tight text-[var(--ink-primary)] sm:text-4xl">
              {t(condition.title, lang)}
            </h1>
            <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              {t(condition.subtitle, lang)}
            </p>

            <div className="mt-3.5 max-w-3xl rounded-r-lg border-l-[3px] border-[var(--accent-primary)] bg-[var(--bg-recess)] p-3.5 sm:mt-5 sm:p-5">
              <p className="text-[13px] font-semibold text-[var(--accent-primary)]">
                {t(PAGE_COPY.compassLabel, lang)}
              </p>
              <p className="mt-1 font-display text-lg font-medium leading-snug text-[var(--ink-primary)] sm:text-xl">
                {t(condition.oneLineCompass, lang)}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-5 sm:gap-2.5">
              <button
                type="button"
                onClick={() => onPlayAudio(buildConditionAudioTrack(condition))}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90"
              >
                <Headphones className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t(PAGE_COPY.listenAudio, lang)}</span>
              </button>

              <button
                type="button"
                onClick={() => handleSaveConditionNote(condition)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
              >
                {isSaved ? (
                  <Check
                    className="h-4 w-4 shrink-0 text-[var(--pillar-islamic)]"
                    aria-hidden="true"
                  />
                ) : (
                  <Bookmark className="h-4 w-4 shrink-0" aria-hidden="true" />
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
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
              >
                <Share2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t(PAGE_COPY.sharePoster, lang)}</span>
              </button>
            </div>
          </div>

          <div className="min-w-0 overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-recess)]">
            <img
              src={conditionPhoto.src}
              alt={t(conditionPhoto.alt, lang)}
              className="aspect-[16/9] max-h-[240px] w-full object-cover sm:max-h-[260px]"
            />
          </div>
        </header>

        <div className="mt-5 lg:hidden">
          {renderMobileJumpStrip(CONDITION_TOC_ITEMS)}
        </div>

        <div className="mt-7 grid grid-cols-1 gap-8 lg:mt-10 lg:grid-cols-[minmax(0,220px)_minmax(0,1fr)] lg:gap-10">
          {renderDesktopTocRail(CONDITION_TOC_ITEMS, 'malaysia-pathway')}

          <div className="min-w-0 space-y-10">
            <SpecialNeedsInfographic
              subpage={condition.id}
              lang={lang}
              onSelectSubpage={handleSelectSubpage}
            />

            <section id="sn-understand" className="scroll-mt-24 space-y-8">
              <div className="grid grid-cols-1 gap-8 xl:grid-cols-2">
                <div className="min-w-0">
                  <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                    {t(PAGE_COPY.whatItIsHeading, lang)}
                  </h2>
                  <p className="mt-3 prose-measure text-base leading-relaxed text-[var(--ink-secondary)]">
                    {t(condition.whatItIs, lang)}
                  </p>
                </div>

                <div className="min-w-0 rounded-b-lg border-t-2 border-t-[var(--pillar-science)] bg-[var(--bg-elevated)] p-6">
                  <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                    {t(PAGE_COPY.brainHeading, lang)}
                  </h2>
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
                        className="grid grid-cols-1 gap-2 py-4 md:grid-cols-[minmax(0,220px)_minmax(0,1fr)] md:gap-6"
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

              <div className="grid grid-cols-1 gap-8 xl:grid-cols-2">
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

                <div className="flex min-w-0 flex-col justify-center border-l-2 border-[var(--pillar-practice)] pl-5">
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
              className="scroll-mt-24 border-t border-[var(--border-hairline)] pt-10"
            >
              <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                {t(PAGE_COPY.earlySignsHeading, lang)}
              </h2>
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
              className="scroll-mt-24 border-t border-[var(--border-hairline)] pt-10"
            >
              <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                {t(PAGE_COPY.toolkitHeading, lang)}
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
                {condition.dailyHomeToolkit.map((group, idx) => (
                  <div
                    key={idx}
                    className="min-w-0 rounded-lg border-t-[3px] bg-[var(--bg-elevated)] p-5"
                    style={{ borderTopColor: getPillarBorderVar(idx) }}
                  >
                    <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                      {t(group.title, lang)}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {t(group.summary, lang)}
                    </p>
                    <ol className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--ink-primary)]">
                      {group.steps.map((step, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-2.5">
                          <span className="mt-0.5 shrink-0 text-[13px] font-semibold text-[var(--accent-primary)] tabular-nums">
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
              className="scroll-mt-24 border-t border-[var(--border-hairline)] pt-10"
            >
              <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                {t(PAGE_COPY.scriptsHeading, lang)}
              </h2>
              <div className="mt-5 space-y-4">
                {condition.parentScripts.map((script, idx) => (
                  <ScriptPair key={idx} script={script} lang={lang} />
                ))}
              </div>
            </section>

            <section
              id="sn-myths"
              className="scroll-mt-24 border-t border-[var(--border-hairline)] pt-8"
            >
              <details
                open
                className="group rounded-lg bg-[var(--bg-elevated)]"
              >
                <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 rounded-t-lg border-b border-[var(--border-hairline)] px-5 py-4 font-display text-2xl font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-recess)]">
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
                <div className="divide-y divide-[var(--border-hairline)] px-5">
                  {condition.mythsVsReality.map((item, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-1 gap-4 py-5 md:grid-cols-2 md:gap-6"
                    >
                      <div className="min-w-0 border-l-2 border-[var(--border-strong)] pl-3.5">
                        <p className="text-[13px] font-semibold text-[var(--ink-muted)]">
                          {t(PAGE_COPY.mythLabel, lang)}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                          {t(item.myth, lang)}
                        </p>
                      </div>
                      <div className="min-w-0 border-l-2 border-[var(--pillar-science)] pl-3.5">
                        <p className="text-[13px] font-semibold text-[var(--pillar-science)]">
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

            <section id="sn-support" className="scroll-mt-24">
              <details
                open
                className="group rounded-lg bg-[var(--bg-elevated)]"
              >
                <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 rounded-t-lg border-b border-[var(--border-hairline)] px-5 py-4 font-display text-2xl font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-recess)]">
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
                <div className="divide-y divide-[var(--border-hairline)] px-5">
                  {condition.schoolAndTherapySupport.map((item, idx) => (
                    <div key={idx} className="space-y-2.5 py-5">
                      <p className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                        {t(item.therapyOrSupport, lang)}
                      </p>
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="min-w-0">
                          <p className="text-[13px] font-semibold text-[var(--ink-muted)]">
                            {t(PAGE_COPY.roleLabel, lang)}
                          </p>
                          <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                            {t(item.role, lang)}
                          </p>
                        </div>
                        <div className="min-w-0">
                          <p className="text-[13px] font-semibold text-[var(--accent-primary)]">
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
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </details>
            </section>

            <section
              id="sn-rahmah"
              className="scroll-mt-24 space-y-5 rounded-lg border-t-[3px] border-t-[var(--pillar-islamic)] bg-[var(--bg-recess)] p-6"
            >
              <div className="flex items-center gap-2.5">
                <HeartHandshake
                  className="h-5 w-5 shrink-0 text-[var(--pillar-islamic)]"
                  aria-hidden="true"
                />
                <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                  {t(PAGE_COPY.rahmahHeading, lang)}
                </h2>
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
              className="scroll-mt-24 rounded-lg border-t-[3px] border-t-[var(--accent-primary)] bg-[var(--bg-elevated)] p-6"
            >
              <div className="flex items-center gap-2.5">
                <AlertCircle
                  className="h-5 w-5 shrink-0 text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                  {t(PAGE_COPY.whenToSeekHeading, lang)}
                </h2>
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

            <section className="grid grid-cols-1 gap-8 border-t border-[var(--border-hairline)] pt-8 md:grid-cols-2">
              <div className="min-w-0">
                <h2 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                  {t(PAGE_COPY.relatedBooksHeading, lang)}
                </h2>
                <BookCitationLinks
                  bookNumbers={condition.relatedBookNumbers}
                  booksByNumber={booksByNumber}
                  lang={lang}
                  onSelectBook={onSelectBook}
                />
              </div>

              {relatedPlaybooks.length > 0 && (
                <div className="min-w-0">
                  <h2 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                    {t(PAGE_COPY.relatedPlaybooksHeading, lang)}
                  </h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {relatedPlaybooks.map((pb) => (
                      <button
                        key={pb.id}
                        type="button"
                        onClick={() => onSelectPlaybook(pb.id)}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                      >
                        <span>{t(pb.title, lang)}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {renderSubpageVideoSection(condition.id)}

            {condition.verifiedSources.length > 0 && (
              <section className="border-t border-[var(--border-hairline)] pt-6">
                <h2 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                  {t(PAGE_COPY.verifiedSourcesHeading, lang)}
                </h2>
                <ul className="mt-2.5 space-y-1.5 text-sm text-[var(--ink-muted)]">
                  {condition.verifiedSources.map((src, idx) => (
                    <li key={idx}>{src}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>

        {renderChapterFooter(condition.id)}
      </article>
    );
  };

  const renderMalaysiaPathwayView = () => {
    const pathwayPhoto = SPECIAL_NEEDS_PHOTOS['malaysia-pathway'];

    return (
      <article className="mt-2 min-w-0 sm:mt-4">
        <header className="min-w-0 space-y-4">
          <div className="grid min-w-0 grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(280px,380px)] lg:items-center lg:gap-8">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-sm text-[var(--ink-muted)]">
                <button
                  type="button"
                  onClick={() => handleSelectSubpage('overview')}
                  className="inline-flex min-h-[44px] items-center gap-1 font-medium text-[var(--ink-secondary)] hover:text-[var(--accent-primary)]"
                >
                  <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{t(PAGE_COPY.breadcrumbRoot, lang)}</span>
                </button>
                <span aria-hidden="true">/</span>
                <span className="font-semibold text-[var(--pillar-science)]">
                  {t(PAGE_COPY.malaysiaTab, lang)}
                </span>
              </div>

              <h1 className="font-display text-[26px] font-semibold leading-tight text-[var(--ink-primary)] sm:text-4xl">
                {t(MALAYSIA_PATHWAY.title, lang)}
              </h1>
              <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
                {t(MALAYSIA_PATHWAY.subtitle, lang)}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <a
                  href="#doctor-visit-prep"
                  onClick={() => setActiveSectionId('doctor-visit-prep')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90"
                >
                  <span>{t(PAGE_COPY.jumpToChecklist, lang)}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href="#malaysia-stigma"
                  onClick={() => setActiveSectionId('malaysia-stigma')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-2 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                >
                  <span>{t(PAGE_COPY.jumpToStigma, lang)}</span>
                </a>
                <button
                  type="button"
                  onClick={() => onSharePoster(buildMalaysiaPathwayPoster())}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-2 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                >
                  <Share2 className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>{t(UI_COPY.controls.shareInfographic, lang)}</span>
                </button>
              </div>
            </div>

            <div className="min-w-0 overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-recess)]">
              <img
                src={pathwayPhoto.src}
                alt={t(pathwayPhoto.alt, lang)}
                className="aspect-[16/9] max-h-[240px] w-full object-cover sm:max-h-[260px]"
              />
            </div>
          </div>

          <p className="prose-measure text-base leading-relaxed text-[var(--ink-primary)]">
            {t(MALAYSIA_PATHWAY.intro, lang)}
          </p>
          <p className="max-w-3xl border-l-2 border-[var(--pillar-science)] pl-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {t(MALAYSIA_PATHWAY.clinicalDisclaimer, lang)}
          </p>
        </header>

        <div className="mt-5 lg:hidden">
          {renderMobileJumpStrip(MALAYSIA_TOC_ITEMS)}
        </div>

        <div className="mt-7 grid grid-cols-1 gap-8 lg:mt-10 lg:grid-cols-[minmax(0,220px)_minmax(0,1fr)] lg:gap-10">
          {renderDesktopTocRail(MALAYSIA_TOC_ITEMS, 'doctor-visit-prep')}

          <div className="min-w-0 space-y-12">
            <SpecialNeedsInfographic
              subpage="malaysia-pathway"
              lang={lang}
              onSelectSubpage={handleSelectSubpage}
            />

            <section
              id="malaysia-roadmap"
            aria-labelledby="malaysia-roadmap-heading"
            className="scroll-mt-24"
          >
            <h2
              id="malaysia-roadmap-heading"
              className="font-display text-2xl font-semibold text-[var(--ink-primary)]"
            >
              {t(PAGE_COPY.roadmapHeading, lang)}
            </h2>
            <ol className="mt-6 space-y-6">
              {MALAYSIA_PATHWAY.steps.map((step) => (
                <li
                  key={step.stepNumber}
                  className="rounded-r-lg border-l-[3px] border-[var(--accent-primary)] bg-[var(--bg-elevated)] p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold text-[var(--accent-primary)] tabular-nums">
                      {t(PAGE_COPY.stepLabel, lang)} {step.stepNumber}
                    </p>
                    <span className="text-sm font-semibold text-[var(--ink-muted)]">
                      {step.agency}
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[var(--ink-primary)] sm:text-2xl">
                    {t(step.title, lang)}
                  </h3>
                  <p className="mt-2.5 prose-measure text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                    {t(step.whatHappens, lang)}
                  </p>
                  <div className="mt-5 grid grid-cols-1 gap-6 border-t border-[var(--border-hairline)] pt-4 md:grid-cols-2">
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold text-[var(--ink-primary)]">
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
                      <p className="text-[13px] font-semibold text-[var(--pillar-islamic)]">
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

          <section
            id="malaysia-kad-oku"
            className="scroll-mt-24 border-t border-[var(--border-hairline)] pt-10"
          >
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
              {t(PAGE_COPY.kadOkuHeading, lang)}
            </h2>
            <div className="mt-5 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              {MALAYSIA_PATHWAY.kadOkuMyths.map((item, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 gap-4 py-5 md:grid-cols-2 md:gap-6"
                >
                  <div className="min-w-0 border-l-2 border-[var(--border-strong)] pl-3.5">
                    <p className="text-[13px] font-semibold text-[var(--ink-muted)]">
                      {t(PAGE_COPY.mythLabel, lang)}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {t(item.myth, lang)}
                    </p>
                  </div>
                  <div className="min-w-0 border-l-2 border-[var(--pillar-science)] pl-3.5">
                    <p className="text-[13px] font-semibold text-[var(--pillar-science)]">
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

          <section
            id="malaysia-orgs"
            className="scroll-mt-24 border-t border-[var(--border-hairline)] pt-10"
          >
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
              {t(PAGE_COPY.orgsHeading, lang)}
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              {MALAYSIA_PATHWAY.supportOrganizations.map((org, idx) => (
                <div
                  key={idx}
                  className="min-w-0 rounded-lg border-t-2 border-t-[var(--pillar-science)] bg-[var(--bg-elevated)] p-5"
                >
                  <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                    {org.name}
                  </h3>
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

          <section
            id="malaysia-stigma"
            className="scroll-mt-24 border-t border-[var(--border-hairline)] pt-10"
          >
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
              {t(PAGE_COPY.stigmaHeading, lang)}
            </h2>
            <div className="mt-5 space-y-4">
              {MALAYSIA_PATHWAY.stigmaScripts.map((script, idx) => (
                <ScriptPair key={idx} script={script} lang={lang} />
              ))}
            </div>
          </section>

          <section
            id="malaysia-burnout"
            className="scroll-mt-24 border-t border-[var(--border-hairline)] pt-10"
          >
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
              {t(PAGE_COPY.burnoutHeading, lang)}
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              {MALAYSIA_PATHWAY.parentBurnoutShield.map((pillar, idx) => (
                <div
                  key={idx}
                  className="flex min-w-0 flex-col justify-between rounded-lg bg-[var(--bg-recess)] p-5"
                >
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                      {t(pillar.title, lang)}
                    </h3>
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
            <h2 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
              {t(PAGE_COPY.relatedBooksHeading, lang)}
            </h2>
            <BookCitationLinks
              bookNumbers={MALAYSIA_PATHWAY.relatedBookNumbers}
              booksByNumber={booksByNumber}
              lang={lang}
              onSelectBook={onSelectBook}
            />
          </section>

          {renderSubpageVideoSection('malaysia-pathway')}

          {MALAYSIA_PATHWAY.verifiedSources.length > 0 && (
            <section className="border-t border-[var(--border-hairline)] pt-6">
              <h2 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                {t(PAGE_COPY.verifiedSourcesHeading, lang)}
              </h2>
              <ul className="mt-2.5 space-y-1.5 text-sm text-[var(--ink-muted)]">
                {MALAYSIA_PATHWAY.verifiedSources.map((src, idx) => (
                  <li key={idx}>{src}</li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>

      {renderChapterFooter('malaysia-pathway')}
    </article>
    );
  };

  const renderOverviewView = () => (
    <div className="mt-6 min-w-0 space-y-12">
      <section aria-labelledby="sn-directory-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="sn-directory-heading"
            className="font-display text-xl font-semibold text-[var(--ink-primary)] sm:text-2xl"
          >
            {t(PAGE_COPY.conditionsHeading, lang)}
          </h2>
          <p className="text-sm text-[var(--ink-secondary)]">
            {t(PAGE_COPY.conditionsIntro, lang)}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SPECIAL_NEEDS_CONDITIONS.map((cond, idx) => (
            <button
              key={cond.id}
              type="button"
              onClick={() => handleSelectSubpage(cond.id)}
              className="group flex min-w-0 flex-col justify-between rounded-lg border-t-[3px] bg-[var(--bg-elevated)] p-4 text-left transition-colors hover:bg-[var(--bg-recess)] sm:p-5"
              style={{ borderTopColor: getPillarBorderVar(idx) }}
            >
              <div className="min-w-0">
                <p className="text-[13px] font-semibold text-[var(--ink-muted)]">
                  {t(cond.shortLabel, lang)}
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-[var(--ink-primary)] sm:text-xl">
                  {t(cond.title, lang)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {t(cond.oneLineCompass, lang)}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)]">
                <span>{t(PAGE_COPY.readGuide, lang)}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-col gap-3 rounded-lg border-l-4 border-[var(--accent-primary)] bg-[var(--accent-soft)] p-5 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0 max-w-3xl">
            <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)] sm:text-2xl">
              {t(PAGE_COPY.pathwayBannerTitle, lang)}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {t(PAGE_COPY.pathwayBannerBody, lang)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleSelectSubpage('malaysia-pathway')}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-md bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90"
          >
            <span>{t(PAGE_COPY.pathwayBannerCta, lang)}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </section>

      <SpecialNeedsInfographic
        subpage="overview"
        lang={lang}
        onSelectSubpage={handleSelectSubpage}
      />

      <SpecialNeedsShortsRail
        lang={lang}
        traditionLens={profile.traditionLens}
        onOpenSubpage={handleSelectSubpage}
      />

      <section className="space-y-10 border-t border-[var(--border-hairline)] pt-10">
        <div className="max-w-3xl space-y-4">
          <p className="rounded-r-lg border-l-[3px] border-[var(--pillar-islamic)] bg-[var(--bg-recess)] p-5 font-display text-lg leading-relaxed text-[var(--ink-primary)]">
            {t(SPECIAL_NEEDS_OVERVIEW.compassionAnchor, lang)}
          </p>
          <p className="border-l-2 border-[var(--border-strong)] pl-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {t(SPECIAL_NEEDS_OVERVIEW.clinicalDisclaimer, lang)}
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
            {t(PAGE_COPY.pillarsHeading, lang)}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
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
        </div>

        <div className="max-w-3xl border-t border-[var(--border-hairline)] pt-8">
          <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
            {t(PAGE_COPY.coOccurrenceHeading, lang)}
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-[var(--ink-secondary)]">
            {t(SPECIAL_NEEDS_OVERVIEW.coOccurrenceNote, lang)}
          </p>
        </div>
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
      className={`mx-auto w-full max-w-[1240px] min-w-0 px-4 sm:px-6 ${
        isOverview ? 'py-6 sm:py-8' : 'pt-3 pb-10 sm:pt-5 sm:pb-12'
      }`}
    >
      {isOverview && (
        <header className="grid min-w-0 grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(280px,360px)] lg:items-center lg:gap-8">
          <div className="max-w-3xl min-w-0">
            <h1 className="font-display text-2xl font-semibold leading-tight text-[var(--ink-primary)] sm:text-4xl">
              {t(PAGE_COPY.hubTitle, lang)}
            </h1>
            <p className="mt-2 text-[15px] leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              {t(PAGE_COPY.hubIntro, lang)}
            </p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--ink-muted)] sm:text-sm">
              {t(PAGE_COPY.reassuranceNote, lang)}
            </p>
            <div className="mt-4">
              <button
                type="button"
                onClick={() => onSharePoster(buildSpecialNeedsOverviewPoster())}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
              >
                <Share2 className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>{t(UI_COPY.controls.shareInfographic, lang)}</span>
              </button>
            </div>
          </div>
          <div className="min-w-0 overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-recess)]">
            <img
              src={SPECIAL_NEEDS_PHOTOS.overview.src}
              alt={t(SPECIAL_NEEDS_PHOTOS.overview.alt, lang)}
              className="aspect-[16/9] max-h-[240px] w-full object-cover sm:max-h-[260px]"
            />
          </div>
        </header>
      )}

      <div
        className={`relative min-w-0 border-b border-[var(--border-hairline)] ${
          isOverview ? 'mt-5' : ''
        }`}
      >
        <div
          ref={tabScrollRef}
          className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div
            role="tablist"
            aria-label={t(PAGE_COPY.tabsAria, lang)}
            className="flex min-w-max items-center gap-1 pr-10 pb-px lg:pr-0"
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
                  className={`min-h-[44px] shrink-0 whitespace-nowrap border-b-2 px-3.5 py-2 text-sm font-medium transition-colors ${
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
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[var(--bg-canvas)] to-transparent lg:hidden"
        />
      </div>

      {isOverview && renderOverviewView()}
      {isMalaysiaPathway && renderMalaysiaPathwayView()}
      {activeCondition && renderConditionView(activeCondition)}
    </div>
  );
}
