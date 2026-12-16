import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as useProgress, t as Shell } from "./progress-pnyZu03g.mjs";
import { t as Blocks } from "./blocks-D-4nQOA2.mjs";
import { t as Choice } from "./choice-BBv9myr0.mjs";
import { r as topics, t as getTopic } from "./grammar-CJFZEmcv.mjs";
import { n as Route } from "./router-pBmy5uxT.mjs";
// node_modules/.nitro/vite/services/ssr/assets/topic._topicId-DGbA9spB.js
var import_jsx_runtime = require_jsx_runtime();
function TopicPage() {
	const { topicId } = Route.useParams();
	const topic = getTopic(topicId);
	const sections = useProgress((s) => s.sections);
	const markSection = useProgress((s) => s.markSection);
	if (!topic) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
		className: "font-serif text-3xl",
		children: "找不到這一站"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/",
		className: "mt-4 inline-flex min-h-11 items-center text-line",
		children: "回到線路"
	})] });
	const index = topics.findIndex((item) => item.id === topic.id);
	const done = topic.sections.filter((section) => sections[section.id]).length;
	const prev = topics[index - 1];
	const next = topics[index + 1];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-sm text-muted",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "text-line",
					children: "線路"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mx-2",
					children: "/"
				}),
				"第 ",
				index + 1,
				" 站"
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-2 flex flex-wrap items-end justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-serif text-4xl",
				children: topic.title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-muted",
				children: topic.en
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted",
				children: [
					done,
					" / ",
					topic.sections.length,
					" 小節"
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 max-w-2xl",
			children: topic.summary
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6 space-y-4",
			children: topic.sections.map((section) => {
				const read = Boolean(sections[section.id]);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					id: section.id,
					className: "rounded-2xl border border-paper-2 bg-card p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
							className: "mb-4 flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-serif text-2xl",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mr-2 text-line",
									children: section.code
								}), section.title]
							}), read ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-full border border-line px-3 py-1 text-xs text-line",
								children: "已讀"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => markSection(section.id),
								className: "min-h-11 rounded-full border border-paper-2 px-3 text-xs text-muted",
								children: "標成已讀"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Blocks, { blocks: section.blocks }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 border-t border-paper-2 pt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-2 text-xs tracking-wide text-stamp",
								children: "小試"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
								prompt: section.quiz.q,
								choices: section.quiz.choices,
								answer: section.quiz.answer,
								why: section.quiz.why,
								onPick: (ok) => {
									if (ok) markSection(section.id);
								}
							})]
						})
					]
				}, section.id);
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 flex items-center justify-between gap-3",
			children: [prev ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/topic/$topicId",
				params: { topicId: prev.id },
				className: "min-h-11 text-sm text-line",
				children: ["上一站 · ", prev.title]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), next ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/topic/$topicId",
				params: { topicId: next.id },
				className: "min-h-11 text-sm text-line",
				children: ["下一站 · ", next.title]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/drill",
				className: "min-h-11 text-sm text-line",
				children: "去搶分"
			})]
		})
	] });
}
export { TopicPage as component };
