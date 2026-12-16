import { r as __toESM } from "../_runtime.mjs";
import { Kt as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as useProgress, n as answerStats, r as useHydrated, t as Shell } from "./progress-pnyZu03g.mjs";
import { t as Choice } from "./choice-BBv9myr0.mjs";
import { t as drills } from "./questions-BSQjjPyL.mjs";
// node_modules/.nitro/vite/services/ssr/assets/drill-GPUnKlGI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function DrillPage() {
	const hydrated = useHydrated();
	const answers = useProgress((s) => s.answers);
	const setAnswer = useProgress((s) => s.setAnswer);
	const resetAnswers = useProgress((s) => s.resetAnswers);
	const [onlyMiss, setOnlyMiss] = (0, import_react.useState)(false);
	const [cursor, setCursor] = (0, import_react.useState)(0);
	const [round, setRound] = (0, import_react.useState)(0);
	const [solved, setSolved] = (0, import_react.useState)(false);
	const stats = answerStats(answers);
	const pool = (0, import_react.useMemo)(() => {
		if (!onlyMiss) return drills;
		const missed = drills.filter((item) => answers[item.id] === false);
		return missed.length ? missed : drills;
	}, [onlyMiss, answers]);
	const item = pool[cursor % pool.length];
	(0, import_react.useEffect)(() => {
		setSolved(false);
	}, [item.id, round]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-end justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-serif text-4xl",
				children: "搶分"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 max-w-xl text-muted",
				children: "題目依會考常考點改寫，不是照抄講義。選完才看理由。"
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "font-serif text-3xl",
				children: [hydrated && stats.total ? `${stats.correct}/${stats.total}` : "—", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "ml-2 font-sans text-sm text-muted",
					children: "答對"
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex flex-wrap gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						setOnlyMiss(false);
						setCursor(0);
						setRound((value) => value + 1);
					},
					className: "min-h-11 rounded-full px-4 text-sm " + (!onlyMiss ? "bg-ink text-paper" : "border border-paper-2 bg-card"),
					children: [
						"全部 ",
						drills.length,
						" 題"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						setOnlyMiss(true);
						setCursor(0);
						setRound((value) => value + 1);
					},
					className: "min-h-11 rounded-full px-4 text-sm " + (onlyMiss ? "bg-ink text-paper" : "border border-paper-2 bg-card"),
					children: ["只練錯題 ", hydrated ? stats.misses.length : 0]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						resetAnswers();
						setCursor(0);
						setOnlyMiss(false);
						setRound((value) => value + 1);
					},
					className: "min-h-11 rounded-full border border-paper-2 px-4 text-sm text-muted",
					children: "清除成績"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "mt-6 rounded-2xl border border-paper-2 bg-card p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs tracking-wide text-stamp",
					children: [
						item.station,
						" · ",
						(cursor % pool.length + 1).toString(),
						" / ",
						pool.length
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
						prompt: item.prompt,
						choices: item.choices,
						answer: item.answer,
						why: item.why,
						onPick: (ok) => {
							setAnswer(item.id, ok);
							setSolved(true);
						}
					}, `${round}-${item.id}`)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-5 flex justify-end",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: !solved,
						onClick: () => setCursor((value) => value + 1),
						className: "min-h-11 rounded-full bg-line px-5 text-sm text-paper disabled:opacity-40",
						children: "下一題"
					})
				})
			]
		})
	] });
}
export { DrillPage as component };
