import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Shell } from "@/components/shell";
import { Stars } from "@/components/blocks";
import { posLabels, vocab, type Pos, type Vocab } from "@/data/vocab";
import { useHydrated, useProgress } from "@/lib/progress";

export const Route = createFileRoute("/words")({ component: WordsPage });

type Mode = "card" | "list" | "mix";

function WordsPage() {
  const hydrated = useHydrated();
  const known = useProgress((s) => s.known);
  const know = useProgress((s) => s.know);
  const forget = useProgress((s) => s.forget);
  const [mode, setMode] = useState<Mode>("card");
  const [star, setStar] = useState<0 | 1 | 2 | 3 | 4 | 5>(0);
  const [pos, setPos] = useState<Pos | "全部">("全部");
  const [onlyNew, setOnlyNew] = useState(false);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return vocab.filter((item) => {
      if (star && item.stars !== star) return false;
      if (pos !== "全部" && item.pos !== pos) return false;
      if (onlyNew && known[item.id]) return false;
      if (!q) return true;
      return (
        item.word.includes(q) ||
        item.meaning.includes(query.trim()) ||
        item.confuse?.word.includes(q) ||
        item.confuse?.meaning.includes(query.trim()) ||
        false
      );
    });
  }, [star, pos, onlyNew, query, known]);

  const knownCount = vocab.filter((item) => known[item.id]).length;

  return (
    <Shell>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-serif text-4xl">單字</h1>
          <p className="mt-1 text-muted">
            {hydrated ? `已熟 ${knownCount} / ${vocab.length}` : "進度讀取中"}
            。長條越滿，越常在會考出現。
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="練習方式">
        {(
          [
            ["card", "字卡"],
            ["list", "列表"],
            ["mix", "易混淆"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setMode(id)}
            className={
              "min-h-11 rounded-full px-4 text-sm " +
              (mode === id ? "bg-ink text-paper" : "border border-paper-2 bg-card text-ink")
            }
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="找單字或中文"
          className="w-full rounded-xl border border-paper-2 bg-card px-4 py-3 outline-none placeholder:text-muted focus:border-line"
        />
        <label className="flex min-h-11 items-center gap-2 rounded-xl border border-paper-2 bg-card px-4 text-sm">
          <input type="checkbox" checked={onlyNew} onChange={(event) => setOnlyNew(event.target.checked)} />
          只看還沒熟的
        </label>
      </div>

      <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
        {([0, 5, 4, 3, 2, 1] as const).map((value) => (
          <FilterChip key={value} active={star === value} onClick={() => setStar(value)}>
            {value === 0 ? "全部頻率" : `${value} 級`}
          </FilterChip>
        ))}
        <FilterChip active={pos === "全部"} onClick={() => setPos("全部")}>
          全部詞性
        </FilterChip>
        {posLabels.map((label) => (
          <FilterChip key={label} active={pos === label} onClick={() => setPos(label)}>
            {label}
          </FilterChip>
        ))}
      </div>

      <p className="mt-3 text-sm text-muted">{filtered.length} 字</p>

      {filtered.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-dashed border-paper-2 px-4 py-10 text-center text-muted">
          這個篩選沒有單字。放寬條件再看看。
        </p>
      ) : mode === "card" ? (
        <CardMode items={filtered} known={known} know={know} forget={forget} />
      ) : mode === "list" ? (
        <ListMode items={filtered} known={known} know={know} forget={forget} />
      ) : (
        <MixMode items={filtered.filter((item) => item.confuse)} />
      )}
    </Shell>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        "min-h-11 shrink-0 rounded-full px-3 text-sm " +
        (active ? "bg-line text-paper" : "border border-paper-2 bg-card")
      }
    >
      {children}
    </button>
  );
}

function CardMode({
  items,
  known,
  know,
  forget,
}: {
  items: Vocab[];
  known: Record<string, true>;
  know: (id: string) => void;
  forget: (id: string) => void;
}) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const safeIndex = Math.min(index, items.length - 1);
  const item = items[safeIndex];

  function go(next: number) {
    setIndex((next + items.length) % items.length);
    setFlipped(false);
  }

  return (
    <div className="mt-4">
      <button
        type="button"
        onClick={() => setFlipped((value) => !value)}
        className="flex min-h-72 w-full flex-col items-start justify-between rounded-2xl border border-paper-2 bg-card p-6 text-left"
        aria-pressed={flipped}
      >
        <div className="flex w-full items-center justify-between">
          <Stars n={item.stars} />
          <span className="text-sm text-muted">
            {safeIndex + 1} / {items.length}
          </span>
        </div>
        {flipped ? (
          <div>
            <p className="text-sm text-muted">{item.pos}</p>
            <p className="mt-1 font-serif text-3xl">{item.meaning}</p>
            {item.confuse ? (
              <p className="mt-4 text-sm">
                不要看成 <span className="font-medium">{item.confuse.word}</span>
                <span className="text-muted"> · {item.confuse.meaning}</span>
              </p>
            ) : (
              <p className="mt-4 text-sm text-muted">這個字沒有特別容易混的拼法。</p>
            )}
          </div>
        ) : (
          <div>
            <p className="text-sm text-line">{item.pos}</p>
            <p className="mt-1 font-serif text-4xl tracking-tight break-words sm:text-5xl">{item.word}</p>
            <p className="mt-4 text-sm text-muted">點一下看意思</p>
          </div>
        )}
        <span className="text-xs text-muted">{known[item.id] ? "已標記熟" : "尚未標記"}</span>
      </button>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <button type="button" className="min-h-11 rounded-xl border border-paper-2 bg-card" onClick={() => go(safeIndex - 1)}>
          上一張
        </button>
        <button type="button" className="min-h-11 rounded-xl border border-paper-2 bg-card" onClick={() => go(safeIndex + 1)}>
          下一張
        </button>
        <button
          type="button"
          className="min-h-11 rounded-xl border border-stamp text-stamp"
          onClick={() => {
            forget(item.id);
            go(safeIndex + 1);
          }}
        >
          還不熟
        </button>
        <button
          type="button"
          className="min-h-11 rounded-xl bg-line text-paper"
          onClick={() => {
            know(item.id);
            go(safeIndex + 1);
          }}
        >
          記住了
        </button>
      </div>
    </div>
  );
}

function ListMode({
  items,
  known,
  know,
  forget,
}: {
  items: Vocab[];
  known: Record<string, true>;
  know: (id: string) => void;
  forget: (id: string) => void;
}) {
  return (
    <ul className="mt-4 divide-y divide-paper-2 rounded-2xl border border-paper-2 bg-card">
      {items.map((item) => {
        const on = Boolean(known[item.id]);
        return (
          <li key={item.id} className="flex items-center gap-3 px-4 py-3">
            <div className="min-w-0 flex-1">
              <p className="font-medium">
                {item.word}
                <span className="ml-2 text-sm text-muted">{item.pos}</span>
              </p>
              <p className="text-sm text-muted">
                {item.meaning}
                {item.confuse ? ` · 勿混 ${item.confuse.word}（${item.confuse.meaning}）` : ""}
              </p>
            </div>
            <Stars n={item.stars} />
            <button
              type="button"
              onClick={() => (on ? forget(item.id) : know(item.id))}
              className={
                "min-h-11 shrink-0 rounded-full px-3 text-sm " +
                (on ? "bg-line text-paper" : "border border-paper-2")
              }
            >
              {on ? "已熟" : "標記"}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

function MixMode({ items }: { items: Vocab[] }) {
  const [cursor, setCursor] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  if (items.length === 0) {
    return <p className="mt-8 text-muted">這組篩選裡沒有易混淆的字。把詞性改回全部試試。</p>;
  }
  const item = items[cursor % items.length];
  const pair = item.confuse;
  if (!pair) return null;
  const options = [
    { word: item.word, meaning: item.meaning },
    { word: pair.word, meaning: pair.meaning },
  ];
  const askLeft = cursor % 2 === 0;
  const target = askLeft ? options[0] : options[1];
  const shown = askLeft ? [options[0], options[1]] : [options[1], options[0]];

  return (
    <div className="mt-4 rounded-2xl border border-paper-2 bg-card p-5">
      <p className="text-sm text-muted">哪一個字是這個意思？</p>
      <p className="mt-2 font-serif text-3xl">{target.meaning}</p>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {shown.map((option) => {
          const locked = picked !== null;
          const right = locked && option.word === target.word;
          const wrong = locked && picked === option.word && option.word !== target.word;
          return (
            <button
              key={option.word}
              type="button"
              disabled={locked}
              onClick={() => setPicked(option.word)}
              className={
                "min-h-14 rounded-xl border px-4 py-3 text-left " +
                (right
                  ? "border-line bg-line-soft"
                  : wrong
                    ? "border-stamp bg-stamp-soft"
                    : "border-paper-2 bg-paper")
              }
            >
              <span className="font-serif text-2xl">{option.word}</span>
              {locked ? <span className="mt-1 block text-sm text-muted">{option.meaning}</span> : null}
            </button>
          );
        })}
      </div>
      {picked ? (
        <button
          type="button"
          className="mt-4 min-h-11 rounded-full bg-ink px-5 text-sm text-paper"
          onClick={() => {
            setPicked(null);
            setCursor((value) => value + 1);
          }}
        >
          下一組
        </button>
      ) : null}
    </div>
  );
}
