import { r as __toESM } from "../_runtime.mjs";
import { Kt as require_react, f as useRouterState, x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
// node_modules/.nitro/vite/services/ssr/assets/progress-pnyZu03g.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var links = [
	{
		to: "/",
		label: "線路",
		match: (path) => path === "/" || path.startsWith("/topic")
	},
	{
		to: "/words",
		label: "單字",
		match: (path) => path.startsWith("/words")
	},
	{
		to: "/drill",
		label: "搶分",
		match: (path) => path.startsWith("/drill")
	}
];
function Item({ to, label, active }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to,
		className: "flex min-h-11 w-full items-center justify-center px-3 text-sm md:w-auto md:justify-start " + (active ? "font-medium text-line" : "text-muted"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: active ? "border-b-2 border-line pb-0.5" : "",
			children: label
		})
	});
}
function Shell({ children }) {
	const path = useRouterState({ select: (s) => s.location.pathname });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-paper text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-20 border-b border-paper-2 bg-paper/95 backdrop-blur",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-5xl items-center justify-between px-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/",
						className: "flex min-h-11 items-baseline gap-2 py-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-serif text-xl font-semibold tracking-tight",
							children: "藍線文法"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden text-sm text-muted sm:inline",
							children: "會考英文"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "hidden md:flex",
						"aria-label": "主要",
						children: links.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Item, {
							to: link.to,
							label: link.label,
							active: link.match(path)
						}, link.to))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "mx-auto w-full max-w-5xl px-4 pt-6 pb-28 md:pb-12",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "fixed inset-x-0 bottom-0 z-20 border-t border-paper-2 bg-paper/95 backdrop-blur md:hidden",
				"aria-label": "主要",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto grid max-w-5xl grid-cols-3",
					children: links.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Item, {
						to: link.to,
						label: link.label,
						active: link.match(path)
					}, link.to))
				})
			})
		]
	});
}
var useProgress = create()(persist((set) => ({
	known: {},
	sections: {},
	answers: {},
	know: (id) => set((s) => ({ known: {
		...s.known,
		[id]: true
	} })),
	forget: (id) => set((s) => {
		const known = { ...s.known };
		delete known[id];
		return { known };
	}),
	markSection: (id) => set((s) => ({ sections: {
		...s.sections,
		[id]: true
	} })),
	setAnswer: (id, ok) => set((s) => ({ answers: {
		...s.answers,
		[id]: ok
	} })),
	resetAnswers: () => set({ answers: {} })
}), {
	name: "lanxian-progress-v1",
	skipHydration: true
}));
function useHydrated() {
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let alive = true;
		const unsub = useProgress.persist.onFinishHydration(() => {
			if (alive) setReady(true);
		});
		useProgress.persist.rehydrate();
		return () => {
			alive = false;
			unsub();
		};
	}, []);
	return ready;
}
function answerStats(answers) {
	const ids = Object.keys(answers);
	const correct = ids.filter((id) => answers[id]).length;
	return {
		total: ids.length,
		correct,
		misses: ids.filter((id) => !answers[id])
	};
}
export { useProgress as i, answerStats as n, useHydrated as r, Shell as t };
