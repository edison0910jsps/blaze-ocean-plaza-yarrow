import { r as __toESM } from "../_runtime.mjs";
import { Kt as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/choice-BBv9myr0.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Choice({ prompt, choices, answer, why, onPick }) {
	const [picked, setPicked] = (0, import_react.useState)(null);
	const locked = picked !== null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
			className: "text-base font-medium text-ink",
			children: prompt
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3 grid gap-2",
			children: choices.map((choice, index) => {
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					disabled: locked,
					onClick: () => {
						setPicked(index);
						onPick?.(index === answer);
					},
					className: "flex min-h-11 w-full items-start gap-3 rounded-xl border px-3 py-2.5 text-left text-sm " + (locked && index === answer ? "border-line bg-line-soft text-ink" : locked && index === picked && index !== answer ? "border-stamp bg-stamp-soft text-ink" : "border-paper-2 bg-card text-ink hover:border-line"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-serif text-muted",
						children: String.fromCharCode(65 + index)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: choice })]
				}, `${index}-${choice}`);
			})
		}),
		locked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm leading-relaxed text-muted",
			children: why
		}) : null
	] });
}
export { Choice as t };
