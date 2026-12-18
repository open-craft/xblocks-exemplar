import { n as e, t } from "./rolldown-runtime-CYdcPHCu.js";
import { A as n, C as r, D as i, E as a, O as o, S as s, T as c, _ as l, a as u, b as d, c as f, d as p, f as m, g as h, h as g, i as _, j as v, k as y, l as b, m as x, n as S, o as C, p as w, r as T, s as E, t as D, u as O, v as k, w as A, x as j, y as M } from "./dist-BHRg2IBT.js";
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/ActionRow/index.js
var N = /* @__PURE__ */ e(i()), P = /* @__PURE__ */ e(a());
function F({ as: e = "div", isStacked: t = !1, children: n, ...r }) {
	return /*#__PURE__*/ N.createElement(e, {
		...r,
		className: (0, P.default)(r.className, {
			"pgn__action-row": !t,
			"pgn__action-row-stacked": t
		})
	}, n);
}
function I() {
	return /*#__PURE__*/ N.createElement("span", { className: "pgn__action-row-spacer" });
}
F.Spacer = I, (/* @__PURE__ */ t(((e, t) => {
	t.exports = function(e, t, n, r, i, a, o, s) {
		if (!e) {
			var c;
			if (t === void 0) c = /* @__PURE__ */ Error("Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.");
			else {
				var l = [
					n,
					r,
					i,
					a,
					o,
					s
				], u = 0;
				c = Error(t.replace(/%s/g, function() {
					return l[u++];
				})), c.name = "Invariant Violation";
			}
			throw c.framesToPop = 1, c;
		}
	};
})))();
function L(e) {
	return "default" + e.charAt(0).toUpperCase() + e.substr(1);
}
// node_modules/.pnpm/uncontrollable@7.2.1_react@18.3.1/node_modules/uncontrollable/lib/esm/hook.js
function R(e) {
	var t = ee(e, "string");
	return typeof t == "symbol" ? t : String(t);
}
function ee(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function te(e, t, n) {
	var r = (0, N.useRef)(e !== void 0), i = (0, N.useState)(t), a = i[0], o = i[1], s = e !== void 0, c = r.current;
	return r.current = s, !s && c && a !== t && o(t), [s ? e : a, (0, N.useCallback)(function(e) {
		var t = [...arguments].slice(1);
		n && n.apply(void 0, [e].concat(t)), o(e);
	}, [n])];
}
function z(e, t) {
	return Object.keys(t).reduce(function(n, r) {
		var i, a = n, o = a[L(r)], s = a[r], l = A(a, [L(r), r].map(R)), u = t[r], d = te(s, o, e[u]), f = d[0], p = d[1];
		return c({}, l, (i = {}, i[r] = f, i[u] = p, i));
	}, e);
}
// node_modules/.pnpm/@babel+runtime@7.29.14/node_modules/@babel/runtime/helpers/esm/setPrototypeOf.js
function ne(e, t) {
	return ne = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
		return e.__proto__ = t, e;
	}, ne(e, t);
}
// node_modules/.pnpm/@babel+runtime@7.29.14/node_modules/@babel/runtime/helpers/esm/inheritsLoose.js
function re(e, t) {
	e.prototype = Object.create(t.prototype), e.prototype.constructor = e, ne(e, t);
}
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/SelectableContext.js
var ie = /*#__PURE__*/ N.createContext(null), ae = function(e, t) {
	return t === void 0 && (t = null), e == null ? t || null : String(e);
};
// node_modules/.pnpm/dom-helpers@5.2.1/node_modules/dom-helpers/esm/ownerDocument.js
function oe(e) {
	return e && e.ownerDocument || document;
}
// node_modules/.pnpm/dom-helpers@5.2.1/node_modules/dom-helpers/esm/ownerWindow.js
function se(e) {
	var t = oe(e);
	return t && t.defaultView || window;
}
// node_modules/.pnpm/dom-helpers@5.2.1/node_modules/dom-helpers/esm/getComputedStyle.js
function ce(e, t) {
	return se(e).getComputedStyle(e, t);
}
// node_modules/.pnpm/dom-helpers@5.2.1/node_modules/dom-helpers/esm/hyphenate.js
var le = /([A-Z])/g;
function ue(e) {
	return e.replace(le, "-$1").toLowerCase();
}
// node_modules/.pnpm/dom-helpers@5.2.1/node_modules/dom-helpers/esm/hyphenateStyle.js
var de = /^ms-/;
function fe(e) {
	return ue(e).replace(de, "-ms-");
}
// node_modules/.pnpm/dom-helpers@5.2.1/node_modules/dom-helpers/esm/isTransform.js
var pe = /^((translate|rotate|scale)(X|Y|Z|3d)?|matrix(3d)?|perspective|skew(X|Y)?)$/i;
function me(e) {
	return !!(e && pe.test(e));
}
// node_modules/.pnpm/dom-helpers@5.2.1/node_modules/dom-helpers/esm/css.js
function he(e, t) {
	var n = "", r = "";
	if (typeof t == "string") return e.style.getPropertyValue(fe(t)) || ce(e).getPropertyValue(fe(t));
	Object.keys(t).forEach(function(i) {
		var a = t[i];
		!a && a !== 0 ? e.style.removeProperty(fe(i)) : me(i) ? r += i + "(" + a + ") " : n += fe(i) + ": " + a + ";";
	}), r && (n += "transform: " + r + ";"), e.style.cssText += ";" + n;
}
// node_modules/.pnpm/prop-types@15.8.1/node_modules/prop-types/lib/ReactPropTypesSecret.js
var ge = /* @__PURE__ */ t(((e, t) => {
	t.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
})), _e = /* @__PURE__ */ t(((e, t) => {
	var n = ge();
	function r() {}
	function i() {}
	i.resetWarningCache = r, t.exports = function() {
		function e(e, t, r, i, a, o) {
			if (o !== n) {
				var s = /* @__PURE__ */ Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
				throw s.name = "Invariant Violation", s;
			}
		}
		e.isRequired = e;
		function t() {
			return e;
		}
		var a = {
			array: e,
			bigint: e,
			bool: e,
			func: e,
			number: e,
			object: e,
			string: e,
			symbol: e,
			any: e,
			arrayOf: t,
			element: e,
			elementType: e,
			instanceOf: t,
			node: e,
			objectOf: t,
			oneOf: t,
			oneOfType: t,
			shape: t,
			exact: t,
			checkPropTypes: i,
			resetWarningCache: r
		};
		return a.PropTypes = a, a;
	};
})), ve = /* @__PURE__ */ t(((e, t) => {
	t.exports = _e()();
})), ye = /* @__PURE__ */ e(s()), be = { disabled: !1 }, xe = N.createContext(null), Se = function(e) {
	return e.scrollTop;
}, Ce = "unmounted", we = "exited", Te = "entering", Ee = "entered", De = "exiting", Oe = /*#__PURE__*/ function(e) {
	re(t, e);
	function t(t, n) {
		var r = e.call(this, t, n) || this, i = n, a = i && !i.isMounting ? t.enter : t.appear, o;
		return r.appearStatus = null, t.in ? a ? (o = we, r.appearStatus = Te) : o = Ee : o = t.unmountOnExit || t.mountOnEnter ? Ce : we, r.state = { status: o }, r.nextCallback = null, r;
	}
	t.getDerivedStateFromProps = function(e, t) {
		return e.in && t.status === "unmounted" ? { status: we } : null;
	};
	var n = t.prototype;
	return n.componentDidMount = function() {
		this.updateStatus(!0, this.appearStatus);
	}, n.componentDidUpdate = function(e) {
		var t = null;
		if (e !== this.props) {
			var n = this.state.status;
			this.props.in ? n !== "entering" && n !== "entered" && (t = Te) : (n === "entering" || n === "entered") && (t = De);
		}
		this.updateStatus(!1, t);
	}, n.componentWillUnmount = function() {
		this.cancelNextCallback();
	}, n.getTimeouts = function() {
		var e = this.props.timeout, t = n = r = e, n, r;
		return e != null && typeof e != "number" && (t = e.exit, n = e.enter, r = e.appear === void 0 ? n : e.appear), {
			exit: t,
			enter: n,
			appear: r
		};
	}, n.updateStatus = function(e, t) {
		if (e === void 0 && (e = !1), t !== null) {
			if (this.cancelNextCallback(), t === "entering") {
				if (this.props.unmountOnExit || this.props.mountOnEnter) {
					var n = this.props.nodeRef ? this.props.nodeRef.current : ye.findDOMNode(this);
					n && Se(n);
				}
				this.performEnter(e);
			} else this.performExit();
		} else this.props.unmountOnExit && this.state.status === "exited" && this.setState({ status: Ce });
	}, n.performEnter = function(e) {
		var t = this, n = this.props.enter, r = this.context ? this.context.isMounting : e, i = this.props.nodeRef ? [r] : [ye.findDOMNode(this), r], a = i[0], o = i[1], s = this.getTimeouts(), c = r ? s.appear : s.enter;
		!e && !n || be.disabled ? this.safeSetState({ status: Ee }, function() {
			t.props.onEntered(a);
		}) : (this.props.onEnter(a, o), this.safeSetState({ status: Te }, function() {
			t.props.onEntering(a, o), t.onTransitionEnd(c, function() {
				t.safeSetState({ status: Ee }, function() {
					t.props.onEntered(a, o);
				});
			});
		}));
	}, n.performExit = function() {
		var e = this, t = this.props.exit, n = this.getTimeouts(), r = this.props.nodeRef ? void 0 : ye.findDOMNode(this);
		!t || be.disabled ? this.safeSetState({ status: we }, function() {
			e.props.onExited(r);
		}) : (this.props.onExit(r), this.safeSetState({ status: De }, function() {
			e.props.onExiting(r), e.onTransitionEnd(n.exit, function() {
				e.safeSetState({ status: we }, function() {
					e.props.onExited(r);
				});
			});
		}));
	}, n.cancelNextCallback = function() {
		this.nextCallback !== null && (this.nextCallback.cancel(), this.nextCallback = null);
	}, n.safeSetState = function(e, t) {
		t = this.setNextCallback(t), this.setState(e, t);
	}, n.setNextCallback = function(e) {
		var t = this, n = !0;
		return this.nextCallback = function(r) {
			n && (n = !1, t.nextCallback = null, e(r));
		}, this.nextCallback.cancel = function() {
			n = !1;
		}, this.nextCallback;
	}, n.onTransitionEnd = function(e, t) {
		this.setNextCallback(t);
		var n = this.props.nodeRef ? this.props.nodeRef.current : ye.findDOMNode(this), r = e == null && !this.props.addEndListener;
		if (!n || r) setTimeout(this.nextCallback, 0);
		else {
			if (this.props.addEndListener) {
				var i = this.props.nodeRef ? [this.nextCallback] : [n, this.nextCallback], a = i[0], o = i[1];
				this.props.addEndListener(a, o);
			}
			e != null && setTimeout(this.nextCallback, e);
		}
	}, n.render = function() {
		var e = this.state.status;
		if (e === "unmounted") return null;
		var t = this.props, n = t.children;
		t.in, t.mountOnEnter, t.unmountOnExit, t.appear, t.enter, t.exit, t.timeout, t.addEndListener, t.onEnter, t.onEntering, t.onEntered, t.onExit, t.onExiting, t.onExited, t.nodeRef;
		var r = A(t, [
			"children",
			"in",
			"mountOnEnter",
			"unmountOnExit",
			"appear",
			"enter",
			"exit",
			"timeout",
			"addEndListener",
			"onEnter",
			"onEntering",
			"onEntered",
			"onExit",
			"onExiting",
			"onExited",
			"nodeRef"
		]);
		return /*#__PURE__*/ N.createElement(xe.Provider, { value: null }, typeof n == "function" ? n(e, r) : N.cloneElement(N.Children.only(n), r));
	}, t;
}(N.Component);
Oe.contextType = xe, Oe.propTypes = {};
function ke() {}
Oe.defaultProps = {
	in: !1,
	mountOnEnter: !1,
	unmountOnExit: !1,
	appear: !1,
	enter: !0,
	exit: !0,
	onEnter: ke,
	onEntering: ke,
	onEntered: ke,
	onExit: ke,
	onExiting: ke,
	onExited: ke
}, Oe.UNMOUNTED = Ce, Oe.EXITED = we, Oe.ENTERING = Te, Oe.ENTERED = Ee, Oe.EXITING = De;
// node_modules/.pnpm/dom-helpers@5.2.1/node_modules/dom-helpers/esm/canUseDOM.js
var Ae = !!(typeof window < "u" && window.document && window.document.createElement), je = !1, Me = !1;
try {
	var Ne = {
		get passive() {
			return je = !0;
		},
		get once() {
			return Me = je = !0;
		}
	};
	Ae && (window.addEventListener("test", Ne, Ne), window.removeEventListener("test", Ne, !0));
} catch {}
function Pe(e, t, n, r) {
	if (r && typeof r != "boolean" && !Me) {
		var i = r.once, a = r.capture, o = n;
		!Me && i && (o = n.__once || function e(r) {
			this.removeEventListener(t, e, a), n.call(this, r);
		}, n.__once = o), e.addEventListener(t, o, je ? r : a);
	}
	e.addEventListener(t, n, r);
}
// node_modules/.pnpm/dom-helpers@5.2.1/node_modules/dom-helpers/esm/removeEventListener.js
function Fe(e, t, n, r) {
	var i = r && typeof r != "boolean" ? r.capture : r;
	e.removeEventListener(t, n, i), n.__once && e.removeEventListener(t, n.__once, i);
}
// node_modules/.pnpm/dom-helpers@5.2.1/node_modules/dom-helpers/esm/listen.js
function Ie(e, t, n, r) {
	return Pe(e, t, n, r), function() {
		Fe(e, t, n, r);
	};
}
// node_modules/.pnpm/dom-helpers@5.2.1/node_modules/dom-helpers/esm/triggerEvent.js
function Le(e, t, n, r) {
	if (n === void 0 && (n = !1), r === void 0 && (r = !0), e) {
		var i = document.createEvent("HTMLEvents");
		i.initEvent(t, n, r), e.dispatchEvent(i);
	}
}
// node_modules/.pnpm/dom-helpers@5.2.1/node_modules/dom-helpers/esm/transitionEnd.js
function Re(e) {
	var t = he(e, "transitionDuration") || "", n = t.indexOf("ms") === -1 ? 1e3 : 1;
	return parseFloat(t) * n;
}
function ze(e, t, n) {
	n === void 0 && (n = 5);
	var r = !1, i = setTimeout(function() {
		r || Le(e, "transitionend", !0);
	}, t + n), a = Ie(e, "transitionend", function() {
		r = !0;
	}, { once: !0 });
	return function() {
		clearTimeout(i), a();
	};
}
function Be(e, t, n, r) {
	n ??= Re(e) || 0;
	var i = ze(e, n, r), a = Ie(e, "transitionend", t);
	return function() {
		i(), a();
	};
}
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/transitionEndListener.js
function Ve(e, t) {
	var n = he(e, t) || "", r = n.indexOf("ms") === -1 ? 1e3 : 1;
	return parseFloat(n) * r;
}
function He(e, t) {
	var n = Be(e, function(r) {
		r.target === e && (n(), t(r));
	}, Ve(e, "transitionDuration") + Ve(e, "transitionDelay"));
}
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/createChainedFunction.js
function Ue() {
	return [...arguments].filter(function(e) {
		return e != null;
	}).reduce(function(e, t) {
		if (typeof t != "function") throw Error("Invalid Argument Type, must only provide functions, undefined, or null.");
		return e === null ? t : function() {
			var n = [...arguments];
			e.apply(this, n), t.apply(this, n);
		};
	}, null);
}
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/triggerBrowserReflow.js
function We(e) {
	e.offsetHeight;
}
// node_modules/.pnpm/@restart+hooks@0.4.16_react@18.3.1/node_modules/@restart/hooks/esm/useCommittedRef.js
function Ge(e) {
	let t = (0, N.useRef)(e);
	return (0, N.useEffect)(() => {
		t.current = e;
	}, [e]), t;
}
// node_modules/.pnpm/@restart+hooks@0.4.16_react@18.3.1/node_modules/@restart/hooks/esm/useEventCallback.js
function Ke(e) {
	let t = Ge(e);
	return (0, N.useCallback)(function(...e) {
		return t.current && t.current(...e);
	}, [t]);
}
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Fade.js
var qe = ["className", "children"], Je, Ye = {
	in: !1,
	timeout: 300,
	mountOnEnter: !1,
	unmountOnExit: !1,
	appear: !1
}, Xe = (Je = {}, Je[Te] = "show", Je[Ee] = "show", Je), Ze = /*#__PURE__*/ N.forwardRef(function(e, t) {
	var n = e.className, r = e.children, i = A(e, qe), a = (0, N.useCallback)(function(e) {
		We(e), i.onEnter && i.onEnter(e);
	}, [i]);
	return /*#__PURE__*/ N.createElement(Oe, c({
		ref: t,
		addEndListener: He
	}, i, { onEnter: a }), function(e, t) {
		return /*#__PURE__*/ N.cloneElement(r, c({}, t, { className: (0, P.default)("fade", n, r.props.className, Xe[e]) }));
	});
});
Ze.defaultProps = Ye, Ze.displayName = "Fade";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/CloseButton.js
var B = /* @__PURE__ */ e(ve()), Qe = [
	"label",
	"onClick",
	"className"
], $e = {
	label: B.default.string.isRequired,
	onClick: B.default.func
}, et = { label: "Close" }, tt = /*#__PURE__*/ N.forwardRef(function(e, t) {
	var n = e.label, r = e.onClick, i = e.className, a = A(e, Qe);
	return /*#__PURE__*/ N.createElement("button", c({
		ref: t,
		type: "button",
		className: (0, P.default)("close", i),
		onClick: r
	}, a), /*#__PURE__*/ N.createElement("span", { "aria-hidden": "true" }, "×"), /*#__PURE__*/ N.createElement("span", { className: "sr-only" }, n));
});
tt.displayName = "CloseButton", tt.propTypes = $e, tt.defaultProps = et;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/divWithClassName.js
var nt = (function(e) {
	return /*#__PURE__*/ N.forwardRef(function(t, n) {
		return /*#__PURE__*/ N.createElement("div", c({}, t, {
			ref: n,
			className: (0, P.default)(t.className, e)
		}));
	});
}), rt = /-(.)/g;
function it(e) {
	return e.replace(rt, function(e, t) {
		return t.toUpperCase();
	});
}
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/createWithBsPrefix.js
var at = [
	"className",
	"bsPrefix",
	"as"
], ot = function(e) {
	return e[0].toUpperCase() + it(e).slice(1);
};
function st(e, t) {
	var n = t === void 0 ? {} : t, i = n.displayName, a = i === void 0 ? ot(e) : i, o = n.Component, s = n.defaultProps, l = /*#__PURE__*/ N.forwardRef(function(t, n) {
		var i = t.className, a = t.bsPrefix, s = t.as, l = s === void 0 ? o || "div" : s, u = A(t, at), d = r(a, e);
		return /*#__PURE__*/ N.createElement(l, c({
			ref: n,
			className: (0, P.default)(i, d)
		}, u));
	});
	return l.defaultProps = s, l.displayName = a, l;
}
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/SafeAnchor.js
var ct = [
	"as",
	"disabled",
	"onKeyDown"
];
function lt(e) {
	return !e || e.trim() === "#";
}
var ut = /*#__PURE__*/ N.forwardRef(function(e, t) {
	var n = e.as, r = n === void 0 ? "a" : n, i = e.disabled, a = e.onKeyDown, o = A(e, ct), s = function(e) {
		var t = o.href, n = o.onClick;
		(i || lt(t)) && e.preventDefault(), i ? e.stopPropagation() : n && n(e);
	};
	return lt(o.href) && (o.role = o.role || "button", o.href = o.href || "#"), i && (o.tabIndex = -1, o["aria-disabled"] = !0), /*#__PURE__*/ N.createElement(r, c({ ref: t }, o, {
		onClick: s,
		onKeyDown: Ue(function(e) {
			e.key === " " && (e.preventDefault(), s(e));
		}, a)
	}));
});
ut.displayName = "SafeAnchor";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Alert.js
var dt = [
	"bsPrefix",
	"show",
	"closeLabel",
	"className",
	"children",
	"variant",
	"onClose",
	"dismissible",
	"transition"
], ft = nt("h4");
ft.displayName = "DivStyledAsH4";
var pt = st("alert-heading", { Component: ft }), mt = st("alert-link", { Component: ut }), ht = {
	show: !0,
	transition: Ze,
	closeLabel: "Close alert"
}, gt = /*#__PURE__*/ N.forwardRef(function(e, t) {
	var n = z(e, { show: "onClose" }), i = n.bsPrefix, a = n.show, o = n.closeLabel, s = n.className, l = n.children, u = n.variant, d = n.onClose, f = n.dismissible, p = n.transition, m = A(n, dt), h = r(i, "alert"), g = Ke(function(e) {
		d && d(!1, e);
	}), _ = p === !0 ? Ze : p, v = /*#__PURE__*/ N.createElement("div", c({ role: "alert" }, _ ? void 0 : m, {
		ref: t,
		className: (0, P.default)(s, h, u && h + "-" + u, f && h + "-dismissible")
	}), f && /*#__PURE__*/ N.createElement(tt, {
		onClick: g,
		label: o
	}), l);
	return _ ? /*#__PURE__*/ N.createElement(_, c({ unmountOnExit: !0 }, m, {
		ref: void 0,
		in: a
	}), v) : a ? v : null;
});
gt.displayName = "Alert", gt.defaultProps = ht, gt.Link = mt, gt.Heading = pt;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Button.js
var _t = [
	"bsPrefix",
	"variant",
	"size",
	"active",
	"className",
	"block",
	"type",
	"as"
], vt = {
	variant: "primary",
	active: !1,
	disabled: !1
}, yt = /*#__PURE__*/ N.forwardRef(function(e, t) {
	var n = e.bsPrefix, i = e.variant, a = e.size, o = e.active, s = e.className, l = e.block, u = e.type, d = e.as, f = A(e, _t), p = r(n, "btn"), m = (0, P.default)(s, p, o && "active", i && p + "-" + i, l && p + "-block", a && p + "-" + a);
	if (f.href) return /*#__PURE__*/ N.createElement(ut, c({}, f, {
		as: d,
		ref: t,
		className: (0, P.default)(m, f.disabled && "disabled")
	}));
	t && (f.ref = t), u ? f.type = u : d || (f.type = "button");
	var h = d || "button";
	return /*#__PURE__*/ N.createElement(h, c({}, f, { className: m }));
});
yt.displayName = "Button", yt.defaultProps = vt;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/CardContext.js
var bt = /*#__PURE__*/ N.createContext(null);
bt.displayName = "CardContext";
// node_modules/.pnpm/@restart+hooks@0.4.16_react@18.3.1/node_modules/@restart/hooks/esm/useMounted.js
function xt() {
	let e = (0, N.useRef)(!0), t = (0, N.useRef)(() => e.current);
	return (0, N.useEffect)(() => (e.current = !0, () => {
		e.current = !1;
	}), []), t.current;
}
// node_modules/.pnpm/@restart+hooks@0.4.16_react@18.3.1/node_modules/@restart/hooks/esm/useUpdatedRef.js
function St(e) {
	let t = (0, N.useRef)(e);
	return t.current = e, t;
}
// node_modules/.pnpm/@restart+hooks@0.4.16_react@18.3.1/node_modules/@restart/hooks/esm/useWillUnmount.js
function Ct(e) {
	let t = St(e);
	(0, N.useEffect)(() => () => t.current(), []);
}
// node_modules/.pnpm/@restart+hooks@0.4.16_react@18.3.1/node_modules/@restart/hooks/esm/useTimeout.js
var wt = 2 ** 31 - 1;
function Tt(e, t, n) {
	let r = n - Date.now();
	e.current = r <= wt ? setTimeout(t, r) : setTimeout(() => Tt(e, t, n), wt);
}
function Et() {
	let e = xt(), t = (0, N.useRef)();
	return Ct(() => clearTimeout(t.current)), (0, N.useMemo)(() => {
		let n = () => clearTimeout(t.current);
		function r(r, i = 0) {
			e() && (n(), i <= wt ? t.current = setTimeout(r, i) : Tt(t, r, Date.now() + i));
		}
		return {
			set: r,
			clear: n,
			handleRef: t
		};
	}, []);
}
// node_modules/.pnpm/dom-helpers@5.2.1/node_modules/dom-helpers/esm/matches.js
var Dt;
function Ot(e, t) {
	if (!Dt) {
		var n = document.body, r = n.matches || n.matchesSelector || n.webkitMatchesSelector || n.mozMatchesSelector || n.msMatchesSelector;
		Dt = function(e, t) {
			return r.call(e, t);
		};
	}
	return Dt(e, t);
}
// node_modules/.pnpm/dom-helpers@5.2.1/node_modules/dom-helpers/esm/querySelectorAll.js
var kt = Function.prototype.bind.call(Function.prototype.call, [].slice);
function At(e, t) {
	return kt(e.querySelectorAll(t));
}
// node_modules/.pnpm/@restart+hooks@0.4.16_react@18.3.1/node_modules/@restart/hooks/esm/usePrevious.js
function jt(e) {
	let t = (0, N.useRef)(null);
	return (0, N.useEffect)(() => {
		t.current = e;
	}), t.current;
}
// node_modules/.pnpm/@restart+hooks@0.4.16_react@18.3.1/node_modules/@restart/hooks/esm/useForceUpdate.js
function Mt() {
	let [, e] = (0, N.useReducer)((e) => !e, !1);
	return e;
}
// node_modules/.pnpm/@restart+hooks@0.4.16_react@18.3.1/node_modules/@restart/hooks/esm/useEventListener.js
function Nt(e, t, n, r = !1) {
	let i = Ke(n);
	(0, N.useEffect)(() => {
		let n = typeof e == "function" ? e() : e;
		return n.addEventListener(t, i, r), () => n.removeEventListener(t, i, r);
	}, [e]);
}
// node_modules/.pnpm/@restart+hooks@0.4.16_react@18.3.1/node_modules/@restart/hooks/esm/useGlobalListener.js
function Pt(e, t, n = !1) {
	return Nt((0, N.useCallback)(() => document, []), e, t, n);
}
// node_modules/.pnpm/react-overlays@5.2.1_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-overlays/esm/DropdownContext.js
var Ft = /*#__PURE__*/ N.createContext(null);
// node_modules/.pnpm/@restart+hooks@0.4.16_react@18.3.1/node_modules/@restart/hooks/esm/useCallbackRef.js
function It() {
	return (0, N.useState)(null);
}
// node_modules/.pnpm/@restart+hooks@0.4.16_react@18.3.1/node_modules/@restart/hooks/esm/useSafeState.js
function Lt(e) {
	let t = xt();
	return [e[0], (0, N.useCallback)((n) => {
		if (t()) return e[1](n);
	}, [t, e[1]])];
}
var Rt = "bottom", zt = "right", Bt = "left", Vt = "auto", Ht = [
	"top",
	Rt,
	zt,
	Bt
], Ut = "start", Wt = "clippingParents", Gt = "viewport", Kt = "popper", qt = "reference", Jt = /*#__PURE__*/ Ht.reduce(function(e, t) {
	return e.concat([t + "-" + Ut, t + "-end"]);
}, []), Yt = /*#__PURE__*/ [].concat(Ht, [Vt]).reduce(function(e, t) {
	return e.concat([
		t,
		t + "-" + Ut,
		t + "-end"
	]);
}, []), Xt = [
	"beforeRead",
	"read",
	"afterRead",
	"beforeMain",
	"main",
	"afterMain",
	"beforeWrite",
	"write",
	"afterWrite"
];
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/getBasePlacement.js
function Zt(e) {
	return e.split("-")[0];
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getWindow.js
function V(e) {
	if (e == null) return window;
	if (e.toString() !== "[object Window]") {
		var t = e.ownerDocument;
		return t && t.defaultView || window;
	}
	return e;
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/instanceOf.js
function Qt(e) {
	return e instanceof V(e).Element || e instanceof Element;
}
function $t(e) {
	return e instanceof V(e).HTMLElement || e instanceof HTMLElement;
}
function en(e) {
	return typeof ShadowRoot > "u" ? !1 : e instanceof V(e).ShadowRoot || e instanceof ShadowRoot;
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/math.js
var tn = Math.max, nn = Math.min, rn = Math.round;
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/userAgent.js
function an() {
	var e = navigator.userAgentData;
	return e != null && e.brands && Array.isArray(e.brands) ? e.brands.map(function(e) {
		return e.brand + "/" + e.version;
	}).join(" ") : navigator.userAgent;
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/isLayoutViewport.js
function on() {
	return !/^((?!chrome|android).)*safari/i.test(an());
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getBoundingClientRect.js
function sn(e, t, n) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	var r = e.getBoundingClientRect(), i = 1, a = 1;
	t && $t(e) && (i = e.offsetWidth > 0 && rn(r.width) / e.offsetWidth || 1, a = e.offsetHeight > 0 && rn(r.height) / e.offsetHeight || 1);
	var o = (Qt(e) ? V(e) : window).visualViewport, s = !on() && n, c = (r.left + (s && o ? o.offsetLeft : 0)) / i, l = (r.top + (s && o ? o.offsetTop : 0)) / a, u = r.width / i, d = r.height / a;
	return {
		width: u,
		height: d,
		top: l,
		right: c + u,
		bottom: l + d,
		left: c,
		x: c,
		y: l
	};
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getLayoutRect.js
function cn(e) {
	var t = sn(e), n = e.offsetWidth, r = e.offsetHeight;
	return Math.abs(t.width - n) <= 1 && (n = t.width), Math.abs(t.height - r) <= 1 && (r = t.height), {
		x: e.offsetLeft,
		y: e.offsetTop,
		width: n,
		height: r
	};
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/contains.js
function ln(e, t) {
	var n = t.getRootNode && t.getRootNode();
	if (e.contains(t)) return !0;
	if (n && en(n)) {
		var r = t;
		do {
			if (r && e.isSameNode(r)) return !0;
			r = r.parentNode || r.host;
		} while (r);
	}
	return !1;
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getNodeName.js
function un(e) {
	return e ? (e.nodeName || "").toLowerCase() : null;
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getComputedStyle.js
function dn(e) {
	return V(e).getComputedStyle(e);
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/isTableElement.js
function fn(e) {
	return [
		"table",
		"td",
		"th"
	].indexOf(un(e)) >= 0;
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getDocumentElement.js
function pn(e) {
	return ((Qt(e) ? e.ownerDocument : e.document) || window.document).documentElement;
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getParentNode.js
function mn(e) {
	return un(e) === "html" ? e : e.assignedSlot || e.parentNode || (en(e) ? e.host : null) || pn(e);
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getOffsetParent.js
function hn(e) {
	return !$t(e) || dn(e).position === "fixed" ? null : e.offsetParent;
}
function gn(e) {
	var t = /firefox/i.test(an());
	if (/Trident/i.test(an()) && $t(e) && dn(e).position === "fixed") return null;
	var n = mn(e);
	for (en(n) && (n = n.host); $t(n) && ["html", "body"].indexOf(un(n)) < 0;) {
		var r = dn(n);
		if (r.transform !== "none" || r.perspective !== "none" || r.contain === "paint" || ["transform", "perspective"].indexOf(r.willChange) !== -1 || t && r.willChange === "filter" || t && r.filter && r.filter !== "none") return n;
		n = n.parentNode;
	}
	return null;
}
function _n(e) {
	for (var t = V(e), n = hn(e); n && fn(n) && dn(n).position === "static";) n = hn(n);
	return n && (un(n) === "html" || un(n) === "body" && dn(n).position === "static") ? t : n || gn(e) || t;
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/getMainAxisFromPlacement.js
function vn(e) {
	return ["top", "bottom"].indexOf(e) >= 0 ? "x" : "y";
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/within.js
function yn(e, t, n) {
	return tn(e, nn(t, n));
}
function bn(e, t, n) {
	var r = yn(e, t, n);
	return r > n ? n : r;
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/getFreshSideObject.js
function xn() {
	return {
		top: 0,
		right: 0,
		bottom: 0,
		left: 0
	};
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/mergePaddingObject.js
function Sn(e) {
	return Object.assign({}, xn(), e);
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/expandToHashMap.js
function Cn(e, t) {
	return t.reduce(function(t, n) {
		return t[n] = e, t;
	}, {});
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/modifiers/arrow.js
var wn = function(e, t) {
	return e = typeof e == "function" ? e(Object.assign({}, t.rects, { placement: t.placement })) : e, Sn(typeof e == "number" ? Cn(e, Ht) : e);
};
function Tn(e) {
	var t, n = e.state, r = e.name, i = e.options, a = n.elements.arrow, o = n.modifiersData.popperOffsets, s = Zt(n.placement), c = vn(s), l = ["left", "right"].indexOf(s) >= 0 ? "height" : "width";
	if (a && o) {
		var u = wn(i.padding, n), d = cn(a), f = c === "y" ? "top" : Bt, p = c === "y" ? Rt : zt, m = n.rects.reference[l] + n.rects.reference[c] - o[c] - n.rects.popper[l], h = o[c] - n.rects.reference[c], g = _n(a), _ = g ? c === "y" ? g.clientHeight || 0 : g.clientWidth || 0 : 0, v = m / 2 - h / 2, y = u[f], b = _ - d[l] - u[p], x = _ / 2 - d[l] / 2 + v, S = yn(y, x, b), C = c;
		n.modifiersData[r] = (t = {}, t[C] = S, t.centerOffset = S - x, t);
	}
}
function En(e) {
	var t = e.state, n = e.options.element, r = n === void 0 ? "[data-popper-arrow]" : n;
	r != null && (typeof r == "string" && (r = t.elements.popper.querySelector(r), !r) || ln(t.elements.popper, r) && (t.elements.arrow = r));
}
var Dn = {
	name: "arrow",
	enabled: !0,
	phase: "main",
	fn: Tn,
	effect: En,
	requires: ["popperOffsets"],
	requiresIfExists: ["preventOverflow"]
};
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/getVariation.js
function On(e) {
	return e.split("-")[1];
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/modifiers/computeStyles.js
var kn = {
	top: "auto",
	right: "auto",
	bottom: "auto",
	left: "auto"
};
function An(e, t) {
	var n = e.x, r = e.y, i = t.devicePixelRatio || 1;
	return {
		x: rn(n * i) / i || 0,
		y: rn(r * i) / i || 0
	};
}
function jn(e) {
	var t, n = e.popper, r = e.popperRect, i = e.placement, a = e.variation, o = e.offsets, s = e.position, c = e.gpuAcceleration, l = e.adaptive, u = e.roundOffsets, d = e.isFixed, f = o.x, p = f === void 0 ? 0 : f, m = o.y, h = m === void 0 ? 0 : m, g = typeof u == "function" ? u({
		x: p,
		y: h
	}) : {
		x: p,
		y: h
	};
	p = g.x, h = g.y;
	var _ = o.hasOwnProperty("x"), v = o.hasOwnProperty("y"), y = Bt, b = "top", x = window;
	if (l) {
		var S = _n(n), C = "clientHeight", w = "clientWidth";
		if (S === V(n) && (S = pn(n), dn(S).position !== "static" && s === "absolute" && (C = "scrollHeight", w = "scrollWidth")), S = S, i === "top" || (i === "left" || i === "right") && a === "end") {
			b = Rt;
			var T = d && S === x && x.visualViewport ? x.visualViewport.height : S[C];
			h -= T - r.height, h *= c ? 1 : -1;
		}
		if (i === "left" || (i === "top" || i === "bottom") && a === "end") {
			y = zt;
			var E = d && S === x && x.visualViewport ? x.visualViewport.width : S[w];
			p -= E - r.width, p *= c ? 1 : -1;
		}
	}
	var D = Object.assign({ position: s }, l && kn), O = u === !0 ? An({
		x: p,
		y: h
	}, V(n)) : {
		x: p,
		y: h
	};
	if (p = O.x, h = O.y, c) {
		var k;
		return Object.assign({}, D, (k = {}, k[b] = v ? "0" : "", k[y] = _ ? "0" : "", k.transform = (x.devicePixelRatio || 1) <= 1 ? "translate(" + p + "px, " + h + "px)" : "translate3d(" + p + "px, " + h + "px, 0)", k));
	}
	return Object.assign({}, D, (t = {}, t[b] = v ? h + "px" : "", t[y] = _ ? p + "px" : "", t.transform = "", t));
}
function Mn(e) {
	var t = e.state, n = e.options, r = n.gpuAcceleration, i = r === void 0 || r, a = n.adaptive, o = a === void 0 || a, s = n.roundOffsets, c = s === void 0 || s, l = {
		placement: Zt(t.placement),
		variation: On(t.placement),
		popper: t.elements.popper,
		popperRect: t.rects.popper,
		gpuAcceleration: i,
		isFixed: t.options.strategy === "fixed"
	};
	t.modifiersData.popperOffsets != null && (t.styles.popper = Object.assign({}, t.styles.popper, jn(Object.assign({}, l, {
		offsets: t.modifiersData.popperOffsets,
		position: t.options.strategy,
		adaptive: o,
		roundOffsets: c
	})))), t.modifiersData.arrow != null && (t.styles.arrow = Object.assign({}, t.styles.arrow, jn(Object.assign({}, l, {
		offsets: t.modifiersData.arrow,
		position: "absolute",
		adaptive: !1,
		roundOffsets: c
	})))), t.attributes.popper = Object.assign({}, t.attributes.popper, { "data-popper-placement": t.placement });
}
var Nn = {
	name: "computeStyles",
	enabled: !0,
	phase: "beforeWrite",
	fn: Mn,
	data: {}
}, Pn = { passive: !0 };
function Fn(e) {
	var t = e.state, n = e.instance, r = e.options, i = r.scroll, a = i === void 0 || i, o = r.resize, s = o === void 0 || o, c = V(t.elements.popper), l = [].concat(t.scrollParents.reference, t.scrollParents.popper);
	return a && l.forEach(function(e) {
		e.addEventListener("scroll", n.update, Pn);
	}), s && c.addEventListener("resize", n.update, Pn), function() {
		a && l.forEach(function(e) {
			e.removeEventListener("scroll", n.update, Pn);
		}), s && c.removeEventListener("resize", n.update, Pn);
	};
}
var In = {
	name: "eventListeners",
	enabled: !0,
	phase: "write",
	fn: function() {},
	effect: Fn,
	data: {}
}, Ln = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function Rn(e) {
	return e.replace(/left|right|bottom|top/g, function(e) {
		return Ln[e];
	});
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/getOppositeVariationPlacement.js
var zn = {
	start: "end",
	end: "start"
};
function Bn(e) {
	return e.replace(/start|end/g, function(e) {
		return zn[e];
	});
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getWindowScroll.js
function Vn(e) {
	var t = V(e);
	return {
		scrollLeft: t.pageXOffset,
		scrollTop: t.pageYOffset
	};
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getWindowScrollBarX.js
function Hn(e) {
	return sn(pn(e)).left + Vn(e).scrollLeft;
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getViewportRect.js
function Un(e, t) {
	var n = V(e), r = pn(e), i = n.visualViewport, a = r.clientWidth, o = r.clientHeight, s = 0, c = 0;
	if (i) {
		a = i.width, o = i.height;
		var l = on();
		(l || !l && t === "fixed") && (s = i.offsetLeft, c = i.offsetTop);
	}
	return {
		width: a,
		height: o,
		x: s + Hn(e),
		y: c
	};
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getDocumentRect.js
function Wn(e) {
	var t = pn(e), n = Vn(e), r = e.ownerDocument?.body, i = tn(t.scrollWidth, t.clientWidth, r ? r.scrollWidth : 0, r ? r.clientWidth : 0), a = tn(t.scrollHeight, t.clientHeight, r ? r.scrollHeight : 0, r ? r.clientHeight : 0), o = -n.scrollLeft + Hn(e), s = -n.scrollTop;
	return dn(r || t).direction === "rtl" && (o += tn(t.clientWidth, r ? r.clientWidth : 0) - i), {
		width: i,
		height: a,
		x: o,
		y: s
	};
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/isScrollParent.js
function Gn(e) {
	var t = dn(e), n = t.overflow, r = t.overflowX, i = t.overflowY;
	return /auto|scroll|overlay|hidden/.test(n + i + r);
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getScrollParent.js
function Kn(e) {
	return [
		"html",
		"body",
		"#document"
	].indexOf(un(e)) >= 0 ? e.ownerDocument.body : $t(e) && Gn(e) ? e : Kn(mn(e));
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/listScrollParents.js
function qn(e, t) {
	t === void 0 && (t = []);
	var n = Kn(e), r = n === e.ownerDocument?.body, i = V(n), a = r ? [i].concat(i.visualViewport || [], Gn(n) ? n : []) : n, o = t.concat(a);
	return r ? o : o.concat(qn(mn(a)));
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/rectToClientRect.js
function Jn(e) {
	return Object.assign({}, e, {
		left: e.x,
		top: e.y,
		right: e.x + e.width,
		bottom: e.y + e.height
	});
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getClippingRect.js
function Yn(e, t) {
	var n = sn(e, !1, t === "fixed");
	return n.top += e.clientTop, n.left += e.clientLeft, n.bottom = n.top + e.clientHeight, n.right = n.left + e.clientWidth, n.width = e.clientWidth, n.height = e.clientHeight, n.x = n.left, n.y = n.top, n;
}
function Xn(e, t, n) {
	return t === "viewport" ? Jn(Un(e, n)) : Qt(t) ? Yn(t, n) : Jn(Wn(pn(e)));
}
function Zn(e) {
	var t = qn(mn(e)), n = ["absolute", "fixed"].indexOf(dn(e).position) >= 0 && $t(e) ? _n(e) : e;
	return Qt(n) ? t.filter(function(e) {
		return Qt(e) && ln(e, n) && un(e) !== "body";
	}) : [];
}
function Qn(e, t, n, r) {
	var i = t === "clippingParents" ? Zn(e) : [].concat(t), a = [].concat(i, [n]), o = a[0], s = a.reduce(function(t, n) {
		var i = Xn(e, n, r);
		return t.top = tn(i.top, t.top), t.right = nn(i.right, t.right), t.bottom = nn(i.bottom, t.bottom), t.left = tn(i.left, t.left), t;
	}, Xn(e, o, r));
	return s.width = s.right - s.left, s.height = s.bottom - s.top, s.x = s.left, s.y = s.top, s;
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/computeOffsets.js
function $n(e) {
	var t = e.reference, n = e.element, r = e.placement, i = r ? Zt(r) : null, a = r ? On(r) : null, o = t.x + t.width / 2 - n.width / 2, s = t.y + t.height / 2 - n.height / 2, c;
	switch (i) {
		case "top":
			c = {
				x: o,
				y: t.y - n.height
			};
			break;
		case Rt:
			c = {
				x: o,
				y: t.y + t.height
			};
			break;
		case zt:
			c = {
				x: t.x + t.width,
				y: s
			};
			break;
		case Bt:
			c = {
				x: t.x - n.width,
				y: s
			};
			break;
		default: c = {
			x: t.x,
			y: t.y
		};
	}
	var l = i ? vn(i) : null;
	if (l != null) {
		var u = l === "y" ? "height" : "width";
		switch (a) {
			case Ut:
				c[l] = c[l] - (t[u] / 2 - n[u] / 2);
				break;
			case "end": c[l] = c[l] + (t[u] / 2 - n[u] / 2);
		}
	}
	return c;
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/detectOverflow.js
function er(e, t) {
	t === void 0 && (t = {});
	var n = t, r = n.placement, i = r === void 0 ? e.placement : r, a = n.strategy, o = a === void 0 ? e.strategy : a, s = n.boundary, c = s === void 0 ? Wt : s, l = n.rootBoundary, u = l === void 0 ? Gt : l, d = n.elementContext, f = d === void 0 ? Kt : d, p = n.altBoundary, m = p !== void 0 && p, h = n.padding, g = h === void 0 ? 0 : h, _ = Sn(typeof g == "number" ? Cn(g, Ht) : g), v = f === "popper" ? qt : Kt, y = e.rects.popper, b = e.elements[m ? v : f], x = Qn(Qt(b) ? b : b.contextElement || pn(e.elements.popper), c, u, o), S = sn(e.elements.reference), C = $n({
		reference: S,
		element: y,
		strategy: "absolute",
		placement: i
	}), w = Jn(Object.assign({}, y, C)), T = f === "popper" ? w : S, E = {
		top: x.top - T.top + _.top,
		bottom: T.bottom - x.bottom + _.bottom,
		left: x.left - T.left + _.left,
		right: T.right - x.right + _.right
	}, D = e.modifiersData.offset;
	if (f === "popper" && D) {
		var O = D[i];
		Object.keys(E).forEach(function(e) {
			var t = ["right", "bottom"].indexOf(e) >= 0 ? 1 : -1, n = ["top", "bottom"].indexOf(e) >= 0 ? "y" : "x";
			E[e] += O[n] * t;
		});
	}
	return E;
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/computeAutoPlacement.js
function tr(e, t) {
	t === void 0 && (t = {});
	var n = t, r = n.placement, i = n.boundary, a = n.rootBoundary, o = n.padding, s = n.flipVariations, c = n.allowedAutoPlacements, l = c === void 0 ? Yt : c, u = On(r), d = u ? s ? Jt : Jt.filter(function(e) {
		return On(e) === u;
	}) : Ht, f = d.filter(function(e) {
		return l.indexOf(e) >= 0;
	});
	f.length === 0 && (f = d);
	var p = f.reduce(function(t, n) {
		return t[n] = er(e, {
			placement: n,
			boundary: i,
			rootBoundary: a,
			padding: o
		})[Zt(n)], t;
	}, {});
	return Object.keys(p).sort(function(e, t) {
		return p[e] - p[t];
	});
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/modifiers/flip.js
function nr(e) {
	if (Zt(e) === "auto") return [];
	var t = Rn(e);
	return [
		Bn(e),
		t,
		Bn(t)
	];
}
function rr(e) {
	var t = e.state, n = e.options, r = e.name;
	if (!t.modifiersData[r]._skip) {
		for (var i = n.mainAxis, a = i === void 0 || i, o = n.altAxis, s = o === void 0 || o, c = n.fallbackPlacements, l = n.padding, u = n.boundary, d = n.rootBoundary, f = n.altBoundary, p = n.flipVariations, m = p === void 0 || p, h = n.allowedAutoPlacements, g = t.options.placement, _ = Zt(g) === g, v = c || (_ || !m ? [Rn(g)] : nr(g)), y = [g].concat(v).reduce(function(e, n) {
			return e.concat(Zt(n) === "auto" ? tr(t, {
				placement: n,
				boundary: u,
				rootBoundary: d,
				padding: l,
				flipVariations: m,
				allowedAutoPlacements: h
			}) : n);
		}, []), b = t.rects.reference, x = t.rects.popper, S = /* @__PURE__ */ new Map(), C = !0, w = y[0], T = 0; T < y.length; T++) {
			var E = y[T], D = Zt(E), O = On(E) === Ut, k = ["top", Rt].indexOf(D) >= 0, A = k ? "width" : "height", j = er(t, {
				placement: E,
				boundary: u,
				rootBoundary: d,
				altBoundary: f,
				padding: l
			}), M = k ? O ? zt : Bt : O ? Rt : "top";
			b[A] > x[A] && (M = Rn(M));
			var N = Rn(M), P = [];
			if (a && P.push(j[D] <= 0), s && P.push(j[M] <= 0, j[N] <= 0), P.every(function(e) {
				return e;
			})) {
				w = E, C = !1;
				break;
			}
			S.set(E, P);
		}
		if (C) for (var F = m ? 3 : 1, I = function(e) {
			var t = y.find(function(t) {
				var n = S.get(t);
				if (n) return n.slice(0, e).every(function(e) {
					return e;
				});
			});
			if (t) return w = t, "break";
		}, L = F; L > 0 && I(L) !== "break"; L--);
		t.placement !== w && (t.modifiersData[r]._skip = !0, t.placement = w, t.reset = !0);
	}
}
var ir = {
	name: "flip",
	enabled: !0,
	phase: "main",
	fn: rr,
	requiresIfExists: ["offset"],
	data: { _skip: !1 }
};
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/modifiers/hide.js
function ar(e, t, n) {
	return n === void 0 && (n = {
		x: 0,
		y: 0
	}), {
		top: e.top - t.height - n.y,
		right: e.right - t.width + n.x,
		bottom: e.bottom - t.height + n.y,
		left: e.left - t.width - n.x
	};
}
function or(e) {
	return [
		"top",
		zt,
		Rt,
		Bt
	].some(function(t) {
		return e[t] >= 0;
	});
}
function sr(e) {
	var t = e.state, n = e.name, r = t.rects.reference, i = t.rects.popper, a = t.modifiersData.preventOverflow, o = er(t, { elementContext: "reference" }), s = er(t, { altBoundary: !0 }), c = ar(o, r), l = ar(s, i, a), u = or(c), d = or(l);
	t.modifiersData[n] = {
		referenceClippingOffsets: c,
		popperEscapeOffsets: l,
		isReferenceHidden: u,
		hasPopperEscaped: d
	}, t.attributes.popper = Object.assign({}, t.attributes.popper, {
		"data-popper-reference-hidden": u,
		"data-popper-escaped": d
	});
}
var cr = {
	name: "hide",
	enabled: !0,
	phase: "main",
	requiresIfExists: ["preventOverflow"],
	fn: sr
};
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/modifiers/offset.js
function lr(e, t, n) {
	var r = Zt(e), i = ["left", "top"].indexOf(r) >= 0 ? -1 : 1, a = typeof n == "function" ? n(Object.assign({}, t, { placement: e })) : n, o = a[0], s = a[1];
	return o ||= 0, s = (s || 0) * i, ["left", "right"].indexOf(r) >= 0 ? {
		x: s,
		y: o
	} : {
		x: o,
		y: s
	};
}
function ur(e) {
	var t = e.state, n = e.options, r = e.name, i = n.offset, a = i === void 0 ? [0, 0] : i, o = Yt.reduce(function(e, n) {
		return e[n] = lr(n, t.rects, a), e;
	}, {}), s = o[t.placement], c = s.x, l = s.y;
	t.modifiersData.popperOffsets != null && (t.modifiersData.popperOffsets.x += c, t.modifiersData.popperOffsets.y += l), t.modifiersData[r] = o;
}
var dr = {
	name: "offset",
	enabled: !0,
	phase: "main",
	requires: ["popperOffsets"],
	fn: ur
};
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/modifiers/popperOffsets.js
function fr(e) {
	var t = e.state, n = e.name;
	t.modifiersData[n] = $n({
		reference: t.rects.reference,
		element: t.rects.popper,
		strategy: "absolute",
		placement: t.placement
	});
}
var pr = {
	name: "popperOffsets",
	enabled: !0,
	phase: "read",
	fn: fr,
	data: {}
};
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/getAltAxis.js
function mr(e) {
	return e === "x" ? "y" : "x";
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/modifiers/preventOverflow.js
function hr(e) {
	var t = e.state, n = e.options, r = e.name, i = n.mainAxis, a = i === void 0 || i, o = n.altAxis, s = o !== void 0 && o, c = n.boundary, l = n.rootBoundary, u = n.altBoundary, d = n.padding, f = n.tether, p = f === void 0 || f, m = n.tetherOffset, h = m === void 0 ? 0 : m, g = er(t, {
		boundary: c,
		rootBoundary: l,
		padding: d,
		altBoundary: u
	}), _ = Zt(t.placement), v = On(t.placement), y = !v, b = vn(_), x = mr(b), S = t.modifiersData.popperOffsets, C = t.rects.reference, w = t.rects.popper, T = typeof h == "function" ? h(Object.assign({}, t.rects, { placement: t.placement })) : h, E = typeof T == "number" ? {
		mainAxis: T,
		altAxis: T
	} : Object.assign({
		mainAxis: 0,
		altAxis: 0
	}, T), D = t.modifiersData.offset ? t.modifiersData.offset[t.placement] : null, O = {
		x: 0,
		y: 0
	};
	if (S) {
		if (a) {
			var k = b === "y" ? "top" : Bt, A = b === "y" ? Rt : zt, j = b === "y" ? "height" : "width", M = S[b], N = M + g[k], P = M - g[A], F = p ? -w[j] / 2 : 0, I = v === "start" ? C[j] : w[j], L = v === "start" ? -w[j] : -C[j], R = t.elements.arrow, ee = p && R ? cn(R) : {
				width: 0,
				height: 0
			}, te = t.modifiersData["arrow#persistent"] ? t.modifiersData["arrow#persistent"].padding : xn(), z = te[k], ne = te[A], re = yn(0, C[j], ee[j]), ie = y ? C[j] / 2 - F - re - z - E.mainAxis : I - re - z - E.mainAxis, ae = y ? -C[j] / 2 + F + re + ne + E.mainAxis : L + re + ne + E.mainAxis, oe = t.elements.arrow && _n(t.elements.arrow), se = oe ? b === "y" ? oe.clientTop || 0 : oe.clientLeft || 0 : 0, ce = D?.[b] ?? 0, le = M + ie - ce - se, ue = M + ae - ce, de = yn(p ? nn(N, le) : N, M, p ? tn(P, ue) : P);
			S[b] = de, O[b] = de - M;
		}
		if (s) {
			var fe = b === "x" ? "top" : Bt, pe = b === "x" ? Rt : zt, me = S[x], he = x === "y" ? "height" : "width", ge = me + g[fe], _e = me - g[pe], ve = ["top", Bt].indexOf(_) !== -1, ye = D?.[x] ?? 0, be = ve ? ge : me - C[he] - w[he] - ye + E.altAxis, xe = ve ? me + C[he] + w[he] - ye - E.altAxis : _e, Se = p && ve ? bn(be, me, xe) : yn(p ? be : ge, me, p ? xe : _e);
			S[x] = Se, O[x] = Se - me;
		}
		t.modifiersData[r] = O;
	}
}
var gr = {
	name: "preventOverflow",
	enabled: !0,
	phase: "main",
	fn: hr,
	requiresIfExists: ["offset"]
};
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getHTMLElementScroll.js
function _r(e) {
	return {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	};
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getNodeScroll.js
function vr(e) {
	return e === V(e) || !$t(e) ? Vn(e) : _r(e);
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getCompositeRect.js
function yr(e) {
	var t = e.getBoundingClientRect(), n = rn(t.width) / e.offsetWidth || 1, r = rn(t.height) / e.offsetHeight || 1;
	return n !== 1 || r !== 1;
}
function br(e, t, n) {
	n === void 0 && (n = !1);
	var r = $t(t), i = $t(t) && yr(t), a = pn(t), o = sn(e, i, n), s = {
		scrollLeft: 0,
		scrollTop: 0
	}, c = {
		x: 0,
		y: 0
	};
	return (r || !r && !n) && ((un(t) !== "body" || Gn(a)) && (s = vr(t)), $t(t) ? (c = sn(t, !0), c.x += t.clientLeft, c.y += t.clientTop) : a && (c.x = Hn(a))), {
		x: o.left + s.scrollLeft - c.x,
		y: o.top + s.scrollTop - c.y,
		width: o.width,
		height: o.height
	};
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/orderModifiers.js
function xr(e) {
	var t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set(), r = [];
	e.forEach(function(e) {
		t.set(e.name, e);
	});
	function i(e) {
		n.add(e.name), [].concat(e.requires || [], e.requiresIfExists || []).forEach(function(e) {
			if (!n.has(e)) {
				var r = t.get(e);
				r && i(r);
			}
		}), r.push(e);
	}
	return e.forEach(function(e) {
		n.has(e.name) || i(e);
	}), r;
}
function Sr(e) {
	var t = xr(e);
	return Xt.reduce(function(e, n) {
		return e.concat(t.filter(function(e) {
			return e.phase === n;
		}));
	}, []);
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/debounce.js
function Cr(e) {
	var t;
	return function() {
		return t ||= new Promise(function(n) {
			Promise.resolve().then(function() {
				t = void 0, n(e());
			});
		}), t;
	};
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/mergeByName.js
function wr(e) {
	var t = e.reduce(function(e, t) {
		var n = e[t.name];
		return e[t.name] = n ? Object.assign({}, n, t, {
			options: Object.assign({}, n.options, t.options),
			data: Object.assign({}, n.data, t.data)
		}) : t, e;
	}, {});
	return Object.keys(t).map(function(e) {
		return t[e];
	});
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/createPopper.js
var Tr = {
	placement: "bottom",
	modifiers: [],
	strategy: "absolute"
};
function Er() {
	return ![...arguments].some(function(e) {
		return !(e && typeof e.getBoundingClientRect == "function");
	});
}
function Dr(e) {
	e === void 0 && (e = {});
	var t = e, n = t.defaultModifiers, r = n === void 0 ? [] : n, i = t.defaultOptions, a = i === void 0 ? Tr : i;
	return function(e, t, n) {
		n === void 0 && (n = a);
		var i = {
			placement: "bottom",
			orderedModifiers: [],
			options: Object.assign({}, Tr, a),
			modifiersData: {},
			elements: {
				reference: e,
				popper: t
			},
			attributes: {},
			styles: {}
		}, o = [], s = !1, c = {
			state: i,
			setOptions: function(n) {
				var o = typeof n == "function" ? n(i.options) : n;
				u(), i.options = Object.assign({}, a, i.options, o), i.scrollParents = {
					reference: Qt(e) ? qn(e) : e.contextElement ? qn(e.contextElement) : [],
					popper: qn(t)
				};
				var s = Sr(wr([].concat(r, i.options.modifiers)));
				return i.orderedModifiers = s.filter(function(e) {
					return e.enabled;
				}), l(), c.update();
			},
			forceUpdate: function() {
				if (!s) {
					var e = i.elements, t = e.reference, n = e.popper;
					if (Er(t, n)) {
						i.rects = {
							reference: br(t, _n(n), i.options.strategy === "fixed"),
							popper: cn(n)
						}, i.reset = !1, i.placement = i.options.placement, i.orderedModifiers.forEach(function(e) {
							return i.modifiersData[e.name] = Object.assign({}, e.data);
						});
						for (var r = 0; r < i.orderedModifiers.length; r++) if (i.reset === !0) i.reset = !1, r = -1;
						else {
							var a = i.orderedModifiers[r], o = a.fn, l = a.options, u = l === void 0 ? {} : l, d = a.name;
							typeof o == "function" && (i = o({
								state: i,
								options: u,
								name: d,
								instance: c
							}) || i);
						}
					}
				}
			},
			update: Cr(function() {
				return new Promise(function(e) {
					c.forceUpdate(), e(i);
				});
			}),
			destroy: function() {
				u(), s = !0;
			}
		};
		if (!Er(e, t)) return c;
		c.setOptions(n).then(function(e) {
			!s && n.onFirstUpdate && n.onFirstUpdate(e);
		});
		function l() {
			i.orderedModifiers.forEach(function(e) {
				var t = e.name, n = e.options, r = n === void 0 ? {} : n, a = e.effect;
				if (typeof a == "function") {
					var s = a({
						state: i,
						name: t,
						instance: c,
						options: r
					});
					o.push(s || function() {});
				}
			});
		}
		function u() {
			o.forEach(function(e) {
				return e();
			}), o = [];
		}
		return c;
	};
}
// node_modules/.pnpm/react-overlays@5.2.1_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-overlays/esm/popper.js
var Or = Dr({ defaultModifiers: [
	cr,
	pr,
	Nn,
	In,
	dr,
	ir,
	gr,
	Dn
] }), kr = function(e) {
	return {
		position: e,
		top: "0",
		left: "0",
		opacity: "0",
		pointerEvents: "none"
	};
}, Ar = {
	name: "applyStyles",
	enabled: !1
}, jr = {
	name: "ariaDescribedBy",
	enabled: !0,
	phase: "afterWrite",
	effect: function(e) {
		var t = e.state;
		return function() {
			var e = t.elements, n = e.reference, r = e.popper;
			if ("removeAttribute" in n) {
				var i = (n.getAttribute("aria-describedby") || "").split(",").filter(function(e) {
					return e.trim() !== r.id;
				});
				i.length ? n.setAttribute("aria-describedby", i.join(",")) : n.removeAttribute("aria-describedby");
			}
		};
	},
	fn: function(e) {
		var t = e.state.elements, n = t.popper, r = t.reference, i = n.getAttribute("role")?.toLowerCase();
		if (n.id && i === "tooltip" && "setAttribute" in r) {
			var a = r.getAttribute("aria-describedby");
			if (a && a.split(",").indexOf(n.id) !== -1) return;
			r.setAttribute("aria-describedby", a ? a + "," + n.id : n.id);
		}
	}
}, Mr = [];
function Nr(e, t, n) {
	var r = n === void 0 ? {} : n, i = r.enabled, a = i === void 0 || i, o = r.placement, s = o === void 0 ? "bottom" : o, l = r.strategy, u = l === void 0 ? "absolute" : l, d = r.modifiers, f = d === void 0 ? Mr : d, p = A(r, [
		"enabled",
		"placement",
		"strategy",
		"modifiers"
	]), m = (0, N.useRef)(), h = (0, N.useCallback)(function() {
		var e;
		(e = m.current) == null || e.update();
	}, []), g = (0, N.useCallback)(function() {
		var e;
		(e = m.current) == null || e.forceUpdate();
	}, []), _ = Lt((0, N.useState)({
		placement: s,
		update: h,
		forceUpdate: g,
		attributes: {},
		styles: {
			popper: kr(u),
			arrow: {}
		}
	})), v = _[0], y = _[1], b = (0, N.useMemo)(function() {
		return {
			name: "updateStateModifier",
			enabled: !0,
			phase: "write",
			requires: ["computeStyles"],
			fn: function(e) {
				var t = e.state, n = {}, r = {};
				Object.keys(t.elements).forEach(function(e) {
					n[e] = t.styles[e], r[e] = t.attributes[e];
				}), y({
					state: t,
					styles: n,
					attributes: r,
					update: h,
					forceUpdate: g,
					placement: t.placement
				});
			}
		};
	}, [
		h,
		g,
		y
	]);
	return (0, N.useEffect)(function() {
		m.current && a && m.current.setOptions({
			placement: s,
			strategy: u,
			modifiers: [].concat(f, [b, Ar])
		});
	}, [
		u,
		s,
		b,
		a
	]), (0, N.useEffect)(function() {
		if (a && e != null && t != null) return m.current = Or(e, t, c({}, p, {
			placement: s,
			strategy: u,
			modifiers: [].concat(f, [jr, b])
		})), function() {
			m.current != null && (m.current.destroy(), m.current = void 0, y(function(e) {
				return c({}, e, {
					attributes: {},
					styles: { popper: kr(u) }
				});
			}));
		};
	}, [
		a,
		e,
		t
	]), v;
}
// node_modules/.pnpm/dom-helpers@5.2.1/node_modules/dom-helpers/esm/contains.js
function Pr(e, t) {
	if (e.contains) return e.contains(t);
	if (e.compareDocumentPosition) return e === t || !!(e.compareDocumentPosition(t) & 16);
}
// node_modules/.pnpm/react-overlays@5.2.1_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-overlays/esm/safeFindDOMNode.js
var Fr = /* @__PURE__ */ e((/* @__PURE__ */ t(((e, t) => {
	t.exports = function() {};
})))());
function Ir(e) {
	return e && "setState" in e ? ye.findDOMNode(e) : e ?? null;
}
// node_modules/.pnpm/react-overlays@5.2.1_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-overlays/esm/ownerDocument.js
var Lr = (function(e) {
	return oe(Ir(e));
}), Rr = 27, zr = function() {};
function Br(e) {
	return e.button === 0;
}
function Vr(e) {
	return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey);
}
var Hr = function(e) {
	return e && ("current" in e ? e.current : e);
};
function Ur(e, t, n) {
	var r = n === void 0 ? {} : n, i = r.disabled, a = r.clickTrigger, o = a === void 0 ? "click" : a, s = (0, N.useRef)(!1), c = t || zr, l = (0, N.useCallback)(function(t) {
		var n = Hr(e);
		(0, Fr.default)(!!n, "RootClose captured a close event but does not have a ref to compare it to. useRootClose(), should be passed a ref that resolves to a DOM node"), s.current = !n || Vr(t) || !Br(t) || !!Pr(n, (t.composedPath == null ? void 0 : t.composedPath()[0]) ?? t.target);
	}, [e]), u = Ke(function(e) {
		s.current || c(e);
	}), d = Ke(function(e) {
		e.keyCode === Rr && c(e);
	});
	(0, N.useEffect)(function() {
		if (!(i || e == null)) {
			var t = window.event, n = Lr(Hr(e)), r = Ie(n, o, l, !0), a = Ie(n, o, function(e) {
				e === t ? t = void 0 : u(e);
			}), s = Ie(n, "keyup", function(e) {
				e === t ? t = void 0 : d(e);
			}), c = [];
			return "ontouchstart" in n.documentElement && (c = [].slice.call(n.body.children).map(function(e) {
				return Ie(e, "mousemove", zr);
			})), function() {
				r(), a(), s(), c.forEach(function(e) {
					return e();
				});
			};
		}
	}, [
		e,
		i,
		o,
		l,
		u,
		d
	]);
}
// node_modules/.pnpm/react-overlays@5.2.1_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-overlays/esm/mergeOptionsWithPopperConfig.js
function Wr(e) {
	var t = {};
	return Array.isArray(e) ? (e?.forEach(function(e) {
		t[e.name] = e;
	}), t) : e || t;
}
function Gr(e) {
	return e === void 0 && (e = {}), Array.isArray(e) ? e : Object.keys(e).map(function(t) {
		return e[t].name = t, e[t];
	});
}
function Kr(e) {
	var t = e.enabled, n = e.enableEvents, r = e.placement, i = e.flip, a = e.offset, o = e.fixed, s = e.containerPadding, l = e.arrowElement, u = e.popperConfig, d = u === void 0 ? {} : u, f = Wr(d.modifiers);
	return c({}, d, {
		placement: r,
		enabled: t,
		strategy: o ? "fixed" : d.strategy,
		modifiers: Gr(c({}, f, {
			eventListeners: { enabled: n },
			preventOverflow: c({}, f.preventOverflow, { options: s ? c({ padding: s }, f.preventOverflow?.options) : f.preventOverflow?.options }),
			offset: { options: c({ offset: a }, f.offset?.options) },
			arrow: c({}, f.arrow, {
				enabled: !!l,
				options: c({}, f.arrow?.options, { element: l })
			}),
			flip: c({ enabled: !!i }, f.flip)
		}))
	});
}
// node_modules/.pnpm/react-overlays@5.2.1_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-overlays/esm/DropdownMenu.js
var qr = function() {};
function Jr(e) {
	e === void 0 && (e = {});
	var t = (0, N.useContext)(Ft), n = It(), r = n[0], i = n[1], a = (0, N.useRef)(!1), o = e, s = o.flip, l = o.offset, u = o.rootCloseEvent, d = o.fixed, f = d !== void 0 && d, p = o.popperConfig, m = p === void 0 ? {} : p, h = o.usePopper, g = h === void 0 ? !!t : h, _ = t?.show == null ? !!e.show : t.show, v = t?.alignEnd == null ? e.alignEnd : t.alignEnd;
	_ && !a.current && (a.current = !0);
	var y = function(e) {
		t?.toggle(!1, e);
	}, b = t || {}, x = b.drop, S = b.setMenu, C = b.menuElement, w = b.toggleElement, T = v ? "bottom-end" : "bottom-start";
	x === "up" ? T = v ? "top-end" : "top-start" : x === "right" ? T = v ? "right-end" : "right-start" : x === "left" && (T = v ? "left-end" : "left-start");
	var E = Nr(w, C, Kr({
		placement: T,
		enabled: !!(g && _),
		enableEvents: _,
		offset: l,
		flip: s,
		fixed: f,
		arrowElement: r,
		popperConfig: m
	})), D = c({
		ref: S || qr,
		"aria-labelledby": w?.id
	}, E.attributes.popper, { style: E.styles.popper }), O = {
		show: _,
		alignEnd: v,
		hasShown: a.current,
		toggle: t?.toggle,
		popper: g ? E : null,
		arrowProps: g ? c({ ref: i }, E.attributes.arrow, { style: E.styles.arrow }) : {}
	};
	return Ur(C, y, {
		clickTrigger: u,
		disabled: !_
	}), [D, O];
}
var Yr = {
	children: B.default.func.isRequired,
	show: B.default.bool,
	alignEnd: B.default.bool,
	flip: B.default.bool,
	usePopper: B.default.oneOf([!0, !1]),
	popperConfig: B.default.object,
	rootCloseEvent: B.default.string
}, Xr = { usePopper: !0 };
function Zr(e) {
	var t = e.children, n = Jr(A(e, ["children"])), r = n[0], i = n[1];
	return /*#__PURE__*/ N.createElement(N.Fragment, null, i.hasShown ? t(r, i) : null);
}
Zr.displayName = "ReactOverlaysDropdownMenu", Zr.propTypes = Yr, Zr.defaultProps = Xr;
// node_modules/.pnpm/react-overlays@5.2.1_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-overlays/esm/DropdownToggle.js
var Qr = function() {};
function $r() {
	var e = (0, N.useContext)(Ft) || {}, t = e.show, n = t !== void 0 && t, r = e.toggle, i = r === void 0 ? Qr : r, a = e.setToggle, o = (0, N.useCallback)(function(e) {
		i(!n, e);
	}, [n, i]);
	return [{
		ref: a || Qr,
		onClick: o,
		"aria-haspopup": !0,
		"aria-expanded": !!n
	}, {
		show: n,
		toggle: i
	}];
}
var ei = { children: B.default.func.isRequired };
function ti(e) {
	var t = e.children, n = $r(), r = n[0], i = n[1];
	return /*#__PURE__*/ N.createElement(N.Fragment, null, t(r, i));
}
ti.displayName = "ReactOverlaysDropdownToggle", ti.propTypes = ei;
// node_modules/.pnpm/react-overlays@5.2.1_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-overlays/esm/Dropdown.js
var ni = {
	children: B.default.node,
	drop: B.default.oneOf([
		"up",
		"left",
		"right",
		"down"
	]),
	focusFirstItemOnShow: B.default.oneOf([
		!1,
		!0,
		"keyboard"
	]),
	itemSelector: B.default.string,
	alignEnd: B.default.bool,
	show: B.default.bool,
	defaultShow: B.default.bool,
	onToggle: B.default.func
};
function ri() {
	var e = Mt(), t = (0, N.useRef)(null);
	return [t, (0, N.useCallback)(function(n) {
		t.current = n, e();
	}, [e])];
}
function ii(e) {
	var t = e.drop, n = e.alignEnd, r = e.defaultShow, i = e.show, a = e.onToggle, o = e.itemSelector, s = o === void 0 ? "* > *" : o, c = e.focusFirstItemOnShow, l = e.children, u = te(i, r, a), d = u[0], f = u[1], p = ri(), m = p[0], h = p[1], g = m.current, _ = ri(), v = _[0], y = _[1], b = v.current, x = jt(d), S = (0, N.useRef)(null), C = (0, N.useRef)(!1), w = (0, N.useCallback)(function(e, t) {
		f(e, t);
	}, [f]), T = (0, N.useMemo)(function() {
		return {
			toggle: w,
			drop: t,
			show: d,
			alignEnd: n,
			menuElement: g,
			toggleElement: b,
			setMenu: h,
			setToggle: y
		};
	}, [
		w,
		t,
		d,
		n,
		g,
		b,
		h,
		y
	]);
	g && x && !d && (C.current = g.contains(document.activeElement));
	var E = Ke(function() {
		b && b.focus && b.focus();
	}), D = Ke(function() {
		var e = S.current, t = c;
		if (t ??= m.current && Ot(m.current, "[role=menu]") ? "keyboard" : !1, !(t === !1 || t === "keyboard" && !/^key.+$/.test(e))) {
			var n = At(m.current, s)[0];
			n && n.focus && n.focus();
		}
	});
	(0, N.useEffect)(function() {
		d ? D() : C.current && (C.current = !1, E());
	}, [
		d,
		C,
		E,
		D
	]), (0, N.useEffect)(function() {
		S.current = null;
	});
	var O = function(e, t) {
		if (!m.current) return null;
		var n = At(m.current, s), r = n.indexOf(e) + t;
		return r = Math.max(0, Math.min(r, n.length)), n[r];
	};
	return Pt("keydown", function(e) {
		var t = e.key, n = e.target, r = m.current?.contains(n), i = v.current?.contains(n);
		if (!(/input|textarea/i.test(n.tagName) && (t === " " || t !== "Escape" && r)) && (r || i) && (m.current || t !== "Tab")) switch (S.current = e.type, t) {
			case "ArrowUp":
				var a = O(n, -1);
				a && a.focus && a.focus(), e.preventDefault();
				return;
			case "ArrowDown":
				if (e.preventDefault(), !d) f(!0, e);
				else {
					var o = O(n, 1);
					o && o.focus && o.focus();
				}
				return;
			case "Tab":
				Pe(document, "keyup", function(t) {
					var n;
					(t.key === "Tab" && !t.target || !((n = m.current) != null && n.contains(t.target))) && f(!1, e);
				}, { once: !0 });
				break;
			case "Escape": e.preventDefault(), e.stopPropagation(), f(!1, e);
		}
	}), /*#__PURE__*/ N.createElement(Ft.Provider, { value: T }, l);
}
ii.displayName = "ReactOverlaysDropdown", ii.propTypes = ni, ii.Menu = Zr, ii.Toggle = ti;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/NavContext.js
var ai = /*#__PURE__*/ N.createContext(null);
ai.displayName = "NavContext";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/DropdownItem.js
var oi = [
	"bsPrefix",
	"className",
	"children",
	"eventKey",
	"disabled",
	"href",
	"onClick",
	"onSelect",
	"active",
	"as"
], si = {
	as: ut,
	disabled: !1
}, ci = /*#__PURE__*/ N.forwardRef(function(e, t) {
	var n = e.bsPrefix, i = e.className, a = e.children, o = e.eventKey, s = e.disabled, l = e.href, u = e.onClick, d = e.onSelect, f = e.active, p = e.as, m = A(e, oi), h = r(n, "dropdown-item"), g = (0, N.useContext)(ie), _ = ((0, N.useContext)(ai) || {}).activeKey, v = ae(o, l), y = f == null && v != null ? ae(_) === v : f, b = Ke(function(e) {
		s || (u && u(e), g && g(v, e), d && d(v, e));
	});
	return /*#__PURE__*/ N.createElement(p, c({}, m, {
		ref: t,
		href: l,
		disabled: s,
		className: (0, P.default)(i, h, y && "active", s && "disabled"),
		onClick: b
	}), a);
});
ci.displayName = "DropdownItem", ci.defaultProps = si;
// node_modules/.pnpm/@restart+hooks@0.4.16_react@18.3.1/node_modules/@restart/hooks/esm/useMergedRefs.js
var li = (e) => !e || typeof e == "function" ? e : (t) => {
	e.current = t;
};
function ui(e, t) {
	let n = li(e), r = li(t);
	return (e) => {
		n && n(e), r && r(e);
	};
}
function di(e, t) {
	return (0, N.useMemo)(() => ui(e, t), [e, t]);
}
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/NavbarContext.js
var fi = /*#__PURE__*/ N.createContext(null);
fi.displayName = "NavbarContext";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/useWrappedRefWithWarning.js
function pi(e, t) {
	return e;
}
// node_modules/.pnpm/dom-helpers@5.2.1/node_modules/dom-helpers/esm/hasClass.js
function mi(e, t) {
	return e.classList ? !!t && e.classList.contains(t) : (" " + (e.className.baseVal || e.className) + " ").indexOf(" " + t + " ") !== -1;
}
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/usePopperMarginModifiers.js
function hi(e) {
	var t = window.getComputedStyle(e);
	return {
		top: parseFloat(t.marginTop) || 0,
		right: parseFloat(t.marginRight) || 0,
		bottom: parseFloat(t.marginBottom) || 0,
		left: parseFloat(t.marginLeft) || 0
	};
}
function gi() {
	var e = (0, N.useRef)(null), t = (0, N.useRef)(null), n = (0, N.useRef)(null), i = r(void 0, "popover"), a = r(void 0, "dropdown-menu");
	return [(0, N.useCallback)(function(n) {
		n && (mi(n, i) || mi(n, a)) && (t.current = hi(n), n.style.margin = "0", e.current = n);
	}, [i, a]), [
		(0, N.useMemo)(function() {
			return {
				name: "offset",
				options: { offset: function(e) {
					var n = e.placement;
					if (!t.current) return [0, 0];
					var r = t.current, i = r.top, a = r.left, o = r.bottom, s = r.right;
					switch (n.split("-")[0]) {
						case "top": return [0, o];
						case "left": return [0, s];
						case "bottom": return [0, i];
						case "right": return [0, a];
						default: return [0, 0];
					}
				} }
			};
		}, [t]),
		(0, N.useMemo)(function() {
			return {
				name: "arrow",
				options: { padding: function() {
					if (!n.current) return 0;
					var e = n.current, t = e.top, r = e.right, i = t || r;
					return {
						top: i,
						left: i,
						right: i,
						bottom: i
					};
				} }
			};
		}, [n]),
		(0, N.useMemo)(function() {
			return {
				name: "popoverArrowMargins",
				enabled: !0,
				phase: "main",
				fn: function() {},
				requiresIfExists: ["arrow"],
				effect: function(t) {
					var r = t.state;
					if (e.current && r.elements.arrow && mi(e.current, i)) {
						if (r.modifiersData["arrow#persistent"]) {
							var a = hi(r.elements.arrow), o = a.top, s = a.right, c = o || s;
							r.modifiersData["arrow#persistent"].padding = {
								top: c,
								left: c,
								right: c,
								bottom: c
							};
						} else n.current = hi(r.elements.arrow);
						return r.elements.arrow.style.margin = "0", function() {
							r.elements.arrow && (r.elements.arrow.style.margin = "");
						};
					}
				}
			};
		}, [i])
	]];
}
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/DropdownMenu.js
var _i = [
	"bsPrefix",
	"className",
	"align",
	"alignRight",
	"rootCloseEvent",
	"flip",
	"show",
	"renderOnMount",
	"as",
	"popperConfig"
], vi = B.default.oneOf(["left", "right"]);
B.default.oneOfType([
	vi,
	B.default.shape({ sm: vi }),
	B.default.shape({ md: vi }),
	B.default.shape({ lg: vi }),
	B.default.shape({ xl: vi })
]);
var yi = {
	align: "left",
	alignRight: !1,
	flip: !0
}, bi = /*#__PURE__*/ N.forwardRef(function(e, t) {
	var n = e.bsPrefix, i = e.className, a = e.align, o = e.alignRight, s = e.rootCloseEvent, l = e.flip, u = e.show, d = e.renderOnMount, f = e.as, p = f === void 0 ? "div" : f, m = e.popperConfig, h = A(e, _i), g = (0, N.useContext)(fi), _ = r(n, "dropdown-menu"), v = gi(), y = v[0], b = v[1], x = [];
	if (a) {
		if (typeof a == "object") {
			var S = Object.keys(a);
			if (S.length) {
				var C = S[0], w = a[C];
				o = w === "left", x.push(_ + "-" + C + "-" + w);
			}
		} else a === "right" && (o = !0);
	}
	var T = Jr({
		flip: l,
		rootCloseEvent: s,
		show: u,
		alignEnd: o,
		usePopper: !g && x.length === 0,
		popperConfig: c({}, m, { modifiers: b.concat(m?.modifiers || []) })
	}), E = T[0], D = T[1], O = D.hasShown, k = D.popper, j = D.show, M = D.alignEnd, F = D.toggle;
	if (E.ref = di(y, di(pi(t, "DropdownMenu"), E.ref)), !O && !d) return null;
	typeof p != "string" && (E.show = j, E.close = function() {
		return F?.(!1);
	}, E.alignRight = M);
	var I = h.style;
	return k != null && k.placement && (I = c({}, h.style, E.style), h["x-placement"] = k.placement), /*#__PURE__*/ N.createElement(p, c({}, h, E, {
		style: I,
		className: P.default.apply(void 0, [
			i,
			_,
			j && "show",
			M && _ + "-right"
		].concat(x))
	}));
});
bi.displayName = "DropdownMenu", bi.defaultProps = yi, (/* @__PURE__ */ t(((e, t) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.default = n;
	function n(e) {
		return function(t, n, r, i, a) {
			var o = r || "<<anonymous>>", s = a || n;
			if (t[n] == null) return /* @__PURE__ */ Error("The " + i + " `" + s + "` is required to make " + ("`" + o + "` accessible for users of assistive ") + "technologies such as screen readers.");
			var c = [...arguments].slice(5);
			return e.apply(void 0, [
				t,
				n,
				r,
				i,
				a
			].concat(c));
		};
	}
	t.exports = e.default;
})))();
var xi = [
	"bsPrefix",
	"split",
	"className",
	"childBsPrefix",
	"as"
], Si = /*#__PURE__*/ N.forwardRef(function(e, t) {
	var n = e.bsPrefix, i = e.split, a = e.className, o = e.childBsPrefix, s = e.as, l = s === void 0 ? yt : s, u = A(e, xi), d = r(n, "dropdown-toggle");
	o !== void 0 && (u.bsPrefix = o);
	var f = $r()[0];
	return f.ref = di(f.ref, pi(t, "DropdownToggle")), /*#__PURE__*/ N.createElement(l, c({ className: (0, P.default)(a, d, i && d + "-split") }, f, u));
});
Si.displayName = "DropdownToggle";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Dropdown.js
var Ci = [
	"bsPrefix",
	"drop",
	"show",
	"className",
	"alignRight",
	"onSelect",
	"onToggle",
	"focusFirstItemOnShow",
	"as",
	"navbar"
], wi = st("dropdown-header", { defaultProps: { role: "heading" } }), Ti = st("dropdown-divider", { defaultProps: { role: "separator" } }), Ei = st("dropdown-item-text", { Component: "span" }), Di = { navbar: !1 }, H = /*#__PURE__*/ N.forwardRef(function(e, t) {
	var n = z(e, { show: "onToggle" }), i = n.bsPrefix, a = n.drop, o = n.show, s = n.className, l = n.alignRight, u = n.onSelect, d = n.onToggle, f = n.focusFirstItemOnShow, p = n.as, m = p === void 0 ? "div" : p;
	n.navbar;
	var h = A(n, Ci), g = (0, N.useContext)(ie), _ = r(i, "dropdown"), v = Ke(function(e, t, n) {
		n === void 0 && (n = t.type), t.currentTarget === document && (n !== "keydown" || t.key === "Escape") && (n = "rootClose"), d && d(e, t, { source: n });
	}), y = Ke(function(e, t) {
		g && g(e, t), u && u(e, t), v(!1, t, "select");
	});
	return /*#__PURE__*/ N.createElement(ie.Provider, { value: y }, /*#__PURE__*/ N.createElement(ii, {
		drop: a,
		show: o,
		alignEnd: l,
		onToggle: v,
		focusFirstItemOnShow: f,
		itemSelector: "." + _ + "-item:not(.disabled):not(:disabled)"
	}, /*#__PURE__*/ N.createElement(m, c({}, h, {
		ref: t,
		className: (0, P.default)(s, o && "show", (!a || a === "down") && _, a === "up" && "dropup", a === "right" && "dropright", a === "left" && "dropleft")
	}))));
});
H.displayName = "Dropdown", H.defaultProps = Di, H.Divider = Ti, H.Header = wi, H.Item = ci, H.ItemText = Ei, H.Menu = bi, H.Toggle = Si;
// node_modules/.pnpm/prop-types-extra@1.1.1_react@18.3.1/node_modules/prop-types-extra/lib/utils/createChainableTypeChecker.js
var Oi = /* @__PURE__ */ t(((e, t) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.default = n;
	function n(e) {
		function t(t, n, r, i, a, o) {
			var s = i || "<<anonymous>>", c = o || r;
			if (n[r] == null) return t ? /* @__PURE__ */ Error("Required " + a + " `" + c + "` was not specified " + ("in `" + s + "`.")) : null;
			var l = [...arguments].slice(6);
			return e.apply(void 0, [
				n,
				r,
				s,
				a,
				c
			].concat(l));
		}
		var n = t.bind(null, !1);
		return n.isRequired = t.bind(null, !0), n;
	}
	t.exports = e.default;
}));
(/* @__PURE__ */ t(((e, t) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.default = i;
	var n = r(Oi());
	function r(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function i() {
		var e = [...arguments];
		function t() {
			var t = [...arguments], n = null;
			return e.forEach(function(e) {
				if (n == null) {
					var r = e.apply(void 0, t);
					r != null && (n = r);
				}
			}), n;
		}
		return (0, n.default)(t);
	}
	t.exports = e.default;
})))();
var ki = [
	"as",
	"className",
	"type",
	"tooltip"
], Ai = {
	type: B.default.string,
	tooltip: B.default.bool,
	as: B.default.elementType
}, ji = /*#__PURE__*/ N.forwardRef(function(e, t) {
	var n = e.as, r = n === void 0 ? "div" : n, i = e.className, a = e.type, o = a === void 0 ? "valid" : a, s = e.tooltip, l = s !== void 0 && s, u = A(e, ki);
	return /*#__PURE__*/ N.createElement(r, c({}, u, {
		ref: t,
		className: (0, P.default)(i, o + "-" + (l ? "tooltip" : "feedback"))
	}));
});
ji.displayName = "Feedback", ji.propTypes = Ai;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/FormContext.js
var Mi = /*#__PURE__*/ N.createContext({ controlId: void 0 }), Ni = [
	"id",
	"bsPrefix",
	"bsCustomPrefix",
	"className",
	"type",
	"isValid",
	"isInvalid",
	"isStatic",
	"as"
], Pi = /*#__PURE__*/ N.forwardRef(function(e, t) {
	var n = e.id, i = e.bsPrefix, a = e.bsCustomPrefix, o = e.className, s = e.type, l = s === void 0 ? "checkbox" : s, u = e.isValid, d = u !== void 0 && u, f = e.isInvalid, p = f !== void 0 && f, m = e.isStatic, h = e.as, g = h === void 0 ? "input" : h, _ = A(e, Ni), v = (0, N.useContext)(Mi), y = v.controlId, b = v.custom ? [a, "custom-control-input"] : [i, "form-check-input"], x = b[0], S = b[1];
	return i = r(x, S), /*#__PURE__*/ N.createElement(g, c({}, _, {
		ref: t,
		type: l,
		id: n || y,
		className: (0, P.default)(o, i, d && "is-valid", p && "is-invalid", m && "position-static")
	}));
});
Pi.displayName = "FormCheckInput";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/FormCheckLabel.js
var Fi = [
	"bsPrefix",
	"bsCustomPrefix",
	"className",
	"htmlFor"
], Ii = /*#__PURE__*/ N.forwardRef(function(e, t) {
	var n = e.bsPrefix, i = e.bsCustomPrefix, a = e.className, o = e.htmlFor, s = A(e, Fi), l = (0, N.useContext)(Mi), u = l.controlId, d = l.custom ? [i, "custom-control-label"] : [n, "form-check-label"], f = d[0], p = d[1];
	return n = r(f, p), /*#__PURE__*/ N.createElement("label", c({}, s, {
		ref: t,
		htmlFor: o || u,
		className: (0, P.default)(a, n)
	}));
});
Ii.displayName = "FormCheckLabel";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/FormCheck.js
var Li = [
	"id",
	"bsPrefix",
	"bsCustomPrefix",
	"inline",
	"disabled",
	"isValid",
	"isInvalid",
	"feedbackTooltip",
	"feedback",
	"className",
	"style",
	"title",
	"type",
	"label",
	"children",
	"custom",
	"as"
], Ri = /*#__PURE__*/ N.forwardRef(function(e, t) {
	var n = e.id, i = e.bsPrefix, a = e.bsCustomPrefix, o = e.inline, s = o !== void 0 && o, l = e.disabled, u = l !== void 0 && l, d = e.isValid, f = d !== void 0 && d, p = e.isInvalid, m = p !== void 0 && p, h = e.feedbackTooltip, g = h !== void 0 && h, _ = e.feedback, v = e.className, y = e.style, b = e.title, x = b === void 0 ? "" : b, S = e.type, C = S === void 0 ? "checkbox" : S, w = e.label, T = e.children, E = e.custom, D = e.as, O = D === void 0 ? "input" : D, k = A(e, Li), j = C === "switch" || E, M = j ? [a, "custom-control"] : [i, "form-check"], F = M[0], I = M[1];
	i = r(F, I);
	var L = (0, N.useContext)(Mi).controlId, R = (0, N.useMemo)(function() {
		return {
			controlId: n || L,
			custom: j
		};
	}, [
		L,
		j,
		n
	]), ee = j || w != null && w !== !1 && !T, te = /*#__PURE__*/ N.createElement(Pi, c({}, k, {
		type: C === "switch" ? "checkbox" : C,
		ref: t,
		isValid: f,
		isInvalid: m,
		isStatic: !ee,
		disabled: u,
		as: O
	}));
	return /*#__PURE__*/ N.createElement(Mi.Provider, { value: R }, /*#__PURE__*/ N.createElement("div", {
		style: y,
		className: (0, P.default)(v, i, j && "custom-" + C, s && i + "-inline")
	}, T || /*#__PURE__*/ N.createElement(N.Fragment, null, te, ee && /*#__PURE__*/ N.createElement(Ii, { title: x }, w), (f || m) && /*#__PURE__*/ N.createElement(ji, {
		type: f ? "valid" : "invalid",
		tooltip: g
	}, _))));
});
Ri.displayName = "FormCheck", Ri.Input = Pi, Ri.Label = Ii;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/FormFileInput.js
var zi = [
	"id",
	"bsPrefix",
	"bsCustomPrefix",
	"className",
	"isValid",
	"isInvalid",
	"lang",
	"as"
], Bi = /*#__PURE__*/ N.forwardRef(function(e, t) {
	var n = e.id, i = e.bsPrefix, a = e.bsCustomPrefix, o = e.className, s = e.isValid, l = e.isInvalid, u = e.lang, d = e.as, f = d === void 0 ? "input" : d, p = A(e, zi), m = (0, N.useContext)(Mi), h = m.controlId, g = m.custom, _ = "file", v = g ? [a, "custom-file-input"] : [i, "form-control-file"], y = v[0], b = v[1];
	return i = r(y, b), /*#__PURE__*/ N.createElement(f, c({}, p, {
		ref: t,
		id: n || h,
		type: _,
		lang: u,
		className: (0, P.default)(o, i, s && "is-valid", l && "is-invalid")
	}));
});
Bi.displayName = "FormFileInput";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/FormFileLabel.js
var Vi = [
	"bsPrefix",
	"bsCustomPrefix",
	"className",
	"htmlFor"
], Hi = /*#__PURE__*/ N.forwardRef(function(e, t) {
	var n = e.bsPrefix, i = e.bsCustomPrefix, a = e.className, o = e.htmlFor, s = A(e, Vi), l = (0, N.useContext)(Mi), u = l.controlId, d = l.custom ? [i, "custom-file-label"] : [n, "form-file-label"], f = d[0], p = d[1];
	return n = r(f, p), /*#__PURE__*/ N.createElement("label", c({}, s, {
		ref: t,
		htmlFor: o || u,
		className: (0, P.default)(a, n),
		"data-browse": s["data-browse"]
	}));
});
Hi.displayName = "FormFileLabel";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/FormFile.js
var Ui = [
	"id",
	"bsPrefix",
	"bsCustomPrefix",
	"disabled",
	"isValid",
	"isInvalid",
	"feedbackTooltip",
	"feedback",
	"className",
	"style",
	"label",
	"children",
	"custom",
	"lang",
	"data-browse",
	"as",
	"inputAs"
], Wi = /*#__PURE__*/ N.forwardRef(function(e, t) {
	var n = e.id, i = e.bsPrefix, a = e.bsCustomPrefix, o = e.disabled, s = o !== void 0 && o, l = e.isValid, u = l !== void 0 && l, d = e.isInvalid, f = d !== void 0 && d, p = e.feedbackTooltip, m = p !== void 0 && p, h = e.feedback, g = e.className, _ = e.style, v = e.label, y = e.children, b = e.custom, x = e.lang, S = e["data-browse"], C = e.as, w = C === void 0 ? "div" : C, T = e.inputAs, E = T === void 0 ? "input" : T, D = A(e, Ui), O = b ? [a, "custom"] : [i, "form-file"], k = O[0], j = O[1];
	i = r(k, j);
	var M = "file", F = (0, N.useContext)(Mi).controlId, I = (0, N.useMemo)(function() {
		return {
			controlId: n || F,
			custom: b
		};
	}, [
		F,
		b,
		n
	]), L = v != null && v !== !1 && !y, R = /*#__PURE__*/ N.createElement(Bi, c({}, D, {
		ref: t,
		isValid: u,
		isInvalid: f,
		disabled: s,
		as: E,
		lang: x
	}));
	return /*#__PURE__*/ N.createElement(Mi.Provider, { value: I }, /*#__PURE__*/ N.createElement(w, {
		style: _,
		className: (0, P.default)(g, i, b && "custom-" + M)
	}, y || /*#__PURE__*/ N.createElement(N.Fragment, null, b ? /*#__PURE__*/ N.createElement(N.Fragment, null, R, L && /*#__PURE__*/ N.createElement(Hi, { "data-browse": S }, v)) : /*#__PURE__*/ N.createElement(N.Fragment, null, L && /*#__PURE__*/ N.createElement(Hi, null, v), R), (u || f) && /*#__PURE__*/ N.createElement(ji, {
		type: u ? "valid" : "invalid",
		tooltip: m
	}, h))));
});
Wi.displayName = "FormFile", Wi.Input = Bi, Wi.Label = Hi;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/FormControl.js
var Gi = [
	"bsPrefix",
	"bsCustomPrefix",
	"type",
	"size",
	"htmlSize",
	"id",
	"className",
	"isValid",
	"isInvalid",
	"plaintext",
	"readOnly",
	"custom",
	"as"
], Ki = /*#__PURE__*/ N.forwardRef(function(e, t) {
	var n = e.bsPrefix, i = e.bsCustomPrefix, a = e.type, o = e.size, s = e.htmlSize, l = e.id, u = e.className, d = e.isValid, f = d !== void 0 && d, p = e.isInvalid, m = p !== void 0 && p, h = e.plaintext, g = e.readOnly, _ = e.custom, v = e.as, y = v === void 0 ? "input" : v, b = A(e, Gi), x = (0, N.useContext)(Mi).controlId, S = _ ? [i, "custom"] : [n, "form-control"], C = S[0], w = S[1];
	n = r(C, w);
	var T;
	if (h) {
		var E;
		T = (E = {}, E[n + "-plaintext"] = !0, E);
	} else if (a === "file") {
		var D;
		T = (D = {}, D[n + "-file"] = !0, D);
	} else if (a === "range") {
		var O;
		T = (O = {}, O[n + "-range"] = !0, O);
	} else if (y === "select" && _) {
		var k;
		T = (k = {}, k[n + "-select"] = !0, k[n + "-select-" + o] = o, k);
	} else {
		var j;
		T = (j = {}, j[n] = !0, j[n + "-" + o] = o, j);
	}
	return /*#__PURE__*/ N.createElement(y, c({}, b, {
		type: a,
		size: s,
		ref: t,
		readOnly: g,
		id: l || x,
		className: (0, P.default)(u, T, f && "is-valid", m && "is-invalid")
	}));
});
Ki.displayName = "FormControl";
var qi = Object.assign(Ki, { Feedback: ji }), Ji = [
	"bsPrefix",
	"className",
	"children",
	"controlId",
	"as"
], Yi = /*#__PURE__*/ N.forwardRef(function(e, t) {
	var n = e.bsPrefix, i = e.className, a = e.children, o = e.controlId, s = e.as, l = s === void 0 ? "div" : s, u = A(e, Ji);
	n = r(n, "form-group");
	var d = (0, N.useMemo)(function() {
		return { controlId: o };
	}, [o]);
	return /*#__PURE__*/ N.createElement(Mi.Provider, { value: d }, /*#__PURE__*/ N.createElement(l, c({}, u, {
		ref: t,
		className: (0, P.default)(i, n)
	}), a));
});
Yi.displayName = "FormGroup";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/FormLabel.js
var Xi = [
	"as",
	"bsPrefix",
	"column",
	"srOnly",
	"className",
	"htmlFor"
], Zi = {
	column: !1,
	srOnly: !1
}, Qi = /*#__PURE__*/ N.forwardRef(function(e, t) {
	var n = e.as, i = n === void 0 ? "label" : n, a = e.bsPrefix, o = e.column, s = e.srOnly, l = e.className, u = e.htmlFor, d = A(e, Xi), f = (0, N.useContext)(Mi).controlId;
	a = r(a, "form-label");
	var p = "col-form-label";
	typeof o == "string" && (p = p + " " + p + "-" + o);
	var m = (0, P.default)(l, a, s && "sr-only", o && p);
	return u ||= f, o ? /*#__PURE__*/ N.createElement(j, c({
		ref: t,
		as: "label",
		className: m,
		htmlFor: u
	}, d)) : /*#__PURE__*/ N.createElement(i, c({
		ref: t,
		className: m,
		htmlFor: u
	}, d));
});
Qi.displayName = "FormLabel", Qi.defaultProps = Zi;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/FormText.js
var $i = [
	"bsPrefix",
	"className",
	"as",
	"muted"
], ea = /*#__PURE__*/ N.forwardRef(function(e, t) {
	var n = e.bsPrefix, i = e.className, a = e.as, o = a === void 0 ? "small" : a, s = e.muted, l = A(e, $i);
	return n = r(n, "form-text"), /*#__PURE__*/ N.createElement(o, c({}, l, {
		ref: t,
		className: (0, P.default)(i, n, s && "text-muted")
	}));
});
ea.displayName = "FormText";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Switch.js
var ta = /*#__PURE__*/ N.forwardRef(function(e, t) {
	return /*#__PURE__*/ N.createElement(Ri, c({}, e, {
		ref: t,
		type: "switch"
	}));
});
ta.displayName = "Switch", ta.Input = Ri.Input, ta.Label = Ri.Label;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Form.js
var na = [
	"bsPrefix",
	"inline",
	"className",
	"validated",
	"as"
], ra = st("form-row"), ia = { inline: !1 }, aa = /*#__PURE__*/ N.forwardRef(function(e, t) {
	var n = e.bsPrefix, i = e.inline, a = e.className, o = e.validated, s = e.as, l = s === void 0 ? "form" : s, u = A(e, na);
	return n = r(n, "form"), /*#__PURE__*/ N.createElement(l, c({}, u, {
		ref: t,
		className: (0, P.default)(a, o && "was-validated", i && n + "-inline")
	}));
});
aa.displayName = "Form", aa.defaultProps = ia, aa.Row = ra, aa.Group = Yi, aa.Control = qi, aa.Check = Ri, aa.File = Wi, aa.Switch = ta, aa.Label = Qi, aa.Text = ea;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/InputGroup.js
var oa = [
	"bsPrefix",
	"size",
	"hasValidation",
	"className",
	"as"
], sa = st("input-group-append"), ca = st("input-group-prepend"), la = st("input-group-text", { Component: "span" }), ua = function(e) {
	return /*#__PURE__*/ N.createElement(la, null, /*#__PURE__*/ N.createElement("input", c({ type: "checkbox" }, e)));
}, da = function(e) {
	return /*#__PURE__*/ N.createElement(la, null, /*#__PURE__*/ N.createElement("input", c({ type: "radio" }, e)));
}, fa = /*#__PURE__*/ N.forwardRef(function(e, t) {
	var n = e.bsPrefix, i = e.size, a = e.hasValidation, o = e.className, s = e.as, l = s === void 0 ? "div" : s, u = A(e, oa);
	return n = r(n, "input-group"), /*#__PURE__*/ N.createElement(l, c({ ref: t }, u, { className: (0, P.default)(o, n, i && n + "-" + i, a && "has-validation") }));
});
fa.displayName = "InputGroup", fa.Text = la, fa.Radio = da, fa.Checkbox = ua, fa.Append = sa, fa.Prepend = ca;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/TabContext.js
var pa = /*#__PURE__*/ N.createContext(null), ma = [
	"as",
	"onSelect",
	"activeKey",
	"role",
	"onKeyDown"
], ha = function() {}, ga = /*#__PURE__*/ N.forwardRef(function(e, t) {
	var n = e.as, r = n === void 0 ? "ul" : n, i = e.onSelect, a = e.activeKey, o = e.role, s = e.onKeyDown, l = A(e, ma), u = Mt(), d = (0, N.useRef)(!1), f = (0, N.useContext)(ie), p = (0, N.useContext)(pa), m, h;
	p && (o ||= "tablist", a = p.activeKey, m = p.getControlledId, h = p.getControllerId);
	var g = (0, N.useRef)(null), _ = function(e) {
		var t = g.current;
		if (!t) return null;
		var n = At(t, "[data-rb-event-key]:not(.disabled)"), r = t.querySelector(".active");
		if (!r) return null;
		var i = n.indexOf(r);
		if (i === -1) return null;
		var a = i + e;
		return a >= n.length && (a = 0), a < 0 && (a = n.length - 1), n[a];
	}, v = function(e, t) {
		e != null && (i && i(e, t), f && f(e, t));
	}, y = function(e) {
		s && s(e);
		var t;
		switch (e.key) {
			case "ArrowLeft":
			case "ArrowUp":
				t = _(-1);
				break;
			case "ArrowRight":
			case "ArrowDown":
				t = _(1);
				break;
			default: return;
		}
		t && (e.preventDefault(), v(t.dataset.rbEventKey, e), d.current = !0, u());
	};
	(0, N.useEffect)(function() {
		if (g.current && d.current) {
			var e = g.current.querySelector("[data-rb-event-key].active");
			e && e.focus();
		}
		d.current = !1;
	});
	var b = di(t, g);
	return /*#__PURE__*/ N.createElement(ie.Provider, { value: v }, /*#__PURE__*/ N.createElement(ai.Provider, { value: {
		role: o,
		activeKey: ae(a),
		getControlledId: m || ha,
		getControllerId: h || ha
	} }, /*#__PURE__*/ N.createElement(r, c({}, l, {
		onKeyDown: y,
		ref: b,
		role: o
	}))));
}), _a = [
	"active",
	"className",
	"eventKey",
	"onSelect",
	"onClick",
	"as"
], va = { disabled: !1 }, ya = /*#__PURE__*/ N.forwardRef(function(e, t) {
	var n = e.active, r = e.className, i = e.eventKey, a = e.onSelect, o = e.onClick, s = e.as, l = A(e, _a), u = ae(i, l.href), d = (0, N.useContext)(ie), f = (0, N.useContext)(ai), p = n;
	if (f) {
		!l.role && f.role === "tablist" && (l.role = "tab");
		var m = f.getControllerId(u), h = f.getControlledId(u);
		l["data-rb-event-key"] = u, l.id = m || l.id, l["aria-controls"] = h || l["aria-controls"], p = n == null && u != null ? f.activeKey === u : n;
	}
	l.role === "tab" && (l.disabled && (l.tabIndex = -1, l["aria-disabled"] = !0), l["aria-selected"] = p);
	var g = Ke(function(e) {
		o && o(e), u != null && (a && a(u, e), d && d(u, e));
	});
	return /*#__PURE__*/ N.createElement(s, c({}, l, {
		ref: t,
		onClick: g,
		className: (0, P.default)(r, p && "active")
	}));
});
ya.defaultProps = va;
// node_modules/.pnpm/react-overlays@5.2.1_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-overlays/esm/useWaitForDOMRef.js
var ba = function(e) {
	var t;
	return typeof document > "u" ? null : e == null ? oe().body : (typeof e == "function" && (e = e()), e && "current" in e && (e = e.current), (t = e) != null && t.nodeType && e || null);
};
function xa(e, t) {
	var n = (0, N.useState)(function() {
		return ba(e);
	}), r = n[0], i = n[1];
	if (!r) {
		var a = ba(e);
		a && i(a);
	}
	return (0, N.useEffect)(function() {
		t && r && t(r);
	}, [t, r]), (0, N.useEffect)(function() {
		var t = ba(e);
		t !== r && i(t);
	}, [e, r]), r;
}
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/NavItem.js
var Sa = [
	"bsPrefix",
	"className",
	"children",
	"as"
], Ca = /*#__PURE__*/ N.forwardRef(function(e, t) {
	var n = e.bsPrefix, i = e.className, a = e.children, o = e.as, s = o === void 0 ? "div" : o, l = A(e, Sa);
	return n = r(n, "nav-item"), /*#__PURE__*/ N.createElement(s, c({}, l, {
		ref: t,
		className: (0, P.default)(i, n)
	}), a);
});
Ca.displayName = "NavItem";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/NavLink.js
var wa = [
	"bsPrefix",
	"disabled",
	"className",
	"href",
	"eventKey",
	"onSelect",
	"as"
], Ta = {
	disabled: !1,
	as: ut
}, Ea = /*#__PURE__*/ N.forwardRef(function(e, t) {
	var n = e.bsPrefix, i = e.disabled, a = e.className, o = e.href, s = e.eventKey, l = e.onSelect, u = e.as, d = A(e, wa);
	return n = r(n, "nav-link"), /*#__PURE__*/ N.createElement(ya, c({}, d, {
		href: o,
		ref: t,
		eventKey: s,
		as: u,
		disabled: i,
		onSelect: l,
		className: (0, P.default)(a, n, i && "disabled")
	}));
});
Ea.displayName = "NavLink", Ea.defaultProps = Ta;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Nav.js
var Da = [
	"as",
	"bsPrefix",
	"variant",
	"fill",
	"justify",
	"navbar",
	"navbarScroll",
	"className",
	"children",
	"activeKey"
], Oa = {
	justify: !1,
	fill: !1
}, ka = /*#__PURE__*/ N.forwardRef(function(e, t) {
	var n, i = z(e, { activeKey: "onSelect" }), a = i.as, o = a === void 0 ? "div" : a, s = i.bsPrefix, l = i.variant, u = i.fill, d = i.justify, f = i.navbar, p = i.navbarScroll, m = i.className, h = i.children, g = i.activeKey, _ = A(i, Da), v = r(s, "nav"), y, b, x = !1, S = (0, N.useContext)(fi), C = (0, N.useContext)(bt);
	return S ? (y = S.bsPrefix, x = f ?? !0) : C && (b = C.cardHeaderBsPrefix), /*#__PURE__*/ N.createElement(ga, c({
		as: o,
		ref: t,
		activeKey: g,
		className: (0, P.default)(m, (n = {}, n[v] = !x, n[y + "-nav"] = x, n[y + "-nav-scroll"] = x && p, n[b + "-" + l] = !!b, n[v + "-" + l] = !!l, n[v + "-fill"] = u, n[v + "-justified"] = d, n))
	}, _), h);
});
ka.displayName = "Nav", ka.defaultProps = Oa, ka.Item = Ca, ka.Link = Ea;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/NavDropdown.js
var Aa = [
	"id",
	"title",
	"children",
	"bsPrefix",
	"className",
	"rootCloseEvent",
	"menuRole",
	"disabled",
	"active",
	"renderMenuOnMount"
], ja = /*#__PURE__*/ N.forwardRef(function(e, t) {
	var n = e.id, i = e.title, a = e.children, o = e.bsPrefix, s = e.className, l = e.rootCloseEvent, u = e.menuRole, d = e.disabled, f = e.active, p = e.renderMenuOnMount, m = A(e, Aa), h = r(void 0, "nav-item");
	return /*#__PURE__*/ N.createElement(H, c({ ref: t }, m, { className: (0, P.default)(s, h) }), /*#__PURE__*/ N.createElement(H.Toggle, {
		id: n,
		eventKey: null,
		active: f,
		disabled: d,
		childBsPrefix: o,
		as: Ea
	}, i), /*#__PURE__*/ N.createElement(H.Menu, {
		role: u,
		renderOnMount: p,
		rootCloseEvent: l
	}, a));
});
ja.displayName = "NavDropdown", ja.Item = H.Item, ja.ItemText = H.ItemText, ja.Divider = H.Divider, ja.Header = H.Header;
// node_modules/.pnpm/react-overlays@5.2.1_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-overlays/esm/Overlay.js
var Ma = /*#__PURE__*/ N.forwardRef(function(e, t) {
	var n = e.flip, r = e.offset, i = e.placement, a = e.containerPadding, o = a === void 0 ? 5 : a, s = e.popperConfig, l = s === void 0 ? {} : s, u = e.transition, d = It(), f = d[0], p = d[1], m = It(), h = m[0], g = m[1], _ = di(p, t), v = xa(e.container), y = xa(e.target), b = (0, N.useState)(!e.show), x = b[0], S = b[1], C = Nr(y, f, Kr({
		placement: i,
		enableEvents: !!e.show,
		containerPadding: o || 5,
		flip: n,
		offset: r,
		arrowElement: h,
		popperConfig: l
	})), w = C.styles, T = C.attributes, E = A(C, ["styles", "attributes"]);
	e.show ? x && S(!1) : !e.transition && !x && S(!0);
	var D = function() {
		S(!0), e.onExited && e.onExited.apply(e, arguments);
	}, O = e.show || u && !x;
	if (Ur(f, e.onHide, {
		disabled: !e.rootClose || e.rootCloseDisabled,
		clickTrigger: e.rootCloseEvent
	}), !O) return null;
	var k = e.children(c({}, E, {
		show: !!e.show,
		props: c({}, T.popper, {
			style: w.popper,
			ref: _
		}),
		arrowProps: c({}, T.arrow, {
			style: w.arrow,
			ref: g
		})
	}));
	if (u) {
		var j = e.onExit, M = e.onExiting, P = e.onEnter, F = e.onEntering, I = e.onEntered;
		k = /*#__PURE__*/ N.createElement(u, {
			in: e.show,
			appear: !0,
			onExit: j,
			onExiting: M,
			onExited: D,
			onEnter: P,
			onEntering: F,
			onEntered: I
		}, k);
	}
	return v ? /*#__PURE__*/ ye.createPortal(k, v) : null;
});
Ma.displayName = "Overlay", Ma.propTypes = {
	show: B.default.bool,
	placement: B.default.oneOf(Yt),
	target: B.default.any,
	container: B.default.any,
	flip: B.default.bool,
	children: B.default.func.isRequired,
	containerPadding: B.default.number,
	popperConfig: B.default.object,
	rootClose: B.default.bool,
	rootCloseEvent: B.default.oneOf(["click", "mousedown"]),
	rootCloseDisabled: B.default.bool,
	onHide: function(e) {
		var t = [...arguments].slice(1);
		if (e.rootClose) {
			var n;
			return (n = B.default.func).isRequired.apply(n, [e].concat(t));
		}
		return B.default.func.apply(B.default, [e].concat(t));
	},
	transition: B.default.elementType,
	onEnter: B.default.func,
	onEntering: B.default.func,
	onEntered: B.default.func,
	onExit: B.default.func,
	onExiting: B.default.func,
	onExited: B.default.func
};
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Overlay.js
var Na = [
	"children",
	"transition",
	"popperConfig"
], Pa = [
	"props",
	"arrowProps",
	"show",
	"update",
	"forceUpdate",
	"placement",
	"state"
], Fa = {
	transition: Ze,
	rootClose: !1,
	show: !1,
	placement: "top"
};
function Ia(e, t) {
	var n = e.ref, r = t.ref;
	e.ref = n.__wrapped ||= function(e) {
		return n(Ir(e));
	}, t.ref = r.__wrapped ||= function(e) {
		return r(Ir(e));
	};
}
function La(e) {
	var t = e.children, n = e.transition, r = e.popperConfig, i = r === void 0 ? {} : r, a = A(e, Na), o = (0, N.useRef)({}), s = gi(), l = s[0], u = s[1], d = n === !0 ? Ze : n || null;
	return /*#__PURE__*/ N.createElement(Ma, c({}, a, {
		ref: l,
		popperConfig: c({}, i, { modifiers: u.concat(i.modifiers || []) }),
		transition: d
	}), function(e) {
		var r = e.props, i = e.arrowProps, a = e.show, s = e.update;
		e.forceUpdate;
		var l = e.placement, u = e.state, d = A(e, Pa);
		Ia(r, i);
		var f = Object.assign(o.current, {
			state: u,
			scheduleUpdate: s,
			placement: l,
			outOfBoundaries: u?.modifiersData.hide?.isReferenceHidden || !1
		});
		return typeof t == "function" ? t(c({}, d, r, {
			placement: l,
			show: a
		}, !n && a && { className: "show" }, {
			popper: f,
			arrowProps: i
		})) : /*#__PURE__*/ N.cloneElement(t, c({}, d, r, {
			placement: l,
			arrowProps: i,
			popper: f,
			className: (0, P.default)(t.props.className, !n && a && "show"),
			style: c({}, t.props.style, r.style)
		}));
	});
}
La.defaultProps = Fa;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/OverlayTrigger.js
var Ra = [
	"trigger",
	"overlay",
	"children",
	"popperConfig",
	"show",
	"defaultShow",
	"onToggle",
	"delay",
	"placement",
	"flip"
], za = /*#__PURE__*/ function(e) {
	re(t, e);
	function t() {
		return e.apply(this, arguments) || this;
	}
	var n = t.prototype;
	return n.render = function() {
		return this.props.children;
	}, t;
}(N.Component);
function Ba(e) {
	return e && typeof e == "object" ? e : {
		show: e,
		hide: e
	};
}
function Va(e, t, n) {
	var r = t[0], i = r.currentTarget, a = r.relatedTarget || r.nativeEvent[n];
	a && a === i || Pr(i, a) || e.apply(void 0, t);
}
var Ha = {
	defaultShow: !1,
	trigger: ["hover", "focus"]
};
function Ua(e) {
	var t = e.trigger, n = e.overlay, r = e.children, i = e.popperConfig, a = i === void 0 ? {} : i, o = e.show, s = e.defaultShow, l = s !== void 0 && s, u = e.onToggle, d = e.delay, f = e.placement, p = e.flip, m = p === void 0 ? f && f.indexOf("auto") !== -1 : p, h = A(e, Ra), g = (0, N.useRef)(null), _ = Et(), v = (0, N.useRef)(""), y = te(o, l, u), b = y[0], x = y[1], S = Ba(d), C = typeof r == "function" ? {} : N.Children.only(r).props, w = C.onFocus, T = C.onBlur, E = C.onClick, D = (0, N.useCallback)(function() {
		return Ir(g.current);
	}, []), O = (0, N.useCallback)(function() {
		_.clear(), v.current = "show", S.show ? _.set(function() {
			v.current === "show" && x(!0);
		}, S.show) : x(!0);
	}, [
		S.show,
		x,
		_
	]), k = (0, N.useCallback)(function() {
		_.clear(), v.current = "hide", S.hide ? _.set(function() {
			v.current === "hide" && x(!1);
		}, S.hide) : x(!1);
	}, [
		S.hide,
		x,
		_
	]), j = (0, N.useCallback)(function() {
		O();
		var e = [...arguments];
		w?.apply(void 0, e);
	}, [O, w]), M = (0, N.useCallback)(function() {
		k();
		var e = [...arguments];
		T?.apply(void 0, e);
	}, [k, T]), P = (0, N.useCallback)(function() {
		x(!b), E && E.apply(void 0, arguments);
	}, [
		E,
		x,
		b
	]), F = (0, N.useCallback)(function() {
		Va(O, [...arguments], "fromElement");
	}, [O]), I = (0, N.useCallback)(function() {
		Va(k, [...arguments], "toElement");
	}, [k]), L = t == null ? [] : [].concat(t), R = {};
	return L.indexOf("click") !== -1 && (R.onClick = P), L.indexOf("focus") !== -1 && (R.onFocus = j, R.onBlur = M), L.indexOf("hover") !== -1 && (R.onMouseOver = F, R.onMouseOut = I), /*#__PURE__*/ N.createElement(N.Fragment, null, typeof r == "function" ? r(c({}, R, { ref: g })) : /*#__PURE__*/ N.createElement(za, { ref: g }, /*#__PURE__*/ (0, N.cloneElement)(r, R)), /*#__PURE__*/ N.createElement(La, c({}, h, {
		show: b,
		onHide: k,
		flip: m,
		placement: f,
		popperConfig: a,
		target: D
	}), n));
}
Ua.defaultProps = Ha;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Spinner.js
var Wa = [
	"bsPrefix",
	"variant",
	"animation",
	"size",
	"children",
	"as",
	"className"
], Ga = /*#__PURE__*/ N.forwardRef(function(e, t) {
	var n = e.bsPrefix, i = e.variant, a = e.animation, o = e.size, s = e.children, l = e.as, u = l === void 0 ? "div" : l, d = e.className, f = A(e, Wa);
	n = r(n, "spinner");
	var p = n + "-" + a;
	return /*#__PURE__*/ N.createElement(u, c({ ref: t }, f, { className: (0, P.default)(d, p, o && p + "-" + o, i && "text-" + i) }), s);
});
Ga.displayName = "Spinner";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Tooltip.js
var Ka = [
	"bsPrefix",
	"placement",
	"className",
	"style",
	"children",
	"arrowProps",
	"popper",
	"show"
], qa = { placement: "right" }, Ja = /*#__PURE__*/ N.forwardRef(function(e, t) {
	var n = e.bsPrefix, i = e.placement, a = e.className, o = e.style, s = e.children, l = e.arrowProps;
	e.popper, e.show;
	var u = A(e, Ka);
	n = r(n, "tooltip");
	var d = (i?.split("-") || [])[0];
	return /*#__PURE__*/ N.createElement("div", c({
		ref: t,
		style: o,
		role: "tooltip",
		"x-placement": d,
		className: (0, P.default)(a, n, "bs-tooltip-" + d)
	}, u), /*#__PURE__*/ N.createElement("div", c({ className: "arrow" }, l)), /*#__PURE__*/ N.createElement("div", { className: n + "-inner" }, s));
});
Ja.defaultProps = qa, Ja.displayName = "Tooltip";
// node_modules/.pnpm/react-intl@6.8.9_react@18.3.1_typescript@5.9.3/node_modules/react-intl/lib/src/components/useIntl.js
function Ya() {
	var e = N.useContext(x);
	return g(e), e;
}
// node_modules/.pnpm/react-intl@6.8.9_react@18.3.1_typescript@5.9.3/node_modules/react-intl/lib/src/components/createFormattedComponent.js
var Xa;
(function(e) {
	e.formatDate = "FormattedDate", e.formatTime = "FormattedTime", e.formatNumber = "FormattedNumber", e.formatList = "FormattedList", e.formatDisplayName = "FormattedDisplayName";
})(Xa ||= {});
var Za;
(function(e) {
	e.formatDate = "FormattedDateParts", e.formatTime = "FormattedTimeParts", e.formatNumber = "FormattedNumberParts", e.formatList = "FormattedListParts";
})(Za ||= {});
function Qa(e) {
	var t = function(t) {
		var n = Ya(), r = t.value, i = t.children, a = k(t, ["value", "children"]), o = typeof r == "string" ? new Date(r || 0) : r;
		return i(e === "formatDate" ? n.formatDateToParts(o, a) : n.formatTimeToParts(o, a));
	};
	return t.displayName = Za[e], t;
}
function $a(e) {
	var t = function(t) {
		var n = Ya(), r = t.value, i = t.children, a = k(t, ["value", "children"]), o = n[e](r, a);
		if (typeof i == "function") return i(o);
		var s = n.textComponent || N.Fragment;
		return N.createElement(s, null, o);
	};
	return t.displayName = Xa[e], t;
}
// node_modules/.pnpm/react-intl@6.8.9_react@18.3.1_typescript@5.9.3/node_modules/react-intl/lib/src/components/message.js
function eo(e, t) {
	var n = e.values, r = k(e, ["values"]), i = t.values, a = k(t, ["values"]);
	return h(i, n) && h(r, a);
}
function to(e) {
	var t = Ya(), n = t.formatMessage, r = t.textComponent, i = r === void 0 ? N.Fragment : r, a = e.id, o = e.description, s = e.defaultMessage, c = e.values, l = e.children, u = e.tagName, d = u === void 0 ? i : u, f = e.ignoreTag, p = n({
		id: a,
		description: o,
		defaultMessage: s
	}, c, { ignoreTag: f });
	return typeof l == "function" ? l(Array.isArray(p) ? p : [p]) : d ? N.createElement(d, null, N.Children.toArray(p)) : N.createElement(N.Fragment, null, p);
}
to.displayName = "FormattedMessage";
var no = N.memo(to, eo);
no.displayName = "MemoizedFormattedMessage";
// node_modules/.pnpm/react-intl@6.8.9_react@18.3.1_typescript@5.9.3/node_modules/react-intl/lib/index.js
function ro(e) {
	return e;
}
$a("formatDate"), $a("formatTime"), $a("formatNumber"), $a("formatList"), $a("formatDisplayName"), Qa("formatDate"), Qa("formatTime");
// node_modules/.pnpm/css-mediaquery@0.1.2/node_modules/css-mediaquery/index.js
var io = /* @__PURE__ */ t(((e) => {
	e.match = o, e.parse = s;
	var t = /(?:(only|not)?\s*([^\s\(\)]+)(?:\s*and)?\s*)?(.+)?/i, n = /\(\s*([^\s\:\)]+)\s*(?:\:\s*([^\s\)]+))?\s*\)/, r = /^(?:(min|max)-)?(.+)/, i = /(em|rem|px|cm|mm|in|pt|pc)?$/, a = /(dpi|dpcm|dppx)?$/;
	function o(e, t) {
		return s(e).some(function(e) {
			var n = e.inverse, r = e.type === "all" || t.type === e.type;
			if (r && n || !(r || n)) return !1;
			var i = e.expressions.every(function(e) {
				var n = e.feature, r = e.modifier, i = e.value, a = t[n];
				if (!a) return !1;
				switch (n) {
					case "orientation":
					case "scan": return a.toLowerCase() === i.toLowerCase();
					case "width":
					case "height":
					case "device-width":
					case "device-height":
						i = u(i), a = u(a);
						break;
					case "resolution":
						i = l(i), a = l(a);
						break;
					case "aspect-ratio":
					case "device-aspect-ratio":
					case "device-pixel-ratio":
						i = c(i), a = c(a);
						break;
					case "grid":
					case "color":
					case "color-index":
					case "monochrome": i = parseInt(i, 10) || 1, a = parseInt(a, 10) || 0;
				}
				switch (r) {
					case "min": return a >= i;
					case "max": return a <= i;
					default: return a === i;
				}
			});
			return i && !n || !i && n;
		});
	}
	function s(e) {
		return e.split(",").map(function(e) {
			e = e.trim();
			var i = e.match(t), a = i[1], o = i[2], s = i[3] || "", c = {};
			return c.inverse = !!a && a.toLowerCase() === "not", c.type = o ? o.toLowerCase() : "all", s = s.match(/\([^\)]+\)/g) || [], c.expressions = s.map(function(e) {
				var t = e.match(n), i = t[1].toLowerCase().match(r);
				return {
					modifier: i[1],
					feature: i[2],
					value: t[2]
				};
			}), c;
		});
	}
	function c(e) {
		var t = Number(e), n;
		return t ||= (n = e.match(/^(\d+)\s*\/\s*(\d+)$/), n[1] / n[2]), t;
	}
	function l(e) {
		var t = parseFloat(e);
		switch (String(e).match(a)[1]) {
			case "dpcm": return t / 2.54;
			case "dppx": return t * 96;
			default: return t;
		}
	}
	function u(e) {
		var t = parseFloat(e);
		switch (String(e).match(i)[1]) {
			case "em": return t * 16;
			case "rem": return t * 16;
			case "cm": return t * 96 / 2.54;
			case "mm": return t * 96 / 2.54 / 10;
			case "in": return t * 96;
			case "pt": return t * 72;
			case "pc": return t * 72 / 12;
			default: return t;
		}
	}
})), ao = /* @__PURE__ */ t(((e, t) => {
	var n = io().match, r = typeof window < "u" ? window.matchMedia : null;
	function i(e, t, i) {
		var a = this, o;
		r && !i && (o = r.call(window, e)), o ? (this.matches = o.matches, this.media = o.media, o.addListener(l)) : (this.matches = n(e, t), this.media = e), this.addListener = s, this.removeListener = c, this.dispose = u;
		function s(e) {
			o && o.addListener(e);
		}
		function c(e) {
			o && o.removeListener(e);
		}
		function l(e) {
			a.matches = e.matches, a.media = e.media;
		}
		function u() {
			o && o.removeListener(l);
		}
	}
	function a(e, t, n) {
		return new i(e, t, n);
	}
	t.exports = a;
})), oo = /[A-Z]/g, so = /^ms-/, co = {};
function lo(e) {
	return "-" + e.toLowerCase();
}
function uo(e) {
	if (co.hasOwnProperty(e)) return co[e];
	var t = e.replace(oo, lo);
	return co[e] = so.test(t) ? "-" + t : t;
}
// node_modules/.pnpm/shallow-equal@3.1.0/node_modules/shallow-equal/dist/index.modern.mjs
function fo(e, t) {
	if (e === t) return !0;
	if (!e || !t) return !1;
	let n = Object.keys(e), r = Object.keys(t), i = n.length;
	if (r.length !== i) return !1;
	for (let r = 0; r < i; r++) {
		let i = n[r];
		if (e[i] !== t[i] || !Object.prototype.hasOwnProperty.call(t, i)) return !1;
	}
	return !0;
}
// node_modules/.pnpm/react-responsive@10.0.1_react@18.3.1/node_modules/react-responsive/dist/esm/index.js
var po = /* @__PURE__ */ e(ao()), U = B.default.oneOfType([B.default.string, B.default.number]), mo = {
	all: B.default.bool,
	grid: B.default.bool,
	aural: B.default.bool,
	braille: B.default.bool,
	handheld: B.default.bool,
	print: B.default.bool,
	projection: B.default.bool,
	screen: B.default.bool,
	tty: B.default.bool,
	tv: B.default.bool,
	embossed: B.default.bool
}, ho = {
	orientation: B.default.oneOf(["portrait", "landscape"]),
	scan: B.default.oneOf(["progressive", "interlace"]),
	aspectRatio: B.default.string,
	deviceAspectRatio: B.default.string,
	height: U,
	deviceHeight: U,
	width: U,
	deviceWidth: U,
	color: B.default.bool,
	colorIndex: B.default.bool,
	monochrome: B.default.bool,
	resolution: U,
	type: Object.keys(mo)
}, { type: go, ..._o } = ho, vo = {
	minAspectRatio: B.default.string,
	maxAspectRatio: B.default.string,
	minDeviceAspectRatio: B.default.string,
	maxDeviceAspectRatio: B.default.string,
	minHeight: U,
	maxHeight: U,
	minDeviceHeight: U,
	maxDeviceHeight: U,
	minWidth: U,
	maxWidth: U,
	minDeviceWidth: U,
	maxDeviceWidth: U,
	minColor: B.default.number,
	maxColor: B.default.number,
	minColorIndex: B.default.number,
	maxColorIndex: B.default.number,
	minMonochrome: B.default.number,
	maxMonochrome: B.default.number,
	minResolution: U,
	maxResolution: U,
	..._o
}, yo = {
	all: {
		...mo,
		...vo
	},
	types: mo,
	matchers: ho,
	features: vo
}, bo = (e) => `not ${e}`, xo = (e, t) => {
	let n = uo(e);
	return typeof t == "number" && (t = `${t}px`), t === !0 ? n : t === !1 ? bo(n) : `(${n}: ${t})`;
}, So = (e) => e.join(" and "), Co = (e) => {
	let t = [];
	return Object.keys(yo.all).forEach((n) => {
		let r = e[n];
		r != null && t.push(xo(n, r));
	}), So(t);
}, wo = (0, N.createContext)(void 0), To = (e) => e.query || Co(e), Eo = (e) => {
	if (e) return Object.keys(e).reduce((t, n) => (t[uo(n)] = e[n], t), {});
}, Do = () => {
	let e = (0, N.useRef)(!1);
	return (0, N.useEffect)(() => {
		e.current = !0;
	}, []), e.current;
}, Oo = (e) => {
	let t = (0, N.useContext)(wo), n = () => Eo(e) || Eo(t), [r, i] = (0, N.useState)(n);
	return (0, N.useEffect)(() => {
		let e = n();
		fo(r, e) || i(e);
	}, [e, t]), r;
}, ko = (e) => {
	let t = () => To(e), [n, r] = (0, N.useState)(t);
	return (0, N.useEffect)(() => {
		let e = t();
		n !== e && r(e);
	}, [e]), n;
}, Ao = (e, t) => {
	let n = () => (0, po.default)(e, t || {}, !!t), [r, i] = (0, N.useState)(n), a = Do();
	return (0, N.useEffect)(() => {
		if (a) {
			let e = n();
			return i(e), () => {
				e && e.dispose();
			};
		}
	}, [e, t]), r;
}, jo = (e) => {
	let [t, n] = (0, N.useState)(e.matches);
	return (0, N.useEffect)(() => {
		let t = (e) => {
			n(e.matches);
		};
		return e.addListener(t), n(e.matches), () => {
			e.removeListener(t);
		};
	}, [e]), t;
}, Mo = (e, t, n) => {
	let r = Oo(t), i = ko(e);
	if (!i) throw Error("Invalid or missing MediaQuery!");
	let a = Ao(i, r), o = jo(a), s = Do();
	return (0, N.useEffect)(() => {
		s && n && n(o);
	}, [o]), (0, N.useEffect)(() => () => {
		a && a.dispose();
	}, []), o;
}, No = 0, Po = (e = "id") => (No += 1, `${e}${No}`);
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Icon/index.js
function W({ src: e, id: t, className: n, hidden: r = !0, screenReaderText: i, svgAttrs: a = {}, size: o, ...s }) {
	if (e) {
		let r = a["aria-label"] || a["aria-labelledby"], c = { ...a };
		return r || (c["aria-label"] = void 0, c["aria-hidden"] = !0), /*#__PURE__*/ N.createElement("span", {
			className: (0, P.default)("pgn__icon", { [`pgn__icon__${o}`]: !!o }, n),
			id: t,
			...s
		}, /*#__PURE__*/ N.createElement(e, {
			role: "img",
			focusable: !1,
			...c
		}), i && /*#__PURE__*/ N.createElement("span", { className: "sr-only" }, i));
	}
	return /*#__PURE__*/ N.createElement(N.Fragment, null, /*#__PURE__*/ N.createElement("span", {
		id: t || Po("Icon"),
		className: n,
		"aria-hidden": r
	}), i && /*#__PURE__*/ N.createElement("span", { className: "sr-only" }, i));
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/utils/breakpoints.js
var { sm: Fo, md: Io, lg: Lo, xl: Ro, xxl: zo } = {
	xs: "0",
	sm: "576px",
	md: "768px",
	lg: "992px",
	xl: "1200px",
	xxl: "1400px"
}, Bo = {
	extraSmall: { maxWidth: parseFloat(Fo) || 575.98 },
	small: {
		minWidth: parseFloat(Fo) || 576,
		maxWidth: parseFloat(Io) || 767.98
	},
	medium: {
		minWidth: parseFloat(Io) || 768,
		maxWidth: parseFloat(Lo) || 991.98
	},
	large: {
		minWidth: parseFloat(Lo) || 992,
		maxWidth: parseFloat(Ro) || 1199.98
	},
	extraLarge: {
		minWidth: parseFloat(Ro) || 1200,
		maxWidth: parseFloat(zo) || 1399.98
	},
	extraExtraLarge: { minWidth: parseFloat(zo) || 1400 }
}, Vo = Object.freeze({
	xs: "extraSmall",
	sm: "small",
	md: "medium",
	lg: "large",
	xl: "extraLarge",
	xxl: "extraExtraLarge"
}), Ho = /*#__PURE__*/ N.forwardRef(({ children: e, iconAfter: t, iconBefore: n, size: r, ...i }, a) => /*#__PURE__*/ N.createElement(yt, {
	size: r,
	...i,
	className: (0, P.default)(i.className),
	ref: a
}, n && /*#__PURE__*/ N.createElement(W, {
	className: "btn-icon-before",
	size: r,
	src: n
}), e, t && /*#__PURE__*/ N.createElement(W, {
	className: "btn-icon-after",
	size: r,
	src: t
}))), Uo = /*#__PURE__*/ (0, N.forwardRef)(({ children: e, icon: t, actions: n, dismissible: r = !1, onClose: i = () => {}, closeLabel: a, stacked: o = !1, show: s = !0, ...c }, l) => {
	let [u, d] = (0, N.useState)(o), f = Mo({ maxWidth: Bo.extraSmall.maxWidth });
	(0, N.useEffect)(() => {
		d(f ? !0 : o);
	}, [f, o]);
	let p = (0, N.useCallback)((e) => {
		let t = {
			size: "sm",
			key: e.props.children
		};
		return /*#__PURE__*/ (0, N.cloneElement)(e, t);
	}, []);
	return /*#__PURE__*/ N.createElement(gt, {
		...c,
		className: (0, P.default)("alert-content", c.className),
		show: s,
		ref: l
	}, t && /*#__PURE__*/ N.createElement(W, {
		src: t,
		className: "alert-icon"
	}), /*#__PURE__*/ N.createElement("div", { className: (0, P.default)({
		"pgn__alert-message-wrapper": !u,
		"pgn__alert-message-wrapper-stacked": u
	}) }, /*#__PURE__*/ N.createElement("div", { className: "alert-message-content" }, e), (r || n && n.length > 0) && /*#__PURE__*/ N.createElement(F, { className: "pgn__alert-actions" }, /*#__PURE__*/ N.createElement(F.Spacer, null), r && /*#__PURE__*/ N.createElement(Ho, {
		size: "sm",
		variant: "tertiary",
		onClick: i
	}, a || /*#__PURE__*/ N.createElement(no, {
		id: "pgn.Alert.closeLabel",
		defaultMessage: "Dismiss",
		description: "Label of a close button on Alert component"
	})), n && n.map(p))));
}), Wo = nt("h4");
Wo.displayName = "DivStyledAsH4";
function Go({ as: e = Wo, bsPrefix: t = "alert-heading", ...n }) {
	return /*#__PURE__*/ N.createElement(gt.Heading, {
		as: e,
		bsPrefix: t,
		...n
	});
}
function Ko({ as: e = "a", bsPrefix: t = "alert-link", ...n }) {
	return /*#__PURE__*/ N.createElement(gt.Link, {
		as: e,
		bsPrefix: t,
		...n
	});
}
Uo.Heading = Go, Uo.Link = Ko;
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/icons/es5/Cancel.js
var qo = (e) => /*#__PURE__*/ N.createElement("svg", {
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...e
}, /*#__PURE__*/ N.createElement("path", {
	d: "M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2Zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59Z",
	fill: "currentColor"
})), Jo = (e) => /*#__PURE__*/ N.createElement("svg", {
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...e
}, /*#__PURE__*/ N.createElement("path", {
	d: "M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2Z",
	fill: "currentColor"
})), Yo = (e) => /*#__PURE__*/ N.createElement("svg", {
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...e
}, /*#__PURE__*/ N.createElement("path", {
	d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9Z",
	fill: "currentColor"
})), Xo = (e) => /*#__PURE__*/ N.createElement("svg", {
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...e
}, /*#__PURE__*/ N.createElement("path", {
	d: "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41Z",
	fill: "currentColor"
})), Zo = (e) => /*#__PURE__*/ N.createElement("svg", {
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...e
}, /*#__PURE__*/ N.createElement("path", {
	d: "m14.06 9.02.92.92L5.92 19H5v-.92l9.06-9.06ZM17.66 3c-.25 0-.51.1-.7.29l-1.83 1.83 3.75 3.75 1.83-1.83a.996.996 0 0 0 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29Zm-3.6 3.19L3 17.25V21h3.75L17.81 9.94l-3.75-3.75Z",
	fill: "currentColor"
})), Qo = (e) => /*#__PURE__*/ N.createElement("svg", {
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...e
}, /*#__PURE__*/ N.createElement("path", {
	d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Zm1 15h-2v-2h2v2Zm0-4h-2V7h2v6Z",
	fill: "currentColor"
})), $o = (e) => /*#__PURE__*/ N.createElement("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	...e
}, /*#__PURE__*/ N.createElement("path", {
	d: "M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z",
	fill: "currentColor"
})), es = (e) => /*#__PURE__*/ N.createElement("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	...e
}, /*#__PURE__*/ N.createElement("path", {
	d: "M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6 1.41 1.41z",
	fill: "currentColor"
})), ts = (e) => /*#__PURE__*/ N.createElement("svg", {
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...e
}, /*#__PURE__*/ N.createElement("path", {
	d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8Z",
	fill: "currentColor"
})), ns = (e) => /*#__PURE__*/ N.createElement("svg", {
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...e
}, /*#__PURE__*/ N.createElement("path", {
	xmlns: "http://www.w3.org/2000/svg",
	d: "M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z",
	fill: "currentColor"
})), rs = /*#__PURE__*/ N.forwardRef(({ variant: e = "primary", className: t, children: n = null, disabled: r = !1, expandable: i = !1, ...a }, o) => /*#__PURE__*/ N.createElement("div", {
	ref: o,
	className: (0, P.default)("pgn__bubble", `pgn__bubble-${e}`, t, {
		disabled: r,
		expandable: i
	}),
	...a
}, n));
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Overlay/index.js
function is({ defaultShow: e = !1, popperConfig: t = {}, trigger: n = ["hover", "focus"], ...r }) {
	return /*#__PURE__*/ N.createElement(Ua, {
		defaultShow: e,
		popperConfig: t,
		trigger: n,
		...r
	}, r.children);
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Tooltip/index.js
var as = /*#__PURE__*/ N.forwardRef(({ children: e, variant: t, placement: n = "right", bsPrefix: r = "tooltip", ...i }, a) => /*#__PURE__*/ N.createElement(Ja, {
	...i,
	placement: n,
	bsPrefix: r,
	className: (0, P.default)({ "tooltip-light": t === "light" }, i.className),
	ref: a
}, e)), os = /*#__PURE__*/ N.forwardRef(({ className: e, alt: t, invertColors: n = !1, icon: r, src: i, iconClassNames: a, onClick: o = () => {}, size: s = "md", variant: c = "primary", iconAs: l = W, isActive: u = !1, children: d, ...f }, p) => {
	let m = n ? "inverse-" : "", h = u ? `${c}-` : "", g = l;
	return /*#__PURE__*/ N.createElement("button", {
		"aria-label": t,
		className: (0, P.default)("btn-icon", `btn-icon-${m}${c}`, `btn-icon-${s}`, { [`btn-icon-${m}${h}active`]: u }, e),
		onClick: o,
		type: "button",
		ref: p,
		...f
	}, /*#__PURE__*/ N.createElement("span", { className: "btn-icon__icon-container" }, g && /*#__PURE__*/ N.createElement(g, {
		className: (0, P.default)("btn-icon__icon", a),
		icon: r,
		src: i
	})));
});
function ss({ tooltipPlacement: e = "top", tooltipContent: t, ...n }) {
	let r = n.invertColors ? "inverse-" : "";
	return /*#__PURE__*/ N.createElement(is, {
		placement: e,
		overlay: /*#__PURE__*/ N.createElement(as, {
			id: `iconbutton-tooltip-${e}`,
			variant: r ? "light" : void 0
		}, t)
	}, /*#__PURE__*/ N.createElement(os, { ...n }));
}
os.IconButtonWithTooltip = ss;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/core/utils.js
function cs(e) {
	return typeof e == "string" || e instanceof String;
}
function ls(e) {
	var t;
	return typeof e == "object" && !!e && (e == null || (t = e.constructor) == null ? void 0 : t.name) === "Object";
}
function us(e, t) {
	return Array.isArray(t) ? us(e, (e, n) => t.includes(n)) : Object.entries(e).reduce((e, n) => {
		let [r, i] = n;
		return t(i, r) && (e[r] = i), e;
	}, {});
}
var G = {
	NONE: "NONE",
	LEFT: "LEFT",
	FORCE_LEFT: "FORCE_LEFT",
	RIGHT: "RIGHT",
	FORCE_RIGHT: "FORCE_RIGHT"
};
function ds(e) {
	switch (e) {
		case G.LEFT: return G.FORCE_LEFT;
		case G.RIGHT: return G.FORCE_RIGHT;
		default: return e;
	}
}
function fs(e) {
	return e.replace(/([.*+?^=!:${}()|[\]/\\])/g, "\\$1");
}
function ps(e, t) {
	if (t === e) return !0;
	let n = Array.isArray(t), r = Array.isArray(e), i;
	if (n && r) {
		if (t.length != e.length) return !1;
		for (i = 0; i < t.length; i++) if (!ps(t[i], e[i])) return !1;
		return !0;
	}
	if (n != r) return !1;
	if (t && e && typeof t == "object" && typeof e == "object") {
		let n = t instanceof Date, r = e instanceof Date;
		if (n && r) return t.getTime() == e.getTime();
		if (n != r) return !1;
		let a = t instanceof RegExp, o = e instanceof RegExp;
		if (a && o) return t.toString() == e.toString();
		if (a != o) return !1;
		let s = Object.keys(t);
		for (i = 0; i < s.length; i++) if (!Object.prototype.hasOwnProperty.call(e, s[i])) return !1;
		for (i = 0; i < s.length; i++) if (!ps(e[s[i]], t[s[i]])) return !1;
		return !0;
	}
	return t && e && typeof t == "function" && typeof e == "function" ? t.toString() === e.toString() : !1;
}
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/core/action-details.js
var ms = class {
	constructor(e) {
		for (Object.assign(this, e); this.value.slice(0, this.startChangePos) !== this.oldValue.slice(0, this.startChangePos);) --this.oldSelection.start;
		if (this.insertedCount) for (; this.value.slice(this.cursorPos) !== this.oldValue.slice(this.oldSelection.end);) this.value.length - this.cursorPos < this.oldValue.length - this.oldSelection.end ? ++this.oldSelection.end : ++this.cursorPos;
	}
	get startChangePos() {
		return Math.min(this.cursorPos, this.oldSelection.start);
	}
	get insertedCount() {
		return this.cursorPos - this.startChangePos;
	}
	get inserted() {
		return this.value.substr(this.startChangePos, this.insertedCount);
	}
	get removedCount() {
		return Math.max(this.oldSelection.end - this.startChangePos || this.oldValue.length - this.value.length, 0);
	}
	get removed() {
		return this.oldValue.substr(this.startChangePos, this.removedCount);
	}
	get head() {
		return this.value.substring(0, this.startChangePos);
	}
	get tail() {
		return this.value.substring(this.startChangePos + this.insertedCount);
	}
	get removeDirection() {
		return !this.removedCount || this.insertedCount ? G.NONE : (this.oldSelection.end === this.cursorPos || this.oldSelection.start === this.cursorPos) && this.oldSelection.end === this.oldSelection.start ? G.RIGHT : G.LEFT;
	}
};
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/core/holder.js
function K(e, t) {
	return new K.InputMask(e, t);
}
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/masked/factory.js
function hs(e) {
	if (e == null) throw Error("mask property should be defined");
	return e instanceof RegExp ? K.MaskedRegExp : cs(e) ? K.MaskedPattern : e === Date ? K.MaskedDate : e === Number ? K.MaskedNumber : Array.isArray(e) || e === Array ? K.MaskedDynamic : K.Masked && e.prototype instanceof K.Masked ? e : K.Masked && e instanceof K.Masked ? e.constructor : e instanceof Function ? K.MaskedFunction : (console.warn("Mask not found for mask", e), K.Masked);
}
function gs(e) {
	if (!e) throw Error("Options in not defined");
	if (K.Masked) {
		if (e.prototype instanceof K.Masked) return { mask: e };
		let { mask: t = void 0, ...n } = e instanceof K.Masked ? { mask: e } : ls(e) && e.mask instanceof K.Masked ? e : {};
		if (t) {
			let e = t.mask;
			return {
				...us(t, (e, t) => !t.startsWith("_")),
				mask: t.constructor,
				_mask: e,
				...n
			};
		}
	}
	return ls(e) ? { ...e } : { mask: e };
}
function _s(e) {
	if (K.Masked && e instanceof K.Masked) return e;
	let t = gs(e), n = hs(t.mask);
	if (!n) throw Error("Masked class is not found for provided mask " + t.mask + ", appropriate module needs to be imported manually before creating mask.");
	return t.mask === n && delete t.mask, t._mask && (t.mask = t._mask, delete t._mask), new n(t);
}
K.createMask = _s;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/controls/mask-element.js
var vs = class {
	get selectionStart() {
		let e;
		try {
			e = this._unsafeSelectionStart;
		} catch {}
		return e ?? this.value.length;
	}
	get selectionEnd() {
		let e;
		try {
			e = this._unsafeSelectionEnd;
		} catch {}
		return e ?? this.value.length;
	}
	select(e, t) {
		if (!(e == null || t == null || e === this.selectionStart && t === this.selectionEnd)) try {
			this._unsafeSelect(e, t);
		} catch {}
	}
	get isActive() {
		return !1;
	}
};
K.MaskElement = vs;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/controls/html-mask-element.js
var ys = 90, bs = 89, xs = class extends vs {
	constructor(e) {
		super(), this.input = e, this._onKeydown = this._onKeydown.bind(this), this._onInput = this._onInput.bind(this), this._onBeforeinput = this._onBeforeinput.bind(this), this._onCompositionEnd = this._onCompositionEnd.bind(this);
	}
	get rootElement() {
		var e;
		return (e = this.input).getRootNode?.call(e) ?? document;
	}
	get isActive() {
		return this.input === this.rootElement.activeElement;
	}
	bindEvents(e) {
		this.input.addEventListener("keydown", this._onKeydown), this.input.addEventListener("input", this._onInput), this.input.addEventListener("beforeinput", this._onBeforeinput), this.input.addEventListener("compositionend", this._onCompositionEnd), this.input.addEventListener("drop", e.drop), this.input.addEventListener("click", e.click), this.input.addEventListener("focus", e.focus), this.input.addEventListener("blur", e.commit), this._handlers = e;
	}
	_onKeydown(e) {
		if (this._handlers.redo && (e.keyCode === ys && e.shiftKey && (e.metaKey || e.ctrlKey) || e.keyCode === bs && e.ctrlKey)) return e.preventDefault(), this._handlers.redo(e);
		if (this._handlers.undo && e.keyCode === ys && (e.metaKey || e.ctrlKey)) return e.preventDefault(), this._handlers.undo(e);
		e.isComposing || this._handlers.selectionChange(e);
	}
	_onBeforeinput(e) {
		if (e.inputType === "historyUndo" && this._handlers.undo) return e.preventDefault(), this._handlers.undo(e);
		if (e.inputType === "historyRedo" && this._handlers.redo) return e.preventDefault(), this._handlers.redo(e);
	}
	_onCompositionEnd(e) {
		this._handlers.input(e);
	}
	_onInput(e) {
		e.isComposing || this._handlers.input(e);
	}
	unbindEvents() {
		this.input.removeEventListener("keydown", this._onKeydown), this.input.removeEventListener("input", this._onInput), this.input.removeEventListener("beforeinput", this._onBeforeinput), this.input.removeEventListener("compositionend", this._onCompositionEnd), this.input.removeEventListener("drop", this._handlers.drop), this.input.removeEventListener("click", this._handlers.click), this.input.removeEventListener("focus", this._handlers.focus), this.input.removeEventListener("blur", this._handlers.commit), this._handlers = {};
	}
};
K.HTMLMaskElement = xs;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/controls/html-input-mask-element.js
var Ss = class extends xs {
	constructor(e) {
		super(e), this.input = e;
	}
	get _unsafeSelectionStart() {
		return this.input.selectionStart == null ? this.value.length : this.input.selectionStart;
	}
	get _unsafeSelectionEnd() {
		return this.input.selectionEnd;
	}
	_unsafeSelect(e, t) {
		this.input.setSelectionRange(e, t);
	}
	get value() {
		return this.input.value;
	}
	set value(e) {
		this.input.value = e;
	}
};
K.HTMLMaskElement = xs;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/controls/html-contenteditable-mask-element.js
var Cs = class extends xs {
	get _unsafeSelectionStart() {
		let e = this.rootElement, t = e.getSelection && e.getSelection(), n = t && t.anchorOffset, r = t && t.focusOffset;
		return r == null || n == null || n < r ? n : r;
	}
	get _unsafeSelectionEnd() {
		let e = this.rootElement, t = e.getSelection && e.getSelection(), n = t && t.anchorOffset, r = t && t.focusOffset;
		return r == null || n == null || n > r ? n : r;
	}
	_unsafeSelect(e, t) {
		if (!this.rootElement.createRange) return;
		let n = this.rootElement.createRange();
		n.setStart(this.input.firstChild || this.input, e), n.setEnd(this.input.lastChild || this.input, t);
		let r = this.rootElement, i = r.getSelection && r.getSelection();
		i && (i.removeAllRanges(), i.addRange(n));
	}
	get value() {
		return this.input.textContent || "";
	}
	set value(e) {
		this.input.textContent = e;
	}
};
K.HTMLContenteditableMaskElement = Cs;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/controls/input-history.js
var ws = class e {
	constructor() {
		this.states = [], this.currentIndex = 0;
	}
	get currentState() {
		return this.states[this.currentIndex];
	}
	get isEmpty() {
		return this.states.length === 0;
	}
	push(t) {
		this.currentIndex < this.states.length - 1 && (this.states.length = this.currentIndex + 1), this.states.push(t), this.states.length > e.MAX_LENGTH && this.states.shift(), this.currentIndex = this.states.length - 1;
	}
	go(e) {
		return this.currentIndex = Math.min(Math.max(this.currentIndex + e, 0), this.states.length - 1), this.currentState;
	}
	undo() {
		return this.go(-1);
	}
	redo() {
		return this.go(1);
	}
	clear() {
		this.states.length = 0, this.currentIndex = 0;
	}
};
ws.MAX_LENGTH = 100, K.InputMask = class {
	constructor(e, t) {
		this.el = e instanceof vs ? e : e.isContentEditable && e.tagName !== "INPUT" && e.tagName !== "TEXTAREA" ? new Cs(e) : new Ss(e), this.masked = _s(t), this._listeners = {}, this._value = "", this._unmaskedValue = "", this._rawInputValue = "", this.history = new ws(), this._saveSelection = this._saveSelection.bind(this), this._onInput = this._onInput.bind(this), this._onChange = this._onChange.bind(this), this._onDrop = this._onDrop.bind(this), this._onFocus = this._onFocus.bind(this), this._onClick = this._onClick.bind(this), this._onUndo = this._onUndo.bind(this), this._onRedo = this._onRedo.bind(this), this.alignCursor = this.alignCursor.bind(this), this.alignCursorFriendly = this.alignCursorFriendly.bind(this), this._bindEvents(), this.updateValue(), this._onChange();
	}
	maskEquals(e) {
		return e == null || this.masked?.maskEquals(e);
	}
	get mask() {
		return this.masked.mask;
	}
	set mask(e) {
		if (this.maskEquals(e)) return;
		if (!(e instanceof K.Masked) && this.masked.constructor === hs(e)) {
			this.masked.updateOptions({ mask: e });
			return;
		}
		let t = e instanceof K.Masked ? e : _s({ mask: e });
		t.unmaskedValue = this.masked.unmaskedValue, this.masked = t;
	}
	get value() {
		return this._value;
	}
	set value(e) {
		this.value !== e && (this.masked.value = e, this.updateControl("auto"));
	}
	get unmaskedValue() {
		return this._unmaskedValue;
	}
	set unmaskedValue(e) {
		this.unmaskedValue !== e && (this.masked.unmaskedValue = e, this.updateControl("auto"));
	}
	get rawInputValue() {
		return this._rawInputValue;
	}
	set rawInputValue(e) {
		this.rawInputValue !== e && (this.masked.rawInputValue = e, this.updateControl(), this.alignCursor());
	}
	get typedValue() {
		return this.masked.typedValue;
	}
	set typedValue(e) {
		this.masked.typedValueEquals(e) || (this.masked.typedValue = e, this.updateControl("auto"));
	}
	get displayValue() {
		return this.masked.displayValue;
	}
	_bindEvents() {
		this.el.bindEvents({
			selectionChange: this._saveSelection,
			input: this._onInput,
			drop: this._onDrop,
			click: this._onClick,
			focus: this._onFocus,
			commit: this._onChange,
			undo: this._onUndo,
			redo: this._onRedo
		});
	}
	_unbindEvents() {
		this.el && this.el.unbindEvents();
	}
	_fireEvent(e, t) {
		let n = this._listeners[e];
		n && n.forEach((e) => e(t));
	}
	get selectionStart() {
		return this._cursorChanging ? this._changingCursorPos : this.el.selectionStart;
	}
	get cursorPos() {
		return this._cursorChanging ? this._changingCursorPos : this.el.selectionEnd;
	}
	set cursorPos(e) {
		this.el && this.el.isActive && (this.el.select(e, e), this._saveSelection());
	}
	_saveSelection() {
		this.displayValue !== this.el.value && console.warn("Element value was changed outside of mask. Syncronize mask using `mask.updateValue()` to work properly."), this._selection = {
			start: this.selectionStart,
			end: this.cursorPos
		};
	}
	updateValue() {
		this.masked.value = this.el.value, this._value = this.masked.value, this._unmaskedValue = this.masked.unmaskedValue, this._rawInputValue = this.masked.rawInputValue;
	}
	updateControl(e) {
		let t = this.masked.unmaskedValue, n = this.masked.value, r = this.masked.rawInputValue, i = this.displayValue, a = this.unmaskedValue !== t || this.value !== n || this._rawInputValue !== r;
		this._unmaskedValue = t, this._value = n, this._rawInputValue = r, this.el.value !== i && (this.el.value = i), e === "auto" ? this.alignCursor() : e != null && (this.cursorPos = e), a && this._fireChangeEvents(), !this._historyChanging && (a || this.history.isEmpty) && this.history.push({
			unmaskedValue: t,
			selection: {
				start: this.selectionStart,
				end: this.cursorPos
			}
		});
	}
	updateOptions(e) {
		let { mask: t, ...n } = e, r = !this.maskEquals(t), i = this.masked.optionsIsChanged(n);
		r && (this.mask = t), i && this.masked.updateOptions(n), (r || i) && this.updateControl();
	}
	updateCursor(e) {
		e != null && (this.cursorPos = e, this._delayUpdateCursor(e));
	}
	_delayUpdateCursor(e) {
		this._abortUpdateCursor(), this._changingCursorPos = e, this._cursorChanging = setTimeout(() => {
			this.el && (this.cursorPos = this._changingCursorPos, this._abortUpdateCursor());
		}, 10);
	}
	_fireChangeEvents() {
		this._fireEvent("accept", this._inputEvent), this.masked.isComplete && this._fireEvent("complete", this._inputEvent);
	}
	_abortUpdateCursor() {
		this._cursorChanging && (clearTimeout(this._cursorChanging), delete this._cursorChanging);
	}
	alignCursor() {
		this.cursorPos = this.masked.nearestInputPos(this.masked.nearestInputPos(this.cursorPos, G.LEFT));
	}
	alignCursorFriendly() {
		this.selectionStart === this.cursorPos && this.alignCursor();
	}
	on(e, t) {
		return this._listeners[e] || (this._listeners[e] = []), this._listeners[e].push(t), this;
	}
	off(e, t) {
		if (!this._listeners[e]) return this;
		if (!t) return delete this._listeners[e], this;
		let n = this._listeners[e].indexOf(t);
		return n >= 0 && this._listeners[e].splice(n, 1), this;
	}
	_onInput(e) {
		this._inputEvent = e, this._abortUpdateCursor();
		let t = new ms({
			value: this.el.value,
			cursorPos: this.cursorPos,
			oldValue: this.displayValue,
			oldSelection: this._selection
		}), n = this.masked.rawInputValue, r = this.masked.splice(t.startChangePos, t.removed.length, t.inserted, t.removeDirection, {
			input: !0,
			raw: !0
		}).offset, i = n === this.masked.rawInputValue ? t.removeDirection : G.NONE, a = this.masked.nearestInputPos(t.startChangePos + r, i);
		i !== G.NONE && (a = this.masked.nearestInputPos(a, G.NONE)), this.updateControl(a), delete this._inputEvent;
	}
	_onChange() {
		this.displayValue !== this.el.value && this.updateValue(), this.masked.doCommit(), this.updateControl(), this._saveSelection();
	}
	_onDrop(e) {
		e.preventDefault(), e.stopPropagation();
	}
	_onFocus(e) {
		this.alignCursorFriendly();
	}
	_onClick(e) {
		this.alignCursorFriendly();
	}
	_onUndo() {
		this._applyHistoryState(this.history.undo());
	}
	_onRedo() {
		this._applyHistoryState(this.history.redo());
	}
	_applyHistoryState(e) {
		e && (this._historyChanging = !0, this.unmaskedValue = e.unmaskedValue, this.el.select(e.selection.start, e.selection.end), this._saveSelection(), this._historyChanging = !1);
	}
	destroy() {
		this._unbindEvents(), this._listeners.length = 0, delete this.el;
	}
};
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/core/change-details.js
var q = class e {
	static normalize(t) {
		return Array.isArray(t) ? t : [t, new e()];
	}
	constructor(e) {
		Object.assign(this, {
			inserted: "",
			rawInserted: "",
			tailShift: 0,
			skip: !1
		}, e);
	}
	aggregate(e) {
		return this.inserted += e.inserted, this.rawInserted += e.rawInserted, this.tailShift += e.tailShift, this.skip = this.skip || e.skip, this;
	}
	get offset() {
		return this.tailShift + this.inserted.length;
	}
	get consumed() {
		return !!this.rawInserted || this.skip;
	}
	equals(e) {
		return this.inserted === e.inserted && this.tailShift === e.tailShift && this.rawInserted === e.rawInserted && this.skip === e.skip;
	}
};
K.ChangeDetails = q;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/core/continuous-tail-details.js
var Ts = class {
	constructor(e, t, n) {
		e === void 0 && (e = ""), t === void 0 && (t = 0), this.value = e, this.from = t, this.stop = n;
	}
	toString() {
		return this.value;
	}
	extend(e) {
		this.value += String(e);
	}
	appendTo(e) {
		return e.append(this.toString(), { tail: !0 }).aggregate(e._appendPlaceholder());
	}
	get state() {
		return {
			value: this.value,
			from: this.from,
			stop: this.stop
		};
	}
	set state(e) {
		Object.assign(this, e);
	}
	unshift(e) {
		if (!this.value.length || e != null && this.from >= e) return "";
		let t = this.value[0];
		return this.value = this.value.slice(1), t;
	}
	shift() {
		if (!this.value.length) return "";
		let e = this.value[this.value.length - 1];
		return this.value = this.value.slice(0, -1), e;
	}
}, J = class e {
	constructor(t) {
		this._value = "", this._update({
			...e.DEFAULTS,
			...t
		}), this._initialized = !0;
	}
	updateOptions(e) {
		this.optionsIsChanged(e) && this.withValueRefresh(this._update.bind(this, e));
	}
	_update(e) {
		Object.assign(this, e);
	}
	get state() {
		return {
			_value: this.value,
			_rawInputValue: this.rawInputValue
		};
	}
	set state(e) {
		this._value = e._value;
	}
	reset() {
		this._value = "";
	}
	get value() {
		return this._value;
	}
	set value(e) {
		this.resolve(e, { input: !0 });
	}
	resolve(e, t) {
		t === void 0 && (t = { input: !0 }), this.reset(), this.append(e, t, ""), this.doCommit();
	}
	get unmaskedValue() {
		return this.value;
	}
	set unmaskedValue(e) {
		this.resolve(e, {});
	}
	get typedValue() {
		return this.parse ? this.parse(this.value, this) : this.unmaskedValue;
	}
	set typedValue(e) {
		this.format ? this.value = this.format(e, this) : this.unmaskedValue = String(e);
	}
	get rawInputValue() {
		return this.extractInput(0, this.displayValue.length, { raw: !0 });
	}
	set rawInputValue(e) {
		this.resolve(e, { raw: !0 });
	}
	get displayValue() {
		return this.value;
	}
	get isComplete() {
		return !0;
	}
	get isFilled() {
		return this.isComplete;
	}
	nearestInputPos(e, t) {
		return e;
	}
	totalInputPositions(e, t) {
		return e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length), Math.min(this.displayValue.length, t - e);
	}
	extractInput(e, t, n) {
		return e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length), this.displayValue.slice(e, t);
	}
	extractTail(e, t) {
		return e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length), new Ts(this.extractInput(e, t), e);
	}
	appendTail(e) {
		return cs(e) && (e = new Ts(String(e))), e.appendTo(this);
	}
	_appendCharRaw(e, t) {
		return e ? (this._value += e, new q({
			inserted: e,
			rawInserted: e
		})) : new q();
	}
	_appendChar(e, t, n) {
		t === void 0 && (t = {});
		let r = this.state, i;
		if ([e, i] = this.doPrepareChar(e, t), e && (i = i.aggregate(this._appendCharRaw(e, t)), !i.rawInserted && this.autofix === "pad")) {
			let n = this.state;
			this.state = r;
			let a = this.pad(t), o = this._appendCharRaw(e, t);
			a = a.aggregate(o), o.rawInserted || a.equals(i) ? i = a : this.state = n;
		}
		if (i.inserted) {
			let e, a = this.doValidate(t) !== !1;
			if (a && n != null) {
				let t = this.state;
				if (this.overwrite === !0) {
					e = n.state;
					for (let e = 0; e < i.rawInserted.length; ++e) n.unshift(this.displayValue.length - i.tailShift);
				}
				let r = this.appendTail(n);
				if (a = r.rawInserted.length === n.toString().length, !(a && r.inserted) && this.overwrite === "shift") {
					this.state = t, e = n.state;
					for (let e = 0; e < i.rawInserted.length; ++e) n.shift();
					r = this.appendTail(n), a = r.rawInserted.length === n.toString().length;
				}
				a && r.inserted && (this.state = t);
			}
			a || (i = new q(), this.state = r, n && e && (n.state = e));
		}
		return i;
	}
	_appendPlaceholder() {
		return new q();
	}
	_appendEager() {
		return new q();
	}
	append(e, t, n) {
		if (!cs(e)) throw Error("value should be string");
		let r = cs(n) ? new Ts(String(n)) : n;
		t != null && t.tail && (t._beforeTailState = this.state);
		let i;
		[e, i] = this.doPrepare(e, t);
		for (let n = 0; n < e.length; ++n) {
			let a = this._appendChar(e[n], t, r);
			if (!a.rawInserted && !this.doSkipInvalid(e[n], t, r)) break;
			i.aggregate(a);
		}
		return (this.eager === !0 || this.eager === "append") && t != null && t.input && e && i.aggregate(this._appendEager()), r != null && (i.tailShift += this.appendTail(r).tailShift), i;
	}
	remove(e, t) {
		return e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length), this._value = this.displayValue.slice(0, e) + this.displayValue.slice(t), new q();
	}
	withValueRefresh(e) {
		if (this._refreshing || !this._initialized) return e();
		this._refreshing = !0;
		let t = this.rawInputValue, n = this.value, r = e();
		return this.rawInputValue = t, this.value && this.value !== n && n.indexOf(this.value) === 0 && (this.append(n.slice(this.displayValue.length), {}, ""), this.doCommit()), delete this._refreshing, r;
	}
	runIsolated(e) {
		if (this._isolated || !this._initialized) return e(this);
		this._isolated = !0;
		let t = this.state, n = e(this);
		return this.state = t, delete this._isolated, n;
	}
	doSkipInvalid(e, t, n) {
		return !!this.skipInvalid;
	}
	doPrepare(e, t) {
		return t === void 0 && (t = {}), q.normalize(this.prepare ? this.prepare(e, this, t) : e);
	}
	doPrepareChar(e, t) {
		return t === void 0 && (t = {}), q.normalize(this.prepareChar ? this.prepareChar(e, this, t) : e);
	}
	doValidate(e) {
		return (!this.validate || this.validate(this.value, this, e)) && (!this.parent || this.parent.doValidate(e));
	}
	doCommit() {
		this.commit && this.commit(this.value, this);
	}
	splice(e, t, n, r, i) {
		n === void 0 && (n = ""), r === void 0 && (r = G.NONE), i === void 0 && (i = { input: !0 });
		let a = e + t, o = this.extractTail(a), s = this.eager === !0 || this.eager === "remove", c;
		s && (r = ds(r), c = this.extractInput(0, a, { raw: !0 }));
		let l = e, u = new q();
		if (r !== G.NONE && (l = this.nearestInputPos(e, t > 1 && e !== 0 && !s ? G.NONE : r), u.tailShift = l - e), u.aggregate(this.remove(l)), s && r !== G.NONE && c === this.rawInputValue) {
			if (r === G.FORCE_LEFT) {
				let e;
				for (; c === this.rawInputValue && (e = this.displayValue.length);) u.aggregate(new q({ tailShift: -1 })).aggregate(this.remove(e - 1));
			} else r === G.FORCE_RIGHT && o.unshift();
		}
		return u.aggregate(this.append(n, i, o));
	}
	maskEquals(e) {
		return this.mask === e;
	}
	optionsIsChanged(e) {
		return !ps(this, e);
	}
	typedValueEquals(t) {
		let n = this.typedValue;
		return t === n || e.EMPTY_VALUES.includes(t) && e.EMPTY_VALUES.includes(n) || (this.format ? this.format(t, this) === this.format(this.typedValue, this) : !1);
	}
	pad(e) {
		return new q();
	}
};
J.DEFAULTS = { skipInvalid: !0 }, J.EMPTY_VALUES = [
	void 0,
	null,
	""
], K.Masked = J;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/masked/pattern/chunk-tail-details.js
var Es = class e {
	constructor(e, t) {
		e === void 0 && (e = []), t === void 0 && (t = 0), this.chunks = e, this.from = t;
	}
	toString() {
		return this.chunks.map(String).join("");
	}
	extend(t) {
		if (!String(t)) return;
		t = cs(t) ? new Ts(String(t)) : t;
		let n = this.chunks[this.chunks.length - 1], r = n && (n.stop === t.stop || t.stop == null) && t.from === n.from + n.toString().length;
		if (t instanceof Ts) r ? n.extend(t.toString()) : this.chunks.push(t);
		else if (t instanceof e) {
			if (t.stop == null) {
				let e;
				for (; t.chunks.length && t.chunks[0].stop == null;) e = t.chunks.shift(), e.from += t.from, this.extend(e);
			}
			t.toString() && (t.stop = t.blockIndex, this.chunks.push(t));
		}
	}
	appendTo(t) {
		if (!(t instanceof K.MaskedPattern)) return new Ts(this.toString()).appendTo(t);
		let n = new q();
		for (let r = 0; r < this.chunks.length; ++r) {
			let i = this.chunks[r], a = t._mapPosToBlock(t.displayValue.length), o = i.stop, s;
			if (o != null && (!a || a.index <= o) && ((i instanceof e || t._stops.indexOf(o) >= 0) && n.aggregate(t._appendPlaceholder(o)), s = i instanceof e && t._blocks[o]), s) {
				let e = s.appendTail(i);
				n.aggregate(e);
				let r = i.toString().slice(e.rawInserted.length);
				r && n.aggregate(t.append(r, { tail: !0 }));
			} else n.aggregate(t.append(i.toString(), { tail: !0 }));
		}
		return n;
	}
	get state() {
		return {
			chunks: this.chunks.map((e) => e.state),
			from: this.from,
			stop: this.stop,
			blockIndex: this.blockIndex
		};
	}
	set state(t) {
		let { chunks: n, ...r } = t;
		Object.assign(this, r), this.chunks = n.map((t) => {
			let n = "chunks" in t ? new e() : new Ts();
			return n.state = t, n;
		});
	}
	unshift(e) {
		if (!this.chunks.length || e != null && this.from >= e) return "";
		let t = e == null ? e : e - this.from, n = 0;
		for (; n < this.chunks.length;) {
			let e = this.chunks[n], r = e.unshift(t);
			if (e.toString()) {
				if (!r) break;
				++n;
			} else this.chunks.splice(n, 1);
			if (r) return r;
		}
		return "";
	}
	shift() {
		if (!this.chunks.length) return "";
		let e = this.chunks.length - 1;
		for (; 0 <= e;) {
			let t = this.chunks[e], n = t.shift();
			if (t.toString()) {
				if (!n) break;
				--e;
			} else this.chunks.splice(e, 1);
			if (n) return n;
		}
		return "";
	}
}, Ds = class {
	constructor(e, t) {
		this.masked = e, this._log = [];
		let { offset: n, index: r } = e._mapPosToBlock(t) || (t < 0 ? {
			index: 0,
			offset: 0
		} : {
			index: this.masked._blocks.length,
			offset: 0
		});
		this.offset = n, this.index = r, this.ok = !1;
	}
	get block() {
		return this.masked._blocks[this.index];
	}
	get pos() {
		return this.masked._blockStartPos(this.index) + this.offset;
	}
	get state() {
		return {
			index: this.index,
			offset: this.offset,
			ok: this.ok
		};
	}
	set state(e) {
		Object.assign(this, e);
	}
	pushState() {
		this._log.push(this.state);
	}
	popState() {
		let e = this._log.pop();
		return e && (this.state = e), e;
	}
	bindBlock() {
		this.block || (this.index < 0 && (this.index = 0, this.offset = 0), this.index >= this.masked._blocks.length && (this.index = this.masked._blocks.length - 1, this.offset = this.block.displayValue.length));
	}
	_pushLeft(e) {
		for (this.pushState(), this.bindBlock(); 0 <= this.index; --this.index, this.offset = (t = this.block)?.displayValue.length || 0) {
			var t;
			if (e()) return this.ok = !0;
		}
		return this.ok = !1;
	}
	_pushRight(e) {
		for (this.pushState(), this.bindBlock(); this.index < this.masked._blocks.length; ++this.index, this.offset = 0) if (e()) return this.ok = !0;
		return this.ok = !1;
	}
	pushLeftBeforeFilled() {
		return this._pushLeft(() => {
			if (!this.block.isFixed && this.block.value && (this.offset = this.block.nearestInputPos(this.offset, G.FORCE_LEFT), this.offset !== 0)) return !0;
		});
	}
	pushLeftBeforeInput() {
		return this._pushLeft(() => {
			if (!this.block.isFixed) return this.offset = this.block.nearestInputPos(this.offset, G.LEFT), !0;
		});
	}
	pushLeftBeforeRequired() {
		return this._pushLeft(() => {
			if (!(this.block.isFixed || this.block.isOptional && !this.block.value)) return this.offset = this.block.nearestInputPos(this.offset, G.LEFT), !0;
		});
	}
	pushRightBeforeFilled() {
		return this._pushRight(() => {
			if (!this.block.isFixed && this.block.value && (this.offset = this.block.nearestInputPos(this.offset, G.FORCE_RIGHT), this.offset !== this.block.value.length)) return !0;
		});
	}
	pushRightBeforeInput() {
		return this._pushRight(() => {
			if (!this.block.isFixed) return this.offset = this.block.nearestInputPos(this.offset, G.NONE), !0;
		});
	}
	pushRightBeforeRequired() {
		return this._pushRight(() => {
			if (!(this.block.isFixed || this.block.isOptional && !this.block.value)) return this.offset = this.block.nearestInputPos(this.offset, G.NONE), !0;
		});
	}
}, Os = class {
	constructor(e) {
		Object.assign(this, e), this._value = "", this.isFixed = !0;
	}
	get value() {
		return this._value;
	}
	get unmaskedValue() {
		return this.isUnmasking ? this.value : "";
	}
	get rawInputValue() {
		return this._isRawInput ? this.value : "";
	}
	get displayValue() {
		return this.value;
	}
	reset() {
		this._isRawInput = !1, this._value = "";
	}
	remove(e, t) {
		return e === void 0 && (e = 0), t === void 0 && (t = this._value.length), this._value = this._value.slice(0, e) + this._value.slice(t), this._value || (this._isRawInput = !1), new q();
	}
	nearestInputPos(e, t) {
		t === void 0 && (t = G.NONE);
		let n = this._value.length;
		switch (t) {
			case G.LEFT:
			case G.FORCE_LEFT: return 0;
			case G.NONE:
			case G.RIGHT:
			case G.FORCE_RIGHT:
			default: return n;
		}
	}
	totalInputPositions(e, t) {
		return e === void 0 && (e = 0), t === void 0 && (t = this._value.length), this._isRawInput ? t - e : 0;
	}
	extractInput(e, t, n) {
		return e === void 0 && (e = 0), t === void 0 && (t = this._value.length), n === void 0 && (n = {}), n.raw && this._isRawInput && this._value.slice(e, t) || "";
	}
	get isComplete() {
		return !0;
	}
	get isFilled() {
		return !!this._value;
	}
	_appendChar(e, t) {
		if (t === void 0 && (t = {}), this.isFilled) return new q();
		let n = this.eager === !0 || this.eager === "append", r = this.char === e && (this.isUnmasking || t.input || t.raw) && (!t.raw || !n) && !t.tail, i = new q({
			inserted: this.char,
			rawInserted: r ? this.char : ""
		});
		return this._value = this.char, this._isRawInput = r && (t.raw || t.input), i;
	}
	_appendEager() {
		return this._appendChar(this.char, { tail: !0 });
	}
	_appendPlaceholder() {
		let e = new q();
		return this.isFilled || (this._value = e.inserted = this.char), e;
	}
	extractTail() {
		return new Ts("");
	}
	appendTail(e) {
		return cs(e) && (e = new Ts(String(e))), e.appendTo(this);
	}
	append(e, t, n) {
		let r = this._appendChar(e[0], t);
		return n != null && (r.tailShift += this.appendTail(n).tailShift), r;
	}
	doCommit() {}
	get state() {
		return {
			_value: this._value,
			_rawInputValue: this.rawInputValue
		};
	}
	set state(e) {
		this._value = e._value, this._isRawInput = !!e._rawInputValue;
	}
	pad(e) {
		return this._appendPlaceholder();
	}
}, ks = class {
	constructor(e) {
		let { parent: t, isOptional: n, placeholderChar: r, displayChar: i, lazy: a, eager: o, ...s } = e;
		this.masked = _s(s), Object.assign(this, {
			parent: t,
			isOptional: n,
			placeholderChar: r,
			displayChar: i,
			lazy: a,
			eager: o
		});
	}
	reset() {
		this.isFilled = !1, this.masked.reset();
	}
	remove(e, t) {
		return e === void 0 && (e = 0), t === void 0 && (t = this.value.length), e === 0 && t >= 1 ? (this.isFilled = !1, this.masked.remove(e, t)) : new q();
	}
	get value() {
		return this.masked.value || (this.isFilled && !this.isOptional ? this.placeholderChar : "");
	}
	get unmaskedValue() {
		return this.masked.unmaskedValue;
	}
	get rawInputValue() {
		return this.masked.rawInputValue;
	}
	get displayValue() {
		return this.masked.value && this.displayChar || this.value;
	}
	get isComplete() {
		return !!this.masked.value || this.isOptional;
	}
	_appendChar(e, t) {
		if (t === void 0 && (t = {}), this.isFilled) return new q();
		let n = this.masked.state, r = this.masked._appendChar(e, this.currentMaskFlags(t));
		return r.inserted && this.doValidate(t) === !1 && (r = new q(), this.masked.state = n), r.inserted || this.isOptional || this.lazy || t.input || (r.inserted = this.placeholderChar), r.skip = !r.inserted && !this.isOptional, this.isFilled = !!r.inserted, r;
	}
	append(e, t, n) {
		return this.masked.append(e, this.currentMaskFlags(t), n);
	}
	_appendPlaceholder() {
		return this.isFilled || this.isOptional ? new q() : (this.isFilled = !0, new q({ inserted: this.placeholderChar }));
	}
	_appendEager() {
		return new q();
	}
	extractTail(e, t) {
		return this.masked.extractTail(e, t);
	}
	appendTail(e) {
		return this.masked.appendTail(e);
	}
	extractInput(e, t, n) {
		return e === void 0 && (e = 0), t === void 0 && (t = this.value.length), this.masked.extractInput(e, t, n);
	}
	nearestInputPos(e, t) {
		t === void 0 && (t = G.NONE);
		let n = this.value.length, r = Math.min(Math.max(e, 0), n);
		switch (t) {
			case G.LEFT:
			case G.FORCE_LEFT: return this.isComplete ? r : 0;
			case G.RIGHT:
			case G.FORCE_RIGHT: return this.isComplete ? r : n;
			case G.NONE:
			default: return r;
		}
	}
	totalInputPositions(e, t) {
		return e === void 0 && (e = 0), t === void 0 && (t = this.value.length), this.value.slice(e, t).length;
	}
	doValidate(e) {
		return this.masked.doValidate(this.currentMaskFlags(e)) && (!this.parent || this.parent.doValidate(this.currentMaskFlags(e)));
	}
	doCommit() {
		this.masked.doCommit();
	}
	get state() {
		return {
			_value: this.value,
			_rawInputValue: this.rawInputValue,
			masked: this.masked.state,
			isFilled: this.isFilled
		};
	}
	set state(e) {
		this.masked.state = e.masked, this.isFilled = e.isFilled;
	}
	currentMaskFlags(e) {
		var t;
		return {
			...e,
			_beforeTailState: (e == null || (t = e._beforeTailState) == null ? void 0 : t.masked) || e?._beforeTailState
		};
	}
	pad(e) {
		return new q();
	}
};
ks.DEFAULT_DEFINITIONS = {
	0: /\d/,
	a: /[\u0041-\u005A\u0061-\u007A\u00AA\u00B5\u00BA\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u0527\u0531-\u0556\u0559\u0561-\u0587\u05D0-\u05EA\u05F0-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u08A0\u08A2-\u08AC\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0977\u0979-\u097F\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C33\u0C35-\u0C39\u0C3D\u0C58\u0C59\u0C60\u0C61\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D05-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D60\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E87\u0E88\u0E8A\u0E8D\u0E94-\u0E97\u0E99-\u0E9F\u0EA1-\u0EA3\u0EA5\u0EA7\u0EAA\u0EAB\u0EAD-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F4\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u1700-\u170C\u170E-\u1711\u1720-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1877\u1880-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191C\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19C1-\u19C7\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4B\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1CE9-\u1CEC\u1CEE-\u1CF1\u1CF5\u1CF6\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2183\u2184\u2C00-\u2C2E\u2C30-\u2C5E\u2C60-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005\u3006\u3031-\u3035\u303B\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312D\u3131-\u318E\u31A0-\u31BA\u31F0-\u31FF\u3400-\u4DB5\u4E00-\u9FCC\uA000-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA697\uA6A0-\uA6E5\uA717-\uA71F\uA722-\uA788\uA78B-\uA78E\uA790-\uA793\uA7A0-\uA7AA\uA7F8-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA80-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uABC0-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]/,
	"*": /./
}, K.MaskedRegExp = class extends J {
	updateOptions(e) {
		super.updateOptions(e);
	}
	_update(e) {
		let t = e.mask;
		t && (e.validate = (e) => e.search(t) >= 0), super._update(e);
	}
};
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/masked/pattern.js
var Y = class e extends J {
	constructor(t) {
		super({
			...e.DEFAULTS,
			...t,
			definitions: Object.assign({}, ks.DEFAULT_DEFINITIONS, t?.definitions)
		});
	}
	updateOptions(e) {
		super.updateOptions(e);
	}
	_update(e) {
		e.definitions = Object.assign({}, this.definitions, e.definitions), super._update(e), this._rebuildMask();
	}
	_rebuildMask() {
		let t = this.definitions;
		this._blocks = [], this.exposeBlock = void 0, this._stops = [], this._maskedBlocks = {};
		let n = this.mask;
		if (!n || !t) return;
		let r = !1, i = !1;
		for (let a = 0; a < n.length; ++a) {
			if (this.blocks) {
				let e = n.slice(a), t = Object.keys(this.blocks).filter((t) => e.indexOf(t) === 0);
				t.sort((e, t) => t.length - e.length);
				let r = t[0];
				if (r) {
					let { expose: e, repeat: t, ...n } = gs(this.blocks[r]), i = {
						lazy: this.lazy,
						eager: this.eager,
						placeholderChar: this.placeholderChar,
						displayChar: this.displayChar,
						overwrite: this.overwrite,
						autofix: this.autofix,
						...n,
						repeat: t,
						parent: this
					}, o = t == null ? _s(i) : new K.RepeatBlock(i);
					o && (this._blocks.push(o), e && (this.exposeBlock = o), this._maskedBlocks[r] || (this._maskedBlocks[r] = []), this._maskedBlocks[r].push(this._blocks.length - 1)), a += r.length - 1;
					continue;
				}
			}
			let o = n[a], s = o in t;
			if (o === e.STOP_CHAR) {
				this._stops.push(this._blocks.length);
				continue;
			}
			if (o === "{" || o === "}") {
				r = !r;
				continue;
			}
			if (o === "[" || o === "]") {
				i = !i;
				continue;
			}
			if (o === e.ESCAPE_CHAR) {
				if (++a, o = n[a], !o) break;
				s = !1;
			}
			let c = s ? new ks({
				isOptional: i,
				lazy: this.lazy,
				eager: this.eager,
				placeholderChar: this.placeholderChar,
				displayChar: this.displayChar,
				...gs(t[o]),
				parent: this
			}) : new Os({
				char: o,
				eager: this.eager,
				isUnmasking: r
			});
			this._blocks.push(c);
		}
	}
	get state() {
		return {
			...super.state,
			_blocks: this._blocks.map((e) => e.state)
		};
	}
	set state(e) {
		if (!e) {
			this.reset();
			return;
		}
		let { _blocks: t, ...n } = e;
		this._blocks.forEach((e, n) => e.state = t[n]), super.state = n;
	}
	reset() {
		super.reset(), this._blocks.forEach((e) => e.reset());
	}
	get isComplete() {
		return this.exposeBlock ? this.exposeBlock.isComplete : this._blocks.every((e) => e.isComplete);
	}
	get isFilled() {
		return this._blocks.every((e) => e.isFilled);
	}
	get isFixed() {
		return this._blocks.every((e) => e.isFixed);
	}
	get isOptional() {
		return this._blocks.every((e) => e.isOptional);
	}
	doCommit() {
		this._blocks.forEach((e) => e.doCommit()), super.doCommit();
	}
	get unmaskedValue() {
		return this.exposeBlock ? this.exposeBlock.unmaskedValue : this._blocks.reduce((e, t) => e += t.unmaskedValue, "");
	}
	set unmaskedValue(e) {
		if (this.exposeBlock) {
			let t = this.extractTail(this._blockStartPos(this._blocks.indexOf(this.exposeBlock)) + this.exposeBlock.displayValue.length);
			this.exposeBlock.unmaskedValue = e, this.appendTail(t), this.doCommit();
		} else super.unmaskedValue = e;
	}
	get value() {
		return this.exposeBlock ? this.exposeBlock.value : this._blocks.reduce((e, t) => e += t.value, "");
	}
	set value(e) {
		if (this.exposeBlock) {
			let t = this.extractTail(this._blockStartPos(this._blocks.indexOf(this.exposeBlock)) + this.exposeBlock.displayValue.length);
			this.exposeBlock.value = e, this.appendTail(t), this.doCommit();
		} else super.value = e;
	}
	get typedValue() {
		return this.exposeBlock ? this.exposeBlock.typedValue : super.typedValue;
	}
	set typedValue(e) {
		if (this.exposeBlock) {
			let t = this.extractTail(this._blockStartPos(this._blocks.indexOf(this.exposeBlock)) + this.exposeBlock.displayValue.length);
			this.exposeBlock.typedValue = e, this.appendTail(t), this.doCommit();
		} else super.typedValue = e;
	}
	get displayValue() {
		return this._blocks.reduce((e, t) => e += t.displayValue, "");
	}
	appendTail(e) {
		return super.appendTail(e).aggregate(this._appendPlaceholder());
	}
	_appendEager() {
		let e = new q(), t = this._mapPosToBlock(this.displayValue.length)?.index;
		if (t == null) return e;
		this._blocks[t].isFilled && ++t;
		for (let n = t; n < this._blocks.length; ++n) {
			let t = this._blocks[n]._appendEager();
			if (!t.inserted) break;
			e.aggregate(t);
		}
		return e;
	}
	_appendCharRaw(e, t) {
		t === void 0 && (t = {});
		let n = this._mapPosToBlock(this.displayValue.length), r = new q();
		if (!n) return r;
		for (let a = n.index, o; o = this._blocks[a]; ++a) {
			var i;
			let n = o._appendChar(e, {
				...t,
				_beforeTailState: (i = t._beforeTailState) == null || (i = i._blocks) == null ? void 0 : i[a]
			});
			if (r.aggregate(n), n.consumed) break;
		}
		return r;
	}
	extractTail(e, t) {
		e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length);
		let n = new Es();
		return e === t || this._forEachBlocksInRange(e, t, (e, t, r, i) => {
			let a = e.extractTail(r, i);
			a.stop = this._findStopBefore(t), a.from = this._blockStartPos(t), a instanceof Es && (a.blockIndex = t), n.extend(a);
		}), n;
	}
	extractInput(e, t, n) {
		if (e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length), n === void 0 && (n = {}), e === t) return "";
		let r = "";
		return this._forEachBlocksInRange(e, t, (e, t, i, a) => {
			r += e.extractInput(i, a, n);
		}), r;
	}
	_findStopBefore(e) {
		let t;
		for (let n = 0; n < this._stops.length; ++n) {
			let r = this._stops[n];
			if (r <= e) t = r;
			else break;
		}
		return t;
	}
	_appendPlaceholder(e) {
		let t = new q();
		if (this.lazy && e == null) return t;
		let n = this._mapPosToBlock(this.displayValue.length);
		if (!n) return t;
		let r = n.index, i = e ?? this._blocks.length;
		return this._blocks.slice(r, i).forEach((n) => {
			n.lazy && e == null || t.aggregate(n._appendPlaceholder(n._blocks?.length));
		}), t;
	}
	_mapPosToBlock(e) {
		let t = "";
		for (let n = 0; n < this._blocks.length; ++n) {
			let r = this._blocks[n], i = t.length;
			if (t += r.displayValue, e <= t.length) return {
				index: n,
				offset: e - i
			};
		}
	}
	_blockStartPos(e) {
		return this._blocks.slice(0, e).reduce((e, t) => e += t.displayValue.length, 0);
	}
	_forEachBlocksInRange(e, t, n) {
		t === void 0 && (t = this.displayValue.length);
		let r = this._mapPosToBlock(e);
		if (r) {
			let e = this._mapPosToBlock(t), i = e && r.index === e.index, a = r.offset, o = e && i ? e.offset : this._blocks[r.index].displayValue.length;
			if (n(this._blocks[r.index], r.index, a, o), e && !i) {
				for (let t = r.index + 1; t < e.index; ++t) n(this._blocks[t], t, 0, this._blocks[t].displayValue.length);
				n(this._blocks[e.index], e.index, 0, e.offset);
			}
		}
	}
	remove(e, t) {
		e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length);
		let n = super.remove(e, t);
		return this._forEachBlocksInRange(e, t, (e, t, r, i) => {
			n.aggregate(e.remove(r, i));
		}), n;
	}
	nearestInputPos(e, t) {
		if (t === void 0 && (t = G.NONE), !this._blocks.length) return 0;
		let n = new Ds(this, e);
		if (t === G.NONE) return n.pushRightBeforeInput() || (n.popState(), n.pushLeftBeforeInput()) ? n.pos : this.displayValue.length;
		if (t === G.LEFT || t === G.FORCE_LEFT) {
			if (t === G.LEFT) {
				if (n.pushRightBeforeFilled(), n.ok && n.pos === e) return e;
				n.popState();
			}
			if (n.pushLeftBeforeInput(), n.pushLeftBeforeRequired(), n.pushLeftBeforeFilled(), t === G.LEFT) {
				if (n.pushRightBeforeInput(), n.pushRightBeforeRequired(), n.ok && n.pos <= e || (n.popState(), n.ok && n.pos <= e)) return n.pos;
				n.popState();
			}
			return n.ok ? n.pos : t === G.FORCE_LEFT ? 0 : (n.popState(), n.ok || (n.popState(), n.ok) ? n.pos : 0);
		}
		return t === G.RIGHT || t === G.FORCE_RIGHT ? (n.pushRightBeforeInput(), n.pushRightBeforeRequired(), n.pushRightBeforeFilled() ? n.pos : t === G.FORCE_RIGHT ? this.displayValue.length : (n.popState(), n.ok || (n.popState(), n.ok) ? n.pos : this.nearestInputPos(e, G.LEFT))) : e;
	}
	totalInputPositions(e, t) {
		e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length);
		let n = 0;
		return this._forEachBlocksInRange(e, t, (e, t, r, i) => {
			n += e.totalInputPositions(r, i);
		}), n;
	}
	maskedBlock(e) {
		return this.maskedBlocks(e)[0];
	}
	maskedBlocks(e) {
		let t = this._maskedBlocks[e];
		return t ? t.map((e) => this._blocks[e]) : [];
	}
	pad(e) {
		let t = new q();
		return this._forEachBlocksInRange(0, this.displayValue.length, (n) => t.aggregate(n.pad(e))), t;
	}
};
Y.DEFAULTS = {
	...J.DEFAULTS,
	lazy: !0,
	placeholderChar: "_"
}, Y.STOP_CHAR = "`", Y.ESCAPE_CHAR = "\\", Y.InputDefinition = ks, Y.FixedDefinition = Os, K.MaskedPattern = Y;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/masked/range.js
var As = class extends Y {
	get _matchFrom() {
		return this.maxLength - String(this.from).length;
	}
	constructor(e) {
		super(e);
	}
	updateOptions(e) {
		super.updateOptions(e);
	}
	_update(e) {
		let { to: t = this.to || 0, from: n = this.from || 0, maxLength: r = this.maxLength || 0, autofix: i = this.autofix, ...a } = e;
		this.to = t, this.from = n, this.maxLength = Math.max(String(t).length, r), this.autofix = i;
		let o = String(this.from).padStart(this.maxLength, "0"), s = String(this.to).padStart(this.maxLength, "0"), c = 0;
		for (; c < s.length && s[c] === o[c];) ++c;
		a.mask = s.slice(0, c).replace(/0/g, "\\0") + "0".repeat(this.maxLength - c), super._update(a);
	}
	get isComplete() {
		return super.isComplete && !!this.value;
	}
	boundaries(e) {
		let t = "", n = "", [, r, i] = e.match(/^(\D*)(\d*)(\D*)/) || [];
		return i && (t = "0".repeat(r.length) + i, n = "9".repeat(r.length) + i), t = t.padEnd(this.maxLength, "0"), n = n.padEnd(this.maxLength, "9"), [t, n];
	}
	doPrepareChar(e, t) {
		t === void 0 && (t = {});
		let n;
		return [e, n] = super.doPrepareChar(e.replace(/\D/g, ""), t), e || (n.skip = !this.isComplete), [e, n];
	}
	_appendCharRaw(e, t) {
		if (t === void 0 && (t = {}), !this.autofix || this.value.length + 1 > this.maxLength) return super._appendCharRaw(e, t);
		let n = String(this.from).padStart(this.maxLength, "0"), r = String(this.to).padStart(this.maxLength, "0"), [i, a] = this.boundaries(this.value + e);
		return Number(a) < this.from ? super._appendCharRaw(n[this.value.length], t) : Number(i) > this.to ? !t.tail && this.autofix === "pad" && this.value.length + 1 < this.maxLength ? super._appendCharRaw(n[this.value.length], t).aggregate(this._appendCharRaw(e, t)) : super._appendCharRaw(r[this.value.length], t) : super._appendCharRaw(e, t);
	}
	doValidate(e) {
		let t = this.value;
		if (t.search(/[^0]/) === -1 && t.length <= this._matchFrom) return !0;
		let [n, r] = this.boundaries(t);
		return this.from <= Number(r) && Number(n) <= this.to && super.doValidate(e);
	}
	pad(e) {
		let t = new q();
		if (this.value.length === this.maxLength) return t;
		let n = this.value, r = this.maxLength - this.value.length;
		if (r) {
			this.reset();
			for (let n = 0; n < r; ++n) t.aggregate(super._appendCharRaw("0", e));
			n.split("").forEach((e) => this._appendCharRaw(e));
		}
		return t;
	}
};
K.MaskedRange = As;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/masked/date.js
var js = "d{.}`m{.}`Y", Ms = class e extends Y {
	static extractPatternOptions(e) {
		let { mask: t, pattern: n, ...r } = e;
		return {
			...r,
			mask: cs(t) ? t : n
		};
	}
	constructor(t) {
		super(e.extractPatternOptions({
			...e.DEFAULTS,
			...t
		}));
	}
	updateOptions(e) {
		super.updateOptions(e);
	}
	_update(t) {
		let { mask: n, pattern: r, blocks: i, ...a } = {
			...e.DEFAULTS,
			...t
		}, o = Object.assign({}, e.GET_DEFAULT_BLOCKS());
		t.min && (o.Y.from = t.min.getFullYear()), t.max && (o.Y.to = t.max.getFullYear()), t.min && t.max && o.Y.from === o.Y.to && (o.m.from = t.min.getMonth() + 1, o.m.to = t.max.getMonth() + 1, o.m.from === o.m.to && (o.d.from = t.min.getDate(), o.d.to = t.max.getDate())), Object.assign(o, this.blocks, i), super._update({
			...a,
			mask: cs(n) ? n : r,
			blocks: o
		});
	}
	doValidate(e) {
		let t = this.date;
		return super.doValidate(e) && (!this.isComplete || this.isDateExist(this.value) && t != null && (this.min == null || this.min <= t) && (this.max == null || t <= this.max));
	}
	isDateExist(e) {
		return this.format(this.parse(e, this), this).indexOf(e) >= 0;
	}
	get date() {
		return this.typedValue;
	}
	set date(e) {
		this.typedValue = e;
	}
	get typedValue() {
		return this.isComplete ? super.typedValue : null;
	}
	set typedValue(e) {
		super.typedValue = e;
	}
	maskEquals(e) {
		return e === Date || super.maskEquals(e);
	}
	optionsIsChanged(t) {
		return super.optionsIsChanged(e.extractPatternOptions(t));
	}
};
Ms.GET_DEFAULT_BLOCKS = () => ({
	d: {
		mask: As,
		from: 1,
		to: 31,
		maxLength: 2
	},
	m: {
		mask: As,
		from: 1,
		to: 12,
		maxLength: 2
	},
	Y: {
		mask: As,
		from: 1900,
		to: 9999
	}
}), Ms.DEFAULTS = {
	...Y.DEFAULTS,
	mask: Date,
	pattern: js,
	format: (e, t) => e ? [
		String(e.getDate()).padStart(2, "0"),
		String(e.getMonth() + 1).padStart(2, "0"),
		e.getFullYear()
	].join(".") : "",
	parse: (e, t) => {
		let [n, r, i] = e.split(".").map(Number);
		return new Date(i, r - 1, n);
	}
}, K.MaskedDate = Ms;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/masked/dynamic.js
var Ns = class e extends J {
	constructor(t) {
		super({
			...e.DEFAULTS,
			...t
		}), this.currentMask = void 0;
	}
	updateOptions(e) {
		super.updateOptions(e);
	}
	_update(e) {
		super._update(e), "mask" in e && (this.exposeMask = void 0, this.compiledMasks = Array.isArray(e.mask) ? e.mask.map((e) => {
			let { expose: t, ...n } = gs(e), r = _s({
				overwrite: this._overwrite,
				eager: this._eager,
				skipInvalid: this._skipInvalid,
				...n
			});
			return t && (this.exposeMask = r), r;
		}) : []);
	}
	_appendCharRaw(e, t) {
		t === void 0 && (t = {});
		let n = this._applyDispatch(e, t);
		return this.currentMask && n.aggregate(this.currentMask._appendChar(e, this.currentMaskFlags(t))), n;
	}
	_applyDispatch(e, t, n) {
		e === void 0 && (e = ""), t === void 0 && (t = {}), n === void 0 && (n = "");
		let r = t.tail && t._beforeTailState != null ? t._beforeTailState._value : this.value, i = this.rawInputValue, a = t.tail && t._beforeTailState != null ? t._beforeTailState._rawInputValue : i, o = i.slice(a.length), s = this.currentMask, c = new q(), l = s?.state;
		return this.currentMask = this.doDispatch(e, { ...t }, n), this.currentMask && (this.currentMask === s ? l && (this.currentMask.state = l) : (this.currentMask.reset(), a && (this.currentMask.append(a, { raw: !0 }), c.tailShift = this.currentMask.value.length - r.length), o && (c.tailShift += this.currentMask.append(o, {
			raw: !0,
			tail: !0
		}).tailShift))), c;
	}
	_appendPlaceholder() {
		let e = this._applyDispatch();
		return this.currentMask && e.aggregate(this.currentMask._appendPlaceholder()), e;
	}
	_appendEager() {
		let e = this._applyDispatch();
		return this.currentMask && e.aggregate(this.currentMask._appendEager()), e;
	}
	appendTail(e) {
		let t = new q();
		return e && t.aggregate(this._applyDispatch("", {}, e)), t.aggregate(this.currentMask ? this.currentMask.appendTail(e) : super.appendTail(e));
	}
	currentMaskFlags(e) {
		return {
			...e,
			_beforeTailState: e._beforeTailState?.currentMaskRef === this.currentMask && e._beforeTailState?.currentMask || e._beforeTailState
		};
	}
	doDispatch(e, t, n) {
		return t === void 0 && (t = {}), n === void 0 && (n = ""), this.dispatch(e, this, t, n);
	}
	doValidate(e) {
		return super.doValidate(e) && (!this.currentMask || this.currentMask.doValidate(this.currentMaskFlags(e)));
	}
	doPrepare(e, t) {
		t === void 0 && (t = {});
		let [n, r] = super.doPrepare(e, t);
		if (this.currentMask) {
			let e;
			[n, e] = super.doPrepare(n, this.currentMaskFlags(t)), r = r.aggregate(e);
		}
		return [n, r];
	}
	doPrepareChar(e, t) {
		t === void 0 && (t = {});
		let [n, r] = super.doPrepareChar(e, t);
		if (this.currentMask) {
			let e;
			[n, e] = super.doPrepareChar(n, this.currentMaskFlags(t)), r = r.aggregate(e);
		}
		return [n, r];
	}
	reset() {
		var e;
		(e = this.currentMask) == null || e.reset(), this.compiledMasks.forEach((e) => e.reset());
	}
	get value() {
		return this.exposeMask ? this.exposeMask.value : this.currentMask ? this.currentMask.value : "";
	}
	set value(e) {
		this.exposeMask ? (this.exposeMask.value = e, this.currentMask = this.exposeMask, this._applyDispatch()) : super.value = e;
	}
	get unmaskedValue() {
		return this.exposeMask ? this.exposeMask.unmaskedValue : this.currentMask ? this.currentMask.unmaskedValue : "";
	}
	set unmaskedValue(e) {
		this.exposeMask ? (this.exposeMask.unmaskedValue = e, this.currentMask = this.exposeMask, this._applyDispatch()) : super.unmaskedValue = e;
	}
	get typedValue() {
		return this.exposeMask ? this.exposeMask.typedValue : this.currentMask ? this.currentMask.typedValue : "";
	}
	set typedValue(e) {
		if (this.exposeMask) {
			this.exposeMask.typedValue = e, this.currentMask = this.exposeMask, this._applyDispatch();
			return;
		}
		let t = String(e);
		this.currentMask && (this.currentMask.typedValue = e, t = this.currentMask.unmaskedValue), this.unmaskedValue = t;
	}
	get displayValue() {
		return this.currentMask ? this.currentMask.displayValue : "";
	}
	get isComplete() {
		return !!this.currentMask?.isComplete;
	}
	get isFilled() {
		return !!this.currentMask?.isFilled;
	}
	remove(e, t) {
		let n = new q();
		return this.currentMask && n.aggregate(this.currentMask.remove(e, t)).aggregate(this._applyDispatch()), n;
	}
	get state() {
		return {
			...super.state,
			_rawInputValue: this.rawInputValue,
			compiledMasks: this.compiledMasks.map((e) => e.state),
			currentMaskRef: this.currentMask,
			currentMask: this.currentMask?.state
		};
	}
	set state(e) {
		let { compiledMasks: t, currentMaskRef: n, currentMask: r, ...i } = e;
		t && this.compiledMasks.forEach((e, n) => e.state = t[n]), n != null && (this.currentMask = n, this.currentMask.state = r), super.state = i;
	}
	extractInput(e, t, n) {
		return this.currentMask ? this.currentMask.extractInput(e, t, n) : "";
	}
	extractTail(e, t) {
		return this.currentMask ? this.currentMask.extractTail(e, t) : super.extractTail(e, t);
	}
	doCommit() {
		this.currentMask && this.currentMask.doCommit(), super.doCommit();
	}
	nearestInputPos(e, t) {
		return this.currentMask ? this.currentMask.nearestInputPos(e, t) : super.nearestInputPos(e, t);
	}
	get overwrite() {
		return this.currentMask ? this.currentMask.overwrite : this._overwrite;
	}
	set overwrite(e) {
		this._overwrite = e;
	}
	get eager() {
		return this.currentMask ? this.currentMask.eager : this._eager;
	}
	set eager(e) {
		this._eager = e;
	}
	get skipInvalid() {
		return this.currentMask ? this.currentMask.skipInvalid : this._skipInvalid;
	}
	set skipInvalid(e) {
		this._skipInvalid = e;
	}
	get autofix() {
		return this.currentMask ? this.currentMask.autofix : this._autofix;
	}
	set autofix(e) {
		this._autofix = e;
	}
	maskEquals(e) {
		return Array.isArray(e) ? this.compiledMasks.every((t, n) => {
			if (!e[n]) return;
			let { mask: r, ...i } = e[n];
			return ps(t, i) && t.maskEquals(r);
		}) : super.maskEquals(e);
	}
	typedValueEquals(e) {
		return !!this.currentMask?.typedValueEquals(e);
	}
};
Ns.DEFAULTS = {
	...J.DEFAULTS,
	dispatch: (e, t, n, r) => {
		if (!t.compiledMasks.length) return;
		let i = t.rawInputValue, a = t.compiledMasks.map((a, o) => {
			let s = t.currentMask === a, c = s ? a.displayValue.length : a.nearestInputPos(a.displayValue.length, G.FORCE_LEFT);
			return a.rawInputValue === i ? s || a.remove(c) : (a.reset(), a.append(i, { raw: !0 })), a.append(e, t.currentMaskFlags(n)), a.appendTail(r), {
				index: o,
				weight: a.rawInputValue.length,
				totalInputPositions: a.totalInputPositions(0, Math.max(c, a.nearestInputPos(a.displayValue.length, G.FORCE_LEFT)))
			};
		});
		return a.sort((e, t) => t.weight - e.weight || t.totalInputPositions - e.totalInputPositions), t.compiledMasks[a[0].index];
	}
}, K.MaskedDynamic = Ns;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/masked/enum.js
var Ps = class e extends Y {
	constructor(t) {
		super({
			...e.DEFAULTS,
			...t
		});
	}
	updateOptions(e) {
		super.updateOptions(e);
	}
	_update(e) {
		let { enum: t, ...n } = e;
		if (t) {
			let e = t.map((e) => e.length), r = Math.min(...e), i = Math.max(...e) - r;
			n.mask = "*".repeat(r), i && (n.mask += "[" + "*".repeat(i) + "]"), this.enum = t;
		}
		super._update(n);
	}
	_appendCharRaw(e, t) {
		t === void 0 && (t = {});
		let n = Math.min(this.nearestInputPos(0, G.FORCE_RIGHT), this.value.length), r = this.enum.filter((t) => this.matchValue(t, this.unmaskedValue + e, n));
		if (r.length) {
			r.length === 1 && this._forEachBlocksInRange(0, this.value.length, (e, n) => {
				let i = r[0][n];
				n >= this.value.length || i === e.value || (e.reset(), e._appendChar(i, t));
			});
			let e = super._appendCharRaw(r[0][this.value.length], t);
			return r.length === 1 && r[0].slice(this.unmaskedValue.length).split("").forEach((t) => e.aggregate(super._appendCharRaw(t))), e;
		}
		return new q({ skip: !this.isComplete });
	}
	extractTail(e, t) {
		return e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length), new Ts("", e);
	}
	remove(e, t) {
		if (e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length), e === t) return new q();
		let n = Math.min(super.nearestInputPos(0, G.FORCE_RIGHT), this.value.length), r;
		for (r = e; r >= 0 && !(this.enum.filter((e) => this.matchValue(e, this.value.slice(n, r), n)).length > 1); --r);
		let i = super.remove(r, t);
		return i.tailShift += r - e, i;
	}
	get isComplete() {
		return this.enum.indexOf(this.value) >= 0;
	}
};
Ps.DEFAULTS = {
	...Y.DEFAULTS,
	matchValue: (e, t, n) => e.indexOf(t, n) === n
}, K.MaskedEnum = Ps, K.MaskedFunction = class extends J {
	updateOptions(e) {
		super.updateOptions(e);
	}
	_update(e) {
		super._update({
			...e,
			validate: e.mask
		});
	}
};
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/masked/number.js
var Fs, Is = class e extends J {
	constructor(t) {
		super({
			...e.DEFAULTS,
			...t
		});
	}
	updateOptions(e) {
		super.updateOptions(e);
	}
	_update(e) {
		super._update(e), this._updateRegExps();
	}
	_updateRegExps() {
		let e = "^" + (this.allowNegative ? "[+|\\-]?" : ""), t = (this.scale ? "(" + fs(this.radix) + "\\d{0," + this.scale + "})?" : "") + "$";
		this._numberRegExp = RegExp(e + "\\d*" + t), this._mapToRadixRegExp = RegExp("[" + this.mapToRadix.map(fs).join("") + "]", "g"), this._thousandsSeparatorRegExp = new RegExp(fs(this.thousandsSeparator), "g");
	}
	_removeThousandsSeparators(e) {
		return e.replace(this._thousandsSeparatorRegExp, "");
	}
	_insertThousandsSeparators(e) {
		let t = e.split(this.radix);
		return t[0] = t[0].replace(/\B(?=(\d{3})+(?!\d))/g, this.thousandsSeparator), t.join(this.radix);
	}
	doPrepareChar(e, t) {
		t === void 0 && (t = {});
		let [n, r] = super.doPrepareChar(this._removeThousandsSeparators(this.scale && this.mapToRadix.length && (t.input && t.raw || !t.input && !t.raw) ? e.replace(this._mapToRadixRegExp, this.radix) : e), t);
		return e && !n && (r.skip = !0), n && !this.allowPositive && !this.value && n !== "-" && r.aggregate(this._appendChar("-")), [n, r];
	}
	_separatorsCount(e, t) {
		t === void 0 && (t = !1);
		let n = 0;
		for (let r = 0; r < e; ++r) this._value.indexOf(this.thousandsSeparator, r) === r && (++n, t && (e += this.thousandsSeparator.length));
		return n;
	}
	_separatorsCountFromSlice(e) {
		return e === void 0 && (e = this._value), this._separatorsCount(this._removeThousandsSeparators(e).length, !0);
	}
	extractInput(e, t, n) {
		return e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length), [e, t] = this._adjustRangeWithSeparators(e, t), this._removeThousandsSeparators(super.extractInput(e, t, n));
	}
	_appendCharRaw(t, n) {
		n === void 0 && (n = {});
		let r = n.tail && n._beforeTailState ? n._beforeTailState._value : this._value, i = this._separatorsCountFromSlice(r);
		this._value = this._removeThousandsSeparators(this.value);
		let a = this._value;
		this._value += t;
		let o = this.number, s = !isNaN(o), c = !1;
		if (s) {
			let t;
			this.min != null && this.min < 0 && this.number < this.min && (t = this.min), this.max != null && this.max > 0 && this.number > this.max && (t = this.max), t != null && (this.autofix ? (this._value = this.format(t, this).replace(e.UNMASKED_RADIX, this.radix), c ||= a === this._value && !n.tail) : s = !1), s &&= !!this._value.match(this._numberRegExp);
		}
		let l;
		s ? l = new q({
			inserted: this._value.slice(a.length),
			rawInserted: c ? "" : t,
			skip: c
		}) : (this._value = a, l = new q()), this._value = this._insertThousandsSeparators(this._value);
		let u = n.tail && n._beforeTailState ? n._beforeTailState._value : this._value, d = this._separatorsCountFromSlice(u);
		return l.tailShift += (d - i) * this.thousandsSeparator.length, l;
	}
	_findSeparatorAround(e) {
		if (this.thousandsSeparator) {
			let t = e - this.thousandsSeparator.length + 1, n = this.value.indexOf(this.thousandsSeparator, t);
			if (n <= e) return n;
		}
		return -1;
	}
	_adjustRangeWithSeparators(e, t) {
		let n = this._findSeparatorAround(e);
		n >= 0 && (e = n);
		let r = this._findSeparatorAround(t);
		return r >= 0 && (t = r + this.thousandsSeparator.length), [e, t];
	}
	remove(e, t) {
		e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length), [e, t] = this._adjustRangeWithSeparators(e, t);
		let n = this.value.slice(0, e), r = this.value.slice(t), i = this._separatorsCount(n.length);
		return this._value = this._insertThousandsSeparators(this._removeThousandsSeparators(n + r)), new q({ tailShift: (this._separatorsCountFromSlice(n) - i) * this.thousandsSeparator.length });
	}
	nearestInputPos(e, t) {
		if (!this.thousandsSeparator) return e;
		switch (t) {
			case G.NONE:
			case G.LEFT:
			case G.FORCE_LEFT: {
				let n = this._findSeparatorAround(e - 1);
				if (n >= 0) {
					let r = n + this.thousandsSeparator.length;
					if (e < r || this.value.length <= r || t === G.FORCE_LEFT) return n;
				}
				break;
			}
			case G.RIGHT:
			case G.FORCE_RIGHT: {
				let t = this._findSeparatorAround(e);
				if (t >= 0) return t + this.thousandsSeparator.length;
			}
		}
		return e;
	}
	doCommit() {
		if (this.value) {
			let e = this.number, t = e;
			this.min != null && (t = Math.max(t, this.min)), this.max != null && (t = Math.min(t, this.max)), t !== e && (this.unmaskedValue = this.format(t, this));
			let n = this.value;
			this.normalizeZeros && (n = this._normalizeZeros(n)), this.padFractionalZeros && this.scale > 0 && (n = this._padFractionalZeros(n)), this._value = n;
		}
		super.doCommit();
	}
	_normalizeZeros(e) {
		let t = this._removeThousandsSeparators(e).split(this.radix);
		return t[0] = t[0].replace(/^(\D*)(0*)(\d*)/, (e, t, n, r) => t + r), e.length && !/\d$/.test(t[0]) && (t[0] += "0"), t.length > 1 && (t[1] = t[1].replace(/0*$/, ""), t[1].length || (t.length = 1)), this._insertThousandsSeparators(t.join(this.radix));
	}
	_padFractionalZeros(e) {
		if (!e) return e;
		let t = e.split(this.radix);
		return t.length < 2 && t.push(""), t[1] = t[1].padEnd(this.scale, "0"), t.join(this.radix);
	}
	doSkipInvalid(t, n, r) {
		n === void 0 && (n = {});
		let i = this.scale === 0 && t !== this.thousandsSeparator && (t === this.radix || t === e.UNMASKED_RADIX || this.mapToRadix.includes(t));
		return super.doSkipInvalid(t, n, r) && !i;
	}
	get unmaskedValue() {
		return this._removeThousandsSeparators(this._normalizeZeros(this.value)).replace(this.radix, e.UNMASKED_RADIX);
	}
	set unmaskedValue(e) {
		super.unmaskedValue = e;
	}
	get typedValue() {
		return this.parse(this.unmaskedValue, this);
	}
	set typedValue(t) {
		this.rawInputValue = this.format(t, this).replace(e.UNMASKED_RADIX, this.radix);
	}
	get number() {
		return this.typedValue;
	}
	set number(e) {
		this.typedValue = e;
	}
	get allowNegative() {
		return this.min != null && this.min < 0 || this.max != null && this.max < 0;
	}
	get allowPositive() {
		return this.min != null && this.min > 0 || this.max != null && this.max > 0;
	}
	typedValueEquals(t) {
		return (super.typedValueEquals(t) || e.EMPTY_VALUES.includes(t) && e.EMPTY_VALUES.includes(this.typedValue)) && (t !== 0 || this.value !== "");
	}
};
Fs = Is, Is.UNMASKED_RADIX = ".", Is.EMPTY_VALUES = [...J.EMPTY_VALUES, 0], Is.DEFAULTS = {
	...J.DEFAULTS,
	mask: Number,
	radix: ",",
	thousandsSeparator: "",
	mapToRadix: [Fs.UNMASKED_RADIX],
	min: -(2 ** 53 - 1),
	max: 2 ** 53 - 1,
	scale: 2,
	normalizeZeros: !0,
	padFractionalZeros: !1,
	parse: Number,
	format: (e) => e.toLocaleString("en-US", {
		useGrouping: !1,
		maximumFractionDigits: 20
	})
}, K.MaskedNumber = Is;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/masked/pipe.js
var Ls = {
	MASKED: "value",
	UNMASKED: "unmaskedValue",
	TYPED: "typedValue"
};
function Rs(e, t, n) {
	t === void 0 && (t = Ls.MASKED), n === void 0 && (n = Ls.MASKED);
	let r = _s(e);
	return (e) => r.runIsolated((r) => (r[t] = e, r[n]));
}
function zs(e, t, n, r) {
	return Rs(t, n, r)(e);
}
K.PIPE_TYPE = Ls, K.createPipe = Rs, K.pipe = zs, K.RepeatBlock = class extends Y {
	get repeatFrom() {
		return (Array.isArray(this.repeat) ? this.repeat[0] : this.repeat === Infinity ? 0 : this.repeat) ?? 0;
	}
	get repeatTo() {
		return (Array.isArray(this.repeat) ? this.repeat[1] : this.repeat) ?? Infinity;
	}
	constructor(e) {
		super(e);
	}
	updateOptions(e) {
		super.updateOptions(e);
	}
	_update(e) {
		let { repeat: t, ...n } = gs(e);
		this._blockOpts = Object.assign({}, this._blockOpts, n);
		let r = _s(this._blockOpts);
		this.repeat = t ?? r.repeat ?? this.repeat ?? Infinity, super._update({
			mask: "m".repeat(Math.max(this.repeatTo === Infinity && this._blocks?.length || 0, this.repeatFrom)),
			blocks: { m: r },
			eager: r.eager,
			overwrite: r.overwrite,
			skipInvalid: r.skipInvalid,
			lazy: r.lazy,
			placeholderChar: r.placeholderChar,
			displayChar: r.displayChar
		});
	}
	_allocateBlock(e) {
		if (e < this._blocks.length) return this._blocks[e];
		if (this.repeatTo === Infinity || this._blocks.length < this.repeatTo) return this._blocks.push(_s(this._blockOpts)), this.mask += "m", this._blocks[this._blocks.length - 1];
	}
	_appendCharRaw(e, t) {
		t === void 0 && (t = {});
		let n = new q();
		for (let s = (r = (i = this._mapPosToBlock(this.displayValue.length))?.index) ?? Math.max(this._blocks.length - 1, 0), c, l; c = (a = this._blocks[s]) ?? (l = !l && this._allocateBlock(s)); ++s) {
			var r, i, a, o;
			let u = c._appendChar(e, {
				...t,
				_beforeTailState: (o = t._beforeTailState) == null || (o = o._blocks) == null ? void 0 : o[s]
			});
			if (u.skip && l) {
				this._blocks.pop(), this.mask = this.mask.slice(1);
				break;
			}
			if (n.aggregate(u), u.consumed) break;
		}
		return n;
	}
	_trimEmptyTail(e, t) {
		e === void 0 && (e = 0);
		let n = Math.max(this._mapPosToBlock(e)?.index || 0, this.repeatFrom, 0), r;
		t != null && (r = this._mapPosToBlock(t)?.index), r ??= this._blocks.length - 1;
		let i = 0;
		for (let e = r; n <= e && !this._blocks[e].unmaskedValue; --e, ++i);
		i && (this._blocks.splice(r - i + 1, i), this.mask = this.mask.slice(i));
	}
	reset() {
		super.reset(), this._trimEmptyTail();
	}
	remove(e, t) {
		e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length);
		let n = super.remove(e, t);
		return this._trimEmptyTail(e, t), n;
	}
	totalInputPositions(e, t) {
		return e === void 0 && (e = 0), t == null && this.repeatTo === Infinity ? Infinity : super.totalInputPositions(e, t);
	}
	get state() {
		return super.state;
	}
	set state(e) {
		this._blocks.length = e._blocks.length, this.mask = this.mask.slice(0, this._blocks.length), super.state = e;
	}
};
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/index.js
try {
	globalThis.IMask = K;
} catch {}
// node_modules/.pnpm/react-imask@7.6.1_react@18.3.1/node_modules/react-imask/esm/mixin.js
var Bs = {
	mask: B.default.oneOfType([
		B.default.array,
		B.default.func,
		B.default.string,
		B.default.instanceOf(RegExp),
		B.default.oneOf([
			Date,
			Number,
			K.Masked
		]),
		B.default.instanceOf(K.Masked)
	]),
	value: B.default.any,
	unmask: B.default.oneOfType([B.default.bool, B.default.oneOf(["typed"])]),
	prepare: B.default.func,
	prepareChar: B.default.func,
	validate: B.default.func,
	commit: B.default.func,
	overwrite: B.default.oneOfType([B.default.bool, B.default.oneOf(["shift"])]),
	eager: B.default.oneOfType([B.default.bool, B.default.oneOf(["append", "remove"])]),
	skipInvalid: B.default.bool,
	onAccept: B.default.func,
	onComplete: B.default.func,
	placeholderChar: B.default.string,
	displayChar: B.default.string,
	lazy: B.default.bool,
	definitions: B.default.object,
	blocks: B.default.object,
	enum: B.default.arrayOf(B.default.string),
	maxLength: B.default.number,
	from: B.default.number,
	to: B.default.number,
	pattern: B.default.string,
	format: B.default.func,
	parse: B.default.func,
	autofix: B.default.oneOfType([B.default.bool, B.default.oneOf(["pad"])]),
	radix: B.default.string,
	thousandsSeparator: B.default.string,
	mapToRadix: B.default.arrayOf(B.default.string),
	scale: B.default.number,
	normalizeZeros: B.default.bool,
	padFractionalZeros: B.default.bool,
	min: B.default.oneOfType([B.default.number, B.default.instanceOf(Date)]),
	max: B.default.oneOfType([B.default.number, B.default.instanceOf(Date)]),
	dispatch: B.default.func,
	inputRef: B.default.oneOfType([B.default.func, B.default.shape({ current: B.default.object })])
}, Vs = Object.keys(Bs).filter((e) => e !== "value"), Hs = [
	"value",
	"unmask",
	"onAccept",
	"onComplete",
	"inputRef"
], Us = Vs.filter((e) => Hs.indexOf(e) < 0);
function Ws(e) {
	var t = class extends N.Component {
		constructor(e) {
			super(e), this._inputRef = this._inputRef.bind(this);
		}
		componentDidMount() {
			this.props.mask && this.initMask();
		}
		componentDidUpdate() {
			let e = this.props, t = this._extractMaskOptionsFromProps(e);
			if (t.mask) this.maskRef ? (this.maskRef.updateOptions(t), "value" in e && e.value !== void 0 && (this.maskValue = e.value)) : this.initMask(t);
			else if (this.destroyMask(), "value" in e && e.value !== void 0) {
				var n;
				(n = this.element) != null && n.isContentEditable && this.element.tagName !== "INPUT" && this.element.tagName !== "TEXTAREA" ? this.element.textContent = e.value : this.element.value = e.value;
			}
		}
		componentWillUnmount() {
			this.destroyMask();
		}
		_inputRef(e) {
			this.element = e, this.props.inputRef && (Object.prototype.hasOwnProperty.call(this.props.inputRef, "current") ? this.props.inputRef.current = e : this.props.inputRef(e));
		}
		initMask(e) {
			e === void 0 && (e = this._extractMaskOptionsFromProps(this.props)), this.maskRef = K(this.element, e).on("accept", this._onAccept.bind(this)).on("complete", this._onComplete.bind(this)), "value" in this.props && this.props.value !== void 0 && (this.maskValue = this.props.value);
		}
		destroyMask() {
			this.maskRef && (this.maskRef.destroy(), delete this.maskRef);
		}
		_extractMaskOptionsFromProps(e) {
			let { ...t } = e;
			return Object.keys(t).filter((e) => Us.indexOf(e) < 0).forEach((e) => {
				delete t[e];
			}), t;
		}
		_extractNonMaskProps(e) {
			let { ...t } = e;
			return Vs.forEach((e) => {
				e !== "maxLength" && delete t[e];
			}), "defaultValue" in t || (t.defaultValue = e.mask ? "" : t.value), delete t.value, t;
		}
		get maskValue() {
			return this.maskRef ? this.props.unmask === "typed" ? this.maskRef.typedValue : this.props.unmask ? this.maskRef.unmaskedValue : this.maskRef.value : "";
		}
		set maskValue(e) {
			this.maskRef && (e = e == null && this.props.unmask !== "typed" ? "" : e, this.props.unmask === "typed" ? this.maskRef.typedValue = e : this.props.unmask ? this.maskRef.unmaskedValue = e : this.maskRef.value = e);
		}
		_onAccept(e) {
			this.props.onAccept && this.maskRef && this.props.onAccept(this.maskValue, this.maskRef, e);
		}
		_onComplete(e) {
			this.props.onComplete && this.maskRef && this.props.onComplete(this.maskValue, this.maskRef, e);
		}
		render() {
			return N.createElement(e, {
				...this._extractNonMaskProps(this.props),
				inputRef: this._inputRef
			});
		}
	};
	let n = (t.displayName = void 0, t.propTypes = void 0, t);
	return n.displayName = "IMask(" + (e.displayName || e.name || "Component") + ")", n.propTypes = Bs, N.forwardRef((e, t) => N.createElement(n, {
		...e,
		ref: t
	}));
}
// node_modules/.pnpm/react-imask@7.6.1_react@18.3.1/node_modules/react-imask/esm/input.js
var Gs = Ws((e) => {
	let { inputRef: t, ...n } = e;
	return N.createElement("input", {
		...n,
		ref: t
	});
}), Ks = N.forwardRef((e, t) => N.createElement(Gs, {
	...e,
	ref: t
})), qs = (e = {}) => Object.entries(e).reduce((e, [t, n]) => (n !== void 0 && (e[t] = n), e), {}), Js = (...e) => (t) => {
	e.filter((e) => typeof e == "function").forEach((e) => e(t));
}, Ys = ({ defaultValue: e, value: t }) => {
	let [n, r] = (0, N.useState)(!!e || e === 0);
	return [!!t || t === 0 || n, (e) => r(!!e.target.value)];
}, Xs = (e, t) => {
	let [n, r] = (0, N.useState)(t || []), i = (e) => (r((t) => [...t, e]), e), a = () => {
		let t = Po(`${e}-`);
		return i(t);
	}, o = (e) => {
		r((t) => t.filter((t) => t !== e));
	};
	return [n, (e) => {
		let [t, n] = (0, N.useState)(e);
		return (0, N.useEffect)(() => (e ? i(e) : t || n(a()), () => o(t)), [t, e]), t;
	}];
}, Zs = (e) => e, Qs = /*#__PURE__*/ N.createContext({
	getControlProps: Zs,
	useSetIsControlGroupEffect: () => {},
	getLabelProps: Zs,
	getDescriptorProps: Zs,
	hasFormGroupProvider: !1
}), $s = () => N.useContext(Qs);
function ec(e) {
	let [t, n] = (0, N.useState)(e);
	return [t, (e) => {
		(0, N.useEffect)(() => n(e), [e]);
	}];
}
function tc({ children: e, controlId: t, isInvalid: n, isValid: r, size: i }) {
	let a = (0, N.useMemo)(() => t || Po("form-field"), [t]), [o, s] = Xs(a), [c, l] = Xs(a), [u, d] = ec(!1), f = {
		getControlProps: (0, N.useCallback)((e) => {
			let t = u ? c : void 0;
			return qs({
				...e,
				"aria-describedby": (0, P.default)(e["aria-describedby"], o) || void 0,
				"aria-labelledby": (0, P.default)(e["aria-labelledby"], t) || void 0,
				id: a
			});
		}, [
			u,
			o,
			c,
			a
		]),
		getLabelProps: (e) => {
			let t = l(e?.id);
			return u ? {
				...e,
				id: t
			} : {
				...e,
				htmlFor: a
			};
		},
		getDescriptorProps: (e) => {
			let t = s(e?.id);
			return {
				...e,
				id: t
			};
		},
		useSetIsControlGroupEffect: d,
		isControlGroup: u,
		controlId: a,
		isInvalid: n,
		isValid: r,
		size: i,
		hasFormGroupProvider: !0
	};
	return /*#__PURE__*/ N.createElement(Qs.Provider, { value: f }, e);
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/constants.js
var nc = {
	SMALL: "sm",
	LARGE: "lg"
}, rc = {
	DEFAULT: "default",
	VALID: "valid",
	INVALID: "invalid",
	WARNING: "warning",
	CRITERIA_EMPTY: "criteria-empty",
	CRITERIA_VALID: "criteria-valid",
	CRITERIA_INVALID: "criteria-invalid"
}, ic = {
	[rc.DEFAULT]: null,
	[rc.VALID]: Jo,
	[rc.INVALID]: Xo,
	[rc.WARNING]: ns,
	[rc.CRITERIA_EMPTY]: ts,
	[rc.CRITERIA_VALID]: Yo,
	[rc.CRITERIA_INVALID]: qo
}, ac = ({ isInvalid: e, isValid: t }) => t ? rc.VALID : e ? rc.INVALID : rc.DEFAULT;
function oc({ type: e, customIcon: t }) {
	if (t) return t;
	let n = ic[e];
	return n ? /*#__PURE__*/ N.createElement(W, { src: n }) : null;
}
oc.propTypes = {
	type: B.default.oneOf(Object.values(rc)),
	customIcon: B.default.node
}, oc.defaultProps = {
	type: void 0,
	customIcon: void 0
};
function sc({ children: e, type: t, icon: n, muted: r, hasIcon: i, ...a }) {
	let o = (0, P.default)(a.className, "pgn__form-text", `pgn__form-text-${t}`, { "text-muted": r });
	return /*#__PURE__*/ N.createElement("div", {
		...a,
		className: o
	}, i && /*#__PURE__*/ N.createElement(oc, {
		customIcon: n,
		type: t
	}), /*#__PURE__*/ N.createElement("div", null, e));
}
sc.propTypes = {
	children: B.default.node.isRequired,
	className: B.default.string,
	hasIcon: B.default.bool,
	type: B.default.oneOf([
		"default",
		"valid",
		"invalid",
		"warning",
		"criteria-empty",
		"criteria-valid",
		"criteria-invalid"
	]),
	icon: B.default.node,
	muted: B.default.bool
}, sc.defaultProps = {
	hasIcon: !0,
	type: "default",
	icon: void 0,
	className: void 0,
	muted: !1
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormControlFeedback.js
function cc({ children: e, ...t }) {
	let { getDescriptorProps: n, isInvalid: r, isValid: i } = $s(), a = n(t), o = (0, P.default)("pgn__form-control-description", t.className), s = t.type || ac({
		isInvalid: r,
		isValid: i
	});
	return /*#__PURE__*/ N.createElement(sc, {
		...a,
		className: o,
		type: s
	}, e);
}
cc.propTypes = {
	children: B.default.node.isRequired,
	className: B.default.string,
	hasIcon: B.default.bool,
	type: B.default.oneOf([
		"default",
		"valid",
		"invalid",
		"warning",
		"criteria-empty",
		"criteria-valid",
		"criteria-invalid"
	]),
	icon: B.default.node,
	muted: B.default.bool
}, cc.defaultProps = {
	hasIcon: !0,
	type: void 0,
	icon: void 0,
	className: void 0,
	muted: !1
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormControlFloatingLabel.js
function lc({ children: e }) {
	let { controlId: t } = $s();
	return /*#__PURE__*/ N.createElement("div", { className: "pgn__form-control-floating-label" }, /*#__PURE__*/ N.createElement("div", { className: "pgn__form-control-floating-label-content" }, /*#__PURE__*/ N.createElement("label", {
		className: "pgn__form-control-floating-label-text",
		htmlFor: t
	}, e)));
}
lc.propTypes = { children: B.default.node.isRequired };
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormControlDecorator.js
function uc({ children: e, location: t }) {
	return /*#__PURE__*/ N.createElement("div", { className: `pgn__form-control-decorator pgn__form-control-decorator-${t}` }, e);
}
uc.propTypes = {
	children: B.default.node.isRequired,
	location: B.default.oneOf(["leading", "trailing"])
}, uc.defaultProps = { location: "leading" };
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormControlDecoratorGroup.js
function dc({ children: e, leadingElement: t, trailingElement: n, floatingLabel: r, className: i, ...a }) {
	let o = $s(a), s = a.size || o.size;
	return /*#__PURE__*/ N.createElement("div", {
		className: (0, P.default)("pgn__form-control-decorator-group", {
			"has-prepended-node": !!t,
			"has-appended-node": !!n,
			"has-leading-element": !!t,
			"has-trailing-element": !!n,
			"has-floating-label": !!r,
			"pgn__form-control-decorator-group-lg": s === nc.LARGE,
			"pgn__form-control-decorator-group-sm": s === nc.SMALL
		}, i),
		...a
	}, e, t && /*#__PURE__*/ N.createElement(uc, { location: "leading" }, t), n && /*#__PURE__*/ N.createElement(uc, { location: "trailing" }, n), r && /*#__PURE__*/ N.createElement(lc, null, r));
}
dc.propTypes = {
	children: B.default.node.isRequired,
	leadingElement: B.default.node,
	trailingElement: B.default.node,
	floatingLabel: B.default.node,
	className: B.default.string,
	size: B.default.oneOf([nc.SMALL, nc.LARGE])
}, dc.defaultProps = {
	leadingElement: void 0,
	trailingElement: void 0,
	floatingLabel: void 0,
	className: void 0,
	size: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormControl.js
var fc = /*#__PURE__*/ N.forwardRef(({ as: e, className: t, controlClassName: n, leadingElement: r, trailingElement: i, floatingLabel: a, autoResize: o, onChange: s, inputMask: c, ...l }, u) => {
	let { isInvalid: d, isValid: f, getControlProps: p, ...m } = $s(), h = N.useRef(), g = u || h, _ = l.size || m.size, [v, y] = Ys({
		defaultValue: l.defaultValue,
		value: l.value
	}), b = (0, N.useCallback)(() => {
		e === "textarea" && o && (!g.current.initialHeight && !g.current.offsets && (g.current.initialHeight = g.current.offsetHeight, g.current.offsets = g.current.offsetHeight - g.current.clientHeight), g.current.style.height = `${g.current.initialHeight}px`, g.current.style.height = `${g.current.scrollHeight + g.current.offsets}px`);
	}, [
		e,
		o,
		g
	]);
	(0, N.useEffect)(() => {
		b();
	}, [b]);
	let x = p({
		...l,
		onBlur: Js(y, l.onBlur)
	});
	return /*#__PURE__*/ N.createElement(dc, {
		size: _,
		leadingElement: r,
		trailingElement: i,
		floatingLabel: a,
		className: t
	}, /*#__PURE__*/ N.createElement(qi, {
		as: c ? Ks : e,
		ref: g,
		size: _,
		isInvalid: d,
		isValid: f,
		className: (0, P.default)(n, { "has-value": v }),
		onChange: (e) => {
			b(), s && s(e);
		},
		mask: c,
		...x
	}));
});
fc.Feedback = cc, fc.Description = cc, fc.propTypes = {
	className: B.default.string,
	as: B.default.elementType,
	onChange: B.default.func,
	defaultValue: B.default.oneOfType([B.default.string, B.default.number]),
	value: B.default.oneOfType([B.default.string, B.default.number]),
	id: B.default.string,
	controlClassName: B.default.string,
	size: B.default.oneOf(["sm", "lg"]),
	leadingElement: B.default.node,
	trailingElement: B.default.node,
	floatingLabel: B.default.node,
	plaintext: B.default.bool,
	isValid: B.default.bool,
	isInvalid: B.default.bool,
	autoResize: B.default.bool,
	inputMask: B.default.string
}, fc.defaultProps = {
	as: "input",
	className: void 0,
	id: void 0,
	controlClassName: void 0,
	onChange: void 0,
	defaultValue: void 0,
	value: void 0,
	size: void 0,
	leadingElement: void 0,
	trailingElement: void 0,
	floatingLabel: void 0,
	plaintext: !1,
	isValid: void 0,
	isInvalid: void 0,
	autoResize: !1,
	inputMask: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormLabel.js
function pc({ children: e, isInline: t = !1, ...n }) {
	let { size: r, isControlGroup: i, getLabelProps: a } = $s(), o = (0, P.default)("pgn__form-label", {
		"pgn__form-label-inline": t,
		"pgn__form-label-lg": r === nc.LARGE,
		"pgn__form-label-sm": r === nc.SMALL
	}, n.className), s = a({
		...n,
		className: o
	}), c = i ? "p" : "label";
	return /*#__PURE__*/ N.createElement(c, s, e);
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormGroup.js
function mc({ children: e, controlId: t, isInvalid: n = !1, isValid: r = !1, size: i, as: a, ...o }) {
	return /*#__PURE__*/ N.createElement(a ?? "div", {
		...o,
		className: (0, P.default)("pgn__form-group", o.className)
	}, /*#__PURE__*/ N.createElement(tc, {
		controlId: t,
		isInvalid: n,
		isValid: r,
		size: i
	}, e));
}
var hc = /*#__PURE__*/ N.createContext({
	getRadioControlProps: (e) => e,
	hasRadioSetProvider: !1
}), gc = () => (0, N.useContext)(hc);
function _c({ children: e, name: t, onBlur: n, onFocus: r, onChange: i, value: a, defaultValue: o }) {
	let s = !o && a !== void 0, c = {
		name: t,
		value: a,
		defaultValue: o,
		getRadioControlProps: (e) => ({
			...e,
			name: t,
			/* istanbul ignore next */
			onBlur: e.onBlur ? Js(n, e.onBlur) : n,
			/* istanbul ignore next */
			onFocus: e.onFocus ? Js(r, e.onFocus) : r,
			/* istanbul ignore next */
			onChange: e.onChange ? Js(i, e.onChange) : i,
			checked: s ? a === e.value : void 0,
			defaultChecked: s ? void 0 : o === e.value
		}),
		onBlur: n,
		onFocus: r,
		onChange: i,
		hasRadioSetProvider: !0
	};
	return /*#__PURE__*/ N.createElement(hc.Provider, { value: c }, e);
}
_c.propTypes = {
	children: B.default.node.isRequired,
	name: B.default.string.isRequired,
	onBlur: B.default.func,
	onFocus: B.default.func,
	onChange: B.default.func,
	value: B.default.string,
	defaultValue: B.default.string
}, _c.defaultProps = {
	onBlur: void 0,
	onFocus: void 0,
	onChange: void 0,
	value: void 0,
	defaultValue: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormRadio.js
var vc = /*#__PURE__*/ N.forwardRef((e, t) => {
	let { getControlProps: n } = $s(), { getRadioControlProps: r, hasRadioSetProvider: i } = gc(), a = n({
		...e,
		className: (0, P.default)("pgn__form-radio-input", e.className)
	});
	return i && (a = r(a)), /*#__PURE__*/ N.createElement("input", {
		...a,
		type: "radio",
		ref: t
	});
});
vc.propTypes = { className: B.default.string }, vc.defaultProps = { className: void 0 };
var yc = /*#__PURE__*/ N.forwardRef(({ children: e, className: t, controlClassName: n, labelClassName: r, description: i, isInvalid: a, isValid: o, ...s }, c) => /*#__PURE__*/ N.createElement(tc, {
	controlId: s.id,
	isInvalid: a,
	isValid: o
}, /*#__PURE__*/ N.createElement("div", { className: (0, P.default)("pgn__form-radio", t, {
	"pgn__form-control-valid": o,
	"pgn__form-control-invalid": a,
	"pgn__form-control-disabled": s.disabled
}) }, /*#__PURE__*/ N.createElement(vc, {
	ref: c,
	className: n,
	...s
}), /*#__PURE__*/ N.createElement("div", null, /*#__PURE__*/ N.createElement(pc, { className: r }, e), i && /*#__PURE__*/ N.createElement(cc, { hasIcon: !1 }, i)))));
yc.propTypes = {
	id: B.default.string,
	children: B.default.node.isRequired,
	className: B.default.string,
	controlClassName: B.default.string,
	labelClassName: B.default.string,
	description: B.default.node,
	isInvalid: B.default.bool,
	isValid: B.default.bool,
	disabled: B.default.bool
}, yc.defaultProps = {
	id: void 0,
	className: void 0,
	controlClassName: void 0,
	labelClassName: void 0,
	description: void 0,
	isInvalid: !1,
	isValid: !1,
	disabled: !1
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormControlSet.js
function bc({ as: e, className: t, isInline: n, children: r, ...i }) {
	return /*#__PURE__*/ N.createElement(e, {
		className: (0, P.default)(t, {
			"pgn__form-control-set": !n,
			"pgn__form-control-set-inline": n
		}),
		...i
	}, r);
}
bc.propTypes = {
	as: B.default.elementType,
	className: B.default.string,
	isInline: B.default.bool,
	children: B.default.node
}, bc.defaultProps = {
	as: "div",
	className: void 0,
	isInline: !1,
	children: null
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormRadioSet.js
function xc({ children: e, name: t, value: n, defaultValue: r, isInline: i, onChange: a, onFocus: o, onBlur: s, ...c }) {
	let { getControlProps: l, useSetIsControlGroupEffect: u } = $s();
	u(!0);
	let d = l(c);
	return /*#__PURE__*/ N.createElement(_c, {
		name: t,
		value: n,
		defaultValue: r,
		onFocus: o,
		onBlur: s,
		onChange: a
	}, /*#__PURE__*/ N.createElement(bc, {
		role: "radiogroup",
		isInline: i,
		...d
	}, e));
}
xc.propTypes = {
	children: B.default.node.isRequired,
	className: B.default.string,
	name: B.default.string.isRequired,
	value: B.default.string,
	defaultValue: B.default.string,
	isInline: B.default.bool,
	onChange: B.default.func,
	onFocus: B.default.func,
	onBlur: B.default.func
}, xc.defaultProps = {
	className: void 0,
	value: void 0,
	defaultValue: void 0,
	isInline: !1,
	onChange: void 0,
	onFocus: void 0,
	onBlur: void 0
};
// node_modules/.pnpm/uuid@9.0.1/node_modules/uuid/dist/esm-browser/rng.js
var Sc, Cc = /* @__PURE__ */ new Uint8Array(16);
function wc() {
	if (!Sc && (Sc = typeof crypto < "u" && crypto.getRandomValues && crypto.getRandomValues.bind(crypto), !Sc)) throw Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
	return Sc(Cc);
}
// node_modules/.pnpm/uuid@9.0.1/node_modules/uuid/dist/esm-browser/stringify.js
var X = [];
for (let e = 0; e < 256; ++e) X.push((e + 256).toString(16).slice(1));
function Tc(e, t = 0) {
	return X[e[t + 0]] + X[e[t + 1]] + X[e[t + 2]] + X[e[t + 3]] + "-" + X[e[t + 4]] + X[e[t + 5]] + "-" + X[e[t + 6]] + X[e[t + 7]] + "-" + X[e[t + 8]] + X[e[t + 9]] + "-" + X[e[t + 10]] + X[e[t + 11]] + X[e[t + 12]] + X[e[t + 13]] + X[e[t + 14]] + X[e[t + 15]];
}
var Ec = { randomUUID: typeof crypto < "u" && crypto.randomUUID && crypto.randomUUID.bind(crypto) };
// node_modules/.pnpm/uuid@9.0.1/node_modules/uuid/dist/esm-browser/v4.js
function Dc(e, t, n) {
	if (Ec.randomUUID && !t && !e) return Ec.randomUUID();
	e ||= {};
	let r = e.random || (e.rng || wc)();
	if (r[6] = r[6] & 15 | 64, r[8] = r[8] & 63 | 128, t) {
		n ||= 0;
		for (let e = 0; e < 16; ++e) t[n + e] = r[e];
		return t;
	}
	return Tc(r);
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/utils/propTypes/utils.js
var Oc = (e, t, n) => ((r, i, a, ...o) => t(r) && r[i] === void 0 ? /* @__PURE__ */ Error(`${a}: ${i} is required when ${n}`) : e(r, i, a, ...o)), kc = (e, t) => t.every((t) => e[t] !== void 0), Ac = (e, t) => Oc(e, (e) => Array.isArray(t) ? kc(e, t) : e[t] === !0, `${t} ${Array.isArray(t) ? "are defined" : "is truthy"}`), jc = /*#__PURE__*/ N.forwardRef(({ className: e, screenReaderText: t, ...n }, r) => {
	let i = {
		...n,
		className: (0, P.default)("pgn__spinner", e),
		role: t ? "status" : void 0
	};
	return /*#__PURE__*/ N.createElement(Ga, {
		...i,
		ref: r
	}, t && /*#__PURE__*/ N.createElement("span", { className: "sr-only" }, t));
});
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/hooks/useArrowKeyNavigationHook.js
function Mc({ event: e, currentIndex: t, activeElement: n }) {
	t !== -1 && (n.click(), e.preventDefault());
}
function Nc({ event: e, currentIndex: t, availableElements: n }) {
	t === -1 && n[0].focus();
	let r;
	(e.key === "ArrowDown" || e.key === "ArrowRight") && (r = n[(t + 1) % n.length]), (e.key === "ArrowUp" || e.key === "ArrowLeft") && (r = t - 1 < 0 ? n[t - 1 + n.length] : n[t - 1]), e.key === "End" && (r = n[n.length - 1]), e.key === "Home" && ([r] = n), r?.focus(), e.preventDefault();
}
function Pc({ event: e, ignoredKeys: t = [], parentNode: n, selectors: r = "a,button,input" }) {
	if (!n) return;
	let { key: i } = e;
	if (![
		"ArrowUp",
		"ArrowDown",
		"ArrowRight",
		"ArrowLeft",
		"Enter",
		"Home",
		"End"
	].includes(i) || t.includes(i)) return;
	let { activeElement: a } = document;
	if (!n.contains(a)) return;
	let o = n.querySelectorAll(r);
	if (!o.length) return;
	let s = Array.from(o).findIndex((e) => e === a);
	i === "Enter" && a && Mc({
		event: e,
		currentIndex: s,
		activeElement: a
	}), Nc({
		event: e,
		currentIndex: s,
		availableElements: o
	});
}
function Fc(e = {}) {
	let { selectors: t, ignoredKeys: n } = e, r = (0, N.useRef)();
	return (0, N.useEffect)(() => {
		let e = (e) => {
			Pc({
				event: e,
				ignoredKeys: n,
				parentNode: r.current,
				selectors: t
			});
		};
		return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e);
	}, [n, t]), r;
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/messages.js
var Ic = ro({
	iconButtonOpened: {
		id: "pgn.FormAutosuggest.iconButtonOpened",
		defaultMessage: "Open the options menu",
		description: "A message shown in case when the autosuggest menu is closed."
	},
	iconButtonClosed: {
		id: "pgn.FormAutosuggest.iconButtonClosed",
		defaultMessage: "Close the options menu",
		description: "A message shown in case when the autosuggest menu is opened."
	}
}), Lc = /*#__PURE__*/ (0, N.forwardRef)(({ children: e, arrowKeyNavigationSelector: t, ignoredArrowKeysNames: n, screenReaderText: r, value: i, isLoading: a, isValueRequired: o, valueRequiredErrorMessageText: s, isSelectionRequired: c, selectionRequiredErrorMessageText: l, hasCustomError: u, customErrorMessageText: d, onChange: f, helpMessage: p, ...m }, h) => {
	let g = Ya(), _ = (0, N.useRef)(), v = Fc({
		selectors: t,
		ignoredKeys: n
	}), [y, b] = (0, N.useState)(!1), [x, S] = (0, N.useState)(!1), [C, w] = (0, N.useState)(!1), [T, E] = (0, N.useState)(!1), [D, O] = (0, N.useState)(i?.userProvidedText || ""), [k, A] = (0, N.useState)([]), [j, M] = (0, N.useState)(null), [P, F] = (0, N.useState)(!0), [I, L] = (0, N.useState)(""), R = (e) => {
		M(e);
	}, ee = () => {
		A([]), b(!1), M(null);
	}, te = (e, t) => {
		let n = e.currentTarget.getAttribute("data-value"), r = e.currentTarget.id;
		w(!0), E(!0), O(n), f && (!i || i && n !== i.selectionValue) && f({
			userProvidedText: n,
			selectionValue: n,
			selectionId: r
		}), ee(), t && t(e);
	};
	function z(t = "") {
		let n = N.Children.map(e, (e) => {
			let { children: t, onClick: n, ...r } = e.props, i = e.props.id ?? Dc();
			return /*#__PURE__*/ N.cloneElement(e, {
				...r,
				children: t,
				"data-value": t,
				onClick: (e) => te(e, n),
				id: i,
				onFocus: () => R(i)
			});
		});
		return t.length > 0 && (n = n.filter((e) => e.props.children.toLowerCase().includes(t.toLowerCase()))), n;
	}
	let ne = () => {
		A(z(D)), F(!0), L(""), b(!0);
	}, re = /*#__PURE__*/ N.createElement(os, {
		className: "pgn__form-autosuggest__icon-button",
		"data-testid": "autosuggest-iconbutton",
		tabIndex: "-1",
		src: y ? es : $o,
		iconAs: W,
		size: "sm",
		variant: "secondary",
		alt: y ? g.formatMessage(Ic.iconButtonClosed) : g.formatMessage(Ic.iconButtonOpened),
		onClick: () => {
			y ? ee() : ne();
		}
	}), ie = () => {
		S(!0);
	}, ae = () => {
		u ? (F(!1), L(d)) : o && !C ? (F(!1), L(s)) : C && c && !T ? (F(!1), L(l)) : (F(!0), L(""));
	};
	(0, N.useImperativeHandle)(h, () => ({ updateErrorStateAndErrorMessage: ae }));
	let oe = () => {
		S(!1), ee(), ae();
	}, se = (e) => {
		x && (e.key === "Escape" ? (e.preventDefault(), _ && _.current.focus(), ee()) : e.key === "Tab" && oe());
	}, ce = (e) => {
		v.current && !v.current.contains(e.target) && x && oe();
	};
	(0, N.useEffect)(() => (document.addEventListener("keydown", se), document.addEventListener("click", ce, !0), () => {
		document.removeEventListener("click", ce, !0), document.removeEventListener("keydown", se);
	})), (0, N.useEffect)(() => {
		O(i ? i.userProvidedText ?? "" : ""), w(!!i && !!i.userProvidedText), E(!!i && !!i.selectionValue);
	}, [i]);
	let le = () => {
		ne();
	}, ue = (e) => {
		let t = e.target.value;
		if (!t.length) {
			O(""), w(!1), E(!1), A([]), ee(), f && f({
				userProvidedText: "",
				selectionValue: "",
				selectionId: ""
			});
			return;
		}
		w(!0);
		let n = z(t);
		A(n);
		let r = n.find((e) => e.props.children.toLowerCase() === t.toLowerCase());
		r ? (E(!0), O(r.props.children), f && f({
			userProvidedText: r.props.children,
			selectionValue: r.props.children,
			selectionId: r.props.id
		})) : (E(!1), O(t), f && f({
			userProvidedText: t,
			selectionValue: "",
			selectionId: ""
		}));
	}, { getControlProps: de } = $s(), fe = de(m);
	return /*#__PURE__*/ N.createElement("div", {
		className: "pgn__form-autosuggest__wrapper",
		ref: v,
		onFocus: ie
	}, /*#__PURE__*/ N.createElement("div", {
		"aria-live": "assertive",
		className: "sr-only",
		"data-testid": "autosuggest-screen-reader-options-count"
	}, `${k.length} options found`), /*#__PURE__*/ N.createElement(tc, {
		controlId: fe.id,
		isInvalid: !P
	}, /*#__PURE__*/ N.createElement(fc, {
		ref: _,
		"aria-expanded": (k.length > 0).toString(),
		"aria-owns": "pgn__form-autosuggest__dropdown-box",
		role: "combobox",
		"aria-autocomplete": "list",
		autoComplete: "off",
		value: D,
		"aria-invalid": I,
		"aria-activedescendant": j,
		onChange: ue,
		onClick: le,
		trailingElement: re,
		"data-testid": "autosuggest-textbox-input",
		...fe
	}), p && P && /*#__PURE__*/ N.createElement(cc, { type: "default" }, p), !P && /*#__PURE__*/ N.createElement(cc, {
		type: "invalid",
		"feedback-for": fe.name
	}, I)), /*#__PURE__*/ N.createElement("ul", {
		id: "pgn__form-autosuggest__dropdown-box",
		className: "pgn__form-autosuggest__dropdown",
		role: "listbox"
	}, a ? /*#__PURE__*/ N.createElement("div", { className: "pgn__form-autosuggest__dropdown-loading" }, /*#__PURE__*/ N.createElement(jc, {
		animation: "border",
		variant: "dark",
		screenReaderText: r,
		"data-testid": "autosuggest-loading-spinner"
	})) : k.length > 0 && k));
});
Lc.defaultProps = {
	arrowKeyNavigationSelector: "a:not(:disabled),li:not(:disabled, .btn-icon),input:not(:disabled)",
	ignoredArrowKeysNames: ["ArrowRight", "ArrowLeft"],
	isLoading: !1,
	className: null,
	floatingLabel: null,
	onChange: null,
	helpMessage: "",
	placeholder: "",
	value: null,
	isValueRequired: !1,
	valueRequiredErrorMessageText: null,
	isSelectionRequired: !1,
	selectionRequiredErrorMessageText: null,
	hasCustomError: !1,
	customErrorMessageText: null,
	readOnly: !1,
	children: null,
	name: "form-autosuggest",
	screenReaderText: "loading"
}, Lc.propTypes = {
	arrowKeyNavigationSelector: B.default.string,
	ignoredArrowKeysNames: B.default.arrayOf(B.default.string),
	isLoading: B.default.bool,
	className: B.default.string,
	floatingLabel: B.default.string,
	onChange: B.default.func,
	helpMessage: B.default.string,
	placeholder: B.default.string,
	value: B.default.shape({
		userProvidedText: B.default.string,
		selectionValue: B.default.string,
		selectionId: B.default.string
	}),
	isValueRequired: B.default.bool,
	valueRequiredErrorMessageText: Ac(B.default.string, "isValueRequired"),
	isSelectionRequired: B.default.bool,
	selectionRequiredErrorMessageText: Ac(B.default.string, "isSelectionRequired"),
	hasCustomError: B.default.bool,
	customErrorMessageText: Ac(B.default.string, "hasCustomError"),
	name: B.default.string,
	readOnly: B.default.bool,
	children: B.default.node,
	screenReaderText: B.default.string
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Menu/MenuItem.js
function Rc({ as: e = "button", children: t, defaultSelected: n = !1, iconAfter: r, iconBefore: i, ...a }) {
	let o = (0, P.default)(a.className, "pgn__menu-item");
	return /*#__PURE__*/ (0, N.createElement)(e, {
		...a,
		className: o
	}, /*#__PURE__*/ N.createElement(N.Fragment, null, i && /*#__PURE__*/ N.createElement(W, {
		className: "btn-icon-before",
		src: i
	}), /*#__PURE__*/ N.createElement("span", { className: "pgn__menu-item-text" }, t), /*#__PURE__*/ N.createElement("span", { className: "pgn__menu-item-content-spacer" }), r && /*#__PURE__*/ N.createElement(W, {
		className: "btn-icon-after",
		src: r
	})));
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormAutosuggestOption.js
function zc({ children: e, className: t, onClick: n, ...r }) {
	return /*#__PURE__*/ N.createElement(Rc, {
		as: "li",
		"data-testid": "autosuggest-optionitem",
		role: "option",
		tabIndex: "-1",
		onClick: n,
		className: (0, P.default)(t, "dropdown-item"),
		...r
	}, e);
}
zc.defaultProps = {
	className: null,
	children: null,
	onClick: null
}, zc.propTypes = {
	className: B.default.string,
	children: B.default.string,
	onClick: B.default.func
};
var Bc = /*#__PURE__*/ N.createContext({
	getCheckboxControlProps: (e) => e,
	hasCheckboxSetProvider: !1
}), Vc = () => (0, N.useContext)(Bc);
function Hc({ children: e, name: t, onBlur: n, onFocus: r, onChange: i, value: a, defaultValue: o }) {
	let s = !o && Array.isArray(a), c = {
		name: t,
		value: a,
		defaultValue: o,
		getCheckboxControlProps: (e) => ({
			...e,
			name: t,
			/* istanbul ignore next */
			onBlur: e.onBlur ? Js(n, e.onBlur) : n,
			/* istanbul ignore next */
			onFocus: e.onFocus ? Js(r, e.onFocus) : r,
			/* istanbul ignore next */
			onChange: e.onChange ? Js(i, e.onChange) : i,
			checked: s ? a.includes(e.value) : void 0,
			defaultChecked: s ? void 0 : o && o.includes(e.value)
		}),
		onBlur: n,
		onFocus: r,
		onChange: i,
		hasCheckboxSetProvider: !0
	};
	return /*#__PURE__*/ N.createElement(Bc.Provider, { value: c }, e);
}
Hc.propTypes = {
	children: B.default.node.isRequired,
	name: B.default.string,
	onBlur: B.default.func,
	onFocus: B.default.func,
	onChange: B.default.func,
	value: B.default.arrayOf(B.default.string),
	defaultValue: B.default.arrayOf(B.default.string)
}, Hc.defaultProps = {
	onBlur: void 0,
	name: void 0,
	onFocus: void 0,
	onChange: void 0,
	value: void 0,
	defaultValue: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormCheckbox.js
var Uc = /*#__PURE__*/ N.forwardRef(({ isIndeterminate: e, ...t }, n) => {
	let { getCheckboxControlProps: r, hasCheckboxSetProvider: i } = Vc(), a = N.useRef(), o = n || a, { getControlProps: s } = $s(), c = s({
		...t,
		className: (0, P.default)("pgn__form-checkbox-input", t.className)
	});
	return i && (c = r(c)), N.useEffect(() => {
		o.current && (o.current.indeterminate = e);
	}, [o, e]), /*#__PURE__*/ N.createElement("input", {
		type: "checkbox",
		...c,
		ref: o
	});
});
Uc.propTypes = {
	isIndeterminate: B.default.bool,
	className: B.default.string
}, Uc.defaultProps = {
	isIndeterminate: !1,
	className: void 0
};
var Wc = /*#__PURE__*/ N.forwardRef(({ children: e, className: t, controlClassName: n, labelClassName: r, description: i, isInvalid: a, isValid: o, controlAs: s, floatLabelLeft: c, ...l }, u) => {
	let { hasCheckboxSetProvider: d } = Vc(), { hasFormGroupProvider: f, useSetIsControlGroupEffect: p, getControlProps: m } = $s();
	p(!0);
	let h = f && !d ? {
		...m({}),
		role: "group"
	} : {}, g = /*#__PURE__*/ N.createElement(s, {
		...l,
		className: n,
		ref: u
	});
	return /*#__PURE__*/ N.createElement(tc, {
		controlId: l.id,
		isInvalid: a,
		isValid: o
	}, /*#__PURE__*/ N.createElement("div", {
		className: (0, P.default)("pgn__form-checkbox", t, {
			"pgn__form-control-valid": o,
			"pgn__form-control-invalid": a,
			"pgn__form-control-disabled": l.disabled,
			"pgn__form-control-label-left": !!c
		}),
		...h
	}, g, /*#__PURE__*/ N.createElement("div", null, /*#__PURE__*/ N.createElement(pc, { className: r }, e), i && /*#__PURE__*/ N.createElement(cc, { hasIcon: !1 }, i))));
});
Wc.propTypes = {
	id: B.default.string,
	children: B.default.node.isRequired,
	className: B.default.string,
	controlClassName: B.default.string,
	labelClassName: B.default.string,
	description: B.default.node,
	isInvalid: B.default.bool,
	isValid: B.default.bool,
	controlAs: B.default.elementType,
	floatLabelLeft: B.default.bool,
	disabled: B.default.bool
}, Wc.defaultProps = {
	id: void 0,
	className: void 0,
	controlClassName: void 0,
	labelClassName: void 0,
	description: void 0,
	isInvalid: !1,
	isValid: !1,
	controlAs: Uc,
	floatLabelLeft: !1,
	disabled: !1
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormSwitch.js
var Gc = /*#__PURE__*/ N.forwardRef(({ isIndeterminate: e, ...t }, n) => {
	let r = N.useRef(), i = n || r, { getControlProps: a } = $s(), o = a({
		...t,
		className: (0, P.default)("pgn__form-switch-input", t.className)
	});
	return N.useEffect(() => {
		i.current && (i.current.indeterminate = e);
	}, [i, e]), /*#__PURE__*/ N.createElement("input", {
		type: "checkbox",
		...o,
		ref: i
	});
});
Gc.propTypes = {
	isIndeterminate: B.default.bool,
	className: B.default.string
}, Gc.defaultProps = {
	isIndeterminate: !1,
	className: void 0
};
var Kc = /*#__PURE__*/ N.forwardRef(({ children: e, className: t, helperText: n, ...r }, i) => /*#__PURE__*/ N.createElement("div", { className: "d-inline-flex flex-column" }, /*#__PURE__*/ N.createElement(Wc, {
	className: (0, P.default)("pgn__form-switch", t),
	...r,
	role: "switch",
	ref: i,
	controlAs: Gc,
	isValid: null,
	isInvalid: null,
	description: null
}, e), n && /*#__PURE__*/ N.createElement("div", { className: "pgn__form-switch-helper-text" }, n)));
Kc.propTypes = {
	children: B.default.node.isRequired,
	className: B.default.string,
	labelClassName: B.default.string,
	helperText: B.default.node,
	floatLabelLeft: B.default.bool
}, Kc.defaultProps = {
	className: void 0,
	labelClassName: void 0,
	helperText: void 0,
	floatLabelLeft: !1
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormCheckboxSet.js
function qc({ children: e, name: t, value: n, defaultValue: r, isInline: i, onChange: a, onFocus: o, onBlur: s, ...c }) {
	let { getControlProps: l, useSetIsControlGroupEffect: u } = $s();
	u(!0);
	let d = l(c);
	return /*#__PURE__*/ N.createElement(Hc, {
		name: t,
		value: n,
		defaultValue: r,
		onFocus: o,
		onBlur: s,
		onChange: a
	}, /*#__PURE__*/ N.createElement(bc, {
		role: "group",
		isInline: i,
		...d
	}, e));
}
qc.propTypes = {
	children: B.default.node.isRequired,
	className: B.default.string,
	name: B.default.string.isRequired,
	value: B.default.arrayOf(B.default.string),
	defaultValue: B.default.arrayOf(B.default.string),
	isInline: B.default.bool,
	onChange: B.default.func,
	onFocus: B.default.func,
	onBlur: B.default.func
}, qc.defaultProps = {
	className: void 0,
	value: void 0,
	defaultValue: void 0,
	isInline: !1,
	onChange: void 0,
	onFocus: void 0,
	onBlur: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormSwitchSet.js
var Jc = qc, Z = aa;
Z.Control = fc, Z.Radio = yc, Z.RadioSet = xc, Z.Autosuggest = Lc, Z.AutosuggestOption = zc, Z.Checkbox = Wc, Z.CheckboxSet = qc, Z.Switch = Kc, Z.SwitchSet = Jc, Z.Label = pc, Z.Group = mc, Z.Text = sc;
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/ModalContext.js
var Yc = /*#__PURE__*/ N.createContext({
	onClose: () => {},
	isOpen: !1,
	isBlocking: !1
});
function Xc({ onClose: e, isOpen: t, isBlocking: n = !1, children: r = null }) {
	let i = (0, N.useMemo)(() => ({
		onClose: e,
		isOpen: t,
		isBlocking: n
	}), [
		e,
		t,
		n
	]);
	return /*#__PURE__*/ N.createElement(Yc.Provider, { value: i }, r);
}
// node_modules/.pnpm/react-remove-scroll-bar@2.3.8_@types+react@18.3.31_react@18.3.1/node_modules/react-remove-scroll-bar/dist/es2015/constants.js
var Zc = "right-scroll-bar-position", Qc = "width-before-scroll-bar", $c = "with-scroll-bars-hidden", el = "--removed-body-scroll-bar-size";
// node_modules/.pnpm/use-callback-ref@1.3.3_@types+react@18.3.31_react@18.3.1/node_modules/use-callback-ref/dist/es2015/assignRef.js
function tl(e, t) {
	return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
// node_modules/.pnpm/use-callback-ref@1.3.3_@types+react@18.3.31_react@18.3.1/node_modules/use-callback-ref/dist/es2015/useRef.js
function nl(e, t) {
	var n = (0, N.useState)(function() {
		return {
			value: e,
			callback: t,
			facade: {
				get current() {
					return n.value;
				},
				set current(e) {
					var t = n.value;
					t !== e && (n.value = e, n.callback(e, t));
				}
			}
		};
	})[0];
	return n.callback = t, n.facade;
}
// node_modules/.pnpm/use-callback-ref@1.3.3_@types+react@18.3.31_react@18.3.1/node_modules/use-callback-ref/dist/es2015/useMergeRef.js
var rl = typeof window < "u" ? N.useLayoutEffect : N.useEffect, il = /* @__PURE__ */ new WeakMap();
function al(e, t) {
	var n = nl(t || null, function(t) {
		return e.forEach(function(e) {
			return tl(e, t);
		});
	});
	return rl(function() {
		var t = il.get(n);
		if (t) {
			var r = new Set(t), i = new Set(e), a = n.current;
			r.forEach(function(e) {
				i.has(e) || tl(e, null);
			}), i.forEach(function(e) {
				r.has(e) || tl(e, a);
			});
		}
		il.set(n, e);
	}, [e]), n;
}
// node_modules/.pnpm/use-sidecar@1.1.3_@types+react@18.3.31_react@18.3.1/node_modules/use-sidecar/dist/es2015/medium.js
function ol(e) {
	return e;
}
function sl(e, t) {
	t === void 0 && (t = ol);
	var n = [], r = !1;
	return {
		read: function() {
			if (r) throw Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
			return n.length ? n[n.length - 1] : e;
		},
		useMedium: function(e) {
			var i = t(e, r);
			return n.push(i), function() {
				n = n.filter(function(e) {
					return e !== i;
				});
			};
		},
		assignSyncMedium: function(e) {
			for (r = !0; n.length;) {
				var t = n;
				n = [], t.forEach(e);
			}
			n = {
				push: function(t) {
					return e(t);
				},
				filter: function() {
					return n;
				}
			};
		},
		assignMedium: function(e) {
			r = !0;
			var t = [];
			if (n.length) {
				var i = n;
				n = [], i.forEach(e), t = n;
			}
			var a = function() {
				var n = t;
				t = [], n.forEach(e);
			}, o = function() {
				return Promise.resolve().then(a);
			};
			o(), n = {
				push: function(e) {
					t.push(e), o();
				},
				filter: function(e) {
					return t = t.filter(e), n;
				}
			};
		}
	};
}
function cl(e, t) {
	return t === void 0 && (t = ol), sl(e, t);
}
function ll(e) {
	e === void 0 && (e = {});
	var t = sl(null);
	return t.options = l({
		async: !0,
		ssr: !1
	}, e), t;
}
// node_modules/.pnpm/use-sidecar@1.1.3_@types+react@18.3.31_react@18.3.1/node_modules/use-sidecar/dist/es2015/exports.js
var ul = function(e) {
	var t = e.sideCar, n = k(e, ["sideCar"]);
	if (!t) throw Error("Sidecar: please provide `sideCar` property to import the right car");
	var r = t.read();
	if (!r) throw Error("Sidecar medium not found");
	return N.createElement(r, l({}, n));
};
ul.isSideCarExport = !0;
function dl(e, t) {
	return e.useMedium(t), ul;
}
// node_modules/.pnpm/react-remove-scroll@2.7.2_@types+react@18.3.31_react@18.3.1/node_modules/react-remove-scroll/dist/es2015/medium.js
var fl = ll(), pl = function() {}, ml = N.forwardRef(function(e, t) {
	var n = N.useRef(null), r = N.useState({
		onScrollCapture: pl,
		onWheelCapture: pl,
		onTouchMoveCapture: pl
	}), i = r[0], a = r[1], o = e.forwardProps, s = e.children, c = e.className, u = e.removeScrollBar, d = e.enabled, f = e.shards, p = e.sideCar, m = e.noRelative, h = e.noIsolation, g = e.inert, _ = e.allowPinchZoom, v = e.as, y = v === void 0 ? "div" : v, b = e.gapMode, x = k(e, [
		"forwardProps",
		"children",
		"className",
		"removeScrollBar",
		"enabled",
		"shards",
		"sideCar",
		"noRelative",
		"noIsolation",
		"inert",
		"allowPinchZoom",
		"as",
		"gapMode"
	]), S = p, C = al([n, t]), w = l(l({}, x), i);
	return N.createElement(N.Fragment, null, d && N.createElement(S, {
		sideCar: fl,
		removeScrollBar: u,
		shards: f,
		noRelative: m,
		noIsolation: h,
		inert: g,
		setCallbacks: a,
		allowPinchZoom: !!_,
		lockRef: n,
		gapMode: b
	}), o ? N.cloneElement(N.Children.only(s), l(l({}, w), { ref: C })) : N.createElement(y, l({}, w, {
		className: c,
		ref: C
	}), s));
});
ml.defaultProps = {
	enabled: !0,
	removeScrollBar: !0,
	inert: !1
}, ml.classNames = {
	fullWidth: Qc,
	zeroRight: Zc
};
// node_modules/.pnpm/focus-lock@1.3.6/node_modules/focus-lock/dist/es2015/constants.js
var hl = "data-focus-lock", gl = "data-focus-lock-disabled", _l = "data-no-focus-lock", vl = "data-autofocus-inside", yl = "data-no-autofocus", bl = {
	width: "1px",
	height: "0px",
	padding: 0,
	overflow: "hidden",
	position: "fixed",
	top: "1px",
	left: "1px"
}, xl = cl({}, function(e) {
	return {
		target: e.target,
		currentTarget: e.currentTarget
	};
}), Sl = cl(), Cl = cl(), wl = ll({
	async: !0,
	ssr: typeof document < "u"
}), Tl = /*#__PURE__*/ (0, N.createContext)(void 0), El = [], Dl = /*#__PURE__*/ (0, N.forwardRef)(function(e, t) {
	var n, r = (0, N.useState)(), i = r[0], a = r[1], o = (0, N.useRef)(), s = (0, N.useRef)(!1), l = (0, N.useRef)(null), u = (0, N.useState)({})[1], d = e.children, f = e.disabled, p = f !== void 0 && f, m = e.noFocusGuards, h = m !== void 0 && m, g = e.persistentFocus, _ = g !== void 0 && g, v = e.crossFrame, y = v === void 0 || v, b = e.autoFocus, x = b === void 0 || b;
	e.allowTextSelection;
	var S = e.group, C = e.className, w = e.whiteList, T = e.hasPositiveIndices, E = e.shards, D = E === void 0 ? El : E, O = e.as, k = O === void 0 ? "div" : O, A = e.lockProps, j = A === void 0 ? {} : A, M = e.sideCar, P = e.returnFocus, F = P !== void 0 && P, I = e.focusOptions, L = e.onActivation, R = e.onDeactivation, ee = (0, N.useState)({})[0], te = (0, N.useCallback)(function(e) {
		var t = e.captureFocusRestore;
		if (!l.current) {
			var n = document?.activeElement;
			l.current = n, n !== document.body && (l.current = t(n));
		}
		o.current && L && L(o.current), s.current = !0, u();
	}, [L]), z = (0, N.useCallback)(function() {
		s.current = !1, R && R(o.current), u();
	}, [R]), ne = (0, N.useCallback)(function(e) {
		var t = l.current;
		if (t) {
			var n = (typeof t == "function" ? t() : t) || document.body, r = typeof F == "function" ? F(n) : F;
			if (r) {
				var i = typeof r == "object" ? r : void 0;
				l.current = null, e ? Promise.resolve().then(function() {
					return n.focus(i);
				}) : n.focus(i);
			}
		}
	}, [F]), re = (0, N.useCallback)(function(e) {
		s.current && xl.useMedium(e);
	}, []), ie = Sl.useMedium, ae = (0, N.useCallback)(function(e) {
		o.current !== e && (o.current = e, a(e));
	}, []), oe = c((n = {}, n[gl] = p && "disabled", n[hl] = S, n), j), se = h !== !0, ce = se && h !== "tail", le = al([t, ae]), ue = (0, N.useMemo)(function() {
		return {
			observed: o,
			shards: D,
			enabled: !p,
			get active() {
				return s.current;
			}
		};
	}, [
		p,
		s,
		D,
		o
	]);
	return /*#__PURE__*/ N.createElement(N.Fragment, null, se && [/*#__PURE__*/ N.createElement("div", {
		key: "guard-first",
		"data-focus-guard": !0,
		tabIndex: p ? -1 : 0,
		style: bl
	}), T ? /*#__PURE__*/ N.createElement("div", {
		key: "guard-nearest",
		"data-focus-guard": !0,
		tabIndex: p ? -1 : 1,
		style: bl
	}) : null], !p && /*#__PURE__*/ N.createElement(M, {
		id: ee,
		sideCar: wl,
		observed: i,
		disabled: p,
		persistentFocus: _,
		crossFrame: y,
		autoFocus: x,
		whiteList: w,
		shards: D,
		onActivation: te,
		onDeactivation: z,
		returnFocus: ne,
		focusOptions: I,
		noFocusGuards: h
	}), /*#__PURE__*/ N.createElement(k, c({ ref: le }, oe, {
		className: C,
		onBlur: ie,
		onFocus: re
	}), /*#__PURE__*/ N.createElement(Tl.Provider, { value: ue }, d)), ce && /*#__PURE__*/ N.createElement("div", {
		"data-focus-guard": !0,
		tabIndex: p ? -1 : 0,
		style: bl
	}));
});
Dl.propTypes = {};
// node_modules/.pnpm/react-focus-lock@2.13.7_@types+react@18.3.31_react@18.3.1/node_modules/react-focus-lock/dist/es2015/util.js
function Ol(e) {
	setTimeout(e, 1);
}
var kl = function(e) {
	return e && "current" in e ? e.current : e;
}, Al = Dl, jl = ll(), Ml = "data-focus-on-hidden", Nl = { preventScroll: !0 }, Pl = N.forwardRef(function(e, t) {
	var n = N.useState(!1), r = n[0], i = n[1], a = N.useState(null), o = a[0], s = a[1], c = e.children, u = e.autoFocus, d = e.shards, f = e.crossFrame, p = e.enabled, m = p === void 0 || p, h = e.scrollLock, g = h === void 0 || h, _ = e.focusLock, v = _ === void 0 || _, y = e.returnFocus, b = y === void 0 || y, x = e.inert, S = e.allowPinchZoom, C = e.sideCar, w = e.className, T = e.shouldIgnore, E = e.preventScrollOnFocus, D = e.style, O = e.as, A = e.gapMode, j = k(e, [
		"children",
		"autoFocus",
		"shards",
		"crossFrame",
		"enabled",
		"scrollLock",
		"focusLock",
		"returnFocus",
		"inert",
		"allowPinchZoom",
		"sideCar",
		"className",
		"shouldIgnore",
		"preventScrollOnFocus",
		"style",
		"as",
		"gapMode"
	]), M = C, P = l(l({}, r), {
		as: O,
		style: D,
		sideCar: C,
		shards: d,
		allowPinchZoom: S,
		gapMode: A,
		inert: x,
		enabled: m && g
	}), F = N.useCallback(function(e) {
		s(e);
	}, []), I = N.useCallback(function() {
		s(null);
	}, []);
	return N.createElement(N.Fragment, null, N.createElement(Al, {
		ref: t,
		sideCar: C,
		disabled: !(m && v),
		returnFocus: b,
		autoFocus: u,
		shards: d,
		crossFrame: f,
		onActivation: F,
		onDeactivation: I,
		className: w,
		whiteList: T,
		lockProps: P,
		focusOptions: E ? Nl : void 0,
		as: ml
	}, c), m && N.createElement(M, l({}, j, {
		sideCar: jl,
		setLockProps: i,
		shards: d,
		activeNode: o
	})));
});
// node_modules/.pnpm/@babel+runtime@7.29.14/node_modules/@babel/runtime/helpers/esm/typeof.js
function Fl(e) {
	"@babel/helpers - typeof";
	return Fl = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, Fl(e);
}
// node_modules/.pnpm/@babel+runtime@7.29.14/node_modules/@babel/runtime/helpers/esm/toPrimitive.js
function Il(e, t) {
	if (Fl(e) != "object" || !e) return e;
	var n;
	if (typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) !== void 0) {
		var r = n.call(e, t || "default");
		if (Fl(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
// node_modules/.pnpm/@babel+runtime@7.29.14/node_modules/@babel/runtime/helpers/esm/toPropertyKey.js
function Ll(e) {
	var t = Il(e, "string");
	return Fl(t) == "symbol" ? t : t + "";
}
// node_modules/.pnpm/@babel+runtime@7.29.14/node_modules/@babel/runtime/helpers/esm/defineProperty.js
function Rl(e, t, n) {
	return (t = Ll(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
// node_modules/.pnpm/react-clientside-effect@1.2.8_react@18.3.1/node_modules/react-clientside-effect/lib/index.es.js
function zl(e, t) {
	function n(e) {
		return e.displayName || e.name || "Component";
	}
	return function(r) {
		var i = [], a;
		function o() {
			a = e(i.map(function(e) {
				return e.props;
			})), t(a);
		}
		var s = /*#__PURE__*/ function(e) {
			re(t, e);
			function t() {
				return e.apply(this, arguments) || this;
			}
			t.peek = function() {
				return a;
			};
			var n = t.prototype;
			return n.componentDidMount = function() {
				i.push(this), o();
			}, n.componentDidUpdate = function() {
				o();
			}, n.componentWillUnmount = function() {
				var e = i.indexOf(this);
				i.splice(e, 1), o();
			}, n.render = function() {
				return /*#__PURE__*/ N.createElement(r, this.props);
			}, t;
		}(N.PureComponent);
		return Rl(s, "displayName", "SideEffect(" + n(r) + ")"), s;
	};
}
// node_modules/.pnpm/focus-lock@1.3.6/node_modules/focus-lock/dist/es2015/utils/array.js
var Bl = function(e) {
	for (var t = Array(e.length), n = 0; n < e.length; ++n) t[n] = e[n];
	return t;
}, Vl = function(e) {
	return Array.isArray(e) ? e : [e];
}, Hl = function(e) {
	return Array.isArray(e) ? e[0] : e;
}, Ul = function(e) {
	if (e.nodeType !== Node.ELEMENT_NODE) return !1;
	var t = window.getComputedStyle(e, null);
	return !t || !t.getPropertyValue ? !1 : t.getPropertyValue("display") === "none" || t.getPropertyValue("visibility") === "hidden";
}, Wl = function(e) {
	return e.parentNode && e.parentNode.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? e.parentNode.host : e.parentNode;
}, Gl = function(e) {
	return e === document || e && e.nodeType === Node.DOCUMENT_NODE;
}, Kl = function(e) {
	return e.hasAttribute("inert");
}, ql = function(e, t) {
	return !e || Gl(e) || !Ul(e) && !Kl(e) && t(Wl(e));
}, Jl = function(e, t) {
	var n = e.get(t);
	if (n !== void 0) return n;
	var r = ql(t, Jl.bind(void 0, e));
	return e.set(t, r), r;
}, Yl = function(e, t) {
	return e && !Gl(e) ? nu(e) ? t(Wl(e)) : !1 : !0;
}, Xl = function(e, t) {
	var n = e.get(t);
	if (n !== void 0) return n;
	var r = Yl(t, Xl.bind(void 0, e));
	return e.set(t, r), r;
}, Zl = function(e) {
	return e.dataset;
}, Ql = function(e) {
	return e.tagName === "BUTTON";
}, $l = function(e) {
	return e.tagName === "INPUT";
}, eu = function(e) {
	return $l(e) && e.type === "radio";
}, tu = function(e) {
	return !$l(e) && !Ql(e) || e.type !== "hidden" && !e.disabled;
}, nu = function(e) {
	var t = e.getAttribute(yl);
	return ![
		!0,
		"true",
		""
	].includes(t);
}, ru = function(e) {
	return !!(e && Zl(e)?.focusGuard);
}, iu = function(e) {
	return !ru(e);
}, au = function(e) {
	return !!e;
}, ou = function(e, t) {
	var n = Math.max(0, e.tabIndex), r = Math.max(0, t.tabIndex), i = n - r, a = e.index - t.index;
	if (i) {
		if (!n) return 1;
		if (!r) return -1;
	}
	return i || a;
}, su = function(e) {
	return e.tabIndex < 0 && !e.hasAttribute("tabindex") ? 0 : e.tabIndex;
}, cu = function(e, t, n) {
	return Bl(e).map(function(e, t) {
		var r = su(e);
		return {
			node: e,
			index: t,
			tabIndex: n && r === -1 ? (e.dataset || {}).focusGuard ? 0 : -1 : r
		};
	}).filter(function(e) {
		return !t || e.tabIndex >= 0;
	}).sort(ou);
}, lu = "button:enabled,select:enabled,textarea:enabled,input:enabled,a[href],area[href],summary,iframe,object,embed,audio[controls],video[controls],[tabindex],[contenteditable],[autofocus]", uu = `${lu}, [data-focus-guard]`, du = function(e, t) {
	return Bl((e.shadowRoot || e).children).reduce(function(e, n) {
		return e.concat(n.matches(t ? uu : lu) ? [n] : [], du(n));
	}, []);
}, fu = function(e, t) {
	return e instanceof HTMLIFrameElement && e.contentDocument?.body ? pu([e.contentDocument.body], t) : [e];
}, pu = function(e, t) {
	return e.reduce(function(e, n) {
		var r, i = du(n, t), a = (r = []).concat.apply(r, i.map(function(e) {
			return fu(e, t);
		}));
		return e.concat(a, n.parentNode ? Bl(n.parentNode.querySelectorAll(lu)).filter(function(e) {
			return e === n;
		}) : []);
	}, []);
}, mu = function(e) {
	return Bl(e.querySelectorAll(`[${vl}]`)).map(function(e) {
		return pu([e]);
	}).reduce(function(e, t) {
		return e.concat(t);
	}, []);
}, hu = function(e, t) {
	return Bl(e).filter(function(e) {
		return Jl(t, e);
	}).filter(function(e) {
		return tu(e);
	});
}, gu = function(e, t) {
	return t === void 0 && (t = /* @__PURE__ */ new Map()), Bl(e).filter(function(e) {
		return Xl(t, e);
	});
}, _u = function(e, t, n) {
	return cu(hu(pu(e, n), t), !0, n);
}, vu = function(e, t) {
	return cu(hu(pu(e), t), !1);
}, yu = function(e, t) {
	return hu(mu(e), t);
}, bu = function(e, t) {
	return e.shadowRoot ? bu(e.shadowRoot, t) : Object.getPrototypeOf(e).contains !== void 0 && Object.getPrototypeOf(e).contains.call(e, t) ? !0 : Bl(e.children).some(function(e) {
		if (e instanceof HTMLIFrameElement) {
			var n = e.contentDocument?.body;
			return n ? bu(n, t) : !1;
		}
		return bu(e, t);
	});
}, xu = function(e) {
	for (var t = /* @__PURE__ */ new Set(), n = e.length, r = 0; r < n; r += 1) for (var i = r + 1; i < n; i += 1) {
		var a = e[r].compareDocumentPosition(e[i]);
		(a & Node.DOCUMENT_POSITION_CONTAINED_BY) > 0 && t.add(i), (a & Node.DOCUMENT_POSITION_CONTAINS) > 0 && t.add(r);
	}
	return e.filter(function(e, n) {
		return !t.has(n);
	});
}, Su = function(e) {
	return e.parentNode ? Su(e.parentNode) : e;
}, Cu = function(e) {
	return Vl(e).filter(Boolean).reduce(function(e, t) {
		var n = t.getAttribute(hl);
		return e.push.apply(e, n ? xu(Bl(Su(t).querySelectorAll(`[${hl}="${n}"]:not([${gl}="disabled"])`))) : [t]), e;
	}, []);
}, wu = function(e) {
	try {
		return e();
	} catch {
		return;
	}
}, Tu = function(e) {
	if (e === void 0 && (e = document), e && e.activeElement) {
		var t = e.activeElement;
		return t.shadowRoot ? Tu(t.shadowRoot) : t instanceof HTMLIFrameElement && wu(function() {
			return t.contentWindow.document;
		}) ? Tu(t.contentWindow.document) : t;
	}
}, Eu = function(e, t) {
	return e === t;
}, Du = function(e, t) {
	return !!Bl(e.querySelectorAll("iframe")).some(function(e) {
		return Eu(e, t);
	});
}, Ou = function(e, t) {
	return t === void 0 && (t = Tu(Hl(e).ownerDocument)), !t || t.dataset && t.dataset.focusGuard ? !1 : Cu(e).some(function(e) {
		return bu(e, t) || Du(e, t);
	});
}, ku = function(e) {
	e === void 0 && (e = document);
	var t = Tu(e);
	return t ? Bl(e.querySelectorAll(`[${_l}]`)).some(function(e) {
		return bu(e, t);
	}) : !1;
}, Au = function(e, t) {
	return t.filter(eu).filter(function(t) {
		return t.name === e.name;
	}).filter(function(e) {
		return e.checked;
	})[0] || e;
}, ju = function(e, t) {
	return eu(e) && e.name ? Au(e, t) : e;
}, Mu = function(e) {
	var t = /* @__PURE__ */ new Set();
	return e.forEach(function(n) {
		return t.add(ju(n, e));
	}), e.filter(function(e) {
		return t.has(e);
	});
}, Nu = function(e) {
	return e[0] && e.length > 1 ? ju(e[0], e) : e[0];
}, Pu = function(e, t) {
	return e.indexOf(ju(t, e));
}, Fu = "NEW_FOCUS", Iu = function(e, t, n, r, i) {
	var a = e.length, o = e[0], s = e[a - 1], c = ru(r);
	if (!(r && e.indexOf(r) >= 0)) {
		var l = r === void 0 ? -1 : n.indexOf(r), u = i ? n.indexOf(i) : l, d = i ? e.indexOf(i) : -1;
		if (l === -1) return d === -1 ? Fu : d;
		if (d === -1) return Fu;
		var f = l - u, p = n.indexOf(o), m = n.indexOf(s), h = Mu(n), g = r === void 0 ? -1 : h.indexOf(r), _ = i ? h.indexOf(i) : g, v = h.filter(function(e) {
			return e.tabIndex >= 0;
		}), y = r === void 0 ? -1 : v.indexOf(r), b = i ? v.indexOf(i) : y, x = y >= 0 && b >= 0 ? b - y : _ - g;
		if (!f && d >= 0 || t.length === 0) return d;
		var S = Pu(e, t[0]), C = Pu(e, t[t.length - 1]);
		if (l <= p && c && Math.abs(f) > 1) return C;
		if (l >= m && c && Math.abs(f) > 1) return S;
		if (f && Math.abs(x) > 1) return d;
		if (l <= p) return C;
		if (l > m) return S;
		if (f) return Math.abs(f) > 1 ? d : (a + d + f) % a;
	}
}, Lu = function(e) {
	return function(t) {
		var n = Zl(t)?.autofocus;
		return t.autofocus || n !== void 0 && n !== "false" || e.indexOf(t) >= 0;
	};
}, Ru = function(e, t, n) {
	var r = gu(e.map(function(e) {
		return e.node;
	}).filter(Lu(n)));
	return r && r.length ? Nu(r) : Nu(gu(t));
}, zu = function(e, t) {
	return t === void 0 && (t = []), t.push(e), e.parentNode && zu(e.parentNode.host || e.parentNode, t), t;
}, Bu = function(e, t) {
	for (var n = zu(e), r = zu(t), i = 0; i < n.length; i += 1) {
		var a = n[i];
		if (r.indexOf(a) >= 0) return a;
	}
	return !1;
}, Vu = function(e, t, n) {
	var r = Vl(e), i = Vl(t), a = r[0], o = !1;
	return i.filter(Boolean).forEach(function(e) {
		o = Bu(o || e, e) || o, n.filter(Boolean).forEach(function(e) {
			var t = Bu(a, e);
			t && (o = !o || bu(t, o) ? t : Bu(t, o));
		});
	}), o;
}, Hu = function(e, t) {
	return e.reduce(function(e, n) {
		return e.concat(yu(n, t));
	}, []);
}, Uu = function(e, t) {
	var n = /* @__PURE__ */ new Map();
	return t.forEach(function(e) {
		return n.set(e.node, e);
	}), e.map(function(e) {
		return n.get(e);
	}).filter(au);
}, Wu = function(e, t) {
	var n = Tu(Vl(e).length > 0 ? document : Hl(e).ownerDocument), r = Cu(e).filter(iu), i = Vu(n || e, e, r), a = /* @__PURE__ */ new Map(), o = vu(r, a), s = o.filter(function(e) {
		var t = e.node;
		return iu(t);
	});
	if (s[0]) {
		var c = vu([i], a).map(function(e) {
			return e.node;
		}), l = Uu(c, s), u = l.map(function(e) {
			return e.node;
		}), d = l.filter(function(e) {
			return e.tabIndex >= 0;
		}).map(function(e) {
			return e.node;
		}), f = Iu(u, d, c, n, t);
		if (f === "NEW_FOCUS") {
			var p = Ru(o, d, Hu(r, a)) || Ru(o, u, Hu(r, a));
			if (p) return { node: p };
			console.warn("focus-lock: cannot find any node to move focus into");
		} else return f === void 0 ? f : l[f];
	}
}, Gu = function(e) {
	var t = Cu(e).filter(iu), n = cu(pu([Vu(e, e, t)], !0), !0, !0), r = pu(t, !1);
	return n.map(function(e) {
		var t = e.node;
		return {
			node: t,
			index: e.index,
			lockItem: r.indexOf(t) >= 0,
			guard: ru(t)
		};
	});
}, Ku = function(e, t) {
	e && ("focus" in e && e.focus(t), "contentWindow" in e && e.contentWindow && e.contentWindow.focus());
}, qu = 0, Ju = !1, Yu = function(e, t, n) {
	n === void 0 && (n = {});
	var r = Wu(e, t);
	if (!Ju && r) {
		if (qu > 2) {
			console.error("FocusLock: focus-fighting detected. Only one focus management system could be active. See https://github.com/theKashey/focus-lock/#focus-fighting"), Ju = !0, setTimeout(function() {
				Ju = !1;
			}, 1);
			return;
		}
		qu++, Ku(r.node, n.focusOptions), qu--;
	}
};
// node_modules/.pnpm/focus-lock@1.3.6/node_modules/focus-lock/dist/es2015/return-focus.js
function Xu(e) {
	if (!e) return null;
	if (typeof WeakRef > "u") return function() {
		return e || null;
	};
	var t = e ? new WeakRef(e) : null;
	return function() {
		return t?.deref() || null;
	};
}
var Zu = function(e) {
	if (!e) return null;
	for (var t = [], n = e; n && n !== document.body;) t.push({
		current: Xu(n),
		parent: Xu(n.parentElement),
		left: Xu(n.previousElementSibling),
		right: Xu(n.nextElementSibling)
	}), n = n.parentElement;
	return {
		element: Xu(e),
		stack: t,
		ownerDocument: e.ownerDocument
	};
}, Qu = function(e) {
	if (e) for (var t = e.stack, n = e.ownerDocument, r = /* @__PURE__ */ new Map(), i = 0, a = t; i < a.length; i++) {
		var o = a[i], s = o.parent?.call(o);
		if (s && n.contains(s)) {
			for (var c = o.left?.call(o), l = o.current(), u = s.contains(l) ? l : void 0, d = o.right?.call(o), f = _u([s], r), p = u ?? c?.nextElementSibling ?? d ?? c; p;) {
				for (var m = 0, h = f; m < h.length; m++) {
					var g = h[m];
					if (p?.contains(g.node)) return g.node;
				}
				p = p.nextElementSibling;
			}
			if (f.length) return f[0].node;
		}
	}
}, $u = function(e) {
	var t = Zu(e);
	return function() {
		return Qu(t);
	};
}, ed = function(e, t, n) {
	if (!e || !t) return console.error("no element or scope given"), {};
	var r = Vl(t);
	if (r.every(function(t) {
		return !bu(t, e);
	})) return console.error("Active element is not contained in the scope"), {};
	var i = n ? _u(r, /* @__PURE__ */ new Map()) : vu(r, /* @__PURE__ */ new Map()), a = i.findIndex(function(t) {
		return t.node === e;
	});
	if (a !== -1) return {
		prev: i[a - 1],
		next: i[a + 1],
		first: i[0],
		last: i[i.length - 1]
	};
}, td = function(e, t) {
	var n = t ? _u(Vl(e), /* @__PURE__ */ new Map()) : vu(Vl(e), /* @__PURE__ */ new Map());
	return {
		first: n[0],
		last: n[n.length - 1]
	};
}, nd = function(e) {
	return Object.assign({
		scope: document.body,
		cycle: !0,
		onlyTabbable: !0
	}, e);
}, rd = function(e, t, n) {
	t === void 0 && (t = {});
	var r = nd(t), i = ed(e, r.scope, r.onlyTabbable);
	if (i) {
		var a = n(i, r.cycle);
		a && Ku(a.node, r.focusOptions);
	}
}, id = function(e, t) {
	t === void 0 && (t = {}), rd(e, t, function(e, t) {
		var n = e.next, r = e.first;
		return n || t && r;
	});
}, ad = function(e, t) {
	t === void 0 && (t = {}), rd(e, t, function(e, t) {
		var n = e.prev, r = e.last;
		return n || t && r;
	});
}, od = function(e, t, n) {
	var r = td(e, t.onlyTabbable ?? !0)[n];
	r && Ku(r.node, t.focusOptions);
}, sd = function(e, t) {
	t === void 0 && (t = {}), od(e, t, "first");
}, cd = function(e, t) {
	t === void 0 && (t = {}), od(e, t, "last");
}, ld = function() {
	return document && document.activeElement === document.body;
}, ud = function() {
	return ld() || ku();
}, dd = null, Q = null, fd = function() {
	return null;
}, pd = null, md = !1, hd = !1, gd = function() {
	return !0;
}, _d = function(e) {
	return (dd.whiteList || gd)(e);
}, vd = function(e, t) {
	pd = {
		observerNode: e,
		portaledElement: t
	};
}, yd = function(e) {
	return pd && pd.portaledElement === e;
};
function bd(e, t, n, r) {
	var i = null, a = e;
	do {
		var o = r[a];
		if (o.guard) o.node.dataset.focusAutoGuard && (i = o);
		else if (o.lockItem) {
			if (a !== e) return;
			i = null;
		} else break;
	} while ((a += n) !== t);
	i && (i.node.tabIndex = 0);
}
var xd = function(e) {
	return e ? !!md : md === "meanwhile";
}, Sd = function e(t, n, r) {
	return n && (n.host === t && (!n.activeElement || r.contains(n.activeElement)) || n.parentNode && e(t, n.parentNode, r));
}, Cd = function(e, t) {
	return t.some(function(t) {
		return Sd(e, t, t);
	});
}, wd = function(e) {
	return vu(e, /* @__PURE__ */ new Map());
}, Td = function(e) {
	return !wd([e.parentNode]).some(function(t) {
		return t.node === e;
	});
}, Ed = function() {
	var e = !1;
	if (dd) {
		var t = dd, n = t.observed, r = t.persistentFocus, i = t.autoFocus, a = t.shards, o = t.crossFrame, s = t.focusOptions, c = t.noFocusGuards, l = n || pd && pd.portaledElement;
		if (ld() && Q && Q !== document.body && (!document.body.contains(Q) || Td(Q))) {
			var u = fd();
			u && u.focus();
		}
		var d = document && document.activeElement;
		if (l) {
			var f = [l].concat(a.map(kl).filter(Boolean));
			if ((!d || _d(d)) && (r || function() {
				if (!xd(o) || !c || !Q || hd) return !1;
				var e = wd(f), t = e.findIndex(function(e) {
					return e.node === Q;
				});
				return t === 0 || t === e.length - 1;
			}() || !ud() || !Q && i) && (l && !(Ou(f) || d && Cd(d, f) || yd(d, l)) && (document && !Q && d && !i ? (d.blur && d.blur(), document.body.focus()) : (e = Yu(f, Q, { focusOptions: s }), pd = {})), Q = document && document.activeElement, Q !== document.body && (fd = $u(Q)), md = !1), document && d !== document.activeElement && document.querySelector("[data-focus-auto-guard]")) {
				var p = document && document.activeElement, m = Gu(f), h = m.map(function(e) {
					return e.node;
				}).indexOf(p);
				h > -1 && (m.filter(function(e) {
					var t = e.guard, n = e.node;
					return t && n.dataset.focusAutoGuard;
				}).forEach(function(e) {
					return e.node.removeAttribute("tabIndex");
				}), bd(h, m.length, 1, m), bd(h, -1, -1, m));
			}
		}
	}
	return e;
}, Dd = function(e) {
	Ed() && e && (e.stopPropagation(), e.preventDefault());
}, Od = function() {
	return Ol(Ed);
}, kd = function(e) {
	var t = e.target, n = e.currentTarget;
	n.contains(t) || vd(n, t);
}, Ad = function() {
	return null;
}, jd = function() {
	hd = !0;
}, Md = function() {
	hd = !1, md = "just", Ol(function() {
		md = "meanwhile";
	});
}, Nd = function() {
	document.addEventListener("focusin", Dd), document.addEventListener("focusout", Od), window.addEventListener("focus", jd), window.addEventListener("blur", Md);
}, Pd = function() {
	document.removeEventListener("focusin", Dd), document.removeEventListener("focusout", Od), window.removeEventListener("focus", jd), window.removeEventListener("blur", Md);
};
function Fd(e) {
	return e.filter(function(e) {
		return !e.disabled;
	});
}
var Id = {
	moveFocusInside: Yu,
	focusInside: Ou,
	focusNextElement: id,
	focusPrevElement: ad,
	focusFirstElement: sd,
	focusLastElement: cd,
	captureFocusRestore: $u
};
function Ld(e) {
	var t = e.slice(-1)[0];
	t && !dd && Nd();
	var n = dd, r = n && t && t.id === n.id;
	dd = t, n && !r && (n.onDeactivation(), e.filter(function(e) {
		return e.id === n.id;
	}).length || n.returnFocus(!t)), t ? (Q = null, r && n.observed === t.observed || t.onActivation(Id), Ed(!0), Ol(Ed)) : (Pd(), Q = null);
}
xl.assignSyncMedium(kd), Sl.assignMedium(Od), Cl.assignMedium(function(e) {
	return e(Id);
}), dl(wl, zl(Fd, Ld)(Ad));
// node_modules/.pnpm/get-nonce@1.0.1/node_modules/get-nonce/dist/es2015/index.js
var Rd = function() {
	if (typeof __webpack_nonce__ < "u") return __webpack_nonce__;
};
// node_modules/.pnpm/react-style-singleton@2.2.3_@types+react@18.3.31_react@18.3.1/node_modules/react-style-singleton/dist/es2015/singleton.js
function zd() {
	if (!document) return null;
	var e = document.createElement("style");
	e.type = "text/css";
	var t = Rd();
	return t && e.setAttribute("nonce", t), e;
}
function Bd(e, t) {
	e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function Vd(e) {
	(document.head || document.getElementsByTagName("head")[0]).appendChild(e);
}
var Hd = function() {
	var e = 0, t = null;
	return {
		add: function(n) {
			e == 0 && (t = zd()) && (Bd(t, n), Vd(t)), e++;
		},
		remove: function() {
			e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
		}
	};
}, Ud = function() {
	var e = Hd();
	return function(t, n) {
		N.useEffect(function() {
			return e.add(t), function() {
				e.remove();
			};
		}, [t && n]);
	};
}, Wd = function() {
	var e = Ud();
	return function(t) {
		var n = t.styles, r = t.dynamic;
		return e(n, r), null;
	};
}, Gd = {
	left: 0,
	top: 0,
	right: 0,
	gap: 0
}, Kd = function(e) {
	return parseInt(e || "", 10) || 0;
}, qd = function(e) {
	var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], r = t[e === "padding" ? "paddingTop" : "marginTop"], i = t[e === "padding" ? "paddingRight" : "marginRight"];
	return [
		Kd(n),
		Kd(r),
		Kd(i)
	];
}, Jd = function(e) {
	if (e === void 0 && (e = "margin"), typeof window > "u") return Gd;
	var t = qd(e), n = document.documentElement.clientWidth, r = window.innerWidth;
	return {
		left: t[0],
		top: t[1],
		right: t[2],
		gap: Math.max(0, r - n + t[2] - t[0])
	};
}, Yd = Wd(), Xd = "data-scroll-locked", Zd = function(e, t, n, r) {
	var i = e.left, a = e.top, o = e.right, s = e.gap;
	return n === void 0 && (n = "margin"), `
  .${$c} {
   overflow: hidden ${r};
   padding-right: ${s}px ${r};
  }
  body[${Xd}] {
    overflow: hidden ${r};
    overscroll-behavior: contain;
    ${[
		t && `position: relative ${r};`,
		n === "margin" && `
    padding-left: ${i}px;
    padding-top: ${a}px;
    padding-right: ${o}px;
    margin-left:0;
    margin-top:0;
    margin-right: ${s}px ${r};
    `,
		n === "padding" && `padding-right: ${s}px ${r};`
	].filter(Boolean).join("")}
  }
  
  .${Zc} {
    right: ${s}px ${r};
  }
  
  .${Qc} {
    margin-right: ${s}px ${r};
  }
  
  .${Zc} .${Zc} {
    right: 0 ${r};
  }
  
  .${Qc} .${Qc} {
    margin-right: 0 ${r};
  }
  
  body[${Xd}] {
    ${el}: ${s}px;
  }
`;
}, Qd = function() {
	var e = parseInt(document.body.getAttribute("data-scroll-locked") || "0", 10);
	return isFinite(e) ? e : 0;
}, $d = function() {
	N.useEffect(function() {
		return document.body.setAttribute(Xd, (Qd() + 1).toString()), function() {
			var e = Qd() - 1;
			e <= 0 ? document.body.removeAttribute(Xd) : document.body.setAttribute(Xd, e.toString());
		};
	}, []);
}, ef = function(e) {
	var t = e.noRelative, n = e.noImportant, r = e.gapMode, i = r === void 0 ? "margin" : r;
	$d();
	var a = N.useMemo(function() {
		return Jd(i);
	}, [i]);
	return N.createElement(Yd, { styles: Zd(a, !t, i, n ? "" : "!important") });
}, tf = !1;
if (typeof window < "u") try {
	var nf = Object.defineProperty({}, "passive", { get: function() {
		return tf = !0, !0;
	} });
	window.addEventListener("test", nf, nf), window.removeEventListener("test", nf, nf);
} catch {
	tf = !1;
}
var rf = tf ? { passive: !1 } : !1, af = function(e) {
	return e.tagName === "TEXTAREA";
}, of = function(e, t) {
	if (!(e instanceof Element)) return !1;
	var n = window.getComputedStyle(e);
	return n[t] !== "hidden" && !(n.overflowY === n.overflowX && !af(e) && n[t] === "visible");
}, sf = function(e) {
	return of(e, "overflowY");
}, cf = function(e) {
	return of(e, "overflowX");
}, lf = function(e, t) {
	var n = t.ownerDocument, r = t;
	do {
		if (typeof ShadowRoot < "u" && r instanceof ShadowRoot && (r = r.host), ff(e, r)) {
			var i = pf(e, r);
			if (i[1] > i[2]) return !0;
		}
		r = r.parentNode;
	} while (r && r !== n.body);
	return !1;
}, uf = function(e) {
	return [
		e.scrollTop,
		e.scrollHeight,
		e.clientHeight
	];
}, df = function(e) {
	return [
		e.scrollLeft,
		e.scrollWidth,
		e.clientWidth
	];
}, ff = function(e, t) {
	return e === "v" ? sf(t) : cf(t);
}, pf = function(e, t) {
	return e === "v" ? uf(t) : df(t);
}, mf = function(e, t) {
	return e === "h" && t === "rtl" ? -1 : 1;
}, hf = function(e, t, n, r, i) {
	var a = mf(e, window.getComputedStyle(t).direction), o = a * r, s = n.target, c = t.contains(s), l = !1, u = o > 0, d = 0, f = 0;
	do {
		if (!s) break;
		var p = pf(e, s), m = p[0], h = p[1] - p[2] - a * m;
		(m || h) && ff(e, s) && (d += h, f += m);
		var g = s.parentNode;
		s = g && g.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? g.host : g;
	} while (!c && s !== document.body || c && (t.contains(s) || t === s));
	return (u && (i && Math.abs(d) < 1 || !i && o > d) || !u && (i && Math.abs(f) < 1 || !i && -o > f)) && (l = !0), l;
}, gf = function(e) {
	return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, _f = function(e) {
	return [e.deltaX, e.deltaY];
}, vf = function(e) {
	return e && "current" in e ? e.current : e;
}, yf = function(e, t) {
	return e[0] === t[0] && e[1] === t[1];
}, bf = function(e) {
	return `
  .block-interactivity-${e} {pointer-events: none;}
  .allow-interactivity-${e} {pointer-events: all;}
`;
}, xf = 0, Sf = [];
function Cf(e) {
	var t = N.useRef([]), n = N.useRef([0, 0]), r = N.useRef(), i = N.useState(xf++)[0], a = N.useState(Wd)[0], o = N.useRef(e);
	N.useEffect(function() {
		o.current = e;
	}, [e]), N.useEffect(function() {
		if (e.inert) {
			document.body.classList.add(`block-interactivity-${i}`);
			var t = M([e.lockRef.current], (e.shards || []).map(vf), !0).filter(Boolean);
			return t.forEach(function(e) {
				return e.classList.add(`allow-interactivity-${i}`);
			}), function() {
				document.body.classList.remove(`block-interactivity-${i}`), t.forEach(function(e) {
					return e.classList.remove(`allow-interactivity-${i}`);
				});
			};
		}
	}, [
		e.inert,
		e.lockRef.current,
		e.shards
	]);
	var s = N.useCallback(function(e, t) {
		if ("touches" in e && e.touches.length === 2 || e.type === "wheel" && e.ctrlKey) return !o.current.allowPinchZoom;
		var i = gf(e), a = n.current, s = "deltaX" in e ? e.deltaX : a[0] - i[0], c = "deltaY" in e ? e.deltaY : a[1] - i[1], l, u = e.target, d = Math.abs(s) > Math.abs(c) ? "h" : "v";
		if ("touches" in e && d === "h" && u.type === "range") return !1;
		var f = window.getSelection(), p = f && f.anchorNode;
		if (p && (p === u || p.contains(u))) return !1;
		var m = lf(d, u);
		if (!m) return !0;
		if (m ? l = d : (l = d === "v" ? "h" : "v", m = lf(d, u)), !m) return !1;
		if (!r.current && "changedTouches" in e && (s || c) && (r.current = l), !l) return !0;
		var h = r.current || l;
		return hf(h, t, e, h === "h" ? s : c, !0);
	}, []), c = N.useCallback(function(e) {
		var n = e;
		if (Sf.length && Sf[Sf.length - 1] === a) {
			var r = "deltaY" in n ? _f(n) : gf(n), i = t.current.filter(function(e) {
				return e.name === n.type && (e.target === n.target || n.target === e.shadowParent) && yf(e.delta, r);
			})[0];
			if (i && i.should) n.cancelable && n.preventDefault();
			else if (!i) {
				var c = (o.current.shards || []).map(vf).filter(Boolean).filter(function(e) {
					return e.contains(n.target);
				});
				(c.length > 0 ? s(n, c[0]) : !o.current.noIsolation) && n.cancelable && n.preventDefault();
			}
		}
	}, []), l = N.useCallback(function(e, n, r, i) {
		var a = {
			name: e,
			delta: n,
			target: r,
			should: i,
			shadowParent: wf(r)
		};
		t.current.push(a), setTimeout(function() {
			t.current = t.current.filter(function(e) {
				return e !== a;
			});
		}, 1);
	}, []), u = N.useCallback(function(e) {
		n.current = gf(e), r.current = void 0;
	}, []), d = N.useCallback(function(t) {
		l(t.type, _f(t), t.target, s(t, e.lockRef.current));
	}, []), f = N.useCallback(function(t) {
		l(t.type, gf(t), t.target, s(t, e.lockRef.current));
	}, []);
	N.useEffect(function() {
		return Sf.push(a), e.setCallbacks({
			onScrollCapture: d,
			onWheelCapture: d,
			onTouchMoveCapture: f
		}), document.addEventListener("wheel", c, rf), document.addEventListener("touchmove", c, rf), document.addEventListener("touchstart", u, rf), function() {
			Sf = Sf.filter(function(e) {
				return e !== a;
			}), document.removeEventListener("wheel", c, rf), document.removeEventListener("touchmove", c, rf), document.removeEventListener("touchstart", u, rf);
		};
	}, []);
	var p = e.removeScrollBar, m = e.inert;
	return N.createElement(N.Fragment, null, m ? N.createElement(a, { styles: bf(i) }) : null, p ? N.createElement(ef, {
		noRelative: e.noRelative,
		gapMode: e.gapMode
	}) : null);
}
function wf(e) {
	for (var t = null; e !== null;) e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
	return t;
}
dl(fl, Cf);
// node_modules/.pnpm/aria-hidden@1.2.6/node_modules/aria-hidden/dist/es2015/index.js
var Tf = function(e) {
	return typeof document > "u" ? null : (Array.isArray(e) ? e[0] : e).ownerDocument.body;
}, Ef = /* @__PURE__ */ new WeakMap(), Df = /* @__PURE__ */ new WeakMap(), Of = {}, kf = 0, Af = function(e) {
	return e && (e.host || Af(e.parentNode));
}, jf = function(e, t) {
	return t.map(function(t) {
		if (e.contains(t)) return t;
		var n = Af(t);
		return n && e.contains(n) ? n : (console.error("aria-hidden", t, "in not contained inside", e, ". Doing nothing"), null);
	}).filter(function(e) {
		return !!e;
	});
}, Mf = function(e, t, n, r) {
	var i = jf(t, Array.isArray(e) ? e : [e]);
	Of[n] || (Of[n] = /* @__PURE__ */ new WeakMap());
	var a = Of[n], o = [], s = /* @__PURE__ */ new Set(), c = new Set(i), l = function(e) {
		e && !s.has(e) && (s.add(e), l(e.parentNode));
	};
	i.forEach(l);
	var u = function(e) {
		e && !c.has(e) && Array.prototype.forEach.call(e.children, function(e) {
			if (s.has(e)) u(e);
			else try {
				var t = e.getAttribute(r), i = t !== null && t !== "false", c = (Ef.get(e) || 0) + 1, l = (a.get(e) || 0) + 1;
				Ef.set(e, c), a.set(e, l), o.push(e), c === 1 && i && Df.set(e, !0), l === 1 && e.setAttribute(n, "true"), i || e.setAttribute(r, "true");
			} catch (t) {
				console.error("aria-hidden: cannot operate on ", e, t);
			}
		});
	};
	return u(t), s.clear(), kf++, function() {
		o.forEach(function(e) {
			var t = Ef.get(e) - 1, i = a.get(e) - 1;
			Ef.set(e, t), a.set(e, i), t || (Df.has(e) || e.removeAttribute(r), Df.delete(e)), i || e.removeAttribute(n);
		}), kf--, kf || (Ef = /* @__PURE__ */ new WeakMap(), Ef = /* @__PURE__ */ new WeakMap(), Df = /* @__PURE__ */ new WeakMap(), Of = {});
	};
}, Nf = function(e, t, n) {
	n === void 0 && (n = "data-aria-hidden");
	var r = Array.from(Array.isArray(e) ? e : [e]), i = t || Tf(e);
	return i ? (r.push.apply(r, Array.from(i.querySelectorAll("[aria-live], script"))), Mf(r, i, n, "aria-hidden")) : function() {
		return null;
	};
}, Pf = Wd(), Ff = "\n [" + Ml + "] {\n   pointer-events: none !important;\n }\n", If = function() {
	return N.createElement(Pf, { styles: Ff });
}, Lf = function(e) {
	return "current" in e ? e.current : e;
};
function Rf(e) {
	var t = e.setLockProps, n = e.onEscapeKey, r = e.onClickOutside, i = e.shards, a = e.onActivation, o = e.onDeactivation, s = e.noIsolation, c = e.activeNode, l = (0, N.useRef)(null), u = (0, N.useRef)(0);
	return N.useEffect(function() {
		var e = function(e) {
			e.defaultPrevented || (e.code === "Escape" || e.key === "Escape" || e.keyCode === 27) && n && n(e);
		}, t = function(e) {
			e.defaultPrevented || e.target === l.current || e instanceof MouseEvent && e.button !== 0 || i && i.map(Lf).some(function(t) {
				return t && t.contains(e.target) || t === e.target;
			}) || r && r(e);
		}, a = function(e) {
			t(e), u.current = e.touches.length;
		}, o = function(e) {
			u.current = e.touches.length;
		};
		if (c) return c.ownerDocument.addEventListener("keydown", e), c.ownerDocument.addEventListener("mousedown", t), c.ownerDocument.addEventListener("touchstart", a), c.ownerDocument.addEventListener("touchend", o), function() {
			c.ownerDocument.removeEventListener("keydown", e), c.ownerDocument.removeEventListener("mousedown", t), c.ownerDocument.removeEventListener("touchstart", a), c.ownerDocument.removeEventListener("touchend", o);
		};
	}, [
		c,
		r,
		n
	]), (0, N.useEffect)(function() {
		if (c) return a && a(c), function() {
			o && o();
		};
	}, [!!c]), (0, N.useEffect)(function() {
		if (!s && c) return Nf(d([c], (i || []).map(Lf)), c.ownerDocument.body, Ml);
	}, [c, s]), (0, N.useEffect)(function() {
		return t({
			onMouseDown: function(e) {
				l.current = e.target;
			},
			onTouchStart: function(e) {
				l.current = e.target;
			}
		}), function() {
			t(!1);
		};
	}, []), N.createElement(If, null);
}
// node_modules/.pnpm/react-focus-on@3.10.2_@types+react@18.3.31_react@18.3.1/node_modules/react-focus-on/dist/es2015/sidecar.js
var zf = dl(jl, Rf), Bf = function(e) {
	return N.createElement(zf, l({}, e));
}, Vf = N.forwardRef(function(e, t) {
	return N.createElement(Pl, l({}, e, {
		ref: t,
		sideCar: Bf
	}));
}), Hf = class extends N.Component {
	constructor(e) {
		// istanbul ignore if
		if (super(e), this.rootName = "paragon-portal-root", typeof document > "u") this.rootElement = null;
		else if (document.getElementById(this.rootName)) this.rootElement = document.getElementById(this.rootName);
		else {
			let e = document.createElement("div");
			e.setAttribute("id", this.rootName), this.rootElement = document.body.appendChild(e);
		}
	}
	render() {
		// istanbul ignore next
		return this.rootElement ? /*#__PURE__*/ ye.createPortal(this.props.children, this.rootElement) : null;
	}
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/ModalLayer.js
function Uf({ onClick: e }) {
	return /*#__PURE__*/ N.createElement("div", {
		className: "pgn__modal-backdrop",
		onClick: e,
		onKeyDown: e,
		"data-testid": "modal-backdrop",
		role: "presentation"
	});
}
// istanbul ignore next
function Wf({ children: e = null }) {
	return /*#__PURE__*/ N.createElement("div", { className: "pgn__modal-content-container" }, e);
}
function Gf({ children: e, onClose: t, isOpen: n, isBlocking: r = !1, zIndex: i }) {
	if ((0, N.useEffect)(() => (n ? document.body.classList.add("pgn__hidden-scroll-padding-right") : document.body.classList.remove("pgn__hidden-scroll-padding-right"), () => {
		document.body.classList.remove("pgn__hidden-scroll-padding-right");
	}), [n]), !n) return null;
	let a = r ? void 0 : t;
	return /*#__PURE__*/ N.createElement(Xc, {
		onClose: t,
		isOpen: n,
		isBlocking: r
	}, /*#__PURE__*/ N.createElement(Hf, null, /*#__PURE__*/ N.createElement(Vf, {
		allowPinchZoom: !0,
		scrollLock: !0,
		enabled: n,
		onEscapeKey: a,
		onClickOutside: a,
		className: (0, P.default)("pgn__modal-layer", i ? `zindex-${i}` : "")
	}, /*#__PURE__*/ N.createElement(Wf, null, /*#__PURE__*/ N.createElement(Uf, { onClick: a }), e))));
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/ModalCloseButton.js
var Kf = /*#__PURE__*/ N.forwardRef(({ as: e, children: t, ...n }, r) => {
	let { onClose: i } = (0, N.useContext)(Yc), a = e, o = {
		...n,
		className: (0, P.default)("pgn__modal-close-button", n.className),
		onClick: () => {
			i(), n.onClick && n.onClick();
		},
		ref: r
	};
	return /*#__PURE__*/ N.createElement(a, o, t);
});
Kf.propTypes = {
	as: B.default.elementType,
	children: B.default.node,
	className: B.default.string,
	onClick: B.default.func
}, Kf.defaultProps = {
	as: Ho,
	onClick: void 0,
	className: void 0,
	children: null
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/ModalDialogHeader.js
var qf = /*#__PURE__*/ N.forwardRef(({ as: e = "div", children: t, ...n }, r) => /*#__PURE__*/ N.createElement(e, {
	...n,
	ref: r,
	className: (0, P.default)("pgn__modal-header", n.className)
}, t));
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/ModalDialogTitle.js
function Jf({ as: e, children: t, ...n }) {
	return /*#__PURE__*/ N.createElement(e, {
		...n,
		className: (0, P.default)("pgn__modal-title", n.className)
	}, t);
}
Jf.propTypes = {
	as: B.default.elementType,
	children: B.default.node.isRequired,
	className: B.default.string
}, Jf.defaultProps = {
	as: "h2",
	className: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/ModalDialogFooter.js
function Yf({ as: e, children: t, ...n }) {
	return /*#__PURE__*/ N.createElement(e, {
		...n,
		className: (0, P.default)("pgn__modal-footer", n.className)
	}, t);
}
Yf.propTypes = {
	as: B.default.elementType,
	children: B.default.node.isRequired,
	className: B.default.string
}, Yf.defaultProps = {
	as: "div",
	className: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/hooks/useIsVisibleHook.js
var Xf = (e = !0) => {
	let t = (0, N.useRef)(null), [n, r] = (0, N.useState)(e);
	return (0, N.useEffect)(() => {
		try {
			if (t.current) {
				let e = new IntersectionObserver((e) => {
					e.forEach(({ isIntersecting: e }) => {
						r(e);
					});
				}, {});
				return e.observe(t.current), () => {
					e.disconnect();
				};
			}
		} catch (e) {
			if (!(e instanceof ReferenceError)) throw e;
		}
		return () => {};
	}, []), [n, t];
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/ModalDialogBody.js
function Zf({ as: e, children: t, ...n }) {
	let [r, i] = Xf(), [a, o] = Xf(), s = (0, P.default)("pgn__modal-body", n.className, {
		"pgn__modal-body-scroll-top": r,
		"pgn__modal-body-scroll-bottom": a
	});
	return /*#__PURE__*/ N.createElement(e, {
		...n,
		className: s
	}, /*#__PURE__*/ N.createElement(N.Fragment, null, /*#__PURE__*/ N.createElement("div", { ref: i }), /*#__PURE__*/ N.createElement("div", { className: "pgn__modal-body-content" }, t), /*#__PURE__*/ N.createElement("div", { ref: o })));
}
Zf.propTypes = {
	as: B.default.elementType,
	children: B.default.node.isRequired,
	className: B.default.string
}, Zf.defaultProps = {
	as: "div",
	className: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/ModalDialogHeroContent.js
function Qf({ as: e, children: t, ...n }) {
	return /*#__PURE__*/ N.createElement(e, {
		...n,
		className: (0, P.default)("pgn__modal-hero-content", n.className)
	}, t);
}
Qf.propTypes = {
	as: B.default.elementType,
	children: B.default.node.isRequired,
	className: B.default.string
}, Qf.defaultProps = {
	as: "div",
	className: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/ModalDialogHeroBackground.js
function $f({ as: e, backgroundSrc: t, children: n, ...r }) {
	return /*#__PURE__*/ N.createElement(e, {
		...r,
		className: (0, P.default)("pgn__modal-hero-bg", r.className),
		style: {
			backgroundImage: t ? `url(${t})` : void 0,
			...r.style
		}
	}, n);
}
$f.propTypes = {
	as: B.default.elementType,
	backgroundSrc: B.default.string,
	children: B.default.node,
	className: B.default.string,
	style: B.default.shape({})
}, $f.defaultProps = {
	as: "div",
	backgroundSrc: void 0,
	children: null,
	className: void 0,
	style: {}
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/ModalDialogHero.js
function ep({ as: e, children: t, ...n }) {
	return /*#__PURE__*/ N.createElement(e, {
		...n,
		className: (0, P.default)("pgn__modal-hero", n.className)
	}, t);
}
ep.propTypes = {
	as: B.default.elementType,
	children: B.default.node.isRequired,
	className: B.default.string
}, ep.defaultProps = {
	as: "div",
	className: void 0
}, ep.Content = Qf, ep.Background = $f;
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/messages.js
var tp = ro({ closeButtonText: {
	id: "pgn.Modal.closeButon",
	defaultMessage: "Close",
	description: "Accessible name for the close button in the modal dialog"
} });
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/ModalDialog.js
function np({ children: e, title: t, isOpen: n = !1, onClose: r, size: i = "md", variant: a = "default", hasCloseButton: o = !0, closeLabel: s, isFullscreenScroll: c = !1, className: l, isFullscreenOnMobile: u = !1, isBlocking: d = !1, zIndex: f, isOverflowVisible: p }) {
	let m = Ya(), h = s || m.formatMessage(tp.closeButtonText), g = Mo({ query: "(max-width: 767.98px)" }), _ = u && g;
	return /*#__PURE__*/ N.createElement(Gf, {
		isOpen: n,
		onClose: r,
		isBlocking: d,
		zIndex: f
	}, /*#__PURE__*/ N.createElement("div", {
		role: "dialog",
		"aria-label": t,
		className: (0, P.default)("pgn__modal", {
			[`pgn__modal-${_ ? "fullscreen" : i}`]: i,
			[`pgn__modal-${a}`]: a,
			"pgn__modal-scroll-fullscreen": c,
			"pgn__modal-visible-overflow": p
		}, l)
	}, o && /*#__PURE__*/ N.createElement("div", { className: "pgn__modal-close-container" }, /*#__PURE__*/ N.createElement(Kf, {
		as: os,
		iconAs: W,
		invertColors: a === "dark",
		src: Xo,
		alt: h
	})), e));
}
np.Header = qf, np.Title = Jf, np.Footer = Yf, np.CloseButton = Kf, np.Body = Zf, np.Hero = ep;
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/hooks/useWindowSizeHook.js
function rp() {
	let [e, t] = (0, N.useState)({
		width: void 0,
		height: void 0
	});
	return (0, N.useLayoutEffect)(() => {
		function e() {
			t({
				width: globalThis.innerWidth,
				height: globalThis.innerHeight
			});
		}
		return globalThis.addEventListener("resize", e), e(), () => globalThis.removeEventListener("resize", e);
	}, []), e;
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/StandardModal.js
var ip = "Close";
function ap({ children: e, footerNode: t, beforeBodyNode: n, afterBodyNode: r, ...i }) {
	return /*#__PURE__*/ N.createElement(np, { ...i }, /*#__PURE__*/ N.createElement(np.Header, null, /*#__PURE__*/ N.createElement(np.Title, null, i.title)), n, /*#__PURE__*/ N.createElement(np.Body, null, e), r, t && /*#__PURE__*/ N.createElement(np.Footer, null, t));
}
ap.propTypes = {
	children: B.default.node.isRequired,
	title: B.default.string.isRequired,
	onClose: B.default.func.isRequired,
	isOpen: B.default.bool,
	hasCloseButton: B.default.bool,
	size: B.default.oneOf([
		"sm",
		"md",
		"lg",
		"xl",
		"fullscreen"
	]),
	variant: B.default.oneOf([
		"default",
		"warning",
		"danger",
		"success",
		"dark"
	]),
	closeLabel: B.default.string,
	className: B.default.string,
	isFullscreenScroll: B.default.bool,
	footerNode: B.default.node,
	beforeBodyNode: B.default.node,
	afterBodyNode: B.default.node
}, ap.defaultProps = {
	isOpen: !1,
	hasCloseButton: !0,
	size: "md",
	variant: "default",
	closeLabel: ip,
	className: void 0,
	isFullscreenScroll: !1,
	footerNode: null,
	beforeBodyNode: null,
	afterBodyNode: null
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Nav/index.js
function op(e) {
	return /*#__PURE__*/ N.createElement(ka, { ...e });
}
function sp(e) {
	return /*#__PURE__*/ N.createElement(Ca, { ...e });
}
function cp(e) {
	return /*#__PURE__*/ N.createElement(Ea, { ...e });
}
op.propTypes = {
	cardHeaderBsPrefix: B.default.string,
	defaultActiveKey: B.default.oneOfType([B.default.string, B.default.number]),
	activeKey: B.default.oneOfType([B.default.string, B.default.number]),
	as: B.default.elementType,
	fill: B.default.bool,
	justify: B.default.bool,
	navbar: B.default.bool,
	onKeyDown: B.default.func,
	onSelect: B.default.func,
	role: B.default.string,
	variant: B.default.oneOf(["tabs", "pills"]),
	bsPrefix: B.default.string
}, sp.propTypes = {
	role: B.default.string,
	as: B.default.elementType,
	bsPrefix: B.default.string
}, cp.propTypes = {
	onSelect: B.default.string,
	active: B.default.bool,
	as: B.default.elementType,
	disabled: B.default.bool,
	eventKey: B.default.oneOfType([B.default.string, B.default.number]),
	href: B.default.string,
	role: B.default.string,
	bsPrefix: B.default.string
}, B.default.string.isRequired, B.default.node.isRequired, B.default.bool, B.default.bool, B.default.string, B.default.oneOf(["dark"]), B.default.func, B.default.bool, B.default.string, B.default.string, op.defaultProps = { ...ka.defaultProps }, { ...ja.defaultProps }, sp.defaultProps = { ...Ca.defaultProps }, cp.defaultProps = { ...Ea.defaultProps }, op.Item = sp, op.Link = cp;
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Stepper/StepperContext.js
var lp = /*#__PURE__*/ N.createContext({ activeKey: "" }), up = (e, t) => {
	let n = [];
	switch (t.type) {
		case "remove": return e.filter((e) => e.eventKey !== t.eventKey);
		default: return n = e.some((e) => e.eventKey === t.step.eventKey) ? e.map((e) => e.eventKey === t.step.eventKey ? t.step : e) : [...e, t.step], e.some((e) => e.index) ? n.sort((e, t) => e.index > t.index ? 1 : -1) : n;
	}
};
function dp({ children: e, activeKey: t }) {
	let [n, r] = (0, N.useReducer)(up, []), [i, a] = (0, N.useState)(0), o = (0, N.useCallback)((e) => r({
		step: e,
		type: "register"
	}), []), s = (0, N.useCallback)((e) => r({
		eventKey: e,
		type: "remove"
	}), []);
	return (0, N.useEffect)(() => {
		let e = n.findIndex((e) => e.eventKey === t);
		a((t) => e >= t ? e : t);
	}, [t, n]), /*#__PURE__*/ N.createElement(lp.Provider, { value: {
		activeKey: t,
		registerStep: o,
		steps: n,
		removeStep: s,
		getIsViewed: (e) => e <= i
	} }, e);
}
dp.propTypes = {
	children: B.default.node.isRequired,
	activeKey: B.default.node.isRequired
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Stepper/StepperStep.js
function fp({ children: e, eventKey: t, className: n, title: r, index: i, description: a, hasError: o, onClick: s }) {
	let { activeKey: c, registerStep: l, removeStep: u } = (0, N.useContext)(lp);
	return (0, N.useEffect)(() => (l({
		title: r,
		index: i,
		eventKey: t,
		description: a,
		hasError: o,
		onClick: s
	}), () => u(t)), [
		r,
		t,
		a,
		o,
		i,
		l,
		u,
		s
	]), c === t ? /*#__PURE__*/ N.createElement("div", { className: (0, P.default)("pgn__stepper-step", n) }, e) : null;
}
fp.propTypes = {
	children: B.default.node.isRequired,
	className: B.default.string,
	eventKey: B.default.string.isRequired,
	title: B.default.string.isRequired,
	description: B.default.string,
	hasError: B.default.bool,
	index: B.default.number,
	onClick: B.default.func
}, fp.defaultProps = {
	className: void 0,
	description: void 0,
	hasError: !1,
	index: void 0,
	onClick: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Stepper/StepperHeaderStep.js
function pp({ title: e, isActive: t, hasError: n, description: r, index: i, onClick: a }) {
	let { getIsViewed: o } = (0, N.useContext)(lp), s = o(i + 1), c = o(i), l = s ? /*#__PURE__*/ N.createElement(W, { src: Jo }) : /*#__PURE__*/ N.createElement("span", null, i + 1), u = /*#__PURE__*/ N.createElement(W, {
		src: Qo,
		"data-testid": "step-error"
	});
	return a && c && !t ? /*#__PURE__*/ N.createElement("button", {
		type: "button",
		"aria-label": `${e} step`,
		className: (0, P.default)("pgn__stepper-header-step", {
			"pgn__stepper-header-step-has-error": n,
			"pgn__stepper-header-step-complete": s
		}),
		onClick: a,
		onKeyPress: a
	}, /*#__PURE__*/ N.createElement(rs, {
		variant: n ? "error" : "primary",
		disabled: !0
	}, n ? u : l), /*#__PURE__*/ N.createElement("div", { className: "pgn__stepper-header-step-title-description" }, /*#__PURE__*/ N.createElement("div", { className: "pgn__stepper-header-step-title" }, e), /*#__PURE__*/ N.createElement("div", { className: "pgn__stepper-header-step-description" }, r))) : /*#__PURE__*/ N.createElement("li", {
		className: (0, P.default)("pgn__stepper-header-step", {
			"pgn__stepper-header-step-active": t,
			"pgn__stepper-header-step-has-error": n,
			"pgn__stepper-header-step-complete": s
		}),
		"data-testid": "step"
	}, /*#__PURE__*/ N.createElement(rs, {
		variant: n ? "error" : "primary",
		disabled: !t
	}, n ? u : l), /*#__PURE__*/ N.createElement("div", { className: "pgn__stepper-header-step-title-description" }, /*#__PURE__*/ N.createElement("div", { className: "pgn__stepper-header-step-title" }, e), /*#__PURE__*/ N.createElement("div", { className: "pgn__stepper-header-step-description" }, r)));
}
pp.propTypes = {
	index: B.default.number.isRequired,
	title: B.default.string.isRequired,
	isActive: B.default.bool,
	hasError: B.default.bool,
	description: B.default.string,
	onClick: B.default.func
}, pp.defaultProps = {
	isActive: !1,
	hasError: !1,
	description: void 0,
	onClick: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Stepper/StepperHeader.js
function mp() {
	return /*#__PURE__*/ N.createElement("li", {
		"aria-hidden": "true",
		className: "pgn__stepper-header-line"
	});
}
function hp({ steps: e, activeKey: t }) {
	return /*#__PURE__*/ N.createElement("ul", { className: "pgn__stepper-header-step-list" }, e.map(({ label: e, ...n }, r) => /*#__PURE__*/ N.createElement(N.Fragment, { key: n.eventKey }, r !== 0 && /*#__PURE__*/ N.createElement(mp, null), /*#__PURE__*/ N.createElement(pp, {
		...n,
		index: r,
		isActive: t === n.eventKey
	}, e))));
}
var gp = ({ activeStepIndex: e, totalSteps: t }) => `Step ${e + 1} of ${t}`;
function _p({ className: e, PageCountComponent: t, compactWidth: n }) {
	let { steps: r, activeKey: i } = (0, N.useContext)(lp), a = rp(), o = Bo[Vo[n] || "small"].maxWidth || Infinity;
	if (a.width < o) {
		let n = r.findIndex((e) => e.eventKey === i), a = r[n];
		return /*#__PURE__*/ N.createElement("div", { className: (0, P.default)("pgn__stepper-header", e) }, /*#__PURE__*/ N.createElement(pp, {
			...a,
			index: n,
			isActive: !0
		}), /*#__PURE__*/ N.createElement("div", { className: "flex-grow-1" }), /*#__PURE__*/ N.createElement("div", null, /*#__PURE__*/ N.createElement(t, {
			activeStepIndex: n,
			totalSteps: r.length
		})));
	}
	return /*#__PURE__*/ N.createElement("div", { className: (0, P.default)("pgn__stepper-header", e) }, /*#__PURE__*/ N.createElement(hp, {
		steps: r,
		activeKey: i
	}));
}
_p.propTypes = {
	className: B.default.string,
	PageCountComponent: B.default.elementType,
	compactWidth: B.default.oneOf([
		"xs",
		"sm",
		"md",
		"lg",
		"xl",
		"xxl"
	])
}, _p.defaultProps = {
	className: null,
	PageCountComponent: gp,
	compactWidth: "sm"
}, hp.propTypes = {
	steps: B.default.arrayOf(B.default.shape({
		eventKey: B.default.string,
		title: B.default.string,
		description: B.default.string,
		hasError: B.default.bool
	})),
	activeKey: B.default.string.isRequired
}, hp.defaultProps = { steps: [] }, _p.Step = pp;
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Stepper/StepperActionRow.js
function vp({ as: e, children: t, eventKey: n, ...r }) {
	let { activeKey: i } = (0, N.useContext)(lp);
	return i === n ? /*#__PURE__*/ N.createElement(e, r, t) : null;
}
vp.propTypes = {
	children: B.default.node.isRequired,
	eventKey: B.default.string.isRequired,
	as: B.default.elementType
}, vp.defaultProps = { as: F }, vp.Spacer = F.Spacer;
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Stepper/Stepper.js
function yp({ children: e, activeKey: t }) {
	return /*#__PURE__*/ N.createElement(dp, { activeKey: t }, e);
}
yp.propTypes = {
	children: B.default.node.isRequired,
	activeKey: B.default.string.isRequired
}, yp.Step = fp, yp.Header = _p, yp.ActionRow = vp;
// src/lib/context.ts
var bp = (0, N.createContext)(null), xp = () => (0, N.useContext)(bp), $ = w();
function Sp({ title: e, onTitleChange: t, activeTab: n, tabs: r }) {
	let [i, a] = (0, N.useState)(!1);
	return /* @__PURE__ */ (0, $.jsx)(np.Header, {
		className: "shadow-sm studio-header",
		children: /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "d-flex flex-row justify-content-between",
			children: [
				/* @__PURE__ */ (0, $.jsx)(F, { children: i ? /* @__PURE__ */ (0, $.jsx)(Z.Control, {
					type: "text",
					name: "studio-title",
					"aria-label": "Display name",
					value: e,
					onChange: (e) => t(e.target.value),
					onBlur: () => a(!1),
					onKeyDown: (e) => {
						(e.key === "Enter" || e.key === "Escape") && (a(!1), e.preventDefault());
					}
				}) : /* @__PURE__ */ (0, $.jsx)("h3", {
					className: "h3 col pl-0",
					children: /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "d-flex flex-row align-items-center mt-1",
						children: [e, /* @__PURE__ */ (0, $.jsx)(os, {
							alt: "Edit display name",
							className: "studio-header-title-edit",
							size: "sm",
							src: Zo,
							onClick: () => a(!0)
						})]
					})
				}) }),
				/* @__PURE__ */ (0, $.jsx)(F.Spacer, {}),
				r && r.length > 0 && n !== void 0 && /* @__PURE__ */ (0, $.jsx)(op, {
					role: "tablist",
					variant: "button-group",
					activeKey: n,
					className: "studio-header-tabs-nav pgn__tabs",
					"aria-label": "Editor Sections",
					children: r.map(({ key: e, label: t }) => /* @__PURE__ */ (0, $.jsx)(op.Link, {
						as: "button",
						type: "button",
						eventKey: e,
						tabIndex: n === e ? 0 : -1,
						children: t
					}, e))
				})
			]
		})
	});
}
// src/shared/components/FilePickerModal.tsx
var Cp = ({ fileTypes: e, onFileSelect: t, onError: n, onClose: r }) => {
	let [i, a] = (0, N.useState)(null), { element: o } = (0, N.useContext)(D), s = xp(), c = (0, N.useRef)(null), l = o.getAttribute("data-usage-id");
	if ((0, N.useEffect)(() => {
		let e = async ({ data: e, source: t }) => {
			if (t === c.current?.contentWindow && e.type === "org.openedx.assets.selected.v1") try {
				e.data.length === 0 ? a(null) : a(e.data[0].externalUrl), n(null);
			} catch {
				n("Invalid response from server.");
			}
		};
		return window.addEventListener("message", e), () => window.removeEventListener("message", e);
	}, [n]), !s?.file_picker_url) return null;
	let u = new URL(s.file_picker_url);
	return u.searchParams.set("multiSelect", "false"), u.searchParams.set("embedded", "true"), e && u.searchParams.set("fileTypes", e.join(",")), u.searchParams.set("usageKey", l), /* @__PURE__ */ (0, $.jsx)(ap, {
		title: "File Picker",
		size: "xl",
		isOpen: !0,
		className: "bg-light-200",
		onClose: r,
		footerNode: /* @__PURE__ */ (0, $.jsxs)(F, { children: [
			/* @__PURE__ */ (0, $.jsx)(F.Spacer, {}),
			/* @__PURE__ */ (0, $.jsx)(Ho, {
				variant: "tertiary",
				onClick: r,
				children: "Cancel"
			}),
			/* @__PURE__ */ (0, $.jsx)(Ho, {
				disabled: !i,
				onClick: async () => {
					await t(i);
				},
				children: "Use Selected File"
			})
		] }),
		isOverflowVisible: !0,
		children: /* @__PURE__ */ (0, $.jsx)("iframe", {
			title: "File Picker",
			ref: c,
			width: "100%",
			height: "800",
			src: u.toString()
		})
	});
}, wp = ({ children: e, setValue: t, fileTypes: n = null }) => {
	let [r, i] = (0, N.useState)(!1), [a, o] = (0, N.useState)(null), s = xp(), c = (0, N.useCallback)(async (e) => {
		try {
			await t(e), o(null);
		} catch (e) {
			o(e.message);
		}
		i(!1);
	}, [t]);
	return s?.file_picker_url ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
		/* @__PURE__ */ (0, $.jsxs)(fa, { children: [e, /* @__PURE__ */ (0, $.jsx)(fa.Append, { children: /* @__PURE__ */ (0, $.jsx)(Ho, {
			variant: "outline-secondary",
			onClick: () => i(!0),
			children: "Select File"
		}) })] }),
		a && /* @__PURE__ */ (0, $.jsx)(Z.Control.Feedback, {
			type: "default",
			children: a
		}),
		r && /* @__PURE__ */ (0, $.jsx)(Cp, {
			fileTypes: n,
			onFileSelect: c,
			onError: o,
			onClose: () => i(!1)
		})
	] }) : e;
}, Tp = {
	desktop: 1280,
	tablet: 744,
	phone: 390
}, Ep = ({ cover: e, logoUrl: t }) => {
	let [n, r] = (0, N.useState)("desktop"), i = (0, N.useRef)(null), a = (0, N.useRef)(null), [o, s] = (0, N.useState)({
		scale: 1,
		height: 0
	}), c = Tp[n];
	return (0, N.useLayoutEffect)(() => {
		let e = i.current, t = a.current;
		if (!e || !t) return;
		let n = () => {
			let n = Math.min(1, e.clientWidth / c) || 1;
			s({
				scale: n,
				height: t.offsetHeight * n
			});
		};
		n();
		let r = new ResizeObserver(n);
		return r.observe(e), r.observe(t), () => r.disconnect();
	}, [c]), /* @__PURE__ */ (0, $.jsxs)("section", {
		className: "cover-preview",
		"aria-labelledby": "cover-preview-heading",
		children: [
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "cover-preview-bar",
				children: [/* @__PURE__ */ (0, $.jsx)("h3", {
					id: "cover-preview-heading",
					className: "h4 text-primary-500",
					children: "Preview"
				}), /* @__PURE__ */ (0, $.jsxs)(Z.RadioSet, {
					name: "preview-device",
					value: n,
					onChange: (e) => r(e.target.value),
					isInline: !0,
					"aria-label": "Preview width",
					children: [
						/* @__PURE__ */ (0, $.jsx)(Z.Radio, {
							value: "desktop",
							children: "Desktop"
						}),
						/* @__PURE__ */ (0, $.jsx)(Z.Radio, {
							value: "tablet",
							children: "Tablet"
						}),
						/* @__PURE__ */ (0, $.jsx)(Z.Radio, {
							value: "phone",
							children: "Phone"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, $.jsxs)("p", {
				className: "small text-muted mb-2",
				children: [
					c,
					"px wide",
					o.scale < 1 && `, shown at ${Math.round(o.scale * 100)}%`
				]
			}),
			/* @__PURE__ */ (0, $.jsx)("div", {
				ref: i,
				className: "cover-preview-frame",
				style: { height: o.height || void 0 },
				"aria-hidden": "true",
				inert: "",
				children: /* @__PURE__ */ (0, $.jsx)("div", {
					ref: a,
					className: "cover-preview-scaler",
					style: {
						width: c,
						transform: `scale(${o.scale})`
					},
					children: /* @__PURE__ */ (0, $.jsx)("div", {
						className: "cover-block",
						children: /* @__PURE__ */ (0, $.jsx)(u, {
							cover: e,
							logoUrl: t
						})
					})
				})
			})
		]
	});
};
// src/cover-block/studio-ui/EditorSteps.tsx
function Dp({ steps: e, active: t, completedBefore: n, onSelect: r }) {
	return /* @__PURE__ */ (0, $.jsx)("nav", {
		className: "pgn__stepper-header cover-editor-steps",
		"aria-label": "Steps",
		children: /* @__PURE__ */ (0, $.jsx)("ol", {
			className: "pgn__stepper-header-step-list",
			children: e.map((e, i) => {
				let a = e.key === t, o = i < n && !a, s = e.hasError ? /* @__PURE__ */ (0, $.jsx)(W, { src: Qo }) : o ? /* @__PURE__ */ (0, $.jsx)(W, { src: Jo }) : /* @__PURE__ */ (0, $.jsx)("span", { children: i + 1 }), c = /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(rs, {
					variant: e.hasError ? "error" : "primary",
					disabled: !a,
					children: s
				}), /* @__PURE__ */ (0, $.jsx)("span", {
					className: "pgn__stepper-header-step-title-description",
					children: /* @__PURE__ */ (0, $.jsx)("span", {
						className: "pgn__stepper-header-step-title",
						children: e.title
					})
				})] }), l = [
					"pgn__stepper-header-step",
					a && "pgn__stepper-header-step-active",
					e.hasError && "pgn__stepper-header-step-has-error",
					o && "pgn__stepper-header-step-complete"
				].filter(Boolean).join(" ");
				return /* @__PURE__ */ (0, $.jsxs)("li", {
					className: "cover-editor-step",
					children: [i > 0 && /* @__PURE__ */ (0, $.jsx)("span", {
						"aria-hidden": "true",
						className: "pgn__stepper-header-line"
					}), a ? /* @__PURE__ */ (0, $.jsx)("span", {
						className: l,
						"aria-current": "step",
						children: c
					}) : /* @__PURE__ */ (0, $.jsx)("button", {
						type: "button",
						className: `${l} cover-editor-step-button`,
						onClick: () => r(e.key),
						children: c
					})]
				}, e.key);
			})
		})
	});
}
// src/cover-block/studio-ui/VariantPicker.tsx
var Op = [
	"Course",
	"Section",
	"Lesson",
	"Other"
], kp = ({ variant: e }) => {
	let t = C[e];
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		"aria-hidden": "true",
		className: [
			"variant-thumb",
			`variant-thumb--${t.layout}`,
			`variant-thumb--${t.surface}`,
			t.short && "variant-thumb--short",
			t.imageSide === "left" && "variant-thumb--image-left",
			t.align === "center" && "variant-thumb--center"
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ (0, $.jsxs)("span", {
			className: "variant-thumb-text",
			children: [
				/* @__PURE__ */ (0, $.jsx)("span", { className: "variant-thumb-line variant-thumb-line--short" }),
				/* @__PURE__ */ (0, $.jsx)("span", { className: "variant-thumb-line variant-thumb-line--title" }),
				/* @__PURE__ */ (0, $.jsx)("span", { className: "variant-thumb-line" })
			]
		}), /* @__PURE__ */ (0, $.jsx)("span", { className: "variant-thumb-image" })]
	});
}, Ap = ({ value: e, onChange: t }) => /* @__PURE__ */ (0, $.jsxs)("fieldset", {
	className: "variant-picker",
	children: [
		/* @__PURE__ */ (0, $.jsx)("legend", {
			className: "h4 text-primary-500",
			children: "Page type"
		}),
		/* @__PURE__ */ (0, $.jsx)("p", {
			className: "text-primary-500 small",
			children: "Every page opens the same way, so learners always know where they are. The page type sets the cover's layout, colors and icon."
		}),
		Op.map((n) => /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "variant-level",
			children: [/* @__PURE__ */ (0, $.jsx)("p", {
				className: "variant-level-name",
				children: n
			}), /* @__PURE__ */ (0, $.jsx)("div", {
				className: "variant-cards",
				children: E.filter((e) => C[e].level === n).map((n) => {
					let r = C[n], i = `variant-${n}`;
					return /* @__PURE__ */ (0, $.jsxs)("label", {
						className: "variant-card",
						htmlFor: i,
						children: [
							/* @__PURE__ */ (0, $.jsx)("input", {
								id: i,
								type: "radio",
								name: "variant",
								value: n,
								checked: e === n,
								onChange: () => t(n),
								"aria-describedby": e === n ? "variant-definition" : void 0
							}),
							/* @__PURE__ */ (0, $.jsx)(kp, { variant: n }),
							/* @__PURE__ */ (0, $.jsx)("span", {
								className: "variant-card-label",
								children: r.label
							})
						]
					}, n);
				})
			})]
		}, n)),
		/* @__PURE__ */ (0, $.jsxs)("p", {
			id: "variant-definition",
			className: "variant-definition",
			"aria-live": "polite",
			children: [
				/* @__PURE__ */ (0, $.jsxs)("strong", { children: [C[e].label, ":"] }),
				" ",
				C[e].definition
			]
		})
	]
}), jp = {
	title: "Add a title.",
	imageRequired: "This page type needs an image.",
	imageUrl: "Use an http(s) URL or a course file.",
	alt: "Describe the image, or mark it as decorative if it adds nothing."
}, Mp = /* @__PURE__ */ new Set([
	"main_header",
	"top_header",
	"context",
	"description",
	"media_url",
	"media_alt_text"
]), Np = (e) => e.startsWith("/") && !e.startsWith("//") || /^https?:\/\/[^/]/i.test(e), Pp = (e) => {
	let t = {}, n = e.media_url?.trim() ?? "";
	return e.main_header.trim() || (t.main_header = jp.title), n ? Np(n) ? !e.image_decorative && !e.media_alt_text?.trim() && (t.media_alt_text = jp.alt) : t.media_url = jp.imageUrl : p(e) && (t.media_url = jp.imageRequired), t;
}, Fp = (e) => {
	let t = e?.responseJSON?.error;
	if (t && typeof t == "object") {
		let e = { ...t }, n = Object.keys(e).filter((e) => !Mp.has(e));
		return n.length && (e.form = n.map((t) => `${t}: ${e[t]}`).join(" ")), e;
	}
	return { form: typeof t == "string" ? t : "The cover could not be saved." };
}, Ip = ({ id: e, label: t, error: n, help: r, children: i }) => /* @__PURE__ */ (0, $.jsxs)(Z.Group, {
	controlId: e,
	isInvalid: !!n,
	className: "cover-editor-field",
	children: [
		/* @__PURE__ */ (0, $.jsx)(Z.Label, { children: t }),
		i,
		r && !n && /* @__PURE__ */ (0, $.jsx)(Z.Text, {
			muted: !0,
			children: r
		}),
		n && /* @__PURE__ */ (0, $.jsx)(Z.Control.Feedback, {
			type: "invalid",
			children: n
		})
	]
}), Lp = ({ initialData: e, logoUrl: t, onSave: r, onCancel: i }) => {
	let { isConfigured: a, ...s } = e, c = !!C[s.variant], l = c ? s : {
		...s,
		variant: v.lesson_unit
	}, u = !!a && c, [d, h] = (0, N.useState)(() => u ? l : {
		...l,
		top_header: m(l.variant, l.top_header)
	}), [g, _] = (0, N.useState)(u ? "content" : "variant"), [x, S] = (0, N.useState)(u), w = (e) => {
		e === "content" && S(!0), _(e);
	}, [T, E] = (0, N.useState)({}), [D, k] = (0, N.useState)(!1), A = C[d.variant], j = (e) => A.text.includes(e), M = b(d), P = p(d), F = A.canChangeBackground && M === y.color, I = Object.keys(T).length > 0, L = `${A.label} content`, R = (e) => h((t) => ({
		...t,
		...e
	})), ee = (e) => {
		e !== d.variant && (R({
			variant: e,
			align: null,
			top_header: m(e, d.top_header)
		}), E({}));
	}, te = async () => {
		let e = Pp(d);
		if (E(e), !Object.keys(e).length) {
			k(!0);
			try {
				await r(d);
			} catch (e) {
				E(Fp(e));
			} finally {
				k(!1);
			}
		}
	}, z = (e, t = !1) => {
		let n = A.labels[e] ?? e, r = /* @__PURE__ */ (0, $.jsx)(Ip, {
			id: `cover-${e}`,
			label: n,
			error: T[e],
			help: t && !A.colors ? "Leave a blank line between paragraphs." : void 0,
			children: /* @__PURE__ */ (0, $.jsx)(Z.Control, {
				as: t ? "textarea" : "input",
				rows: t ? 3 : void 0,
				value: d[e] ?? "",
				placeholder: A.samples[e],
				onChange: (t) => R({ [e]: t.target.value })
			})
		});
		if (!A.colors || e === "context") return r;
		let i = `${e}_color`;
		return /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "cover-editor-color-row",
			children: [r, /* @__PURE__ */ (0, $.jsx)(Ip, {
				id: `cover-${i}`,
				label: "Color",
				error: T[i],
				children: /* @__PURE__ */ (0, $.jsx)(Z.Control, {
					type: "color",
					value: d[i] || "#000000",
					"aria-label": `${n} color`,
					onChange: (e) => R({ [i]: e.target.value })
				})
			})]
		});
	};
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "react-studio-block cover-block-editor editor-with-buttons bg-light-200",
		children: [/* @__PURE__ */ (0, $.jsx)(Sp, {
			title: d.display_name,
			onTitleChange: (e) => R({ display_name: e }),
			tabs: []
		}), /* @__PURE__ */ (0, $.jsxs)(yp, {
			activeKey: g,
			children: [
				/* @__PURE__ */ (0, $.jsx)(Dp, {
					steps: [{
						key: "variant",
						title: "Page type"
					}, {
						key: "content",
						title: L,
						hasError: I
					}],
					active: g,
					completedBefore: +!!x,
					onSelect: w
				}),
				/* @__PURE__ */ (0, $.jsxs)("div", {
					className: "cover-editor-body",
					children: [
						T.form && /* @__PURE__ */ (0, $.jsx)(Uo, {
							variant: "danger",
							children: T.form
						}),
						/* @__PURE__ */ (0, $.jsx)(yp.Step, {
							eventKey: "variant",
							title: "Page type",
							children: /* @__PURE__ */ (0, $.jsx)(Ap, {
								value: d.variant,
								onChange: ee
							})
						}),
						/* @__PURE__ */ (0, $.jsxs)(yp.Step, {
							eventKey: "content",
							title: L,
							hasError: I,
							children: [/* @__PURE__ */ (0, $.jsxs)("p", {
								className: "cover-editor-chosen",
								children: [
									"Page type: ",
									/* @__PURE__ */ (0, $.jsx)("strong", { children: A.label }),
									/* @__PURE__ */ (0, $.jsx)(Ho, {
										variant: "link",
										size: "sm",
										onClick: () => w("variant"),
										children: "Change"
									})
								]
							}), /* @__PURE__ */ (0, $.jsxs)("div", {
								className: "cover-editor-content",
								children: [/* @__PURE__ */ (0, $.jsxs)("div", {
									className: "cover-editor-form",
									children: [/* @__PURE__ */ (0, $.jsxs)("section", {
										className: "cover-editor-section",
										"aria-labelledby": "cover-text-heading",
										children: [
											/* @__PURE__ */ (0, $.jsx)("h3", {
												id: "cover-text-heading",
												className: "h4 text-primary-500",
												children: "Text"
											}),
											j("breadcrumb") && /* @__PURE__ */ (0, $.jsxs)("fieldset", {
												className: "cover-editor-breadcrumb",
												children: [
													/* @__PURE__ */ (0, $.jsx)("legend", {
														className: "pgn__form-label",
														children: A.labels.breadcrumb
													}),
													/* @__PURE__ */ (0, $.jsxs)(Z.Group, {
														controlId: "cover-breadcrumb-parent",
														children: [/* @__PURE__ */ (0, $.jsx)(Z.Label, {
															className: "small",
															children: "Section"
														}), /* @__PURE__ */ (0, $.jsx)(Z.Control, {
															value: d.breadcrumb_parent ?? "",
															placeholder: A.samples.breadcrumb,
															onChange: (e) => R({ breadcrumb_parent: e.target.value })
														})]
													}),
													/* @__PURE__ */ (0, $.jsxs)(Z.Group, {
														controlId: "cover-breadcrumb-current",
														children: [/* @__PURE__ */ (0, $.jsx)(Z.Label, {
															className: "small",
															children: "This page"
														}), /* @__PURE__ */ (0, $.jsx)(Z.Control, {
															value: d.breadcrumb_current ?? "",
															placeholder: A.samples.breadcrumb_current,
															onChange: (e) => R({ breadcrumb_current: e.target.value })
														})]
													})
												]
											}),
											j("top_header") && z("top_header"),
											z("main_header"),
											j("subheader") && z("subheader"),
											j("context") && z("context"),
											j("description") && z("description", !0)
										]
									}), /* @__PURE__ */ (0, $.jsxs)("div", {
										className: "cover-editor-column",
										children: [(A.canAlign || A.canChangeBackground || A.canMoveImage) && /* @__PURE__ */ (0, $.jsxs)("section", {
											className: "cover-editor-section",
											"aria-labelledby": "cover-layout-heading",
											children: [
												/* @__PURE__ */ (0, $.jsx)("h3", {
													id: "cover-layout-heading",
													className: "h4 text-primary-500",
													children: "Layout"
												}),
												A.canChangeBackground && /* @__PURE__ */ (0, $.jsx)(Z.Group, { children: /* @__PURE__ */ (0, $.jsxs)(Z.RadioSet, {
													name: "background",
													value: M,
													onChange: (e) => R({ background: e.target.value }),
													children: [
														/* @__PURE__ */ (0, $.jsx)(Z.Label, { children: "Background" }),
														/* @__PURE__ */ (0, $.jsx)(Z.Radio, {
															value: y.image,
															children: "Photo behind the title"
														}),
														/* @__PURE__ */ (0, $.jsx)(Z.Radio, {
															value: y.color,
															children: "Solid color, with an optional illustration beside the title"
														})
													]
												}) }),
												A.canAlign && /* @__PURE__ */ (0, $.jsx)(Z.Group, { children: /* @__PURE__ */ (0, $.jsxs)(Z.RadioSet, {
													name: "align",
													value: f(d),
													onChange: (e) => R({ align: e.target.value }),
													isInline: !0,
													children: [
														/* @__PURE__ */ (0, $.jsx)(Z.Label, { children: "Text alignment" }),
														/* @__PURE__ */ (0, $.jsx)(Z.Radio, {
															value: o.left,
															children: "Left"
														}),
														/* @__PURE__ */ (0, $.jsx)(Z.Radio, {
															value: o.center,
															children: "Centered"
														})
													]
												}) }),
												A.canMoveImage && /* @__PURE__ */ (0, $.jsx)(Z.Group, { children: /* @__PURE__ */ (0, $.jsxs)(Z.RadioSet, {
													name: "image_position",
													value: O(d),
													onChange: (e) => R({ image_position: e.target.value }),
													isInline: !0,
													children: [
														/* @__PURE__ */ (0, $.jsx)(Z.Label, { children: "Image side" }),
														/* @__PURE__ */ (0, $.jsx)(Z.Radio, {
															value: n.left,
															children: "Image on the left"
														}),
														/* @__PURE__ */ (0, $.jsx)(Z.Radio, {
															value: n.right,
															children: "Image on the right"
														})
													]
												}) })
											]
										}), /* @__PURE__ */ (0, $.jsxs)("section", {
											className: "cover-editor-section",
											"aria-labelledby": "cover-image-heading",
											children: [
												/* @__PURE__ */ (0, $.jsxs)("h3", {
													id: "cover-image-heading",
													className: "h4 text-primary-500",
													children: [F ? "Illustration" : "Image", !P && /* @__PURE__ */ (0, $.jsx)("span", {
														className: "small",
														children: " (optional)"
													})]
												}),
												F && /* @__PURE__ */ (0, $.jsx)("p", {
													className: "small text-primary-500",
													children: "A transparent image keeps the cover's impact against the solid background."
												}),
												/* @__PURE__ */ (0, $.jsx)(Ip, {
													id: "cover-media-url",
													label: "Image URL",
													error: T.media_url,
													children: /* @__PURE__ */ (0, $.jsx)(wp, {
														setValue: async (e) => R({ media_url: e }),
														fileTypes: ["image"],
														children: /* @__PURE__ */ (0, $.jsx)(Z.Control, {
															value: d.media_url ?? "",
															onChange: (e) => R({ media_url: e.target.value })
														})
													})
												}),
												/* @__PURE__ */ (0, $.jsx)(Z.Checkbox, {
													checked: !!d.image_decorative,
													onChange: (e) => R({ image_decorative: e.target.checked }),
													children: "Decorative: it adds nothing a screen reader user would miss"
												}),
												!d.image_decorative && /* @__PURE__ */ (0, $.jsx)(Ip, {
													id: "cover-media-alt-text",
													label: "Alt text",
													error: T.media_alt_text,
													help: "Describe what the image shows, for learners who can't see it.",
													children: /* @__PURE__ */ (0, $.jsx)(Z.Control, {
														value: d.media_alt_text ?? "",
														onChange: (e) => R({ media_alt_text: e.target.value })
													})
												})
											]
										})]
									})]
								}), /* @__PURE__ */ (0, $.jsx)(Ep, {
									cover: d,
									logoUrl: t
								})]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, $.jsxs)("div", {
					className: "xblock-actions cover-editor-actions",
					children: [/* @__PURE__ */ (0, $.jsxs)(yp.ActionRow, {
						eventKey: "variant",
						children: [
							/* @__PURE__ */ (0, $.jsx)(Ho, {
								variant: "tertiary",
								onClick: () => i(),
								children: "Cancel"
							}),
							/* @__PURE__ */ (0, $.jsx)(yp.ActionRow.Spacer, {}),
							/* @__PURE__ */ (0, $.jsx)(Ho, {
								variant: "primary",
								onClick: () => w("content"),
								children: "Continue"
							})
						]
					}), /* @__PURE__ */ (0, $.jsxs)(yp.ActionRow, {
						eventKey: "content",
						children: [
							/* @__PURE__ */ (0, $.jsx)(Ho, {
								variant: "outline-primary",
								onClick: () => w("variant"),
								children: "Back"
							}),
							/* @__PURE__ */ (0, $.jsx)(yp.ActionRow.Spacer, {}),
							/* @__PURE__ */ (0, $.jsx)(Ho, {
								variant: "tertiary",
								onClick: () => i(),
								children: "Cancel"
							}),
							/* @__PURE__ */ (0, $.jsx)(Ho, {
								variant: "primary",
								onClick: te,
								disabled: D,
								children: "Save"
							})
						]
					})]
				})
			]
		})]
	});
}, Rp = ".pgn__modal-header.studio-header{padding:calc(var(--pgn-spacing-modal-inner-padding-base) / 2) var(--pgn-spacing-modal-header-padding-base-x);z-index:1}.studio-header-title{align-items:center;gap:var(--pgn-spacing-spacer-2,8px);display:flex}.studio-header-tabs-nav{flex-wrap:nowrap;padding-right:64px}.studio-header-tabs-nav .nav-link{appearance:none;font-family:inherit;font-size:inherit;line-height:inherit;cursor:pointer;background-color:#0000}.material-icons-outlined{text-transform:none;letter-spacing:normal;word-wrap:normal;white-space:nowrap;-webkit-font-smoothing:antialiased;text-rendering:optimizelegibility;-moz-osx-font-smoothing:grayscale;font-feature-settings:\"liga\";direction:ltr;font-family:Material Icons Outlined;font-size:24px;font-style:normal;font-weight:400;line-height:1;display:inline-block}.wrapper.xblock-iframe-content .xblock-v1-studio_view{display:flex}.xblock-root,.xblock-root .react-studio-block,.xblock-root .react-studio-block .container-fluid{height:100%}.react-studio-block{flex-grow:1}.react-studio-block *,.react-studio-block :before,.react-studio-block :after{box-sizing:border-box}.react-studio-block{margin-bottom:0!important}.xblock-actions{border-top:1px solid var(--pgn-color-gray-200);background:var(--pgn-color-white);z-index:1;justify-content:flex-end;gap:.5em;padding:.75em 1em;display:flex;position:sticky;bottom:0;box-shadow:0 -2px 6px #0000000d}.react-colorful{-webkit-user-select:none;user-select:none;cursor:default;flex-direction:column;width:200px;height:200px;display:flex;position:relative}.react-colorful__saturation{background-image:linear-gradient(#0000,#000),linear-gradient(90deg,#fff,#fff0);border-color:#0000 #0000 #000;border-bottom-style:solid;border-bottom-width:12px;border-radius:8px 8px 0 0;flex-grow:1;position:relative}.react-colorful__pointer-fill,.react-colorful__alpha-gradient{content:\"\";pointer-events:none;border-radius:inherit;position:absolute;inset:0}.react-colorful__alpha-gradient,.react-colorful__saturation{box-shadow:inset 0 0 0 1px #0000000d}.react-colorful__hue,.react-colorful__alpha{height:24px;position:relative}.react-colorful__hue{background:linear-gradient(90deg,red 0%,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red 100%)}.react-colorful__last-control{border-radius:0 0 8px 8px}.react-colorful__interactive{border-radius:inherit;touch-action:none;outline:none;position:absolute;inset:0}.react-colorful__pointer{z-index:1;box-sizing:border-box;background-color:#fff;border:2px solid #fff;border-radius:50%;width:28px;height:28px;position:absolute;transform:translate(-50%,-50%);box-shadow:0 2px 4px #0003}.react-colorful__interactive:focus .react-colorful__pointer{transform:translate(-50%,-50%)scale(1.1)}.react-colorful__alpha,.react-colorful__alpha-pointer{background-color:#fff;background-image:url(\"data:image/svg+xml,<svg xmlns=\\\"http://www.w3.org/2000/svg\\\" width=\\\"16\\\" height=\\\"16\\\" fill-opacity=\\\".05\\\"><rect x=\\\"8\\\" width=\\\"8\\\" height=\\\"8\\\"/><rect y=\\\"8\\\" width=\\\"8\\\" height=\\\"8\\\"/></svg>\")}.react-colorful__saturation-pointer{z-index:3}.react-colorful__hue-pointer{z-index:2}.cover-block{--cb-emphasis-bg:var(--cover-dark-bg,#223e5d);--cb-on-emphasis:var(--cover-on-dark-color,var(--pgn-color-white,#fff));--cb-on-emphasis-accent:var(--cover-accent-color,#b2d8de);--cb-light-bg:var(--cover-light-bg,var(--pgn-color-white,#fff));--cb-heading:var(--cover-heading-color,#3874bc);--cb-content:var(--cover-text-color,#223e5d);--cb-photo-base:var(--cover-photo-base,#285672);--cb-font-heading:var(--cover-heading-font-family,var(--pgn-typography-headings-font-family,Sora, sans-serif));--cb-heading-weight:var(--cover-heading-font-weight,var(--pgn-typography-font-weight-bold,700));--cb-radius:var(--cover-image-border-radius,24px);font-family:var(--cover-font-family,var(--pgn-typography-font-family-base,Lato, sans-serif));container-type:inline-size}.cover{--cb-title-size:34px;--cb-title-line:48px;--cb-pad-x:var(--cover-container-padding,24px);--cb-pad-top:48px;--cb-gap:8px;box-sizing:border-box;color:var(--cb-content);background-color:var(--cb-light-bg);position:relative;overflow:hidden}.cover *,.cover :before,.cover :after{box-sizing:inherit}.cover p,.cover h2{margin:0}.cover--dark{color:var(--cb-on-emphasis);background-color:var(--cb-emphasis-bg)}.cover--dark,.cover--hero{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.cover-text{z-index:1;gap:var(--cb-gap);overflow-wrap:break-word;flex-direction:column;align-items:flex-start;display:flex;position:relative}.cover--align-center .cover-text{text-align:center;align-items:center}.cover-title{font-family:var(--cb-font-heading);font-size:var(--cover-title-font-size,var(--cb-title-size));font-weight:var(--cb-heading-weight);line-height:var(--cover-heading-line-height,var(--cb-title-line));color:var(--cb-heading)}.cover--dark .cover-title,.cover--hero .cover-title,.cover--lesson_unit .cover-title{color:inherit}.cover-top-header,.cover-context,.cover-breadcrumb{font-family:var(--cb-font-heading);font-size:18px;font-weight:700;line-height:24px}.cover-top-header{font-size:var(--cover-top-header-font-size,18px)}.cover--dark .cover-top-header{color:var(--cb-on-emphasis-accent)}.cover--hero .cover-top-header{font-size:var(--cover-course-top-header-font-size,20px);color:inherit;font-weight:400;line-height:34px}.cover--course_conclusion .cover-top-header{font-size:24px;line-height:32px}.cover-context{color:var(--cb-heading)}.cover-description{font-size:var(--cover-description-font-size,16px);line-height:var(--cover-description-line-height,24px)}.cover--light .cover-description{font-family:var(--cb-font-heading);font-size:20px;font-weight:700;line-height:34px}.cover--lesson_unit .cover-description{font-family:var(--cb-font-heading);font-size:20px;font-weight:400;line-height:34px}.cover--contained.cover--dark .cover-description{font-size:18px;line-height:28px}.cover-breadcrumb{color:var(--cb-heading);flex-wrap:wrap;align-items:stretch;padding:4px 0;display:flex}.cover--dark .cover-breadcrumb{color:var(--cb-on-emphasis)}.cover--dark .cover-breadcrumb-part:first-child{color:var(--cb-on-emphasis-accent)}.cover-breadcrumb-part+.cover-breadcrumb-part{border-left:1px solid;margin-left:16px;padding-left:16px}.cover-icon{color:var(--cb-heading);font-size:32px}.cover-logo{width:100px;height:auto;margin-bottom:24px;display:block}.cover-media{background-color:var(--cb-photo-base);position:relative;overflow:hidden}.cover-media img{object-fit:cover;width:100%;height:100%;display:block;position:absolute;inset:0}.cover--hero{color:var(--cb-on-emphasis);background-color:var(--cb-photo-base)}.cover--hero .cover-inner{flex-direction:column;display:flex}.cover--hero .cover-text{padding:var(--cb-pad-top) var(--cb-pad-x);gap:0}.cover--hero .cover-title{--cb-title-size:50px;--cb-title-line:70px}.cover--bg-image .cover-inner{justify-content:flex-end;min-height:min(160cqw,620px)}.cover--bg-image .cover-media{position:absolute;inset:0}.cover--bg-image .cover-media:after{content:\"\";background:linear-gradient(#0000 35%,#0000008c);position:absolute;inset:0}.cover--bg-color{background-color:var(--cb-emphasis-bg)}.cover--bg-color .cover-media{aspect-ratio:390/507;background-color:#0000}.cover--split .cover-text{padding:var(--cb-pad-top) var(--cb-pad-x) 32px}.cover--split .cover-media{aspect-ratio:390/507}.cover--split.cover--short .cover-media{aspect-ratio:1}.cover--contained .cover-text{padding:var(--cb-pad-top) var(--cb-pad-x) 0}.cover--contained .cover-media{aspect-ratio:1;margin:24px var(--cb-pad-x);border-radius:var(--cb-radius);background-color:#0000}.cover--contained .cover-media img{border-radius:inherit}.cover--stacked .cover-inner{padding:var(--cb-pad-top) var(--cb-pad-x);flex-direction:column;gap:24px;display:flex}.cover--stacked .cover-text{gap:0}.cover--stacked .cover-breadcrumb{margin-bottom:8px}.cover--stacked .cover-media{aspect-ratio:16/9;border-radius:var(--cb-radius);background-color:#0000}.cover--stacked .cover-media img{border-radius:inherit}@container (width<=575.98px){.cover--stacked .cover-inner{padding-bottom:24px}.cover--bg-color .cover-text{padding-bottom:0}.cover--course_conclusion .cover-text{justify-content:center;min-height:337px}.cover--course_conclusion .cover-icon{margin-bottom:8px;font-size:40px}.cover--course_conclusion .cover-top-header{line-height:38px}}@container (width>=576px){.cover{--cb-title-size:50px;--cb-title-line:70px;--cb-pad-x:var(--cover-container-padding,48px);--cb-gap:16px}.cover-top-header,.cover-context,.cover-breadcrumb{font-size:20px;line-height:34px}.cover-top-header{font-size:var(--cover-top-header-font-size,20px)}.cover--hero .cover-top-header{font-size:var(--cover-course-top-header-font-size,30px);line-height:44px}.cover--course_conclusion .cover-top-header{font-size:34px;line-height:48px}.cover-description{font-size:var(--cover-description-font-size,20px);line-height:var(--cover-description-line-height,32px)}.cover--light .cover-description,.cover--contained.cover--dark .cover-description{font-size:20px;line-height:32px}.cover--light:not(.cover--lesson_unit) .cover-description,.cover--lesson_unit .cover-description{font-size:30px;line-height:44px}.cover-icon{font-size:48px}.cover-logo{width:120px;margin-bottom:32px}.cover--contained .cover-media{margin-block:32px}.cover--contained .cover-breadcrumb{line-height:32px}.cover--hero .cover-title{--cb-title-size:60px;--cb-title-line:80px}.cover--bg-image .cover-inner{min-height:min(100cqw,760px)}.cover--split .cover-text{padding-bottom:48px}.cover--split .cover-media{aspect-ratio:744/832}.cover--split.cover--short .cover-media{aspect-ratio:1}.cover--course_conclusion .cover-media{aspect-ratio:744/967}.cover--stacked .cover-inner{gap:32px;padding-bottom:32px}}@container (width>=576px) and (width<=991.98px){.cover--section_summary,.cover--section_test,.cover--lesson_summary,.cover--lesson_quiz{--cb-gap:8px}.cover--section_summary .cover-icon,.cover--section_test .cover-icon,.cover--lesson_summary .cover-icon,.cover--lesson_quiz .cover-icon{margin-bottom:8px}.cover--career_readiness{--cb-gap:0}.cover--career_readiness .cover-icon{margin-bottom:24px}.cover--career_readiness .cover-text{padding-bottom:32px}.cover--bg-color .cover-text{padding-top:64px;padding-bottom:32px}}@container (width>=992px){.cover{--cb-title-size:60px;--cb-title-line:80px}.cover--hero .cover-text{max-width:var(--cover-content-max-width,640px);padding:0 48px 80px;position:static}.cover--hero .cover-text>*{z-index:1;position:relative}.cover--hero .cover-text>.cover-logo{margin:0;position:absolute;top:48px;left:48px}.cover--bg-image .cover-inner{min-height:var(--cover-hero-height,min(65cqw, 832px));padding-top:144px}.cover--bg-image .cover-title{--cb-title-size:80px;--cb-title-line:1.26}.cover--bg-color .cover-inner{min-height:var(--cover-hero-height,min(65cqw, 832px));grid-template-columns:1fr 1fr;align-items:end;display:grid}.cover--bg-color .cover-text{padding-top:144px}.cover--bg-color .cover-media{aspect-ratio:auto;align-self:stretch}.cover--light:not(.cover--lesson_unit) .cover-description{font-size:34px;line-height:48px}.cover--split .cover-inner{min-height:var(--cover-section-height,min(65cqw, 832px));grid-template-columns:1fr 1fr;display:grid}.cover--split.cover--short .cover-inner{min-height:min(50cqw,640px)}.cover--split .cover-text{padding:48px var(--cover-container-padding,80px);justify-content:center}.cover--split .cover-media,.cover--split.cover--short .cover-media{aspect-ratio:auto}.cover--split.cover--image-left .cover-media{order:-1}.cover--contained .cover-inner{padding:48px var(--cover-container-padding,80px);grid-template-columns:1fr minmax(0,588px);align-items:center;display:grid}.cover--contained .cover-text{padding:0 48px 0 0}.cover--contained .cover-media{margin:0}.cover--stacked .cover-breadcrumb{margin-bottom:24px}.cover--stacked .cover-inner{padding:48px var(--cover-container-padding,80px);gap:32px}.cover--stacked .cover-inner .cover-text{padding:42px 0}}.separator-cover{height:var(--cover-hero-height,550px);position:relative;overflow:hidden}.separator-cover-image-container{z-index:0;position:absolute;inset:0;overflow:clip}.separator-cover-image{object-fit:cover;width:100%;height:100%}.separator-cover-content-row{z-index:1;justify-content:center;height:100%;margin-inline:0;position:relative}.separator-cover-content-column{padding-inline:var(--cover-container-padding,32px);text-align:center;justify-content:center;align-items:center;display:flex}.separator-cover-text-content{width:100%;max-width:var(--cover-content-max-width,640px);margin-inline:auto}.separator-cover-top-header,.separator-cover-main-header,.separator-cover-subheader,.separator-cover-description{margin-top:0}.separator-cover-top-header{margin-bottom:var(--cover-heading-gap,16px);font-size:var(--cover-separator-top-header-font-size,var(--pgn-typography-font-size-h6-base,1rem));font-weight:var(--cover-separator-top-header-font-weight,var(--pgn-typography-font-weight-semi-bold,600));line-height:var(--cover-heading-line-height,var(--pgn-typography-line-height-base,1.5))}.separator-cover-main-header{font-size:var(--cover-separator-main-header-font-size,var(--pgn-typography-font-size-display-mobile-1,3rem));font-weight:var(--cover-heading-font-weight,var(--pgn-typography-font-weight-bold,700));text-align:center;margin-bottom:0}.separator-cover-subheader{margin-top:var(--cover-subheader-gap,24px);margin-bottom:var(--cover-subheader-gap,24px);font-size:var(--cover-separator-subheader-font-size,var(--pgn-typography-font-size-h5-base,1.25rem));font-weight:var(--pgn-typography-headings-font-weight,700);text-align:center}.separator-cover-description{width:100%;max-width:var(--cover-content-max-width,640px);margin-inline:auto;font-size:var(--cover-separator-description-font-size,var(--pgn-typography-font-size-base,1rem));font-weight:var(--cover-heading-font-weight,var(--pgn-typography-font-weight-bold,700));line-height:var(--cover-separator-description-line-height,var(--pgn-typography-line-height-lg,1.75));margin-bottom:0}@container (width>=768px){.separator-cover{height:var(--cover-height-md,680px)}.separator-cover-top-header{font-size:var(--cover-separator-top-header-font-size-md,var(--pgn-typography-font-size-h5-base,1.25rem))}.separator-cover-main-header{font-size:var(--cover-separator-main-header-font-size-md,var(--pgn-typography-font-size-display-1,5rem))}.separator-cover-subheader{font-size:var(--cover-separator-subheader-font-size-md,var(--pgn-typography-font-size-h4-base,1.5rem))}.separator-cover-description{font-size:var(--cover-separator-description-font-size-md,var(--pgn-typography-font-size-lg,1.25rem))}}@container (width>=992px){.separator-cover{height:var(--cover-height-lg,800px)}}.xblock-root{flex-direction:column;flex:auto;min-height:0;display:flex}.xblock-root .react-studio-block{height:auto}.cover-block-editor{flex-direction:column;flex:auto;min-height:0;display:flex}.cover-editor-steps{background-color:var(--pgn-color-white,#fff);border-bottom:1px solid var(--pgn-color-light-400,#eaeaea);flex:none}.cover-editor-steps .cover-editor-step{align-items:center;min-width:0;display:flex}.cover-editor-steps .pgn__stepper-header-line{flex:0 0 80px}.cover-editor-step-button{border-radius:var(--pgn-size-border-radius-base,.375rem);font:inherit;cursor:pointer;background:0 0;border:0}.cover-editor-step-button:hover .pgn__stepper-header-step-title{text-decoration:underline}.cover-editor-step-button:focus-visible{outline:2px solid var(--pgn-color-primary-base,#0a3055);outline-offset:2px}.cover-editor-body{overscroll-behavior:contain;min-height:0;padding:var(--pgn-spacing-spacer-4,1.5rem) var(--pgn-spacing-spacer-5,2rem);flex:auto;overflow-y:auto}.cover-editor-actions{flex:none;display:block;position:static}.cover-editor-actions .pgn__action-row{width:100%}.cover-editor-chosen{margin-bottom:var(--pgn-spacing-spacer-4,1.5rem);align-items:baseline;gap:.25rem;display:flex}.cover-editor-content{gap:var(--pgn-spacing-spacer-5,2rem);grid-template-columns:minmax(0,1fr);align-items:start;display:grid}@media (width>=1000px){.cover-editor-content{grid-template-columns:minmax(22rem,5fr) minmax(0,7fr)}}.cover-editor-form{gap:var(--pgn-spacing-spacer-5,2rem);flex-direction:column;display:flex}.cover-preview{min-width:0;position:sticky;top:0}.cover-preview-bar{flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:.5rem 1rem;display:flex}.cover-preview-bar h3,.cover-preview-bar .pgn__form-group{margin:0}.cover-preview-frame{border:1px solid var(--pgn-color-light-700,#d7d7d7);background-color:var(--pgn-color-light-200,#f2f0ef);border-radius:.375rem;position:relative;overflow:hidden}.cover-preview-scaler{transform-origin:0 0;pointer-events:none;margin:0 auto}.cover-editor-column{gap:var(--pgn-spacing-spacer-5,2rem);flex-direction:column;display:flex}.cover-editor-color-row{gap:var(--pgn-spacing-spacer-3,1rem);grid-template-columns:1fr 6rem;align-items:start;display:grid}.cover-editor-section{gap:var(--pgn-spacing-spacer-3,1rem);flex-direction:column;display:flex}.cover-editor-section .pgn__form-group{margin-bottom:0}.cover-editor-breadcrumb{gap:var(--pgn-spacing-spacer-3,1rem);border:0;grid-template-columns:1fr 1fr;margin:0;padding:0;display:grid}.cover-editor-breadcrumb legend{grid-column:1/-1}.variant-picker{border:0;margin:0;padding:0}.variant-level+.variant-level{margin-top:var(--pgn-spacing-spacer-3,1rem)}.variant-level-name{margin-bottom:var(--pgn-spacing-spacer-2,.5rem);color:var(--pgn-color-gray-700,#454545);letter-spacing:.06em;text-transform:uppercase;font-size:.75rem;font-weight:700}.variant-cards{gap:var(--pgn-spacing-spacer-3,1rem);grid-template-columns:repeat(auto-fill,minmax(11rem,14rem));display:grid}.variant-card{border:1px solid var(--pgn-color-light-700,#d7d7d7);background-color:var(--pgn-color-white,#fff);cursor:pointer;border-radius:.5rem;flex-direction:column;gap:.375rem;margin:0;padding:.75rem;display:flex;position:relative}.variant-card input{opacity:0;pointer-events:none;position:absolute}.variant-card:hover{border-color:var(--pgn-color-primary-300,#8cc4ce)}.variant-card:has(input:checked){border-color:var(--pgn-color-primary-500,#0a3055);box-shadow:0 0 0 1px var(--pgn-color-primary-500,#0a3055)}.variant-card:has(input:focus-visible){outline:2px solid var(--pgn-color-primary-500,#0a3055);outline-offset:2px}.variant-card-label{font-weight:700;line-height:1.3}.variant-definition{margin:var(--pgn-spacing-spacer-3,1rem) 0 0;border-left:3px solid var(--pgn-color-primary-500,#0a3055);background-color:var(--pgn-color-white,#fff);padding:.75rem 1rem;font-size:.875rem;line-height:1.5}.variant-thumb{--thumb-bg:var(--cover-light-bg,#fff);--thumb-ink:var(--cover-heading-color,#3874bc);--thumb-image:#9cb7cf;aspect-ratio:16/10;border:1px solid var(--pgn-color-light-500,#e1e1e1);background-color:var(--thumb-bg);border-radius:.25rem;grid-template-columns:1fr 1fr;display:grid;overflow:hidden}.variant-thumb--dark{--thumb-bg:var(--cover-dark-bg,#223e5d);--thumb-ink:var(--cover-on-dark-color,var(--pgn-color-white,#fff))}.variant-thumb--short{aspect-ratio:2}.variant-thumb--image-left .variant-thumb-image{order:-1}.variant-thumb--center .variant-thumb-text{align-items:center}.variant-thumb--hero{grid-template-columns:1fr;position:relative}.variant-thumb--hero .variant-thumb-text{z-index:1;justify-content:flex-end;width:55%}.variant-thumb--hero .variant-thumb-image{background:linear-gradient(160deg,#6d8fb0,#1d3550);position:absolute;inset:0}.variant-thumb--hero.variant-thumb--center .variant-thumb-text{justify-content:center;width:100%}.variant-thumb--contained{grid-template-columns:1fr .8fr;padding:8%}.variant-thumb--contained .variant-thumb-image{aspect-ratio:1;border-radius:.2rem;align-self:center}.variant-thumb--stacked{grid-template-rows:auto 1fr;grid-template-columns:1fr;padding:6% 14%}.variant-thumb--stacked .variant-thumb-text{align-items:center;padding:0 0 6%}.variant-thumb--stacked .variant-thumb-image{border-radius:.2rem}.variant-thumb-text{flex-direction:column;justify-content:center;gap:3px;padding:10%;display:flex}.variant-thumb-line{background-color:var(--thumb-ink);opacity:.6;border-radius:2px;width:80%;height:3px;display:block}.variant-thumb-line--short{width:35%}.variant-thumb-line--title{opacity:1;width:95%;height:6px}.variant-thumb-image{background-color:var(--thumb-image)}", zp = (e, t, n) => {
	let r = e.handlerUrl(T(t), "studio_save");
	S({
		runtime: e,
		element: t,
		config: n.config,
		styles: Rp
	})(/* @__PURE__ */ (0, $.jsx)(bp.Provider, {
		value: n.config,
		children: /* @__PURE__ */ (0, $.jsx)(Lp, {
			initialData: n.data,
			logoUrl: n.logo_url,
			onSave: (t) => _({
				saveUrl: r,
				data: t,
				runtime: e,
				errorMessage: "Some fields need attention before the cover can be saved."
			}),
			onCancel: () => e.notify("cancel", {})
		})
	}));
};
export { zp as renderBlock };
