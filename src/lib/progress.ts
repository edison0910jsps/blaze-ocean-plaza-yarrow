import { useEffect, useState } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type ProgressState = {
  known: Record<string, true>;
  sections: Record<string, true>;
  answers: Record<string, boolean>;
  know: (id: string) => void;
  forget: (id: string) => void;
  markSection: (id: string) => void;
  setAnswer: (id: string, ok: boolean) => void;
  resetAnswers: () => void;
};

export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      known: {},
      sections: {},
      answers: {},
      know: (id) => set((s) => ({ known: { ...s.known, [id]: true } })),
      forget: (id) =>
        set((s) => {
          const known = { ...s.known };
          delete known[id];
          return { known };
        }),
      markSection: (id) => set((s) => ({ sections: { ...s.sections, [id]: true } })),
      setAnswer: (id, ok) => set((s) => ({ answers: { ...s.answers, [id]: ok } })),
      resetAnswers: () => set({ answers: {} }),
    }),
    { name: "lanxian-progress-v1", skipHydration: true },
  ),
);

export function useHydrated() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let alive = true;
    const unsub = useProgress.persist.onFinishHydration(() => {
      if (alive) setReady(true);
    });
    void useProgress.persist.rehydrate();
    return () => {
      alive = false;
      unsub();
    };
  }, []);
  return ready;
}

export function answerStats(answers: Record<string, boolean>) {
  const ids = Object.keys(answers);
  const correct = ids.filter((id) => answers[id]).length;
  return { total: ids.length, correct, misses: ids.filter((id) => !answers[id]) };
}
