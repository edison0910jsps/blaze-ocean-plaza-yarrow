import { r as __toESM } from "../_runtime.mjs";
import { Kt as require_react, x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as useProgress, n as answerStats, r as useHydrated, t as Shell } from "./progress-pnyZu03g.mjs";
import { n as Stars } from "./blocks-D-4nQOA2.mjs";
import { n as sectionCount, r as topics } from "./grammar-CJFZEmcv.mjs";
import { t as drills } from "./questions-BSQjjPyL.mjs";
import { n as vocab } from "./vocab-icwXLX0Y.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-BtfAVmQo.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	const hydrated = useHydrated();
	const known = useProgress((s) => s.known);
	const sections = useProgress((s) => s.sections);
	const answers = useProgress((s) => s.answers);
	const [query, setQuery] = (0, import_react.useState)("");
	const doneTopics = topics.filter((topic) => topic.sections.every((section) => sections[section.id]));
	const next = topics.find((topic) => topic.sections.some((section) => !sections[section.id])) ?? topics[0];
	const stats = answerStats(answers);
	const knownCount = Object.keys(known).length;
	const totalSections = sectionCount();
	const doneSections = topics.reduce((sum, topic) => sum + topic.sections.filter((section) => sections[section.id]).length, 0);
	const q = query.trim().toLowerCase();
	const topicHits = (0, import_react.useMemo)(() => {
		if (!q) return [];
		return topics.filter((topic) => topic.title.includes(query.trim()) || topic.en.toLowerCase().includes(q) || topic.sections.some((section) => section.title.includes(query.trim()) || section.code.toLowerCase().includes(q)));
	}, [q, query]);
	const wordHits = (0, import_react.useMemo)(() => {
		if (!q) return [];
		return vocab.filter((item) => item.word.includes(q) || item.meaning.includes(query.trim()) || item.confuse?.word.includes(q)).slice(0, 8);
	}, [q, query]);
	const hot = vocab.filter((item) => item.stars >= 4);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm tracking-wide text-line",
			children: "國中教育會考 · 英文"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-2 font-serif text-4xl font-semibold tracking-tight sm:text-5xl",
			children: "沿著一條線，把文法走完。"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-3 max-w-xl text-muted",
			children: [
				"十一個文法站、",
				vocab.length,
				" 個會考單字、",
				drills.length,
				" 題搶分。讀完一小節就做一題，答對才算過站。"
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
			className: "mt-6 grid grid-cols-3 gap-3 border-y border-paper-2 py-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "已熟單字",
					value: hydrated ? `${knownCount}` : "—",
					hint: `/ ${vocab.length}`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "完成小節",
					value: hydrated ? `${doneSections}` : "—",
					hint: `/ ${totalSections}`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "搶分正確",
					value: hydrated && stats.total ? `${Math.round(stats.correct / stats.total * 100)}%` : "—",
					hint: hydrated && stats.total ? `${stats.correct}/${stats.total}` : "未答"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			className: "mt-6 block",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sr-only",
				children: "搜尋文法或單字"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				value: query,
				onChange: (event) => setQuery(event.target.value),
				placeholder: "搜尋站名、句型或單字",
				className: "w-full rounded-xl border border-paper-2 bg-card px-4 py-3 text-ink outline-none placeholder:text-muted focus:border-line"
			})]
		}),
		q ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 grid gap-4 md:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border border-paper-2 bg-card p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-serif text-lg",
						children: "文法"
					}),
					topicHits.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: "沒有對上的站。"
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2",
						children: topicHits.map((topic) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/topic/$topicId",
							params: { topicId: topic.id },
							className: "flex min-h-11 items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: topic.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-muted",
								children: topic.en
							})]
						}) }, topic.id))
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border border-paper-2 bg-card p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-serif text-lg",
						children: "單字"
					}),
					wordHits.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: "沒有對上的字。"
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2",
						children: wordHits.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex min-h-11 items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: item.word
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-sm text-muted",
								children: [
									item.pos,
									" ",
									item.meaning
								]
							})]
						}, item.id))
					})
				]
			})]
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-8",
			"aria-label": "文法站",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex items-baseline justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-2xl",
					children: "文法站"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: hydrated ? `${doneTopics.length} / ${topics.length} 站` : "進度讀取中"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto pb-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "flex w-max lg:w-full",
					children: topics.map((topic, index) => {
						const done = topic.sections.every((section) => sections[section.id]);
						const current = topic.id === next.id && !done;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "relative w-16 shrink-0 lg:w-auto lg:flex-1",
							children: [index < topics.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute top-3.5 left-1/2 h-px w-full bg-line",
								"aria-hidden": "true"
							}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/topic/$topicId",
								params: { topicId: topic.id },
								className: "relative z-10 flex flex-col items-center px-1 py-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid size-8 place-items-center rounded-full border text-xs " + (done ? "border-line bg-line text-paper" : "border-line bg-paper text-line") + (current ? " ring-2 ring-stamp ring-offset-2 ring-offset-paper" : ""),
									children: index + 1
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-2 text-center text-xs",
									children: topic.title
								})]
							})]
						}, topic.id);
					})
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-4 lg:grid-cols-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "rounded-2xl border border-paper-2 bg-card p-5 lg:col-span-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-wide text-stamp",
						children: "下一站"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-1 font-serif text-3xl",
						children: next.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: next.en
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3",
						children: next.summary
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "mt-4 space-y-2",
						children: next.sections.map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center gap-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-8 font-serif " + (sections[section.id] ? "text-line" : "text-muted"),
								children: section.code
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: sections[section.id] ? "text-muted line-through" : "",
								children: section.title
							})]
						}, section.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/topic/$topicId",
						params: { topicId: next.id },
						className: "mt-5 inline-flex min-h-11 items-center rounded-full bg-line px-5 text-sm font-medium text-paper",
						children: "進入這一站"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "flex flex-col gap-4 lg:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-2xl border border-paper-2 bg-card p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-serif text-xl",
							children: "高頻單字"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/words",
							className: "text-sm text-line",
							children: "全部"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 space-y-2",
						children: hot.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center justify-between gap-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: item.word
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-2 text-muted",
								children: [item.meaning, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stars, { n: item.stars })]
							})]
						}, item.id))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-2xl border border-paper-2 bg-card p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-serif text-xl",
							children: "搶分"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted",
							children: "一題一解。答完會記住對錯，下次可只練錯的。"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/drill",
							className: "mt-4 inline-flex min-h-11 items-center rounded-full border border-stamp px-5 text-sm font-medium text-stamp",
							children: [
								"開始 ",
								drills.length,
								" 題"
							]
						})
					]
				})]
			})]
		})
	] });
}
function Stat({ label, value, hint }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
		className: "text-xs text-muted",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
		className: "mt-1 font-serif text-3xl leading-none",
		children: [value, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "ml-1 font-sans text-sm text-muted",
			children: hint
		})]
	})] });
}
export { Home as component };
