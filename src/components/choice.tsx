import { useState } from "react";

export function Choice({
  prompt,
  choices,
  answer,
  why,
  onPick,
}: {
  prompt: string;
  choices: string[];
  answer: number;
  why: string;
  onPick?: (ok: boolean) => void;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const locked = picked !== null;

  return (
    <fieldset>
      <legend className="text-base font-medium text-ink">{prompt}</legend>
      <div className="mt-3 grid gap-2">
        {choices.map((choice, index) => {
          const right = locked && index === answer;
          const wrong = locked && index === picked && index !== answer;
          return (
            <button
              key={`${index}-${choice}`}
              type="button"
              disabled={locked}
              onClick={() => {
                setPicked(index);
                onPick?.(index === answer);
              }}
              className={
                "flex min-h-11 w-full items-start gap-3 rounded-xl border px-3 py-2.5 text-left text-sm " +
                (right
                  ? "border-line bg-line-soft text-ink"
                  : wrong
                    ? "border-stamp bg-stamp-soft text-ink"
                    : "border-paper-2 bg-card text-ink hover:border-line")
              }
            >
              <span className="font-serif text-muted">{String.fromCharCode(65 + index)}</span>
              <span>{choice}</span>
            </button>
          );
        })}
      </div>
      {locked ? <p className="mt-3 text-sm leading-relaxed text-muted">{why}</p> : null}
    </fieldset>
  );
}
