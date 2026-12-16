import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { Blocks } from "@/components/blocks";
import { Choice } from "@/components/choice";
import { getTopic, topics } from "@/data/grammar";
import { useProgress } from "@/lib/progress";

export const Route = createFileRoute("/topic/$topicId")({ component: TopicPage });

function TopicPage() {
  const { topicId } = Route.useParams();
  const topic = getTopic(topicId);
  const sections = useProgress((s) => s.sections);
  const markSection = useProgress((s) => s.markSection);

  if (!topic) {
    return (
      <Shell>
        <h1 className="font-serif text-3xl">找不到這一站</h1>
        <Link to="/" className="mt-4 inline-flex min-h-11 items-center text-line">
          回到線路
        </Link>
      </Shell>
    );
  }

  const index = topics.findIndex((item) => item.id === topic.id);
  const done = topic.sections.filter((section) => sections[section.id]).length;
  const prev = topics[index - 1];
  const next = topics[index + 1];

  return (
    <Shell>
      <p className="text-sm text-muted">
        <Link to="/" className="text-line">
          線路
        </Link>
        <span className="mx-2">/</span>
        第 {index + 1} 站
      </p>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-serif text-4xl">{topic.title}</h1>
          <p className="mt-1 text-muted">{topic.en}</p>
        </div>
        <p className="text-sm text-muted">
          {done} / {topic.sections.length} 小節
        </p>
      </div>
      <p className="mt-3 max-w-2xl">{topic.summary}</p>

      <div className="mt-6 space-y-4">
        {topic.sections.map((section) => {
          const read = Boolean(sections[section.id]);
          return (
            <article key={section.id} id={section.id} className="rounded-2xl border border-paper-2 bg-card p-5">
              <header className="mb-4 flex items-start justify-between gap-3">
                <h2 className="font-serif text-2xl">
                  <span className="mr-2 text-line">{section.code}</span>
                  {section.title}
                </h2>
                {read ? (
                  <span className="rounded-full border border-line px-3 py-1 text-xs text-line">已讀</span>
                ) : (
                  <button
                    type="button"
                    onClick={() => markSection(section.id)}
                    className="min-h-11 rounded-full border border-paper-2 px-3 text-xs text-muted"
                  >
                    標成已讀
                  </button>
                )}
              </header>
              <Blocks blocks={section.blocks} />
              <div className="mt-5 border-t border-paper-2 pt-4">
                <p className="mb-2 text-xs tracking-wide text-stamp">小試</p>
                <Choice
                  prompt={section.quiz.q}
                  choices={section.quiz.choices}
                  answer={section.quiz.answer}
                  why={section.quiz.why}
                  onPick={(ok) => {
                    if (ok) markSection(section.id);
                  }}
                />
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-between gap-3">
        {prev ? (
          <Link to="/topic/$topicId" params={{ topicId: prev.id }} className="min-h-11 text-sm text-line">
            上一站 · {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to="/topic/$topicId" params={{ topicId: next.id }} className="min-h-11 text-sm text-line">
            下一站 · {next.title}
          </Link>
        ) : (
          <Link to="/drill" className="min-h-11 text-sm text-line">
            去搶分
          </Link>
        )}
      </div>
    </Shell>
  );
}
