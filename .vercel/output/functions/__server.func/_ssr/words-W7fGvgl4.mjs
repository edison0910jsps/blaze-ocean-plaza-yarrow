import { r as __toESM } from "../_runtime.mjs";
import { Kt as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as useProgress, r as useHydrated, t as Shell } from "./progress-pnyZu03g.mjs";
import { n as Stars } from "./blocks-D-4nQOA2.mjs";
import { n as vocab, t as posLabels } from "./vocab-icwXLX0Y.mjs";
// node_modules/.nitro/vite/services/ssr/assets/words-W7fGvgl4.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function WordsPage() {
	const hydrated = useHydrated();
	const known = useProgress((s) => s.known);
	const know = useProgress((s) => s.know);
	const forget = useProgress((s) => s.forget);
	const [mode, setMode] = (0, import_react.useState)("card");
	const [star, setStar] = (0, import_react.useState)(0);
	const [pos, setPos] = (0, import_react.useState)("全部");
	const [onlyNew, setOnlyNew] = (0, import_react.useState)(false);
	const [query, setQuery] = (0, import_react.useState)("");
	const filtered = (0, import_react.useMemo)(() => {
		const q = query.trim().toLowerCase();
		return vocab.filter((item) => {
			if (star && item.stars !== star) return false;
			if (pos !== "全部" && item.pos !== pos) return false;
			if (onlyNew && known[item.id]) return false;
			if (!q) return true;
			return item.word.includes(q) || item.meaning.includes(query.trim()) || item.confuse?.word.includes(q) || item.confuse?.meaning.includes(query.trim()) || false;
		});
	}, [
		star,
		pos,
		onlyNew,
		query,
		known
	]);
	const knownCount = vocab.filter((item) => known[item.id]).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap items-end justify-between gap-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-serif text-4xl",
				children: "單字"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-muted",
				children: [hydrated ? `已熟 ${knownCount} / ${vocab.length}` : "進度讀取中", "。長條越滿，越常在會考出現。"]
			})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4 flex flex-wrap gap-2",
			role: "tablist",
			"aria-label": "練習方式",
			children: [
				["card", "字卡"],
				["list", "列表"],
				["mix", "易混淆"]
			].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setMode(id),
				className: "min-h-11 rounded-full px-4 text-sm " + (mode === id ? "bg-ink text-paper" : "border border-paper-2 bg-card text-ink"),
				children: label
			}, id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 grid gap-3 sm:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				value: query,
				onChange: (event) => setQuery(event.target.value),
				placeholder: "找單字或中文",
				className: "w-full rounded-xl border border-paper-2 bg-card px-4 py-3 outline-none placeholder:text-muted focus:border-line"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex min-h-11 items-center gap-2 rounded-xl border border-paper-2 bg-card px-4 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "checkbox",
					checked: onlyNew,
					onChange: (event) => setOnlyNew(event.target.checked)
				}), "只看還沒熟的"]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-3 flex gap-2 overflow-x-auto pb-1",
			children: [
				[
					0,
					5,
					4,
					3,
					2,
					1
				].map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterChip, {
					active: star === value,
					onClick: () => setStar(value),
					children: value === 0 ? "全部頻率" : `${value} 級`
				}, value)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterChip, {
					active: pos === "全部",
					onClick: () => setPos("全部"),
					children: "全部詞性"
				}),
				posLabels.map((label) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterChip, {
					active: pos === label,
					onClick: () => setPos(label),
					children: label
				}, label))
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-3 text-sm text-muted",
			children: [filtered.length, " 字"]
		}),
		filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-8 rounded-2xl border border-dashed border-paper-2 px-4 py-10 text-center text-muted",
			children: "這個篩選沒有單字。放寬條件再看看。"
		}) : mode === "card" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardMode, {
			items: filtered,
			known,
			know,
			forget
		}) : mode === "list" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListMode, {
			items: filtered,
			known,
			know,
			forget
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MixMode, { items: filtered.filter((item) => item.confuse) })
	] });
}
function FilterChip({ active, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		className: "min-h-11 shrink-0 rounded-full px-3 text-sm " + (active ? "bg-line text-paper" : "border border-paper-2 bg-card"),
		children
	});
}
function CardMode({ items, known, know, forget }) {
	const [index, setIndex] = (0, import_react.useState)(0);
	const [flipped, setFlipped] = (0, import_react.useState)(false);
	const safeIndex = Math.min(index, items.length - 1);
	const item = items[safeIndex];
	function go(next) {
		setIndex((next + items.length) % items.length);
		setFlipped(false);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => setFlipped((value) => !value),
			className: "flex min-h-72 w-full flex-col items-start justify-between rounded-2xl border border-paper-2 bg-card p-6 text-left",
			"aria-pressed": flipped,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex w-full items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stars, { n: item.stars }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-sm text-muted",
						children: [
							safeIndex + 1,
							" / ",
							items.length
						]
					})]
				}),
				flipped ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: item.pos
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 font-serif text-3xl",
						children: item.meaning
					}),
					item.confuse ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 text-sm",
						children: [
							"不要看成 ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: item.confuse.word
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-muted",
								children: [" · ", item.confuse.meaning]
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm text-muted",
						children: "這個字沒有特別容易混的拼法。"
					})
				] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-line",
						children: item.pos
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 font-serif text-4xl tracking-tight break-words sm:text-5xl",
						children: item.word
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm text-muted",
						children: "點一下看意思"
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs text-muted",
					children: known[item.id] ? "已標記熟" : "尚未標記"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-xl border border-paper-2 bg-card",
					onClick: () => go(safeIndex - 1),
					children: "上一張"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-xl border border-paper-2 bg-card",
					onClick: () => go(safeIndex + 1),
					children: "下一張"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-xl border border-stamp text-stamp",
					onClick: () => {
						forget(item.id);
						go(safeIndex + 1);
					},
					children: "還不熟"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-xl bg-line text-paper",
					onClick: () => {
						know(item.id);
						go(safeIndex + 1);
					},
					children: "記住了"
				})
			]
		})]
	});
}
function ListMode({ items, known, know, forget }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "mt-4 divide-y divide-paper-2 rounded-2xl border border-paper-2 bg-card",
		children: items.map((item) => {
			const on = Boolean(known[item.id]);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center gap-3 px-4 py-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-medium",
							children: [item.word, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ml-2 text-sm text-muted",
								children: item.pos
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted",
							children: [item.meaning, item.confuse ? ` · 勿混 ${item.confuse.word}（${item.confuse.meaning}）` : ""]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stars, { n: item.stars }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => on ? forget(item.id) : know(item.id),
						className: "min-h-11 shrink-0 rounded-full px-3 text-sm " + (on ? "bg-line text-paper" : "border border-paper-2"),
						children: on ? "已熟" : "標記"
					})
				]
			}, item.id);
		})
	});
}
function MixMode({ items }) {
	const [cursor, setCursor] = (0, import_react.useState)(0);
	const [picked, setPicked] = (0, import_react.useState)(null);
	if (items.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-8 text-muted",
		children: "這組篩選裡沒有易混淆的字。把詞性改回全部試試。"
	});
	const item = items[cursor % items.length];
	const pair = item.confuse;
	if (!pair) return null;
	const options = [{
		word: item.word,
		meaning: item.meaning
	}, {
		word: pair.word,
		meaning: pair.meaning
	}];
	const askLeft = cursor % 2 === 0;
	const target = askLeft ? options[0] : options[1];
	const shown = askLeft ? [options[0], options[1]] : [options[1], options[0]];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-4 rounded-2xl border border-paper-2 bg-card p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "哪一個字是這個意思？"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 font-serif text-3xl",
				children: target.meaning
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid gap-2 sm:grid-cols-2",
				children: shown.map((option) => {
					const locked = picked !== null;
					const right = locked && option.word === target.word;
					const wrong = locked && picked === option.word && option.word !== target.word;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: locked,
						onClick: () => setPicked(option.word),
						className: "min-h-14 rounded-xl border px-4 py-3 text-left " + (right ? "border-line bg-line-soft" : wrong ? "border-stamp bg-stamp-soft" : "border-paper-2 bg-paper"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-serif text-2xl",
							children: option.word
						}), locked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-sm text-muted",
							children: option.meaning
						}) : null]
					}, option.word);
				})
			}),
			picked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "mt-4 min-h-11 rounded-full bg-ink px-5 text-sm text-paper",
				onClick: () => {
					setPicked(null);
					setCursor((value) => value + 1);
				},
				children: "下一組"
			}) : null
		]
	});
}
export { WordsPage as component };
