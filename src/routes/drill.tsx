import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Shell } from "@/components/shell";
import { Choice } from "@/components/choice";
import { drills } from "@/data/questions";
import { answerStats, useHydrated, useProgress } from "@/lib/progress";

export const Route = createFileRoute("/drill")({ component: DrillPage });

function DrillPage() {
  const hydrated = useHydrated();
  const answers = useProgress((s) => s.answers);
  const setAnswer = useProgress((s) => s.setAnswer);
  const resetAnswers = useProgress((s) => s.resetAnswers);
  const [onlyMiss, setOnlyMiss] = useState(false);
  const [cursor, setCursor] = useState(0);
  const [round, setRound] = useState(0);
  const [solved, setSolved] = useState(false);

  const stats = answerStats(answers);
  const pool = useMemo(() => {
    if (!onlyMiss) return drills;
    const missed = drills.filter((item) => answers[item.id] === false);
    return missed.length ? missed : drills;
  }, [onlyMiss, answers]);

  const item = pool[cursor % pool.length];

  useEffect(() => {
    setSolved(false);
  }, [item.id, round]);

  return (
    <Shell>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-serif text-4xl">搶分</h1>
          <p className="mt-1 max-w-xl text-muted">
            題目依會考常考點改寫，不是照抄講義。選完才看理由。
          </p>
        </div>
        <p className="font-serif text-3xl">
          {hydrated && stats.total ? `${stats.correct}/${stats.total}` : "—"}
          <span className="ml-2 font-sans text-sm text-muted">答對</span>
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setOnlyMiss(false);
            setCursor(0);
            setRound((value) => value + 1);
          }}
          className={
            "min-h-11 rounded-full px-4 text-sm " +
            (!onlyMiss ? "bg-ink text-paper" : "border border-paper-2 bg-card")
          }
        >
          全部 {drills.length} 題
        </button>
        <button
          type="button"
          onClick={() => {
            setOnlyMiss(true);
            setCursor(0);
            setRound((value) => value + 1);
          }}
          className={
            "min-h-11 rounded-full px-4 text-sm " +
            (onlyMiss ? "bg-ink text-paper" : "border border-paper-2 bg-card")
          }
        >
          只練錯題 {hydrated ? stats.misses.length : 0}
        </button>
        <button
          type="button"
          onClick={() => {
            resetAnswers();
            setCursor(0);
            setOnlyMiss(false);
            setRound((value) => value + 1);
          }}
          className="min-h-11 rounded-full border border-paper-2 px-4 text-sm text-muted"
        >
          清除成績
        </button>
      </div>

      <article className="mt-6 rounded-2xl border border-paper-2 bg-card p-5">
        <p className="text-xs tracking-wide text-stamp">
          {item.station} · {((cursor % pool.length) + 1).toString()} / {pool.length}
        </p>
        <div className="mt-3">
          <Choice
            key={`${round}-${item.id}`}
            prompt={item.prompt}
            choices={item.choices}
            answer={item.answer}
            why={item.why}
            onPick={(ok) => {
              setAnswer(item.id, ok);
              setSolved(true);
            }}
          />
        </div>
        <div className="mt-5 flex justify-end">
          <button
            type="button"
            disabled={!solved}
            onClick={() => setCursor((value) => value + 1)}
            className="min-h-11 rounded-full bg-line px-5 text-sm text-paper disabled:opacity-40"
          >
            下一題
          </button>
        </div>
      </article>
    </Shell>
  );
}
