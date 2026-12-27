import { useEffect, useState } from 'react';
import { Check, Copy, Trash2, X } from 'lucide-react';
import type { Lang } from '../types/parenting';
import type { FieldNoteItem } from '../hooks/usePersistentState';
import { UI_COPY, t } from '../data/uiCopy';

export function FieldNotesDrawer({
  open,
  onClose,
  lang,
  notes,
  onAddNote,
  onRemoveNote,
  onOpenBook,
  onOpenPlaybook,
  onOpenRecipe,
}: {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  notes: FieldNoteItem[];
  onAddNote: (item: Omit<FieldNoteItem, 'id' | 'createdAt'>) => void;
  onRemoveNote: (id: string) => void;
  onOpenBook: (bookNumber: number) => void;
  onOpenPlaybook: (playbookId: string) => void;
  onOpenRecipe?: (recipeId: string) => void;
}) {
  const [draft, setDraft] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) return;
    onAddNote({
      kind: 'note',
      title: lang === 'bm' ? 'Catatan Keluarga' : 'Family Observation',
      body: cleaned,
    });
    setDraft('');
  };

  const handleCopyAll = async () => {
    const text = notes
      .map((n) => `[${n.createdAt}] ${n.title}\n${n.body}`)
      .join('\n\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure in restricted contexts
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[var(--ink-primary)]/40"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={t(UI_COPY.notesDrawer.title, lang)}
        className="flex h-full w-full max-w-md flex-col border-l border-[var(--border-strong)] bg-[var(--bg-elevated)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] px-5 py-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
              {t(UI_COPY.notesDrawer.title, lang)}
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
              {t(UI_COPY.notesDrawer.subtitle, lang)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t(UI_COPY.controls.closeNotes, lang)}
            className="rounded-md border border-[var(--border-hairline)] p-1.5 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="border-b border-[var(--border-hairline)] bg-[var(--bg-recess)] p-5"
        >
          <label
            htmlFor="field-note-input"
            className="block text-sm font-medium text-[var(--ink-primary)]"
          >
            {t(UI_COPY.notesDrawer.addLabel, lang)}
          </label>
          <textarea
            id="field-note-input"
            rows={3}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={t(UI_COPY.notesDrawer.addPlaceholder, lang)}
            className="mt-2 w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
          />
          <div className="mt-3 flex items-center justify-between gap-3">
            <button
              type="submit"
              className="rounded-md bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90"
            >
              {t(UI_COPY.notesDrawer.addButton, lang)}
            </button>
            {notes.length > 0 && (
              <button
                type="button"
                onClick={handleCopyAll}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-[var(--pillar-islamic)]" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                <span>
                  {copied
                    ? t(UI_COPY.notesDrawer.copied, lang)
                    : t(UI_COPY.notesDrawer.copyAll, lang)}
                </span>
              </button>
            )}
          </div>
        </form>

        <div className="flex-1 overflow-y-auto divide-y divide-[var(--border-hairline)] px-5">
          {notes.length === 0 ? (
            <p className="py-10 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {t(UI_COPY.notesDrawer.empty, lang)}
            </p>
          ) : (
            notes.map((item) => (
              <div key={item.id} className="py-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs text-[var(--ink-muted)] tabular-nums">
                      {item.createdAt}
                    </p>
                    <h3 className="mt-0.5 font-display text-lg font-semibold text-[var(--ink-primary)]">
                      {item.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveNote(item.id)}
                    aria-label={t(UI_COPY.notesDrawer.remove, lang)}
                    className="rounded p-1 text-[var(--ink-muted)] hover:text-[var(--accent-primary)]"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {item.body}
                </p>
                {item.bookNumber !== undefined && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenBook(item.bookNumber!);
                    }}
                    className="mt-2 text-sm font-medium text-[var(--accent-primary)] underline underline-offset-4"
                  >
                    {t(UI_COPY.notesDrawer.openReference, lang)}
                  </button>
                )}
                {item.playbookId !== undefined && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenPlaybook(item.playbookId!);
                    }}
                    className="mt-2 text-sm font-medium text-[var(--accent-primary)] underline underline-offset-4"
                  >
                    {t(UI_COPY.notesDrawer.openReference, lang)}
                  </button>
                )}
                {item.recipeId !== undefined && onOpenRecipe && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenRecipe(item.recipeId!);
                    }}
                    className="mt-2 text-sm font-medium text-[var(--accent-primary)] underline underline-offset-4"
                  >
                    {t(UI_COPY.notesDrawer.openReference, lang)}
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}
