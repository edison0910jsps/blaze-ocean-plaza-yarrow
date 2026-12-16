import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/blocks-D-4nQOA2.js
var import_jsx_runtime = require_jsx_runtime();
function Blocks({ blocks }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-3 text-sm leading-relaxed sm:text-base",
		children: blocks.map((block, index) => {
			if (block.kind === "p") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: block.text }, index);
			if (block.kind === "formula") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl bg-line-soft px-4 py-3 font-serif text-ink",
				children: block.lines.map((line, lineIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: line }, lineIndex))
			}, index);
			if (block.kind === "ex") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mr-2 text-xs font-medium tracking-wide text-stamp",
				children: "例"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-medium",
				children: block.en
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-muted",
				children: block.zh
			})] }, index);
			if (block.kind === "note") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "border-l-2 border-stamp pl-3 text-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mr-1 font-medium text-stamp",
					children: "注意"
				}), block.text]
			}, index);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full border-collapse text-left text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
						className: "border-b border-paper-2 text-muted",
						children: block.head.map((cell) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-2 py-2 font-medium",
							children: cell
						}, cell))
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: block.rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
						className: "border-b border-paper-2",
						children: row.map((cell, cellIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-2 py-2 align-top",
							children: cell
						}, `${cell}-${cellIndex}`))
					}, row.join("|"))) })]
				})
			}, index);
		})
	});
}
function Stars({ n }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "inline-flex items-center gap-1",
		"aria-label": `出現程度 ${n}，滿分 5`,
		children: Array.from({ length: 5 }, (_, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-3 rounded-full " + (index < n ? "bg-stamp" : "bg-paper-2") }, index))
	});
}
export { Stars as n, Blocks as t };
