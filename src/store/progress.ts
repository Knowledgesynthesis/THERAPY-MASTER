import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ProgressState {
  /** question id → true if last answer was correct */
  answers: Record<string, boolean>;
  /** case id → completed */
  cases: Record<string, boolean>;
  /** topic id → lesson opened */
  visited: Record<string, boolean>;
  /** topic id → simulator used */
  simmed: Record<string, boolean>;
  /** flashcard name → known */
  known: Record<string, boolean>;
  dark: boolean;
  answer: (id: string, ok: boolean) => void;
  finishCase: (id: string) => void;
  visit: (id: string) => void;
  sim: (id: string) => void;
  setKnown: (name: string, v: boolean) => void;
  toggleDark: () => void;
  reset: () => void;
}

const empty = { answers: {}, cases: {}, visited: {}, simmed: {}, known: {} };

export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      ...empty,
      dark: typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches,
      answer: (id, ok) => set((s) => ({ answers: { ...s.answers, [id]: ok } })),
      finishCase: (id) => set((s) => ({ cases: { ...s.cases, [id]: true } })),
      visit: (id) => set((s) => (s.visited[id] ? s : { visited: { ...s.visited, [id]: true } })),
      sim: (id) => set((s) => (s.simmed[id] ? s : { simmed: { ...s.simmed, [id]: true } })),
      setKnown: (name, v) => set((s) => ({ known: { ...s.known, [name]: v } })),
      toggleDark: () => set((s) => ({ dark: !s.dark })),
      reset: () => set({ ...empty }),
    }),
    { name: 'therapy-master-v2', version: 2 },
  ),
);
