import { useEffect, useState } from 'react';
import {
  Bell,
  BellOff,
  CloudRain,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Share2,
  Trees,
  Volume2,
  VolumeX,
  Wind,
} from 'lucide-react';
import type { BilingualText, Lang } from '../types/parenting';
import type { ResetSubView } from '../utils/router';
import {
  buildResetPoster,
  type SharePosterPayload,
} from '../data/sharePosterCopy';
import {
  getAmbientState,
  playBreathChime,
  setAmbientVolume,
  setSleepTimerMinutes,
  startAmbient,
  stopAmbient,
  type AmbientMode,
  type BreathPhase,
  type SleepTimerMinutes,
} from '../audio/soundEngine';

const PHASE_DURATIONS: Record<BreathPhase, number> = {
  inhale: 4,
  hold: 4,
  exhale: 6,
};

const NEXT_PHASE: Record<BreathPhase, BreathPhase> = {
  inhale: 'hold',
  hold: 'exhale',
  exhale: 'inhale',
};

const PHASE_LABELS: Record<BreathPhase, BilingualText> = {
  inhale: { en: 'Inhale slowly', bm: 'Tarik nafas perlahan' },
  hold: { en: 'Hold gently', bm: 'Tahan dengan tenang' },
  exhale: { en: 'Long soft exhale', bm: 'Hembus panjang lembut' },
};

const AMBIENT_MODES: {
  id: AmbientMode;
  label: BilingualText;
  detail: BilingualText;
}[] = [
  {
    id: 'off',
    label: { en: 'Off', bm: 'Tutup' },
    detail: { en: 'Silent room', bm: 'Ruang senyap' },
  },
  {
    id: 'womb',
    label: { en: '5 S’s Womb', bm: 'Rahim 5 S' },
    detail: { en: 'Warm brown shush for newborns', bm: 'Bunyi rahim hangat untuk bayi' },
  },
  {
    id: 'rain',
    label: { en: 'Night Rain', bm: 'Hujan Malam' },
    detail: { en: 'Steady roof rain wash', bm: 'Alunan hujan tenang' },
  },
  {
    id: 'forest',
    label: { en: 'Forest Wind', bm: 'Angin Rimba' },
    detail: { en: 'Soft canopy breeze', bm: 'Tiupan angin dedaunan' },
  },
];

const TIMER_OPTIONS: SleepTimerMinutes[] = [0, 15, 30, 60];

export function BreathingResetWidget({
  lang,
  compact = false,
  subView: controlledSubView,
  onSubViewChange,
  onSharePoster,
}: {
  lang: Lang;
  compact?: boolean;
  subView?: ResetSubView;
  onSubViewChange?: (sv: ResetSubView) => void;
  onSharePoster?: (payload: SharePosterPayload) => void;
}) {
  const [internalSubView, setInternalSubView] = useState<ResetSubView>(
    controlledSubView ?? 'breath'
  );
  const activeSubView: ResetSubView = compact
    ? 'breath'
    : (controlledSubView ?? internalSubView);

  const handleSelectSubView = (sv: ResetSubView) => {
    if (controlledSubView === undefined) {
      setInternalSubView(sv);
    }
    onSubViewChange?.(sv);
  };

  // Default 'breath' view renders both Breath SVG & Soundscape so both tools stay immediately reachable.
  const showBreath = compact || activeSubView === 'breath';
  const showSoundscape = true;

  const [breathingActive, setBreathingActive] = useState(false);
  const [phase, setPhase] = useState<BreathPhase>('inhale');
  const [phaseSecondsLeft, setPhaseSecondsLeft] = useState<number>(PHASE_DURATIONS.inhale);
  const [totalSecondsLeft, setTotalSecondsLeft] = useState<number>(60);
  const [chimeEnabled, setChimeEnabled] = useState(true);

  const initialAmbient = getAmbientState();
  const [ambientMode, setAmbientMode] = useState<AmbientMode>(initialAmbient.mode);
  const [volume, setVolume] = useState<number>(initialAmbient.volume);
  const [sleepTimer, setSleepTimer] = useState<SleepTimerMinutes>(initialAmbient.timerMinutes);

  useEffect(() => {
    if (!breathingActive) return;

    const timer = window.setInterval(() => {
      setTotalSecondsLeft((prevTotal) => {
        if (prevTotal <= 1) {
          setBreathingActive(false);
          return 0;
        }
        return prevTotal - 1;
      });

      setPhaseSecondsLeft((prevPhaseSec) => {
        if (prevPhaseSec <= 1) {
          setPhase((currentPhase) => {
            const next = NEXT_PHASE[currentPhase];
            if (chimeEnabled) {
              playBreathChime(next);
            }
            setPhaseSecondsLeft(PHASE_DURATIONS[next]);
            return next;
          });
          return PHASE_DURATIONS[phase];
        }
        return prevPhaseSec - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [breathingActive, chimeEnabled, phase]);

  const handleToggleBreathing = () => {
    if (!breathingActive) {
      if (totalSecondsLeft === 0) {
        setTotalSecondsLeft(60);
        setPhase('inhale');
        setPhaseSecondsLeft(PHASE_DURATIONS.inhale);
      }
      if (chimeEnabled) {
        playBreathChime(phase);
      }
      setBreathingActive(true);
    } else {
      setBreathingActive(false);
    }
  };

  const handleResetBreathing = () => {
    setBreathingActive(false);
    setPhase('inhale');
    setPhaseSecondsLeft(PHASE_DURATIONS.inhale);
    setTotalSecondsLeft(60);
  };

  const handleSelectAmbient = async (mode: AmbientMode) => {
    setAmbientMode(mode);
    if (mode === 'off') {
      stopAmbient();
      setSleepTimerMinutes(0);
      setSleepTimer(0);
    } else {
      await startAmbient(mode);
    }
  };

  const handleVolumeChange = (nextVol: number) => {
    setVolume(nextVol);
    setAmbientVolume(nextVol);
  };

  const handleSelectTimer = (minutes: SleepTimerMinutes) => {
    setSleepTimer(minutes);
    setSleepTimerMinutes(minutes, () => {
      setAmbientMode('off');
      setSleepTimer(0);
    });
  };

  const ringScale =
    !breathingActive
      ? 0.88
      : phase === 'inhale'
        ? 1.12
        : phase === 'hold'
          ? 1.12
          : 0.78;

  const subViewTabs: { id: ResetSubView; label: BilingualText }[] = [
    { id: 'breath', label: { en: '60s Breath & Soundscape', bm: 'Jeda Nafas 60s & Bunyi' } },
    { id: 'soundscape', label: { en: 'Sleep Soundscapes', bm: 'Bunyi Tenang' } },
  ];

  return (
    <div className="space-y-4">
      {!compact && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div
            role="group"
            aria-label={
              lang === 'bm' ? 'Pilihan paparan alat tenang' : 'Reset tool view options'
            }
            className="flex flex-wrap gap-2"
          >
            {subViewTabs.map((tab) => {
              const selected = activeSubView === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => handleSelectSubView(tab.id)}
                  className={`min-h-[44px] rounded-md border px-3.5 py-2 text-sm font-medium ${
                    selected
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)] font-semibold'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {tab.label[lang]}
                </button>
              );
            })}
          </div>
          {onSharePoster && (
            <button
              type="button"
              onClick={() => onSharePoster(buildResetPoster(activeSubView))}
              aria-label={
                lang === 'bm'
                  ? `Poster Infografik: ${
                      activeSubView === 'breath' ? 'Jeda Nafas 60s' : 'Bunyi Tenang'
                    }`
                  : `Infographic Poster: ${
                      activeSubView === 'breath' ? '60s Calm Breath' : 'Sleep Soundscapes'
                    }`
              }
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-primary)]"
            >
              <Share2 className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>{lang === 'bm' ? 'Poster Infografik' : 'Infographic Poster'}</span>
            </button>
          )}
        </div>
      )}

      <div
        className={`grid grid-cols-1 gap-6 ${
          compact || activeSubView === 'soundscape' ? '' : 'lg:grid-cols-2'
        }`}
      >
        {showBreath && (
      <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--pillar-islamic)]">
              {lang === 'bm' ? 'Tetapan Saraf Ibu Bapa' : 'Parent Nervous-System Reset'}
            </p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-[var(--ink-primary)]">
              {lang === 'bm' ? 'Jeda Tenang 60 Saat' : '60-Second Calm Breath'}
            </h3>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
              {lang === 'bm'
                ? '4s Tarik · 4s Tahan · 6s Hembus untuk menurunkan tindak balas lawan-atau-lari sebelum menegur anak.'
                : '4s Inhale · 4s Hold · 6s Exhale to quiet your amygdala before speaking.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setChimeEnabled((prev) => !prev)}
            aria-pressed={chimeEnabled}
            aria-label={
              lang === 'bm'
                ? chimeEnabled
                  ? 'Matikan loceng nafas'
                  : 'Hidupkan loceng nafas'
                : chimeEnabled
                  ? 'Mute breath chime'
                  : 'Enable breath chime'
            }
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
          >
            {chimeEnabled ? (
              <Bell className="h-3.5 w-3.5 text-[var(--pillar-islamic)]" aria-hidden="true" />
            ) : (
              <BellOff className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{lang === 'bm' ? 'Loceng' : 'Chime'}</span>
          </button>
        </div>

        <div className="mt-6 flex flex-col items-center gap-5 sm:flex-row sm:items-center">
          <div className="relative flex h-40 w-40 shrink-0 items-center justify-center">
            <svg
              viewBox="0 0 160 160"
              className="h-40 w-40 overflow-visible"
              aria-hidden="true"
            >
              <circle
                cx="80"
                cy="80"
                r="68"
                fill="none"
                stroke="var(--border-hairline)"
                strokeWidth="2"
              />
              <circle
                cx="80"
                cy="80"
                r="52"
                fill="var(--accent-soft)"
                stroke="var(--pillar-islamic)"
                strokeWidth="3"
                style={{
                  transform: `scale(${ringScale})`,
                  transformOrigin: '80px 80px',
                  transitionProperty: 'transform',
                  transitionDuration: `${PHASE_DURATIONS[phase]}s`,
                  transitionTimingFunction: 'ease-in-out',
                }}
              />
            </svg>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-display text-2xl font-semibold tabular-nums text-[var(--ink-primary)]">
                {breathingActive ? `${phaseSecondsLeft}s` : `${totalSecondsLeft}s`}
              </span>
              <span className="text-xs font-semibold text-[var(--pillar-islamic)]">
                {PHASE_LABELS[phase][lang]}
              </span>
            </div>
          </div>

          <div className="flex-1 space-y-4">
            <div className="rounded-lg bg-[var(--bg-recess)] p-4 space-y-2.5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--pillar-science)]">
                  {lang === 'bm' ? 'Penambat Ketenangan Sejagat' : 'Universal Grounding Cue'}
                </p>
                <p className="mt-0.5 text-xs text-[var(--ink-primary)]">
                  {lang === 'bm'
                    ? 'Anak saya sedang melalui masa sukar, bukan sengaja menyusahkan saya. Ketenangan saya menjadi tempat anak berpaut.'
                    : 'My child is having a hard time, not giving me a hard time. My calm becomes their anchor.'}
                </p>
              </div>
              <div className="border-t border-[var(--border-hairline)] pt-2">
                <p className="font-arabic text-lg text-[var(--ink-primary)]" dir="rtl">
                  حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ
                </p>
                <p className="text-xs font-semibold text-[var(--ink-primary)]">
                  Hasbunallahu wa ni&apos;mal wakil
                </p>
                <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                  {lang === 'bm'
                    ? 'Cukuplah Allah bagi kami; aku tidak perlu menyelesaikan segalanya dalam keadaan marah.'
                    : 'Allah is sufficient for us; I do not have to fix everything while flooded.'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleToggleBreathing}
                className="inline-flex items-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)]"
              >
                {breathingActive ? (
                  <Pause className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Play className="h-4 w-4" aria-hidden="true" />
                )}
                <span>
                  {breathingActive
                    ? lang === 'bm'
                      ? 'Jeda Nafas'
                      : 'Pause Breath'
                    : totalSecondsLeft < 60 && totalSecondsLeft > 0
                      ? lang === 'bm'
                        ? 'Sambung'
                        : 'Resume'
                      : lang === 'bm'
                        ? 'Mula 60s Tenang'
                        : 'Start 60s Reset'}
                </span>
              </button>

              <button
                type="button"
                onClick={handleResetBreathing}
                aria-label={lang === 'bm' ? 'Set semula pemasa nafas' : 'Reset breathing timer'}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'bm' ? 'Ulang' : 'Reset'}</span>
              </button>

              <span className="text-xs font-medium tabular-nums text-[var(--ink-muted)]">
                {lang === 'bm' ? 'Baki:' : 'Left:'} {totalSecondsLeft}s
              </span>
            </div>
          </div>
        </div>
      </section>
        )}

        {showSoundscape && (
      <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--pillar-science)]">
            {lang === 'bm' ? 'Bunyi Penenang 2 Pagi' : '2 AM Womb & Nature Soundscape'}
          </p>
          <h3 className="mt-1 font-display text-2xl font-semibold text-[var(--ink-primary)]">
            {lang === 'bm' ? 'Penjana Bunyi Tenang Web Audio' : 'Pure Synthesis Sleep Sanctuary'}
          </h3>
          <p className="mt-1 text-sm text-[var(--ink-secondary)]">
            {lang === 'bm'
              ? 'Bunyi rahim 5 S Harvey Karp, hujan malam, atau angin hutan dijana terus tanpa sambungan internet.'
              : 'Brown-noise 5 S’s womb shush, pink night rain, or modulated forest breeze synthesized offline in your browser.'}
          </p>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2.5">
          {AMBIENT_MODES.map((m) => {
            const active = ambientMode === m.id;
            const Icon =
              m.id === 'off'
                ? VolumeX
                : m.id === 'womb'
                  ? Wind
                  : m.id === 'rain'
                    ? CloudRain
                    : Trees;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => void handleSelectAmbient(m.id)}
                aria-pressed={active}
                className={`flex items-start gap-2.5 rounded-lg border p-3 text-left ${
                  active
                    ? 'border-[var(--pillar-science)] bg-[var(--bg-recess)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]'
                }`}
              >
                <Icon
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    active ? 'text-[var(--pillar-science)]' : 'text-[var(--ink-muted)]'
                  }`}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[var(--ink-primary)]">
                    {m.label[lang]}
                  </p>
                  <p className="text-xs text-[var(--ink-secondary)]">
                    {m.detail[lang]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-5 space-y-4 border-t border-[var(--border-hairline)] pt-4">
          <div className="flex items-center gap-3">
            <Volume2 className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
            <label
              htmlFor="soundscape-volume-slider"
              className="text-xs font-semibold text-[var(--ink-primary)]"
            >
              {lang === 'bm' ? 'Kelantangan' : 'Volume'}
            </label>
            <input
              id="soundscape-volume-slider"
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => handleVolumeChange(Number(e.target.value))}
              className="flex-1 accent-[var(--pillar-science)]"
            />
            <span className="w-10 text-right text-xs font-medium tabular-nums text-[var(--ink-muted)]">
              {Math.round(volume * 100)}%
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-primary)]">
              <Moon className="h-3.5 w-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
              <span>{lang === 'bm' ? 'Pemasa Tidur:' : 'Sleep Timer:'}</span>
            </span>
            <div className="flex flex-wrap gap-1.5">
              {TIMER_OPTIONS.map((mins) => {
                const selected = sleepTimer === mins;
                return (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => handleSelectTimer(mins)}
                    aria-pressed={selected}
                    className={`rounded-md border px-2.5 py-1 text-xs font-semibold tabular-nums ${
                      selected
                        ? 'border-[var(--pillar-science)] bg-[var(--pillar-science)] text-[var(--on-accent)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {mins === 0 ? (lang === 'bm' ? 'Tiada' : 'None') : `${mins}m`}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
        )}
      </div>
    </div>
  );
}
