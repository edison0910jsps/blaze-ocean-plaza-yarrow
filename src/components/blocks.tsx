import type { Block } from "@/data/grammar";

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-3 text-sm leading-relaxed sm:text-base">
      {blocks.map((block, index) => {
        if (block.kind === "p") {
          return <p key={index}>{block.text}</p>;
        }
        if (block.kind === "formula") {
          return (
            <div key={index} className="rounded-xl bg-line-soft px-4 py-3 font-serif text-ink">
              {block.lines.map((line, lineIndex) => (
                <p key={lineIndex}>{line}</p>
              ))}
            </div>
          );
        }
        if (block.kind === "ex") {
          return (
            <div key={index}>
              <p>
                <span className="mr-2 text-xs font-medium tracking-wide text-stamp">例</span>
                <span className="font-medium">{block.en}</span>
              </p>
              <p className="mt-1 text-muted">{block.zh}</p>
            </div>
          );
        }
        if (block.kind === "note") {
          return (
            <p key={index} className="border-l-2 border-stamp pl-3 text-muted">
              <span className="mr-1 font-medium text-stamp">注意</span>
              {block.text}
            </p>
          );
        }
        return (
          <div key={index} className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-paper-2 text-muted">
                  {block.head.map((cell) => (
                    <th key={cell} className="px-2 py-2 font-medium">
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr key={row.join("|")} className="border-b border-paper-2">
                    {row.map((cell, cellIndex) => (
                      <td key={`${cell}-${cellIndex}`} className="px-2 py-2 align-top">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
}

export function Stars({ n }: { n: number }) {
  return (
    <span className="inline-flex items-center gap-1" aria-label={`出現程度 ${n}，滿分 5`}>
      {Array.from({ length: 5 }, (_, index) => (
        <span
          key={index}
          className={"h-1.5 w-3 rounded-full " + (index < n ? "bg-stamp" : "bg-paper-2")}
        />
      ))}
    </span>
  );
}
