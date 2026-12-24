import { useMemo, useState } from 'react';
import { ArrowRight, Check, RotateCcw } from 'lucide-react';
import type { BilingualText, Lang } from '../../types/parenting';
import { SPECIAL_NEEDS_BY_ID, SPECIAL_NEEDS_OVERVIEW } from '../../data/specialNeeds';
import type {
  ObservationCategory,
  ObservationSignal,
  SpecialNeedsConditionId,
  SpecialNeedsSubpage,
} from '../../data/specialNeeds/types';
import { t } from '../../data/uiCopy';

const CATEGORY_ORDER: ObservationCategory[] = [
  'attention-impulse',
  'social-communication',
  'reading-writing',
  'speech-language',
  'sensory-motor',
  'global-milestones',
];

const CATEGORY_LABELS: Record<ObservationCategory, BilingualText> = {
  'attention-impulse': {
    en: 'Attention & Impulse Regulation',
    bm: 'Tumpuan & Kawalan Impuls',
  },
  'social-communication': {
    en: 'Social Connection & Flexibility',
    bm: 'Hubungan Sosial & Fleksibiliti',
  },
  'reading-writing': {
    en: 'Reading, Spelling & Writing',
    bm: 'Membaca, Ejaan & Menulis',
  },
  'speech-language': {
    en: 'Speech & Language Understanding',
    bm: 'Pertuturan & Pemahaman Bahasa',
  },
  'sensory-motor': {
    en: 'Sensory Comfort & Motor Planning',
    bm: 'Keselesaan Deria & Perancangan Motor',
  },
  'global-milestones': {
    en: 'Overall Developmental Milestones',
    bm: 'Pencapaian Perkembangan Menyeluruh',
  },
};

const COPY = {
  heading: {
    en: 'Gentle Observation Explorer',
    bm: 'Peneroka Pemerhatian Lembut',
  },
  intro: {
    en: 'Tick any everyday patterns you have noticed across at least two settings (home, school, or family gatherings). This helps point you toward the most relevant guides to read first.',
    bm: 'Tandakan corak harian yang anda perhatikan di sekurang-kurangnya dua suasana (rumah, sekolah, atau majlis keluarga). Ini membantu menunjukkan panduan paling relevan untuk dibaca dahulu.',
  },
  disclaimer: {
    en: 'Non-diagnostic reflection tool: noticing patterns here is not a diagnosis and never labels your child. Only a qualified paediatrician, psychiatrist, or multidisciplinary clinician can assess developmental needs.',
    bm: 'Alat refleksi bukan diagnostik: menyedari corak di sini bukan satu diagnosis dan tidak melabel anak anda. Hanya pakar pediatrik, pakar psikiatri, atau pasukan klinikal bertauliah yang boleh menilai keperluan perkembangan.',
  },
  reset: {
    en: 'Reset ticks',
    bm: 'Set semula tanda',
  },
  selectedCount: {
    en: 'patterns ticked',
    bm: 'corak ditanda',
  },
  matchesHeading: {
    en: 'Suggested guides to read first',
    bm: 'Panduan dicadangkan untuk dibaca dahulu',
  },
  emptyMatches: {
    en: 'Tick one or more patterns above to see which condition guides overlap most closely with what you are observing at home.',
    bm: 'Tandakan satu atau lebih corak di atas untuk melihat panduan mana yang paling selari dengan apa yang anda perhatikan di rumah.',
  },
  signalsMatched: {
    en: 'signal matched',
    bm: 'isyarat sepadan',
  },
  signalsMatchedPlural: {
    en: 'signals matched',
    bm: 'isyarat sepadan',
  },
  readGuide: {
    en: 'Read guide',
    bm: 'Baca panduan',
  },
  pathwayCtaTitle: {
    en: 'Walk into Klinik Kesihatan prepared',
    bm: 'Pergi ke Klinik Kesihatan dengan bersedia',
  },
  pathwayCtaDesc: {
    en: 'Follow the step-by-step Malaysian screening route, Kad OKU facts, and printable doctor visit checklist.',
    bm: 'Ikuti laluan saringan Malaysia langkah demi langkah, fakta Kad OKU, dan senarai semak temu janji doktor boleh cetak.',
  },
  pathwayCtaButton: {
    en: 'Open Malaysia Pathway',
    bm: 'Buka Laluan Malaysia',
  },
  gentleTipLabel: {
    en: 'Gentle note',
    bm: 'Nota lembut',
  },
};

export function ObservationExplorer({
  lang,
  onSelectSubpage,
}: {
  lang: Lang;
  onSelectSubpage: (subpage: SpecialNeedsSubpage) => void;
}) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const groupedSignals = useMemo(() => {
    const map = new Map<ObservationCategory, ObservationSignal[]>();
    for (const category of CATEGORY_ORDER) {
      map.set(category, []);
    }
    for (const signal of SPECIAL_NEEDS_OVERVIEW.observationSignals) {
      const list = map.get(signal.category) ?? [];
      list.push(signal);
      map.set(signal.category, list);
    }
    return CATEGORY_ORDER.map((category) => ({
      category,
      label: CATEGORY_LABELS[category],
      signals: map.get(category) ?? [],
    })).filter((group) => group.signals.length > 0);
  }, []);

  const rankedConditions = useMemo(() => {
    if (selectedIds.length === 0) return [];
    const selectedSet = new Set(selectedIds);
    const counts = new Map<SpecialNeedsConditionId, number>();

    for (const signal of SPECIAL_NEEDS_OVERVIEW.observationSignals) {
      if (!selectedSet.has(signal.id)) continue;
      for (const condId of signal.suggestsSubpages) {
        counts.set(condId, (counts.get(condId) ?? 0) + 1);
      }
    }

    return Array.from(counts.entries())
      .map(([id, count]) => ({
        id,
        count,
        guide: SPECIAL_NEEDS_BY_ID[id],
      }))
      .filter((entry) => Boolean(entry.guide))
      .sort((a, b) => b.count - a.count);
  }, [selectedIds]);

  const toggleSignal = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="observation-explorer"
      aria-labelledby="observation-explorer-heading"
      className="scroll-mt-24 border-t border-[var(--border-hairline)] pt-10"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 max-w-2xl">
          <h2
            id="observation-explorer-heading"
            className="font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl"
          >
            {t(COPY.heading, lang)}
          </h2>
          <p className="mt-2 text-base leading-relaxed text-[var(--ink-secondary)]">
            {t(COPY.intro, lang)}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-sm font-medium text-[var(--ink-muted)] tabular-nums">
            {selectedIds.length} {t(COPY.selectedCount, lang)}
          </span>
          {selectedIds.length > 0 && (
            <button
              type="button"
              onClick={() => setSelectedIds([])}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-2 text-sm font-medium text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{t(COPY.reset, lang)}</span>
            </button>
          )}
        </div>
      </div>

      <p className="mt-4 max-w-3xl border-l-2 border-[var(--pillar-science)] pl-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
        {t(COPY.disclaimer, lang)}
      </p>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,340px)]">
        <div className="min-w-0 space-y-6">
          {groupedSignals.map((group) => (
            <fieldset key={group.category} className="min-w-0">
              <legend className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                {t(group.label, lang)}
              </legend>
              <div className="mt-3 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                {group.signals.map((signal) => {
                  const checked = selectedIds.includes(signal.id);
                  const inputId = `observation-signal-${signal.id}`;
                  return (
                    <div
                      key={signal.id}
                      className={`py-3.5 transition-colors ${
                        checked ? 'bg-[var(--accent-soft)] px-3 -mx-3 rounded-md' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                          <input
                            id={inputId}
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleSignal(signal.id)}
                            className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] checked:border-[var(--accent-primary)] checked:bg-[var(--accent-primary)]"
                          />
                          {checked && (
                            <Check
                              className="pointer-events-none absolute h-3.5 w-3.5 text-[var(--on-accent)]"
                              aria-hidden="true"
                            />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <label
                            htmlFor={inputId}
                            className="block cursor-pointer text-sm leading-relaxed font-medium text-[var(--ink-primary)]"
                          >
                            {t(signal.prompt, lang)}
                          </label>
                          {checked && (
                            <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                              <span className="font-semibold text-[var(--ink-primary)]">
                                {t(COPY.gentleTipLabel, lang)}:{' '}
                              </span>
                              {t(signal.gentleTip, lang)}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>

        <aside
          aria-live="polite"
          className="min-w-0 self-start rounded-lg bg-[var(--bg-recess)] p-5 lg:sticky lg:top-24"
        >
          <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
            {t(COPY.matchesHeading, lang)}
          </h3>

          {rankedConditions.length === 0 ? (
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {t(COPY.emptyMatches, lang)}
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-[var(--border-hairline)]">
              {rankedConditions.map(({ id, count, guide }) => (
                <li key={id} className="py-3.5 first:pt-0">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                      {t(guide.shortLabel, lang)}
                    </p>
                    <span className="shrink-0 text-[13px] font-semibold text-[var(--accent-primary)] tabular-nums">
                      {count}{' '}
                      {count === 1
                        ? t(COPY.signalsMatched, lang)
                        : t(COPY.signalsMatchedPlural, lang)}
                    </span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {t(guide.oneLineCompass, lang)}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectSubpage(id)}
                    className="mt-2.5 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:underline underline-offset-4"
                  >
                    <span>{t(COPY.readGuide, lang)}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-5 border-t border-[var(--border-hairline)] pt-5">
            <p className="font-display text-lg font-semibold text-[var(--ink-primary)]">
              {t(COPY.pathwayCtaTitle, lang)}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {t(COPY.pathwayCtaDesc, lang)}
            </p>
            <button
              type="button"
              onClick={() => onSelectSubpage('malaysia-pathway')}
              className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90"
            >
              <span>{t(COPY.pathwayCtaButton, lang)}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}
