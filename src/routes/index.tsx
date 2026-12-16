import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Shell } from "@/components/shell";
import { Stars } from "@/components/blocks";
import { sectionCount, topics } from "@/data/grammar";
import { drills } from "@/data/questions";
import { vocab } from "@/data/vocab";
import { answerStats, useHydrated, useProgress } from "@/lib/progress";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const hydrated = useHydrated();
  const known = useProgress((s) => s.known);
  const sections = useProgress((s) => s.sections);
  const answers = useProgress((s) => s.answers);
  const [query, setQuery] = useState("");

  const doneTopics = topics.filter((topic) => topic.sections.every((section) => sections[section.id]));
  const next = topics.find((topic) => topic.sections.some((section) => !sections[section.id])) ?? topics[0];
  const stats = answerStats(answers);
  const knownCount = Object.keys(known).length;
  const totalSections = sectionCount();
  const doneSections = topics.reduce(
    (sum, topic) => sum + topic.sections.filter((section) => sections[section.id]).length,
    0,
  );

  const q = query.trim().toLowerCase();
  const topicHits = useMemo(() => {
    if (!q) return [];
    return topics.filter(
      (topic) =>
        topic.title.includes(query.trim()) ||
        topic.en.toLowerCase().includes(q) ||
        topic.sections.some((section) => section.title.includes(query.trim()) || section.code.toLowerCase().includes(q)),
    );
  }, [q, query]);
  const wordHits = useMemo(() => {
    if (!q) return [];
    return vocab
      .filter((item) => item.word.includes(q) || item.meaning.includes(query.trim()) || item.confuse?.word.includes(q))
      .slice(0, 8);
  }, [q, query]);

  const hot = vocab.filter((item) => item.stars >= 4);

  return (
    <Shell>
      <p className="text-sm tracking-wide text-line">國中教育會考 · 英文</p>
      <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">沿著一條線，把文法走完。</h1>
      <p className="mt-3 max-w-xl text-muted">
        十一個文法站、{vocab.length} 個會考單字、{drills.length} 題搶分。讀完一小節就做一題，答對才算過站。
      </p>

      <dl className="mt-6 grid grid-cols-3 gap-3 border-y border-paper-2 py-4">
        <Stat label="已熟單字" value={hydrated ? `${knownCount}` : "—"} hint={`/ ${vocab.length}`} />
        <Stat label="完成小節" value={hydrated ? `${doneSections}` : "—"} hint={`/ ${totalSections}`} />
        <Stat
          label="搶分正確"
          value={hydrated && stats.total ? `${Math.round((stats.correct / stats.total) * 100)}%` : "—"}
          hint={hydrated && stats.total ? `${stats.correct}/${stats.total}` : "未答"}
        />
      </dl>

      <label className="mt-6 block">
        <span className="sr-only">搜尋文法或單字</span>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="搜尋站名、句型或單字"
          className="w-full rounded-xl border border-paper-2 bg-card px-4 py-3 text-ink outline-none placeholder:text-muted focus:border-line"
        />
      </label>

      {q ? (
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <section className="rounded-2xl border border-paper-2 bg-card p-4">
            <h2 className="font-serif text-lg">文法</h2>
            {topicHits.length === 0 ? <p className="mt-2 text-sm text-muted">沒有對上的站。</p> : null}
            <ul className="mt-2">
              {topicHits.map((topic) => (
                <li key={topic.id}>
                  <Link to="/topic/$topicId" params={{ topicId: topic.id }} className="flex min-h-11 items-center justify-between">
                    <span>{topic.title}</span>
                    <span className="text-sm text-muted">{topic.en}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <section className="rounded-2xl border border-paper-2 bg-card p-4">
            <h2 className="font-serif text-lg">單字</h2>
            {wordHits.length === 0 ? <p className="mt-2 text-sm text-muted">沒有對上的字。</p> : null}
            <ul className="mt-2">
              {wordHits.map((item) => (
                <li key={item.id} className="flex min-h-11 items-center justify-between gap-3">
                  <span className="font-medium">{item.word}</span>
                  <span className="text-sm text-muted">
                    {item.pos} {item.meaning}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      ) : null}

      <section className="mt-8" aria-label="文法站">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="font-serif text-2xl">文法站</h2>
          <p className="text-sm text-muted">
            {hydrated ? `${doneTopics.length} / ${topics.length} 站` : "進度讀取中"}
          </p>
        </div>
        <div className="overflow-x-auto pb-2">
          <ol className="flex w-max lg:w-full">
            {topics.map((topic, index) => {
              const done = topic.sections.every((section) => sections[section.id]);
              const current = topic.id === next.id && !done;
              return (
                <li key={topic.id} className="relative w-16 shrink-0 lg:w-auto lg:flex-1">
                  {index < topics.length - 1 ? (
                    <span className="absolute top-3.5 left-1/2 h-px w-full bg-line" aria-hidden="true" />
                  ) : null}
                  <Link
                    to="/topic/$topicId"
                    params={{ topicId: topic.id }}
                    className="relative z-10 flex flex-col items-center px-1 py-1"
                  >
                    <span
                      className={
                        "grid size-8 place-items-center rounded-full border text-xs " +
                        (done
                          ? "border-line bg-line text-paper"
                          : "border-line bg-paper text-line") +
                        (current ? " ring-2 ring-stamp ring-offset-2 ring-offset-paper" : "")
                      }
                    >
                      {index + 1}
                    </span>
                    <span className="mt-2 text-center text-xs">{topic.title}</span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <div className="mt-6 grid gap-4 lg:grid-cols-5">
        <article className="rounded-2xl border border-paper-2 bg-card p-5 lg:col-span-3">
          <p className="text-xs tracking-wide text-stamp">下一站</p>
          <h2 className="mt-1 font-serif text-3xl">{next.title}</h2>
          <p className="mt-1 text-sm text-muted">{next.en}</p>
          <p className="mt-3">{next.summary}</p>
          <ol className="mt-4 space-y-2">
            {next.sections.map((section) => (
              <li key={section.id} className="flex items-center gap-3 text-sm">
                <span className={"w-8 font-serif " + (sections[section.id] ? "text-line" : "text-muted")}>
                  {section.code}
                </span>
                <span className={sections[section.id] ? "text-muted line-through" : ""}>{section.title}</span>
              </li>
            ))}
          </ol>
          <Link
            to="/topic/$topicId"
            params={{ topicId: next.id }}
            className="mt-5 inline-flex min-h-11 items-center rounded-full bg-line px-5 text-sm font-medium text-paper"
          >
            進入這一站
          </Link>
        </article>

        <aside className="flex flex-col gap-4 lg:col-span-2">
          <section className="rounded-2xl border border-paper-2 bg-card p-5">
            <div className="flex items-baseline justify-between">
              <h2 className="font-serif text-xl">高頻單字</h2>
              <Link to="/words" className="text-sm text-line">
                全部
              </Link>
            </div>
            <ul className="mt-3 space-y-2">
              {hot.map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-3 text-sm">
                  <span className="font-medium">{item.word}</span>
                  <span className="flex items-center gap-2 text-muted">
                    {item.meaning}
                    <Stars n={item.stars} />
                  </span>
                </li>
              ))}
            </ul>
          </section>
          <section className="rounded-2xl border border-paper-2 bg-card p-5">
            <h2 className="font-serif text-xl">搶分</h2>
            <p className="mt-2 text-sm text-muted">一題一解。答完會記住對錯，下次可只練錯的。</p>
            <Link
              to="/drill"
              className="mt-4 inline-flex min-h-11 items-center rounded-full border border-stamp px-5 text-sm font-medium text-stamp"
            >
              開始 {drills.length} 題
            </Link>
          </section>
        </aside>
      </div>
    </Shell>
  );
}

function Stat({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div>
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-1 font-serif text-3xl leading-none">
        {value}
        <span className="ml-1 font-sans text-sm text-muted">{hint}</span>
      </dd>
    </div>
  );
}
