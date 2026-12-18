import { useCallback, useEffect, useState } from 'react';

export function useLocalStorageState<T>(key: string, defaultValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : defaultValue;
    } catch {
      return defaultValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota or private mode failures
    }
  }, [key, value]);

  return [value, setValue] as const;
}

export interface FieldNoteItem {
  id: string;
  createdAt: string;
  kind: 'note' | 'book' | 'playbook' | 'prompt';
  title: string;
  body: string;
  bookNumber?: number;
  playbookId?: string;
}

export function useFieldNotes() {
  const [notes, setNotes] = useLocalStorageState<FieldNoteItem[]>(
    'abi-ummi-field-notes-v1',
    []
  );

  const addNote = useCallback(
    (item: Omit<FieldNoteItem, 'id' | 'createdAt'>) => {
      setNotes((prev) => {
        if (
          item.kind === 'book' &&
          item.bookNumber !== undefined &&
          prev.some((n) => n.kind === 'book' && n.bookNumber === item.bookNumber)
        ) {
          return prev;
        }
        if (
          item.kind === 'playbook' &&
          item.playbookId !== undefined &&
          prev.some((n) => n.kind === 'playbook' && n.playbookId === item.playbookId)
        ) {
          return prev;
        }
        const entry: FieldNoteItem = {
          ...item,
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          createdAt: new Date().toISOString().slice(0, 10),
        };
        return [entry, ...prev];
      });
    },
    [setNotes]
  );

  const removeNote = useCallback(
    (id: string) => {
      setNotes((prev) => prev.filter((item) => item.id !== id));
    },
    [setNotes]
  );

  const isBookSaved = useCallback(
    (bookNumber: number) =>
      notes.some((n) => n.kind === 'book' && n.bookNumber === bookNumber),
    [notes]
  );

  const isPlaybookSaved = useCallback(
    (playbookId: string) =>
      notes.some((n) => n.kind === 'playbook' && n.playbookId === playbookId),
    [notes]
  );

  return {
    notes,
    addNote,
    removeNote,
    isBookSaved,
    isPlaybookSaved,
  };
}
