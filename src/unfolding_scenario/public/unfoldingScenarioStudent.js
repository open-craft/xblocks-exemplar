import { n as e } from "./rolldown-runtime-CYdcPHCu.js";
import { G as t, K as n, Q as r, X as i, Z as a, _ as o, a as s, c, d as l, et as u, f as d, g as f, h as p, i as m, lt as h, m as ee, n as te, nt as ne, p as g, tt as _, v, z as y } from "./palettes-pTVHV6aQ.js";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Container.js
var b = /* @__PURE__ */ e(r()), x = /* @__PURE__ */ e(h()), re = [
	"bsPrefix",
	"fluid",
	"as",
	"className"
], ie = { fluid: !1 }, S = /*#__PURE__*/ x.forwardRef(function(e, t) {
	var r = e.bsPrefix, o = e.fluid, s = e.as, c = s === void 0 ? "div" : s, l = e.className, u = i(e, re), d = n(r, "container"), f = typeof o == "string" ? "-" + o : "-fluid";
	return /*#__PURE__*/ x.createElement(c, a({ ref: t }, u, { className: (0, b.default)(l, o ? "" + d + f : d) }));
});
S.displayName = "Container", S.defaultProps = ie;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Image.js
var C = /* @__PURE__ */ e(t()), w = [
	"bsPrefix",
	"className",
	"fluid",
	"rounded",
	"roundedCircle",
	"thumbnail"
];
C.default.string, C.default.bool, C.default.bool, C.default.bool, C.default.bool;
var T = {
	fluid: !1,
	rounded: !1,
	roundedCircle: !1,
	thumbnail: !1
}, E = /*#__PURE__*/ x.forwardRef(function(e, t) {
	var r = e.bsPrefix, o = e.className, s = e.fluid, c = e.rounded, l = e.roundedCircle, u = e.thumbnail, d = i(e, w);
	r = n(r, "img");
	var f = (0, b.default)(s && r + "-fluid", c && "rounded", l && "rounded-circle", u && r + "-thumbnail");
	return /*#__PURE__*/ x.createElement("img", a({ ref: t }, d, { className: (0, b.default)(o, f) }));
});
E.displayName = "Image", E.defaultProps = T;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Row.js
var D = [
	"bsPrefix",
	"className",
	"noGutters",
	"as"
], O = [
	"xl",
	"lg",
	"md",
	"sm",
	"xs"
], k = { noGutters: !1 }, A = /*#__PURE__*/ x.forwardRef(function(e, t) {
	var r = e.bsPrefix, o = e.className, s = e.noGutters, c = e.as, l = c === void 0 ? "div" : c, u = i(e, D), d = n(r, "row"), f = d + "-cols", p = [];
	return O.forEach(function(e) {
		var t = u[e];
		delete u[e];
		var n = typeof t == "object" && t ? t.cols : t, r = e === "xs" ? "" : "-" + e;
		n != null && p.push("" + f + r + "-" + n);
	}), /*#__PURE__*/ x.createElement(l, a({ ref: t }, u, { className: b.default.apply(void 0, [
		o,
		d,
		s && "no-gutters"
	].concat(p)) }));
});
A.displayName = "Row", A.defaultProps = k;
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/icons/es5/ArrowForward.js
var ae = (e) => /*#__PURE__*/ x.createElement("svg", {
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...e
}, /*#__PURE__*/ x.createElement("path", {
	d: "m12 4-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8-8-8Z",
	fill: "currentColor"
})), j = (e) => /*#__PURE__*/ x.createElement("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	...e
}, /*#__PURE__*/ x.createElement("path", {
	d: "M6 6v2h8.59L5 17.59 6.41 19 16 9.41V18h2V6z",
	fill: "currentColor"
})), M = (e) => /*#__PURE__*/ x.createElement("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	...e
}, /*#__PURE__*/ x.createElement("path", {
	d: "M19 7v4H5.83l3.58-3.59L8 6l-6 6 6 6 1.41-1.41L5.83 13H21V7h-2z",
	fill: "currentColor"
})), N = (e) => /*#__PURE__*/ x.createElement("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	...e
}, /*#__PURE__*/ x.createElement("path", {
	d: "M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z",
	fill: "currentColor"
})), P = /*#__PURE__*/ function(e) {
	return e.xs = "container-mw-xs", e.sm = "container-mw-sm", e.md = "container-mw-md", e.lg = "container-mw-lg", e.xl = "container-mw-xl", e;
}(P || {}), F = /*#__PURE__*/ (0, x.forwardRef)(({ size: e, children: t, as: n = "div", bsPrefix: r = "container", fluid: i = !0, ...a }, o) => /*#__PURE__*/ x.createElement(S, {
	...a,
	as: n,
	bsPrefix: r,
	fluid: i,
	ref: o,
	className: (0, b.default)(a.className, e && P[e])
}, t));
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/hooks/useWindowSizeHook.js
function I() {
	let [e, t] = (0, x.useState)({
		width: void 0,
		height: void 0
	});
	return (0, x.useLayoutEffect)(() => {
		function e() {
			t({
				width: globalThis.innerWidth,
				height: globalThis.innerHeight
			});
		}
		return globalThis.addEventListener("resize", e), e(), () => globalThis.removeEventListener("resize", e);
	}, []), e;
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Sticky/index.js
var L = ["top", "bottom"], R = /*#__PURE__*/ x.forwardRef(({ position: e, children: t, offset: n, className: r, ...i }, a) => {
	let [o, s] = (0, x.useState)(!1), c = x.useRef(), l = a || c;
	return (0, x.useLayoutEffect)(() => {
		if (l.current) {
			let t = l.current, n = window.getComputedStyle(t)[e || "top"], r = 1 + (parseInt(n, 10) || 0), i = new IntersectionObserver(([e]) => s(e.intersectionRatio < 1), {
				threshold: [1],
				rootMargin: e === "bottom" ? `0px 0px -${r}px 0px` : `-${r}px 0px 0px 0px`
			});
			return i.observe(t), () => {
				i.unobserve(t);
			};
		}
	}, [e, l]), /*#__PURE__*/ x.createElement("div", {
		className: (0, b.default)("pgn__sticky", `pgn__sticky-${e || "top"}`, n ? `pgn__sticky-offset--${n}` : "", { "pgn__sticky-shadow": o }, r),
		ref: l,
		...i
	}, t);
});
R.propTypes = {
	children: C.default.node.isRequired,
	position: C.default.oneOf(L),
	offset: C.default.oneOfType([C.default.number, C.default.string]),
	className: C.default.string
}, R.defaultProps = {
	position: "top",
	offset: void 0,
	className: void 0
};
// src/unfolding-scenario-block/student-ui/components/Intro.tsx
var z = ne(), B = ({ name: e, introduction: t, onLaunch: n }) => {
	let r = (I().width || window.innerWidth) < o.extraSmall.maxWidth;
	return /* @__PURE__ */ (0, z.jsx)("div", {
		className: "rounded-lg overflow-hidden scenario-intro bg-interact-default",
		children: /* @__PURE__ */ (0, z.jsxs)(A, {
			className: "p-0",
			children: [/* @__PURE__ */ (0, z.jsxs)(y, {
				xs: "12",
				lg: "8",
				className: "p-5 d-flex flex-column",
				children: [
					/* @__PURE__ */ (0, z.jsxs)("div", {
						className: "scenario-name border border-primary d-flex align-items-center p-3 mb-5",
						children: [/* @__PURE__ */ (0, z.jsx)("div", {
							className: "border-right",
							children: /* @__PURE__ */ (0, z.jsx)(v, {
								src: j,
								className: "mr-2"
							})
						}), /* @__PURE__ */ (0, z.jsx)("h5", {
							className: "m-0 ml-3",
							children: e
						})]
					}),
					/* @__PURE__ */ (0, z.jsx)("h4", {
						className: "text-interact-accent",
						children: t.heading
					}),
					/* @__PURE__ */ (0, z.jsx)("div", {
						className: "flex-grow-1 text-sec-content",
						dangerouslySetInnerHTML: { __html: t.description }
					}),
					/* @__PURE__ */ (0, z.jsx)("div", {
						className: "d-flex justify-content-end",
						children: /* @__PURE__ */ (0, z.jsx)(f, {
							variant: "primary",
							className: `mt-4 ${r ? "w-100" : ""}`,
							onClick: n,
							block: r,
							children: "Launch Interactive"
						})
					})
				]
			}), /* @__PURE__ */ (0, z.jsx)(y, {
				xs: "12",
				lg: "4",
				className: "p-0",
				children: /* @__PURE__ */ (0, z.jsx)(E, {
					src: t.imageURL,
					style: {
						objectFit: "cover",
						width: "100%",
						height: "100%"
					}
				})
			})]
		})
	});
}, V = ({ option: e, interactionType: t, isContinueEnabled: n, onContinue: r, onReturn: i }) => {
	let a = (I().width || window.innerWidth) < o.extraSmall.maxWidth;
	return /* @__PURE__ */ (0, z.jsx)("div", {
		className: "option-feedback-wrapper",
		children: /* @__PURE__ */ (0, z.jsxs)("div", {
			className: "option-feedback-wrapper-inner",
			children: [
				/* @__PURE__ */ (0, z.jsx)("h5", {
					className: "text-interact-headings",
					children: e.value
				}),
				/* @__PURE__ */ (0, z.jsx)(H, { option: e }),
				/* @__PURE__ */ (0, z.jsx)(l, {
					className: "text-icon-action-sec-neutral",
					src: M,
					alt: "Return",
					onClick: i
				}),
				t == "SelectOne" && /* @__PURE__ */ (0, z.jsx)(R, {
					className: a ? "" : "justify-content-end",
					position: "bottom",
					children: /* @__PURE__ */ (0, z.jsx)(f, {
						variant: "primary",
						className: `${a ? "w-100" : ""} mb-4`,
						disabled: !n,
						onClick: r,
						children: "Continue"
					})
				})
			]
		})
	});
}, H = ({ option: e }) => {
	let t = null, n = "", r = "";
	switch (e.type) {
		case "Correct":
			t = ee, n = "Correct", r = "positive";
			break;
		case "Incorrect":
			t = p, n = "Incorrect", r = "negative";
			break;
		case "Warning": t = d, n = "Warning", r = "warning";
	}
	return /* @__PURE__ */ (0, z.jsxs)(z.Fragment, { children: [/* @__PURE__ */ (0, z.jsxs)("p", {
		className: "d-flex",
		children: [/* @__PURE__ */ (0, z.jsx)(v, {
			src: t,
			className: `text-icon-interact-${r} mr-2`
		}), /* @__PURE__ */ (0, z.jsx)("span", {
			className: `text-feedback-${r}`,
			children: n
		})]
	}), /* @__PURE__ */ (0, z.jsx)("p", {
		className: "text-interact-content",
		children: e.feedback
	})] });
}, U = ({ scenarios: e, selectedOptions: t }) => /* @__PURE__ */ (0, z.jsx)(F, {
	fluid: !0,
	children: e.map((e, n) => {
		let r = e.options[t.get(n)];
		return /* @__PURE__ */ (0, z.jsxs)(A, {
			className: "outcome-option-row",
			children: [/* @__PURE__ */ (0, z.jsxs)(y, {
				xs: "12",
				md: "6",
				className: "bg-interact-raised rounded-lg p-3",
				children: [/* @__PURE__ */ (0, z.jsxs)("p", {
					className: "font-weight-bold text-interact-headings",
					children: ["Step ", n + 1]
				}), /* @__PURE__ */ (0, z.jsx)("p", {
					className: "text-interact-content",
					children: r.value
				})]
			}), /* @__PURE__ */ (0, z.jsx)(y, {
				xs: "12",
				md: "6",
				className: "pt-4",
				children: /* @__PURE__ */ (0, z.jsx)(H, { option: r })
			})]
		});
	})
}), W = ({ outcome: e, interactionType: t, scenarios: n, selectedOptions: r, onRestart: i, onExit: a, imageURL: s }) => {
	let c = I().width || window.innerWidth, l = "desktop";
	return c < o.extraSmall.maxWidth && (l = "mobile"), /* @__PURE__ */ (0, z.jsxs)("div", {
		className: "d-flex flex-grow-1 flex-wrap mh-100 overflow-auto",
		children: [/* @__PURE__ */ (0, z.jsxs)("div", {
			className: "p-4 bg-interact-default",
			style: { flex: `0 0 ${l == "desktop" ? "60%" : "100%"}` },
			children: [
				/* @__PURE__ */ (0, z.jsx)("h5", {
					className: "text-interact-accent",
					children: e.heading
				}),
				/* @__PURE__ */ (0, z.jsx)("div", {
					className: "text-interact-content pb-3",
					dangerouslySetInnerHTML: { __html: e.description }
				}),
				e.displaySelectedOptions && t === "SelectOne" && /* @__PURE__ */ (0, z.jsx)(U, {
					scenarios: n,
					selectedOptions: r
				})
			]
		}), /* @__PURE__ */ (0, z.jsx)("div", {
			className: "d-flex flex-column",
			style: {
				flex: `0 0 ${l == "desktop" ? "40%" : "100%"}`,
				backgroundImage: `linear-gradient(to bottom, transparent 60%, #FFF), url("${s}")`,
				backgroundSize: "cover",
				minHeight: "10rem"
			},
			children: /* @__PURE__ */ (0, z.jsxs)("div", {
				className: "fixed-bottom align-content-end text-right p-3 m-3",
				children: [/* @__PURE__ */ (0, z.jsxs)(f, {
					variant: "outline-primary",
					className: `${l == "mobile" ? "w-100 mb-3" : ""}`,
					onClick: i,
					block: l == "mobile",
					children: ["Restart ", /* @__PURE__ */ (0, z.jsx)(v, { src: N })]
				}), /* @__PURE__ */ (0, z.jsxs)(f, {
					variant: "primary",
					className: `${l == "mobile" ? "w-100" : "ml-3"}`,
					onClick: a,
					block: l == "mobile",
					children: ["Exit ", /* @__PURE__ */ (0, z.jsx)(v, { src: g })]
				})]
			})
		})]
	});
}, G = ({ index: e, total: t, onReset: n, variant: r }) => /* @__PURE__ */ (0, z.jsxs)("div", {
	className: `scenario-stepper scenario-stepper-${r}`,
	children: [
		/* @__PURE__ */ (0, z.jsx)(l, {
			className: "text-icon-action-default bg-main mr-3",
			src: N,
			onClick: n,
			alt: "Reset activity",
			size: "inline"
		}),
		Array.from(Array(t)).map((n, r) => /* @__PURE__ */ (0, z.jsxs)(z.Fragment, { children: [/* @__PURE__ */ (0, z.jsx)("div", {
			className: `step-indicator ${r <= e ? "active" : ""}`,
			children: r + 1
		}), r < t - 1 && /* @__PURE__ */ (0, z.jsx)("div", { className: "step-indicator-separator" })] })),
		e >= t && /* @__PURE__ */ (0, z.jsx)("div", {
			className: "step-indicator-completed",
			children: "Completed!"
		})
	]
}), K = ({ onClose: e }) => /* @__PURE__ */ (0, z.jsx)(l, {
	className: "text-icon-action-sec-neutral flex-shrink-0",
	src: g,
	onClick: e,
	alt: "Close activity"
}), q = ({ onClose: e, title: t, onReset: n, activeScenarioIndex: r, totalScenarios: i }) => /* @__PURE__ */ (0, z.jsx)("div", {
	className: "sticky-top d-flex w-100 bg-interact-default",
	children: /* @__PURE__ */ (0, z.jsx)(F, {
		fluid: !0,
		children: /* @__PURE__ */ (0, z.jsxs)(A, {
			className: "px-3",
			children: [
				/* @__PURE__ */ (0, z.jsx)(y, {
					className: "d-flex align-items-center mx-3",
					children: /* @__PURE__ */ (0, z.jsx)("h5", {
						className: "text-interact-headings",
						children: t
					})
				}),
				/* @__PURE__ */ (0, z.jsx)(y, {
					className: "d-flex justify-content-center",
					children: /* @__PURE__ */ (0, z.jsx)(G, {
						variant: "desktop",
						onReset: n,
						index: r,
						total: i
					})
				}),
				/* @__PURE__ */ (0, z.jsx)(y, {
					className: "d-flex justify-content-end align-items-center mx-3",
					children: /* @__PURE__ */ (0, z.jsx)(K, { onClose: e })
				})
			]
		})
	})
}), J = ({ onClose: e, title: t, activeScenarioIndex: n, totalScenarios: r }) => /* @__PURE__ */ (0, z.jsx)("div", {
	className: "sticky-top d-flex mx-2 pt-4 pb-2 bg-interact-default",
	children: /* @__PURE__ */ (0, z.jsxs)(F, {
		fluid: !0,
		className: "d-flex align-items-center",
		children: [
			/* @__PURE__ */ (0, z.jsx)(oe, {
				current: Math.min(n + 1, r),
				total: r
			}),
			/* @__PURE__ */ (0, z.jsxs)("div", {
				className: "scenario-header-title px-2 mx-1 flex-grow-1",
				children: [/* @__PURE__ */ (0, z.jsx)("h5", {
					className: "text-interact-headings m-0",
					children: t
				}), n >= r && /* @__PURE__ */ (0, z.jsx)("small", {
					className: "text-interact-accent mt-n1",
					children: /* @__PURE__ */ (0, z.jsx)("strong", { children: "Completed!" })
				})]
			}),
			/* @__PURE__ */ (0, z.jsx)(K, { onClose: e })
		]
	})
}), oe = ({ current: e, total: t }) => {
	let n = 52 * Math.PI, r = t > 0 ? e / t : 0, i = n * (1 - r);
	return /* @__PURE__ */ (0, z.jsxs)("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: 56,
		height: 56,
		viewBox: "0 0 56 56",
		className: "flex-shrink-0",
		role: "progressbar",
		"aria-label": "Scenario progress",
		"aria-valuemin": 0,
		"aria-valuemax": Math.max(t, 1),
		"aria-valuenow": e,
		"aria-valuetext": `${e} of ${t}`,
		children: [
			/* @__PURE__ */ (0, z.jsx)("circle", {
				r: 26,
				cx: 28,
				cy: 28,
				fill: "none",
				stroke: "var(--unfolding-scenario-color-interact-emphasis)",
				strokeWidth: 4,
				strokeDashoffset: n - i,
				strokeDasharray: n,
				transform: `rotate(${360 * r - 90} 28 28)`
			}),
			/* @__PURE__ */ (0, z.jsx)("circle", {
				r: 26,
				cx: 28,
				cy: 28,
				fill: "none",
				stroke: "var(--unfolding-scenario-color-interact-raised-emphasis)",
				strokeWidth: 4,
				strokeDashoffset: i,
				strokeDasharray: n,
				transform: "rotate(-90 28 28)"
			}),
			/* @__PURE__ */ (0, z.jsx)("foreignObject", {
				x: "0",
				y: "0",
				width: 56,
				height: 56,
				children: /* @__PURE__ */ (0, z.jsxs)("div", {
					className: "h-100 d-flex justify-content-center align-items-center text-interact-content",
					style: { fontSize: "12px" },
					children: [
						e,
						" of ",
						t
					]
				})
			})
		]
	});
}, se = ({ onClose: e, title: t, onReset: n, activeScenarioIndex: r, totalScenarios: i }) => /* @__PURE__ */ (0, z.jsx)("div", {
	className: "sticky-top d-flex w-100 pb-2 bg-interact-default",
	children: /* @__PURE__ */ (0, z.jsxs)(F, {
		className: "mx-3",
		fluid: !0,
		children: [/* @__PURE__ */ (0, z.jsxs)(A, { children: [/* @__PURE__ */ (0, z.jsx)(y, {
			className: "d-flex align-items-center py-3",
			children: /* @__PURE__ */ (0, z.jsx)("h5", {
				className: "text-interact-headings m-0",
				children: t
			})
		}), /* @__PURE__ */ (0, z.jsx)(y, {
			className: "d-flex justify-content-end align-items-center",
			children: /* @__PURE__ */ (0, z.jsx)(K, { onClose: e })
		})] }), /* @__PURE__ */ (0, z.jsx)(A, { children: /* @__PURE__ */ (0, z.jsx)(y, {
			className: "d-flex justify-content-center",
			children: /* @__PURE__ */ (0, z.jsx)(G, {
				variant: "tablet",
				onReset: n,
				index: r,
				total: i
			})
		}) })]
	})
}), ce = ({ onClose: e, title: t, onReset: n, activeScenarioIndex: r, totalScenarios: i }) => {
	let a = I().width || window.innerWidth;
	return a < o.extraSmall.maxWidth ? /* @__PURE__ */ (0, z.jsx)(J, {
		onClose: e,
		title: t,
		activeScenarioIndex: r,
		totalScenarios: i
	}) : a < o.large.maxWidth ? /* @__PURE__ */ (0, z.jsx)(se, {
		onClose: e,
		title: t,
		onReset: n,
		activeScenarioIndex: r,
		totalScenarios: i
	}) : /* @__PURE__ */ (0, z.jsx)(q, {
		onClose: e,
		title: t,
		onReset: n,
		activeScenarioIndex: r,
		totalScenarios: i
	});
}, Y = ({ onClick: e, children: t, active: n, preSelected: r }) => /* @__PURE__ */ (0, z.jsxs)("button", {
	className: `scenario-option-btn ${n ? "text-interact-content-inverse bg-interact-raised-emphasis active" : "bg-interact-raised text-interact-content"} ${r ? "pre-selected" : ""}`,
	onClick: e,
	children: [/* @__PURE__ */ (0, z.jsx)("div", {
		className: "flex-grow-1 text-left mx-3 px-3 my-3",
		children: t
	}), /* @__PURE__ */ (0, z.jsx)("div", {
		className: "hover-arrow",
		children: /* @__PURE__ */ (0, z.jsx)(v, {
			src: ae,
			size: "lg"
		})
	})]
}), le = ({ scenario: e, activeOptionIndex: t, preSelectedOptions: n, isContinueEnabled: r, onContinue: i, onSelectOption: a }) => {
	let o = t !== null;
	return /* @__PURE__ */ (0, z.jsx)("div", {
		className: "h-100",
		children: /* @__PURE__ */ (0, z.jsxs)("div", {
			className: "position-relative w-100 h-100",
			style: { overflowX: "hidden" },
			children: [
				/* @__PURE__ */ (0, z.jsx)("div", {
					className: `d-flex w-50 p-4 position-absolute align-items-center ${o ? "active" : ""} options-pane options-pane-1`,
					children: /* @__PURE__ */ (0, z.jsxs)("div", { children: [
						/* @__PURE__ */ (0, z.jsx)("h5", {
							className: "text-interact-accent",
							children: e.heading
						}),
						/* @__PURE__ */ (0, z.jsx)("div", {
							className: "text-interact-content pb-3",
							dangerouslySetInnerHTML: { __html: e.description }
						}),
						/* @__PURE__ */ (0, z.jsxs)("div", {
							className: "d-flex align-items-center mt-3 mb-2",
							children: [/* @__PURE__ */ (0, z.jsx)("div", {
								className: "arrow-bubble",
								children: /* @__PURE__ */ (0, z.jsx)(v, { src: j })
							}), /* @__PURE__ */ (0, z.jsx)("span", {
								className: "text-interact-headings font-size-medium font-weight-bold pl-2",
								children: e.instructionTitle
							})]
						}),
						/* @__PURE__ */ (0, z.jsx)("div", {
							className: "text-interact-content",
							dangerouslySetInnerHTML: { __html: e.instructionDescription }
						})
					] })
				}),
				/* @__PURE__ */ (0, z.jsxs)("div", {
					className: `d-flex flex-column w-50 p-4 position-absolute ${o ? "active" : ""} options-pane options-pane-2`,
					children: [/* @__PURE__ */ (0, z.jsx)("div", {
						className: "flex-grow-1 d-flex flex-column justify-content-center",
						children: /* @__PURE__ */ (0, z.jsxs)("div", {
							className: "d-flex",
							children: [o && /* @__PURE__ */ (0, z.jsx)("div", {
								className: "d-flex mr-3 align-items-center",
								children: /* @__PURE__ */ (0, z.jsx)(l, {
									className: "text-icon-action-sec-neutral",
									src: M,
									alt: "Return",
									onClick: () => a(null)
								})
							}), /* @__PURE__ */ (0, z.jsxs)("div", {
								className: "flex-grow-1",
								children: [/* @__PURE__ */ (0, z.jsx)("h5", {
									className: "text-interact-headings",
									children: e.prompt
								}), /* @__PURE__ */ (0, z.jsx)("div", {
									className: "d-flex flex-column",
									children: e.options.map((e, r) => /* @__PURE__ */ (0, z.jsx)(Y, {
										active: t === r,
										onClick: () => a(r),
										preSelected: n.has(r),
										children: e.value
									}))
								})]
							})]
						})
					}), /* @__PURE__ */ (0, z.jsx)("div", {
						className: "d-flex justify-content-end",
						children: /* @__PURE__ */ (0, z.jsx)(f, {
							variant: "primary",
							disabled: !r,
							onClick: i,
							children: "Continue"
						})
					})]
				}),
				/* @__PURE__ */ (0, z.jsx)("div", {
					className: `w-50 p-6 position-absolute d-flex flex-column align-items-start justify-content-center ${o ? "active" : ""} options-pane options-pane-3`,
					children: t === null ? null : /* @__PURE__ */ (0, z.jsx)(H, { option: e.options[t] })
				})
			]
		})
	});
}, ue = ({ interactionType: e, scenario: t, activeOptionIndex: n, preSelectedOptions: r, isContinueEnabled: i, onContinue: a, onSelectOption: o }) => /* @__PURE__ */ (0, z.jsxs)("div", {
	className: "position-relative w-100 h-100",
	style: { overflowX: "hidden" },
	children: [/* @__PURE__ */ (0, z.jsxs)("div", {
		className: `w-100 position-absolute p-4 d-flex flex-column ${n === null ? "" : "active"} tablet-options-pane tablet-options-pane-1`,
		children: [
			/* @__PURE__ */ (0, z.jsxs)("div", { children: [
				/* @__PURE__ */ (0, z.jsx)("h5", {
					className: "text-interact-accent",
					children: t.heading
				}),
				/* @__PURE__ */ (0, z.jsx)("div", {
					className: "text-interact-content pb-3",
					dangerouslySetInnerHTML: { __html: t.description }
				}),
				/* @__PURE__ */ (0, z.jsxs)("div", {
					className: "d-flex align-items-center mt-3 mb-2",
					children: [/* @__PURE__ */ (0, z.jsx)("div", {
						className: "arrow-bubble",
						children: /* @__PURE__ */ (0, z.jsx)(v, { src: j })
					}), /* @__PURE__ */ (0, z.jsx)("span", {
						className: "text-interact-headings font-size-medium font-weight-bold pl-2",
						children: t.instructionTitle
					})]
				})
			] }),
			/* @__PURE__ */ (0, z.jsx)("div", {
				className: "text-interact-content",
				dangerouslySetInnerHTML: { __html: t.instructionDescription }
			}),
			/* @__PURE__ */ (0, z.jsxs)("div", {
				className: "flex-grow-1",
				children: [/* @__PURE__ */ (0, z.jsx)("h5", {
					className: "text-interact-headings",
					children: t.prompt
				}), /* @__PURE__ */ (0, z.jsx)("div", {
					className: "d-flex flex-column flex-grow-1",
					children: t.options.map((e, t) => /* @__PURE__ */ (0, z.jsx)(Y, {
						active: n === t,
						onClick: () => o(t),
						preSelected: r.has(t),
						children: e.value
					}))
				})]
			}),
			e != "SelectOne" && /* @__PURE__ */ (0, z.jsx)("div", {
				className: "d-flex justify-content-end",
				children: /* @__PURE__ */ (0, z.jsx)(f, {
					variant: "primary",
					disabled: !i,
					onClick: a,
					children: "Continue"
				})
			})
		]
	}), /* @__PURE__ */ (0, z.jsx)("div", {
		className: `w-100 position-absolute d-flex flex-column justify-content-center p-3 m-3 bg-interact-raised ${n === null ? "" : "active"} tablet-options-pane tablet-options-pane-2`,
		children: n !== null && /* @__PURE__ */ (0, z.jsx)(V, {
			option: t.options[n],
			interactionType: e,
			isContinueEnabled: i,
			onContinue: a,
			onReturn: () => o(null)
		})
	})]
}), de = ({ interactionType: e, scenario: t, activeOptionIndex: n, preSelectedOptions: r, isContinueEnabled: i, onContinue: a, onSelectOption: o }) => {
	let [s, c] = (0, x.useState)("description");
	return s == "description" ? /* @__PURE__ */ (0, z.jsx)(fe, {
		scenario: t,
		onNext: () => c("options")
	}) : /* @__PURE__ */ (0, z.jsx)(pe, {
		interactionType: e,
		scenario: t,
		activeOptionIndex: n,
		isContinueEnabled: i,
		onContinue: a,
		onSelectOption: o,
		preSelectedOptions: r,
		onBack: () => c("description")
	});
}, fe = ({ scenario: e, onNext: t }) => /* @__PURE__ */ (0, z.jsx)("div", {
	className: "mobile-options-pane",
	children: /* @__PURE__ */ (0, z.jsxs)("div", {
		className: "mobile-options-pane-inner",
		children: [
			/* @__PURE__ */ (0, z.jsx)("h5", {
				className: "text-interact-accent",
				children: e.heading
			}),
			/* @__PURE__ */ (0, z.jsx)("div", {
				className: "text-interact-content pb-3",
				dangerouslySetInnerHTML: { __html: e.description }
			}),
			/* @__PURE__ */ (0, z.jsxs)("div", {
				className: "d-flex align-items-center mt-3 mb-2",
				children: [/* @__PURE__ */ (0, z.jsx)("div", {
					className: "arrow-bubble",
					children: /* @__PURE__ */ (0, z.jsx)(v, { src: j })
				}), /* @__PURE__ */ (0, z.jsx)("span", {
					className: "text-interact-headings font-size-medium font-weight-bold pl-2",
					children: e.instructionTitle
				})]
			}),
			/* @__PURE__ */ (0, z.jsx)("div", {
				className: "text-interact-content",
				dangerouslySetInnerHTML: { __html: e.instructionDescription }
			}),
			/* @__PURE__ */ (0, z.jsx)(R, {
				position: "bottom",
				children: /* @__PURE__ */ (0, z.jsx)(f, {
					variant: "primary",
					className: "w-100 mb-4",
					onClick: t,
					children: "Continue"
				})
			})
		]
	})
}), pe = ({ interactionType: e, scenario: t, activeOptionIndex: n, preSelectedOptions: r, isContinueEnabled: i, onContinue: a, onSelectOption: o, onBack: s }) => /* @__PURE__ */ (0, z.jsx)("div", {
	className: "mobile-options-pane",
	children: /* @__PURE__ */ (0, z.jsxs)("div", {
		className: "mobile-options-pane-inner",
		children: [
			/* @__PURE__ */ (0, z.jsx)(l, {
				className: "flex-shrink-0 text-icon-action-sec-neutral",
				src: M,
				alt: "Return",
				onClick: s
			}),
			/* @__PURE__ */ (0, z.jsx)("h5", {
				className: "text-interact-headings",
				children: t.prompt
			}),
			/* @__PURE__ */ (0, z.jsx)("div", {
				className: "d-flex flex-column flex-grow-1",
				children: t.options.map((e, t) => /* @__PURE__ */ (0, z.jsx)(Y, {
					active: n === t,
					onClick: () => o(t),
					preSelected: r.has(t),
					children: e.value
				}))
			}),
			e != "SelectOne" && /* @__PURE__ */ (0, z.jsx)(R, {
				position: "bottom",
				children: /* @__PURE__ */ (0, z.jsx)(f, {
					variant: "primary",
					className: "w-100 mb-4",
					disabled: !i,
					onClick: a,
					children: "Continue"
				})
			}),
			n === null ? null : /* @__PURE__ */ (0, z.jsx)(V, {
				interactionType: e,
				isContinueEnabled: i,
				onContinue: a,
				option: t.options[n],
				onReturn: () => o(null)
			})
		]
	})
}), me = ({ interactionType: e, scenario: t, onContinue: n, onSelectOption: r }) => {
	let i = I(), [a, s] = (0, x.useState)(null), [c, l] = (0, x.useState)(/* @__PURE__ */ new Set()), u = e == "Explore" && c.size == t.options.length || e == "SelectOne" && a !== null, d = i.width || window.innerWidth;
	return d < o.extraSmall.maxWidth ? /* @__PURE__ */ (0, z.jsx)(de, {
		interactionType: e,
		scenario: t,
		activeOptionIndex: a,
		preSelectedOptions: c,
		isContinueEnabled: u,
		onContinue: n,
		onSelectOption: (e) => {
			e === null ? s(null) : (l(/* @__PURE__ */ new Set([...c, e])), s(e), r(e));
		}
	}) : d < o.large.maxWidth ? /* @__PURE__ */ (0, z.jsx)(ue, {
		interactionType: e,
		scenario: t,
		activeOptionIndex: a,
		preSelectedOptions: c,
		isContinueEnabled: u,
		onContinue: n,
		onSelectOption: (e) => {
			e === null ? s(null) : (l(/* @__PURE__ */ new Set([...c, e])), s(e), r(e));
		}
	}) : /* @__PURE__ */ (0, z.jsx)(le, {
		scenario: t,
		activeOptionIndex: a,
		preSelectedOptions: c,
		isContinueEnabled: u,
		onContinue: n,
		onSelectOption: (e) => {
			e === null ? s(null) : (l(/* @__PURE__ */ new Set([...c, e])), s(e), r(e));
		}
	});
}, X = ({ onCancel: e, title: t, children: n }) => /* @__PURE__ */ (0, z.jsx)(c, {
	allowPinchZoom: !0,
	scrollLock: !0,
	enabled: !0,
	onEscapeKey: e,
	onClickOutside: () => {},
	className: "pgn__modal-layer",
	children: /* @__PURE__ */ (0, z.jsxs)(s, { children: [/* @__PURE__ */ (0, z.jsx)(m, { onClick: e }), /* @__PURE__ */ (0, z.jsx)("div", {
		role: "dialog",
		"aria-label": t,
		className: "pgn__modal pgn__modal-md pgn__modal-default p-3",
		children: n
	})] })
}), he = ({ onCancel: e, onConfirm: t }) => {
	let n = (I().width || window.innerWidth) < o.extraSmall.maxWidth;
	return /* @__PURE__ */ (0, z.jsx)(X, {
		onCancel: e,
		title: "Leave interactive?",
		children: /* @__PURE__ */ (0, z.jsxs)("div", {
			className: "m-3",
			children: [
				/* @__PURE__ */ (0, z.jsx)("h5", {
					className: "text-interact-headings",
					children: "Leave interactive?"
				}),
				/* @__PURE__ */ (0, z.jsx)("p", {
					className: "text-sec-content",
					children: "If you leave now, your progress in this interactive will be lost."
				}),
				/* @__PURE__ */ (0, z.jsxs)("div", {
					className: "text-center",
					children: [/* @__PURE__ */ (0, z.jsx)(f, {
						variant: "outline-primary",
						className: `${n ? "w-100 mb-3" : ""}`,
						onClick: t,
						block: n,
						children: "Leave"
					}), /* @__PURE__ */ (0, z.jsx)(f, {
						variant: "primary",
						className: `${n ? "w-100" : "ml-3"}`,
						onClick: e,
						block: n,
						children: "Stay"
					})]
				})
			]
		})
	});
}, Z = ({ onCancel: e, onConfirm: t }) => {
	let n = (I().width || window.innerWidth) < o.extraSmall.maxWidth;
	return /* @__PURE__ */ (0, z.jsx)(X, {
		onCancel: e,
		title: "Restart interactive?",
		children: /* @__PURE__ */ (0, z.jsxs)("div", {
			className: "m-3",
			children: [
				/* @__PURE__ */ (0, z.jsx)("h5", {
					className: "text-interact-headings",
					children: "Restart interactive?"
				}),
				/* @__PURE__ */ (0, z.jsx)("p", {
					className: "text-sec-content",
					children: "If you restart, your progress in this interactive will be lost."
				}),
				/* @__PURE__ */ (0, z.jsxs)("div", {
					className: "text-center",
					children: [/* @__PURE__ */ (0, z.jsx)(f, {
						variant: "outline-primary",
						className: `${n ? "w-100 mb-3" : ""}`,
						onClick: t,
						block: n,
						children: "Restart"
					}), /* @__PURE__ */ (0, z.jsx)(f, {
						variant: "primary",
						className: `${n ? "w-100" : "ml-3"}`,
						onClick: e,
						block: n,
						children: "Stay"
					})]
				})
			]
		})
	});
}, ge = ({ data: e, onExit: t }) => {
	let [n, r] = (0, x.useState)(0), [i, a] = (0, x.useState)(null), [o, s] = (0, x.useState)(/* @__PURE__ */ new Map());
	return /* @__PURE__ */ (0, z.jsxs)("div", {
		className: "fullscreen-activity",
		children: [
			/* @__PURE__ */ (0, z.jsx)(ce, {
				onClose: () => a("leave"),
				title: e.name,
				onReset: () => a("restart"),
				activeScenarioIndex: n,
				totalScenarios: e.scenarios.length
			}),
			n < e.scenarios.length ? /* @__PURE__ */ (0, z.jsx)(me, {
				scenario: e.scenarios[n],
				interactionType: e.interactionType,
				onContinue: () => {
					(0, x.startTransition)(() => {
						r(n + 1);
					});
				},
				onSelectOption: (e) => s(new Map(o).set(n, e))
			}, n) : e.outcome && /* @__PURE__ */ (0, z.jsx)(W, {
				outcome: e.outcome,
				interactionType: e.interactionType,
				scenarios: e.scenarios,
				selectedOptions: o,
				onRestart: () => a("restart"),
				onExit: () => a("leave"),
				imageURL: e.introduction.imageURL
			}),
			i == "leave" && /* @__PURE__ */ (0, z.jsx)(he, {
				onConfirm: t,
				onCancel: () => a(null)
			}),
			i == "restart" && /* @__PURE__ */ (0, z.jsx)(Z, {
				onConfirm: () => {
					r(0), a(null);
				},
				onCancel: () => a(null)
			})
		]
	});
}, Q = "unfolding-scenario-modal", $ = (e) => `xblock-unfolding-scenario-wrapper ${te(e)}`, _e = (e) => new URLSearchParams(window.location.search).has(Q) ? /* @__PURE__ */ (0, z.jsx)(ve, { ...e }) : /* @__PURE__ */ (0, z.jsx)(ye, { ...e }), ve = ({ data: e }) => /* @__PURE__ */ (0, z.jsx)("div", {
	className: $(e.scenarioData.colorVariant),
	children: /* @__PURE__ */ (0, z.jsx)(ge, {
		data: e.scenarioData,
		onExit: () => {
			window.parent.postMessage({ type: "plugin.modal-close" }, "*");
		}
	})
}), ye = ({ data: e, usageId: t }) => ((0, x.useEffect)(() => {
	let e = (e) => {
		if (e.source === window.parent && e.data?.type === "plugin.modal-close") {
			let e = document.getElementById("content") ?? document.body;
			window.parent.postMessage({
				type: "plugin.resize",
				payload: {
					width: e.offsetWidth,
					height: e.offsetHeight
				}
			}, "*"), window.setTimeout(() => {
				window.parent.postMessage({
					type: "plugin.videoFullScreen",
					payload: { open: !1 }
				}, "*");
			}, 150);
		}
	};
	return window.addEventListener("message", e), () => window.removeEventListener("message", e);
}, []), /* @__PURE__ */ (0, z.jsx)("div", {
	className: `${$(e.scenarioData.colorVariant)} unfolding-scenario-container`,
	children: /* @__PURE__ */ (0, z.jsx)(B, {
		name: e.scenarioData.name,
		introduction: e.scenarioData.introduction,
		onLaunch: () => {
			window.parent.postMessage({
				type: "plugin.videoFullScreen",
				payload: { open: !0 }
			}, "*");
			let n = new URLSearchParams(window.location.search);
			n.set(Q, "1"), window.parent.postMessage({
				type: "plugin.modal",
				payload: {
					url: `${window.location.origin}/xblock/${t}?${n}`,
					title: e.displayName,
					isFullscreen: !0,
					height: "100vh",
					modalBodyClassName: "unfolding-scenario-fullscreen-modal p-0 overflow-hidden w-100 vh-100"
				}
			}, "*");
		}
	})
})), be = ".xblock-unfolding-scenario-wrapper.us-palette-primary-navy,.us-editor .us-palette-primary-navy{--unfolding-scenario-color-bg-main:#002855;--unfolding-scenario-color-bg-emphasis:#001124;--unfolding-scenario-color-txt-content:#fff}.xblock-unfolding-scenario-wrapper.us-palette-primary-blue,.us-editor .us-palette-primary-blue{--unfolding-scenario-color-bg-main:#0070f0;--unfolding-scenario-color-bg-emphasis:#003e84;--unfolding-scenario-color-txt-content:#fff}.xblock-unfolding-scenario-wrapper.us-palette-primary-lake,.us-editor .us-palette-primary-lake{--unfolding-scenario-color-bg-main:#46b1ef;--unfolding-scenario-color-bg-emphasis:#1d4a64;--unfolding-scenario-color-txt-content:#002855}.unfolding-scenario-block{--pgn-size-border-radius-base:.375rem;--unfolding-scenario-color-bg-main:#1b324a;--unfolding-scenario-color-bg-emphasis:#223e5d;--unfolding-scenario-color-interact-default:#ecf5f7;--unfolding-scenario-color-interact-emphasis:#d9ebef;--unfolding-scenario-color-interact-raised:#fff;--unfolding-scenario-color-interact-raised-emphasis:#327d8a;--unfolding-scenario-color-border-default:#4e657d;--unfolding-scenario-color-border-interact-default:#b2d8de;--unfolding-scenario-color-border-interact-emphasis:#327d8a;--unfolding-scenario-color-border-sec-action-focus:#0e1d2f;--unfolding-scenario-color-text-interactive:#2f808e;--unfolding-scenario-color-txt-content:#fff;--unfolding-scenario-color-txt-sec-content:#223e5d;--unfolding-scenario-color-txt-interact-content:#223e5d;--unfolding-scenario-color-txt-interact-content-inverse:#fff;--unfolding-scenario-color-txt-interact-headings:#327d8a;--unfolding-scenario-color-txt-interact-accent:#2a578d;--unfolding-scenario-color-txt-feedback-negative:#db493d;--unfolding-scenario-color-txt-feedback-positive:#149418;--unfolding-scenario-color-txt-feedback-warning:#ffd900;--unfolding-scenario-color-icon-default:#8cc4ce;--unfolding-scenario-color-icon-inverse:#fff;--unfolding-scenario-color-icon-action-default:#fff;--unfolding-scenario-color-icon-action-sec-neutral:#1c3a5e;--unfolding-scenario-color-icon-interact-default:#327d8a;--unfolding-scenario-color-icon-interact-negative:#db493d;--unfolding-scenario-color-icon-interact-positive:#149418;--unfolding-scenario-color-icon-interact-warning:#ffd900;--pgn-size-btn-border-radius-base:var(--pgn-size-border-radius-base);--unfolding-scenario-button-border-radius:var(--pgn-size-btn-border-radius-base)}.unfolding-scenario-container{box-sizing:border-box;max-width:var(--pgn-exemplar-xblock-container-max-width,1280px);padding:var(--pgn-exemplar-xblock-container-padding,32px);margin:0 auto}.xblock-unfolding-scenario-wrapper .scenario-header-title{overflow-wrap:anywhere;min-width:0}.xblock-unfolding-scenario-wrapper .btn{border-radius:var(--unfolding-scenario-button-border-radius)}.xblock-unfolding-scenario-wrapper .scenario-intro .scenario-name{color:var(--unfolding-scenario-color-text-interactive);background-color:var(--unfolding-scenario-color-interact-emphasis);border-radius:var(--pgn-spacing-spacer-base);border-bottom-left-radius:0;border-color:var(--unfolding-scenario-color-border-interact-default)!important}.xblock-unfolding-scenario-wrapper .scenario-intro .scenario-name h5{color:var(--unfolding-scenario-color-text-interactive)!important}.xblock-unfolding-scenario-wrapper .scenario-intro .scenario-name .border-right{border-color:var(--unfolding-scenario-color-border-interact-default)!important}.xblock-unfolding-scenario-wrapper .scenario-intro .scenario-name .pgn__icon{color:var(--unfolding-scenario-color-interact-raised-emphasis);zoom:2}.xblock-unfolding-scenario-wrapper .scenario-option-btn{min-height:calc(var(--pgn-typography-line-height-base) * var(--pgn-typography-font-size-base) * 3 + var(--pgn-spacing-spacer-base) * 2);border-radius:var(--pgn-size-border-radius-sm);margin-bottom:var(--pgn-spacing-spacer-base);border:0;justify-content:flex-start;align-items:center;padding:0;display:flex;overflow:hidden}.xblock-unfolding-scenario-wrapper .scenario-option-btn.pre-selected{outline:2px solid var(--unfolding-scenario-color-border-interact-emphasis)}.xblock-unfolding-scenario-wrapper .scenario-option-btn .hover-arrow{flex:0 0 calc(var(--pgn-spacing-spacer-base,16px) * 3);background-image:linear-gradient(var(--unfolding-scenario-color-interact-raised-emphasis), var(--unfolding-scenario-color-interact-raised-emphasis));background-position:100%;background-repeat:no-repeat;background-size:10px 100%;justify-content:center;align-self:stretch;align-items:center;display:flex}.xblock-unfolding-scenario-wrapper .scenario-option-btn .hover-arrow .pgn__icon{visibility:hidden;color:var(--unfolding-scenario-color-icon-inverse)}.xblock-unfolding-scenario-wrapper .scenario-option-btn:hover .hover-arrow,.xblock-unfolding-scenario-wrapper .scenario-option-btn:focus-visible .hover-arrow,.xblock-unfolding-scenario-wrapper .scenario-option-btn.active .hover-arrow{background-size:100% 100%}.xblock-unfolding-scenario-wrapper .scenario-option-btn:hover .hover-arrow .pgn__icon,.xblock-unfolding-scenario-wrapper .scenario-option-btn:focus-visible .hover-arrow .pgn__icon,.xblock-unfolding-scenario-wrapper .scenario-option-btn.active .hover-arrow .pgn__icon{visibility:visible}.xblock-unfolding-scenario-wrapper .scenario-option-btn:focus-visible{outline:2px solid var(--unfolding-scenario-color-border-sec-action-focus);outline-offset:2px}@media (hover:none){.xblock-unfolding-scenario-wrapper .scenario-option-btn .hover-arrow{background-size:100% 100%}.xblock-unfolding-scenario-wrapper .scenario-option-btn .hover-arrow .pgn__icon{visibility:visible}}.xblock-unfolding-scenario-wrapper .arrow-bubble{background-color:var(--unfolding-scenario-color-interact-emphasis);color:var(--unfolding-scenario-color-icon-interact-default);border:1px solid var(--unfolding-scenario-color-border-interact-default);border-radius:var(--pgn-spacing-spacer-base);padding:calc(var(--pgn-spacing-spacer-base) * .5);border-bottom-left-radius:0;display:inline-block}.xblock-unfolding-scenario-wrapper .options-pane{min-height:100%;transition:left .5s}@media (prefers-reduced-motion:reduce){.xblock-unfolding-scenario-wrapper .options-pane{transition:unset}}.xblock-unfolding-scenario-wrapper .options-pane-1{left:0%}.xblock-unfolding-scenario-wrapper .options-pane-2{left:50%}.xblock-unfolding-scenario-wrapper .options-pane-3{left:100%}.xblock-unfolding-scenario-wrapper .active.options-pane-1{left:-50%}.xblock-unfolding-scenario-wrapper .active.options-pane-2{left:0%}.xblock-unfolding-scenario-wrapper .active.options-pane-3{left:50%}.xblock-unfolding-scenario-wrapper .tablet-options-pane{min-height:100%;transition:left .5s}@media (prefers-reduced-motion:reduce){.xblock-unfolding-scenario-wrapper .tablet-options-pane{transition:unset}}.xblock-unfolding-scenario-wrapper .tablet-options-pane-1{left:0%}.xblock-unfolding-scenario-wrapper .tablet-options-pane-2{border-left:var(--pgn-spacing-spacer-3) solid var(--unfolding-scenario-color-interact-default);left:100%}.xblock-unfolding-scenario-wrapper .active.tablet-options-pane-1{left:-100%}.xblock-unfolding-scenario-wrapper .active.tablet-options-pane-2{left:0%}.xblock-unfolding-scenario-wrapper .mobile-options-pane{background-color:var(--unfolding-scenario-color-interact-default-inner);width:100%;height:100%;overflow:scroll}.xblock-unfolding-scenario-wrapper .mobile-options-pane .mobile-options-pane-inner{padding:calc(var(--pgn-spacing-spacer-base) * 1.5);flex-direction:column;min-height:100%;padding-bottom:0;display:flex}.xblock-unfolding-scenario-wrapper .option-feedback-wrapper{z-index:var(--pgn-elevation-zindex-fixed);border-left:var(--pgn-spacing-spacer-4) solid var(--unfolding-scenario-color-interact-default);background-color:var(--unfolding-scenario-color-interact-raised);width:100%;height:100%;position:fixed;inset:0;overflow:scroll}.xblock-unfolding-scenario-wrapper .option-feedback-wrapper .option-feedback-wrapper-inner{width:100%;min-height:100%;padding:calc(var(--pgn-spacing-spacer-base) * 1.5);flex-direction:column;justify-content:center;display:flex;position:relative}.xblock-unfolding-scenario-wrapper .outcome-option-row+.outcome-option-row{margin-top:var(--pgn-spacing-spacer-4);padding-top:var(--pgn-spacing-spacer-4);border-top:1px solid var(--unfolding-scenario-color-border-interact-default)}.xblock-unfolding-scenario-wrapper .scenario-stepper-desktop{border-bottom-right-radius:var(--pgn-size-border-radius-lg);border-bottom-left-radius:var(--pgn-size-border-radius-lg);padding-left:calc(var(--pgn-spacing-spacer-base) * .5);display:inline-flex}.xblock-unfolding-scenario-wrapper .scenario-stepper-tablet{border-radius:var(--pgn-size-border-radius-lg);width:100%;display:flex}.xblock-unfolding-scenario-wrapper .scenario-stepper{background-color:var(--unfolding-scenario-color-bg-main);padding:var(--pgn-spacing-spacer-base);justify-content:center;align-items:center}.xblock-unfolding-scenario-wrapper .scenario-stepper .step-indicator{padding:calc(var(--pgn-spacing-spacer-base) * .25);height:var(--pgn-spacing-spacer-4-5);width:var(--pgn-spacing-spacer-4-5);font-size:calc(var(--pgn-typography-font-size-base) * 1.125);color:var(--unfolding-scenario-color-txt-content);background-color:var(--unfolding-scenario-color-bg-emphasis);border-radius:100%;justify-content:center;align-items:center;display:flex}.xblock-unfolding-scenario-wrapper .scenario-stepper .step-indicator.active{background-color:var(--unfolding-scenario-color-icon-default);color:var(--unfolding-scenario-color-txt-interact-content)}.xblock-unfolding-scenario-wrapper .scenario-stepper .step-indicator-separator{background-color:var(--unfolding-scenario-color-border-default);width:17px;height:1px}.xblock-unfolding-scenario-wrapper .scenario-stepper .step-indicator-completed{font-size:calc(var(--pgn-typography-font-size-base) * 1.125);font-weight:var(--pgn-typography-headings-font-weight);margin-left:calc(var(--pgn-spacing-spacer-base) * 1.5);color:var(--unfolding-scenario-color-txt-content)!important}.xblock-unfolding-scenario-wrapper .fullscreen-activity{background-color:var(--unfolding-scenario-color-interact-default);flex-direction:column;display:flex;position:fixed;inset:0}.xblock-unfolding-scenario-wrapper .text-feedback-negative{color:var(--unfolding-scenario-color-txt-feedback-negative)!important}.xblock-unfolding-scenario-wrapper .text-icon-interact-negative{color:var(--unfolding-scenario-color-icon-interact-negative)!important}.xblock-unfolding-scenario-wrapper .text-feedback-positive{color:var(--unfolding-scenario-color-txt-feedback-positive)!important}.xblock-unfolding-scenario-wrapper .text-icon-interact-positive{color:var(--unfolding-scenario-color-icon-interact-positive)!important}.xblock-unfolding-scenario-wrapper .text-feedback-warning{color:var(--unfolding-scenario-color-txt-feedback-warning)!important}.xblock-unfolding-scenario-wrapper .text-icon-interact-warning{color:var(--unfolding-scenario-color-icon-interact-warning)!important}.xblock-unfolding-scenario-wrapper .text-interact-headings{color:var(--unfolding-scenario-color-txt-interact-headings)!important}.xblock-unfolding-scenario-wrapper .text-interact-accent{color:var(--unfolding-scenario-color-txt-interact-accent)!important}.xblock-unfolding-scenario-wrapper .text-interact-content{color:var(--unfolding-scenario-color-txt-interact-content)!important}.xblock-unfolding-scenario-wrapper .text-interact-content-inverse{color:var(--unfolding-scenario-color-txt-interact-content-inverse)!important}.xblock-unfolding-scenario-wrapper .text-content{color:var(--unfolding-scenario-color-txt-content)!important}.xblock-unfolding-scenario-wrapper .text-sec-content{color:var(--unfolding-scenario-color-txt-sec-content)!important}.xblock-unfolding-scenario-wrapper .text-icon-action-default{color:var(--unfolding-scenario-color-icon-action-default)!important}.xblock-unfolding-scenario-wrapper .text-icon-action-sec-neutral{color:var(--unfolding-scenario-color-icon-action-sec-neutral)!important}.xblock-unfolding-scenario-wrapper .bg-interact-raised-emphasis{background-color:var(--unfolding-scenario-color-interact-raised-emphasis)!important}.xblock-unfolding-scenario-wrapper .bg-interact-raised{background-color:var(--unfolding-scenario-color-interact-raised)!important}.xblock-unfolding-scenario-wrapper .bg-emphasis{background-color:var(--unfolding-scenario-color-bg-emphasis)!important}.xblock-unfolding-scenario-wrapper .bg-icon-default{background-color:var(--unfolding-scenario-color-icon-default)!important}.xblock-unfolding-scenario-wrapper .bg-interact-default{background-color:var(--unfolding-scenario-color-interact-default)!important}.xblock-unfolding-scenario-wrapper .bg-main{background-color:var(--unfolding-scenario-color-bg-main)!important}", xe = (e, t, n) => {
	let r = _(t), i = r.getAttribute("data-usage-id") ?? "";
	u({
		runtime: e,
		element: r,
		config: n.config,
		styles: be
	})(/* @__PURE__ */ (0, z.jsx)(_e, {
		usageId: i,
		data: n.data
	}));
};
export { xe as renderBlock };
