import { useEffect, useState } from 'react';
import { BookOpen, Share2, Volume2 } from 'lucide-react';
import type { AgeStageId, Lang } from '../../types/parenting';
import type { AudioTrack } from '../../audio/speechEngine';
import type { StudioTarbiyahId } from '../../data/videos/studioScenarioTarbiyahVideos';
import { AGE_STAGE_LABELS, t } from '../../data/uiCopy';
import {
  TARBIYAH_WEDGES,
  buildTarbiyahWedgeAudioTrack,
} from '../../data/interactiveLabs';
import {
  buildTarbiyahWedgePoster,
  type SharePosterPayload,
} from '../../data/sharePosterCopy';

const STAGE_IDS: AgeStageId[] = [
  'newborn',
  'toddler',
  'early',
  'middle',
  'teen',
  'adult',
];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeWedge(
  cx: number,
  cy: number,
  innerR: number,
  outerR: number,
  startAngle: number,
  endAngle: number
) {
  const p1 = polarToCartesian(cx, cy, outerR, startAngle);
  const p2 = polarToCartesian(cx, cy, outerR, endAngle);
  const p3 = polarToCartesian(cx, cy, innerR, endAngle);
  const p4 = polarToCartesian(cx, cy, innerR, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return [
    `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
    'Z',
  ].join(' ');
}

export function TarbiyahWheelLab({
  lang,
  activeChildStage,
  selectedWedgeId: controlledWedgeId,
  onWedgeChange,
  onOpenBook,
  onPlayAudio,
  onSharePoster,
}: {
  lang: Lang;
  activeChildStage?: AgeStageId;
  selectedWedgeId?: StudioTarbiyahId;
  onWedgeChange?: (id: StudioTarbiyahId) => void;
  onOpenBook: (n: number) => void;
  onPlayAudio: (track: AudioTrack) => void;
  onSharePoster?: (payload: SharePosterPayload) => void;
}) {
  const [internalSelectedId, setInternalSelectedId] = useState<StudioTarbiyahId>(
    controlledWedgeId ?? TARBIYAH_WEDGES[0].id
  );
  const [stage, setStage] = useState<AgeStageId>(activeChildStage ?? 'early');

  const selectedId = controlledWedgeId ?? internalSelectedId;

  const handleSelectWedge = (id: StudioTarbiyahId) => {
    if (controlledWedgeId === undefined) {
      setInternalSelectedId(id);
    }
    onWedgeChange?.(id);
  };

  useEffect(() => {
    if (activeChildStage) {
      setStage(activeChildStage);
    }
  }, [activeChildStage]);

  const activeWedge =
    TARBIYAH_WEDGES.find((w) => w.id === selectedId) ?? TARBIYAH_WEDGES[0];

  const wedgeSpan = 360 / TARBIYAH_WEDGES.length;

  return (
    <section
      aria-labelledby="tarbiyah-wheel-heading"
      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--pillar-islamic)]">
            {lang === 'bm'
              ? 'Buku #36 · Abdullah Nasih Ulwan & Hikmah Klasik'
              : 'Book #36 · Abdullah Nasih Ulwan & Classical Wisdom'}
          </p>
          <h2
            id="tarbiyah-wheel-heading"
            className="mt-1 font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl"
          >
            {lang === 'bm'
              ? 'Roda Asuhan Menyeluruh · 7 Teras Tarbiyah'
              : 'Holistic Nurture Wheel · 7 Pillars of Tarbiyah'}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {lang === 'bm'
              ? 'Pilih mana-mana daripada tujuh teras di kompas untuk melihat tindakan praktikal yang dilaraskan mengikut fasa usia anak anda.'
              : 'Select any of the seven compass domains to reveal concrete daily practices tailored to your child’s current developmental stage.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onSharePoster && (
            <button
              type="button"
              onClick={() => onSharePoster(buildTarbiyahWedgePoster(activeWedge))}
              aria-label={
                lang === 'bm'
                  ? `Poster Infografik: ${activeWedge.name.bm}`
                  : `Infographic Poster: ${activeWedge.name.en}`
              }
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm font-semibold text-[var(--ink-primary)] hover:border-[var(--pillar-islamic)]"
            >
              <Share2 className="h-4 w-4 text-[var(--pillar-islamic)]" aria-hidden="true" />
              <span>{lang === 'bm' ? 'Poster Infografik' : 'Infographic Poster'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onPlayAudio(buildTarbiyahWedgeAudioTrack(activeWedge, stage))}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--pillar-islamic)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)]"
          >
            <Volume2 className="h-4 w-4" aria-hidden="true" />
            <span>{lang === 'bm' ? 'Dengar Teras Ini' : 'Listen to Pillar'}</span>
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="flex flex-col items-center lg:col-span-5">
          <svg
            viewBox="0 0 340 340"
            className="h-auto w-full max-w-[330px]"
            role="group"
            aria-label={
              lang === 'bm'
                ? 'Kompas interaktif 7 teras tarbiyah'
                : 'Interactive 7-pillar holistic nurture compass'
            }
          >
            {TARBIYAH_WEDGES.map((wedge, idx) => {
              const startAngle = idx * wedgeSpan + 1.5;
              const endAngle = (idx + 1) * wedgeSpan - 1.5;
              const midAngle = (startAngle + endAngle) / 2;
              const selected = wedge.id === activeWedge.id;
              const labelPos = polarToCartesian(170, 170, 108, midAngle);
              const pathD = describeWedge(
                170,
                170,
                56,
                selected ? 156 : 148,
                startAngle,
                endAngle
              );

              return (
                <g
                  key={wedge.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={selected}
                  aria-label={`${wedge.shortLabel[lang]} - ${wedge.name[lang]}`}
                  onClick={() => handleSelectWedge(wedge.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectWedge(wedge.id);
                    }
                  }}
                  className="cursor-pointer focus:outline-none tarbiyah-wedge"
                >
                  <path
                    d={pathD}
                    fill={selected ? wedge.pillarColorVar : 'var(--bg-recess)'}
                    stroke={selected ? 'var(--ink-primary)' : 'var(--border-strong)'}
                    strokeWidth={selected ? 2 : 1.2}
                    style={{
                      transitionProperty: 'fill, stroke',
                      transitionDuration: '200ms',
                    }}
                  />
                  <text
                    x={labelPos.x}
                    y={labelPos.y + 4}
                    textAnchor="middle"
                    fill={selected ? 'var(--on-accent)' : 'var(--ink-primary)'}
                    fontSize="11.5"
                    fontWeight="700"
                    pointerEvents="none"
                  >
                    {wedge.shortLabel[lang]}
                  </text>
                </g>
              );
            })}

            <circle
              cx="170"
              cy="170"
              r="46"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <text
              x="170"
              y="165"
              textAnchor="middle"
              fill="var(--ink-primary)"
              fontSize="12"
              fontWeight="700"
            >
              {lang === 'bm' ? 'Amanah' : 'Amanah'}
            </text>
            <text
              x="170"
              y="182"
              textAnchor="middle"
              fill="var(--ink-muted)"
              fontSize="10"
            >
              {lang === 'bm' ? '7 Teras' : '7 Pillars'}
            </text>
          </svg>

          <div className="mt-4 flex flex-wrap justify-center gap-1.5">
            {TARBIYAH_WEDGES.map((w) => {
              const selected = w.id === activeWedge.id;
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => handleSelectWedge(w.id)}
                  aria-pressed={selected}
                  className={`min-h-[44px] rounded-md border px-3 py-1.5 text-xs font-semibold ${
                    selected
                      ? 'border-[var(--pillar-islamic)] bg-[var(--pillar-islamic)] text-[var(--on-accent)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {w.shortLabel[lang]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-5 lg:col-span-7">
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recess)] p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                {activeWedge.name[lang]}
              </h3>
              <span className="font-arabic text-xl text-[var(--pillar-islamic)]" dir="rtl">
                {activeWedge.arabicTerm}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {activeWedge.essence[lang]}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
              {lang === 'bm'
                ? 'Langkah Praktikal Mengikut Tahap Usia'
                : 'Concrete Action for Age Stage'}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {STAGE_IDS.map((id) => {
                const active = stage === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setStage(id)}
                    aria-pressed={active}
                    className={`rounded-md border px-2.5 py-1 text-xs font-medium ${
                      active
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    {t(AGE_STAGE_LABELS[id], lang)}
                  </button>
                );
              })}
            </div>

            <div className="mt-3 rounded-lg border-l-4 border-[var(--pillar-islamic)] bg-[var(--bg-canvas)] p-4">
              <p className="text-sm font-medium leading-relaxed text-[var(--ink-primary)]">
                {activeWedge.stageActions[stage][lang]}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--pillar-islamic)]">
                {lang === 'bm' ? 'Teras Hikmah Nabawi' : 'Prophetic Wisdom Anchor'}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {activeWedge.propheticAnchor[lang]}
              </p>
            </div>

            <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--pillar-science)]">
                {lang === 'bm' ? 'Selari Dengan Sains Otak' : 'Developmental Science Parallel'}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {activeWedge.scienceParallel[lang]}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-muted)]">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              {lang === 'bm' ? 'Rujukan Buku:' : 'Source Books:'}
            </span>
            {activeWedge.bookNumbers.map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => onOpenBook(num)}
                className="rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-0.5 text-xs font-semibold tabular-nums text-[var(--ink-primary)] hover:border-[var(--accent-primary)]"
              >
                #{num}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
