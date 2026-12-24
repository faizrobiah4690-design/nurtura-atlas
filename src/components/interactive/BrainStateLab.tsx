import { useEffect, useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, AlertTriangle, Share2, ShieldAlert, Volume2 } from 'lucide-react';
import type { Lang } from '../../types/parenting';
import type { AudioTrack } from '../../audio/speechEngine';
import type { StudioBrainZoneId } from '../../data/videos/studioDeepLabVideos';
import {
  BRAIN_STATE_ZONES,
  buildBrainZoneAudioTrack,
} from '../../data/interactiveLabs';
import {
  buildBrainZonePoster,
  type SharePosterPayload,
} from '../../data/sharePosterCopy';

const ZONE_REPRESENTATIVE_STRESS: Record<StudioBrainZoneId, number> = {
  calm: 1,
  spark: 4,
  flipping: 7,
  storm: 10,
};

function getZoneForStress(level: number) {
  return (
    BRAIN_STATE_ZONES.find(
      (z) => level >= z.minStress && level <= z.maxStress
    ) ?? BRAIN_STATE_ZONES[0]
  );
}

export function BrainStateLab({
  lang,
  activeZoneId,
  onZoneChange,
  onOpenBook,
  onPlayAudio,
  onSharePoster,
}: {
  lang: Lang;
  activeZoneId?: StudioBrainZoneId;
  onZoneChange?: (zoneId: StudioBrainZoneId) => void;
  onOpenBook: (n: number) => void;
  onPlayAudio: (track: AudioTrack) => void;
  onSharePoster?: (payload: SharePosterPayload) => void;
}) {
  const [stressLevel, setStressLevel] = useState<number>(() =>
    activeZoneId ? ZONE_REPRESENTATIVE_STRESS[activeZoneId] : 7
  );

  useEffect(() => {
    if (!activeZoneId) return;
    setStressLevel((prev) => {
      const currentZone = getZoneForStress(prev).id;
      return currentZone === activeZoneId
        ? prev
        : ZONE_REPRESENTATIVE_STRESS[activeZoneId];
    });
  }, [activeZoneId]);

  const activeZone = useMemo(() => getZoneForStress(stressLevel), [stressLevel]);

  const updateStressLevel = (nextLevel: number) => {
    const prevZoneId = getZoneForStress(stressLevel).id;
    const nextZoneId = getZoneForStress(nextLevel).id;
    setStressLevel(nextLevel);
    if (nextZoneId !== prevZoneId) {
      onZoneChange?.(nextZoneId);
    }
  };

  const lidAngleDeg = -(stressLevel * 5.2);
  const lidLiftPx = -(stressLevel * 1.5);
  const amygdalaScale = 1 + stressLevel * 0.035;
  const amygdalaOpacity = 0.25 + stressLevel * 0.07;

  const zoneAccentVar =
    activeZone.id === 'calm'
      ? 'var(--pillar-islamic)'
      : activeZone.id === 'spark'
        ? 'var(--pillar-practice)'
        : 'var(--accent-primary)';

  const ReadinessIcon =
    activeZone.canReason === 'yes'
      ? CheckCircle2
      : activeZone.canReason === 'caution'
        ? AlertTriangle
        : ShieldAlert;

  return (
    <section
      aria-labelledby="brain-lab-heading"
      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--pillar-science)]">
            {lang === 'bm'
              ? 'Buku #1, #2, #6 & #20 · Neurobiologi Interpersonal'
              : 'Books #1, #2, #6 & #20 · Interpersonal Neurobiology'}
          </p>
          <h2
            id="brain-lab-heading"
            className="mt-1 font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl"
          >
            {lang === 'bm'
              ? 'Makmal Otak Atas & Otak Bawah ("Penutup Terangkat")'
              : 'Upstairs & Downstairs Brain Visualizer ("Flipping Your Lid")'}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {lang === 'bm'
              ? 'Gerakkan penggelongsor tekanan anak dari 0 hingga 10 untuk melihat bagaimana korteks prefrontal terputus sementara semasa ledakan emosi, serta apa yang boleh diucapkan.'
              : 'Slide your child’s stress intensity from 0 to 10 to see when the thinking prefrontal lid lifts away from the emotional downstairs brain, and what words reach them.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onSharePoster && (
            <button
              type="button"
              onClick={() => onSharePoster(buildBrainZonePoster(activeZone))}
              aria-label={
                lang === 'bm'
                  ? `Poster Infografik: ${activeZone.stateName.bm}`
                  : `Infographic Poster: ${activeZone.stateName.en}`
              }
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-primary)]"
            >
              <Share2 className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>{lang === 'bm' ? 'Poster Infografik' : 'Infographic Poster'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onPlayAudio(buildBrainZoneAudioTrack(activeZone))}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)]"
          >
            <Volume2 className="h-4 w-4" aria-hidden="true" />
            <span>{lang === 'bm' ? 'Dengar Panduan Zon Ini' : 'Listen to Zone Guide'}</span>
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5">
            <svg
              viewBox="0 0 320 260"
              className="mx-auto h-auto w-full max-w-[320px]"
              role="img"
              aria-label={
                lang === 'bm'
                  ? `Rajah keratan rentas otak pada tahap tekanan ${stressLevel} daripada 10: ${activeZone.stateName.bm}`
                  : `Cross-section brain diagram at stress level ${stressLevel} of 10: ${activeZone.stateName.en}`
              }
            >
              {/* Head silhouette */}
              <path
                d="M72 224 C72 190 66 155 72 118 C78 68 122 36 174 38 C228 40 264 78 262 128 C261 154 248 176 238 192 C232 203 230 214 230 224"
                fill="var(--bg-recess)"
                stroke="var(--border-strong)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Brainstem & Downstairs Limbic Base */}
              <path
                d="M148 220 C148 194 146 176 138 164 C122 156 116 136 128 122 C142 108 186 108 202 126 C214 140 206 164 186 170 C180 182 180 198 182 220 Z"
                fill="var(--bg-elevated)"
                stroke="var(--pillar-practice)"
                strokeWidth="2.5"
              />

              {/* Amygdala / Survival Alarm Node */}
              <circle
                cx="166"
                cy="144"
                r="26"
                fill={zoneAccentVar}
                style={{
                  opacity: amygdalaOpacity,
                  transform: `scale(${amygdalaScale})`,
                  transformOrigin: '166px 144px',
                  transitionProperty: 'transform, opacity',
                  transitionDuration: '280ms',
                  transitionTimingFunction: 'ease-out',
                }}
              />
              <circle
                cx="166"
                cy="144"
                r="13"
                fill={zoneAccentVar}
                stroke="var(--bg-elevated)"
                strokeWidth="2"
              />

              {/* Neural bridge lines (fade out when lid flips) */}
              <g
                style={{
                  opacity: Math.max(0.12, 1 - stressLevel * 0.09),
                  transitionProperty: 'opacity',
                  transitionDuration: '260ms',
                }}
              >
                <line
                  x1="150"
                  y1="118"
                  x2="146"
                  y2="98"
                  stroke="var(--pillar-islamic)"
                  strokeWidth="2.5"
                  strokeDasharray="3 3"
                />
                <line
                  x1="168"
                  y1="115"
                  x2="170"
                  y2="94"
                  stroke="var(--pillar-islamic)"
                  strokeWidth="2.5"
                  strokeDasharray="3 3"
                />
                <line
                  x1="186"
                  y1="120"
                  x2="192"
                  y2="98"
                  stroke="var(--pillar-islamic)"
                  strokeWidth="2.5"
                  strokeDasharray="3 3"
                />
              </g>

              {/* Upstairs Brain (Prefrontal Cortex Lid) */}
              <g
                style={{
                  transform: `translateY(${lidLiftPx}px) rotate(${lidAngleDeg}deg)`,
                  transformOrigin: '214px 110px',
                  transitionProperty: 'transform',
                  transitionDuration: '320ms',
                  transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <path
                  d="M112 108 C110 74 138 52 174 52 C208 52 232 76 228 106 C214 114 190 108 166 108 C144 108 126 114 112 108 Z"
                  fill="var(--bg-elevated)"
                  stroke="var(--pillar-science)"
                  strokeWidth="2.8"
                />
                <path
                  d="M134 82 C148 72 172 72 192 80"
                  fill="none"
                  stroke="var(--pillar-science)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <text
                  x="170"
                  y="95"
                  textAnchor="middle"
                  fill="var(--ink-primary)"
                  fontSize="11"
                  fontWeight="700"
                >
                  {lang === 'bm' ? 'Otak Atas' : 'Upstairs Brain'}
                </text>
              </g>

              <text
                x="166"
                y="192"
                textAnchor="middle"
                fill="var(--ink-primary)"
                fontSize="11"
                fontWeight="700"
              >
                {lang === 'bm' ? 'Otak Bawah' : 'Downstairs Brain'}
              </text>
              <text
                x="166"
                y="206"
                textAnchor="middle"
                fill="var(--ink-muted)"
                fontSize="9.5"
              >
                {lang === 'bm' ? '(Amigdala & Naluri)' : '(Amygdala & Survival)'}
              </text>
            </svg>

            <div className="mt-4 space-y-3 border-t border-[var(--border-hairline)] pt-4">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="brain-stress-slider"
                  className="text-sm font-semibold text-[var(--ink-primary)]"
                >
                  {lang === 'bm' ? 'Tahap Tekanan Anak' : 'Child Stress Level'}
                </label>
                <span
                  className="rounded-md px-2.5 py-0.5 text-sm font-bold tabular-nums text-[var(--on-accent)]"
                  style={{ backgroundColor: zoneAccentVar }}
                >
                  {stressLevel} / 10
                </span>
              </div>

              <input
                id="brain-stress-slider"
                type="range"
                min={0}
                max={10}
                step={1}
                value={stressLevel}
                onChange={(e) => updateStressLevel(Number(e.target.value))}
                className="w-full accent-[var(--accent-primary)]"
              />

              <div className="flex flex-wrap justify-between gap-1.5 text-xs">
                {[
                  { val: 1, label: lang === 'bm' ? '1 Tenang' : '1 Calm' },
                  { val: 4, label: lang === 'bm' ? '4 Mula Resah' : '4 Sparks' },
                  { val: 7, label: lang === 'bm' ? '7 Terangkat' : '7 Flipping' },
                  { val: 10, label: lang === 'bm' ? '10 Badai' : '10 Storm' },
                ].map((preset) => (
                  <button
                    key={preset.val}
                    type="button"
                    onClick={() => updateStressLevel(preset.val)}
                    className={`min-h-[44px] rounded border px-2.5 py-1.5 font-medium ${
                      stressLevel === preset.val
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-7">
          <div
            className="rounded-xl border-l-4 bg-[var(--bg-recess)] p-5"
            style={{ borderLeftColor: zoneAccentVar }}
          >
            <p
              className="text-xs font-semibold uppercase tracking-wide"
              style={{ color: zoneAccentVar }}
            >
              {activeZone.brainLabel[lang]}
            </p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-[var(--ink-primary)]">
              {activeZone.stateName[lang]}
            </h3>

            <div className="mt-3 flex items-start gap-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-3.5">
              <ReadinessIcon
                className="mt-0.5 h-5 w-5 shrink-0"
                style={{ color: zoneAccentVar }}
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                  {lang === 'bm'
                    ? 'Bolehkah anak berbincang secara logik sekarang?'
                    : 'Can they reason right now?'}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[var(--ink-primary)]">
                  {activeZone.canReasonLabel[lang]}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--pillar-science)]">
                {lang === 'bm' ? 'Apa Yang Berlaku di Otak' : 'What Happens in the Brain'}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {activeZone.explanation[lang]}
              </p>
            </div>

            <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--pillar-islamic)]">
                {lang === 'bm' ? 'Jambatan Hikmah & Sunnah' : 'Timeless Wisdom & Sunnah'}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {activeZone.sunnahParallel[lang]}
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
              {lang === 'bm' ? 'Skrip Tepat Untuk Tahap Ini' : 'Exact Words for This Brain State'}
            </p>
            <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="border-l-2 border-[var(--border-strong)] pl-3">
                <p className="text-xs font-semibold text-[var(--ink-muted)]">
                  {lang === 'bm' ? 'Elakkan berkata' : 'Instead of saying'}
                </p>
                <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                  {activeZone.insteadOf[lang]}
                </p>
              </div>
              <div className="border-l-2 border-[var(--accent-primary)] pl-3">
                <p className="text-xs font-semibold text-[var(--accent-primary)]">
                  {lang === 'bm' ? 'Cuba ucapkan ini' : 'Try saying this'}
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--ink-primary)]">
                  {activeZone.trySaying[lang]}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border-hairline)] pt-3">
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-muted)]">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                {lang === 'bm' ? 'Rujukan Buku:' : 'Source Books:'}
              </span>
              {activeZone.bookNumbers.map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => onOpenBook(num)}
                  className="rounded border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-xs font-semibold tabular-nums text-[var(--ink-primary)] hover:border-[var(--accent-primary)]"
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
