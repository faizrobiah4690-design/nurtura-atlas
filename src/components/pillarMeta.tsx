import type { BookEntry, Lang, Pillar } from '../types/parenting';
import { PILLAR_LABELS, t } from '../data/uiCopy';

export function getPillarColorVar(pillar: Pillar): string {
  switch (pillar) {
    case 'science':
      return 'var(--pillar-science)';
    case 'practice':
      return 'var(--pillar-practice)';
    case 'islamic':
      return 'var(--pillar-islamic)';
  }
}

export function BookCitationLinks({
  bookNumbers,
  booksByNumber,
  lang,
  onSelectBook,
}: {
  bookNumbers: number[];
  booksByNumber: Map<number, BookEntry>;
  lang: Lang;
  onSelectBook: (bookNumber: number) => void;
}) {
  if (!bookNumbers.length) return null;

  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm">
      {bookNumbers.map((num) => {
        const book = booksByNumber.get(num);
        const label = book
          ? `#${num} ${book.title}`
          : `${lang === 'bm' ? 'Buku' : 'Book'} #${num}`;
        return (
          <button
            key={num}
            type="button"
            onClick={() => onSelectBook(num)}
            className="text-left font-medium text-[var(--ink-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent-primary)] hover:decoration-[var(--accent-primary)] tabular-nums"
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

export function PillarLabel({
  pillar,
  lang,
  showRange = false,
}: {
  pillar: Pillar;
  lang: Lang;
  showRange?: boolean;
}) {
  const info = PILLAR_LABELS[pillar];
  if (showRange) {
    return (
      <div className="space-y-1">
        <div
          className="flex items-center gap-2 text-sm font-semibold"
          style={{ color: getPillarColorVar(pillar) }}
        >
          <span
            aria-hidden="true"
            className="inline-block h-2.5 w-2.5 shrink-0 rounded-xs"
            style={{ backgroundColor: getPillarColorVar(pillar) }}
          />
          <span>{t(info.name, lang)}</span>
        </div>
        <p className="text-[13px] text-[var(--ink-muted)] tabular-nums whitespace-nowrap">
          {t(info.range, lang)}
        </p>
      </div>
    );
  }

  return (
    <span
      className="inline-flex items-center gap-2 text-sm font-semibold"
      style={{ color: getPillarColorVar(pillar) }}
    >
      <span
        aria-hidden="true"
        className="inline-block h-2.5 w-2.5 shrink-0 rounded-xs"
        style={{ backgroundColor: getPillarColorVar(pillar) }}
      />
      <span>{t(info.name, lang)}</span>
    </span>
  );
}
