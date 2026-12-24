import { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  BookOpen,
  ChevronDown,
  ChevronUp,
  HeartHandshake,
  Share2,
  Shield,
  Sparkles,
  Volume2,
} from 'lucide-react';
import type {
  AgeStageId,
  BilingualText,
  Lang,
  NeurobiologyThinker,
} from '../../types/parenting';
import type { AudioTrack } from '../../audio/speechEngine';
import type { StudioNeuroSubView } from '../../data/videos/studioDeepLabVideos';
import {
  LOVE_PATHWAYS,
  NEUROBIOLOGY_THINKERS,
  SEX_ED_STAGES,
} from '../../data/neurobiologyLove';
import {
  buildLovePathwayPoster,
  buildNeuroSubviewPoster,
  buildSexEdStagePoster,
  buildThinkerPoster,
  type SharePosterPayload,
} from '../../data/sharePosterCopy';

type SubView = StudioNeuroSubView;
type ConflictSubject = 'parent' | 'child';

const SUB_VIEWS: { id: SubView; label: BilingualText }[] = [
  {
    id: 'conflict',
    label: { en: 'Conflict & Hijack', bm: 'Konflik & Rampasan Emosi' },
  },
  {
    id: 'love',
    label: { en: 'Biology of Love', bm: 'Biologi Cinta' },
  },
  {
    id: 'sexed',
    label: { en: 'Modesty & Sex Ed (0-18+)', bm: 'Maruah & Pendidikan Seksual' },
  },
  {
    id: 'pioneers',
    label: { en: '10 Neurobiology Pioneers', bm: '10 Perintis Neurobiologi' },
  },
];

function stripOuterQuotes(raw: string): string {
  return raw.trim().replace(/^[“"]+|[”"]+$/g, '').trim();
}

export function LoveEmotionLab({
  lang,
  activeChildStage,
  activeSubView: controlledSubView,
  onSubViewChange,
  onPlayAudio,
  onSharePoster,
}: {
  lang: Lang;
  activeChildStage?: AgeStageId;
  activeSubView?: SubView;
  onSubViewChange?: (sv: SubView) => void;
  onPlayAudio: (track: AudioTrack) => void;
  onSharePoster?: (payload: SharePosterPayload) => void;
}) {
  const [internalSubView, setInternalSubView] = useState<SubView>(
    controlledSubView ?? 'conflict'
  );
  const subView = controlledSubView ?? internalSubView;

  const handleSelectSubView = (sv: SubView) => {
    if (controlledSubView === undefined) {
      setInternalSubView(sv);
    }
    onSubViewChange?.(sv);
  };

  // Sub-view 1: Conflict & Refractory Hijack Simulator
  const [subject, setSubject] = useState<ConflictSubject>('parent');
  const [depletion, setDepletion] = useState<number>(6);
  const [trigger, setTrigger] = useState<number>(7);

  // Sub-view 2: Biology of Love Comparator
  const [selectedPathwayId, setSelectedPathwayId] = useState<
    'unregulated-infatuation' | 'covenant-first-love'
  >('covenant-first-love');

  // Sub-view 3: Age-Staged Modesty & Sex Ed
  const [sexEdStage, setSexEdStage] = useState<AgeStageId>(
    activeChildStage ?? 'early'
  );

  // Sub-view 4: Pioneers expandable cards
  const [expandedThinkerId, setExpandedThinkerId] = useState<string>(
    NEUROBIOLOGY_THINKERS[0]?.id ?? 'ekman'
  );

  useEffect(() => {
    if (activeChildStage) {
      setSexEdStage(activeChildStage);
    }
  }, [activeChildStage]);

  const conflictMetrics = useMemo(() => {
    const pfcOffset = subject === 'child' ? 12 : 0;
    const pfcScore = Math.max(
      8,
      Math.min(
        98,
        Math.round(100 - (depletion * 4.2 + trigger * 4.8 + pfcOffset))
      )
    );
    const refractoryRisk = Math.min(
      98,
      Math.max(10, Math.round(trigger * 6.4 + depletion * 3.1 + (subject === 'child' ? 6 : 0)))
    );
    const motivatedReasoningRisk = Math.min(
      96,
      Math.max(12, Math.round(trigger * 5.6 + depletion * 3.6))
    );

    const isHighHijack = pfcScore < 40;
    const isMediumHijack = pfcScore >= 40 && pfcScore < 70;
    const conflictBucket: 'high-parent' | 'high-child' | 'medium' | 'low' =
      isHighHijack
        ? subject === 'parent'
          ? 'high-parent'
          : 'high-child'
        : isMediumHijack
          ? 'medium'
          : 'low';

    const statusLabel: BilingualText = isHighHijack
      ? {
          en: 'Refractory Hijack Active (Wait Before Debating)',
          bm: 'Fasa Refrakter Aktif (Tangguh Perdebatan)',
        }
      : isMediumHijack
        ? {
            en: 'Narrowing Perspective (Slow Down & Soften Tone)',
            bm: 'Sudut Pandang Menyempit (Perlahankan Nada)',
          }
        : {
            en: 'Prefrontal Clarity Intact (Ready for Dialogue)',
            bm: 'Kejelasan Prefrontal Terjaga (Sedia Berdialog)',
          };

    const alertNote: BilingualText = isHighHijack
      ? subject === 'parent'
        ? {
            en: 'Ekman & Sapolsky: High cortisol plus body-budget depletion puts your mind in a refractory blind spot where every reply feels like an attack and motivated reasoning justifies harshness.',
            bm: 'Ekman & Sapolsky: Kortisol tinggi dan tenaga badan yang susut memasukkan minda ke titik buta refrakter sehingga setiap jawapan terasa seperti serangan.',
          }
        : {
            en: 'Sapolsky & Barrett: An immature prefrontal cortex under high load cannot absorb lectures. What looks like defiance is an overloaded body budget.',
            bm: 'Sapolsky & Barrett: Korteks prefrontal anak yang belum matang di bawah tekanan tinggi tidak mampu menyerap leteran. Itu tanda tenaga badan yang sarat.',
          }
      : isMediumHijack
        ? {
            en: 'Barrett & Pinker: Rising stress narrows working memory and nudges myside bias. Name the body sensation and lower speed before problem-solving.',
            bm: 'Barrett & Pinker: Tekanan meningkat menyempitkan ingatan kerja dan mengundang bias diri. Namakan sensasi tubuh sebelum menyelesaikan masalah.',
          }
        : {
            en: 'Damasio & Konnikova: Regulated emotion informs wise judgment rather than clouding it. Attention is wide enough to hear nuance.',
            bm: 'Damasio & Konnikova: Emosi yang terkawal membantu pertimbangan bijak, bukan mengaburkannya. Tumpuan cukup luas untuk mendengar nuansa.',
          };

    const deescalationScript: BilingualText = isHighHijack
      ? subject === 'parent'
        ? {
            en: 'My body budget is too low and my voice is getting sharp. I love you, I am pausing for 10 minutes to drink water and breathe, and then we will talk fairly.',
            bm: 'Tenaga badan saya sedang rendah dan suara saya mula keras. Saya sayangkan awak, saya berhenti 10 minit untuk minum air dan bernafas, selepas itu kita berbincang dengan adil.',
          }
        : {
            en: 'Your alarm is loud and your thinking brain needs a break. No lecture right now. Let us step away, get cool water, and revisit this when shoulders drop.',
            bm: 'Penggera emosi sedang kuat dan otak pemikir perlukan rehat. Tiada ceramah sekarang. Mari berehat sekejap, minum air sejuk, dan bincang semula bila tenang.',
          }
      : {
          en: 'I can feel tension rising on both sides. Let us slow down, name what each of us really needs, and protect respect while we solve this.',
          bm: 'Kita rasa ketegangan mula naik. Mari perlahankan rentak, nyatakan apa yang masing-masing perlukan, dan pelihara adab semasa mencari jalan.',
        };

    const colorVar = isHighHijack
      ? 'var(--accent-primary)'
      : isMediumHijack
        ? 'var(--pillar-practice)'
        : 'var(--pillar-islamic)';

    return {
      pfcScore,
      refractoryRisk,
      motivatedReasoningRisk,
      conflictBucket,
      statusLabel,
      alertNote,
      deescalationScript,
      colorVar,
    };
  }, [subject, depletion, trigger]);

  const activePathway =
    LOVE_PATHWAYS.find((p) => p.id === selectedPathwayId) ?? LOVE_PATHWAYS[0];

  const activeSexEd =
    SEX_ED_STAGES.find((s) => s.id === sexEdStage) ?? SEX_ED_STAGES[0];

  const chemistryBars = useMemo(() => {
    if (selectedPathwayId === 'unregulated-infatuation') {
      return [
        {
          label: { en: 'VTA Dopamine Surge', bm: 'Lonjakan Dopamin VTA' },
          value: 92,
          colorVar: 'var(--accent-primary)',
        },
        {
          label: { en: 'Prefrontal Critical Judgment', bm: 'Pertimbangan Kritis PFC' },
          value: 22,
          colorVar: 'var(--pillar-science)',
        },
        {
          label: { en: 'Refractory Blind-Spot Risk', bm: 'Risiko Titik Buta Refrakter' },
          value: 86,
          colorVar: 'var(--pillar-practice)',
        },
        {
          label: { en: 'Long-Term Covenant Stability', bm: 'Kestabilan Ikatan Jangka Panjang' },
          value: 28,
          colorVar: 'var(--pillar-islamic)',
        },
      ];
    }
    return [
      {
        label: { en: 'Balanced Reward & Restraint', bm: 'Keseimbangan Ganjaran & Kawalan' },
        value: 74,
        colorVar: 'var(--pillar-practice)',
      },
      {
        label: { en: 'Prefrontal Critical Judgment', bm: 'Pertimbangan Kritis PFC' },
        value: 90,
        colorVar: 'var(--pillar-science)',
      },
      {
        label: { en: 'Oxytocin / Vasopressin Bond', bm: 'Ikatan Oksitosin & Vasopresin' },
        value: 92,
        colorVar: 'var(--pillar-islamic)',
      },
      {
        label: { en: 'Dignity & Protection Against Harm', bm: 'Maruah & Perlindungan Mudarat' },
        value: 95,
        colorVar: 'var(--pillar-islamic)',
      },
    ];
  }, [selectedPathwayId]);

  const handleListenConflict = () => {
    onPlayAudio({
      id: `neurobiology-conflict-${conflictMetrics.conflictBucket}`,
      title: {
        en: 'Conflict & Emotional Hijack Reset',
        bm: 'Penetapan Semula Konflik & Rampasan Emosi',
      },
      subtitle: conflictMetrics.statusLabel,
      segments: [
        {
          heading: { en: 'Current Brain State', bm: 'Keadaan Otak Semasa' },
          text: conflictMetrics.alertNote,
        },
        {
          heading: { en: 'De-escalation Script', bm: 'Skrip Meredakan Keadaan' },
          text: conflictMetrics.deescalationScript,
        },
      ],
    });
  };

  const handleListenPathway = () => {
    if (!activePathway) return;
    onPlayAudio({
      id: `love-pathway-${activePathway.id}`,
      title: activePathway.title,
      subtitle: activePathway.subtitle,
      segments: [
        {
          heading: { en: 'Dopamine & Prefrontal Judgment', bm: 'Dopamin & Pertimbangan Prefrontal' },
          text: {
            en: `${activePathway.dopamineState.en} ${activePathway.prefrontalJudgment.en}`,
            bm: `${activePathway.dopamineState.bm} ${activePathway.prefrontalJudgment.bm}`,
          },
        },
        {
          heading: { en: 'Attachment & Long-Term Outcome', bm: 'Ikatan Kasih & Kesan Jangka Panjang' },
          text: {
            en: `${activePathway.oxytocinAttachment.en} ${activePathway.cognitiveAndSocialOutcome.en}`,
            bm: `${activePathway.oxytocinAttachment.bm} ${activePathway.cognitiveAndSocialOutcome.bm}`,
          },
        },
      ],
    });
  };

  const handleListenSexEd = () => {
    if (!activeSexEd) return;
    onPlayAudio({
      id: `sexed-${activeSexEd.id}`,
      title: activeSexEd.title,
      subtitle: activeSexEd.ageRange,
      segments: [
        {
          heading: { en: 'Core Developmental Theme', bm: 'Tema Perkembangan Teras' },
          text: activeSexEd.coreTheme,
        },
        {
          heading: { en: 'Parent Script to Use', bm: 'Skrip Untuk Ibu & Ayah' },
          text: activeSexEd.parentScript.trySaying,
        },
        {
          heading: { en: 'Wisdom & Universal Anchor', bm: 'Sandaran Hikmah & Sejagat' },
          text: activeSexEd.islamicAndUniversalAnchor,
        },
      ],
    });
  };

  const handleListenThinker = (thinker: NeurobiologyThinker) => {
    onPlayAudio({
      id: `thinker-${thinker.id}`,
      title: { en: thinker.name, bm: thinker.name },
      subtitle: thinker.field,
      segments: [
        {
          heading: { en: 'Core Discovery', bm: 'Penemuan Teras' },
          text: thinker.coreDiscovery,
        },
        {
          heading: { en: 'For Parents in Conflict', bm: 'Untuk Ibu & Ayah Ketika Konflik' },
          text: thinker.forParentsInConflict,
        },
        {
          heading: { en: 'For Understanding Children', bm: 'Memahami Anak' },
          text: thinker.forUnderstandingChildren,
        },
      ],
    });
  };

  return (
    <section
      aria-labelledby="neurobiology-love-heading"
      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 sm:p-8"
    >
      <div className="border-b border-[var(--border-hairline)] pb-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-[var(--pillar-science)]">
          {lang === 'bm'
            ? 'Ekman · Sapolsky · Barrett · Konnikova · Pinker · Fisher · Lembke · Haidt'
            : 'Ekman · Sapolsky · Barrett · Konnikova · Pinker · Fisher · Lembke · Haidt'}
        </p>
        <h2
          id="neurobiology-love-heading"
          className="mt-1 font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl"
        >
          {lang === 'bm'
            ? 'Makmal Neurobiologi Emosi, Biologi Cinta & Pendidikan Maruah'
            : 'Neurobiology of Emotion, Biology of Love & Holistic Dignity Lab'}
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          {lang === 'bm'
            ? 'Fahami mengapa emosi yang memuncak atau cinta yang tidak terkawal boleh membutakan pertimbangan akal buat sementara, serta cara ayah dan ibu memupuk kejernihan hati, sempadan diri, dan kasih sayang yang bermaruah.'
            : 'Explore how high emotion or unregulated infatuation temporarily silences prefrontal judgment, and how parents can cultivate emotional clarity, boundary safety, and dignified love.'}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {SUB_VIEWS.map((sv) => {
            const active = subView === sv.id;
            return (
              <button
                key={sv.id}
                type="button"
                onClick={() => handleSelectSubView(sv.id)}
                aria-pressed={active}
                className={`min-h-[44px] rounded-lg border px-3.5 py-2 text-xs font-semibold ${
                  active
                    ? 'border-[var(--pillar-science)] bg-[var(--pillar-science)] text-[var(--on-accent)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
                }`}
              >
                {sv.label[lang]}
              </button>
            );
          })}
        </div>
      </div>

      {subView === 'conflict' && (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                {lang === 'bm' ? 'Siapa Sedang Tergugat?' : 'Who Is Experiencing Trigger?'}
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {(
                  [
                    {
                      id: 'parent',
                      label: { en: 'Parent in Conflict', bm: 'Ibu/Ayah Dalam Konflik' },
                    },
                    {
                      id: 'child',
                      label: { en: 'Child / Teen in Conflict', bm: 'Anak / Remaja' },
                    },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSubject(opt.id)}
                    aria-pressed={subject === opt.id}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold ${
                      subject === opt.id
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    {opt.label[lang]}
                  </button>
                ))}
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <label htmlFor="body-budget-slider" className="text-[var(--ink-primary)]">
                      {lang === 'bm'
                        ? 'Kehabisan Bajet Badan (Barrett: Lapar/Penat)'
                        : 'Body Budget Depletion (Barrett: Fatigue/Hunger)'}
                    </label>
                    <span className="tabular-nums text-[var(--pillar-practice)]">
                      {depletion} / 10
                    </span>
                  </div>
                  <input
                    id="body-budget-slider"
                    type="range"
                    min={0}
                    max={10}
                    step={1}
                    value={depletion}
                    onChange={(e) => setDepletion(Number(e.target.value))}
                    className="mt-1.5 w-full accent-[var(--pillar-practice)]"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <label htmlFor="emotional-trigger-slider" className="text-[var(--ink-primary)]">
                      {lang === 'bm'
                        ? 'Tahap Rangsangan Emosi (Ekman)'
                        : 'Emotional Trigger Intensity (Ekman)'}
                    </label>
                    <span className="tabular-nums text-[var(--accent-primary)]">
                      {trigger} / 10
                    </span>
                  </div>
                  <input
                    id="emotional-trigger-slider"
                    type="range"
                    min={0}
                    max={10}
                    step={1}
                    value={trigger}
                    onChange={(e) => setTrigger(Number(e.target.value))}
                    className="mt-1.5 w-full accent-[var(--accent-primary)]"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-7">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Activity
                    className="h-4 w-4"
                    style={{ color: conflictMetrics.colorVar }}
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                    {conflictMetrics.statusLabel[lang]}
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {onSharePoster && (
                    <button
                      type="button"
                      onClick={() => onSharePoster(buildNeuroSubviewPoster('conflict'))}
                      aria-label={
                        lang === 'bm'
                          ? 'Poster Infografik: Konflik & Rampasan Emosi'
                          : 'Infographic Poster: Conflict & Emotional Hijack'
                      }
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-primary)]"
                    >
                      <Share2 className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                      <span>{lang === 'bm' ? 'Poster Infografik' : 'Infographic Poster'}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleListenConflict}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-3 py-1.5 text-xs font-semibold text-[var(--on-accent)]"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === 'bm' ? 'Dengar Panduan' : 'Listen'}</span>
                  </button>
                </div>
              </div>

              {/* SVG Neurobiology Gauge */}
              <svg
                viewBox="0 0 420 108"
                className="mt-4 w-full"
                role="img"
                aria-label={
                  lang === 'bm'
                    ? `Kejelasan prefrontal ${conflictMetrics.pfcScore}%, risiko titik buta ${conflictMetrics.refractoryRisk}%`
                    : `Prefrontal rationality ${conflictMetrics.pfcScore}%, refractory blind-spot risk ${conflictMetrics.refractoryRisk}%`
                }
              >
                <text x="0" y="16" fill="var(--ink-primary)" fontSize="11.5" fontWeight="600">
                  {lang === 'bm' ? 'Rasionaliti Prefrontal' : 'Prefrontal Rationality'} ({conflictMetrics.pfcScore}%)
                </text>
                <rect x="0" y="22" width="420" height="12" rx="6" fill="var(--bg-recess)" />
                <rect
                  x="0"
                  y="22"
                  width="420"
                  height="12"
                  rx="6"
                  fill="var(--pillar-islamic)"
                  style={{
                    transform: `scaleX(${conflictMetrics.pfcScore / 100})`,
                    transformOrigin: 'left center',
                    transitionProperty: 'transform',
                    transitionDuration: '280ms',
                  }}
                />

                <text x="0" y="54" fill="var(--ink-primary)" fontSize="11.5" fontWeight="600">
                  {lang === 'bm'
                    ? 'Risiko Titik Buta Refrakter (Ekman)'
                    : 'Refractory Blind-Spot Risk (Ekman)'}{' '}
                  ({conflictMetrics.refractoryRisk}%)
                </text>
                <rect x="0" y="60" width="420" height="12" rx="6" fill="var(--bg-recess)" />
                <rect
                  x="0"
                  y="60"
                  width="420"
                  height="12"
                  rx="6"
                  fill="var(--accent-primary)"
                  style={{
                    transform: `scaleX(${conflictMetrics.refractoryRisk / 100})`,
                    transformOrigin: 'left center',
                    transitionProperty: 'transform',
                    transitionDuration: '280ms',
                  }}
                />

                <text x="0" y="92" fill="var(--ink-primary)" fontSize="11.5" fontWeight="600">
                  {lang === 'bm'
                    ? 'Amaran Bias Motivated Reasoning (Pinker)'
                    : 'Motivated Reasoning Alert (Pinker)'}{' '}
                  ({conflictMetrics.motivatedReasoningRisk}%)
                </text>
                <rect x="0" y="98" width="420" height="10" rx="5" fill="var(--bg-recess)" />
                <rect
                  x="0"
                  y="98"
                  width="420"
                  height="10"
                  rx="5"
                  fill="var(--pillar-practice)"
                  style={{
                    transform: `scaleX(${conflictMetrics.motivatedReasoningRisk / 100})`,
                    transformOrigin: 'left center',
                    transitionProperty: 'transform',
                    transitionDuration: '280ms',
                  }}
                />
              </svg>

              <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {conflictMetrics.alertNote[lang]}
              </p>

              <div
                className="mt-4 rounded-lg border-l-4 bg-[var(--bg-recess)] p-4"
                style={{ borderLeftColor: conflictMetrics.colorVar }}
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                  {lang === 'bm' ? 'Skrip Penstabilan Segera' : 'Immediate De-escalation Script'}
                </p>
                <p className="mt-1 text-sm font-medium leading-relaxed text-[var(--ink-primary)]">
                  {conflictMetrics.deescalationScript[lang]}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {subView === 'love' && activePathway && (
        <div className="mt-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {LOVE_PATHWAYS.map((pathway) => {
                const active = pathway.id === selectedPathwayId;
                return (
                  <div
                    key={pathway.id}
                    className={`flex min-w-0 items-center gap-1 rounded-lg border p-1 ${
                      active
                        ? pathway.id === 'covenant-first-love'
                          ? 'border-[var(--pillar-islamic)] bg-[var(--pillar-islamic)] text-[var(--on-accent)]'
                          : 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--on-accent)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedPathwayId(pathway.id)}
                      aria-pressed={active}
                      className="min-h-[44px] min-w-0 rounded-md px-3 py-2 text-left text-sm font-semibold"
                    >
                      {pathway.title[lang]}
                    </button>
                    {onSharePoster && (
                      <button
                        type="button"
                        onClick={() => onSharePoster(buildLovePathwayPoster(pathway))}
                        aria-label={
                          lang === 'bm'
                            ? `Poster: ${pathway.title.bm}`
                            : `Poster: ${pathway.title.en}`
                        }
                        className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-primary)]"
                      >
                        <Share2 className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                        <span>Poster</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {onSharePoster && (
                <button
                  type="button"
                  onClick={() => onSharePoster(buildNeuroSubviewPoster('love'))}
                  aria-label={
                    lang === 'bm'
                      ? 'Poster Infografik: Biologi Cinta'
                      : 'Infographic Poster: Biology of Love'
                  }
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-primary)]"
                >
                  <Share2 className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>{lang === 'bm' ? 'Poster Infografik' : 'Infographic Poster'}</span>
                </button>
              )}
              <button
                type="button"
                onClick={handleListenPathway}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-3.5 py-2 text-xs font-semibold text-[var(--on-accent)]"
              >
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'bm' ? 'Dengar Perbandingan' : 'Listen to Pathway'}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 lg:col-span-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[var(--pillar-science)]">
                <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                <span>
                  {lang === 'bm'
                    ? 'Profil Kimia Otak (Helen Fisher & Anna Lembke)'
                    : 'Brain Chemistry Profile (Fisher & Lembke)'}
                </span>
              </div>
              <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                {activePathway.subtitle[lang]}
              </p>

              <svg
                viewBox="0 0 360 190"
                className="mt-4 w-full"
                role="img"
                aria-label={activePathway.title[lang]}
              >
                {chemistryBars.map((bar, idx) => {
                  const yBase = idx * 46;
                  return (
                    <g key={bar.label.en}>
                      <text
                        x="0"
                        y={yBase + 14}
                        fill="var(--ink-primary)"
                        fontSize="11"
                        fontWeight="600"
                      >
                        {bar.label[lang]} ({bar.value}%)
                      </text>
                      <rect
                        x="0"
                        y={yBase + 21}
                        width="360"
                        height="12"
                        rx="6"
                        fill="var(--bg-recess)"
                      />
                      <rect
                        x="0"
                        y={yBase + 21}
                        width="360"
                        height="12"
                        rx="6"
                        fill={bar.colorVar}
                        style={{
                          transform: `scaleX(${bar.value / 100})`,
                          transformOrigin: 'left center',
                          transitionProperty: 'transform',
                          transitionDuration: '320ms',
                        }}
                      />
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="space-y-4 lg:col-span-7">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--pillar-practice)]">
                    {lang === 'bm' ? 'Keadaan Dopamin' : 'Dopamine State'}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {activePathway.dopamineState[lang]}
                  </p>
                </div>
                <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--pillar-science)]">
                    {lang === 'bm' ? 'Pertimbangan Prefrontal' : 'Prefrontal Judgment'}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {activePathway.prefrontalJudgment[lang]}
                  </p>
                </div>
                <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--pillar-islamic)]">
                    {lang === 'bm' ? 'Ikatan Oksitosin' : 'Oxytocin Attachment'}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {activePathway.oxytocinAttachment[lang]}
                  </p>
                </div>
                <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-primary)]">
                    {lang === 'bm' ? 'Kesan Kognitif & Sosial' : 'Cognitive & Social Outcome'}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {activePathway.cognitiveAndSocialOutcome[lang]}
                  </p>
                </div>
              </div>

              <div className="rounded-lg bg-[var(--bg-recess)] p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-primary)]">
                  {lang === 'bm'
                    ? 'Panduan Perlindungan Untuk Keluarga & Remaja'
                    : 'Protective Guidance for Parents & Youth'}
                </p>
                <ul className="mt-2 space-y-1.5 text-sm text-[var(--ink-secondary)]">
                  {activePathway.protectiveGuidance.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Sparkles
                        className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--pillar-islamic)]"
                        aria-hidden="true"
                      />
                      <span>{item[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {subView === 'sexed' && activeSexEd && (
        <div className="mt-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {SEX_ED_STAGES.map((stageItem) => {
                const active = stageItem.id === activeSexEd.id;
                return (
                  <button
                    key={stageItem.id}
                    type="button"
                    onClick={() => setSexEdStage(stageItem.id)}
                    aria-pressed={active}
                    className={`rounded-md border px-3 py-1.5 text-xs font-semibold ${
                      active
                        ? 'border-[var(--pillar-islamic)] bg-[var(--pillar-islamic)] text-[var(--on-accent)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    {stageItem.ageRange[lang]}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {onSharePoster && (
                <button
                  type="button"
                  onClick={() => onSharePoster(buildSexEdStagePoster(activeSexEd))}
                  aria-label={
                    lang === 'bm'
                      ? `Poster Infografik: ${activeSexEd.title.bm}`
                      : `Infographic Poster: ${activeSexEd.title.en}`
                  }
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--pillar-islamic)]"
                >
                  <Share2 className="h-3.5 w-3.5 text-[var(--pillar-islamic)]" aria-hidden="true" />
                  <span>{lang === 'bm' ? 'Poster Infografik' : 'Infographic Poster'}</span>
                </button>
              )}
              <button
                type="button"
                onClick={handleListenSexEd}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-3.5 py-2 text-xs font-semibold text-[var(--on-accent)]"
              >
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'bm' ? 'Dengar Panduan Usia' : 'Listen to Stage Guide'}</span>
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--pillar-islamic)]">
                  {activeSexEd.ageRange[lang]}
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[var(--ink-primary)]">
                  {activeSexEd.title[lang]}
                </h3>
              </div>
              <Shield className="h-6 w-6 text-[var(--pillar-islamic)]" aria-hidden="true" />
            </div>

            <p className="mt-4 text-sm font-medium leading-relaxed text-[var(--ink-primary)]">
              {activeSexEd.coreTheme[lang]}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--pillar-science)]">
                  {lang === 'bm' ? 'Apa Yang Perlu Diajar' : 'What to Teach'}
                </p>
                <ul className="mt-2.5 space-y-2 text-sm text-[var(--ink-secondary)]">
                  {activeSexEd.whatToTeach.map((item, idx) => (
                    <li key={idx} className="leading-relaxed">
                      • {item[lang]}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-primary)]">
                  {lang === 'bm'
                    ? 'Benteng Digital & Sosial'
                    : 'Digital & Social Guardrails'}
                </p>
                <ul className="mt-2.5 space-y-2 text-sm text-[var(--ink-secondary)]">
                  {activeSexEd.digitalAndSocialGuardrails.map((item, idx) => (
                    <li key={idx} className="leading-relaxed">
                      • {item[lang]}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-5 rounded-lg bg-[var(--bg-recess)] p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                {activeSexEd.parentScript.situation[lang]}
              </p>
              <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="border-l-2 border-[var(--border-strong)] pl-3">
                  <p className="text-xs font-semibold text-[var(--ink-muted)]">
                    {lang === 'bm' ? 'Daripada berkata' : 'Instead of'}
                  </p>
                  <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                    {stripOuterQuotes(activeSexEd.parentScript.insteadOf[lang])}
                  </p>
                </div>
                <div className="border-l-2 border-[var(--pillar-islamic)] pl-3">
                  <p className="text-xs font-semibold text-[var(--pillar-islamic)]">
                    {lang === 'bm' ? 'Cuba ucapkan' : 'Try saying'}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--ink-primary)]">
                    {stripOuterQuotes(activeSexEd.parentScript.trySaying[lang])}
                  </p>
                </div>
              </div>
              <p className="mt-3 border-t border-[var(--border-hairline)] pt-2.5 text-xs text-[var(--ink-secondary)]">
                {activeSexEd.parentScript.whyItWorks[lang]}
              </p>
            </div>

            <div className="mt-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--pillar-islamic)]">
                {lang === 'bm'
                  ? 'Sandaran Islam & Nilai Sejagat'
                  : 'Islamic & Universal Anchor'}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {activeSexEd.islamicAndUniversalAnchor[lang]}
              </p>
            </div>
          </div>
        </div>
      )}

      {subView === 'pioneers' && (
        <div className="mt-6 space-y-4">
          {onSharePoster && (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="min-w-0 text-xs font-semibold uppercase tracking-wide text-[var(--pillar-science)]">
                {lang === 'bm'
                  ? '10 Perintis Sains Neurobiologi & Emosi'
                  : '10 Pioneers of Emotion & Neurobiology'}
              </p>
              <button
                type="button"
                onClick={() => onSharePoster(buildNeuroSubviewPoster('pioneers'))}
                aria-label={
                  lang === 'bm'
                    ? 'Poster Infografik: 10 Perintis Neurobiologi'
                    : 'Infographic Poster: 10 Neurobiology Pioneers'
                }
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-primary)]"
              >
                <Share2 className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>{lang === 'bm' ? 'Poster Infografik' : 'Infographic Poster'}</span>
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {NEUROBIOLOGY_THINKERS.map((thinker) => {
            const expanded = expandedThinkerId === thinker.id;
            return (
              <article
                key={thinker.id}
                className="min-w-0 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wide text-[var(--pillar-science)]">
                      {thinker.field[lang]}
                    </p>
                    <h3 className="mt-0.5 font-display text-xl font-semibold text-[var(--ink-primary)]">
                      {thinker.name}
                    </h3>
                    <p className="text-xs italic text-[var(--ink-muted)]">
                      {thinker.landmarkWork}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    {onSharePoster && (
                      <button
                        type="button"
                        onClick={() => onSharePoster(buildThinkerPoster(thinker))}
                        aria-label={
                          lang === 'bm'
                            ? `Poster: ${thinker.name}`
                            : `Poster: ${thinker.name}`
                        }
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-primary)]"
                      >
                        <Share2 className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                        <span>Poster</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleListenThinker(thinker)}
                      aria-label={
                        lang === 'bm'
                          ? `Dengar ringkasan ${thinker.name}`
                          : `Listen to summary of ${thinker.name}`
                      }
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[var(--accent-primary)]"
                    >
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedThinkerId(expanded ? '' : thinker.id)
                      }
                      aria-expanded={expanded}
                      aria-label={
                        expanded
                          ? lang === 'bm'
                            ? `Tutup butiran ${thinker.name}`
                            : `Collapse ${thinker.name}`
                          : lang === 'bm'
                            ? `Buka butiran ${thinker.name}`
                            : `Expand ${thinker.name}`
                      }
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)]"
                    >
                      {expanded ? (
                        <ChevronUp className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {thinker.coreDiscovery[lang]}
                </p>

                {expanded && (
                  <div className="mt-4 space-y-3 border-t border-[var(--border-hairline)] pt-4">
                    <div>
                      <p className="text-xs font-semibold text-[var(--accent-primary)]">
                        {lang === 'bm'
                          ? 'Untuk Ibu & Ayah Ketika Konflik'
                          : 'For Parents in Conflict'}
                      </p>
                      <p className="mt-0.5 text-sm text-[var(--ink-secondary)]">
                        {thinker.forParentsInConflict[lang]}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[var(--pillar-science)]">
                        {lang === 'bm'
                          ? 'Memahami Anak & Remaja'
                          : 'For Understanding Children'}
                      </p>
                      <p className="mt-0.5 text-sm text-[var(--ink-secondary)]">
                        {thinker.forUnderstandingChildren[lang]}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[var(--pillar-islamic)]">
                        {lang === 'bm'
                          ? 'Jambatan Hikmah & Batasan'
                          : 'Caution & Wisdom Bridge'}
                      </p>
                      <p className="mt-0.5 text-sm text-[var(--ink-secondary)]">
                        {thinker.cautionOrBridge[lang]}
                      </p>
                    </div>
                    <p className="flex items-center gap-1.5 text-xs text-[var(--ink-muted)]">
                      <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{thinker.verifiedSource}</span>
                    </p>
                  </div>
                )}
              </article>
            );
          })}
          </div>
        </div>
      )}
    </section>
  );
}
