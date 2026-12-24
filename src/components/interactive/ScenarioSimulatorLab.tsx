import { useEffect, useState } from 'react';
import { BookOpen, MessageCircleHeart, Share2, ShieldCheck, Volume2 } from 'lucide-react';
import type { AgeStageId, Lang } from '../../types/parenting';
import type { AudioTrack } from '../../audio/speechEngine';
import type { StudioScenarioId } from '../../data/videos/studioScenarioTarbiyahVideos';
import {
  SCENARIO_DILEMMAS,
  buildScenarioAudioTrack,
} from '../../data/interactiveLabs';
import {
  buildScenarioPoster,
  type SharePosterPayload,
} from '../../data/sharePosterCopy';

export function ScenarioSimulatorLab({
  lang,
  activeChildStage,
  selectedScenarioId: controlledScenarioId,
  onScenarioChange,
  onOpenBook,
  onPlayAudio,
  onSharePoster,
}: {
  lang: Lang;
  activeChildStage?: AgeStageId;
  selectedScenarioId?: StudioScenarioId;
  onScenarioChange?: (id: StudioScenarioId) => void;
  onOpenBook: (n: number) => void;
  onPlayAudio: (track: AudioTrack) => void;
  onSharePoster?: (payload: SharePosterPayload) => void;
}) {
  const initialScenario =
    (activeChildStage &&
      (SCENARIO_DILEMMAS.find((s) => s.stage === activeChildStage)?.id as StudioScenarioId | undefined)) ||
    (SCENARIO_DILEMMAS[0].id as StudioScenarioId);

  const [internalScenarioId, setInternalScenarioId] =
    useState<StudioScenarioId>(controlledScenarioId ?? initialScenario);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);

  const selectedScenarioId = controlledScenarioId ?? internalScenarioId;

  useEffect(() => {
    setSelectedChoiceId(null);
  }, [selectedScenarioId]);

  const handleSelectScenario = (id: StudioScenarioId) => {
    if (controlledScenarioId === undefined) {
      setInternalScenarioId(id);
    }
    onScenarioChange?.(id);
  };

  const activeScenario =
    SCENARIO_DILEMMAS.find((s) => s.id === selectedScenarioId) ?? SCENARIO_DILEMMAS[0];

  const activeChoice =
    activeScenario.choices.find((c) => c.id === selectedChoiceId) ?? null;

  const meterColorVar = !activeChoice
    ? 'var(--border-strong)'
    : activeChoice.tone === 'safety'
      ? 'var(--pillar-islamic)'
      : activeChoice.tone === 'mixed'
        ? 'var(--pillar-practice)'
        : 'var(--accent-primary)';

  const meterWidth = activeChoice ? `${activeChoice.safetyScore}%` : '50%';

  return (
    <section
      aria-labelledby="scenario-lab-heading"
      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
        <div className="min-w-0 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--pillar-practice)]">
            {lang === 'bm'
              ? '6 Situasi Bercabang Merentas Usia'
              : '6 Real-Life Branching Parent Dilemmas'}
          </p>
          <h2
            id="scenario-lab-heading"
            className="mt-1 font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl"
          >
            {lang === 'bm'
              ? 'Simulator Respons: Keselamatan vs. Ancaman'
              : 'Response Simulator: Safety vs. Threat Meter'}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {lang === 'bm'
              ? 'Pilih satu situasi harian dan uji tiga tindak balas ibu bapa yang berbeza untuk melihat reaksi dalaman anak serta panduan tiga tunggak.'
              : 'Pick a real household dilemma and test three possible parent responses to see what happens inside your child’s nervous system.'}
          </p>
        </div>

        {onSharePoster && (
          <button
            type="button"
            onClick={() => onSharePoster(buildScenarioPoster(activeScenario))}
            aria-label={
              lang === 'bm'
                ? `Poster Infografik: ${activeScenario.title.bm}`
                : `Infographic Poster: ${activeScenario.title.en}`
            }
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-primary)]"
          >
            <Share2 className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
            <span>{lang === 'bm' ? 'Poster Infografik' : 'Infographic Poster'}</span>
          </button>
        )}
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {SCENARIO_DILEMMAS.map((sc) => {
          const active = sc.id === activeScenario.id;
          return (
            <button
              key={sc.id}
              type="button"
              onClick={() => handleSelectScenario(sc.id as StudioScenarioId)}
              aria-pressed={active}
              className={`min-h-[44px] rounded-lg border px-3 py-2 text-left text-xs font-semibold ${
                active
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
              }`}
            >
              <span className="block text-[11px] font-medium text-[var(--ink-muted)]">
                {sc.stageLabel[lang]}
              </span>
              <span className="mt-0.5 block">{sc.title[lang]}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recess)] p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
              {activeScenario.stageLabel[lang]}
            </p>
            <h3 className="mt-1 font-display text-xl font-semibold text-[var(--ink-primary)]">
              {activeScenario.title[lang]}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {activeScenario.context[lang]}
            </p>
            <p className="mt-3 border-t border-[var(--border-hairline)] pt-2.5 text-xs text-[var(--ink-secondary)]">
              <span className="font-semibold text-[var(--ink-primary)]">
                {lang === 'bm' ? 'Isyarat anak: ' : 'Beneath the behavior: '}
              </span>
              {activeScenario.childSignal[lang]}
            </p>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
              {lang === 'bm'
                ? 'Pilih respons anda:'
                : 'Choose how you respond:'}
            </p>
            {activeScenario.choices.map((choice) => {
              const selected = activeChoice?.id === choice.id;
              return (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => setSelectedChoiceId(choice.id)}
                  aria-pressed={selected}
                  className={`w-full rounded-lg border p-3.5 text-left ${
                    selected
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <p className="text-sm font-semibold text-[var(--ink-primary)]">
                    {choice.label[lang]}
                  </p>
                  <p className="mt-1 text-xs italic text-[var(--ink-secondary)]">
                    {choice.parentLine[lang]}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                {lang === 'bm'
                  ? 'Meter Keselamatan vs. Ancaman'
                  : 'Nervous System Safety vs. Threat Meter'}
              </span>
              <span
                className="text-sm font-bold tabular-nums"
                style={{ color: meterColorVar }}
              >
                {activeChoice
                  ? `${activeChoice.safetyScore}% ${
                      lang === 'bm' ? 'Selamat' : 'Safety'
                    }`
                  : lang === 'bm'
                    ? 'Pilih respons'
                    : 'Select a response'}
              </span>
            </div>

            {/* SVG Safety vs Threat Bar */}
            <svg
              viewBox="0 0 400 26"
              className="mt-2.5 h-6 w-full"
              role="img"
              aria-label={
                activeChoice
                  ? `${lang === 'bm' ? 'Skor keselamatan' : 'Safety score'} ${activeChoice.safetyScore}%`
                  : lang === 'bm'
                    ? 'Meter keselamatan belum dipilih'
                    : 'Safety meter awaiting choice'
              }
            >
              <rect
                x="0"
                y="5"
                width="400"
                height="16"
                rx="8"
                fill="var(--bg-recess)"
                stroke="var(--border-hairline)"
                strokeWidth="1"
              />
              <rect
                x="0"
                y="5"
                width="400"
                height="16"
                rx="8"
                fill={meterColorVar}
                style={{
                  transform: `scaleX(${activeChoice ? activeChoice.safetyScore / 100 : 0.04})`,
                  transformOrigin: 'left center',
                  transitionProperty: 'transform, fill',
                  transitionDuration: '350ms',
                  transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
            </svg>
            <div className="mt-1 flex justify-between text-[11px] text-[var(--ink-muted)]">
              <span>{lang === 'bm' ? 'Ancaman Tinggi' : 'High Threat'}</span>
              <span aria-hidden="true">{meterWidth}</span>
              <span>{lang === 'bm' ? 'Selamat & Tenang' : 'High Safety'}</span>
            </div>

            {!activeChoice ? (
              <div className="mt-8 rounded-lg border border-dashed border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 text-center">
                <MessageCircleHeart
                  className="mx-auto h-7 w-7 text-[var(--ink-muted)]"
                  aria-hidden="true"
                />
                <p className="mt-2 text-sm font-medium text-[var(--ink-primary)]">
                  {lang === 'bm'
                    ? 'Klik salah satu pilihan respons di sebelah kiri untuk melihat suara hati anak serta skrip pembaikan.'
                    : 'Select any parent response on the left to reveal the child’s internal reaction and repair script.'}
                </p>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                <div className="rounded-lg border-l-4 bg-[var(--bg-elevated)] p-4" style={{ borderLeftColor: meterColorVar }}>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: meterColorVar }}
                  >
                    {activeChoice.outcomeTitle[lang]}
                  </p>
                  <p className="mt-1.5 text-sm italic text-[var(--ink-primary)]">
                    {activeChoice.childInternalReaction[lang]}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-3.5">
                    <p className="text-xs font-semibold text-[var(--pillar-science)]">
                      {lang === 'bm' ? 'Sains Otak' : 'Science Lens'}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {activeChoice.scienceLens.text[lang]}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {activeChoice.scienceLens.bookNumbers.map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => onOpenBook(num)}
                          className="rounded border border-[var(--border-hairline)] px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-[var(--ink-primary)] hover:border-[var(--pillar-science)]"
                        >
                          #{num}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-3.5">
                    <p className="text-xs font-semibold text-[var(--pillar-practice)]">
                      {lang === 'bm' ? 'Praktik Keluarga' : 'Practice Lens'}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {activeChoice.practiceLens.text[lang]}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {activeChoice.practiceLens.bookNumbers.map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => onOpenBook(num)}
                          className="rounded border border-[var(--border-hairline)] px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-[var(--ink-primary)] hover:border-[var(--pillar-practice)]"
                        >
                          #{num}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-3.5">
                    <p className="text-xs font-semibold text-[var(--pillar-islamic)]">
                      {lang === 'bm' ? 'Hikmah Sunnah' : 'Sunnah & Wisdom'}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {activeChoice.islamicLens.text[lang]}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {activeChoice.islamicLens.bookNumbers.map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => onOpenBook(num)}
                          className="rounded border border-[var(--border-hairline)] px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-[var(--ink-primary)] hover:border-[var(--pillar-islamic)]"
                        >
                          #{num}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-recess)] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--pillar-islamic)]">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                      {lang === 'bm'
                        ? 'Skrip Pembaikan & Sambungan Hati'
                        : 'Repair & Bridge Script'}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onPlayAudio(buildScenarioAudioTrack(activeScenario, activeChoice))
                      }
                      className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-3 py-1 text-xs font-semibold text-[var(--on-accent)]"
                    >
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{lang === 'bm' ? 'Dengar Skrip' : 'Listen to Script'}</span>
                    </button>
                  </div>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-[var(--ink-primary)]">
                    {activeChoice.repairScript.words[lang]}
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-1 text-xs text-[var(--ink-secondary)]">
                    <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{activeChoice.repairScript.whyItWorks[lang]}</span>
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
