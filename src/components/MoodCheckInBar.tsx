import { useState } from 'react';
import {
  ArrowRight,
  BatteryLow,
  Compass,
  Flame,
  ShieldAlert,
  Sparkles,
  Volume2,
  Wind,
} from 'lucide-react';
import type { BilingualText, Lang } from '../types/parenting';
import type { AudioTrack } from '../audio/speechEngine';
import { playBreathChime } from '../audio/soundEngine';

type MoodId = 'calm' | 'tired' | 'triggered' | 'crisis';

const MOOD_OPTIONS: {
  id: MoodId;
  label: BilingualText;
  hint: BilingualText;
}[] = [
  {
    id: 'calm',
    label: { en: 'Calm & Ready', bm: 'Tenang & Sedia' },
    hint: { en: 'Learn one step today', bm: 'Belajar satu langkah hari ini' },
  },
  {
    id: 'tired',
    label: { en: 'Tired / Low Energy', bm: 'Letih / Kurang Tenaga' },
    hint: { en: 'Listen hands-free', bm: 'Dengar audio ringkas sahaja' },
  },
  {
    id: 'triggered',
    label: { en: 'Triggered / About to Snap', bm: 'Tertekan / Hampir Meletup' },
    hint: { en: '15-second pause first', bm: 'Jeda 15 saat dahulu' },
  },
  {
    id: 'crisis',
    label: { en: 'Crisis Happening Now', bm: 'Krisis Sedang Berlaku' },
    hint: { en: 'Immediate rescue words', bm: 'Skrip penyelamat segera' },
  },
];

const FAMILY_BRIEF_TRACK: AudioTrack = {
  id: 'family-brief',
  title: {
    en: '90-Second Steady Home Brief',
    bm: 'Ringkasan 90 Saat Rumah Tenang',
  },
  subtitle: {
    en: 'Brain safety, practical craft, and Prophetic mercy',
    bm: 'Keselamatan saraf, amalan keluarga, dan rahmah Nabawi',
  },
  segments: [
    {
      heading: { en: 'Regulate First', bm: 'Tenangkan Diri Dahulu' },
      text: {
        en: 'Before correcting behavior, drop your shoulders and take one slow exhale. A regulated parent is a child’s fastest path back to safety.',
        bm: 'Sebelum menegur tingkah laku, turunkan bahu dan hembus nafas perlahan. Ibu bapa yang tenang ialah jalan terpantas membawa anak kembali rasa selamat.',
      },
    },
    {
      heading: { en: 'Connect Before Correct', bm: 'Sambung Hati Sebelum Tegur' },
      text: {
        en: 'Acknowledge the feeling briefly, hold firm boundaries without humiliation, and guide next steps once both minds are calm.',
        bm: 'Akui perasaan anak dengan ringkas, kekalkan sempadan tegas tanpa memalukan, dan bimbing langkah seterusnya setelah tenang.',
      },
    },
  ],
};

const CRISIS_SHORTCUTS: { id: string; label: BilingualText }[] = [
  { id: 'tantrums-meltdowns', label: { en: 'Tantrums', bm: 'Tantrum & Ledakan' } },
  { id: 'sleep-exhaustion', label: { en: '2 AM Sleep', bm: 'Tidur & Keletihan' } },
  {
    id: 'discipline-without-yelling',
    label: { en: 'Discipline Without Yelling', bm: 'Didik Tanpa Menjerit' },
  },
  {
    id: 'substance-vape-addiction',
    label: { en: 'Drugs & Vape', bm: 'Dadah & Vape' },
  },
  {
    id: 'bullying-aggressor-and-victim',
    label: { en: 'Bullying', bm: 'Buli & Pembuli' },
  },
];

export function MoodCheckInBar({
  lang,
  nextStepNumber,
  onStartCurriculum,
  onOpenPlaybook,
  onOpenReset,
  onPlayAudio,
}: {
  lang: Lang;
  nextStepNumber: number;
  onStartCurriculum: () => void;
  onOpenPlaybook: (id: string) => void;
  onOpenReset: () => void;
  onPlayAudio: (track: AudioTrack) => void;
}) {
  const [selectedMood, setSelectedMood] = useState<MoodId | null>(null);

  const handleSelectMood = (mood: MoodId) => {
    setSelectedMood((prev) => (prev === mood ? null : mood));
    if (mood === 'triggered') {
      playBreathChime('exhale');
    }
  };

  return (
    <section
      aria-labelledby="mood-checkin-heading"
      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-primary)]">
            {lang === 'bm' ? 'Semakan Cuaca Hati Anda' : 'Check In With Yourself First'}
          </p>
          <h2
            id="mood-checkin-heading"
            className="mt-0.5 font-display text-xl font-semibold text-[var(--ink-primary)] sm:text-2xl"
          >
            {lang === 'bm'
              ? 'Bagaimana keadaan tenaga anda saat ini?'
              : 'How is your nervous system feeling right now?'}
          </h2>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {MOOD_OPTIONS.map((opt) => {
          const active = selectedMood === opt.id;
          const Icon =
            opt.id === 'calm'
              ? Compass
              : opt.id === 'tired'
                ? BatteryLow
                : opt.id === 'triggered'
                  ? Flame
                  : ShieldAlert;

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleSelectMood(opt.id)}
              aria-pressed={active}
              className={`flex min-h-[48px] items-start gap-2.5 rounded-lg border p-3.5 text-left ${
                active
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]'
              }`}
            >
              <Icon
                className={`mt-0.5 h-4 w-4 shrink-0 ${
                  active ? 'text-[var(--accent-primary)]' : 'text-[var(--ink-muted)]'
                }`}
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[var(--ink-primary)]">
                  {opt.label[lang]}
                </p>
                <p className="text-xs text-[var(--ink-secondary)]">
                  {opt.hint[lang]}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {selectedMood === 'triggered' && (
        <div
          role="region"
          aria-label={lang === 'bm' ? 'Penambat jeda 15 saat' : '15-second pause anchor'}
          className="mt-4 rounded-xl border-l-4 border-[var(--accent-primary)] bg-[var(--bg-recess)] p-5"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-primary)]">
            {lang === 'bm'
              ? 'Jeda 15 Saat · Jangan Tegur Ketika Api Menyala'
              : '15-Second Pause Anchor · Wait Before Speaking'}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {lang === 'bm'
              ? 'Undur satu langkah, jatuhkan bahu, dan hembus nafas dua kali lebih panjang daripada tarikan nafas. Ucapkan ayat pertama ini sahaja dahulu:'
              : 'Step back half a pace, drop your shoulders, and exhale twice as long as you inhale. Say only this first sentence:'}
          </p>
          <p className="mt-2 font-display text-lg font-semibold text-[var(--ink-primary)]">
            {lang === 'bm'
              ? '“Saya sedang terlalu marah untuk bercakap dengan baik sekarang. Saya minum air seminit, selepas itu kita selesaikan.”'
              : '“I am too flooded to speak kindly right now. Give me one minute to breathe and drink water, then we will handle this.”'}
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={onOpenReset}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)]"
            >
              <Wind className="h-4 w-4" aria-hidden="true" />
              <span>
                {lang === 'bm' ? 'Buka Jeda Tenang 60 Saat' : 'Open 60-Second Calm Reset'}
              </span>
            </button>
          </div>
        </div>
      )}

      {selectedMood === 'tired' && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border-l-4 border-[var(--pillar-science)] bg-[var(--bg-recess)] p-5">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--pillar-science)]">
              {lang === 'bm' ? 'Mod Rehat Tanpa Beban Bacaan' : 'Zero-Friction Audio Mode'}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--ink-primary)]">
              {lang === 'bm'
                ? 'Tidak mengapa jika mata terlalu letih untuk membaca. Pejamkan mata sebentar dan dengar panduan 90 saat ini.'
                : 'You do not need to read long paragraphs tonight. Rest your eyes and listen to this 90-second calm brief.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onPlayAudio(FAMILY_BRIEF_TRACK)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--pillar-science)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)]"
          >
            <Volume2 className="h-4 w-4" aria-hidden="true" />
            <span>
              {lang === 'bm' ? 'Dengar Ringkasan 90 Saat' : 'Listen to 90s Brief'}
            </span>
          </button>
        </div>
      )}

      {selectedMood === 'calm' && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border-l-4 border-[var(--pillar-islamic)] bg-[var(--bg-recess)] p-5">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--pillar-islamic)]">
              {lang === 'bm' ? 'Waktu Terbaik Membina Akar' : 'Prime Window for Steady Growth'}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--ink-primary)]">
              {lang === 'bm'
                ? `Ketika hati tenang, fikiran mudah menyerap hikmah. Teruskan Langkah ${nextStepNumber} dalam kurikulum berpandu anda.`
                : `When your mind is steady, reflection sticks effortlessly. Jump straight into Step ${nextStepNumber} of your guided curriculum.`}
            </p>
          </div>
          <button
            type="button"
            onClick={onStartCurriculum}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--pillar-islamic)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)]"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>
              {lang === 'bm'
                ? `Mulakan / Teruskan Langkah ${nextStepNumber}`
                : `Start / Continue Step ${nextStepNumber}`}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {selectedMood === 'crisis' && (
        <div className="mt-4 rounded-xl border-l-4 border-[var(--accent-primary)] bg-[var(--bg-recess)] p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-primary)]">
            {lang === 'bm'
              ? 'Pilih Situasi Genting Untuk Panduan Segera'
              : 'Jump Straight to Urgent Playbook'}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {CRISIS_SHORTCUTS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenPlaybook(item.id)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-primary)]"
              >
                <span>{item.label[lang]}</span>
                <ArrowRight className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
