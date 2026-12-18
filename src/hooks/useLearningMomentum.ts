import { useCallback, useEffect, useRef, useState } from 'react';
import type { BilingualText } from '../types/parenting';
import { playWinChime } from '../audio/soundEngine';
import { useLocalStorageState } from './usePersistentState';

export const MOMENTUM_STORAGE_KEY = 'nurtura-momentum-v1';

export interface LearningMomentumState {
  insightsAbsorbed: string[];
  resetsCompleted: number;
  booksExplored: number[];
  streakDays: number;
  lastActiveDate: string;
}

export interface MomentumToast {
  id: number;
  text: BilingualText;
}

const DEFAULT_MOMENTUM_STATE: LearningMomentumState = {
  insightsAbsorbed: [],
  resetsCompleted: 0,
  booksExplored: [],
  streakDays: 0,
  lastActiveDate: '',
};

const INSIGHT_MESSAGES: BilingualText[] = [
  {
    en: 'One calm truth absorbed. Steady awareness reshapes the whole home.',
    bm: 'Satu hikmah disematkan. Ketenangan kecil hari ini mengubah cuaca seluruh rumah.',
  },
  {
    en: 'Insight saved. Every gentle pause builds safer wiring for your child.',
    bm: 'Satu kefahaman bertambah. Setiap jeda lembut membina rasa selamat di hati anak.',
  },
  {
    en: 'You chose clarity over autopilot. Small roots grow deep wings.',
    bm: 'Anda memilih kefahaman berbanding marah spontan. Akar yang teguh melahirkan sayap yang kuat.',
  },
];

function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayDateKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return getLocalDateKey(d);
}

function computeNextStreak(prev: LearningMomentumState): {
  streakDays: number;
  lastActiveDate: string;
} {
  const today = getLocalDateKey();
  if (prev.lastActiveDate === today) {
    return { streakDays: Math.max(1, prev.streakDays), lastActiveDate: today };
  }
  const yesterday = getYesterdayDateKey();
  if (prev.lastActiveDate === yesterday) {
    return { streakDays: prev.streakDays + 1, lastActiveDate: today };
  }
  return { streakDays: 1, lastActiveDate: today };
}

export function useLearningMomentum() {
  const [rawState, setState] = useLocalStorageState<LearningMomentumState>(
    MOMENTUM_STORAGE_KEY,
    DEFAULT_MOMENTUM_STATE
  );
  const [toast, setToast] = useState<MomentumToast | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const state: LearningMomentumState = {
    insightsAbsorbed: Array.isArray(rawState.insightsAbsorbed)
      ? rawState.insightsAbsorbed
      : [],
    resetsCompleted: Number.isFinite(rawState.resetsCompleted)
      ? rawState.resetsCompleted
      : 0,
    booksExplored: Array.isArray(rawState.booksExplored)
      ? rawState.booksExplored
      : [],
    streakDays: Number.isFinite(rawState.streakDays) ? rawState.streakDays : 0,
    lastActiveDate: rawState.lastActiveDate ?? '',
  };

  const showToast = useCallback((text: BilingualText) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), text });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 3500);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const recordInsight = useCallback(
    (id: string) => {
      setState((prev) => {
        const list = Array.isArray(prev.insightsAbsorbed)
          ? prev.insightsAbsorbed
          : [];
        const nextList = list.includes(id) ? list : [...list, id];
        const streak = computeNextStreak(prev);
        return {
          ...prev,
          insightsAbsorbed: nextList,
          streakDays: streak.streakDays,
          lastActiveDate: streak.lastActiveDate,
        };
      });
      playWinChime();
      const idx = Math.floor(Math.random() * INSIGHT_MESSAGES.length);
      showToast(INSIGHT_MESSAGES[idx]);
    },
    [setState, showToast]
  );

  const recordCurriculumStep = useCallback(
    (step: number) => {
      setState((prev) => {
        const streak = computeNextStreak(prev);
        return {
          ...prev,
          streakDays: streak.streakDays,
          lastActiveDate: streak.lastActiveDate,
        };
      });
      playWinChime();
      showToast({
        en: `Step ${step} completed. Quiet consistency beats perfection.`,
        bm: `Langkah ${step} selesai. Langkah tenang yang berterusan lebih berharga daripada kesempurnaan.`,
      });
    },
    [setState, showToast]
  );

  const recordBook = useCallback(
    (bookNumber: number) => {
      setState((prev) => {
        const books = Array.isArray(prev.booksExplored)
          ? prev.booksExplored
          : [];
        const nextBooks = books.includes(bookNumber)
          ? books
          : [...books, bookNumber];
        const streak = computeNextStreak(prev);
        return {
          ...prev,
          booksExplored: nextBooks,
          streakDays: streak.streakDays,
          lastActiveDate: streak.lastActiveDate,
        };
      });
    },
    [setState]
  );

  const recordReset = useCallback(() => {
    setState((prev) => {
      const streak = computeNextStreak(prev);
      return {
        ...prev,
        resetsCompleted: (prev.resetsCompleted || 0) + 1,
        streakDays: streak.streakDays,
        lastActiveDate: streak.lastActiveDate,
      };
    });
    playWinChime();
    showToast({
      en: '60-second nervous-system reset logged. Your calm steadies the room.',
      bm: 'Jeda tenang 60 saat dicatat. Ketenangan anda meneduhkan seisi rumah.',
    });
  }, [setState, showToast]);

  return {
    state,
    toast,
    recordInsight,
    recordBook,
    recordReset,
    recordCurriculumStep,
    dismissToast,
  };
}
