import { useMemo, useState } from 'react';
import { Check, ClipboardCopy, Printer, RotateCcw } from 'lucide-react';
import type { Lang } from '../../types/parenting';
import { MALAYSIA_PATHWAY } from '../../data/specialNeeds';
import type { DoctorVisitPrepItem } from '../../data/specialNeeds/types';
import { t } from '../../data/uiCopy';
import { useLocalStorageState } from '../../hooks/usePersistentState';

const COPY = {
  heading: {
    en: 'Doctor Visit Prep Checklist',
    bm: 'Senarai Semak Persediaan Temu Janji Doktor',
  },
  intro: {
    en: 'Appointments at Klinik Kesihatan or with a paediatrician can feel brief and rushed. Tick what you have gathered, jot down concrete examples, and print or copy your summary before you go. Saved privately on this device only.',
    bm: 'Temu janji di Klinik Kesihatan atau bersama pakar pediatrik selalunya singkat. Tandakan dokumen yang sudah dikumpul, catat contoh sebenar, dan cetak atau salin ringkasan anda sebelum hadir. Disimpan secara peribadi pada peranti ini sahaja.',
  },
  progressLabel: {
    en: 'items ready',
    bm: 'perkara sedia',
  },
  copySummary: {
    en: 'Copy summary',
    bm: 'Salin ringkasan',
  },
  copied: {
    en: 'Copied',
    bm: 'Disalin',
  },
  printChecklist: {
    en: 'Print',
    bm: 'Cetak',
  },
  resetChecks: {
    en: 'Reset ticks',
    bm: 'Set semula tanda',
  },
  notesLabel: {
    en: 'Examples, questions, and timeline notes for the doctor',
    bm: 'Contoh, soalan, dan nota garis masa untuk doktor',
  },
  notesPlaceholder: {
    en: 'Example: Sleeps after 11pm most nights. Preschool teacher noted difficulty sitting during circle time since February. Questions to ask about occupational therapy referral...',
    bm: 'Contoh: Tidur selepas jam 11 malam hampir setiap malam. Guru prasekolah maklumkan sukar duduk semasa aktiviti berkumpulan sejak Februari. Soalan mengenai rujukan terapi cara kerja...',
  },
  clearNotes: {
    en: 'Clear notes',
    bm: 'Kosongkan nota',
  },
  summaryHeader: {
    en: 'Doctor Visit Preparation Summary (Nurtura Atlas)',
    bm: 'Ringkasan Persediaan Temu Janji Doktor (Nurtura Atlas)',
  },
  summaryChecklistTitle: {
    en: 'Prepared items',
    bm: 'Perkara yang telah disediakan',
  },
  summaryPendingTitle: {
    en: 'Still to gather',
    bm: 'Masih perlu dikumpul',
  },
  summaryNotesTitle: {
    en: 'Parent notes and questions',
    bm: 'Nota dan soalan ibu bapa',
  },
  noneYet: {
    en: 'None ticked yet.',
    bm: 'Belum ada yang ditanda.',
  },
  allReady: {
    en: 'Everything on the checklist is ticked.',
    bm: 'Semua perkara dalam senarai telah ditanda.',
  },
};

export function DoctorVisitPrepChecklist({ lang }: { lang: Lang }) {
  const [checkedIds, setCheckedIds] = useLocalStorageState<string[]>(
    'nurtura-doctor-prep-v1',
    []
  );
  const [parentNotes, setParentNotes] = useLocalStorageState<string>(
    'nurtura-doctor-notes-v1',
    ''
  );
  const [copied, setCopied] = useState(false);

  const items = MALAYSIA_PATHWAY.doctorVisitChecklist;

  const groupedItems = useMemo(() => {
    const order: string[] = [];
    const map = new Map<
      string,
      { label: DoctorVisitPrepItem['category']; items: DoctorVisitPrepItem[] }
    >();

    for (const item of items) {
      const key = item.category.en;
      if (!map.has(key)) {
        order.push(key);
        map.set(key, { label: item.category, items: [] });
      }
      map.get(key)?.items.push(item);
    }

    return order.map((key) => map.get(key)!);
  }, [items]);

  const checkedSet = useMemo(() => new Set(checkedIds), [checkedIds]);
  const completedCount = useMemo(
    () => items.filter((item) => checkedSet.has(item.id)).length,
    [items, checkedSet]
  );
  const progressPct =
    items.length > 0 ? Math.round((completedCount / items.length) * 100) : 0;

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopySummary = async () => {
    const doneLines = items
      .filter((item) => checkedSet.has(item.id))
      .map((item) => `- [x] ${t(item.item, lang)}`);
    const pendingLines = items
      .filter((item) => !checkedSet.has(item.id))
      .map((item) => `- [ ] ${t(item.item, lang)}`);

    const summary = [
      t(COPY.summaryHeader, lang),
      `Progress: ${completedCount}/${items.length} (${progressPct}%)`,
      '',
      `${t(COPY.summaryChecklistTitle, lang)}:`,
      doneLines.length > 0 ? doneLines.join('\n') : `- ${t(COPY.noneYet, lang)}`,
      '',
      `${t(COPY.summaryPendingTitle, lang)}:`,
      pendingLines.length > 0 ? pendingLines.join('\n') : `- ${t(COPY.allReady, lang)}`,
      ...(parentNotes.trim()
        ? ['', `${t(COPY.summaryNotesTitle, lang)}:`, parentNotes.trim()]
        : []),
    ].join('\n');

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(summary);
      } else {
        const helper = document.createElement('textarea');
        helper.value = summary;
        helper.setAttribute('readonly', 'true');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted environments
    }
  };

  return (
    <section
      id="doctor-visit-prep"
      aria-labelledby="doctor-visit-prep-heading"
      className="scroll-mt-24 border-t border-[var(--border-hairline)] pt-10"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0 max-w-2xl">
          <h2
            id="doctor-visit-prep-heading"
            className="font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl"
          >
            {t(COPY.heading, lang)}
          </h2>
          <p className="mt-2 text-base leading-relaxed text-[var(--ink-secondary)]">
            {t(COPY.intro, lang)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0 print:hidden">
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-3.5 py-2 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90"
          >
            {copied ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ClipboardCopy className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{copied ? t(COPY.copied, lang) : t(COPY.copySummary, lang)}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>{t(COPY.printChecklist, lang)}</span>
          </button>

          <button
            type="button"
            onClick={() => setCheckedIds([])}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm font-medium text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{t(COPY.resetChecks, lang)}</span>
          </button>
        </div>
      </div>

      <div className="mt-6 rounded-lg bg-[var(--bg-recess)] p-4 sm:p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-sm font-semibold text-[var(--ink-primary)] tabular-nums">
            {completedCount} / {items.length} {t(COPY.progressLabel, lang)}
          </p>
          <span className="text-sm font-semibold text-[var(--accent-primary)] tabular-nums">
            {progressPct}%
          </span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={t(COPY.heading, lang)}
          className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[var(--border-hairline)]"
        >
          <div
            className="h-full rounded-full bg-[var(--accent-primary)] transition-transform duration-300 origin-left"
            style={{ transform: `scaleX(${progressPct / 100})` }}
          />
        </div>
      </div>

      <div className="mt-8 space-y-8">
        {groupedItems.map((group) => (
          <fieldset key={group.label.en} className="min-w-0">
            <legend className="font-display text-xl font-semibold text-[var(--ink-primary)]">
              {t(group.label, lang)}
            </legend>
            <div className="mt-3 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              {group.items.map((item) => {
                const done = checkedSet.has(item.id);
                const inputId = `doctor-prep-${item.id}`;
                return (
                  <div key={item.id} className="flex items-start gap-3.5 py-4">
                    <div className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                      <input
                        id={inputId}
                        type="checkbox"
                        checked={done}
                        onChange={() => toggleItem(item.id)}
                        className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] checked:border-[var(--accent-primary)] checked:bg-[var(--accent-primary)]"
                      />
                      {done && (
                        <Check
                          className="pointer-events-none absolute h-3.5 w-3.5 text-[var(--on-accent)]"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <label
                        htmlFor={inputId}
                        className={`block cursor-pointer text-base font-medium leading-snug ${
                          done
                            ? 'line-through text-[var(--ink-muted)]'
                            : 'text-[var(--ink-primary)]'
                        }`}
                      >
                        {t(item.item, lang)}
                      </label>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {t(item.whyItHelps, lang)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      <div className="mt-8 rounded-lg bg-[var(--bg-recess)] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="doctor-visit-notes"
            className="text-sm font-semibold text-[var(--ink-primary)]"
          >
            {t(COPY.notesLabel, lang)}
          </label>
          {parentNotes.length > 0 && (
            <button
              type="button"
              onClick={() => setParentNotes('')}
              className="inline-flex min-h-[44px] items-center px-2 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--accent-primary)] hover:underline underline-offset-4 print:hidden"
            >
              {t(COPY.clearNotes, lang)}
            </button>
          )}
        </div>
        <textarea
          id="doctor-visit-notes"
          rows={5}
          value={parentNotes}
          onChange={(e) => setParentNotes(e.target.value)}
          placeholder={t(COPY.notesPlaceholder, lang)}
          className="mt-2.5 w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-3.5 text-sm leading-relaxed text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
        />
      </div>
    </section>
  );
}
