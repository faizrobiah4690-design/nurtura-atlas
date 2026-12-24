import { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Clock,
  Ear,
  Eye,
  Hand,
  Heart,
  Layers,
  MessageCircle,
  Sparkles,
  Volume2,
} from 'lucide-react';
import type { BilingualText, Lang, Pillar } from '../../types/parenting';
import type { SpecialNeedsSubpage } from '../../data/specialNeeds/types';
import { t } from '../../data/uiCopy';
import { getPillarColorVar } from '../pillarMeta';

export interface SpecialNeedsInfographicProps {
  subpage: SpecialNeedsSubpage;
  lang: Lang;
  onSelectSubpage?: (subpage: SpecialNeedsSubpage) => void;
}

function InfographicHeader({
  title,
  subtitle,
  pillar,
  lang,
}: {
  title: BilingualText;
  subtitle: BilingualText;
  pillar: Pillar;
  lang: Lang;
}) {
  return (
    <div
      className="border-b border-[var(--border-hairline)] pb-4"
      style={{ borderTop: 'none' }}
    >
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="mt-2 h-2.5 w-2.5 shrink-0 rounded-xs"
          style={{ backgroundColor: getPillarColorVar(pillar) }}
        />
        <div className="min-w-0">
          <h2 className="font-display text-2xl font-semibold leading-snug text-[var(--ink-primary)] sm:text-[26px]">
            {t(title, lang)}
          </h2>
          <p className="mt-1 max-w-[68ch] text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]">
            {t(subtitle, lang)}
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 1. OVERVIEW: Neurodiversity Overlap Map + 3-Step Parent Action Loop        */
/* -------------------------------------------------------------------------- */

interface OverlapNode {
  id: Exclude<SpecialNeedsSubpage, 'overview' | 'malaysia-pathway'>;
  label: BilingualText;
  shortTag: BilingualText;
  pillar: Pillar;
  x: number;
  y: number;
  overlapsWith: Exclude<SpecialNeedsSubpage, 'overview' | 'malaysia-pathway'>[];
  connectionNote: BilingualText;
}

const OVERLAP_NODES: OverlapNode[] = [
  {
    id: 'adhd',
    label: { en: 'ADHD', bm: 'ADHD' },
    shortTag: { en: 'Focus & Impulse', bm: 'Fokus & Impuls' },
    pillar: 'science',
    x: 130,
    y: 96,
    overlapsWith: ['autism', 'dyslexia-learning', 'sensory-spd'],
    connectionNote: {
      en: 'Often shares executive function and emotional intensity with Autism, Dyslexia, and Sensory differences.',
      bm: 'Kerap berkongsi cabaran fungsi eksekutif dan keamatan emosi bersama Autisme, Disleksia, dan Deria.',
    },
  },
  {
    id: 'autism',
    label: { en: 'Autism (ASD)', bm: 'Autisme (ASD)' },
    shortTag: { en: 'Social & Routines', bm: 'Sosial & Rutin' },
    pillar: 'islamic',
    x: 310,
    y: 80,
    overlapsWith: ['adhd', 'sensory-spd', 'speech-delay'],
    connectionNote: {
      en: 'Commonly overlaps with Sensory sensitivities, ADHD traits, and early Speech or communication differences.',
      bm: 'Kerap bertindih dengan sensitiviti Deria, ciri ADHD, serta perbezaan awal Pertuturan dan komunikasi.',
    },
  },
  {
    id: 'sensory-spd',
    label: { en: 'Sensory (SPD)', bm: 'Deria (SPD)' },
    shortTag: { en: '8 Senses Balance', bm: 'Keseimbangan 8 Deria' },
    pillar: 'practice',
    x: 490,
    y: 98,
    overlapsWith: ['autism', 'adhd', 'gdd-down-syndrome'],
    connectionNote: {
      en: 'Body and sensory regulation underpins calm focus in ADHD, comfort in Autism, and motor growth in GDD.',
      bm: 'Kawalan tubuh dan deria menjadi asas fokus tenang bagi ADHD, keselesaan Autisme, dan motor GDD.',
    },
  },
  {
    id: 'dyslexia-learning',
    label: { en: 'Dyslexia & Learning', bm: 'Disleksia & Belajar' },
    shortTag: { en: 'Reading & Writing', bm: 'Bacaan & Tulisan' },
    pillar: 'practice',
    x: 132,
    y: 236,
    overlapsWith: ['adhd', 'speech-delay'],
    connectionNote: {
      en: 'Frequently co-occurs with early Speech sound delays and ADHD attention fatigue during schoolwork.',
      bm: 'Sering hadir bersama kelewatan bunyi Pertuturan awal serta keletihan fokus ADHD semasa belajar.',
    },
  },
  {
    id: 'speech-delay',
    label: { en: 'Speech Delay', bm: 'Lewat Pertuturan' },
    shortTag: { en: 'Words & Signals', bm: 'Perkataan & Isyarat' },
    pillar: 'science',
    x: 310,
    y: 254,
    overlapsWith: ['autism', 'dyslexia-learning', 'gdd-down-syndrome'],
    connectionNote: {
      en: 'May stand alone as a speech delay, or appear alongside Autism, Dyslexia sound roots, or GDD.',
      bm: 'Boleh hadir secara tunggal, atau bersama Autisme, asas bunyi Disleksia, mahupun GDD.',
    },
  },
  {
    id: 'gdd-down-syndrome',
    label: { en: 'GDD & Down Syndrome', bm: 'GDD & Sindrom Down' },
    shortTag: { en: 'Multi-Domain Growth', bm: 'Perkembangan Menyeluruh' },
    pillar: 'islamic',
    x: 488,
    y: 236,
    overlapsWith: ['speech-delay', 'sensory-spd'],
    connectionNote: {
      en: 'Benefits strongly from early Speech, Sensory, and Occupational therapy woven into joyful family play.',
      bm: 'Mendapat manfaat besar daripada terapi Pertuturan, Deria, dan Carakerja awal melalui permainan keluarga.',
    },
  },
];

const OVERLAP_EDGES: Array<
  [
    Exclude<SpecialNeedsSubpage, 'overview' | 'malaysia-pathway'>,
    Exclude<SpecialNeedsSubpage, 'overview' | 'malaysia-pathway'>,
  ]
> = [
  ['adhd', 'autism'],
  ['adhd', 'dyslexia-learning'],
  ['adhd', 'sensory-spd'],
  ['autism', 'sensory-spd'],
  ['autism', 'speech-delay'],
  ['dyslexia-learning', 'speech-delay'],
  ['speech-delay', 'gdd-down-syndrome'],
  ['sensory-spd', 'gdd-down-syndrome'],
];

function OverviewInfographic({
  lang,
  onSelectSubpage,
}: {
  lang: Lang;
  onSelectSubpage?: (subpage: SpecialNeedsSubpage) => void;
}) {
  const [selectedId, setSelectedId] = useState<
    Exclude<SpecialNeedsSubpage, 'overview' | 'malaysia-pathway'>
  >('adhd');

  const selectedNode =
    OVERLAP_NODES.find((node) => node.id === selectedId) ?? OVERLAP_NODES[0];
  const nodeMap = new Map(OVERLAP_NODES.map((n) => [n.id, n]));

  const actionLoop = [
    {
      step: lang === 'bm' ? 'Langkah 1' : 'Step 1',
      title: { en: 'Observe', bm: 'Perhati' },
      body: {
        en: 'Notice patterns across sleep, transitions, sound, and play without blaming yourself or the child.',
        bm: 'Catat pola tidur, peralihan aktiviti, bunyi, dan permainan tanpa menyalahkan diri atau anak.',
      },
      pillar: 'science' as Pillar,
    },
    {
      step: lang === 'bm' ? 'Langkah 2' : 'Step 2',
      title: { en: 'Scaffold', bm: 'Sokong di Rumah' },
      body: {
        en: 'Use visual cues, calmer tones, and tiny steps tonight so home feels safe before any label arrives.',
        bm: 'Guna isyarat visual, nada tenang, dan langkah kecil malam ini supaya rumah terasa selamat dahulu.',
      },
      pillar: 'practice' as Pillar,
    },
    {
      step: lang === 'bm' ? 'Langkah 3' : 'Step 3',
      title: { en: 'Early Support', bm: 'Sokongan Awal' },
      body: {
        en: 'Book a Klinik Kesihatan screening early. Support opens doors to therapies and school care.',
        bm: 'Tempah saringan Klinik Kesihatan lebih awal. Sokongan membuka pintu terapi dan bantuan sekolah.',
      },
      pillar: 'islamic' as Pillar,
    },
  ];

  return (
    <div className="space-y-6">
      <InfographicHeader
        pillar="science"
        lang={lang}
        title={{
          en: 'Neurodiversity Overlap Map',
          bm: 'Peta Pertindihan Neurodiversiti',
        }}
        subtitle={{
          en: 'Real children rarely fit one neat box. Select any profile to see how traits overlap, then jump straight into its guide.',
          bm: 'Anak sebenar jarang muat dalam satu kotak sahaja. Pilih mana-mana profil untuk melihat pertindihan ciri dan terus ke panduannya.',
        }}
      />

      {/* Interactive Cluster SVG */}
      <div className="rounded-lg bg-[var(--bg-recess)] p-3 sm:p-5">
        <svg
          viewBox="0 0 620 332"
          className="h-auto w-full"
          aria-hidden="true"
        >
          {/* Soft overlapping Venn-style cluster halos */}
          <circle
            cx="310"
            cy="168"
            r="134"
            fill="var(--bg-elevated)"
            stroke="var(--border-hairline)"
            strokeWidth="1.5"
            strokeDasharray="6 5"
          />
          <circle
            cx="218"
            cy="160"
            r="102"
            fill="var(--pillar-science)"
            fillOpacity="0.06"
          />
          <circle
            cx="402"
            cy="160"
            r="102"
            fill="var(--pillar-islamic)"
            fillOpacity="0.06"
          />
          <circle
            cx="310"
            cy="214"
            r="96"
            fill="var(--pillar-practice)"
            fillOpacity="0.06"
          />

          {/* Connection edges */}
          {OVERLAP_EDGES.map(([aId, bId]) => {
            const a = nodeMap.get(aId);
            const b = nodeMap.get(bId);
            if (!a || !b) return null;
            const isHighlighted = aId === selectedId || bId === selectedId;
            return (
              <line
                key={`${aId}-${bId}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={
                  isHighlighted
                    ? 'var(--accent-primary)'
                    : 'var(--border-strong)'
                }
                strokeWidth={isHighlighted ? 2.5 : 1.25}
                strokeDasharray={isHighlighted ? undefined : '4 4'}
                opacity={isHighlighted ? 0.95 : 0.55}
              />
            );
          })}

          {/* Central heart/brain anchor */}
          <rect
            x="248"
            y="148"
            width="124"
            height="38"
            rx="19"
            fill="var(--accent-soft)"
            stroke="var(--accent-primary)"
            strokeWidth="1.5"
          />
          <text
            x="310"
            y="172"
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            fill="var(--ink-primary)"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            {lang === 'bm' ? 'Satu Anak Unik' : 'One Unique Child'}
          </text>

          {/* Nodes */}
          {OVERLAP_NODES.map((node) => {
            const isSelected = node.id === selectedId;
            const isNeighbor = selectedNode.overlapsWith.includes(node.id);
            const pillarVar = getPillarColorVar(node.pillar);
            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                onClick={() => setSelectedId(node.id)}
                className="cursor-pointer"
              >
                <rect
                  x="-78"
                  y="-28"
                  width="156"
                  height="56"
                  rx="10"
                  fill={isSelected ? 'var(--accent-soft)' : 'var(--bg-elevated)'}
                  stroke={
                    isSelected
                      ? 'var(--accent-primary)'
                      : isNeighbor
                        ? pillarVar
                        : 'var(--border-hairline)'
                  }
                  strokeWidth={isSelected ? 2.5 : isNeighbor ? 2 : 1.25}
                />
                <rect
                  x="-78"
                  y="-28"
                  width="156"
                  height="5"
                  rx="2"
                  fill={isSelected ? 'var(--accent-primary)' : pillarVar}
                />
                <text
                  x="0"
                  y="-2"
                  textAnchor="middle"
                  fontSize="12.5"
                  fontWeight="700"
                  fill="var(--ink-primary)"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  {t(node.label, lang)}
                </text>
                <text
                  x="0"
                  y="16"
                  textAnchor="middle"
                  fontSize="11"
                  fill="var(--ink-secondary)"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  {t(node.shortTag, lang)}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Accessible selector buttons for crisp mobile tapping */}
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {OVERLAP_NODES.map((node) => {
            const isSelected = node.id === selectedId;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedId(node.id)}
                aria-pressed={isSelected}
                className={`min-h-[44px] min-w-0 rounded-md border-t-[3px] px-2.5 py-2 text-left text-[13px] font-semibold leading-tight transition-colors motion-reduce:transition-none ${
                  isSelected
                    ? 'bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                    : 'bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
                style={{
                  borderTopColor: isSelected
                    ? 'var(--accent-primary)'
                    : getPillarColorVar(node.pillar),
                }}
              >
                {t(node.label, lang)}
              </button>
            );
          })}
        </div>

        {/* Dynamic Overlap Detail Strip */}
        <div className="mt-4 flex flex-col gap-3 border-t border-[var(--border-hairline)] pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[var(--ink-primary)]">
              {t(selectedNode.label, lang)}:{' '}
              <span className="font-normal text-[var(--ink-secondary)]">
                {t(selectedNode.connectionNote, lang)}
              </span>
            </p>
          </div>
          {onSelectSubpage && (
            <button
              type="button"
              onClick={() => onSelectSubpage(selectedNode.id)}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)] transition-opacity hover:opacity-90 motion-reduce:transition-none"
            >
              <span>
                {lang === 'bm'
                  ? `Buka ${t(selectedNode.label, lang)}`
                  : `Open ${t(selectedNode.label, lang)}`}
              </span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* 3-Step Parent Action Loop */}
      <div>
        <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
          {lang === 'bm'
            ? 'Kitaran 3 Langkah Ibu Bapa'
            : '3-Step Parent Action Loop'}
        </h3>
        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] md:items-stretch">
          {actionLoop.map((item, idx) => (
            <div key={item.step} className="contents">
              <div
                className="min-w-0 rounded-lg border-t-[3px] bg-[var(--bg-recess)] p-4"
                style={{ borderTopColor: getPillarColorVar(item.pillar) }}
              >
                <p
                  className="text-[13px] font-semibold"
                  style={{ color: getPillarColorVar(item.pillar) }}
                >
                  {item.step}
                </p>
                <h4 className="mt-1 font-display text-lg font-semibold text-[var(--ink-primary)]">
                  {t(item.title, lang)}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {t(item.body, lang)}
                </p>
              </div>
              {idx < actionLoop.length - 1 && (
                <div
                  aria-hidden="true"
                  className="flex items-center justify-center text-[var(--accent-primary)]"
                >
                  <ArrowDown className="h-5 w-5 md:hidden" />
                  <ArrowRight className="hidden h-5 w-5 md:block" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. ADHD: 6 Executive Function Levers + 5-Minute Launch Action Cycle        */
/* -------------------------------------------------------------------------- */

interface ExecutiveLever {
  id: string;
  label: BilingualText;
  looksLike: BilingualText;
  tryTonight: BilingualText;
  pillar: Pillar;
}

const EF_LEVERS: ExecutiveLever[] = [
  {
    id: 'activation',
    label: { en: 'Activation', bm: 'Memulakan Tugas' },
    looksLike: {
      en: 'Stares at homework or shoes for 20 minutes even when wanting to start.',
      bm: 'Merenung kerja rumah atau kasut selama 20 minit walaupun mahu bermula.',
    },
    tryTonight: {
      en: 'Sit beside your child for 2 minutes and do only the very first tiny step together.',
      bm: 'Duduk di sisi anak selama 2 minit dan buat satu langkah paling kecil bersama.',
    },
    pillar: 'science',
  },
  {
    id: 'focus',
    label: { en: 'Focus', bm: 'Menjaga Fokus' },
    looksLike: {
      en: 'Hyperfocuses on Lego for hours, yet drifts off after 2 minutes of worksheets.',
      bm: 'Terlalu khusyuk pada Lego berjam-jam, namun hilang fokus selepas 2 minit lembaran kerja.',
    },
    tryTonight: {
      en: 'Shrink visual clutter on the desk and swap long talks for one clear sticky-note checklist.',
      bm: 'Kurangkan gangguan visual di meja dan ganti arahan panjang dengan satu senarai pendek.',
    },
    pillar: 'practice',
  },
  {
    id: 'time',
    label: { en: 'Time Blindness', bm: 'Kepekaan Masa' },
    looksLike: {
      en: 'Two minutes feels the same as twenty minutes; every departure turns into a rush.',
      bm: 'Dua minit terasa sama seperti dua puluh minit; setiap waktu keluar terasa tergesa-gesa.',
    },
    tryTonight: {
      en: 'Make time visible with a countdown timer or colour ring instead of saying hurry up.',
      bm: 'Jadikan masa kelihatan melalui pemasa undur atau cincin warna, bukan sekadar suruh cepat.',
    },
    pillar: 'science',
  },
  {
    id: 'effort',
    label: { en: 'Sustained Effort', bm: 'Mengekalkan Usaha' },
    looksLike: {
      en: 'Energy crashes halfway through multi-step chores or boring tasks.',
      bm: 'Tenaga merudum di pertengahan kerja rumah atau tugas berbilang langkah.',
    },
    tryTonight: {
      en: 'Work in short 10-minute sprints followed by a 3-minute movement or water break.',
      bm: 'Buat pecutan pendek 10 minit diikuti rehat pergerakan atau air selama 3 minit.',
    },
    pillar: 'practice',
  },
  {
    id: 'emotion',
    label: { en: 'Emotion Waves', bm: 'Gelombang Emosi' },
    looksLike: {
      en: 'Small corrections feel huge, triggering instant frustration or shame spirals.',
      bm: 'Teguran kecil terasa sangat besar lalu mencetuskan kecewa atau rasa malu serta-merta.',
    },
    tryTonight: {
      en: 'Lead with warmth and validation first; coach the lesson only after breathing settles.',
      bm: 'Dahulukan kehangatan dan pengiktirafan; bimbing pengajaran selepas nafas kembali tenang.',
    },
    pillar: 'islamic',
  },
  {
    id: 'memory',
    label: { en: 'Working Memory', bm: 'Ingatan Kerja' },
    looksLike: {
      en: 'Walks upstairs to get socks and forgets completely before reaching the room.',
      bm: 'Naik ke bilik untuk ambil stokin tetapi terus lupa sebelum sampai di pintu.',
    },
    tryTonight: {
      en: 'Give one instruction at a time and ask your child to point or say it back gently.',
      bm: 'Beri satu arahan setiap kali dan minta anak mengulang ringkas dengan lembut.',
    },
    pillar: 'islamic',
  },
];

function AdhdInfographic({ lang }: { lang: Lang }) {
  const [activeLeverId, setActiveLeverId] = useState<string>('activation');
  const activeLever =
    EF_LEVERS.find((l) => l.id === activeLeverId) ?? EF_LEVERS[0];

  const launchCycle = [
    {
      title: { en: 'Body Double', bm: 'Teman Sebelah' },
      detail: {
        en: 'Stay quietly nearby while starting.',
        bm: 'Duduk tenang di sisi semasa mula.',
      },
    },
    {
      title: { en: 'Shrink Step 1', bm: 'Kecilkan Langkah 1' },
      detail: {
        en: 'Just write your name or pick up 3 blocks.',
        bm: 'Hanya tulis nama atau kutip 3 blok.',
      },
    },
    {
      title: { en: 'Visual Timer', bm: 'Pemasa Visual' },
      detail: {
        en: 'Set 5 visible minutes, no nagging.',
        bm: 'Tetap 5 minit visual tanpa bebelan.',
      },
    },
    {
      title: { en: 'Celebrate Start', bm: 'Rai Permulaan' },
      detail: {
        en: 'Praise launching, not just finishing.',
        bm: 'Puji usaha bermula, bukan hasil akhir sahaja.',
      },
    },
  ];

  return (
    <div className="space-y-6">
      <InfographicHeader
        pillar="science"
        lang={lang}
        title={{
          en: '6 Executive Function Levers',
          bm: '6 Tuil Fungsi Eksekutif ADHD',
        }}
        subtitle={{
          en: 'ADHD is not a willpower problem. Tap any lever to see what it looks like at home and one gentle swap for tonight.',
          bm: 'ADHD bukan masalah malas atau kurang usaha. Ketik mana-mana tuil untuk melihat contoh di rumah dan satu ikhtiar malam ini.',
        }}
      />

      {/* Structured Radial-Inspired 6-Lever Grid */}
      <div className="rounded-lg bg-[var(--bg-recess)] p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {EF_LEVERS.map((lever) => {
            const isActive = lever.id === activeLeverId;
            return (
              <button
                key={lever.id}
                type="button"
                onClick={() => setActiveLeverId(lever.id)}
                aria-pressed={isActive}
                className={`min-h-[44px] min-w-0 rounded-lg border-t-[3px] p-3.5 text-left transition-colors motion-reduce:transition-none ${
                  isActive
                    ? 'bg-[var(--accent-soft)]'
                    : 'bg-[var(--bg-elevated)] hover:bg-[var(--bg-canvas)]'
                }`}
                style={{
                  borderTopColor: isActive
                    ? 'var(--accent-primary)'
                    : getPillarColorVar(lever.pillar),
                }}
              >
                <p className="text-[15px] font-semibold text-[var(--ink-primary)]">
                  {t(lever.label, lang)}
                </p>
                <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-[var(--ink-secondary)]">
                  {t(lever.looksLike, lang)}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Lever Action Callout */}
        <div className="mt-4 grid grid-cols-1 gap-4 border-t border-[var(--border-hairline)] pt-4 md:grid-cols-2">
          <div className="min-w-0">
            <p className="text-[13px] font-semibold text-[var(--ink-muted)]">
              {lang === 'bm'
                ? 'Apa yang berlaku di rumah'
                : 'What it looks like at home'}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--ink-primary)]">
              {t(activeLever.looksLike, lang)}
            </p>
          </div>
          <div className="min-w-0 border-t border-[var(--border-hairline)] pt-3 md:border-l md:border-t-0 md:pl-4 md:pt-0">
            <p className="text-[13px] font-semibold text-[var(--accent-primary)]">
              {lang === 'bm' ? 'Cuba malam ini' : 'Try tonight'}
            </p>
            <p className="mt-1 text-sm font-medium leading-relaxed text-[var(--ink-primary)]">
              {t(activeLever.tryTonight, lang)}
            </p>
          </div>
        </div>
      </div>

      {/* 5-Minute Launch Action Cycle */}
      <div>
        <div className="flex items-center gap-2">
          <Clock
            className="h-5 w-5 shrink-0 text-[var(--accent-primary)]"
            aria-hidden="true"
          />
          <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
            {lang === 'bm'
              ? 'Kitaran Mula 5 Minit'
              : '5-Minute Launch Action Cycle'}
          </h3>
        </div>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-stretch">
          {launchCycle.map((step, idx) => (
            <div key={step.title.en} className="contents">
              <div className="min-w-0 rounded-lg border-t-[3px] border-[var(--accent-primary)] bg-[var(--bg-recess)] p-3.5">
                <p className="text-[13px] font-semibold text-[var(--accent-primary)] tabular-nums">
                  {lang === 'bm' ? `Langkah ${idx + 1}` : `Step ${idx + 1}`}
                </p>
                <p className="mt-0.5 font-display text-lg font-semibold text-[var(--ink-primary)]">
                  {t(step.title, lang)}
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                  {t(step.detail, lang)}
                </p>
              </div>
              {idx < launchCycle.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden items-center justify-center text-[var(--accent-primary)] lg:flex"
                >
                  <ArrowRight className="h-4 w-4" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. AUTISM: Meltdown vs Tantrum + L.O.W.E.R. Calm Protocol                  */
/* -------------------------------------------------------------------------- */

function AutismInfographic({ lang }: { lang: Lang }) {
  const comparisonRows = [
    {
      dimension: { en: 'Brain State', bm: 'Keadaan Otak' },
      tantrum: {
        en: 'Still partly in control; checks if an adult is watching.',
        bm: 'Masih ada sedikit kawalan; sempat melihat reaksi dewasa.',
      },
      meltdown: {
        en: 'Fight-or-flight overwhelm; thinking brain has shut offline.',
        bm: 'Otak cemas penuh sesak; bahagian berfikir sudah terpadam.',
      },
    },
    {
      dimension: { en: 'Trigger', bm: 'Pencetus' },
      tantrum: {
        en: 'Blocked want, told no, or tired negotiating.',
        bm: 'Kehendak dihalang, diberitahu tidak, atau penat berunding.',
      },
      meltdown: {
        en: 'Sensory overload, sudden change, or stacked demands.',
        bm: 'Beban deria berlebihan, perubahan mengejut, atau tuntutan bertimbun.',
      },
    },
    {
      dimension: { en: 'Goal', bm: 'Matlamat' },
      tantrum: {
        en: 'Wants a specific outcome (toy, snack, more play).',
        bm: 'Mahu hasil tertentu (mainan, snek, sambung main).',
      },
      meltdown: {
        en: 'No goal or manipulation; just needs safety and less input.',
        bm: 'Tiada manipulasi; hanya perlukan keselamatan dan kurang rangsangan.',
      },
    },
    {
      dimension: { en: 'What Helps', bm: 'Apa yang Membantu' },
      tantrum: {
        en: 'Calm firm boundary, empathy, and simple choice.',
        bm: 'Sempadan tenang dan tegas, empati, serta pilihan mudah.',
      },
      meltdown: {
        en: 'Quiet, dimmed space, zero lectures, steady presence.',
        bm: 'Ruang sunyi, cahaya malap, tiada syarahan, hadir dengan tenang.',
      },
    },
  ];

  const lowerSteps = [
    {
      letter: 'L',
      title: { en: 'Lower Voice & Lighting', bm: 'Rendahkan Suara & Cahaya' },
      detail: {
        en: 'Drop volume to a whisper and dim screens or harsh lamps.',
        bm: 'Perlahankan suara dan malapkan skrin atau lampu terang.',
      },
    },
    {
      letter: 'O',
      title: { en: 'One Short Phrase', bm: 'Satu Ayat Pendek' },
      detail: {
        en: 'Say simply: I am here. You are safe. Drop long explanations.',
        bm: 'Ucap ringkas: Saya ada di sini. Awak selamat. Hentikan penjelasan panjang.',
      },
    },
    {
      letter: 'W',
      title: { en: 'Wait Quietly', bm: 'Tunggu dengan Tenang' },
      detail: {
        en: 'Give 5 to 15 quiet minutes. Keep hands open and body low.',
        bm: 'Beri 5 hingga 15 minit senyap. Pastikan bahasa tubuh lembut dan rendah.',
      },
    },
    {
      letter: 'E',
      title: { en: 'Exit or Space', bm: 'Keluar ke Ruang Selamat' },
      detail: {
        en: 'Move gently away from crowds, kenduri noise, or glaring aisles.',
        bm: 'Undur perlahan daripada orang ramai, bunyi bising, atau lorong terang.',
      },
    },
    {
      letter: 'R',
      title: { en: 'Repair Later', bm: 'Baiki Selepas Tenang' },
      detail: {
        en: 'Offer water and a hug first. Debrief gently hours later or tomorrow.',
        bm: 'Beri air dan pelukan dahulu. Bincang dengan lembut apabila sudah pulih sepenuhnya.',
      },
    },
  ];

  return (
    <div className="space-y-6">
      <InfographicHeader
        pillar="islamic"
        lang={lang}
        title={{
          en: 'Meltdown vs Tantrum at a Glance',
          bm: 'Perbezaan Meltdown dan Tantrum Sekilas Pandang',
        }}
        subtitle={{
          en: 'Same loud moment outside, very different nervous system inside. Knowing which one it is changes how we respond.',
          bm: 'Bunyi di luar nampak serupa, tetapi sistem saraf di dalam sangat berbeza. Mengetahui perbezaannya mengubah cara kita membantu.',
        }}
      />

      {/* Side-by-Side Comparison */}
      <div className="overflow-hidden rounded-lg bg-[var(--bg-recess)]">
        <div className="grid grid-cols-1 border-b border-[var(--border-hairline)] sm:grid-cols-2">
          <div className="flex items-center gap-2 border-b border-[var(--border-hairline)] p-3.5 sm:border-b-0 sm:border-r">
            <span
              aria-hidden="true"
              className="h-3 w-3 shrink-0 rounded-xs"
              style={{ backgroundColor: 'var(--pillar-practice)' }}
            />
            <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
              {lang === 'bm' ? 'Tantrum (Amukan Biasa)' : 'Tantrum'}
            </h3>
          </div>
          <div className="flex items-center gap-2 p-3.5">
            <span
              aria-hidden="true"
              className="h-3 w-3 shrink-0 rounded-xs"
              style={{ backgroundColor: 'var(--pillar-science)' }}
            />
            <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
              {lang === 'bm' ? 'Meltdown (Beban Saraf)' : 'Meltdown'}
            </h3>
          </div>
        </div>

        <div className="divide-y divide-[var(--border-hairline)]">
          {comparisonRows.map((row) => (
            <div
              key={row.dimension.en}
              className="grid grid-cols-1 sm:grid-cols-2"
            >
              <div className="min-w-0 p-3.5 sm:border-r sm:border-[var(--border-hairline)]">
                <p
                  className="text-[13px] font-semibold"
                  style={{ color: 'var(--pillar-practice)' }}
                >
                  {t(row.dimension, lang)}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[var(--ink-primary)]">
                  {t(row.tantrum, lang)}
                </p>
              </div>
              <div className="min-w-0 bg-[var(--bg-elevated)]/60 p-3.5">
                <p
                  className="text-[13px] font-semibold sm:sr-only"
                  style={{ color: 'var(--pillar-science)' }}
                >
                  {t(row.dimension, lang)}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[var(--ink-primary)] sm:mt-6">
                  {t(row.meltdown, lang)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* L.O.W.E.R. Calm Protocol */}
      <div>
        <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
          {lang === 'bm'
            ? 'Protokol Tenang L.O.W.E.R.'
            : 'L.O.W.E.R. Calm Protocol'}
        </h3>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {lowerSteps.map((item) => (
            <div
              key={item.letter}
              className="min-w-0 rounded-lg border-t-[3px] border-[var(--pillar-islamic)] bg-[var(--bg-recess)] p-3.5"
            >
              <span className="font-display text-2xl font-semibold text-[var(--accent-primary)]">
                {item.letter}
              </span>
              <h4 className="mt-1 text-sm font-semibold leading-snug text-[var(--ink-primary)]">
                {t(item.title, lang)}
              </h4>
              <p className="mt-1 text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                {t(item.detail, lang)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. DYSLEXIA: Dual Reading Pathway + Multisensory See-Say-Trace Triangle    */
/* -------------------------------------------------------------------------- */

function DyslexiaInfographic({ lang }: { lang: Lang }) {
  return (
    <div className="space-y-6">
      <InfographicHeader
        pillar="practice"
        lang={lang}
        title={{
          en: 'Dual Reading Pathway & Multisensory Triangle',
          bm: 'Laluan Bacaan Berganda & Segitiga Pelbagai Deria',
        }}
        subtitle={{
          en: 'Dyslexia is a sound-to-letter detour, never low intelligence. Pairing sight, sound, and movement builds strong lasting pathways.',
          bm: 'Disleksia ialah laluan memintas bunyi ke huruf, bukan tanda kurang bijak. Menggabungkan lihat, sebut, dan surih membina laluan kukuh.',
        }}
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        {/* Dual Reading Pathway SVG */}
        <div className="min-w-0 rounded-lg bg-[var(--bg-recess)] p-4">
          <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
            {lang === 'bm'
              ? 'Dua Laluan Otak Membaca'
              : 'Two Brain Routes to Reading'}
          </h3>
          <svg
            viewBox="0 0 460 220"
            className="mt-3 h-auto w-full"
            role="img"
            aria-label={
              lang === 'bm'
                ? 'Perbandingan laluan bacaan pantas tipikal dan laluan disleksia yang melalui bunyi serta kekuatan visual'
                : 'Comparison between typical fast reading route and dyslexic phonological detour connecting to strong visual thinking'
            }
          >
            {/* Typical fast route */}
            <text
              x="16"
              y="26"
              fontSize="11.5"
              fontWeight="700"
              fill="var(--pillar-science)"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              {lang === 'bm' ? 'Laluan Tipikal Pantas' : 'Typical Fast Route'}
            </text>
            <rect
              x="16"
              y="38"
              width="112"
              height="42"
              rx="8"
              fill="var(--bg-elevated)"
              stroke="var(--pillar-science)"
              strokeWidth="1.5"
            />
            <text
              x="72"
              y="63"
              textAnchor="middle"
              fontSize="12"
              fontWeight="600"
              fill="var(--ink-primary)"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              {lang === 'bm' ? 'Lihat Huruf' : 'See Letters'}
            </text>

            <line
              x1="128"
              y1="59"
              x2="168"
              y2="59"
              stroke="var(--pillar-science)"
              strokeWidth="2"
            />
            <polygon points="168,54 178,59 168,64" fill="var(--pillar-science)" />

            <rect
              x="178"
              y="38"
              width="112"
              height="42"
              rx="8"
              fill="var(--bg-elevated)"
              stroke="var(--pillar-science)"
              strokeWidth="1.5"
            />
            <text
              x="234"
              y="63"
              textAnchor="middle"
              fontSize="12"
              fontWeight="600"
              fill="var(--ink-primary)"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              {lang === 'bm' ? 'Padan Bunyi' : 'Instant Sound'}
            </text>

            <line
              x1="290"
              y1="59"
              x2="330"
              y2="59"
              stroke="var(--pillar-science)"
              strokeWidth="2"
            />
            <polygon points="330,54 340,59 330,64" fill="var(--pillar-science)" />

            <rect
              x="340"
              y="38"
              width="104"
              height="42"
              rx="8"
              fill="var(--bg-elevated)"
              stroke="var(--pillar-science)"
              strokeWidth="1.5"
            />
            <text
              x="392"
              y="63"
              textAnchor="middle"
              fontSize="12"
              fontWeight="600"
              fill="var(--ink-primary)"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              {lang === 'bm' ? 'Faham Makna' : 'Word Meaning'}
            </text>

            {/* Divider */}
            <line
              x1="16"
              y1="104"
              x2="444"
              y2="104"
              stroke="var(--border-hairline)"
              strokeDasharray="4 4"
            />

            {/* Dyslexic route */}
            <text
              x="16"
              y="128"
              fontSize="11.5"
              fontWeight="700"
              fill="var(--accent-primary)"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              {lang === 'bm'
                ? 'Laluan Disleksia (Pintasan + Kekuatan)'
                : 'Dyslexic Route (Detour + Strengths)'}
            </text>
            <rect
              x="16"
              y="142"
              width="102"
              height="52"
              rx="8"
              fill="var(--bg-elevated)"
              stroke="var(--accent-primary)"
              strokeWidth="1.5"
            />
            <text
              x="67"
              y="165"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="600"
              fill="var(--ink-primary)"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              {lang === 'bm' ? 'Lihat Huruf' : 'See Letters'}
            </text>
            <text
              x="67"
              y="181"
              textAnchor="middle"
              fontSize="10.5"
              fill="var(--ink-secondary)"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              {lang === 'bm' ? '(Sukar pecah)' : '(Hard to split)'}
            </text>

            <path
              d="M 118 168 Q 140 198 158 178"
              fill="none"
              stroke="var(--accent-primary)"
              strokeWidth="2"
            />
            <polygon points="154,173 165,174 159,183" fill="var(--accent-primary)" />

            <rect
              x="165"
              y="142"
              width="134"
              height="52"
              rx="8"
              fill="var(--accent-soft)"
              stroke="var(--accent-primary)"
              strokeWidth="1.75"
            />
            <text
              x="232"
              y="164"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="var(--ink-primary)"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              {lang === 'bm' ? 'Visual & Makna' : 'Visual Strengths'}
            </text>
            <text
              x="232"
              y="181"
              textAnchor="middle"
              fontSize="10.5"
              fill="var(--ink-secondary)"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              {lang === 'bm' ? 'Surih + dengar + cerita' : 'Trace + hear + story'}
            </text>

            <line
              x1="299"
              y1="168"
              x2="330"
              y2="168"
              stroke="var(--pillar-islamic)"
              strokeWidth="2"
            />
            <polygon points="330,163 340,168 330,173" fill="var(--pillar-islamic)" />

            <rect
              x="340"
              y="142"
              width="104"
              height="52"
              rx="8"
              fill="var(--bg-elevated)"
              stroke="var(--pillar-islamic)"
              strokeWidth="1.75"
            />
            <text
              x="392"
              y="164"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              fill="var(--ink-primary)"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              {lang === 'bm' ? 'Faham Mendalam' : 'Deep Meaning'}
            </text>
            <text
              x="392"
              y="181"
              textAnchor="middle"
              fontSize="10.5"
              fill="var(--ink-secondary)"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              {lang === 'bm' ? 'Kreatif & tajam' : 'Creative & sharp'}
            </text>
          </svg>
        </div>

        {/* Multisensory See-Say-Trace Triangle */}
        <div className="min-w-0 rounded-lg bg-[var(--bg-recess)] p-4">
          <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
            {lang === 'bm'
              ? 'Segitiga Lihat, Sebut & Surih'
              : 'See, Say & Trace Triangle'}
          </h3>
          <svg
            viewBox="0 0 280 200"
            className="mx-auto mt-2 h-auto w-full max-w-[300px]"
            role="img"
            aria-label={
              lang === 'bm'
                ? 'Segitiga pelbagai deria menghubungkan Lihat, Sebut, dan Surih untuk bacaan serta Iqra tanpa rasa malu'
                : 'Multisensory triangle connecting See, Say, and Trace for reading and Quran learning without shame'
            }
          >
            <polygon
              points="140,36 52,158 228,158"
              fill="var(--accent-soft)"
              fillOpacity="0.6"
              stroke="var(--accent-primary)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <circle cx="140" cy="36" r="24" fill="var(--bg-elevated)" stroke="var(--pillar-science)" strokeWidth="2" />
            <text
              x="140"
              y="40"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              fill="var(--ink-primary)"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              {lang === 'bm' ? 'Lihat' : 'See'}
            </text>

            <circle cx="52" cy="158" r="24" fill="var(--bg-elevated)" stroke="var(--pillar-practice)" strokeWidth="2" />
            <text
              x="52"
              y="162"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              fill="var(--ink-primary)"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              {lang === 'bm' ? 'Sebut' : 'Say'}
            </text>

            <circle cx="228" cy="158" r="24" fill="var(--bg-elevated)" stroke="var(--pillar-islamic)" strokeWidth="2" />
            <text
              x="228"
              y="162"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              fill="var(--ink-primary)"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              {lang === 'bm' ? 'Surih' : 'Trace'}
            </text>

            <text
              x="140"
              y="114"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="var(--ink-primary)"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              {lang === 'bm' ? '1 huruf / 1 baris' : '1 letter / 1 line'}
            </text>
            <text
              x="140"
              y="130"
              textAnchor="middle"
              fontSize="10.5"
              fill="var(--ink-secondary)"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              {lang === 'bm' ? 'Bacaan & Iqra’' : 'Reading & Iqra'}
            </text>
          </svg>
          <p className="mt-1 text-center text-[13px] leading-relaxed text-[var(--ink-secondary)]">
            {lang === 'bm'
              ? 'Sesuai untuk suku kata Bahasa Melayu, fonik Inggeris, dan huruf hijaiyah Iqra’ tanpa rasa malu.'
              : 'Works for phonics, Malay syllables, and Iqra / al-Quran letters with warmth and zero shame.'}
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. SPEECH DELAY: 12m-36m Milestone Ladder + Hanen OWL +1 Play Loop         */
/* -------------------------------------------------------------------------- */

function SpeechDelayInfographic({ lang }: { lang: Lang }) {
  const milestones = [
    {
      age: '12m',
      heightClass: 'min-h-[88px]',
      expect: {
        en: 'Waves, points, babbles, turns to name.',
        bm: 'Melambai, menunjuk, membebel, menoleh bila dipanggil.',
      },
      flag: {
        en: 'Seek check if zero pointing or gestures.',
        bm: 'Rujuk jika belum menunjuk atau tiada isyarat.',
      },
    },
    {
      age: '18m',
      heightClass: 'min-h-[112px]',
      expect: {
        en: 'About 10 to 20 words, imitates sounds.',
        bm: 'Sekitar 10 hingga 20 patah kata, meniru bunyi.',
      },
      flag: {
        en: 'Seek check if fewer than 6 spoken words.',
        bm: 'Rujuk jika kurang daripada 6 patah kata.',
      },
    },
    {
      age: '24m',
      heightClass: 'min-h-[136px]',
      expect: {
        en: '50+ words, simple 2-word pairs (mama air).',
        bm: '50+ patah kata, gabung 2 perkataan (mama air).',
      },
      flag: {
        en: 'Seek check if no 2-word phrases yet.',
        bm: 'Rujuk jika belum ada gabungan 2 perkataan.',
      },
    },
    {
      age: '36m',
      heightClass: 'min-h-[160px]',
      expect: {
        en: 'Short 3-word sentences, mostly clear to family.',
        bm: 'Ayat 3 perkataan, majoriti difahami keluarga.',
      },
      flag: {
        en: 'Seek check if speech is mostly unclear.',
        bm: 'Rujuk jika pertuturan sukar difahami.',
      },
    },
  ];

  const owlSteps = [
    {
      letter: 'O',
      title: { en: 'Observe', bm: 'Perhati' },
      detail: {
        en: 'Follow what your child stares at or reaches for.',
        bm: 'Ikut apa yang anak pandang atau capai.',
      },
    },
    {
      letter: 'W',
      title: { en: 'Wait 5s', bm: 'Tunggu 5 Saat' },
      detail: {
        en: 'Count quietly in your head before jumping in.',
        bm: 'Kira perlahan dalam hati sebelum membantu.',
      },
    },
    {
      letter: 'L',
      title: { en: 'Listen', bm: 'Dengar' },
      detail: {
        en: 'Respond warmly to any sound, look, or gesture.',
        bm: 'Balas mesra setiap bunyi, pandangan, atau isyarat.',
      },
    },
    {
      letter: '+1',
      title: { en: 'Add +1 Word', bm: 'Tambah +1 Kata' },
      detail: {
        en: 'Child says car, you say red car softly.',
        bm: 'Anak sebut kereta, anda sambung kereta laju.',
      },
    },
  ];

  return (
    <div className="space-y-6">
      <InfographicHeader
        pillar="science"
        lang={lang}
        title={{
          en: 'Speech Milestone Ladder & OWL +1 Loop',
          bm: 'Tangga Pertuturan & Kitaran Bermain OWL +1',
        }}
        subtitle={{
          en: 'Do not wait and see when red flags appear. Early play coaching multiplies progress far faster than screens.',
          bm: 'Jangan sekadar tunggu apabila tanda amaran muncul. Bimbingan bermain awal memberi hasil jauh lebih cepat berbanding skrin.',
        }}
      />

      {/* Ascending Milestone Ladder */}
      <div className="rounded-lg bg-[var(--bg-recess)] p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:items-end">
          {milestones.map((m, idx) => (
            <div
              key={m.age}
              className={`min-w-0 rounded-lg border-t-[3px] bg-[var(--bg-elevated)] p-3.5 ${m.heightClass}`}
              style={{
                borderTopColor:
                  idx < 2
                    ? 'var(--pillar-science)'
                    : idx === 2
                      ? 'var(--pillar-practice)'
                      : 'var(--pillar-islamic)',
              }}
            >
              <p className="font-display text-2xl font-semibold text-[var(--ink-primary)] tabular-nums">
                {m.age}
              </p>
              <p className="mt-1.5 text-sm leading-snug text-[var(--ink-primary)]">
                {t(m.expect, lang)}
              </p>
              <p className="mt-2.5 border-t border-[var(--border-hairline)] pt-2 text-[13px] font-medium leading-snug text-[var(--accent-primary)]">
                {t(m.flag, lang)}
              </p>
            </div>
          ))}
        </div>

        {/* Any-Age Regression Alert */}
        <div className="mt-4 rounded-md border-l-[3px] border-[var(--accent-primary)] bg-[var(--accent-soft)] px-4 py-3">
          <p className="text-sm font-semibold text-[var(--ink-primary)]">
            {lang === 'bm'
              ? 'Amaran Kemerosotan (Mana-mana Umur): '
              : 'Any-Age Regression Alert: '}
            <span className="font-normal text-[var(--ink-secondary)]">
              {lang === 'bm'
                ? 'Jika anak kehilangan perkataan, isyarat melambai, atau kontak mata yang pernah dikuasai, tempah penilaian Klinik Kesihatan segera.'
                : 'If your child loses words, waving, or eye contact they previously had, book a Klinik Kesihatan check promptly.'}
            </span>
          </p>
        </div>
      </div>

      {/* Hanen OWL +1 Play Loop */}
      <div>
        <div className="flex items-center gap-2">
          <MessageCircle
            className="h-5 w-5 shrink-0 text-[var(--pillar-practice)]"
            aria-hidden="true"
          />
          <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
            {lang === 'bm'
              ? 'Kitaran Bermain Hanen OWL +1'
              : 'Hanen OWL +1 Play Loop'}
          </h3>
        </div>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-stretch">
          {owlSteps.map((step, idx) => (
            <div key={step.letter} className="contents">
              <div className="min-w-0 rounded-lg border-t-[3px] border-[var(--pillar-practice)] bg-[var(--bg-recess)] p-3.5">
                <span className="font-display text-2xl font-semibold text-[var(--accent-primary)]">
                  {step.letter}
                </span>
                <p className="mt-0.5 text-sm font-semibold text-[var(--ink-primary)]">
                  {t(step.title, lang)}
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                  {t(step.detail, lang)}
                </p>
              </div>
              {idx < owlSteps.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden items-center justify-center text-[var(--pillar-practice)] lg:flex"
                >
                  <ArrowRight className="h-4 w-4" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. SENSORY SPD: 8 Senses Body-Brain Diagram + Heavy-Work Sensory Diet      */
/* -------------------------------------------------------------------------- */

function SensoryInfographic({ lang }: { lang: Lang }) {
  const familiarSenses = [
    { icon: Eye, label: { en: 'Sight', bm: 'Penglihatan' } },
    { icon: Volume2, label: { en: 'Sound', bm: 'Pendengaran' } },
    { icon: Hand, label: { en: 'Touch', bm: 'Sentuhan' } },
    { icon: Sparkles, label: { en: 'Smell', bm: 'Bau' } },
    { icon: Layers, label: { en: 'Taste', bm: 'Rasa' } },
  ];

  const hiddenSenses = [
    {
      icon: Ear,
      name: { en: 'Vestibular', bm: 'Vestibular' },
      where: { en: 'Inner ear', bm: 'Telinga dalam' },
      role: {
        en: 'Balance, swinging, spinning, knowing which way is up.',
        bm: 'Imbangan, hayunan, pusingan, rasa kedudukan tubuh.',
      },
    },
    {
      icon: Hand,
      name: { en: 'Proprioception', bm: 'Proprioseptif' },
      where: { en: 'Muscles & joints', bm: 'Otot & sendi' },
      role: {
        en: 'Heavy work, crashing, hugs, judging safe force.',
        bm: 'Kerja berat, pelukan erat, menganggar tenaga genggaman.',
      },
    },
    {
      icon: Heart,
      name: { en: 'Interoception', bm: 'Interoseptif' },
      where: { en: 'Inside the body', bm: 'Dalaman tubuh' },
      role: {
        en: 'Hunger, thirst, toilet urges, racing heart, calm cues.',
        bm: 'Lapar, dahaga, rasa mahu ke tandas, degup jantung.',
      },
    },
  ];

  const dietMenu = [
    {
      time: { en: 'Morning', bm: 'Pagi' },
      goal: { en: 'Wake & Organise', bm: 'Bangun & Fokus' },
      pillar: 'science' as Pillar,
      ideas: [
        { en: '10 wall push-ups before breakfast', bm: '10 tekan dinding sebelum sarapan' },
        { en: 'Crunchy toast or cold water straw sip', bm: 'Roti rangup atau minum air sejuk berstraw' },
        { en: 'Carry backpack with books to door', bm: 'Galas beg sekolah hingga ke pintu' },
      ],
    },
    {
      time: { en: 'After School', bm: 'Balik Sekolah' },
      goal: { en: 'Release & Reset', bm: 'Lepaskan Beban' },
      pillar: 'practice' as Pillar,
      ideas: [
        { en: 'Push full laundry basket across room', bm: 'Tolak bakul kain merentasi bilik' },
        { en: 'Animal walks (bear or crab) for 3 min', bm: 'Jalan haiwan (beruang/ketam) 3 minit' },
        { en: 'Quiet dim tent with zero questions', bm: 'Rehat di sudut malap tanpa soal jawab' },
      ],
    },
    {
      time: { en: 'Before Bed', bm: 'Sebelum Tidur' },
      goal: { en: 'Calm & Ground', bm: 'Tenang & Lena' },
      pillar: 'islamic' as Pillar,
      ideas: [
        { en: 'Firm towel squeeze after warm bath', bm: 'Tekanan lembut tuala selepas mandi hangat' },
        { en: 'Slow rocking with quiet zikir or hum', bm: 'Buai perlahan bersama zikir tenang' },
        { en: 'Snug blanket tucked evenly around feet', bm: 'Selimut kemas menyelimuti kaki dengan selesa' },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <InfographicHeader
        pillar="practice"
        lang={lang}
        title={{
          en: 'The 8 Senses Body-Brain Map',
          bm: 'Peta 8 Deria Tubuh dan Otak',
        }}
        subtitle={{
          en: 'Beyond sight, sound, touch, smell, and taste, three hidden body senses quietly decide whether a child feels calm or overwhelmed.',
          bm: 'Selain lima deria biasa, tiga deria tersembunyi menentukan sama ada anak terasa tenang atau mudah terbeban.',
        }}
      />

      {/* 5 Familiar + 3 Hidden Body-Brain Layout */}
      <div className="grid grid-cols-1 gap-4 rounded-lg bg-[var(--bg-recess)] p-4 sm:p-5 lg:grid-cols-[minmax(0,0.9fr)_auto_minmax(0,1.35fr)] lg:items-center">
        {/* 5 Familiar */}
        <div className="min-w-0">
          <p className="text-[13px] font-semibold text-[var(--ink-secondary)]">
            {lang === 'bm' ? '5 Deria Biasa' : '5 Familiar Senses'}
          </p>
          <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1">
            {familiarSenses.map(({ icon: Icon, label }) => (
              <li
                key={label.en}
                className="flex items-center gap-2.5 rounded-md bg-[var(--bg-elevated)] px-3 py-2 text-sm font-medium text-[var(--ink-primary)]"
              >
                <Icon
                  className="h-4 w-4 shrink-0 text-[var(--pillar-science)]"
                  aria-hidden="true"
                />
                <span>{t(label, lang)}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Simple Body-Brain SVG bridge */}
        <svg
          viewBox="0 0 110 176"
          className="mx-auto hidden h-auto w-[104px] lg:block"
          aria-hidden="true"
        >
          {/* Head */}
          <circle
            cx="55"
            cy="28"
            r="18"
            fill="var(--bg-elevated)"
            stroke="var(--accent-primary)"
            strokeWidth="2"
          />
          {/* Inner ear dot (vestibular) */}
          <circle cx="71" cy="28" r="4" fill="var(--accent-primary)" />
          {/* Spine line */}
          <line
            x1="55"
            y1="46"
            x2="55"
            y2="112"
            stroke="var(--border-strong)"
            strokeWidth="2.5"
          />
          {/* Torso */}
          <rect
            x="33"
            y="50"
            width="44"
            height="62"
            rx="14"
            fill="var(--bg-elevated)"
            stroke="var(--pillar-islamic)"
            strokeWidth="1.75"
            fillOpacity="0.8"
          />
          {/* Heart/gut dot (interoception) */}
          <circle cx="55" cy="79" r="5" fill="var(--pillar-islamic)" />
          {/* Arms (proprioception joints) */}
          <line
            x1="33"
            y1="62"
            x2="16"
            y2="98"
            stroke="var(--pillar-practice)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <line
            x1="77"
            y1="62"
            x2="94"
            y2="98"
            stroke="var(--pillar-practice)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Legs */}
          <line
            x1="44"
            y1="112"
            x2="38"
            y2="158"
            stroke="var(--pillar-practice)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <line
            x1="66"
            y1="112"
            x2="72"
            y2="158"
            stroke="var(--pillar-practice)"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>

        {/* 3 Hidden Senses */}
        <div className="min-w-0">
          <p className="text-[13px] font-semibold text-[var(--accent-primary)]">
            {lang === 'bm'
              ? '3 Deria Tersembunyi (Kunci Regulasi)'
              : '3 Hidden Senses (Key to Regulation)'}
          </p>
          <div className="mt-3 space-y-2.5">
            {hiddenSenses.map(({ icon: Icon, name, where, role }) => (
              <div
                key={name.en}
                className="rounded-lg border-l-[3px] border-[var(--accent-primary)] bg-[var(--bg-elevated)] p-3.5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Icon
                      className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-semibold text-[var(--ink-primary)]">
                      {t(name, lang)}
                    </span>
                  </div>
                  <span className="text-[13px] text-[var(--ink-muted)]">
                    {t(where, lang)}
                  </span>
                </div>
                <p className="mt-1 text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                  {t(role, lang)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Daily Heavy-Work Sensory Diet Menu */}
      <div>
        <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
          {lang === 'bm'
            ? 'Menu Diet Deria Kerja Berat Harian'
            : 'Daily Heavy-Work Sensory Diet Menu'}
        </h3>
        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
          {dietMenu.map((slot) => (
            <div
              key={slot.time.en}
              className="min-w-0 rounded-lg border-t-[3px] bg-[var(--bg-recess)] p-4"
              style={{ borderTopColor: getPillarColorVar(slot.pillar) }}
            >
              <p
                className="text-[13px] font-semibold"
                style={{ color: getPillarColorVar(slot.pillar) }}
              >
                {t(slot.goal, lang)}
              </p>
              <h4 className="mt-0.5 font-display text-lg font-semibold text-[var(--ink-primary)]">
                {t(slot.time, lang)}
              </h4>
              <ul className="mt-2.5 space-y-1.5 text-sm leading-snug text-[var(--ink-secondary)]">
                {slot.ideas.map((idea) => (
                  <li key={idea.en} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                    />
                    <span>{t(idea, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 7. GDD & DOWN SYNDROME: Neuroplasticity Window + Backward Chaining         */
/* -------------------------------------------------------------------------- */

function GddInfographic({ lang }: { lang: Lang }) {
  const chainingStages = [
    {
      week: { en: 'Week 1', bm: 'Minggu 1' },
      parentSteps: [1, 2, 3],
      childSteps: [4],
      note: {
        en: 'Child finishes the velcro strap and gets the win.',
        bm: 'Anak lekatkan tali kasut dan rasai kemenangan.',
      },
    },
    {
      week: { en: 'Week 2', bm: 'Minggu 2' },
      parentSteps: [1, 2],
      childSteps: [3, 4],
      note: {
        en: 'Child pushes heel down and fastens strap.',
        bm: 'Anak tekan tumit masuk dan lekatkan tali.',
      },
    },
    {
      week: { en: 'Week 3', bm: 'Minggu 3' },
      parentSteps: [1],
      childSteps: [2, 3, 4],
      note: {
        en: 'Child slides toes in, pushes heel, fastens.',
        bm: 'Anak masukkan kaki, tekan tumit, dan lekat.',
      },
    },
    {
      week: { en: 'Mastered', bm: 'Berjaya' },
      parentSteps: [],
      childSteps: [1, 2, 3, 4],
      note: {
        en: 'All 4 shoe steps done independently with pride.',
        bm: 'Keempat-empat langkah kasut dilakukan sendiri dengan bangga.',
      },
    },
  ];

  return (
    <div className="space-y-6">
      <InfographicHeader
        pillar="islamic"
        lang={lang}
        title={{
          en: 'Early Brain Window & Backward Chaining',
          bm: 'Tetingkap Otak Awal & Rantaian Songsang',
        }}
        subtitle={{
          en: 'Every small repetition in the early years builds lasting brain wiring. Teach life skills backwards so your child always finishes with pride.',
          bm: 'Setiap ulangan kecil di awal usia membina sambungan otak yang kekal. Ajar kemahiran dari langkah terakhir supaya anak sentiasa berakhir dengan rasa bangga.',
        }}
      />

      {/* Early Neuroplasticity Window Visual */}
      <div className="rounded-lg bg-[var(--bg-recess)] p-4 sm:p-5">
        <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
          {lang === 'bm'
            ? 'Kenapa Sokongan Awal Berlipat Ganda'
            : 'Why Early Action Compounds'}
        </h3>
        <div className="mt-4 space-y-3">
          {[
            {
              age: { en: 'Ages 0 to 3', bm: 'Umur 0 hingga 3' },
              pct: 92,
              color: 'var(--pillar-islamic)',
              desc: {
                en: 'Peak brain wiring. Play, speech, and physio yield huge returns.',
                bm: 'Puncak sambungan otak. Terapi main, pertuturan, dan fisio memberi kesan besar.',
              },
            },
            {
              age: { en: 'Ages 3 to 6', bm: 'Umur 3 hingga 6' },
              pct: 74,
              color: 'var(--pillar-science)',
              desc: {
                en: 'High growth window. Daily routines and preschool support lock in habits.',
                bm: 'Tetingkap pertumbuhan tinggi. Rutin harian dan prasekolah mengukuhkan tabiat.',
              },
            },
            {
              age: { en: 'Ages 6+', bm: 'Umur 6+' },
              pct: 52,
              color: 'var(--pillar-practice)',
              desc: {
                en: 'Never too late. Progress stays steady with patience and clear steps.',
                bm: 'Tidak pernah terlambat. Kemajuan kekal berterusan dengan sabar dan langkah jelas.',
              },
            },
          ].map((bar) => (
            <div key={bar.age.en} className="min-w-0">
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                <span className="font-semibold text-[var(--ink-primary)]">
                  {t(bar.age, lang)}
                </span>
                <span className="text-[13px] text-[var(--ink-secondary)]">
                  {t(bar.desc, lang)}
                </span>
              </div>
              <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${bar.pct}%`, backgroundColor: bar.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Backward-Chaining 4-Step Mastery Diagram */}
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
            {lang === 'bm'
              ? 'Rantaian Songsang: Memakai Kasut'
              : 'Backward Chaining: Putting on Shoes'}
          </h3>
          <div className="flex items-center gap-4 text-[13px] text-[var(--ink-secondary)]">
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-xs bg-[var(--border-strong)]"
              />
              {lang === 'bm' ? 'Ibu Bapa' : 'Parent'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-xs bg-[var(--accent-primary)]"
              />
              {lang === 'bm' ? 'Anak Menang' : 'Child Wins'}
            </span>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {chainingStages.map((stage) => (
            <div
              key={stage.week.en}
              className="min-w-0 rounded-lg bg-[var(--bg-recess)] p-3.5"
            >
              <p className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                {t(stage.week, lang)}
              </p>
              <div className="mt-2.5 grid grid-cols-4 gap-1.5">
                {[1, 2, 3, 4].map((stepNum) => {
                  const isChild = stage.childSteps.includes(stepNum);
                  return (
                    <div
                      key={stepNum}
                      className={`rounded-md py-1.5 text-center text-[13px] font-semibold tabular-nums ${
                        isChild
                          ? 'bg-[var(--accent-primary)] text-[var(--on-accent)]'
                          : 'bg-[var(--bg-elevated)] text-[var(--ink-secondary)]'
                      }`}
                    >
                      {stepNum}
                    </div>
                  );
                })}
              </div>
              <p className="mt-2.5 text-[13px] leading-snug text-[var(--ink-secondary)]">
                {t(stage.note, lang)}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-[13px] text-[var(--ink-muted)]">
          {lang === 'bm'
            ? '1: Buka pelekat · 2: Masukkan hujung kaki · 3: Tekan tumit · 4: Lekatkan tali'
            : '1: Open strap · 2: Slide toes in · 3: Push heel · 4: Fasten strap'}
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 8. MALAYSIA PATHWAY: 5-Stage Flowchart (vertical mobile, L-R desktop)      */
/* -------------------------------------------------------------------------- */

function MalaysiaPathwayInfographic({ lang }: { lang: Lang }) {
  const stages = [
    {
      num: '1',
      agency: 'KKM Klinik Kesihatan',
      title: { en: 'Screening', bm: 'Saringan Awal' },
      detail: {
        en: 'M-CHAT checklist & doctor referral letter.',
        bm: 'Semakan M-CHAT & surat rujukan doktor.',
      },
      pillar: 'science' as Pillar,
    },
    {
      num: '2',
      agency: 'Pakar Pediatrik / Psikiatri',
      title: { en: 'Assessment', bm: 'Penilaian Pakar' },
      detail: {
        en: 'Formal evaluation & therapy prescriptions.',
        bm: 'Diagnosis sahih & rujukan terapi.',
      },
      pillar: 'science' as Pillar,
    },
    {
      num: '3',
      agency: 'JKM (Kategori Pembelajaran)',
      title: { en: 'Kad OKU', bm: 'Kad OKU JKM' },
      detail: {
        en: 'Unlocks hospital, tax relief & aid rights.',
        bm: 'Membuka hak hospital, cukai & bantuan.',
      },
      pillar: 'practice' as Pillar,
    },
    {
      num: '4',
      agency: 'KPM & PERMATA',
      title: { en: 'School & EMK', bm: 'Sekolah & EMK' },
      detail: {
        en: 'PPKI, PPI, 3PK, PERMATA Kurnia, EMK RM150.',
        bm: 'PPKI, PPI, 3PK, PERMATA Kurnia, EMK RM150.',
      },
      pillar: 'islamic' as Pillar,
    },
    {
      num: '5',
      agency: 'PDK & NGO Sahih',
      title: { en: 'Community Care', bm: 'Komuniti & NGO' },
      detail: {
        en: 'Local rehab centres & trusted parent groups.',
        bm: 'Pusat pemulihan tempatan & sokongan ibu bapa.',
      },
      pillar: 'islamic' as Pillar,
    },
  ];

  return (
    <div className="space-y-5">
      <InfographicHeader
        pillar="islamic"
        lang={lang}
        title={{
          en: '5-Stage Malaysia Support Flowchart',
          bm: 'Carta Alir 5 Peringkat Sokongan Malaysia',
        }}
        subtitle={{
          en: 'A clear map from your first Klinik Kesihatan question to school accommodations and community care. Take one calm step at a time.',
          bm: 'Peta jelas daripada soalan pertama di Klinik Kesihatan hingga bantuan sekolah dan komuniti. Ambil satu langkah tenang setiap kali.',
        }}
      />

      <div className="grid grid-cols-1 gap-2 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-stretch">
        {stages.map((stage, idx) => (
          <div key={stage.num} className="contents">
            <div
              className="flex min-w-0 flex-col rounded-lg border-t-[3px] bg-[var(--bg-recess)] p-3.5"
              style={{ borderTopColor: getPillarColorVar(stage.pillar) }}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-sm font-bold text-[var(--on-accent)] tabular-nums"
                  style={{ backgroundColor: 'var(--accent-primary)' }}
                >
                  {stage.num}
                </span>
                <span className="min-w-0 text-right text-[13px] font-medium leading-tight text-[var(--ink-muted)]">
                  {stage.agency}
                </span>
              </div>
              <h3 className="mt-2.5 font-display text-lg font-semibold leading-snug text-[var(--ink-primary)]">
                {t(stage.title, lang)}
              </h3>
              <p className="mt-1 text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                {t(stage.detail, lang)}
              </p>
            </div>
            {idx < stages.length - 1 && (
              <div
                aria-hidden="true"
                className="flex items-center justify-center py-0.5 text-[var(--accent-primary)] lg:px-0.5"
              >
                <ArrowDown className="h-5 w-5 lg:hidden" />
                <ArrowRight className="hidden h-5 w-5 lg:block" />
              </div>
            )}
          </div>
        ))}
      </div>

      <p className="text-[13px] leading-relaxed text-[var(--ink-secondary)]">
        {lang === 'bm'
          ? 'Nota tenang: Anda tidak wajib menyelesaikan kelima-lima peringkat dalam satu minggu. Mulakan dengan Langkah 1 di Klinik Kesihatan terdekat.'
          : 'Calm reminder: You do not need to finish all five stages in one week. Start gently with Stage 1 at your nearest Klinik Kesihatan.'}
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* PUBLIC DISPATCHER                                                          */
/* -------------------------------------------------------------------------- */

export function SpecialNeedsInfographic({
  subpage,
  lang,
  onSelectSubpage,
}: SpecialNeedsInfographicProps) {
  return (
    <section
      id={subpage === 'malaysia-pathway' ? 'malaysia-visual' : 'sn-visual'}
      data-sn-infographic={subpage}
      className="scroll-mt-24 border-b border-[var(--border-hairline)] pb-8"
    >
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 sm:p-6">
        {subpage === 'overview' && (
          <OverviewInfographic lang={lang} onSelectSubpage={onSelectSubpage} />
        )}
        {subpage === 'adhd' && <AdhdInfographic lang={lang} />}
        {subpage === 'autism' && <AutismInfographic lang={lang} />}
        {subpage === 'dyslexia-learning' && <DyslexiaInfographic lang={lang} />}
        {subpage === 'speech-delay' && <SpeechDelayInfographic lang={lang} />}
        {subpage === 'sensory-spd' && <SensoryInfographic lang={lang} />}
        {subpage === 'gdd-down-syndrome' && <GddInfographic lang={lang} />}
        {subpage === 'malaysia-pathway' && (
          <MalaysiaPathwayInfographic lang={lang} />
        )}
      </div>
    </section>
  );
}
