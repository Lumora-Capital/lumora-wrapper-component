import { jsx as l, jsxs as v, Fragment as xe } from "react/jsx-runtime";
import { ChevronRightIcon as Ps, ChevronUpIcon as Fs, ChevronDownIcon as Bs, SparklesIcon as zs, BellIcon as xr, SettingsIcon as Hs, LogOutIcon as vr, MenuIcon as yr, SearchIcon as Xl, CheckIcon as Ws, SunMoonIcon as Gs, SunIcon as Us, MoonIcon as Xs } from "lucide-react";
import * as c from "react";
import { useState as Ye, useCallback as xl, useRef as _n, useEffect as Zt, useMemo as Ks, useLayoutEffect as js } from "react";
import { clsx as Ys } from "clsx";
import { extendTailwindMerge as qs } from "tailwind-merge";
import { Tooltip as Tt, Slot as Vs, Popover as Wn, DropdownMenu as Ot, Dialog as Jt } from "radix-ui";
import { createPortal as Er } from "react-dom";
import Po from "axios";
import { cva as Zs } from "class-variance-authority";
const Js = qs({ prefix: "lw" });
function E(...e) {
  return Js(Ys(e));
}
const Fo = "lw:flex lw:flex-row lw:items-center lw:gap-2 lw:min-w-0 lw:shrink-0 lw:[&_svg]:text-inherit lw:[&_svg]:fill-current", Qs = ({
  logo: e,
  title: t,
  appName: n,
  onClick: o,
  color: r,
  testId: s,
  menuOpen: i
}) => {
  const a = /* @__PURE__ */ v(xe, { children: [
    t ? /* @__PURE__ */ l(
      "h6",
      {
        className: "lw:overflow-hidden lw:text-ellipsis lw:whitespace-nowrap lw:text-[18px] lw:leading-none lw:font-semibold lw:uppercase",
        style: { color: r },
        children: t
      }
    ) : null,
    e
  ] });
  return o ? /* @__PURE__ */ l(
    "button",
    {
      type: "button",
      onClick: o,
      "aria-label": i === void 0 ? `${n} home` : `${n}: switch platform`,
      ...i !== void 0 && {
        "aria-haspopup": "menu",
        "aria-expanded": i
      },
      "data-testid": s,
      className: E(
        Fo,
        "lw:cursor-pointer lw:rounded-lg lw:px-1 lw:-mx-1 lw:outline-none lw:hover:bg-accent lw:focus-visible:outline-2 lw:focus-visible:outline-solid lw:focus-visible:outline-offset-2 lw:focus-visible:outline-(--lw-brand-color)"
      ),
      style: { color: r, "--lw-brand-color": r },
      children: a
    }
  ) : /* @__PURE__ */ l("div", { "data-testid": s, className: Fo, style: { color: r }, children: a });
}, Gn = Qs, Nr = c.createContext(void 0), ea = () => typeof document < "u" && document.documentElement.getAttribute("data-color-scheme") === "dark", ta = (e) => {
  if (typeof MutationObserver > "u" || typeof document > "u")
    return () => {
    };
  const t = new MutationObserver(e);
  return t.observe(document.documentElement, {
    attributes: !0,
    attributeFilter: ["data-color-scheme"]
  }), () => t.disconnect();
}, Je = () => {
  const e = c.useContext(Nr), t = c.useSyncExternalStore(
    ta,
    ea,
    () => !1
  );
  return e ? e === "dark" : t;
}, un = () => ({
  "data-lw-scope": "",
  "data-lw-theme": Je() ? "dark" : "light"
}), Sr = c.forwardRef(({ className: e, sideOffset: t = 4, arrow: n = !1, children: o, ...r }, s) => {
  const i = un();
  return /* @__PURE__ */ l(Tt.Portal, { children: /* @__PURE__ */ v(
    Tt.Content,
    {
      ref: s,
      ...i,
      "data-slot": "tooltip-content",
      sideOffset: t,
      className: E(
        "lw:z-[1500] lw:max-w-xs lw:rounded-md lw:bg-tooltip lw:px-2 lw:py-1 lw:text-xs lw:font-medium lw:text-tooltip-foreground lw:animate-in lw:fade-in-0 lw:zoom-in-95 lw:data-[state=closed]:animate-out lw:data-[state=closed]:fade-out-0 lw:data-[state=closed]:zoom-out-95",
        e
      ),
      ...r,
      children: [
        o,
        n ? /* @__PURE__ */ l(
          Tt.Arrow,
          {
            className: "lw:fill-tooltip",
            width: 10,
            height: 5
          }
        ) : null
      ]
    }
  ) });
});
Sr.displayName = "TooltipContent";
function Ze({
  title: e,
  children: t,
  side: n = "top",
  align: o,
  sideOffset: r,
  open: s,
  onOpenChange: i,
  delayDuration: a = 300,
  contentClassName: u,
  contentStyle: d,
  disabled: w = !1,
  arrow: f = !1,
  disableHoverableContent: g = !0
}) {
  const p = e == null || e === "" || e === !1, [m, _] = c.useState(!1);
  (w || p) && m && _(!1);
  const S = (x) => {
    s === void 0 && _(x), i == null || i(x);
  };
  return /* @__PURE__ */ l(
    Tt.Provider,
    {
      delayDuration: a,
      disableHoverableContent: g,
      children: /* @__PURE__ */ v(
        Tt.Root,
        {
          open: w || p ? !1 : s ?? m,
          onOpenChange: S,
          children: [
            /* @__PURE__ */ l(Tt.Trigger, { asChild: !0, children: t }),
            p ? null : /* @__PURE__ */ l(
              Sr,
              {
                side: n,
                align: o,
                sideOffset: r,
                className: u,
                style: d,
                arrow: f,
                children: e
              }
            )
          ]
        }
      )
    }
  );
}
const vl = (e, t) => (n) => {
  e == null || e(n), t(n);
}, na = ({
  children: e,
  onOpenChange: t,
  ...n
}) => {
  const [o, r] = c.useState(!1), s = c.useRef(!1), i = c.useRef(!1), a = c.Children.only(e), u = c.cloneElement(a, {
    onPointerEnter: vl(a.props.onPointerEnter, () => {
      s.current = !0;
    }),
    onPointerLeave: vl(a.props.onPointerLeave, () => {
      s.current = !1, i.current = !1;
    }),
    onClickCapture: vl(a.props.onClickCapture, () => {
      i.current = !0, r(!1);
    })
  });
  return /* @__PURE__ */ l(
    Ze,
    {
      ...n,
      open: o,
      onOpenChange: (d) => {
        d && (!s.current || i.current) || (r(d), t == null || t(d));
      },
      children: u
    }
  );
}, Ln = na, Dl = !1, It = (e) => e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey, At = (e) => {
  var t;
  return !!((t = e.subitems) != null && t.length);
}, _t = (e, t) => e ? `${e}/${t.text}` : t.text, at = (e, t) => {
  var n;
  return t ? e.path && t === e.path ? !0 : ((n = e.subitems) == null ? void 0 : n.some((o) => at(o, t))) ?? !1 : !1;
}, qe = (e, t) => !!(t && e.path === t), Kl = (e, t) => (e ?? []).flatMap((n) => {
  const o = n.icon ?? t;
  return At(n) ? Kl(n.subitems, o) : n.path ? [{ sub: n, icon: o }] : [];
}), Ml = (e) => {
  const t = jn(e);
  if (!t)
    return "#ffffff";
  const [n, o, r] = t.map((i) => {
    const a = i / 255;
    return a <= 0.03928 ? a / 12.92 : ((a + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * n + 0.7152 * o + 0.0722 * r > 0.5 ? "#0b1f1c" : "#ffffff";
}, tn = (e) => {
  const t = jn(e);
  if (!t)
    return "rgba(1, 88, 79, 0.12)";
  const [n, o, r] = t;
  return `rgba(${n}, ${o}, ${r}, 0.14)`;
}, ct = (e, t) => {
  const n = jn(e);
  return n ? `rgba(${n[0]}, ${n[1]}, ${n[2]}, ${t})` : e;
}, jn = (e) => {
  let t = e.trim().replace(/^#/, "");
  if (t.length === 3 && (t = t.split("").map((o) => o + o).join("")), t.length !== 6 || /[^0-9a-fA-F]/.test(t))
    return null;
  const n = parseInt(t, 16);
  return [n >> 16 & 255, n >> 8 & 255, n & 255];
}, _r = (e) => e.replace(/_/g, " ").split(/\s+/).filter(Boolean).join(" ").toUpperCase(), jl = (e) => e ? "rgba(255, 255, 255, 0.12)" : "rgba(15, 23, 42, 0.1)", la = (e) => e ? "0 12px 32px -8px rgba(0, 0, 0, 0.6)" : "0 12px 32px -8px rgba(15, 23, 42, 0.18), 0 2px 6px rgba(15, 23, 42, 0.06)", oa = "lw-tile-in", Ie = "lw-motion-none", Rr = "lw-motion-fade", Tr = "lw-motion-fade-fast", ot = 6, Yl = "9, 193, 174", Ar = c.createContext(
  void 0
), Yn = c.createContext(
  void 0
), ql = (e) => c.useContext(Yn) ?? e, qn = () => {
  const e = c.useContext(Ar), t = e ? jn(e) : null;
  return t ? t.join(", ") : Yl;
}, ra = (e, t, n = Yl) => ({
  // Solid: the surface colour, a hairline edge and a shadow
  className: "lw:relative",
  style: {
    backgroundColor: t,
    boxShadow: `${la(e)}, 0 0 0 1px ${jl(e)}`
  }
}), Vl = (e, t) => ({
  className: "lw:rounded-md lw:border lw:border-solid lw:px-2.5 lw:py-1.5 lw:text-[0.8125rem] lw:leading-[1.4] lw:font-semibold",
  style: {
    color: e ? "#ffffff" : "#0b1f1c",
    backgroundColor: t ?? (e ? "rgb(30, 36, 48)" : "#ffffff"),
    borderColor: jl(e),
    boxShadow: e ? "0 6px 16px -6px rgba(0, 0, 0, 0.6)" : "0 6px 16px -6px rgba(15, 23, 42, 0.2)"
  }
}), Cr = (e) => e ? "#ffffff" : "#0b1f1c", Zl = "lw-glass-grow", Jl = "lw-content-in", Or = (e, t = Yl, n = `rgba(${t}, 0.2)`) => ({
  // Solid: a flat tint of the accent
  background: `rgba(${t}, ${e ? 0.2 : 0.12})`,
  boxShadow: "none"
}), Ir = (e, t, n = "solid") => n === "solid" ? { background: e, boxShadow: "none" } : {
  background: ct(e, t ? 0.16 : 0.1),
  boxShadow: `inset 0 0 0 1px ${ct(e, 0.45)}`
}, sa = (e, t) => {
  const n = (o) => ({
    className: "lw-glass-well",
    style: {
      "--lw-well-bg": o.bg,
      "--lw-well-shadow": o.shadow,
      "--lw-well-hover-bg": o.hoverBg,
      "--lw-well-focus-bg": o.focusBg,
      "--lw-well-focus-shadow": o.focusShadow
    }
  });
  {
    const o = `inset 0 0 0 1px ${jl(e)}`, r = e ? "rgba(255, 255, 255, 0.06)" : "#ffffff";
    return n({
      bg: e ? "rgba(255, 255, 255, 0.04)" : "#ffffff",
      shadow: o,
      hoverBg: r,
      focusBg: r,
      focusShadow: `${o}, 0 0 0 3px ${t}`
    });
  }
}, aa = 100, $r = 80, Pn = 56, Ll = 72, Fn = 288, nn = 64, Te = 44, Pl = 24, Vn = 4, it = 8, kr = 1.4, Dr = ot, ia = nn + 2 * it, Mr = { xs: 2, md: "18px" }, ca = ["xs", "sm", "md", "lg", "xl"], da = 8, Bo = (e) => typeof e == "number" ? `${e * da}px` : e, Lr = (e) => typeof e == "object" ? Object.fromEntries(
  ca.filter((t) => e[t] !== void 0).map((t) => [
    `--lw-cp-${t}`,
    Bo(e[t])
  ])
) : { "--lw-cp-xs": Bo(e) }, ln = (e, t) => e === "flyout" && (t === "collapsible" || t === "panel"), ua = (e, t, n) => e && ln(t, n), Ql = (e, t, n) => e && t === "expand" && (n === "collapsible" || n === "panel"), Pr = ({
  showSidebar: e,
  isMobile: t,
  sidebarVariant: n,
  sidebarSubmenu: o,
  sidebarAutoHide: r = !1,
  sidebarAlwaysExpanded: s = !1
}) => !e || t ? 0 : n === "rail-labeled" ? $r : ln(o, n) ? r ? 0 : nn + 2 * it : Ql(s, o, n) ? Fn : n === "collapsible" || n === "panel" ? Ll : aa, Zn = (e, t) => e ?? (t ? "hsl(220, 30%, 7%)" : "#ffffff"), Fr = (e, t) => e ?? (t ? "hsl(220, 35%, 9%)" : "#f2f9fc"), Br = { stiffness: 320, damping: 24 }, zr = { stiffness: 320, damping: 28 }, eo = { stiffness: 520, damping: 20 }, to = { stiffness: 380, damping: 36 }, Jn = { stiffness: 260, damping: 28 }, wa = "cubic-bezier(0.32, 1.28, 0.52, 1)", fa = 420, zo = 60, ma = (() => {
  try {
    return typeof CSS < "u" && typeof CSS.supports == "function" && CSS.supports("animation-timing-function", "linear(0, 1)");
  } catch {
    return !1;
  }
})(), Ho = /* @__PURE__ */ new Map(), $e = ({
  stiffness: e,
  damping: t,
  mass: n = 1
}) => {
  const o = `${e}/${t}/${n}`, r = Ho.get(o);
  if (r)
    return r;
  if (!ma)
    return { easing: wa, duration: fa };
  const s = 1 / 600;
  let i = 0, a = 0, u = 0, d = 1 / zo;
  const w = [0];
  for (; u < 3; ) {
    const g = (-e * (i - 1) - t * a) / n;
    if (a += g * s, i += a * s, u += s, u >= d && (w.push(i), d += 1 / zo, Math.abs(i - 1) < 1e-3 && Math.abs(a) < 0.01))
      break;
  }
  w[w.length - 1] = 1;
  const f = {
    easing: `linear(${w.map((g) => Number(g.toFixed(4))).join(", ")})`,
    duration: Math.round(u * 1e3)
  };
  return Ho.set(o, f), f;
}, on = (e) => !!(e && typeof e.animate == "function"), $t = () => typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, pa = (e) => {
  !e || typeof e.getAnimations != "function" || e.getAnimations({ subtree: !1 }).forEach((t) => t.cancel());
}, ha = (e, t = 1.14) => {
  if (!on(e) || $t())
    return;
  const n = $e(eo);
  e.animate(
    [
      { transform: "scale(1)", easing: "cubic-bezier(0.2, 0, 0, 1)" },
      { transform: `scale(${t})`, offset: 0.18, easing: n.easing },
      { transform: "scale(1)" }
    ],
    { duration: Math.round(n.duration / 0.82) }
  );
}, ga = 1.6, Hr = 110, rn = 110, ba = 6, rt = $e(to), xa = (e, t = Hr) => e >= t ? 0 : (1 + Math.cos(Math.PI * e / t)) / 2, Wr = (e, t) => {
  const { offsetWidth: n, offsetHeight: o } = e;
  if (!(n > 0 && o > 0))
    return 1 / 0;
  const r = t.getBoundingClientRect(), s = r.left + t.clientLeft, i = r.top + t.clientTop, a = e.getBoundingClientRect(), u = a.left + a.width / 2, d = a.top + a.height / 2, w = Math.min(
    u - n / 2 - s,
    s + t.clientWidth - (u + n / 2)
  ), f = Math.min(
    d - o / 2 - i,
    i + t.clientHeight - (d + o / 2)
  );
  return Math.min(1 + 2 * w / n, 1 + 2 * f / o);
}, Gr = (e, {
  enabled: t,
  axis: n,
  itemSelector: o,
  glyphSelector: r,
  transition: s,
  maxScale: i = ga,
  reach: a = Hr,
  carrierSelector: u,
  spacing: d = 0,
  hoveredOnly: w = !1,
  boundsRef: f
}) => {
  const g = c.useRef(0), p = c.useRef(
    /* @__PURE__ */ new WeakMap()
  ), m = c.useRef(/* @__PURE__ */ new Set()), _ = c.useRef(null), S = (C) => {
    var I;
    _.current !== C && ((I = _.current) == null || I.removeAttribute("data-dock-hovered"), C == null || C.setAttribute("data-dock-hovered", ""), _.current = C);
  }, x = c.useRef(/* @__PURE__ */ new Set()), N = s ? `, ${s}` : "", R = w ? `${rt.duration}ms ${rt.easing}` : `${rn}ms ease-out`, A = (C) => u ? C.closest(u) : null, y = (C) => {
    const [I = "0", L = "0"] = C.split(" ").filter(Boolean);
    return n === "x" ? parseFloat(I) || 0 : parseFloat(L) || 0;
  }, b = (C) => {
    const I = A(C);
    if (!I)
      return 0;
    const L = getComputedStyle(I).translate;
    return y(
      L && L !== "none" ? L : I.style.translate
    );
  }, T = (C, I) => {
    var W;
    const J = (n === "x" ? C.offsetWidth : C.offsetHeight) * (Number(C.style.scale) || 1) / 2, X = O(C) + y(((W = A(C)) == null ? void 0 : W.style.translate) ?? "");
    return Math.max(0, Math.abs(I - X) - J);
  }, O = (C) => {
    const I = C.getBoundingClientRect();
    return (n === "x" ? I.left + I.width / 2 : I.top + I.height / 2) - b(C);
  }, j = (C) => {
    const I = C.getBoundingClientRect();
    return Array.from(C.querySelectorAll(o)).filter((L) => {
      var te;
      const J = (te = L.parentElement) == null ? void 0 : te.closest(o);
      if (J && C.contains(J))
        return !1;
      const X = L.getBoundingClientRect(), W = O(L), ie = n === "x" ? W : X.left + X.width / 2, V = n === "x" ? X.top + X.height / 2 : W;
      return X.width > 0 && ie >= I.left && ie <= I.right && V >= I.top && V <= I.bottom;
    }).map((L) => ({
      item: L,
      glyph: r ? L.querySelector(r) : L
    })).filter(
      (L) => L.glyph !== null
    );
  }, k = (C, I) => {
    if (I === C)
      return i;
    let L = p.current.get(I);
    if (L === void 0) {
      const W = Number(I.style.scale) || 1, ie = I.getBoundingClientRect();
      L = { width: ie.width / W, height: ie.height / W }, p.current.set(I, L);
    }
    if (!(L.width > 0 && L.height > 0))
      return 1;
    const J = C.getBoundingClientRect(), X = Math.min(
      J.width / L.width,
      J.height / L.height
    );
    return Math.max(1, Math.min(X, i));
  }, z = (C) => {
    const I = f == null ? void 0 : f.current;
    return I != null && I.contains(C) ? Wr(C, I) : 1 / 0;
  }, D = () => {
    var C, I, L, J;
    cancelAnimationFrame(g.current), m.current.forEach((X) => {
      X.style.transition = `scale ${rt.duration}ms ${rt.easing}${N}`, X.style.scale = "";
    }), m.current.clear(), S(null), x.current.forEach((X) => {
      X.style.transition = `translate ${rt.duration}ms ${rt.easing}`, X.style.translate = "", X.style.removeProperty("--dock-scale");
    }), x.current.clear(), (C = e.current) == null || C.style.setProperty(
      "--dock-scale-timing",
      `${rt.duration}ms ${rt.easing}`
    ), (I = e.current) == null || I.style.removeProperty("--dock-spread"), (L = e.current) == null || L.style.removeProperty("--dock-max-scale"), (J = e.current) == null || J.style.removeProperty("--dock-active-scale");
  }, H = (C, I, L) => {
    const J = n === "x" ? I : L, X = j(C).map(({ item: V, glyph: te }) => {
      const ve = O(V), Q = w ? V === _.current ? 1 : 0 : xa(Math.abs(J - ve), a), ce = 1 + (Math.max(1, Math.min(k(V, te), z(te))) - 1) * Q;
      te.style.transition = `scale ${R}${N}`, ce > 1.001 ? (te.style.scale = ce.toFixed(3), m.current.add(te)) : m.current.has(te) && (te.style.scale = "", m.current.delete(te));
      const he = n === "x" ? V.offsetWidth : V.offsetHeight, Se = (ce - 1) * he + 2 * d * Q;
      return { item: V, centre: ve, scale: ce, growth: Se };
    });
    C.style.setProperty("--dock-scale-timing", R), C.style.setProperty(
      "--dock-max-scale",
      Math.max(1, ...X.map(({ scale: V }) => V)).toFixed(3)
    );
    const W = X.find(({ item: V }) => V.dataset.active === "true");
    if (C.style.setProperty(
      "--dock-active-scale",
      ((W == null ? void 0 : W.scale) ?? 1).toFixed(3)
    ), !u)
      return;
    const ie = X.reduce((V, { growth: te }) => V + te, 0);
    C.style.setProperty("--dock-spread", `${ie.toFixed(1)}px`), X.forEach(({ item: V, centre: te, scale: ve, growth: Q }) => {
      const ne = A(V);
      if (!ne)
        return;
      const ce = X.reduce(
        (he, Se) => Se.centre < te ? he + Se.growth : he,
        Q / 2
      );
      ne.style.transition = `translate ${R}`, Math.abs(ce) > 0.1 || ve > 1.001 ? (ne.style.translate = n === "x" ? `${ce.toFixed(1)}px 0` : `0 ${ce.toFixed(1)}px`, ne.style.setProperty("--dock-scale", ve.toFixed(3)), x.current.add(ne)) : x.current.has(ne) && (ne.style.translate = "", ne.style.removeProperty("--dock-scale"), x.current.delete(ne));
    });
  }, ee = (C) => {
    if (C.pointerType && C.pointerType !== "mouse" || $t())
      return;
    const I = C.currentTarget, { clientX: L, clientY: J } = C;
    cancelAnimationFrame(g.current), g.current = requestAnimationFrame(() => {
      const X = I.getBoundingClientRect(), W = n === "x" ? J : L, [ie, V] = n === "x" ? [X.top, X.bottom] : [X.left, X.right];
      if (W < ie || W > V) {
        D();
        return;
      }
      if (w) {
        const te = n === "x" ? L : J, ve = _.current;
        if (!(ve && I.contains(ve) && T(ve, te) <= ba)) {
          let ne = null, ce = 1 / 0;
          j(I).forEach(({ item: he }) => {
            const Se = T(he, te);
            Se < ce && (ne = he, ce = Se);
          }), ne && S(ne);
        }
      }
      H(I, L, J);
    });
  }, F = (C) => {
    const I = e.current;
    if (!t || !I || $t())
      return;
    w && S(C);
    const L = C.getBoundingClientRect();
    H(I, L.left + L.width / 2, L.top + L.height / 2);
  };
  return c.useEffect(() => {
    t || D();
  }, [t]), c.useEffect(() => () => cancelAnimationFrame(g.current), []), {
    containerProps: t ? { onPointerMove: ee, onPointerLeave: D, onScrollCapture: D } : {},
    swellOn: F,
    settle: D
  };
}, sn = "data-rail-item", Ur = `[${sn}], button, [role="button"]`, wn = c.createContext(!1), no = () => {
  const e = c.useContext(wn), t = Je(), n = c.useContext(Yn);
  if (!e)
    return {};
  const o = Vl(t, n);
  return {
    arrow: !1,
    contentClassName: o.className,
    contentStyle: o.style,
    sideOffset: 6
  };
}, Ct = $e(to), lo = ({
  enabled: e,
  isDark: t,
  selector: n,
  size: o,
  radius: r,
  pinSelector: s,
  pinKey: i = null
}) => {
  const a = c.useRef(null), u = qn(), [d, w] = c.useState(null), f = c.useRef(null), g = c.useRef(null), p = (y, b) => {
    g.current = b;
    const T = b.getBoundingClientRect(), O = y.getBoundingClientRect(), j = o ?? T.width, k = o ?? T.height, z = {
      top: Math.round(T.top - O.top + (T.height - k) / 2),
      left: Math.round(T.left - O.left + (T.width - j) / 2),
      width: Math.round(j),
      height: Math.round(k)
    };
    w(
      (D) => D && D.visible && D.top === z.top && D.left === z.left && D.width === z.width && D.height === z.height ? D : { ...z, visible: !0, instant: !(D != null && D.visible) }
    );
  }, m = (y, b) => {
    var O;
    const T = (O = b == null ? void 0 : b.closest) == null ? void 0 : O.call(b, n);
    return T && y.contains(T) ? T : null;
  }, _ = (y) => {
    if (!e)
      return;
    const b = m(y.currentTarget, y.target);
    b && p(y.currentTarget, b);
  }, S = (y) => {
    if (!e)
      return;
    const b = m(y.currentTarget, y.target);
    b && y.target.matches(":focus-visible") && p(y.currentTarget, b);
  }, x = () => {
    var T;
    const y = (T = a.current) == null ? void 0 : T.parentElement, b = s && (y == null ? void 0 : y.querySelector(s));
    return y && b ? { container: y, item: b } : null;
  }, N = () => {
    const y = x();
    if (y) {
      p(y.container, y.item);
      return;
    }
    g.current = null, w((b) => b != null && b.visible ? { ...b, visible: !1 } : b);
  };
  c.useEffect(() => {
    var b, T;
    if (!e)
      return;
    const y = x();
    y ? p(y.container, y.item) : (T = (b = a.current) == null ? void 0 : b.parentElement) != null && T.matches(":hover") || N();
  }, [e, i]);
  const R = (y) => {
    const b = y.relatedTarget;
    (!b || !y.currentTarget.contains(b)) && (y.currentTarget.matches(":hover") || N());
  };
  return c.useEffect(() => {
    const y = a.current;
    if (!(d != null && d.visible)) {
      f.current = null;
      return;
    }
    const b = f.current;
    if (f.current = d.top, !on(y) || $t() || b === null || d.instant)
      return;
    const T = Math.min(Math.abs(d.top - b) / 600, 0.08);
    T && y.animate(
      // On `transform`, which composes with the swell's `scale` rather
      // than overriding it (that snapped the drop back to 1 mid-swell)
      [
        { transform: "scale(1, 1)" },
        {
          transform: `scale(${1 - T / 2}, ${1 + T})`,
          offset: 0.35
        },
        { transform: "scale(1, 1)" }
      ],
      { duration: Ct.duration, easing: "ease-out" }
    );
  }, [d == null ? void 0 : d.top, d == null ? void 0 : d.visible, d == null ? void 0 : d.instant]), {
    lens: e && d ? /* @__PURE__ */ l(
      "div",
      {
        ref: a,
        "aria-hidden": !0,
        "data-glass-lens": "",
        "data-visible": d.visible ? "true" : "false",
        className: E(
          "lw:pointer-events-none lw:absolute lw:top-0 lw:left-0",
          Rr
        ),
        style: {
          ...Or(t, u),
          borderRadius: `${r}px`,
          width: d.width,
          height: d.height,
          // Placed with `translate`, which the browser applies before
          // `scale`: the well-up and stretch then scale the drop in
          // place instead of scaling its offset.
          translate: `${d.left}px ${d.top}px`,
          // Swells with the item under it (useDockMagnify); fades in
          // and out at its item's size, never popping from smaller
          scale: "var(--dock-max-scale, 1)",
          opacity: d.visible ? 1 : 0,
          // Its scale on the item's own timing, swelling and settling
          // (useDockMagnify), so the two move as one
          transition: d.instant ? `opacity 160ms ease, scale var(--dock-scale-timing, ${rn}ms ease-out)` : `translate ${Ct.duration}ms ${Ct.easing}, width 220ms ease, height 220ms ease, opacity 160ms ease, scale var(--dock-scale-timing, ${rn}ms ease-out)`
        }
      }
    ) : null,
    // A scroll inside the container moves the items out from under it
    containerProps: e ? {
      onMouseOver: _,
      onMouseLeave: N,
      onFocus: S,
      onBlur: R,
      onScrollCapture: N
    } : {}
  };
}, va = (e, t, n = null) => {
  const o = lo({
    enabled: e,
    isDark: t,
    selector: Ur,
    // The rail's buttons exactly, so the hover sits on the item
    size: Te,
    radius: ot,
    pinSelector: `[${sn}][data-open="true"]`,
    pinKey: n
  });
  return {
    ...o,
    lens: o.lens ? c.cloneElement(o.lens, {
      "data-testid": "sidebar-rail-lens"
    }) : null
  };
}, ya = (e, t) => {
  let n = 0, o = 0, r = e;
  for (; r && r !== t; ) {
    n += r.offsetTop, o += r.offsetLeft;
    const a = r.offsetParent;
    for (let u = r.parentElement; u && u !== t && (n -= u.scrollTop, o -= u.scrollLeft, u !== a); u = u.parentElement)
      ;
    r = a;
  }
  if (r === t && e.offsetWidth)
    return {
      top: Math.round(n),
      left: Math.round(o),
      width: e.offsetWidth,
      height: e.offsetHeight
    };
  const s = e.getBoundingClientRect(), i = t.getBoundingClientRect();
  return {
    top: Math.round(s.top - i.top),
    left: Math.round(s.left - i.left),
    width: Math.round(s.width),
    height: Math.round(s.height)
  };
}, Wo = ({
  enabled: e,
  isDark: t,
  color: n,
  containerRef: o
}) => {
  const r = c.useRef(null), [s, i] = c.useState(null), a = c.useRef(null), u = c.useCallback(
    (w) => {
      const f = o.current;
      if (!e || !f)
        return;
      const g = f.querySelector(
        `[${sn}][data-active="true"]`
      );
      if (!g) {
        i(
          (m) => m != null && m.visible ? { ...m, visible: !1 } : m
        );
        return;
      }
      const p = ya(g, f);
      i(
        (m) => m && m.visible && m.top === p.top && m.left === p.left && m.width === p.width && m.height === p.height ? m : {
          ...p,
          visible: !0,
          instant: w || !(m != null && m.visible)
        }
      );
    },
    [e, o]
  );
  return c.useLayoutEffect(() => {
    u(!1);
  }), c.useEffect(() => {
    const w = o.current;
    if (!e || !w)
      return;
    let f = 0;
    const g = () => {
      cancelAnimationFrame(f), f = requestAnimationFrame(() => u(!1));
    }, p = typeof ResizeObserver > "u" ? null : new ResizeObserver(() => u(!0));
    p == null || p.observe(w);
    const m = typeof MutationObserver > "u" ? null : new MutationObserver(g);
    return m == null || m.observe(w, {
      subtree: !0,
      childList: !0,
      attributes: !0,
      attributeFilter: ["data-active", "class", "hidden"]
    }), () => {
      cancelAnimationFrame(f), p == null || p.disconnect(), m == null || m.disconnect();
    };
  }, [e, o, u]), c.useEffect(() => {
    const w = r.current;
    if (!(s != null && s.visible)) {
      a.current = null;
      return;
    }
    const f = a.current;
    if (a.current = s.top, f === null || s.instant || !on(w) || $t())
      return;
    const g = Math.min(Math.abs(s.top - f) / 600, 0.08);
    g && w.animate(
      // On `transform`, which composes with the swell's `scale` rather
      // than overriding it (that snapped the drop back to 1 mid-swell)
      [
        { transform: "scale(1, 1)" },
        {
          transform: `scale(${1 - g / 2}, ${1 + g})`,
          offset: 0.35
        },
        { transform: "scale(1, 1)" }
      ],
      { duration: Ct.duration, easing: "ease-out" }
    );
  }, [s == null ? void 0 : s.top, s == null ? void 0 : s.visible, s == null ? void 0 : s.instant]), { glass: e && s ? /* @__PURE__ */ l(
    "div",
    {
      ref: r,
      "aria-hidden": !0,
      "data-active-glass": "",
      "data-testid": "sidebar-rail-active",
      "data-visible": s.visible ? "true" : "false",
      className: E(
        "lw:pointer-events-none lw:absolute lw:top-0 lw:left-0",
        Rr
      ),
      style: {
        ...Ir(n, t),
        borderRadius: `${ot}px`,
        width: s.width,
        height: s.height,
        translate: `${s.left}px ${s.top}px`,
        // Swells with its item (useDockMagnify); fades in and out at
        // its item's size, never popping from smaller
        scale: "var(--dock-active-scale, 1)",
        opacity: s.visible ? 1 : 0,
        // Its scale on the item's own timing, swelling and settling
        // (useDockMagnify), so the two move as one
        transition: s.instant ? `opacity 160ms ease, scale var(--dock-scale-timing, ${rn}ms ease-out)` : `translate ${Ct.duration}ms ${Ct.easing}, width 220ms ease, height 220ms ease, opacity 160ms ease, scale var(--dock-scale-timing, ${rn}ms ease-out)`
      }
    }
  ) : null };
}, Oe = 52, yl = 2, Ea = 10, Na = Oe / 2, El = "[data-flyout-tile]", oo = 4, ro = 32, Fl = ro + oo, Sa = 104, Xt = 24, Xr = "background 160ms ease, color 160ms ease, transform 120ms ease", _a = 10, Kr = 10, Go = Kr + 2, Ra = 18, Uo = 1.08, Ta = (e) => {
  for (let t = e.parentElement; t; t = t.parentElement) {
    const { overflowY: n } = getComputedStyle(t);
    if (n === "auto" || n === "scroll")
      return t;
  }
  return null;
}, Aa = (e) => {
  const t = Ta(e);
  if (!t)
    return Uo;
  const n = Wr(e, t);
  return Math.min(Uo, n / Math.min(n, kr));
}, Ca = 1190, Oa = 1195, Ia = 1355, Xo = 120, $a = 220, Ko = 200, jo = 8, Yo = $e(Br), Ve = $e(to), qo = $e(Jn), Vo = 8192, ka = ({ left: e, top: t, width: n, height: o, radius: r }) => {
  const s = Math.min(r, n / 2, o / 2), i = e + n, a = t + o, u = `A ${s} ${s} 0 0 1`;
  return `path(evenodd, 'M 0 0 H ${Vo} V ${Vo} H 0 Z M ${e + s} ${t} H ${i - s} ${u} ${i} ${t + s} V ${a - s} ${u} ${i - s} ${a} H ${e + s} ${u} ${e} ${a - s} V ${t + s} ${u} ${e + s} ${t} Z')`;
}, Da = ({
  group: e,
  groupKey: t,
  anchor: n,
  railEdge: o,
  railShape: r,
  activePath: s,
  focusFirst: i = !1,
  onNavigate: a,
  onClose: u,
  panelProps: d,
  accentColor: w,
  activeBackgroundColor: f,
  activeForegroundColor: g,
  solidSurface: p
}) => {
  var ke;
  const m = Je(), _ = un(), S = !!(e && n), x = c.useRef(null);
  e && t && (x.current = { group: e, key: t });
  const N = x.current, R = c.useRef(null);
  n && (R.current = { anchor: n, railEdge: o });
  const [A, y] = c.useState(S);
  S && !A && y(!0);
  const [b, T] = c.useState(S);
  S && !b && T(!0), c.useEffect(() => {
    if (S)
      return;
    const M = setTimeout(() => T(!1), Ko);
    return () => clearTimeout(M);
  }, [S]);
  const O = c.useRef(null), [j, k] = c.useState({
    x: 0,
    y: 0
  }), z = c.useCallback(() => {
    const M = R.current, Y = O.current;
    if (!M || !Y)
      return;
    const U = M.anchor.getBoundingClientRect(), G = Y.offsetHeight, le = Math.round(M.railEdge + _a), ae = U.top + U.height / 2 - G / 2, fe = window.innerHeight - G - jo, Ae = Math.round(
      Math.max(jo, Math.min(ae, fe))
    );
    k((ge) => ge.x === le && ge.y === Ae ? ge : { x: le, y: Ae });
  }, []);
  c.useLayoutEffect(() => {
    if (!A)
      return;
    z(), window.addEventListener("resize", z), window.addEventListener("scroll", z, !0);
    const M = typeof ResizeObserver > "u" || !O.current ? null : new ResizeObserver(z);
    return M && O.current && M.observe(O.current), () => {
      window.removeEventListener("resize", z), window.removeEventListener("scroll", z, !0), M == null || M.disconnect();
    };
  }, [A, z, n, o, t]), c.useEffect(() => {
    if (!n)
      return;
    const M = Aa(n);
    M > 1.001 && ha(n, M);
  }, [n]);
  const [D, H] = c.useState(!1);
  c.useEffect(() => {
    if (!S) {
      H(!1);
      return;
    }
    let M = 0;
    const Y = requestAnimationFrame(() => {
      M = requestAnimationFrame(() => H(!0));
    });
    return () => {
      cancelAnimationFrame(Y), cancelAnimationFrame(M);
    };
  }, [S]);
  const ee = c.useMemo(
    () => N ? Kl(N.group.subitems, N.group.icon) : [],
    [N]
  ), F = c.useRef(null), C = Gr(F, {
    enabled: S,
    axis: "x",
    itemSelector: El,
    transition: Xr,
    // A bigger swell than the rail's: the tiles are the destination
    maxScale: yl,
    // The neighbours make room as it grows, and a little more
    carrierSelector: '[role="menuitem"]',
    spacing: Ea,
    // Only the tile under the pointer swells; the rest keep their size
    hoveredOnly: !0
  }), I = c.useRef(void 0), L = c.useCallback((M) => {
    var le;
    (le = I.current) == null || le.call(I), I.current = void 0;
    const Y = M == null ? void 0 : M.parentElement;
    if (!M || !Y || typeof MutationObserver > "u")
      return;
    const U = () => {
      const ae = M.offsetLeft - M.offsetWidth / 2, fe = Math.max(0, -ae), Ae = ae + fe, ge = Ae + M.offsetWidth;
      let Pe = 0;
      const Ue = (me, pe, ye) => {
        me < ge && me + pe > Ae && (Pe = Math.max(Pe, -ye - Go));
      }, Ee = (yl - 1) * Oe / 2;
      Y.querySelectorAll(El).forEach((me) => {
        Ue(
          me.offsetLeft - Ee,
          yl * Oe,
          me.offsetTop - Ee
        );
        const pe = me.closest('[role="menuitem"]'), ye = pe == null ? void 0 : pe.querySelector("[data-flyout-name]"), _e = ye == null ? void 0 : ye.parentElement;
        ye && _e && me.dataset.flyoutNameSide === "above" && Ue(
          _e.offsetLeft,
          ye.offsetWidth,
          _e.offsetTop + ye.offsetTop - Ee
        );
      });
      const Ce = Pe > 0 || fe > 0 ? `calc(-50% + ${fe.toFixed(1)}px) ${(-Pe).toFixed(1)}px` : "";
      M.style.translate !== Ce && (M.style.translate = Ce);
    };
    U();
    const G = new MutationObserver(U);
    G.observe(Y, {
      subtree: !0,
      attributes: !0,
      attributeFilter: ["style"]
    }), I.current = () => G.disconnect();
  }, []), J = c.useRef([]), [X, W] = c.useState([]);
  c.useLayoutEffect(() => {
    const M = () => {
      const U = ee.map(
        (G, le) => {
          var ae;
          return ((ae = J.current[le]) == null ? void 0 : ae.offsetWidth) ?? 0;
        }
      );
      W(
        (G) => G.length === U.length && G.every((le, ae) => le === U[ae]) ? G : U
      );
    };
    if (M(), typeof ResizeObserver > "u")
      return;
    const Y = new ResizeObserver(M);
    return J.current.slice(0, ee.length).forEach((U) => U && Y.observe(U)), () => Y.disconnect();
  }, [ee]);
  const ie = La(X, ee.length), V = c.useRef([]), te = ee.findIndex(
    ({ sub: M }) => qe(M, s)
  ), [ve, Q] = c.useState(0);
  c.useEffect(() => {
    Q(Math.max(te, 0));
  }, [t]), c.useEffect(() => {
    if (!S || !i)
      return;
    const M = setTimeout(() => {
      var Y;
      return (Y = V.current[0]) == null ? void 0 : Y.focus();
    });
    return () => clearTimeout(M);
  }, [S, i, t]);
  const ne = (M) => {
    var U;
    const Y = Math.max(0, Math.min(M, ee.length - 1));
    Q(Y), (U = V.current[Y]) == null || U.focus();
  }, ce = (M, Y) => {
    var U;
    switch (M.key) {
      case "ArrowRight":
        ne(Y + 1);
        break;
      case "ArrowLeft":
        Y === 0 ? u(!0) : ne(Y - 1);
        break;
      case " ":
        (U = V.current[Y]) == null || U.click();
        break;
      case "Home":
        ne(0);
        break;
      case "End":
        ne(ee.length - 1);
        break;
      case "Tab":
        u(!0);
        break;
      default:
        return;
    }
    M.preventDefault();
  }, he = "var(--lw-text-primary)", Se = m ? "#ffffff" : w;
  return /* @__PURE__ */ v(xe, { children: [
    b ? /* @__PURE__ */ l(
      "div",
      {
        "data-testid": "sidebar-flyout-scrim",
        "data-flyout-scrim": "",
        "data-state": S ? "open" : "closed",
        "aria-hidden": !0,
        onClick: () => u(),
        className: E(
          "lw:fixed lw:inset-y-0 lw:right-0",
          S ? "lw:animate-in lw:fade-in-0" : "lw:animate-out lw:fade-out-0 lw:[animation-fill-mode:forwards]"
        ),
        style: {
          left: r ? 0 : `${o}px`,
          // Clicks in the cut-out reach the rail beneath
          ...r ? { clipPath: ka(r) } : {},
          zIndex: Ca,
          animationDuration: `${S ? $a : Ko}ms`,
          // The flyout's only surface: a wash from the rail across
          // the page, strongest behind the tiles, fading to the right
          background: m ? "linear-gradient(90deg, rgba(24, 30, 40, 0.97) 0%, rgba(24, 30, 40, 0.9) 30%, rgba(24, 30, 40, 0.6) 55%, rgba(24, 30, 40, 0.2) 100%)" : "linear-gradient(90deg, rgba(236, 239, 243, 0.88) 0%, rgba(236, 239, 243, 0.78) 30%, rgba(236, 239, 243, 0.45) 55%, rgba(236, 239, 243, 0.1) 100%)"
        }
      }
    ) : null,
    A && typeof document < "u" ? Er(
      /* @__PURE__ */ l(
        "div",
        {
          ref: O,
          ..._,
          className: E(
            "lw:fixed lw:top-0 lw:left-0",
            Ie
          ),
          style: {
            zIndex: (ke = R.current) != null && ke.anchor.closest(
              '[data-auto-hide="true"]'
            ) ? Ia : Oa,
            transform: `translate(${j.x}px, ${j.y}px)`,
            transition: D ? `transform ${Ve.duration}ms ${Ve.easing}` : "none"
          },
          children: /* @__PURE__ */ l(
            Ma,
            {
              in: S,
              onExited: () => y(!1),
              panelProps: d,
              groupText: N == null ? void 0 : N.group.text,
              children: N ? /* @__PURE__ */ v(
                "div",
                {
                  ref: F,
                  role: "menu",
                  "aria-label": N.group.text,
                  ...C.containerProps,
                  onBlur: (M) => {
                    M.currentTarget.contains(
                      M.relatedTarget
                    ) || C.settle();
                  },
                  className: E(
                    "lw:relative",
                    Ie
                  ),
                  style: {
                    width: ie.width,
                    height: Fl + Oe + oo + ro,
                    // The panel stretches as the dock pushes
                    // the pages along, as the Dock's shelf does
                    marginRight: "var(--dock-spread, 0px)",
                    // In step with the pages it makes room for
                    transition: `margin-right var(--dock-scale-timing, ${Ve.duration}ms ${Ve.easing})`
                  },
                  children: [
                    /* @__PURE__ */ l(
                      "span",
                      {
                        ref: L,
                        "aria-hidden": !0,
                        "data-testid": "sidebar-flyout-heading",
                        className: E(
                          "lw:pointer-events-none lw:absolute lw:bottom-full lw:left-1/2 lw:-translate-x-1/2 lw:text-[1.125rem] lw:leading-normal lw:font-bold lw:tracking-[0.08em] lw:whitespace-nowrap lw:uppercase",
                          Ie
                        ),
                        style: {
                          marginBottom: Go,
                          transition: `translate var(--dock-scale-timing, ${Ve.duration}ms ${Ve.easing})`,
                          // The pages' own name colour
                          color: Cr(m)
                        },
                        children: N.group.text
                      }
                    ),
                    ee.map(({ sub: M, icon: Y }, U) => /* @__PURE__ */ l(
                      Yr,
                      {
                        ref: (G) => {
                          V.current[U] = G;
                        },
                        nameRef: (G) => {
                          J.current[U] = G;
                        },
                        tileLeft: ie.tiles[U],
                        nameLeft: ie.names[U],
                        sub: M,
                        icon: Y,
                        index: U,
                        active: qe(
                          M,
                          s
                        ),
                        tabIndex: U === ve ? 0 : -1,
                        onClick: (G) => {
                          It(G) && (G.preventDefault(), a(M.path), u());
                        },
                        onKeyDown: (G) => ce(G, U),
                        onFocus: (G) => {
                          Q(U);
                          const le = G.currentTarget.querySelector(
                            El
                          );
                          le && G.currentTarget.matches(
                            ":focus-visible"
                          ) && C.swellOn(le);
                        },
                        accentColor: w,
                        activeBackgroundColor: f,
                        activeForegroundColor: g,
                        labelColor: he,
                        iconColor: Se,
                        surface: p,
                        isDark: m
                      },
                      M.path
                    ))
                  ]
                },
                N.key
              ) : null
            }
          )
        }
      ),
      document.body
    ) : null
  ] });
}, Ma = ({
  in: e,
  onExited: t,
  panelProps: n,
  groupText: o,
  children: r
}) => {
  const s = c.useRef(null), i = (u) => {
    s.current = u;
    const { ref: d } = n;
    typeof d == "function" ? d(u) : d && (d.current = u);
  }, a = c.useRef(e);
  return a.current = e, c.useLayoutEffect(() => {
    const u = s.current;
    if (pa(u), e) {
      on(u) && !$t() && u.animate(
        [
          { opacity: 0, transform: "translateX(-8px)" },
          { opacity: 1, transform: "none" }
        ],
        { duration: qo.duration, easing: qo.easing }
      );
      return;
    }
    if (!on(u)) {
      t == null || t();
      return;
    }
    let d = !1;
    const w = () => {
      !d && !a.current && (d = !0, t == null || t());
    }, f = setTimeout(w, Xo + 100);
    return u.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: Xo,
      easing: "ease-in",
      fill: "forwards"
    }).finished.then(w, w), () => clearTimeout(f);
  }, [e]), /* @__PURE__ */ l(
    "div",
    {
      ref: i,
      onMouseEnter: n.onMouseEnter,
      onMouseLeave: n.onMouseLeave,
      "data-testid": "sidebar-flyout",
      "data-group": o,
      className: "lw:relative lw:before:absolute lw:before:inset-y-0 lw:before:left-[-12px] lw:before:w-3 lw:before:content-['']",
      style: { padding: Kr },
      children: r
    }
  );
}, jr = (e) => e % 2 === 1, La = (e, t) => {
  const n = [], o = [];
  let r = -Xt, s = -Xt, i = -Xt;
  for (let a = 0; a < t; a += 1) {
    const u = e[a] || Oe, d = jr(a), w = d ? s : i, f = Math.max(
      r + Xt + Oe / 2,
      w + Xt + u / 2
    );
    r = f + Oe / 2, d ? s = f + u / 2 : i = f + u / 2, n.push(Math.round(f - Oe / 2)), o.push(Math.round(f - u / 2));
  }
  return {
    tiles: n,
    names: o,
    width: Math.round(Math.max(r, s, i, 0))
  };
}, Yr = c.forwardRef(
  ({
    nameRef: e,
    tileLeft: t,
    nameLeft: n,
    sub: o,
    icon: r,
    index: s,
    active: i,
    tabIndex: a,
    onClick: u,
    onKeyDown: d,
    onFocus: w,
    accentColor: f,
    activeBackgroundColor: g,
    activeForegroundColor: p,
    labelColor: m,
    iconColor: _,
    surface: S,
    isDark: x
  }, N) => {
    const R = jr(s), A = Vl(x, S), y = Cr(x), b = {
      animation: `${oa} ${Yo.duration}ms ${Yo.easing} both`,
      animationDelay: `${s * Ra}ms`
    }, T = x ? y : f, O = {
      // Hovered or focused, the tile and its name take the rail's hover
      // colour — a tint of the accent, whatever the accent is — mixed
      // into the surface so it is solid rather than see-through
      "--lw-tile-hover": `color-mix(in srgb, ${f} ${x ? 20 : 12}%, ${S})`,
      "--lw-tile-outline": f,
      // The current page's icon takes the accent's foreground
      "--lw-tile-icon": i ? p : _
    };
    return /* @__PURE__ */ v(
      "a",
      {
        ref: N,
        href: o.path,
        role: "menuitem",
        tabIndex: a,
        "aria-current": i ? "page" : void 0,
        "data-testid": `sidebar-subitem-${o.text}`,
        "data-active": i ? "true" : "false",
        onClick: u,
        onKeyDown: d,
        onFocus: w,
        className: "lw:group/tile lw:pointer-events-none lw:absolute lw:inset-0 lw:block lw:no-underline lw:outline-none",
        style: { ...O, color: m },
        children: [
          /* @__PURE__ */ l(
            "span",
            {
              "data-flyout-bridge": "",
              "aria-hidden": !0,
              className: "lw:pointer-events-auto lw:absolute lw:top-0 lw:block lw:h-full",
              style: { left: t, width: Oe }
            }
          ),
          /* @__PURE__ */ l(
            "span",
            {
              "data-flyout-tile": "",
              "data-flyout-name-side": R ? "above" : "below",
              className: E(
                A.className,
                "lw:pointer-events-auto lw:absolute lw:box-border lw:flex lw:items-center lw:justify-center lw:rounded-full lw:p-0",
                "lw:[&_svg]:size-9 lw:[&_svg]:text-(--lw-tile-icon) lw:[&_svg]:transition-colors lw:[&_svg]:duration-150",
                // A host's own glyph (an image in a `role="img"` box)
                // takes the same size
                "lw:[&_[role=img]]:size-9 lw:[&_[role=img]>img]:size-9",
                !i && "lw:group-has-[[data-dock-hovered]]/tile:bg-(--lw-tile-hover)! lw:[[role=menu]:not(:has([data-dock-hovered]))_[role=menuitem]:hover_&]:bg-(--lw-tile-hover)! lw:group-focus-visible/tile:bg-(--lw-tile-hover)!",
                "lw:group-focus-visible/tile:outline-2 lw:group-focus-visible/tile:outline-offset-2 lw:group-focus-visible/tile:outline-(--lw-tile-outline) lw:group-focus-visible/tile:outline-solid",
                "lw:group-active/tile:[transform:scale(0.94)] lw:motion-reduce:group-active/tile:[transform:none]",
                Ie
              ),
              style: {
                ...A.style,
                // Cards of their own: a surface and a soft shadow, no
                // edge, lifted a little more than a resting label
                border: "none",
                boxShadow: x ? "0 1px 2px rgba(0, 0, 0, 0.5), 0 8px 20px -6px rgba(0, 0, 0, 0.7)" : "0 1px 2px rgba(15, 23, 42, 0.08), 0 8px 20px -6px rgba(15, 23, 42, 0.28)",
                left: t,
                top: Fl,
                width: Oe,
                height: Oe,
                borderRadius: Na,
                // Grows about its centre, so the row stays level; its
                // name moves aside to clear it (see the name's slot)
                transformOrigin: "center",
                transition: `scale ${Ve.duration}ms ${Ve.easing}, ${Xr}`,
                // The current page: the accent, solid, its icon and text in
                // the accent's foreground — as the current page on the rail
                ...i ? {
                  background: g ?? f,
                  color: p
                } : {},
                ...b
              },
              children: r
            }
          ),
          /* @__PURE__ */ l(
            "span",
            {
              "data-flyout-slot": "",
              className: E(
                "lw:pointer-events-auto lw:absolute lw:flex",
                Ie
              ),
              style: {
                left: n,
                top: R ? 0 : Fl + Oe + oo,
                height: ro,
                // Held against its own tile, not floating mid-band; a
                // name too long for the band bleeds away from the tile
                alignItems: R ? "flex-end" : "flex-start",
                // Pushed away from its tile by as much as the tile
                // grows towards it (`--dock-scale`, on the page)
                translate: `0 calc((var(--dock-scale, 1) - 1) * ${R ? -Oe / 2 : Oe / 2}px)`,
                transition: `translate var(--dock-scale-timing, ${Ve.duration}ms ${Ve.easing})`
              },
              children: /* @__PURE__ */ l(
                "span",
                {
                  ref: e,
                  "data-flyout-name": "",
                  "data-text": o.text,
                  className: E(
                    "lw:block lw:px-2 lw:py-0 lw:text-center lw:text-[0.75rem] lw:leading-4 lw:text-balance lw:transition-colors lw:duration-150",
                    "lw:after:invisible lw:after:block lw:after:h-0 lw:after:overflow-hidden lw:after:font-semibold lw:after:content-[attr(data-text)]",
                    i ? "lw:font-semibold" : "lw:font-medium",
                    "lw:group-has-[[data-dock-hovered]]/tile:font-semibold lw:[[role=menu]:not(:has([data-dock-hovered]))_[role=menuitem]:hover_&]:font-semibold lw:group-focus-visible/tile:font-semibold",
                    Ie
                  ),
                  style: {
                    maxWidth: Sa,
                    color: i ? T : y,
                    ...b
                  },
                  children: o.text
                }
              )
            }
          )
        ]
      }
    );
  }
);
Yr.displayName = "FlyoutTile";
const Pa = Da;
function an({
  orientation: e = "horizontal",
  className: t,
  ...n
}) {
  return /* @__PURE__ */ l(
    "div",
    {
      role: "separator",
      "aria-orientation": e,
      "data-slot": "separator",
      className: E(
        "lw:shrink-0 lw:bg-border",
        e === "horizontal" ? "lw:h-px lw:w-full" : "lw:w-px lw:self-stretch",
        t
      ),
      ...n
    }
  );
}
const Fa = 50, qr = 250, Ba = (e) => {
  const [t, n] = c.useState(null), o = c.useRef(t);
  o.current = t;
  const r = c.useRef(/* @__PURE__ */ new Map()), s = c.useRef(null), i = c.useRef(void 0), a = c.useRef(void 0), u = () => {
    clearTimeout(i.current), i.current = void 0;
  }, d = () => {
    clearTimeout(a.current), a.current = void 0;
  }, w = (x, N, R = !1) => {
    u(), d(), n({ key: x, pinned: N, focusFirst: R });
  }, f = c.useCallback((x = !1) => {
    var R, A;
    u(), d();
    const N = (R = o.current) == null ? void 0 : R.key;
    n(null), x && N && ((A = r.current.get(N)) == null || A.focus());
  }, []), g = () => {
    u(), !(!o.current || o.current.pinned) && (d(), a.current = setTimeout(() => f(), qr));
  };
  c.useEffect(() => {
    e || f();
  }, [e, f]), c.useEffect(
    () => () => {
      u(), d();
    },
    []
  );
  const p = t !== null;
  return c.useEffect(() => {
    if (!p)
      return;
    const x = (A) => {
      var b;
      const y = A;
      return y ? (b = s.current) != null && b.contains(y) ? !0 : [...r.current.values()].some((T) => T.contains(y)) : !1;
    }, N = (A) => {
      x(A.target) || f();
    }, R = (A) => {
      var y;
      A.key === "Escape" && f(
        !!((y = s.current) != null && y.contains(document.activeElement))
      );
    };
    return document.addEventListener("pointerdown", N), document.addEventListener("keydown", R), () => {
      document.removeEventListener("pointerdown", N), document.removeEventListener("keydown", R);
    };
  }, [p, f]), {
    state: t,
    close: f,
    triggerProps: (x) => ({
      ref: (N) => {
        N ? r.current.set(x, N) : r.current.delete(x);
      },
      onMouseEnter: () => {
        if (!e)
          return;
        d();
        const N = o.current;
        if (N) {
          N.key !== x && w(x, N.pinned);
          return;
        }
        u(), i.current = setTimeout(
          () => w(x, !1),
          Fa
        );
      },
      onMouseLeave: g,
      onClick: (N) => {
        var R;
        if (N.detail === 0) {
          w(x, !0, !0);
          return;
        }
        ((R = o.current) == null ? void 0 : R.key) !== x && w(x, !1);
      },
      onKeyDown: (N) => {
        N.key === "ArrowRight" && (N.preventDefault(), w(x, !0, !0));
      }
    }),
    flyoutProps: {
      ref: s,
      onMouseEnter: d,
      onMouseLeave: g
    },
    onRailLeafEnter: () => {
      u(), o.current && !o.current.pinned && f();
    },
    getTrigger: (x) => r.current.get(x) ?? null
  };
}, za = Ba, Ha = 264, Wa = 72, Zo = 64, Ga = "lw:outline-none lw:focus:outline-none lw:focus-visible:outline-none", Ua = 16, Xa = 14, Ka = 32, ja = 20, Jo = "0.7rem", Rn = $e(eo), Nl = "var(--lw-hover-wash)", Ya = "#ffffff", Kt = (e, t) => ({
  className: E(
    (t == null ? void 0 : t.bg) && "lw:hover:bg-(--lw-row-hover-bg)!",
    (t == null ? void 0 : t.fg) && "lw:hover:text-(--lw-row-hover-fg)!",
    (t == null ? void 0 : t.radius) && "lw:hover:rounded-(--lw-row-hover-radius)!"
  ),
  style: {
    color: e.fg,
    backgroundColor: e.bg ?? "transparent",
    ...t != null && t.bg ? { "--lw-row-hover-bg": t.bg } : {},
    ...t != null && t.fg ? { "--lw-row-hover-fg": t.fg } : {},
    ...t != null && t.radius ? { "--lw-row-hover-radius": t.radius } : {}
  }
}), Rt = c.forwardRef(
  ({ href: e, disabled: t, ...n }, o) => e ? /* @__PURE__ */ l(
    "a",
    {
      ref: o,
      href: e,
      ...n
    }
  ) : /* @__PURE__ */ l(
    "button",
    {
      ref: o,
      type: "button",
      disabled: t,
      ...n
    }
  )
);
Rt.displayName = "RowControl";
const Sl = "lw:relative lw:flex lw:w-full lw:min-w-0 lw:grow lw:items-center lw:justify-start lw:text-left lw:no-underline lw:transition-colors lw:duration-150 lw:outline-none lw:focus-visible:bg-selected lw:disabled:opacity-40", Tn = "lw:inline-flex lw:shrink-0 lw:text-inherit lw:[&_svg]:size-6", An = "lw:my-1 lw:min-w-0 lw:flex-auto", _l = E(
  "lw:relative lw:inline-flex lw:shrink-0 lw:items-center lw:justify-center lw:p-2 lw:transition-[background-color,border-radius,color] lw:duration-150 lw:disabled:opacity-40 lw:[&_svg]:size-6",
  Ga
), mt = ({ text: e, variant: t = "body1", center: n = !1, fontSize: o, fontWeight: r }) => {
  const s = c.useRef(null), [i, a] = c.useState(!1), u = c.useCallback(() => {
    const d = s.current;
    d && a(d.scrollWidth > d.clientWidth + 0.5);
  }, []);
  return c.useLayoutEffect(() => {
    u();
  }, [u, e]), c.useEffect(() => {
    const d = s.current;
    if (!d)
      return;
    const w = new ResizeObserver(() => u());
    return w.observe(d), () => w.disconnect();
  }, [u]), /* @__PURE__ */ l(
    Ze,
    {
      title: e,
      side: "right",
      arrow: !0,
      delayDuration: 400,
      disabled: !i,
      children: /* @__PURE__ */ l(
        "span",
        {
          ref: s,
          className: E(
            "lw:block lw:overflow-hidden lw:text-ellipsis lw:whitespace-nowrap lw:text-inherit",
            t === "caption" ? "lw:text-xs lw:leading-[1.66]" : "lw:text-sm lw:leading-normal",
            n && "lw:w-full lw:text-center lw:leading-[1.1]"
          ),
          style: {
            ...o ? { fontSize: o } : {},
            ...r ? { fontWeight: r } : {}
          },
          children: e
        }
      )
    }
  );
}, qa = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 5 8'><path d='M0.5 0.9L4.1 4L0.5 7.1Z' stroke='black' stroke-width='1' stroke-linejoin='round'/></svg>"
)}")`, Va = 4, Za = (e) => Math.max(0, Math.min(Va, Bn - e)), Ja = ({
  open: e,
  size: t = Ua
}) => /* @__PURE__ */ l(
  e ? Fs : Bs,
  {
    "aria-hidden": !0,
    className: "lw:shrink-0 lw:opacity-75",
    style: { width: t, height: t }
  }
), Qo = ({ open: e }) => /* @__PURE__ */ l(
  Ps,
  {
    "aria-hidden": !0,
    className: E(
      "lw:size-5! lw:shrink-0 lw:opacity-75 lw:transition-transform lw:duration-150",
      e && "lw:rotate-90"
    )
  }
), Cn = 600, st = `${Vn}px`, Bn = (nn - Te) / 2, Qa = (e) => {
  const t = Math.max(0, e - Bn);
  return {
    paddingLeft: `${Math.max(0, Bn - t)}px`,
    paddingRight: `${Math.max(0, Bn - e)}px`
  };
};
function ei(e, t) {
  const [n, o] = c.useState(0);
  return c.useLayoutEffect(() => {
    const r = e.current;
    if (!t || !r) {
      o(0);
      return;
    }
    const s = () => {
      const a = getComputedStyle(r), u = parseFloat(a.borderLeftWidth) + parseFloat(a.borderRightWidth);
      o(Math.max(0, r.offsetWidth - r.clientWidth - u));
    };
    if (s(), typeof ResizeObserver > "u")
      return;
    const i = new ResizeObserver(s);
    return i.observe(r), r.firstElementChild && i.observe(r.firstElementChild), () => i.disconnect();
  }, [e, t]), n;
}
function ti(e) {
  const [t, n] = c.useState(!1);
  return c.useLayoutEffect(() => {
    const o = e.current, r = o == null ? void 0 : o.firstElementChild;
    if (!o || !r)
      return;
    const s = () => {
      const a = getComputedStyle(o), u = r.offsetHeight + parseFloat(a.paddingTop) + parseFloat(a.paddingBottom);
      n(u > o.clientHeight + 0.5);
    };
    if (s(), typeof ResizeObserver > "u")
      return;
    const i = new ResizeObserver(s);
    return i.observe(o), i.observe(r), () => i.disconnect();
  }, [e]), t;
}
const On = 8;
function ni(e, t, n) {
  c.useEffect(() => {
    const o = e.current;
    if (!o)
      return;
    const r = (u) => {
      const d = Array.from(
        o.querySelectorAll('[data-active="true"]')
      ).filter((p) => p.offsetHeight > 0).pop();
      if (!d)
        return;
      const w = o.getBoundingClientRect(), f = d.getBoundingClientRect();
      let g = 0;
      f.top < w.top + On ? g = f.top - w.top - On : f.bottom > w.bottom - On && (g = f.bottom - w.bottom + On), g !== 0 && o.scrollBy({ top: g, behavior: u });
    }, s = requestAnimationFrame(() => r("smooth")), i = window.setTimeout(() => r("smooth"), 350), a = typeof ResizeObserver > "u" ? null : new ResizeObserver(() => r("auto"));
    return a == null || a.observe(o), () => {
      cancelAnimationFrame(s), window.clearTimeout(i), a == null || a.disconnect();
    };
  }, [e, t, n]);
}
const li = ({
  mainLinks: e,
  secondaryLinks: t = [],
  activePath: n,
  onLinkClick: o,
  onLinkAction: r,
  logo: s,
  title: i,
  onBrandClick: a,
  brandMenuOpen: u,
  showHeaderBar: d = !1,
  headerBackgroundColor: w,
  headerForegroundColor: f,
  brandColor: g,
  activeAccentColor: p = "#01584f",
  activeBackgroundColor: m,
  groupArrowColor: _,
  groupAccentColor: S,
  activeForegroundColor: x,
  foregroundColor: N,
  surfaceBackgroundColor: R,
  flyoutSurfaceColor: A,
  collapsed: y = !1,
  expandedWidth: b = Ha,
  collapsedWidth: T = Wa,
  showLabels: O = !1,
  topInsetPx: j = 0,
  topContent: k,
  footer: z,
  submenuMode: D = "inline"
}) => {
  var Pt;
  const H = Je(), ee = c.useContext(Yn), F = D === "flyout" && y && !O, C = za(F), I = c.useRef(null), L = c.useRef(null), J = c.useRef(null), X = c.useRef(null);
  ni(X, n, y);
  const W = ei(X, F), ie = ti(X), V = va(F, H, ((Pt = C.state) == null ? void 0 : Pt.key) ?? null), te = Gr(I, {
    enabled: F,
    axis: "y",
    itemSelector: Ur,
    maxScale: kr,
    // One button's pitch: the one under the pointer swells, its
    // neighbours only as the pointer crosses over to them
    reach: Te + Vn,
    // Only 4px of padding at the scroller's ends: the first and last
    // buttons swell less, or the last would scroll the rail
    boundsRef: X,
    transition: `transform ${Rn.duration}ms ${Rn.easing}, background-color 160ms ease`
  }), ve = {
    ...V.containerProps,
    ...te.containerProps,
    ...F ? {
      onScrollCapture: () => {
        var h, P;
        (P = (h = V.containerProps).onScrollCapture) == null || P.call(h), te.settle();
      }
    } : {}
  }, Q = m ?? p, ne = Wo({
    enabled: F,
    isDark: H,
    color: Q,
    containerRef: L
  }), ce = Wo({
    enabled: F,
    isDark: H,
    color: Q,
    containerRef: J
  }), he = c.useMemo(
    () => e.filter((h) => h.aboveSearch),
    [e]
  ), Se = c.useMemo(
    () => e.filter((h) => !h.aboveSearch),
    [e]
  ), { close: ke } = C;
  c.useEffect(() => {
    ke();
  }, [n, ke]);
  const [M, Y] = c.useState(
    {}
  ), U = x ?? Ml(Q), G = { bg: Q, fg: U }, le = S ?? tn(p), ae = Zn(R, H), fe = N ?? (H ? "var(--lw-text-primary)" : p), Ae = w ?? ae, ge = f ?? (w ? Ml(Ae) : N ?? (H ? Ya : p)), Pe = tn(ge), Ue = (h) => {
    o == null || o(h);
  }, Ee = (h) => h ? {
    href: h,
    onClick: (P) => {
      It(P) && (P.preventDefault(), Ue(h));
    }
  } : {}, Ce = (h, P) => {
    Y((q) => ({ ...q, [h]: !P }));
  }, me = (h, P) => M[P] ?? at(h, n), pe = (h, P) => Kt(
    {
      fg: h ? U : fe,
      bg: h ? Q : void 0
    },
    h || O ? G : { bg: P }
  ), ye = (h) => {
    const P = qe(h, n), q = pe(P, le), K = /* @__PURE__ */ v(
      Rt,
      {
        disabled: !h.path,
        ...Ee(h.path),
        "data-testid": `sidebar-item-${h.text}`,
        "data-active": P ? "true" : "false",
        "data-selected": P ? "true" : void 0,
        className: E(
          Sl,
          "lw:rounded-lg lw:px-3",
          h.subtitle ? "lw:py-2" : "lw:py-2.5",
          // Room for the action button laid over the row's end
          h.action && "lw:pr-12",
          q.className
        ),
        style: q.style,
        children: [
          /* @__PURE__ */ l(
            "span",
            {
              className: Tn,
              style: { minWidth: h.subtitle ? 48 : 36 },
              children: h.icon
            }
          ),
          /* @__PURE__ */ v(
            "span",
            {
              className: E(An, h.subtitle && "lw:my-0"),
              children: [
                /* @__PURE__ */ l(
                  mt,
                  {
                    text: h.text,
                    fontWeight: Cn
                  }
                ),
                h.subtitle ? /* @__PURE__ */ l("span", { className: "lw:block lw:opacity-85", children: /* @__PURE__ */ l(
                  mt,
                  {
                    text: h.subtitle,
                    fontSize: "0.8125rem"
                  }
                ) }) : null
              ]
            }
          )
        ]
      },
      h.text
    );
    if (!h.action)
      return K;
    const { action: B } = h, Z = P ? U : fe;
    return /* @__PURE__ */ v("div", { className: "lw:relative", children: [
      K,
      /* @__PURE__ */ l(Ln, { title: B.label, side: "right", arrow: !0, children: /* @__PURE__ */ l(
        "button",
        {
          type: "button",
          "aria-label": B.label,
          "data-testid": `sidebar-action-${h.text}`,
          onClick: () => {
            B.onClick(), r == null || r();
          },
          className: E(
            "lw:absolute lw:top-1/2 lw:right-2 lw:inline-flex lw:size-[30px] lw:-translate-y-1/2 lw:items-center lw:justify-center lw:rounded-md lw:border lw:border-solid lw:transition-colors lw:[&_svg]:size-[18px]",
            "lw:hover:bg-(--lw-action-hover-bg)",
            // No lingering outline after a click; a clear ring for keyboard focus
            "lw:focus:outline-none lw:focus-visible:outline-2 lw:focus-visible:outline-offset-1 lw:focus-visible:outline-solid lw:focus-visible:outline-(--lw-action-ring)"
          ),
          style: {
            borderColor: P ? "rgba(255, 255, 255, 0.35)" : le,
            color: Z,
            "--lw-action-hover-bg": P ? "rgba(255, 255, 255, 0.15)" : le,
            "--lw-action-ring": Z
          },
          children: B.icon
        }
      ) })
    ] }, h.text);
  }, _e = (h) => {
    const P = at(h, n), q = qe(h, n), K = _t("", h), B = me(h, K), Z = pe(q, le);
    return /* @__PURE__ */ v(
      "div",
      {
        "data-testid": `sidebar-group-${h.text}`,
        className: "lw:rounded-lg",
        style: {
          backgroundColor: P ? le : "transparent"
        },
        children: [
          /* @__PURE__ */ v(
            Rt,
            {
              onClick: () => Ce(K, B),
              "data-testid": `sidebar-item-${h.text}`,
              "data-active": q ? "true" : "false",
              "aria-expanded": B,
              className: E(
                Sl,
                "lw:rounded-lg lw:px-3 lw:py-2.5",
                Z.className
              ),
              style: Z.style,
              children: [
                /* @__PURE__ */ l("span", { className: Tn, style: { minWidth: 36 }, children: h.icon }),
                /* @__PURE__ */ l("span", { className: An, children: /* @__PURE__ */ l(
                  mt,
                  {
                    text: h.text,
                    fontWeight: Cn
                  }
                ) }),
                /* @__PURE__ */ l(Qo, { open: B })
              ]
            }
          ),
          B ? /* @__PURE__ */ l(
            "div",
            {
              "data-testid": `sidebar-children-${h.text}`,
              className: "lw:pb-1 lw:animate-in lw:fade-in-0",
              children: h.subitems.map(
                (be) => pn(be, K, 1)
              )
            }
          ) : null
        ]
      },
      h.text
    );
  }, pn = (h, P, q) => {
    const K = _t(P, h), B = Ka + (q - 1) * ja, Z = E(
      Sl,
      "lw:mx-1 lw:w-[calc(100%-8px)] lw:rounded-lg lw:py-1.5 lw:pr-4"
    );
    if (At(h)) {
      const Re = at(h, n), we = qe(h, n), ze = me(h, K), xn = pe(we, Nl);
      return /* @__PURE__ */ v("div", { "data-testid": `sidebar-group-${h.text}`, children: [
        /* @__PURE__ */ v(
          Rt,
          {
            onClick: () => Ce(K, ze),
            "data-testid": `sidebar-subitem-${h.text}`,
            "data-active": Re ? "true" : "false",
            "aria-expanded": ze,
            className: E(Z, xn.className),
            style: { ...xn.style, paddingLeft: B },
            children: [
              h.icon ? /* @__PURE__ */ l(
                "span",
                {
                  className: Tn,
                  style: { minWidth: 32 },
                  children: h.icon
                }
              ) : null,
              /* @__PURE__ */ l("span", { className: An, children: /* @__PURE__ */ l(
                mt,
                {
                  text: h.text,
                  fontWeight: Cn
                }
              ) }),
              /* @__PURE__ */ l(Qo, { open: ze })
            ]
          }
        ),
        ze ? /* @__PURE__ */ l(
          "div",
          {
            "data-testid": `sidebar-children-${h.text}`,
            className: "lw:animate-in lw:fade-in-0",
            children: h.subitems.map(
              (et) => pn(et, K, q + 1)
            )
          }
        ) : null
      ] }, K);
    }
    const be = qe(h, n), ue = pe(be, Nl);
    return /* @__PURE__ */ v(
      Rt,
      {
        disabled: !h.path,
        ...Ee(h.path),
        "data-testid": `sidebar-subitem-${h.text}`,
        "data-active": be ? "true" : "false",
        "data-selected": be ? "true" : void 0,
        className: E(Z, ue.className),
        style: { ...ue.style, paddingLeft: B },
        children: [
          h.icon ? /* @__PURE__ */ l("span", { className: Tn, style: { minWidth: 32 }, children: h.icon }) : null,
          /* @__PURE__ */ l("span", { className: An, children: /* @__PURE__ */ l(
            mt,
            {
              text: h.text,
              fontWeight: Cn
            }
          ) })
        ]
      },
      K
    );
  }, Dt = E(
    "lw:rounded-md! lw:[&_svg]:size-6 lw:hover:bg-transparent! lw:active:[transform:scale(0.88)] lw:active:duration-[90ms] lw:motion-reduce:active:[transform:none]",
    Ie
  ), Mt = (h) => ({
    ...h ? { backgroundColor: "transparent" } : {},
    transition: `transform ${Rn.duration}ms ${Rn.easing}, background-color 160ms ease`
  }), ht = Vl(H, ee), gt = (h, P, q, K, B, Z) => {
    const be = !B, ue = O ? Kt(
      {
        fg: K ? U : fe,
        bg: K ? Q : void 0
      },
      G
    ) : (
      // Icon-only collapsed rail (collapsible variant): original
      // hover — accent when active, else a subtle tint; no
      // foreground change. The glass rail has no hover of its own.
      Kt(
        {
          fg: K ? U : fe,
          bg: K ? Q : void 0
        },
        F ? void 0 : {
          bg: K ? Q : Z != null && Z.insideGroup ? Nl : le,
          radius: "8px"
        }
      )
    ), Re = F ? Te : 44, we = /* @__PURE__ */ v(
      Rt,
      {
        "aria-label": P,
        disabled: be,
        ...Ee(B),
        onMouseEnter: F ? C.onRailLeafEnter : void 0,
        ...F ? { [sn]: "" } : {},
        "data-testid": (Z == null ? void 0 : Z.testId) ?? `sidebar-item-${P}`,
        "data-active": K ? "true" : "false",
        className: E(
          _l,
          ue.className,
          O ? (
            // 8px padding on all sides of the item container.
            "lw:flex lw:h-auto lw:w-full lw:max-w-full lw:flex-col lw:gap-0.5 lw:rounded-lg lw:p-2 lw:[&_svg]:size-[22px]"
          ) : K ? "lw:rounded-lg" : "lw:rounded-full",
          !O && F && Dt
        ),
        style: {
          ...ue.style,
          ...O ? {} : { width: Re, height: Re },
          ...!O && F ? Mt(K) : {}
        },
        children: [
          q,
          O ? /* @__PURE__ */ l(
            mt,
            {
              text: P,
              variant: "caption",
              center: !0,
              fontSize: Jo
            }
          ) : null
        ]
      }
    );
    return O ? be ? /* @__PURE__ */ l("span", { children: we }, h) : /* @__PURE__ */ l(c.Fragment, { children: we }, h) : /* @__PURE__ */ l(
      Ln,
      {
        title: P,
        side: "right",
        arrow: !F,
        ...F ? {
          contentClassName: ht.className,
          contentStyle: ht.style,
          sideOffset: 6
        } : {},
        children: be ? /* @__PURE__ */ l("span", { children: we }) : we
      },
      h
    );
  }, nl = (h) => {
    var B;
    const P = at(h, n), q = _t("", h), K = ((B = C.state) == null ? void 0 : B.key) === q;
    return /* @__PURE__ */ l(
      "div",
      {
        "data-testid": `sidebar-group-${h.text}`,
        className: "lw:flex lw:w-full lw:justify-center",
        children: /* @__PURE__ */ l(
          "button",
          {
            type: "button",
            ...C.triggerProps(q),
            "aria-label": h.text,
            "aria-haspopup": "menu",
            "aria-expanded": K,
            "data-testid": `sidebar-item-${h.text}`,
            "data-active": P ? "true" : "false",
            "data-open": K ? "true" : "false",
            [sn]: "",
            className: E(
              _l,
              Dt,
              // The icon stays centred, in line with every other icon
              // down the rail; the arrow sits in the room beside it,
              // just past the button, in the rail's side gutter (drawn
              // back inside it when the scrollbar takes that gutter).
              // Pointed at, or its pages already out, it has said its piece
              "lw:after:pointer-events-none lw:after:absolute lw:after:top-1/2 lw:after:h-[8px] lw:after:w-[5px] lw:after:-translate-y-1/2 lw:after:content-[''] lw:after:transition-opacity lw:after:duration-150 lw:after:right-(--lw-arrow-right) lw:after:bg-(--lw-arrow-bg) lw:after:opacity-(--lw-arrow-opacity) lw:after:[mask:var(--lw-arrow-mask)] lw:hover:after:opacity-0 lw:data-[open=true]:after:opacity-0"
            ),
            style: {
              width: Te,
              height: Te,
              color: P ? U : fe,
              // Open, the rail's hover lens stays on it (useRailLens)
              // rather than a fill of its own under the lens
              backgroundColor: P ? Q : "transparent",
              ...Mt(P),
              "--lw-arrow-right": `${-Za(W)}px`,
              "--lw-arrow-bg": _ ?? "currentColor",
              "--lw-arrow-opacity": _ ? 1 : 0.55,
              "--lw-arrow-mask": `${qa} center / contain no-repeat`
            },
            children: h.icon
          }
        )
      },
      h.text
    );
  }, ll = (h) => {
    const P = at(h, n), q = qe(h, n), K = _t("", h), B = me(h, K), Z = Kt(
      {
        fg: q ? U : fe,
        bg: q ? Q : void 0
      },
      O ? G : { bg: q ? Q : "transparent" }
    ), be = /* @__PURE__ */ v(
      "button",
      {
        type: "button",
        "aria-label": h.text,
        "aria-expanded": B,
        onClick: () => Ce(K, B),
        "data-testid": `sidebar-item-${h.text}`,
        "data-active": q ? "true" : "false",
        className: E(
          _l,
          Z.className,
          "lw:flex lw:max-w-full lw:flex-col lw:rounded-[10px]",
          // 8px padding on all sides of the labeled item container.
          O ? "lw:w-full lw:gap-0.5 lw:p-2" : "lw:w-11 lw:px-2 lw:py-1.5"
        ),
        style: Z.style,
        children: [
          O ? /* @__PURE__ */ l("span", { className: "lw:flex lw:items-center lw:justify-center lw:[&_svg]:size-[22px]", children: h.icon }) : h.icon,
          O ? /* @__PURE__ */ l(
            mt,
            {
              text: h.text,
              variant: "caption",
              center: !0,
              fontSize: Jo
            }
          ) : null,
          /* @__PURE__ */ l(Ja, { open: B, size: Xa })
        ]
      }
    ), ue = O ? be : /* @__PURE__ */ l(Ln, { title: h.text, side: "right", arrow: !0, children: be }), Re = Kt(
      { bg: P ? le : void 0 },
      O ? void 0 : { bg: le }
    );
    return /* @__PURE__ */ v(
      "div",
      {
        "data-testid": `sidebar-group-${h.text}`,
        className: E(
          "lw:flex lw:w-full lw:flex-col lw:items-center lw:gap-1 lw:rounded-[10px] lw:py-1",
          Re.className
        ),
        style: Re.style,
        children: [
          ue,
          B ? Kl(h.subitems, h.icon).map(
            ({ sub: we, icon: ze }) => gt(
              we.path,
              we.text,
              ze,
              qe(we, n),
              we.path,
              {
                insideGroup: !0,
                testId: `sidebar-subitem-${we.text}`
              }
            )
          ) : null
        ]
      },
      h.text
    );
  }, hn = (h) => /* @__PURE__ */ l("div", { className: "lw:flex lw:w-full lw:justify-center", children: gt(
    h.text,
    h.subtitle ? `${h.text} · ${h.subtitle}` : h.text,
    h.icon,
    qe(h, n),
    h.path,
    { testId: `sidebar-item-${h.text}` }
  ) }, h.text), gn = (h) => At(h) ? F ? nl(h) : y ? ll(h) : _e(h) : y ? hn(h) : ye(h), Qe = (h) => /* @__PURE__ */ l(
    "div",
    {
      className: E(
        "lw:flex lw:w-full lw:flex-col lw:gap-1",
        y ? "lw:items-center" : "lw:items-stretch"
      ),
      children: h.map((P, q) => {
        const K = (Z) => /* @__PURE__ */ l(
          an,
          {
            "data-testid": `sidebar-divider-${Z === "before" ? "before-" : ""}${P.text}`,
            className: "lw:self-stretch",
            style: {
              marginBlock: F ? st : "8px",
              width: "auto"
            }
          }
        ), B = P.dividerAfter && q < h.length - 1;
        return P.dividerBefore || B ? /* @__PURE__ */ v(c.Fragment, { children: [
          P.dividerBefore ? K("before") : null,
          gn(P),
          B ? K("after") : null
        ] }, P.text) : gn(P);
      })
    }
  ), bt = y ? T : b, bn = () => {
    var be, ue;
    const { state: h } = C, P = h ? [...e, ...t].find(
      (Re) => At(Re) && _t("", Re) === h.key
    ) ?? null : null, q = P ? ((be = I.current) == null ? void 0 : be.getBoundingClientRect().right) ?? T : T, K = P ? ((ue = I.current) == null ? void 0 : ue.closest("[data-rail-surface]")) ?? I.current : null, B = K == null ? void 0 : K.getBoundingClientRect(), Z = K && B ? {
      left: B.left,
      top: B.top,
      width: B.width,
      height: B.height,
      radius: parseFloat(
        getComputedStyle(K).borderTopRightRadius
      ) || 0
    } : null;
    return /* @__PURE__ */ l(
      Pa,
      {
        group: P,
        groupKey: P ? h.key : null,
        anchor: P ? C.getTrigger(h.key) : null,
        railEdge: q,
        railShape: Z,
        activePath: n,
        focusFirst: h == null ? void 0 : h.focusFirst,
        onNavigate: Ue,
        onClose: C.close,
        panelProps: C.flyoutProps,
        accentColor: p,
        activeBackgroundColor: m,
        activeForegroundColor: U,
        solidSurface: A ?? ae
      }
    );
  }, dt = d ? /* @__PURE__ */ l(
    "div",
    {
      "data-testid": "sidebar-header",
      className: E(
        "lw:flex lw:shrink-0 lw:items-center lw:justify-center",
        // On the floating rail the logo sits 12px from the top and
        // 12px above Nexa — a section apart, wider than the 4px
        // between items
        F && "lw:py-3"
      ),
      style: {
        backgroundColor: Ae,
        ...F ? {} : { height: Zo, minHeight: Zo }
      },
      children: s || i ? /* @__PURE__ */ l(
        Gn,
        {
          logo: s,
          title: y ? void 0 : i,
          appName: i || "App",
          onClick: a,
          menuOpen: u,
          color: g ?? ge,
          testId: "sidebar-header-brand"
        }
      ) : null
    }
  ) : null, Lt = !d && s ? /* @__PURE__ */ l(
    "div",
    {
      className: "lw:flex lw:shrink-0 lw:justify-center lw:pt-4",
      style: { paddingBottom: F ? st : "8px" },
      children: /* @__PURE__ */ l(
        Gn,
        {
          logo: s,
          appName: i || "App",
          onClick: a,
          menuOpen: u,
          color: g ?? ge,
          testId: "sidebar-header-brand"
        }
      )
    }
  ) : null, ut = O ? 4 : F ? 6 : y ? 8 : 12, ol = E(
    F ? "lw:not-supports-[selector(::-webkit-scrollbar)]:[scrollbar-width:thin] lw:not-supports-[selector(::-webkit-scrollbar)]:[scrollbar-color:transparent_transparent] lw:not-supports-[selector(::-webkit-scrollbar)]:hover:[scrollbar-color:var(--lw-border-color)_transparent] lw:not-supports-[selector(::-webkit-scrollbar)]:has-[:focus-visible]:[scrollbar-color:var(--lw-border-color)_transparent] lw:[&::-webkit-scrollbar]:w-1.5" : "lw:[scrollbar-width:thin] lw:[scrollbar-color:transparent_transparent] lw:hover:[scrollbar-color:var(--lw-border-color)_transparent] lw:has-[:focus-visible]:[scrollbar-color:var(--lw-border-color)_transparent] lw:[&::-webkit-scrollbar]:w-2",
    "lw:[&::-webkit-scrollbar-thumb]:rounded-[4px] lw:[&::-webkit-scrollbar-thumb]:bg-transparent lw:[&:hover::-webkit-scrollbar-thumb]:bg-border lw:[&:has(:focus-visible)::-webkit-scrollbar-thumb]:bg-border"
  );
  return /* @__PURE__ */ l(wn.Provider, { value: F, children: /* @__PURE__ */ v(
    "nav",
    {
      ref: I,
      ...ve,
      "aria-label": "Main sidebar",
      "data-testid": "collapsible-sidebar",
      "data-collapsed": y ? "true" : "false",
      "data-labeled": O ? "true" : "false",
      className: E(
        // Lets the sidebar shrink inside a flex-column host so siblings
        // (e.g. an alert card below it) stay within the viewport.
        // Snaps to its width; an owner that animates the switch (the
        // wrapper's hover panel) clips it from a container, so the
        // rows never reflow mid-animation.
        "lw:box-border lw:flex lw:h-full lw:min-h-0 lw:flex-auto lw:flex-col lw:overflow-hidden",
        // The glass rail holds the lens, so every control on it — links,
        // Ask Nexa, search, notifications, the account — hovers the same
        // way: no tint of its own, the lens gliding behind it. An active
        // or highlighted control keeps its fill. The rail's content
        // paints above the lens, which is its first layer; not the
        // flyout's backdrop, which is fixed over the whole window.
        F && "lw:relative lw:[&_:is(button,a,[role=button]):not([data-active=true]):not([data-rail-keep-fill]):hover]:bg-transparent! lw:[&>:not([data-glass-lens],[data-active-glass],[data-flyout-scrim])]:relative"
      ),
      style: { width: bt, minWidth: bt, backgroundColor: ae },
      children: [
        V.lens,
        dt ?? Lt,
        he.length > 0 ? /* @__PURE__ */ v(
          "div",
          {
            ref: J,
            className: "lw:relative lw:shrink-0",
            style: {
              marginInline: ut,
              paddingBottom: F ? st : "8px"
            },
            children: [
              ce.glass,
              Qe(he)
            ]
          }
        ) : null,
        k ? /* @__PURE__ */ l(
          "div",
          {
            className: "lw:shrink-0",
            style: {
              paddingInline: ut,
              paddingBlock: F ? 0 : 8
            },
            children: k
          }
        ) : null,
        /* @__PURE__ */ l(
          "div",
          {
            ref: X,
            "data-testid": "sidebar-links-scroller",
            className: E(
              "lw:flex lw:min-h-0 lw:flex-auto lw:flex-col",
              ol
            ),
            style: {
              overflowY: ie ? "auto" : "hidden",
              overflowX: "hidden",
              // On the floating rail the bar (when it takes space at all)
              // stands in for the right padding, and the left padding
              // follows it, so the 44px column keeps equal gaps in the
              // capsule whether the bar is classic, overlay or absent.
              // (The inline collapsed rail keeps its padding: its open
              // groups tint the full row width.)
              ...F ? Qa(W) : { paddingInline: ut },
              paddingTop: j && !d ? `${j}px` : F ? st : "8px",
              paddingBottom: F ? st : "16px"
            },
            children: /* @__PURE__ */ v(
              "div",
              {
                ref: L,
                className: "lw:relative lw:flex lw:flex-[1_0_auto] lw:flex-col",
                children: [
                  ne.glass,
                  Qe(Se),
                  t.length > 0 ? /* @__PURE__ */ v(
                    "div",
                    {
                      className: "lw:mt-auto",
                      style: {
                        paddingTop: F ? st : "16px"
                      },
                      children: [
                        z ? null : /* @__PURE__ */ l(
                          an,
                          {
                            style: {
                              marginBottom: F ? st : "8px"
                            }
                          }
                        ),
                        Qe(t)
                      ]
                    }
                  ) : null
                ]
              }
            )
          }
        ),
        z ? /* @__PURE__ */ l(
          "div",
          {
            className: E(
              "lw:shrink-0 lw:pb-3",
              F && "lw:[&_button_svg]:size-6"
            ),
            style: { paddingInline: ut },
            children: /* @__PURE__ */ l(
              "div",
              {
                style: {
                  borderTop: `1px solid ${Pe}`,
                  paddingTop: F ? st : "12px"
                },
                children: z
              }
            )
          }
        ) : null,
        F ? bn() : null
      ]
    }
  ) });
}, Bl = li, zn = "var(--lumora-content-padding, 0px)", Rl = `calc(${zn} * -1)`, oi = {
  "background.paper": "var(--lw-bg-surface)",
  "background.default": "var(--lw-bg-page)"
}, ri = (e) => e && typeof e == "object" && !Array.isArray(e) ? Object.fromEntries(
  Object.entries(e).filter(
    ([t, n]) => !t.includes("&") && !t.startsWith("@") && (typeof n == "string" || typeof n == "number")
  )
) : {}, si = ({
  children: e,
  flushTop: t = !0,
  sticky: n = !1,
  background: o = "var(--lw-bg-surface)",
  divider: r = !0,
  inset: s = !0,
  className: i,
  style: a,
  sx: u
}) => /* @__PURE__ */ l(
  "div",
  {
    "data-testid": "full-bleed-section",
    className: E(
      r && "lw:border-b lw:border-solid lw:border-border",
      // Above page content, below the sidebar drawer and menus
      n && "lw:sticky lw:z-[3]",
      i
    ),
    style: {
      marginLeft: Rl,
      marginRight: Rl,
      marginTop: t ? Rl : 0,
      // Space below it, like any other block on the page
      marginBottom: zn,
      paddingLeft: s ? zn : 0,
      paddingRight: s ? zn : 0,
      backgroundColor: oi[o] ?? o,
      ...n && {
        position: "sticky",
        // Under the mobile top bar on phones, the viewport top on desktop
        top: "var(--lumora-sticky-top, 0px)"
      },
      ...ri(u),
      ...a
    },
    children: e
  }
), md = si, ai = ({ keys: e }) => /* @__PURE__ */ l(
  "kbd",
  {
    "aria-hidden": "true",
    className: "lw:inline-flex lw:h-5 lw:shrink-0 lw:items-center lw:gap-1 lw:rounded-sm lw:border lw:border-solid lw:border-border lw:bg-surface lw:px-1.5 lw:font-[inherit] lw:text-[11px] lw:leading-none lw:text-muted-foreground",
    children: e.map((t) => /* @__PURE__ */ l("span", { children: t }, t))
  }
), ii = ai;
function Un({
  className: e,
  style: t,
  variant: n = "rounded",
  animate: o = !0,
  ...r
}) {
  return /* @__PURE__ */ l(
    "span",
    {
      "data-slot": "skeleton",
      "aria-hidden": !0,
      className: E(
        "lw:block lw:bg-skeleton",
        n === "circular" && "lw:rounded-full",
        n === "rounded" && "lw:rounded-md",
        n === "text" && "lw:h-[1em] lw:rounded-sm",
        o && "lw:animate-[lw-skeleton-pulse_2s_ease-in-out_0.5s_infinite]",
        e
      ),
      style: t,
      ...r
    }
  );
}
const ci = "(max-width: 899.95px)", di = (e) => (t) => {
  var o;
  if (typeof window > "u" || !window.matchMedia)
    return () => {
    };
  const n = window.matchMedia(e);
  return (o = n.addEventListener) == null || o.call(n, "change", t), () => {
    var r;
    return (r = n.removeEventListener) == null ? void 0 : r.call(n, "change", t);
  };
};
function ui(e) {
  const t = c.useMemo(() => di(e), [e]);
  return c.useSyncExternalStore(
    t,
    () => typeof window < "u" && window.matchMedia ? window.matchMedia(e).matches : !1,
    () => !1
  );
}
const Vr = () => ui(ci), er = 6, wi = 8, tr = (e, t) => typeof e == "object" ? e[t] : e, jt = ({ width: e, height: t = 20, className: n }) => /* @__PURE__ */ l(
  Un,
  {
    variant: "text",
    className: n,
    style: {
      width: e,
      height: t * 0.6,
      marginTop: t * 0.2,
      marginBottom: t * 0.2
    }
  }
), pt = ({ size: e, variant: t = "rounded" }) => /* @__PURE__ */ l(
  Un,
  {
    variant: t,
    className: "lw:shrink-0",
    style: { width: e, height: e }
  }
), Tl = ({
  themeMode: e,
  sidebarVariant: t = "rail",
  sidebarSubmenu: n = "expand",
  sidebarAutoHide: o = !1,
  sidebarAlwaysExpanded: r = !1,
  showSidebar: s = !0,
  contentPadding: i = Mr,
  sidebarBackgroundColor: a,
  contentBackgroundColor: u,
  content: d
}) => {
  const w = Vr(), f = e === "dark", g = Pr({
    showSidebar: s,
    isMobile: w,
    sidebarVariant: t,
    sidebarSubmenu: n,
    sidebarAutoHide: o,
    sidebarAlwaysExpanded: r
  }), p = Ql(
    r,
    n,
    t
  ), m = ln(n, t) ? {
    gutterPx: it,
    radiusPx: Dr
  } : void 0, _ = Pn, S = Zn(
    tr(a, e),
    f
  ), x = Fr(
    tr(u, e),
    f
  ), N = Lr(i), R = m ? /* @__PURE__ */ v("div", { className: "lw:flex lw:flex-col lw:items-center lw:pt-3", children: [
    /* @__PURE__ */ l(pt, { size: 36 }),
    /* @__PURE__ */ l(
      "div",
      {
        className: "lw:mt-4 lw:flex lw:flex-col lw:items-center",
        style: { gap: Vn },
        children: Array.from({ length: wi }, (A, y) => /* @__PURE__ */ l(
          "div",
          {
            className: "lw:flex lw:items-center lw:justify-center",
            style: {
              width: Te,
              height: Te
            },
            children: /* @__PURE__ */ l(pt, { size: Pl })
          },
          y
        ))
      }
    )
  ] }) : p ? (
    // The open sidebar: the brand, then an icon and a name per row
    /* @__PURE__ */ v("div", { className: "lw:flex lw:flex-col lw:gap-6 lw:px-6 lw:pt-4", children: [
      /* @__PURE__ */ l("div", { className: "lw:flex lw:justify-center", children: /* @__PURE__ */ l(jt, { width: 160, height: 32 }) }),
      Array.from({ length: er }, (A, y) => /* @__PURE__ */ v("div", { className: "lw:flex lw:items-center lw:gap-3", children: [
        /* @__PURE__ */ l(pt, { size: 24 }),
        /* @__PURE__ */ l(jt, { width: 120 })
      ] }, y))
    ] })
  ) : /* @__PURE__ */ v("div", { className: "lw:flex lw:flex-col lw:items-center lw:gap-4 lw:pt-4", children: [
    /* @__PURE__ */ l(pt, { size: 32 }),
    /* @__PURE__ */ l("div", { className: "lw:h-2" }),
    Array.from({ length: er }, (A, y) => /* @__PURE__ */ l(pt, { size: 28 }, y))
  ] });
  return /* @__PURE__ */ v(
    "div",
    {
      role: "status",
      "aria-busy": "true",
      "aria-label": "Checking session",
      "data-lw-scope": "",
      "data-lw-theme": e,
      className: "lw:flex lw:min-h-screen",
      style: { backgroundColor: x },
      children: [
        w && /* @__PURE__ */ v(
          "div",
          {
            className: "lw:fixed lw:top-0 lw:right-0 lw:left-0 lw:z-[1] lw:flex lw:items-center lw:gap-4 lw:px-4",
            style: {
              height: _,
              backgroundColor: S
            },
            children: [
              /* @__PURE__ */ l(pt, { size: 24 }),
              /* @__PURE__ */ l(jt, { width: 96 }),
              /* @__PURE__ */ l("div", { className: "lw:grow" }),
              /* @__PURE__ */ l(pt, { size: 32, variant: "circular" })
            ]
          }
        ),
        !w && g > 0 && /* @__PURE__ */ l(
          "div",
          {
            className: "lw:relative lw:shrink-0",
            style: { width: g },
            children: /* @__PURE__ */ l(
              "div",
              {
                className: "lw:fixed",
                style: m ? {
                  top: m.gutterPx,
                  bottom: m.gutterPx,
                  left: m.gutterPx,
                  width: g - 2 * m.gutterPx,
                  borderRadius: m.radiusPx,
                  backgroundColor: S
                } : {
                  top: 0,
                  bottom: 0,
                  left: 0,
                  width: g,
                  backgroundColor: S
                },
                children: R
              }
            )
          }
        ),
        /* @__PURE__ */ l(
          "div",
          {
            className: "lw-content-padding lw:min-w-0 lw:grow",
            "data-lw-host": "",
            style: {
              ...N,
              "--lumora-sticky-top": w ? `${_}px` : "0px",
              padding: "var(--lumora-content-padding)",
              marginTop: w ? _ : 0
            },
            children: d ?? /* @__PURE__ */ v(xe, { children: [
              /* @__PURE__ */ l(jt, { width: 220, height: 40 }),
              /* @__PURE__ */ l(jt, { width: 320, className: "lw:mb-6" }),
              /* @__PURE__ */ l("div", { className: "lw:mb-6 lw:flex lw:flex-row lw:gap-4", children: Array.from(
                { length: w ? 2 : 4 },
                (A, y) => /* @__PURE__ */ l(
                  Un,
                  {
                    className: "lw:h-24 lw:flex-1"
                  },
                  y
                )
              ) }),
              /* @__PURE__ */ l(Un, { className: "lw:h-[360px]" })
            ] })
          }
        )
      ]
    }
  );
}, nr = { background: "hsl(220, 35%, 3%)", color: "#ffffff" }, fi = ({
  theme: e = "light",
  darkModeSelector: t,
  ...n
}) => {
  if (!t)
    return /* @__PURE__ */ l(Tl, { themeMode: e, ...n });
  const o = [
    '[data-lw-skeleton-mode="dark"]{display:none}',
    '[data-lw-skeleton-mode="light"]{display:contents}',
    `${t} [data-lw-skeleton-mode="light"]{display:none}`,
    `${t} [data-lw-skeleton-mode="dark"]{display:contents}`,
    `${t} body{background-color:${nr.background};color:${nr.color}}`
  ].join(`
`);
  return /* @__PURE__ */ v(xe, { children: [
    /* @__PURE__ */ l("style", { dangerouslySetInnerHTML: { __html: o } }),
    /* @__PURE__ */ l("div", { "data-lw-skeleton-mode": "light", children: /* @__PURE__ */ l(Tl, { themeMode: "light", ...n }) }),
    /* @__PURE__ */ l("div", { "data-lw-skeleton-mode": "dark", children: /* @__PURE__ */ l(Tl, { themeMode: "dark", ...n }) })
  ] });
}, mi = fi;
class se extends Error {
  constructor(t, n, o = null) {
    super(t), this.name = "AuthError", this.code = n, this.originalError = o, this.timestamp = (/* @__PURE__ */ new Date()).toISOString();
  }
}
const de = {
  STORAGE_ACCESS_DENIED: "STORAGE_ACCESS_DENIED",
  TOKEN_NOT_FOUND: "TOKEN_NOT_FOUND",
  TOKEN_INVALID: "TOKEN_INVALID",
  TOKEN_EXPIRED: "TOKEN_EXPIRED",
  LOGOUT_FAILED: "LOGOUT_FAILED",
  UNKNOWN_ERROR: "UNKNOWN_ERROR"
}, Ne = {
  ACCESS_TOKEN: "lumoraAccessToken",
  REFRESH_TOKEN: "lumoraRefreshToken",
  USER: "lumoraUser"
}, lt = {
  ACCESS_TOKEN: "accessToken",
  REFRESH_TOKEN: "refreshToken",
  USER: "user"
}, pi = () => {
  if (!(typeof window > "u" || !window.localStorage))
    try {
      const e = localStorage.getItem(
        lt.ACCESS_TOKEN
      ), t = localStorage.getItem(
        lt.REFRESH_TOKEN
      ), n = localStorage.getItem(lt.USER);
      e && !localStorage.getItem(Ne.ACCESS_TOKEN) && localStorage.setItem(Ne.ACCESS_TOKEN, e), t && !localStorage.getItem(Ne.REFRESH_TOKEN) && localStorage.setItem(
        Ne.REFRESH_TOKEN,
        t
      ), n && !localStorage.getItem(Ne.USER) && localStorage.setItem(Ne.USER, n), (e || t || n) && (localStorage.removeItem(lt.ACCESS_TOKEN), localStorage.removeItem(lt.REFRESH_TOKEN), localStorage.removeItem(lt.USER));
    } catch (e) {
      console.warn("Failed to migrate legacy localStorage keys:", e);
    }
}, Al = (e) => {
  try {
    if (typeof window > "u")
      return console.warn("localStorage access attempted on server side"), null;
    if (!window.localStorage)
      throw new se(
        "localStorage is not available",
        de.STORAGE_ACCESS_DENIED
      );
    return window.localStorage.getItem(e);
  } catch (t) {
    throw t.name === "QuotaExceededError" ? (console.error("Storage quota exceeded"), new se(
      "Storage quota exceeded. Please clear browser data.",
      de.STORAGE_ACCESS_DENIED,
      t
    )) : t.name === "SecurityError" ? (console.error(
      "localStorage access denied (private browsing or security settings)"
    ), new se(
      "Access to localStorage is denied. Please check browser settings.",
      de.STORAGE_ACCESS_DENIED,
      t
    )) : (console.error(
      "Unexpected error accessing localStorage:",
      t.name
    ), new se(
      "Failed to access storage",
      de.STORAGE_ACCESS_DENIED,
      t
    ));
  }
}, Cl = (e, t) => {
  try {
    if (typeof window > "u")
      return console.warn("localStorage write attempted on server side"), !1;
    if (!window.localStorage)
      throw new se(
        "localStorage is not available",
        de.STORAGE_ACCESS_DENIED
      );
    return window.localStorage.setItem(e, t), !0;
  } catch (n) {
    throw n.name === "QuotaExceededError" ? (console.error("Storage quota exceeded"), new se(
      "Storage quota exceeded. Please clear browser data.",
      de.STORAGE_ACCESS_DENIED,
      n
    )) : n.name === "SecurityError" ? (console.error(
      "localStorage write denied (private browsing or security settings)"
    ), new se(
      "Access to localStorage is denied. Please check browser settings.",
      de.STORAGE_ACCESS_DENIED,
      n
    )) : (console.error(
      "Unexpected error writing to localStorage:",
      n.name
    ), new se(
      "Failed to write to storage",
      de.STORAGE_ACCESS_DENIED,
      n
    ));
  }
}, Zr = (e) => {
  try {
    return typeof window > "u" ? (console.warn("localStorage removal attempted on server side"), !1) : window.localStorage ? (window.localStorage.removeItem(e), !0) : (console.warn("localStorage is not available"), !1);
  } catch (t) {
    return t.name !== "SecurityError" && console.warn(`Could not remove localStorage key "${e}"`), !1;
  }
}, cn = () => {
  try {
    pi();
    const e = Al(Ne.ACCESS_TOKEN), t = Al(Ne.REFRESH_TOKEN), n = Al(Ne.USER);
    let o = null;
    if (n)
      try {
        o = JSON.parse(n);
      } catch {
        n && n !== "null" && n !== "undefined" && console.warn(
          "Invalid user data in localStorage, clearing:",
          n.substring(0, 50)
        ), Zr(Ne.USER);
      }
    return {
      accessToken: e,
      refreshToken: t,
      user: o
    };
  } catch (e) {
    throw e instanceof se ? e : new se(
      "Failed to retrieve authentication tokens",
      de.UNKNOWN_ERROR,
      e
    );
  }
}, hi = () => {
  try {
    const { accessToken: e, refreshToken: t } = cn();
    return !(e || t) ? {
      isAuthenticated: !1,
      error: new se(
        "No authentication tokens found",
        de.TOKEN_NOT_FOUND
      )
    } : {
      isAuthenticated: !0,
      error: null
    };
  } catch (e) {
    return console.error("Authentication check failed:", e), {
      isAuthenticated: !1,
      error: e instanceof se ? e : new se(
        "Authentication check failed",
        de.UNKNOWN_ERROR,
        e
      )
    };
  }
}, Jr = (e, t, n = null) => {
  try {
    if (!e && !t)
      throw new se(
        "At least one token must be provided",
        de.TOKEN_INVALID
      );
    return e && Cl(Ne.ACCESS_TOKEN, e), t && Cl(Ne.REFRESH_TOKEN, t), n && Cl(Ne.USER, JSON.stringify(n)), {
      success: !0,
      error: null
    };
  } catch (o) {
    return console.error("Failed to store authentication tokens:", o), {
      success: !1,
      error: o instanceof se ? o : new se(
        "Failed to store tokens",
        de.UNKNOWN_ERROR,
        o
      )
    };
  }
}, dn = () => {
  try {
    return [
      Ne.ACCESS_TOKEN,
      Ne.REFRESH_TOKEN,
      Ne.USER,
      // Also clear legacy keys for complete cleanup
      lt.ACCESS_TOKEN,
      lt.REFRESH_TOKEN,
      lt.USER
    ].map((o) => Zr(o)).every((o) => o) || console.warn("Some tokens could not be removed from localStorage"), {
      success: !0,
      error: null
    };
  } catch (e) {
    return console.error("Failed to clear authentication tokens:", e), {
      success: !1,
      error: e instanceof se ? e : new se(
        "Failed to clear tokens",
        de.LOGOUT_FAILED,
        e
      )
    };
  }
}, gi = () => {
  try {
    const { user: e } = cn();
    return {
      user: e,
      error: null
    };
  } catch (e) {
    return console.error("Failed to get current user:", e), {
      user: null,
      error: e instanceof se ? e : new se(
        "Failed to retrieve user data",
        de.UNKNOWN_ERROR,
        e
      )
    };
  }
}, pd = (e) => {
  if (!(e instanceof se))
    return "An unexpected error occurred. Please try again.";
  switch (e.code) {
    case de.STORAGE_ACCESS_DENIED:
      return "Unable to access browser storage. Please check your browser settings and disable private browsing if enabled.";
    case de.TOKEN_NOT_FOUND:
      return "You are not logged in. Please sign in to continue.";
    case de.TOKEN_INVALID:
      return "Your session is invalid. Please sign in again.";
    case de.TOKEN_EXPIRED:
      return "Your session has expired. Please sign in again.";
    case de.LOGOUT_FAILED:
      return "Failed to log out properly. Please clear your browser cache and try again.";
    case de.UNKNOWN_ERROR:
    default:
      return "An unexpected error occurred. Please try again or contact support if the problem persists.";
  }
}, zl = (e, t = "Unknown") => {
  const n = {
    context: t,
    message: e.message,
    code: e instanceof se ? e.code : "UNKNOWN",
    timestamp: e instanceof se ? e.timestamp : (/* @__PURE__ */ new Date()).toISOString(),
    stack: e.stack
  };
  e instanceof se && e.originalError && (n.originalError = {
    name: e.originalError.name,
    message: e.originalError.message
  }), console.warn("[Auth Error]", n);
}, bi = (e) => {
  if (!e)
    throw new Error("API base URL is required to create axios client");
  const t = Po.create({
    baseURL: e,
    headers: {
      "Content-Type": "application/json"
    }
  });
  let n = !1, o = null, r = [];
  const s = (i, a) => {
    r.forEach(({ resolve: u, reject: d }) => {
      i ? d(i) : a && u(a);
    }), r = [];
  };
  return t.interceptors.request.use(
    (i) => {
      const { accessToken: a } = cn();
      return a && i.headers && (i.headers.Authorization = `Bearer ${a}`), i;
    },
    (i) => Promise.reject(i)
  ), t.interceptors.response.use(
    (i) => i,
    async (i) => {
      var g;
      const a = i.config, u = (g = i.response) == null ? void 0 : g.status, d = (a == null ? void 0 : a.url) || "", w = d.includes("/auth/refresh");
      if (u !== 401 || a._retry || w)
        return Promise.reject(i);
      a._retry = !0;
      const { refreshToken: f } = cn();
      if (!f) {
        const p = new Error(
          "No refresh token available for token refresh"
        );
        return zl(p, "AxiosClient - Token Refresh"), dn(), typeof window < "u" && (window.location.href = "/login"), Promise.reject(i);
      }
      if (n && o)
        return new Promise((p, m) => {
          r.push({ resolve: p, reject: m });
        }).then((p) => {
          const {
            accessToken: m,
            refreshToken: _
          } = p;
          if (a.headers && (a.headers.Authorization = `Bearer ${m}`), d.includes("/auth/logout"))
            try {
              if (typeof a.data == "string") {
                const S = JSON.parse(
                  a.data || "{}"
                );
                S.refresh_token = _, a.data = JSON.stringify(S);
              } else
                a.data && typeof a.data == "object" ? a.data.refresh_token = _ : a.data = JSON.stringify({
                  refresh_token: _
                });
            } catch {
              a.data = JSON.stringify({
                refresh_token: _
              });
            }
          return t(a);
        }).catch((p) => Promise.reject(p));
      n = !0, o = Po.post(
        `${e}/auth/refresh`,
        {
          refresh_token: f
        }
      );
      try {
        const p = await o, { accessToken: m, refreshToken: _ } = p.data;
        if (Jr(m, _, null), s(null, {
          accessToken: m,
          refreshToken: _
        }), a.headers && (a.headers.Authorization = `Bearer ${m}`), d.includes("/auth/logout"))
          try {
            if (typeof a.data == "string") {
              const S = JSON.parse(
                a.data || "{}"
              );
              S.refresh_token = _, a.data = JSON.stringify(S);
            } else
              a.data && typeof a.data == "object" ? a.data.refresh_token = _ : a.data = JSON.stringify({
                refresh_token: _
              });
          } catch {
            a.data = JSON.stringify({
              refresh_token: _
            });
          }
        return t(a);
      } catch (p) {
        return zl(
          p,
          "AxiosClient - Token Refresh Failed"
        ), s(p), dn(), typeof window < "u" && (window.location.href = "/login"), Promise.reject(p);
      } finally {
        n = !1, o = null;
      }
    }
  ), t;
}, xi = async (e, t) => {
  const { accessToken: n, refreshToken: o } = cn();
  if (n)
    return !0;
  if (o)
    try {
      const r = await e.post("/auth/refresh", {
        refresh_token: o
      });
      if (r.data.success && r.data.accessToken)
        return Jr(
          r.data.accessToken,
          r.data.refreshToken || null,
          null
        ), !0;
    } catch (r) {
      zl(r, "TokenValidator - Refresh Failed");
    }
  return dn(), t ? t() : window.location.href = "/login", !1;
}, vi = ({ size: e = 20 }) => /* @__PURE__ */ v(
  "svg",
  {
    width: e,
    height: e * 30 / 33,
    style: { width: e, height: e * 30 / 33, flexShrink: 0 },
    viewBox: "0 0 33 30",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": "true",
    focusable: "false",
    children: [
      /* @__PURE__ */ l(
        "path",
        {
          d: "M21.7931 29.9243V20.5466L11.0774 10.4528V20.5466L21.7931 29.9243Z",
          fill: "#05A393"
        }
      ),
      /* @__PURE__ */ l(
        "path",
        {
          d: "M21.7931 20.1102L21.7931 10.0939L11.0774 0V10.0939L21.7931 20.1102Z",
          fill: "#049586"
        }
      ),
      /* @__PURE__ */ l(
        "path",
        {
          d: "M2.19027e-05 29.9243V20.5466L10.7157 10.4528V20.5466L2.19027e-05 29.9243Z",
          fill: "#09C1AE"
        }
      ),
      /* @__PURE__ */ l(
        "path",
        {
          d: "M22.1555 19.4716V10.0939L32.8712 0V10.0939L22.1555 19.4716Z",
          fill: "#016F63"
        }
      )
    ]
  }
), Qt = vi, lr = $e(eo), Qr = "#09C1AE", yi = "0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)", Ei = "0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)", In = "lw:relative lw:overflow-hidden lw:[&>*]:relative lw:[&>*]:z-[2]", $n = ({
  radiusPx: e,
  cover: t
}) => /* @__PURE__ */ v(xe, { children: [
  /* @__PURE__ */ l(
    "span",
    {
      "aria-hidden": !0,
      className: "lw:pointer-events-none lw:absolute! lw:inset-[-50%] lw:z-0! lw:animate-spin lw:motion-reduce:animate-none",
      style: {
        background: `conic-gradient(from 0deg, rgba(9, 193, 174, 0.25) 0deg 250deg, ${Qr} 300deg, #0DD4BF 330deg, rgba(9, 193, 174, 0.25) 360deg)`,
        animationDuration: "3s"
      }
    }
  ),
  /* @__PURE__ */ l(
    "span",
    {
      "aria-hidden": !0,
      className: "lw:pointer-events-none lw:absolute! lw:inset-[2px] lw:z-[1]!",
      style: { borderRadius: e - 2, background: t }
    }
  )
] }), Ni = ({
  variant: e,
  onClick: t,
  active: n = !1,
  busy: o = !1,
  shortcutKeys: r,
  accentColor: s = "#01584f",
  rightOffsetPx: i = 0
}) => {
  const a = no(), u = c.useContext(wn), d = Je(), w = r ? `Ask Nexa (${r.join("")})` : "Ask Nexa", f = {
    type: "button",
    onClick: t,
    "aria-label": "Ask Nexa",
    "aria-pressed": n,
    "data-testid": "assistant-button"
  }, g = E(
    "lw:border lw:border-solid lw:bg-[rgba(9,193,174,0.08)] lw:hover:bg-[rgba(9,193,174,0.14)]",
    n ? "lw:border-[#09C1AE]" : "lw:border-[rgba(9,193,174,0.45)]"
  );
  if (e === "sidebar")
    return /* @__PURE__ */ v(
      "button",
      {
        ...f,
        "data-variant": "sidebar",
        className: E(
          "lw:flex lw:h-11 lw:w-full lw:cursor-pointer lw:items-center lw:justify-start lw:gap-2.5 lw:rounded-lg lw:px-3 lw:outline-none lw:transition-[border-color,background-color] lw:duration-150 lw:focus-visible:outline-2 lw:focus-visible:outline-solid lw:focus-visible:outline-[#09C1AE] lw:focus-visible:outline-offset-2",
          g,
          o && In
        ),
        style: { color: s },
        children: [
          o && /* @__PURE__ */ l($n, { radiusPx: 8, cover: "var(--lw-bg-surface)" }),
          /* @__PURE__ */ l(Qt, { size: 20 }),
          /* @__PURE__ */ l("span", { className: "lw:grow lw:text-left lw:text-sm lw:font-semibold lw:text-inherit", children: "Ask Nexa" }),
          r && /* @__PURE__ */ l(ii, { keys: r })
        ]
      }
    );
  if (e === "sidebar-icon" && u && Dl) {
    const p = Ir(Qr, d, "clear");
    return /* @__PURE__ */ l(Ze, { title: w, side: "right", arrow: !0, ...a, children: /* @__PURE__ */ v(
      "button",
      {
        ...f,
        "data-variant": "sidebar-icon",
        "data-rail-keep-fill": !0,
        className: E(
          "lw:inline-flex lw:cursor-pointer lw:items-center lw:justify-center lw:outline-none lw:hover:[transform:scale(1.07)] lw:active:[transform:scale(0.92)] lw:active:[transition-duration:90ms]! lw:motion-reduce:hover:[transform:none] lw:motion-reduce:active:[transform:none] lw:[&_svg]:[filter:drop-shadow(0_1px_1.5px_rgba(0,0,0,0.25))]",
          Ie,
          o && In
        ),
        style: {
          width: Te,
          height: Te,
          borderRadius: ot,
          background: p.background,
          boxShadow: n ? `${p.boxShadow}, 0 0 0 3px rgba(13, 212, 191, 0.3), 0 0 18px rgba(13, 212, 191, 0.45)` : p.boxShadow,
          backdropFilter: "blur(8px) saturate(180%)",
          WebkitBackdropFilter: "blur(8px) saturate(180%)",
          transition: `transform ${lr.duration}ms ${lr.easing}, box-shadow 200ms ease`
        },
        children: [
          o && // The same light over a glass interior (tint over an
          // opaque base, so the beam stays a 2px line)
          /* @__PURE__ */ l(
            $n,
            {
              radiusPx: ot,
              cover: `${p.background}, ${d ? "#16202c" : "#f2fbfa"}`
            }
          ),
          /* @__PURE__ */ l(Qt, { size: 18 })
        ]
      }
    ) });
  }
  if (e === "sidebar-icon") {
    const p = u ? Te : 44;
    return /* @__PURE__ */ l(Ze, { title: w, side: "right", arrow: !0, ...a, children: /* @__PURE__ */ v(
      "button",
      {
        ...f,
        "data-variant": "sidebar-icon",
        "data-rail-keep-fill": u || void 0,
        className: E(
          "lw:inline-flex lw:shrink-0 lw:cursor-pointer lw:items-center lw:justify-center lw:rounded-lg lw:outline-none lw:transition-colors lw:focus-visible:ring-2 lw:focus-visible:ring-ring",
          g,
          o && In
        ),
        style: { width: p, height: p },
        children: [
          o && /* @__PURE__ */ l($n, { radiusPx: 8, cover: "var(--lw-bg-surface)" }),
          /* @__PURE__ */ l(Qt, { size: u ? 18 : 20 })
        ]
      }
    ) });
  }
  return /* @__PURE__ */ l(Ze, { title: w, side: "left", children: /* @__PURE__ */ v(
    "button",
    {
      ...f,
      "data-variant": "floating",
      className: E(
        "lw:fixed lw:bottom-6 lw:z-[1150] lw:inline-flex lw:size-[52px] lw:cursor-pointer lw:items-center lw:justify-center lw:rounded-2xl lw:bg-surface lw:p-0 lw:outline-offset-2 lw:transition-[right,box-shadow] lw:duration-[225ms] lw:ease-in-out lw:[box-shadow:var(--lw-shadow-rest)] lw:hover:[box-shadow:var(--lw-shadow-hover)] lw:focus-visible:outline-2 lw:focus-visible:outline-solid lw:focus-visible:outline-[#09C1AE]",
        n ? "lw:outline-2 lw:outline-solid lw:outline-[#09C1AE]" : "lw:outline-none",
        o && In
      ),
      style: {
        right: 24 + i,
        "--lw-shadow-rest": yi,
        "--lw-shadow-hover": Ei
      },
      children: [
        o && /* @__PURE__ */ l($n, { radiusPx: 16, cover: "var(--lw-bg-surface)" }),
        /* @__PURE__ */ l("span", { className: "lw:flex lw:items-center", children: /* @__PURE__ */ l(Qt, { size: 26 }) })
      ]
    }
  ) });
}, or = Ni, Si = Zs(
  "lw:inline-flex lw:shrink-0 lw:cursor-pointer lw:items-center lw:justify-center lw:gap-1.5 lw:whitespace-nowrap lw:rounded-md lw:text-sm lw:font-semibold lw:transition-colors lw:outline-none lw:focus-visible:ring-2 lw:focus-visible:ring-ring lw:focus-visible:ring-offset-1 lw:focus-visible:ring-offset-surface lw:disabled:pointer-events-none lw:disabled:opacity-50 lw:[&_svg]:pointer-events-none lw:[&_svg]:shrink-0 lw:[&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "lw:bg-primary lw:text-primary-foreground lw:hover:bg-primary-hover",
        destructive: "lw:bg-destructive-fill lw:text-white lw:hover:bg-destructive-hover",
        outline: "lw:border lw:border-solid lw:border-input lw:bg-surface lw:text-foreground lw:hover:border-input-hover lw:hover:bg-accent",
        "outline-primary": "lw:border lw:border-solid lw:border-primary lw:bg-transparent lw:text-primary lw:hover:border-primary-hover lw:hover:bg-primary/6 lw:hover:text-primary-hover",
        "ghost-primary": "lw:bg-transparent lw:text-primary lw:hover:bg-primary/6 lw:hover:text-primary-hover",
        secondary: "lw:bg-secondary lw:text-secondary-foreground lw:hover:bg-selected",
        ghost: "lw:text-foreground lw:hover:bg-accent",
        link: "lw:h-auto lw:px-0 lw:text-brand-text lw:underline-offset-4 lw:hover:underline",
        /** No look of its own: the shell's coloured controls style it themselves. */
        bare: ""
      },
      size: {
        default: "lw:h-8 lw:px-3",
        sm: "lw:h-7 lw:px-2.5 lw:text-[13px]",
        lg: "lw:h-10 lw:px-4 lw:text-base",
        icon: "lw:size-8",
        "icon-sm": "lw:size-7",
        "icon-xs": "lw:size-6 lw:[&_svg:not([class*='size-'])]:size-3.5",
        none: ""
      }
    },
    defaultVariants: { variant: "default", size: "default" }
  }
), Qn = c.forwardRef(
  ({
    className: e,
    variant: t,
    size: n,
    asChild: o = !1,
    type: r = "button",
    ...s
  }, i) => {
    const a = o ? Vs.Root : "button";
    return /* @__PURE__ */ l(
      a,
      {
        ref: i,
        "data-slot": "button",
        type: o ? void 0 : r,
        className: E(Si({ variant: t, size: n }), e),
        ...s
      }
    );
  }
);
Qn.displayName = "Button";
const _i = ({
  title: e = "",
  message: t = "",
  buttonText: n = "",
  onButtonClick: o,
  show: r = !0
}) => r ? /* @__PURE__ */ v("div", { className: "lw:m-3 lw:shrink-0 lw:rounded-lg lw:border lw:border-solid lw:border-border lw:bg-card lw:p-4 lw:text-card-foreground", children: [
  /* @__PURE__ */ l(zs, { className: "lw:size-5", "aria-hidden": !0 }),
  /* @__PURE__ */ l("p", { className: "lw:mb-[0.35em] lw:text-sm lw:font-semibold", children: e }),
  /* @__PURE__ */ l("p", { className: "lw:mb-4 lw:text-sm lw:text-muted-foreground", children: t }),
  /* @__PURE__ */ l(Qn, { size: "sm", className: "lw:w-full", onClick: o, children: n })
] }) : null, kn = _i, Ol = 225, Yt = 195, Il = "cubic-bezier(0, 0, 0.2, 1)", $l = "cubic-bezier(0.4, 0, 0.6, 1)", qt = 24, Ri = 720, Ti = 1140, Ai = 1250, Ci = ({
  open: e,
  children: t,
  variant: n,
  position: o,
  width: r,
  sidebarWidthPx: s,
  bottomOffsetPx: i,
  fullScreen: a,
  fullScreenBottom: u = "0px",
  onClose: d
}) => {
  const w = c.useRef(!1);
  c.useEffect(() => {
    const y = requestAnimationFrame(() => {
      w.current = !0;
    });
    return () => cancelAnimationFrame(y);
  }, []);
  const [f, g] = c.useState(e), [p, m] = c.useState(e);
  c.useEffect(() => {
    if (!e) {
      m(!1);
      return;
    }
    g(!0);
    const y = requestAnimationFrame(() => m(!0));
    return () => cancelAnimationFrame(y);
  }, [e]), c.useEffect(() => {
    if (!e || !d)
      return;
    const y = (b) => {
      b.key === "Escape" && d();
    };
    return window.addEventListener("keydown", y), () => window.removeEventListener("keydown", y);
  }, [e, d]);
  const _ = n === "docked", S = qt + i;
  let x;
  if (a ? x = {
    top: 0,
    left: 0,
    right: 0,
    bottom: u,
    borderRadius: 0
  } : _ ? x = {
    top: 0,
    right: 0,
    bottom: 0,
    width: r,
    maxWidth: "100vw",
    borderRadius: 0,
    borderWidth: "0 0 0 1px"
  } : x = {
    bottom: S,
    ...o === "left" ? { left: s + qt } : { right: qt },
    width: r,
    maxWidth: `calc(100vw - ${qt * 2}px)`,
    height: `min(${Ri}px, calc(100vh - ${S + qt}px))`,
    borderRadius: "12px"
  }, !e && !f)
    return null;
  const N = e && p, R = !w.current, A = _ ? {
    transform: N ? "none" : "translateX(100%)",
    transition: e ? `transform ${R ? 0 : Ol}ms ${Il}` : `transform ${Yt}ms ${$l}, visibility 0ms linear ${Yt}ms`
  } : {
    transform: N ? "none" : "scale(0.75, 0.5625)",
    opacity: N ? 1 : 0,
    transformOrigin: o === "left" ? "bottom left" : "bottom right",
    transition: e ? `opacity ${Ol}ms ${Il}, transform ${Math.round(Ol * 0.666)}ms ${Il}` : `opacity ${Yt}ms ${$l}, transform ${Yt}ms ${$l}, visibility 0ms linear ${Yt}ms`
  };
  return /* @__PURE__ */ l(
    "div",
    {
      role: _ ? "complementary" : "dialog",
      "aria-label": "Nexa chat",
      "aria-hidden": e ? void 0 : !0,
      "data-testid": "chat-panel",
      "data-variant": n,
      "data-lw-host": "",
      className: `lw:fixed lw:flex lw:flex-col lw:overflow-hidden lw:border lw:border-solid lw:border-border lw:bg-surface lw:text-foreground lw:shadow-popover ${Tr}`,
      style: {
        zIndex: _ ? Ti : Ai,
        visibility: e ? "visible" : "hidden",
        ...x,
        ...A
      },
      children: t
    }
  );
}, Oi = Ci, fn = Wn.Root, mn = Wn.Anchor, Ii = "lw:rounded-md lw:border lw:border-solid lw:border-border lw:bg-popover lw:text-popover-foreground lw:shadow-popover lw:outline-none", kt = c.forwardRef(
  ({
    className: e,
    align: t = "start",
    sideOffset: n = 4,
    unstyled: o = !1,
    ...r
  }, s) => {
    const i = un();
    return /* @__PURE__ */ l(Wn.Portal, { children: /* @__PURE__ */ l(
      Wn.Content,
      {
        ref: s,
        ...i,
        "data-slot": "popover-content",
        align: t,
        sideOffset: n,
        className: E(
          "lw:z-[1400] lw:outline-none",
          !o && E(
            Ii,
            "lw:p-3 lw:data-[state=open]:animate-in lw:data-[state=open]:fade-in-0 lw:data-[state=open]:zoom-in-95 lw:data-[state=closed]:animate-out lw:data-[state=closed]:fade-out-0 lw:data-[state=closed]:zoom-out-95"
          ),
          e
        ),
        ...r
      }
    ) });
  }
);
kt.displayName = "PopoverContent";
const $i = 180, rr = 250, ki = "#01584F", es = "var(--lw-text-muted)", Di = ({
  text: e,
  testId: t
}) => {
  const n = c.useRef(null), [o, r] = c.useState(!1), s = c.useCallback(() => {
    const i = n.current;
    i && r(i.scrollWidth > i.clientWidth + 0.5);
  }, []);
  return c.useLayoutEffect(() => {
    s();
  }, [s, e]), c.useEffect(() => {
    const i = n.current;
    if (!i)
      return;
    const a = new ResizeObserver(() => s());
    return a.observe(i), () => a.disconnect();
  }, [s]), /* @__PURE__ */ l(
    Ze,
    {
      title: e,
      side: "right",
      arrow: !0,
      delayDuration: 400,
      disabled: !o,
      children: /* @__PURE__ */ l(
        "span",
        {
          ref: n,
          "aria-hidden": !0,
          "data-testid": t,
          className: "lw:block lw:w-full lw:overflow-hidden lw:text-center lw:text-xs lw:leading-[1.1] lw:text-ellipsis lw:whitespace-nowrap lw:text-inherit",
          children: e
        }
      )
    }
  );
}, Mi = "lw:inline-flex lw:shrink-0 lw:items-center lw:justify-center lw:transition-[background-color,border-radius] lw:duration-150 lw:outline-none lw:focus-visible:ring-2 lw:focus-visible:ring-ring lw:disabled:cursor-default lw:disabled:opacity-50 lw:[&_svg]:size-6", ts = (e, t, n, o) => {
  const r = e ? 48 : 44, s = e ? es : t, i = e ? ki : t, a = E(
    Mi,
    o ? "lw:h-auto lw:w-full lw:max-w-full lw:flex-col lw:rounded-sm lw:px-2 lw:py-1" : n ? "lw:rounded-sm" : "lw:rounded-full lw:hover:rounded-sm",
    !n && "lw:hover:bg-accent"
  ), u = {
    color: n ? "#ffffff" : s,
    backgroundColor: n ? i : void 0,
    ...o ? { minWidth: r, minHeight: r } : { width: r, height: r }
  };
  return { activeBg: i, className: a, style: u };
}, ns = ({ link: e }) => /* @__PURE__ */ v("span", { className: "lw:flex lw:w-full lw:flex-col lw:items-center lw:gap-2", children: [
  /* @__PURE__ */ l("span", { className: "lw:flex lw:items-center lw:justify-center lw:text-inherit", children: e.icon }),
  /* @__PURE__ */ l(
    Di,
    {
      text: e.text,
      testId: `rail-item-caption-${e.text}`
    }
  )
] }), ls = (e, t, n) => n ? e : /* @__PURE__ */ l(Ln, { title: t, side: "right", arrow: !0, children: e }), Li = (e) => {
  if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key))
    return;
  const n = Array.from(
    e.currentTarget.querySelectorAll(
      '[role="menuitem"]:not([aria-disabled="true"])'
    )
  );
  if (!n.length)
    return;
  e.preventDefault();
  const o = n.indexOf(document.activeElement), r = e.key === "Home" ? 0 : e.key === "End" ? n.length - 1 : e.key === "ArrowDown" ? (o + 1) % n.length : (o - 1 + n.length) % n.length;
  n[r].focus();
}, Pi = ({
  link: e,
  activePath: t,
  onLinkClick: n,
  accentColor: o,
  isSecondary: r,
  surfaceBackgroundColor: s,
  railShowTitles: i
}) => {
  const [a, u] = c.useState(!1), d = c.useRef(
    null
  ), w = c.useRef(null), f = c.useRef(null), g = c.useRef(!1), p = c.useRef(!1), m = c.useId(), _ = () => {
    d.current && (clearTimeout(d.current), d.current = null);
  }, S = () => {
    _(), d.current = setTimeout(() => {
      u(!1), d.current = null;
    }, $i);
  }, x = () => {
    _(), u(!0);
  };
  c.useEffect(() => {
    if (!a)
      return;
    const k = (z) => {
      var D;
      z.key === "Escape" && (u(!1), (D = f.current) == null || D.focus());
    };
    return document.addEventListener("keydown", k), () => document.removeEventListener("keydown", k);
  }, [a]), c.useEffect(() => {
    if (!a || !p.current)
      return;
    const k = globalThis.requestAnimationFrame(() => {
      var D;
      const z = (D = w.current) == null ? void 0 : D.querySelector(
        '[role="menuitem"]'
      );
      z == null || z.focus(), p.current = !1;
    });
    return () => cancelAnimationFrame(k);
  }, [a]);
  const N = at(e, t), {
    activeBg: R,
    className: A,
    style: y
  } = ts(r, o, N, i), b = {
    "aria-label": e.text,
    onFocus: () => {
      g.current || x();
    },
    onBlur: (k) => {
      var D;
      const z = k.relatedTarget;
      z && ((D = w.current) != null && D.contains(z)) || S();
    },
    onKeyDown: (k) => {
      k.key === "ArrowDown" && (k.preventDefault(), p.current = !0, x());
    },
    onClick: (k) => {
      k.stopPropagation(), !(e.path && !It(k)) && (k.preventDefault(), e.path && (n == null || n(e.path)));
    },
    "aria-haspopup": "menu",
    "aria-expanded": a,
    "aria-controls": a ? m : void 0,
    "data-testid": `rail-submenu-trigger-${e.text}`,
    className: A,
    style: y
  }, T = i ? /* @__PURE__ */ l(ns, { link: e }) : e.icon, O = e.path ? /* @__PURE__ */ l(
    "a",
    {
      ref: f,
      href: e.path,
      ...b,
      children: T
    }
  ) : /* @__PURE__ */ l(
    "button",
    {
      ref: f,
      type: "button",
      ...b,
      children: T
    }
  );
  return /* @__PURE__ */ v(fn, { open: a, children: [
    /* @__PURE__ */ l("div", { className: "lw:flex lw:w-full lw:justify-center", children: /* @__PURE__ */ l(mn, { asChild: !0, children: /* @__PURE__ */ l(
      "div",
      {
        "data-testid": `rail-submenu-anchor-${e.text}`,
        className: "lw:inline-flex lw:max-w-full",
        onMouseEnter: () => {
          g.current = !0, x();
        },
        onMouseLeave: () => {
          g.current = !1, S();
        },
        children: ls(O, e.text, i)
      }
    ) }) }),
    /* @__PURE__ */ l(
      kt,
      {
        ref: w,
        unstyled: !0,
        side: "right",
        align: "start",
        sideOffset: 8,
        onOpenAutoFocus: (k) => k.preventDefault(),
        onCloseAutoFocus: (k) => k.preventDefault(),
        onInteractOutside: (k) => {
          var z;
          if ((z = f.current) != null && z.contains(k.target)) {
            k.preventDefault();
            return;
          }
          u(!1);
        },
        onEscapeKeyDown: () => u(!1),
        onMouseEnter: _,
        onMouseLeave: S,
        "data-testid": `rail-submenu-panel-${e.text}`,
        className: "lw:z-[1300] lw:min-w-0 lw:rounded-sm lw:border lw:border-solid lw:border-border lw:bg-popover lw:py-1 lw:text-popover-foreground lw:shadow-popover",
        style: {
          backgroundColor: s,
          maxWidth: rr
        },
        children: /* @__PURE__ */ l(
          "div",
          {
            id: m,
            role: "menu",
            onKeyDown: Li,
            style: { maxWidth: rr },
            children: j(e.subitems, e.text, 0)
          }
        )
      }
    )
  ] });
  function j(k, z, D) {
    return k.flatMap((H) => {
      const ee = _t(z, H), F = 16 + D * 12;
      if (At(H))
        return [
          /* @__PURE__ */ l(
            "div",
            {
              role: "presentation",
              title: H.text,
              className: "lw:overflow-hidden lw:pr-4 lw:text-[0.7rem] lw:leading-[28px] lw:font-medium lw:tracking-[0.06em] lw:text-ellipsis lw:whitespace-nowrap lw:uppercase lw:text-muted-foreground",
              style: { paddingLeft: F },
              children: H.text
            },
            ee
          ),
          ...j(H.subitems, ee, D + 1)
        ];
      const C = qe(H, t), I = H.path ? "a" : "div";
      return [
        /* @__PURE__ */ v(
          I,
          {
            role: "menuitem",
            tabIndex: -1,
            title: H.text,
            "aria-disabled": H.path ? void 0 : !0,
            "data-selected": C ? "true" : void 0,
            ...H.path ? { href: H.path } : {},
            onClick: (L) => {
              H.path && It(L) && (L.preventDefault(), n == null || n(H.path), u(!1));
            },
            className: E(
              "lw:mx-1 lw:my-[1px] lw:flex lw:min-h-8 lw:max-w-full lw:cursor-pointer lw:items-center lw:overflow-hidden lw:rounded-sm lw:pr-4 lw:text-sm lw:outline-none lw:select-none lw:[&_svg]:size-5",
              !C && "lw:hover:bg-accent lw:focus-visible:bg-selected",
              !H.path && "lw:pointer-events-none lw:opacity-40"
            ),
            style: {
              paddingLeft: F,
              color: C ? "#ffffff" : r ? es : o,
              backgroundColor: C ? R : void 0
            },
            children: [
              H.icon ? /* @__PURE__ */ l("span", { className: "lw:inline-flex lw:min-w-9 lw:shrink-0 lw:text-inherit", children: H.icon }) : null,
              /* @__PURE__ */ l("span", { className: "lw:min-w-0 lw:flex-auto lw:overflow-hidden lw:text-ellipsis lw:whitespace-nowrap", children: H.text })
            ]
          },
          ee
        )
      ];
    });
  }
}, Fi = ({
  link: e,
  activePath: t,
  onLinkClick: n,
  accentColor: o,
  isSecondary: r,
  railShowTitles: s
}) => {
  const i = !!(e.path && t === e.path), { className: a, style: u } = ts(
    r,
    o,
    i,
    s
  ), d = (f) => {
    f.stopPropagation(), !(e.path && !It(f)) && (f.preventDefault(), e.path && (n == null || n(e.path)));
  }, w = s ? /* @__PURE__ */ l(ns, { link: e }) : e.icon;
  return ls(
    e.path ? /* @__PURE__ */ l(
      "a",
      {
        href: e.path,
        "aria-label": e.text,
        onClick: d,
        className: a,
        style: u,
        children: w
      }
    ) : /* @__PURE__ */ l(
      "button",
      {
        type: "button",
        "aria-label": e.text,
        onClick: d,
        disabled: !0,
        className: a,
        style: u,
        children: w
      }
    ),
    e.text,
    s
  );
}, Bi = () => /* @__PURE__ */ l("div", { className: "lw:flex lw:w-full lw:justify-center", children: /* @__PURE__ */ l(an, { className: "lw:w-[60%]" }) }), zi = () => /* @__PURE__ */ l("div", { className: "lw:my-4 lw:flex lw:w-full lw:justify-center", children: /* @__PURE__ */ l(an, { className: "lw:w-[60%]" }) }), sr = (e, t) => e.map((n, o) => /* @__PURE__ */ v(c.Fragment, { children: [
  t(n, o),
  o < e.length - 1 ? /* @__PURE__ */ l(Bi, {}) : null
] }, o)), Hi = ({
  mainLinks: e,
  secondaryLinks: t = [],
  activePath: n,
  onLinkClick: o,
  accentColor: r = "#01584f",
  surfaceBackgroundColor: s,
  railShowTitles: i = !1
}) => {
  const a = (d, w) => At(d) ? /* @__PURE__ */ l(
    Pi,
    {
      link: d,
      activePath: n,
      onLinkClick: o,
      accentColor: r,
      isSecondary: w,
      surfaceBackgroundColor: s,
      railShowTitles: i
    }
  ) : /* @__PURE__ */ l(
    Fi,
    {
      link: d,
      activePath: n,
      onLinkClick: o,
      accentColor: r,
      isSecondary: w,
      railShowTitles: i
    }
  ), u = i ? "lw:gap-2.5" : "lw:gap-2";
  return /* @__PURE__ */ v(
    "div",
    {
      className: E(
        "lw:box-border lw:flex lw:w-full lw:grow lw:flex-col lw:items-center lw:justify-start lw:pt-4",
        u
      ),
      children: [
        sr(e, (d) => a(d, !1)),
        t.length > 0 ? /* @__PURE__ */ v(xe, { children: [
          /* @__PURE__ */ l(zi, {}),
          /* @__PURE__ */ l("div", { className: "lw:mt-auto lw:pb-4", children: /* @__PURE__ */ l(
            "div",
            {
              className: E(
                "lw:flex lw:flex-col lw:items-center",
                u
              ),
              children: sr(
                t,
                (d) => a(d, !0)
              )
            }
          ) })
        ] }) : null
      ]
    }
  );
}, Wi = Hi, Gi = Ot.Root, Ui = Ot.Trigger, Xi = "lw:relative lw:flex lw:min-h-8 lw:cursor-pointer lw:items-center lw:gap-2 lw:rounded-sm lw:px-2 lw:py-1 lw:text-sm lw:outline-none lw:select-none lw:focus:bg-accent lw:data-[highlighted]:bg-accent lw:data-[disabled]:pointer-events-none lw:data-[disabled]:opacity-50 lw:data-[variant=destructive]:text-destructive lw:[&_svg]:pointer-events-none lw:[&_svg]:shrink-0 lw:[&_svg:not([class*='size-'])]:size-4", Ki = "lw:z-[1400] lw:max-h-(--radix-dropdown-menu-content-available-height) lw:min-w-40 lw:overflow-x-hidden lw:overflow-y-auto lw:rounded-md lw:border lw:border-solid lw:border-border lw:bg-popover lw:p-1 lw:text-popover-foreground lw:shadow-popover lw:data-[state=open]:animate-in lw:data-[state=open]:fade-in-0 lw:data-[state=open]:zoom-in-95 lw:data-[state=closed]:animate-out lw:data-[state=closed]:fade-out-0 lw:data-[state=closed]:zoom-out-95", os = c.forwardRef(
  ({
    className: e,
    sideOffset: t = 4,
    align: n = "start",
    unstyled: o = !1,
    ...r
  }, s) => {
    const i = un();
    return /* @__PURE__ */ l(Ot.Portal, { children: /* @__PURE__ */ l(
      Ot.Content,
      {
        ref: s,
        ...i,
        "data-slot": "dropdown-menu-content",
        sideOffset: t,
        align: n,
        className: E(
          o ? "lw:z-[1400] lw:outline-none" : Ki,
          e
        ),
        ...r
      }
    ) });
  }
);
os.displayName = "DropdownMenuContent";
const en = c.forwardRef(({ className: e, variant: t = "default", ...n }, o) => /* @__PURE__ */ l(
  Ot.Item,
  {
    ref: o,
    "data-slot": "dropdown-menu-item",
    "data-variant": t,
    className: E(Xi, e),
    ...n
  }
));
en.displayName = "DropdownMenuItem";
const Hn = c.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ l(
  Ot.Separator,
  {
    ref: n,
    "data-slot": "dropdown-menu-separator",
    className: E("lw:-mx-1 lw:my-1 lw:h-px lw:bg-border", e),
    ...t
  }
));
Hn.displayName = "DropdownMenuSeparator";
const ji = (e) => e ? _r(e) : "USER", Yi = (e) => e.split(/\s+/).filter(Boolean).slice(0, 2).map((t) => t.charAt(0).toUpperCase()).join(""), ar = "lw:max-w-full lw:overflow-hidden lw:text-ellipsis lw:whitespace-nowrap", Hl = ({ count: e }) => e ? /* @__PURE__ */ l("span", { className: "lw:h-5 lw:min-w-[22px] lw:rounded-[10px] lw:bg-destructive-fill lw:px-1.5 lw:text-center lw:text-xs lw:leading-5 lw:font-semibold lw:text-white", children: e > 99 ? "99+" : e }) : null, so = ({ name: e, avatar: t, color: n, size: o = 36 }) => {
  const [r, s] = c.useState(!1);
  c.useEffect(() => s(!1), [t]);
  const i = !!t && !r;
  return /* @__PURE__ */ l(
    "span",
    {
      className: "lw:relative lw:inline-flex lw:shrink-0 lw:items-center lw:justify-center lw:overflow-hidden lw:rounded-full lw:leading-none lw:font-semibold lw:text-white lw:select-none",
      style: {
        width: o,
        height: o,
        fontSize: o * 0.36,
        backgroundColor: i ? void 0 : n
      },
      children: i ? /* @__PURE__ */ l(
        "img",
        {
          src: t,
          alt: e,
          onError: () => s(!0),
          className: "lw:size-full lw:object-cover"
        }
      ) : Yi(e)
    }
  );
}, rs = ({ name: e, role: t, avatar: n, avatarColor: o, showText: r }) => /* @__PURE__ */ v(xe, { children: [
  /* @__PURE__ */ l(so, { name: e, avatar: n, color: o }),
  r && /* @__PURE__ */ v("span", { className: "lw:flex lw:min-w-0 lw:grow lw:flex-col lw:items-start lw:text-left", children: [
    /* @__PURE__ */ l(
      "span",
      {
        className: E(
          ar,
          "lw:text-sm lw:leading-[1.43] lw:font-semibold"
        ),
        children: e
      }
    ),
    /* @__PURE__ */ l(
      "span",
      {
        className: E(
          ar,
          "lw:text-xs lw:leading-[1.66] lw:opacity-80"
        ),
        children: ji(t)
      }
    )
  ] })
] }), qi = {
  above: { side: "top", align: "start", sideOffset: 8 },
  "above-end": { side: "top", align: "end", sideOffset: 8 },
  beside: { side: "right", align: "end", sideOffset: 12 }
}, Dn = "lw:mx-1 lw:min-h-9 lw:gap-0 lw:rounded-md lw:px-4 lw:text-sm lw:[&_svg:not([class*='size-'])]:size-5", Mn = "lw:inline-flex lw:min-w-9 lw:shrink-0 lw:items-center lw:text-muted-foreground", Vi = ({
  anchorEl: e,
  onClose: t,
  placement: n,
  width: o,
  contentProps: r,
  openedByHover: s = !1,
  avatarColor: i,
  showNotifications: a,
  notificationCount: u,
  onNotificationsClick: d,
  userName: w = "User",
  userRole: f,
  userAvatar: g,
  menuItems: p = [],
  showSettings: m,
  onSettingsClick: _,
  showThemeToggler: S,
  theme: x,
  onThemeToggle: N,
  onLogout: R
}) => {
  const A = (k) => () => {
    t(), k == null || k();
  }, y = !!e, b = y ? e.getBoundingClientRect() : null, T = c.useRef(null);
  c.useEffect(() => {
    y && typeof document < "u" && (T.current = document.activeElement);
  }, [y]);
  const O = qi[n], j = (k, z) => {
    const D = x === k;
    return /* @__PURE__ */ l(
      "button",
      {
        type: "button",
        "aria-pressed": D,
        disabled: !N,
        onClick: () => !D && (N == null ? void 0 : N()),
        className: E(
          "lw:h-8 lw:flex-1 lw:cursor-pointer lw:rounded-md lw:text-sm lw:font-medium lw:outline-none lw:transition-colors lw:focus-visible:ring-2 lw:focus-visible:ring-ring lw:disabled:cursor-default lw:disabled:opacity-50",
          D ? "lw:bg-surface lw:text-foreground lw:shadow-[0_1px_3px_rgba(0,0,0,0.12),0_1px_1px_rgba(0,0,0,0.08)]" : "lw:text-muted-foreground lw:hover:text-foreground"
        ),
        children: z
      }
    );
  };
  return /* @__PURE__ */ v(xe, { children: [
    y && !s && typeof document < "u" ? Er(
      /* @__PURE__ */ l(
        "div",
        {
          "aria-hidden": "true",
          "data-slot": "menu-backdrop",
          className: "lw:fixed lw:inset-0 lw:z-[1399]"
        }
      ),
      document.body
    ) : null,
    /* @__PURE__ */ v(
      Gi,
      {
        open: y,
        onOpenChange: (k) => !k && t(),
        modal: !1,
        children: [
          /* @__PURE__ */ l(Ui, { asChild: !0, children: /* @__PURE__ */ l(
            "span",
            {
              "aria-hidden": "true",
              tabIndex: -1,
              className: "lw:pointer-events-none lw:fixed",
              style: {
                left: (b == null ? void 0 : b.left) ?? 0,
                top: (b == null ? void 0 : b.top) ?? 0,
                width: (b == null ? void 0 : b.width) ?? 0,
                height: (b == null ? void 0 : b.height) ?? 0
              }
            }
          ) }),
          /* @__PURE__ */ v(
            os,
            {
              ...r,
              side: O.side,
              align: O.align,
              sideOffset: O.sideOffset,
              collisionPadding: 8,
              onOpenAutoFocus: (k) => {
                s && k.preventDefault();
              },
              onCloseAutoFocus: (k) => {
                var z, D;
                k.preventDefault(), s || (D = (z = T.current) == null ? void 0 : z.focus) == null || D.call(z);
              },
              className: "lw:min-w-0 lw:rounded-[10px] lw:px-0 lw:py-1 lw:shadow-[0_8px_24px_rgba(0,0,0,0.12)]",
              style: {
                width: o ?? 240,
                maxWidth: "calc(100vw - 16px)"
              },
              children: [
                /* @__PURE__ */ l("div", { className: "lw:flex lw:flex-row lw:items-center lw:gap-2.5 lw:px-3 lw:py-2", children: /* @__PURE__ */ l(
                  rs,
                  {
                    name: w,
                    role: f,
                    avatar: g,
                    avatarColor: i,
                    showText: !0
                  }
                ) }),
                /* @__PURE__ */ l(Hn, { className: "lw:mx-0" }),
                a && /* @__PURE__ */ v(
                  en,
                  {
                    className: Dn,
                    onSelect: A(d),
                    children: [
                      /* @__PURE__ */ l("span", { className: Mn, children: /* @__PURE__ */ l(xr, {}) }),
                      /* @__PURE__ */ l("span", { className: "lw:flex-auto", children: "Notifications" }),
                      /* @__PURE__ */ l(Hl, { count: u })
                    ]
                  }
                ),
                p.map((k) => /* @__PURE__ */ v(
                  en,
                  {
                    className: Dn,
                    onSelect: A(k.onClick),
                    children: [
                      /* @__PURE__ */ l("span", { className: Mn, children: k.icon }),
                      /* @__PURE__ */ l("span", { className: "lw:flex-auto", children: k.label }),
                      /* @__PURE__ */ l(Hl, { count: k.badge })
                    ]
                  },
                  k.key
                )),
                m && /* @__PURE__ */ v(
                  en,
                  {
                    className: Dn,
                    onSelect: A(_),
                    children: [
                      /* @__PURE__ */ l("span", { className: Mn, children: /* @__PURE__ */ l(Hs, {}) }),
                      /* @__PURE__ */ l("span", { className: "lw:flex-auto", children: "Settings" })
                    ]
                  }
                ),
                S && /* @__PURE__ */ v(xe, { children: [
                  /* @__PURE__ */ l(Hn, { className: "lw:mx-0" }),
                  /* @__PURE__ */ v("div", { className: "lw:px-3 lw:py-2", children: [
                    /* @__PURE__ */ l("span", { className: "lw:mb-1.5 lw:block lw:text-xs lw:leading-[1.5] lw:font-normal lw:tracking-[0.08em] lw:text-muted-foreground lw:uppercase", children: "— Theme" }),
                    /* @__PURE__ */ v(
                      "div",
                      {
                        role: "group",
                        "aria-label": "Theme",
                        className: "lw:flex lw:gap-1 lw:rounded-lg lw:bg-accent lw:p-1",
                        children: [
                          j("light", "Light"),
                          j("dark", "Dark")
                        ]
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ l(Hn, { className: "lw:mx-0" }),
                /* @__PURE__ */ v(
                  en,
                  {
                    className: E(
                      Dn,
                      // The dark palette's error colors are too dim on the dark menu
                      x === "dark" ? "lw:text-[hsl(0,90%,65%)]" : "lw:text-destructive"
                    ),
                    onSelect: A(R),
                    children: [
                      /* @__PURE__ */ l("span", { className: E(Mn, "lw:text-inherit"), children: /* @__PURE__ */ l(vr, { className: "lw:size-5 lw:text-current" }) }),
                      /* @__PURE__ */ l("span", { className: "lw:flex-auto", children: "Log out" })
                    ]
                  }
                )
              ]
            }
          )
        ]
      }
    )
  ] });
}, ss = Vi, as = 64, Zi = 2, Vt = ({
  label: e,
  icon: t,
  onClick: n,
  active: o,
  color: r,
  activeColor: s,
  activeBackground: i,
  ariaLabel: a,
  haspopup: u,
  isPage: d = !1,
  href: w,
  testId: f
}) => {
  const g = E(
    "lw:flex lw:h-full lw:min-w-0 lw:flex-[1_1_0] lw:cursor-pointer lw:flex-col lw:items-center lw:justify-center lw:gap-0.5 lw:border-0 lw:bg-transparent lw:p-0 lw:no-underline lw:outline-none lw:select-none",
    "lw:focus-visible:outline-2 lw:focus-visible:outline-offset-[-4px] lw:focus-visible:outline-(--lw-item-active) lw:focus-visible:outline-solid"
  ), p = {
    color: o ? s : r,
    "--lw-item-active": s
  }, m = /* @__PURE__ */ v(xe, { children: [
    /* @__PURE__ */ l(
      "span",
      {
        className: "lw:flex lw:h-7 lw:min-w-12 lw:items-center lw:justify-center lw:rounded-[14px] lw:transition-colors lw:duration-150 lw:[&>svg]:size-6",
        style: {
          backgroundColor: o ? i : "transparent"
        },
        children: t
      }
    ),
    /* @__PURE__ */ l(
      "span",
      {
        className: E(
          "lw:text-[11px] lw:leading-[1.2] lw:text-inherit",
          o ? "lw:font-semibold" : "lw:font-medium"
        ),
        children: e
      }
    )
  ] }), _ = {
    onClick: n,
    "aria-label": a ?? e,
    "aria-haspopup": u,
    "aria-expanded": u ? o : void 0,
    "aria-current": d && o ? "page" : void 0,
    "data-testid": f,
    className: g,
    style: p
  };
  return w ? /* @__PURE__ */ l("a", { href: w, ..._, children: m }) : /* @__PURE__ */ l("button", { type: "button", ..._, children: m });
}, Ji = ({
  onMenuClick: e,
  menuOpen: t,
  onSearchClick: n,
  searchOpen: o,
  showAssistant: r,
  assistantLabel: s = "Nexa",
  onAssistantClick: i,
  assistantActive: a,
  showProfile: u,
  background: d,
  color: w,
  activeColor: f,
  activeBackground: g,
  pinnedLinks: p = [],
  activePath: m,
  onLinkClick: _,
  ...S
}) => {
  const x = p.filter((O) => O.path).slice(0, Zi), [N, R] = c.useState(
    null
  ), { userName: A = "User", userAvatar: y, avatarColor: b } = S, T = { color: w, activeColor: f, activeBackground: g };
  return /* @__PURE__ */ v(
    "nav",
    {
      "aria-label": "Mobile navigation",
      "data-testid": "mobile-bottom-nav",
      className: "lw:fixed lw:right-0 lw:bottom-0 lw:left-0 lw:z-[1199] lw:flex lw:items-stretch lw:border-t lw:border-solid lw:border-border lw:pb-[env(safe-area-inset-bottom,0px)]",
      style: {
        height: `calc(${as}px + env(safe-area-inset-bottom, 0px))`,
        backgroundColor: d
      },
      children: [
        e && /* @__PURE__ */ l(
          Vt,
          {
            label: "Menu",
            icon: /* @__PURE__ */ l(yr, {}),
            onClick: e,
            active: t,
            haspopup: "dialog",
            testId: "mobile-nav-menu",
            ...T
          }
        ),
        x.map((O) => /* @__PURE__ */ l(
          Vt,
          {
            label: O.text,
            icon: O.icon,
            href: O.path,
            onClick: (j) => {
              It(j) && (j.preventDefault(), _ == null || _(O.path));
            },
            active: at(O, m),
            isPage: !0,
            testId: `mobile-nav-link-${O.text}`,
            ...T
          },
          O.path
        )),
        r && /* @__PURE__ */ l(
          Vt,
          {
            label: s,
            ariaLabel: `Ask ${s}`,
            icon: /* @__PURE__ */ l(
              "span",
              {
                className: "lw:flex lw:h-7 lw:w-10 lw:items-center lw:justify-center lw:rounded-lg lw:border lw:border-solid lw:bg-[rgba(9,193,174,0.1)]",
                style: {
                  borderColor: a ? "#09C1AE" : "rgba(9, 193, 174, 0.45)"
                },
                children: /* @__PURE__ */ l(Qt, { size: 18 })
              }
            ),
            onClick: i,
            active: a,
            testId: "mobile-nav-nexa",
            ...T
          }
        ),
        n && /* @__PURE__ */ l(
          Vt,
          {
            label: "Search",
            icon: /* @__PURE__ */ l(Xl, {}),
            onClick: n,
            active: o,
            haspopup: "dialog",
            testId: "mobile-nav-search",
            ...T
          }
        ),
        u && /* @__PURE__ */ v(xe, { children: [
          /* @__PURE__ */ l(
            Vt,
            {
              label: "Account",
              ariaLabel: `Account menu for ${A}`,
              icon: /* @__PURE__ */ l(
                so,
                {
                  name: A,
                  avatar: y,
                  color: b,
                  size: 26
                }
              ),
              onClick: (O) => R(O.currentTarget),
              active: !!N,
              haspopup: "menu",
              testId: "mobile-nav-account",
              ...T
            }
          ),
          /* @__PURE__ */ l(
            ss,
            {
              anchorEl: N,
              onClose: () => R(null),
              placement: "above-end",
              width: 280,
              ...S
            }
          )
        ] })
      ]
    }
  );
}, Qi = Ji, Wl = Jt.Root, ec = {
  right: "lw:inset-y-0 lw:right-0 lw:h-full lw:border-l lw:data-[state=open]:slide-in-from-right lw:data-[state=closed]:slide-out-to-right",
  left: "lw:inset-y-0 lw:left-0 lw:h-full lw:border-r lw:data-[state=open]:slide-in-from-left lw:data-[state=closed]:slide-out-to-left",
  top: "lw:inset-x-0 lw:top-0 lw:h-auto lw:border-b lw:data-[state=open]:slide-in-from-top lw:data-[state=closed]:slide-out-to-top",
  bottom: "lw:inset-x-0 lw:bottom-0 lw:h-auto lw:border-t lw:data-[state=open]:slide-in-from-bottom lw:data-[state=closed]:slide-out-to-bottom"
}, Xn = c.forwardRef(
  ({
    className: e,
    children: t,
    side: n = "right",
    overlay: o = !0,
    overlayClassName: r,
    srTitle: s,
    ...i
  }, a) => {
    const u = un();
    return /* @__PURE__ */ v(Jt.Portal, { children: [
      o ? /* @__PURE__ */ l(
        Jt.Overlay,
        {
          ...u,
          "data-slot": "sheet-overlay",
          "data-invisible": o === "invisible" ? "true" : void 0,
          className: E(
            "lw:fixed lw:inset-0 lw:z-[1200] lw:data-[state=open]:animate-in lw:data-[state=open]:fade-in-0 lw:data-[state=closed]:animate-out lw:data-[state=closed]:fade-out-0",
            o === "invisible" ? "lw:bg-transparent" : "lw:bg-black/35",
            r
          )
        }
      ) : null,
      /* @__PURE__ */ v(
        Jt.Content,
        {
          ref: a,
          ...u,
          "data-slot": "sheet-content",
          "data-side": n,
          "aria-describedby": void 0,
          className: E(
            "lw:fixed lw:z-[1200] lw:flex lw:flex-col lw:border-solid lw:border-border lw:bg-popover lw:text-popover-foreground lw:shadow-popover lw:outline-none lw:transition lw:ease-in-out lw:data-[state=open]:animate-in lw:data-[state=open]:duration-200 lw:data-[state=closed]:animate-out lw:data-[state=closed]:duration-150",
            ec[n],
            e
          ),
          ...i,
          children: [
            s ? /* @__PURE__ */ l(Jt.Title, { className: "lw:sr-only", children: s }) : null,
            t
          ]
        }
      )
    ] });
  }
);
Xn.displayName = "SheetContent";
const tc = ({
  open: e,
  onClose: t,
  search: n
}) => /* @__PURE__ */ l(Wl, { open: e, onOpenChange: (o) => !o && t(), children: /* @__PURE__ */ l(
  Xn,
  {
    side: "top",
    "aria-label": "Search",
    srTitle: "Search",
    onOpenAutoFocus: (o) => {
      var s;
      const r = (s = o.currentTarget) == null ? void 0 : s.querySelector(
        'input, textarea, [contenteditable="true"]'
      );
      r && (o.preventDefault(), r.focus());
    },
    className: "lw:rounded-b-xl lw:border-b-0 lw:p-4 lw:pt-[calc(16px+env(safe-area-inset-top,0px))]",
    children: /* @__PURE__ */ v(
      "div",
      {
        "data-testid": "mobile-search-sheet",
        className: "lw:flex lw:flex-row lw:items-center lw:gap-2",
        children: [
          /* @__PURE__ */ l("div", { "data-lw-host": "", className: "lw:min-w-0 lw:flex-auto", children: n }),
          /* @__PURE__ */ l(
            Qn,
            {
              variant: "ghost-primary",
              onClick: t,
              className: "lw:shrink-0",
              children: "Cancel"
            }
          )
        ]
      }
    )
  }
) }), nc = tc, lc = ({
  height: e,
  onMenuClick: t,
  appName: n,
  logo: o,
  onBrandClick: r,
  brandMenuOpen: s,
  background: i,
  color: a,
  brandColor: u = a,
  endContent: d
}) => /* @__PURE__ */ l(
  "header",
  {
    className: "lw:fixed lw:top-0 lw:right-0 lw:left-0 lw:z-[1100] lw:flex lw:flex-col lw:border-b lw:border-solid lw:border-border",
    style: { height: e, background: i, color: a },
    children: /* @__PURE__ */ v(
      "div",
      {
        className: "lw:flex lw:items-center lw:gap-2 lw:px-2",
        style: { minHeight: e },
        children: [
          t && /* @__PURE__ */ l(
            Qn,
            {
              variant: "bare",
              size: "none",
              "aria-label": "Open navigation menu",
              onClick: t,
              className: "lw:size-10 lw:rounded-full lw:text-inherit lw:hover:bg-black/5 lw:dark:hover:bg-white/10 lw:[&_svg:not([class*=size-])]:size-6",
              style: { color: a },
              children: /* @__PURE__ */ l(yr, {})
            }
          ),
          /* @__PURE__ */ l(
            Gn,
            {
              title: n,
              appName: n,
              logo: o,
              onClick: r,
              menuOpen: s,
              color: u,
              testId: "mobile-brand"
            }
          ),
          d ? /* @__PURE__ */ l("div", { className: "lw:ml-auto lw:flex lw:items-center", children: d }) : null
        ]
      }
    )
  }
), oc = lc;
function is({
  count: e = 0,
  max: t = 99,
  dot: n = !1,
  showZero: o = !1,
  invisible: r,
  children: s,
  className: i,
  badgeClassName: a,
  badgeStyle: u,
  label: d
}) {
  const w = r ?? (!o && e <= 0);
  return /* @__PURE__ */ v(
    "span",
    {
      className: E(
        "lw:relative lw:inline-flex lw:shrink-0 lw:align-middle",
        i
      ),
      children: [
        s,
        /* @__PURE__ */ l(
          "span",
          {
            "data-slot": "badge",
            "data-dot": n ? "true" : void 0,
            "data-invisible": w ? "true" : "false",
            "aria-hidden": d ? void 0 : !0,
            "aria-label": d,
            className: E(
              "lw:pointer-events-none lw:absolute lw:top-0 lw:right-0 lw:z-[1] lw:flex lw:translate-x-1/2 lw:-translate-y-1/2 lw:items-center lw:justify-center lw:rounded-full lw:bg-destructive-fill lw:font-semibold lw:text-white lw:transition-transform lw:duration-200",
              n ? "lw:size-2" : "lw:h-5 lw:min-w-5 lw:px-1.5 lw:text-[0.75rem] lw:leading-none",
              w && "lw:scale-0",
              a
            ),
            style: u,
            children: n ? null : e > t ? `${t}+` : e
          }
        )
      ]
    }
  );
}
const cs = c.createContext(void 0), rc = ({
  count: e,
  onClick: t,
  triggerProps: n,
  active: o,
  color: r,
  hoverColor: s,
  tooltipPlacement: i,
  testId: a
}) => {
  const u = no(), d = c.useContext(cs), w = c.useContext(wn), f = e ? `Notifications, ${e} unread` : "Notifications";
  return /* @__PURE__ */ l(
    Ze,
    {
      title: f,
      side: i,
      arrow: !0,
      ...u,
      disabled: o,
      children: /* @__PURE__ */ l(
        "button",
        {
          type: "button",
          onClick: t,
          ...n,
          "aria-label": f,
          "data-testid": a,
          className: E(
            "lw:inline-flex lw:shrink-0 lw:cursor-pointer lw:items-center lw:justify-center lw:rounded-lg lw:outline-none lw:transition-colors lw:hover:bg-(--lw-hover) lw:focus-visible:outline-2 lw:focus-visible:outline-solid lw:focus-visible:outline-(--lw-fg) lw:[&_svg]:size-6",
            !w && "lw:p-2"
          ),
          style: {
            color: r,
            "--lw-fg": r,
            "--lw-hover": s,
            ...w ? {
              width: Te,
              height: Te
            } : {}
          },
          children: /* @__PURE__ */ l(
            is,
            {
              count: e,
              max: 99,
              badgeClassName: "lw:h-4 lw:min-w-4 lw:px-1 lw:text-[10px]",
              children: d ?? /* @__PURE__ */ l(xr, {})
            }
          )
        }
      )
    }
  );
}, ao = rc, ir = 14, sc = 18, ac = "blur(12px) saturate(180%) brightness(1.04)", ic = (() => {
  var t;
  if (typeof navigator > "u")
    return !1;
  const e = (t = navigator.userAgentData) == null ? void 0 : t.brands;
  return !!(e != null && e.some(({ brand: n }) => /Chromium/.test(n)));
})(), cc = (e, t, n) => {
  const o = Math.min(0.45, n / e), r = Math.min(0.45, n / t), s = `<svg xmlns="http://www.w3.org/2000/svg" width="${e}" height="${t}"><defs><linearGradient id="x" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#ff0000"/><stop offset="${o}" stop-color="#800000"/><stop offset="${1 - o}" stop-color="#800000"/><stop offset="1" stop-color="#000000"/></linearGradient><linearGradient id="y" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#00ff00"/><stop offset="${r}" stop-color="#008000"/><stop offset="${1 - r}" stop-color="#008000"/><stop offset="1" stop-color="#000000"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#x)"/><rect width="100%" height="100%" fill="url(#y)" style="mix-blend-mode:screen"/></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(s)}`;
}, dc = 140, cr = 0.22, uc = 0.14, wc = (e, t, n) => {
  const o = c.useRef(n);
  o.current = n, c.useEffect(() => {
    if (!t || typeof document > "u" || typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-transparency: reduce)").matches)
      return;
    const r = { x: 0, y: 0, i: 0 }, s = { x: 0, y: 0, i: 0 };
    let i = 0;
    const a = () => {
      var p;
      const g = e.current;
      g && (g.style.setProperty("--lx", `${s.x.toFixed(1)}px`), g.style.setProperty("--ly", `${s.y.toFixed(1)}px`), g.style.setProperty("--li", s.i.toFixed(3)), (p = o.current) == null || p.call(o, s.x, s.y, s.i));
    }, u = () => {
      s.x += (r.x - s.x) * cr, s.y += (r.y - s.y) * cr, s.i += (r.i - s.i) * uc;
      const g = Math.abs(r.x - s.x) < 0.3 && Math.abs(r.y - s.y) < 0.3 && Math.abs(r.i - s.i) < 3e-3;
      g && (s.x = r.x, s.y = r.y, s.i = r.i), a(), i = g ? 0 : requestAnimationFrame(u);
    }, d = () => {
      i || (i = requestAnimationFrame(u));
    }, w = (g) => {
      const p = e.current;
      if (g.pointerType === "touch" || !p)
        return;
      const m = p.getBoundingClientRect();
      if (!m.width || !m.height)
        return;
      r.x = (g.clientX - m.left) * p.offsetWidth / m.width, r.y = (g.clientY - m.top) * p.offsetHeight / m.height;
      const _ = Math.max(
        m.left - g.clientX,
        0,
        g.clientX - m.right
      ), S = Math.max(
        m.top - g.clientY,
        0,
        g.clientY - m.bottom
      );
      r.i = Math.max(0, 1 - Math.hypot(_, S) / dc), s.i < 0.01 && (s.x = r.x, s.y = r.y), d();
    }, f = () => {
      r.i = 0, d();
    };
    return document.addEventListener("pointermove", w, { passive: !0 }), document.documentElement.addEventListener("mouseleave", f), () => {
      cancelAnimationFrame(i), document.removeEventListener("pointermove", w), document.documentElement.removeEventListener("mouseleave", f);
    };
  }, [e, t]);
}, ds = c.forwardRef(
  ({
    isDark: e,
    solid: t,
    className: n,
    style: o,
    "data-testid": r,
    refract: s = !0,
    light: i = !0,
    onLight: a
  }, u) => {
    const d = c.useRef(null), w = s && Dl;
    wc(d, i && Dl, a);
    const f = qn(), g = `lumora-glass-${c.useId().replace(/[^a-zA-Z0-9-]/g, "")}`, [p, m] = c.useState(null), _ = c.useRef(null), S = c.useCallback(
      (A) => {
        var b;
        if (d.current = A, typeof u == "function" ? u(A) : u && (u.current = A), (b = _.current) == null || b.disconnect(), _.current = null, !A || !w || !ic || typeof ResizeObserver > "u")
          return;
        const y = () => {
          const T = A.offsetWidth, O = A.offsetHeight;
          m(
            (j) => (j == null ? void 0 : j.width) === T && j.height === O ? j : T && O ? { width: T, height: O } : null
          );
        };
        _.current = new ResizeObserver(y), _.current.observe(A), y();
      },
      [u, w]
    ), x = c.useMemo(
      () => p ? cc(p.width, p.height, ir) : null,
      [p]
    ), N = w && !!(x && p), R = ra(e, t, f);
    return /* @__PURE__ */ v(xe, { children: [
      N ? /* @__PURE__ */ l(
        "svg",
        {
          "aria-hidden": !0,
          width: "0",
          height: "0",
          style: { position: "absolute", pointerEvents: "none" },
          children: /* @__PURE__ */ v(
            "filter",
            {
              id: g,
              x: "0",
              y: "0",
              width: p.width,
              height: p.height,
              filterUnits: "userSpaceOnUse",
              primitiveUnits: "userSpaceOnUse",
              colorInterpolationFilters: "sRGB",
              children: [
                /* @__PURE__ */ l(
                  "feImage",
                  {
                    href: x,
                    x: "0",
                    y: "0",
                    width: p.width,
                    height: p.height,
                    preserveAspectRatio: "none",
                    result: "map"
                  }
                ),
                /* @__PURE__ */ l(
                  "feGaussianBlur",
                  {
                    in: "map",
                    stdDeviation: ir / 3,
                    result: "softMap"
                  }
                ),
                /* @__PURE__ */ l(
                  "feDisplacementMap",
                  {
                    in: "SourceGraphic",
                    in2: "softMap",
                    scale: sc,
                    xChannelSelector: "R",
                    yChannelSelector: "G"
                  }
                )
              ]
            }
          )
        }
      ) : null,
      /* @__PURE__ */ l(
        "div",
        {
          ref: S,
          "aria-hidden": !0,
          "data-testid": r,
          "data-refract": N ? "true" : void 0,
          className: E(
            R.className,
            N && "lw:reduce-transparency:[backdrop-filter:none]! lw:reduce-transparency:[-webkit-backdrop-filter:none]!",
            n
          ),
          style: {
            ...R.style,
            ...N ? {
              backdropFilter: `url(#${g}) ${ac}`
            } : {},
            ...o
          }
        }
      )
    ] });
  }
);
ds.displayName = "GlassLayer";
const el = ds, fc = '[role="menuitem"]:not([aria-disabled="true"])', us = (e) => Array.from(e.querySelectorAll(fc)), ws = (e) => {
  if (!e)
    return !1;
  const t = e.querySelector(
    '[role="menuitem"][data-selected="true"]'
  ) ?? us(e)[0];
  return t == null || t.focus(), !!t;
}, io = c.forwardRef(({ className: e, onKeyDown: t, ...n }, o) => /* @__PURE__ */ l(
  "ul",
  {
    ref: o,
    role: "menu",
    className: E(
      "lw:relative lw:m-0 lw:list-none lw:outline-none",
      e
    ),
    onKeyDown: (r) => {
      if (t == null || t(r), r.defaultPrevented)
        return;
      const s = us(r.currentTarget);
      if (!s.length)
        return;
      const i = s.indexOf(document.activeElement);
      let a = null;
      switch (r.key) {
        case "ArrowDown":
          a = i < 0 ? 0 : (i + 1) % s.length;
          break;
        case "ArrowUp":
          a = i < 0 ? s.length - 1 : (i - 1 + s.length) % s.length;
          break;
        case "Home":
          a = 0;
          break;
        case "End":
          a = s.length - 1;
          break;
        default:
          return;
      }
      r.preventDefault(), s[a].focus();
    },
    ...n
  }
));
io.displayName = "ShellMenuList";
const Kn = c.forwardRef(({ className: e, onKeyDown: t, selected: n, ...o }, r) => /* @__PURE__ */ l(
  "li",
  {
    ref: r,
    role: "menuitem",
    tabIndex: -1,
    "data-selected": n ? "true" : void 0,
    className: E(
      "lw:relative lw:flex lw:cursor-pointer lw:items-center lw:outline-none lw:select-none lw:transition-colors",
      e
    ),
    onKeyDown: (s) => {
      t == null || t(s), !s.defaultPrevented && (s.key === "Enter" || s.key === " ") && (s.preventDefault(), s.currentTarget.click());
    },
    ...o
  }
));
Kn.displayName = "ShellMenuItem";
const mc = ({
  className: e
}) => /* @__PURE__ */ l(
  "li",
  {
    role: "separator",
    className: E("lw:my-1 lw:h-px lw:list-none lw:bg-border", e)
  }
), pc = 150, hc = ({
  open: e,
  onOpen: t,
  onClose: n
}) => {
  const o = c.useRef(void 0), r = c.useRef(null), [s, i] = c.useState(!1), [a, u] = c.useState(!1), [d, w] = c.useState(e);
  e !== d && (w(e), e && (u(s), i(!1)));
  const f = c.useRef({ open: e, openedByHover: a, onOpen: t, onClose: n });
  f.current = { open: e, openedByHover: a, onOpen: t, onClose: n };
  const g = () => {
    clearTimeout(o.current), o.current = void 0;
  }, p = c.useRef(!1), m = c.useRef(!1), _ = c.useRef(void 0), S = () => {
    m.current = !1, _.current && (document.removeEventListener("pointermove", _.current), _.current = void 0);
  }, x = (b) => {
    const T = r.current, O = T == null ? void 0 : T.getBoundingClientRect();
    return b.target instanceof Node && !!(T != null && T.contains(b.target)) || !!O && b.clientX >= O.left && b.clientX <= O.right && b.clientY >= O.top && b.clientY <= O.bottom;
  }, N = () => {
    S(), m.current = !0, _.current = (b) => {
      b.pointerType === "mouse" && !x(b) && S();
    }, document.addEventListener("pointermove", _.current);
  };
  c.useEffect(
    () => () => {
      g(), e && !p.current && N(), p.current = !1;
    },
    [e]
  ), c.useEffect(() => S, []);
  const R = (b) => {
    b.pointerType === "mouse" && (g(), f.current.open ? f.current.openedByHover && (o.current = setTimeout(() => {
      p.current = !0, f.current.onClose();
    }, qr)) : i(!1));
  };
  return { triggerProps: {
    onPointerEnter: (b) => {
      if (b.pointerType !== "mouse" || (g(), r.current = b.currentTarget, f.current.open || m.current))
        return;
      const T = b.currentTarget;
      o.current = setTimeout(() => {
        f.current.open || (i(!0), f.current.onOpen(T));
      }, pc);
    },
    onPointerLeave: R,
    // The click that follows opens it as a hover would, so leaving closes it
    onPointerDown: (b) => {
      b.pointerType === "mouse" && (g(), r.current = b.currentTarget, f.current.open || i(!0));
    }
  }, contentProps: {
    onPointerEnter: (b) => {
      b.pointerType === "mouse" && g();
    },
    onPointerLeave: R,
    onInteractOutside: (b) => {
      var T;
      b.target instanceof Node && ((T = r.current) != null && T.contains(b.target)) && b.preventDefault();
    }
  }, openedByHover: a };
}, tl = hc, dr = $e(zr), ur = $e(Jn), gc = 240, bc = 8, fs = '[data-rail-surface], [data-testid="sidebar-hover-panel"], aside', ms = (e) => {
  const t = e.getBoundingClientRect(), n = e.closest(fs);
  if (!n)
    return t;
  const o = n.getBoundingClientRect().right + bc;
  return new DOMRect(o, t.top, 0, t.height);
}, xc = "lw:overflow-hidden lw:rounded-xl lw:border lw:border-solid lw:border-border lw:bg-popover lw:text-popover-foreground lw:shadow-[0_8px_24px_rgba(0,0,0,0.12)]", vc = ({
  anchorEl: e,
  onClose: t,
  platforms: n,
  currentKey: o,
  onSelect: r,
  accentColor: s,
  glass: i = !1,
  contentProps: a,
  openedByHover: u = !1
}) => {
  const d = Je(), w = !!e, f = !!(e != null && e.closest(fs)), g = ql(d ? "hsl(220, 30%, 7%)" : "#ffffff"), p = c.useRef(null), m = c.useMemo(
    () => ({
      current: e && {
        // Lets floating-ui follow the anchor's scroll parents and resizes
        contextElement: e,
        getBoundingClientRect: () => ms(e)
      }
    }),
    [e]
  ), _ = lo({
    enabled: i,
    isDark: d,
    selector: '[role="menuitem"]:not([aria-disabled="true"])',
    radius: ot
  }), S = /* @__PURE__ */ l(
    io,
    {
      ref: p,
      "aria-label": "Switch platform",
      "data-testid": "platform-menu-list",
      className: "lw:p-1",
      children: n.map((x) => {
        const N = x.key === o, R = x.accentColor ?? s;
        return /* @__PURE__ */ v(
          Kn,
          {
            selected: N,
            "aria-disabled": x.disabled || void 0,
            onClick: x.disabled ? void 0 : () => r(x),
            "data-testid": `platform-item-${x.key}`,
            className: E(
              // Compact: 14px name over a 12px description.
              "lw:px-3 lw:py-1.5",
              x.disabled && "lw:cursor-default lw:opacity-55",
              i ? (
                // Glass: the tick marks the current platform and
                // the lens is the only hover fill
                "lw:rounded-md"
              ) : "lw:rounded-lg lw:not-aria-disabled:hover:bg-accent lw:focus-visible:bg-accent lw:data-[selected=true]:bg-selected"
            ),
            children: [
              /* @__PURE__ */ l("span", { className: "lw:flex lw:min-w-6 lw:shrink-0 lw:items-center", children: /* @__PURE__ */ l(
                "span",
                {
                  "aria-hidden": !0,
                  className: "lw:block lw:size-2.5 lw:rounded-full",
                  style: {
                    backgroundColor: R,
                    boxShadow: i ? `0 0 0 3px ${d ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.7)"}` : "none"
                  }
                }
              ) }),
              /* @__PURE__ */ v("span", { className: "lw:min-w-0 lw:flex-auto", children: [
                /* @__PURE__ */ l("span", { className: "lw:block lw:text-sm lw:leading-5 lw:font-semibold lw:text-foreground", children: x.name }),
                x.description ? /* @__PURE__ */ l("span", { className: "lw:block lw:text-xs lw:leading-[18px] lw:text-muted-foreground", children: x.description }) : null
              ] }),
              N ? /* @__PURE__ */ l(
                Ws,
                {
                  "data-testid": "platform-current",
                  className: "lw:ml-3 lw:size-[18px] lw:shrink-0",
                  style: { color: R }
                }
              ) : null
            ]
          },
          x.key
        );
      })
    }
  );
  return /* @__PURE__ */ v(
    fn,
    {
      open: w,
      onOpenChange: (x) => {
        x || t();
      },
      modal: !u,
      children: [
        /* @__PURE__ */ l(
          mn,
          {
            virtualRef: m
          }
        ),
        /* @__PURE__ */ l(
          kt,
          {
            unstyled: !0,
            side: f ? "right" : "bottom",
            align: "start",
            sideOffset: f ? 0 : 8,
            collisionPadding: 16,
            ...a,
            onClick: (x) => x.stopPropagation(),
            onInteractOutside: (x) => {
              a == null || a.onInteractOutside(x), x.target instanceof Node && (e != null && e.contains(x.target)) && x.preventDefault();
            },
            onOpenAutoFocus: (x) => {
              x.preventDefault(), u || ws(p.current);
            },
            onCloseAutoFocus: (x) => {
              var N;
              x.preventDefault(), u || (N = e == null ? void 0 : e.focus) == null || N.call(e);
            },
            className: "lw:max-w-[calc(100vw-32px)]",
            children: /* @__PURE__ */ l(
              "div",
              {
                "data-testid": "platform-menu",
                "data-glass": i ? "true" : void 0,
                className: i ? "lw:relative lw:rounded-md" : xc,
                style: { minWidth: gc },
                children: i ? /* @__PURE__ */ v(xe, { children: [
                  /* @__PURE__ */ l(
                    el,
                    {
                      isDark: d,
                      solid: g,
                      className: E(
                        "lw:absolute lw:inset-0 lw:origin-top-left lw:rounded-[inherit]",
                        Ie
                      ),
                      style: {
                        animation: `${Zl} ${dr.duration}ms ${dr.easing} both`
                      }
                    }
                  ),
                  /* @__PURE__ */ v(
                    "div",
                    {
                      ..._.containerProps,
                      className: E(
                        "lw:relative lw:overflow-hidden lw:rounded-[inherit]",
                        Ie
                      ),
                      style: {
                        animation: `${Jl} ${ur.duration}ms ${ur.easing} 70ms both`
                      },
                      children: [
                        _.lens,
                        S
                      ]
                    }
                  )
                ] }) : S
              }
            )
          }
        )
      ]
    }
  );
}, yc = ({ children: e, anchorEl: t, onOpen: n, hoverOpen: o = !1, ...r }) => {
  const s = c.useRef(null), i = !!(t && s.current && t.contains(s.current)), a = tl({
    open: i,
    // The brand button anchors the menu, as a click on it does
    onOpen: (u) => n(u.closest("button") ?? u),
    onClose: r.onClose
  });
  return /* @__PURE__ */ v(
    "span",
    {
      ref: s,
      ...o ? a.triggerProps : {},
      "data-testid": "platform-switcher-logo",
      className: "lw:relative lw:inline-flex lw:items-center lw:justify-center lw:p-1.5 lw:after:absolute lw:after:right-px lw:after:bottom-px lw:after:border-solid lw:after:[border-width:0_0_5px_5px] lw:after:[border-color:transparent_transparent_currentColor_transparent] lw:after:opacity-55 lw:after:content-['']",
      children: [
        e,
        /* @__PURE__ */ l(
          vc,
          {
            ...r,
            anchorEl: i ? t : null,
            contentProps: a.contentProps,
            openedByHover: a.openedByHover
          }
        )
      ]
    }
  );
}, Gl = "lw:outline-none lw:focus:outline-none", Ec = "lw:flex lw:flex-col lw:overflow-hidden lw:rounded-xl lw:border lw:border-solid lw:border-border lw:bg-popover lw:text-popover-foreground lw:shadow-[0_8px_24px_rgba(0,0,0,0.12)]", wr = $e(zr), fr = $e(Jn), Nc = '[role="menuitem"], button[data-testid="account-menu-header"], [data-testid="menu-item-theme"]', Sc = ({ mode: e, onToggle: t, accentColor: n, tint: o, glass: r = !1 }) => {
  const s = Je(), i = qn(), a = c.useRef(null), u = c.useRef(null), d = (g) => {
    var p;
    g !== e && (t == null || t()), (p = (g === "light" ? a : u).current) == null || p.focus();
  }, w = (g) => {
    if (!(g.key === "Tab" || g.key === "Escape"))
      switch (g.stopPropagation(), g.key) {
        case "ArrowLeft":
        case "ArrowRight":
        case "ArrowUp":
        case "ArrowDown":
          g.preventDefault(), d(e === "light" ? "dark" : "light");
          break;
        case "Home":
          g.preventDefault(), d("light");
          break;
        case "End":
          g.preventDefault(), d("dark");
          break;
      }
  }, f = (g, p, m, _) => {
    const S = e === g;
    return /* @__PURE__ */ l(
      "button",
      {
        type: "button",
        ref: _,
        role: "radio",
        "aria-checked": S,
        "aria-label": p,
        tabIndex: S ? 0 : -1,
        onClick: () => d(g),
        "data-testid": `theme-segment-${g}`,
        className: E(
          "lw:inline-flex lw:h-6 lw:w-8 lw:cursor-pointer lw:items-center lw:justify-center lw:transition-[background-color,color,box-shadow,transform] lw:duration-150 lw:ease-out lw:focus-visible:shadow-[0_0_0_2px_var(--lw-seg-ring)]",
          r ? "lw:rounded-md" : "lw:rounded-full",
          !S && "lw:text-muted-foreground lw:hover:text-foreground",
          // On glass each mode answers the pointer itself, so the
          // row's lens is not the only thing that moves
          r && "lw:hover:scale-[1.06] lw:active:scale-[0.94]",
          r && !S && (s ? "lw:hover:bg-white/12" : "lw:hover:bg-white/75"),
          Gl
        ),
        style: {
          "--lw-seg-ring": ct(n, 0.6),
          // White on dark: the accent is too dim against a dark surface
          ...S ? {
            color: s ? "#ffffff" : n,
            backgroundColor: o,
            ...r ? Or(s, i) : {}
          } : {}
        },
        children: /* @__PURE__ */ l(m, { className: "lw:size-4" })
      }
    );
  };
  return /* @__PURE__ */ v(
    "div",
    {
      role: "radiogroup",
      "aria-label": "Theme",
      "data-testid": "theme-segments",
      onKeyDown: w,
      className: E(
        "lw:flex lw:shrink-0 lw:flex-row lw:gap-0.5 lw:bg-selected lw:p-[3px]",
        r ? "lw:rounded-md" : "lw:rounded-full"
      ),
      children: [
        f("light", "Light", Us, a),
        f("dark", "Dark", Xs, u)
      ]
    }
  );
}, _c = 80, Rc = ({
  open: e,
  anchorEl: t,
  onClose: n,
  width: o,
  renderAvatar: r,
  userName: s,
  userEmail: i,
  roleLabel: a,
  accentColor: u,
  tint: d,
  showThemeToggler: w,
  theme: f,
  onThemeToggle: g,
  onProfileClick: p,
  onAiUsageClick: m,
  aiUsageCaption: _,
  userStatus: S,
  onLinkClick: x,
  menuItems: N = [],
  onLogout: R,
  glass: A = !1,
  contentProps: y,
  openedByHover: b = !1
}) => {
  const T = Je(), O = ql(T ? "hsl(220, 30%, 7%)" : "#ffffff"), j = c.useRef(null), k = c.useMemo(
    () => ({
      current: t && {
        contextElement: t,
        getBoundingClientRect: () => ms(t)
      }
    }),
    [t]
  ), z = lo({
    enabled: A,
    isDark: T,
    selector: Nc,
    radius: ot
  }), D = (W) => {
    n(), W == null || W();
  }, H = (W) => {
    n(), W.onClick ? W.onClick() : W.path && (x == null || x(W.path));
  }, ee = E(
    "lw:min-h-8 lw:gap-1 lw:px-3 lw:py-1.5 lw:text-sm lw:leading-5",
    A ? "lw:rounded-md" : "lw:rounded-lg lw:hover:bg-(--lw-menu-tint) lw:focus-visible:bg-(--lw-menu-tint)"
  ), F = "lw:flex lw:min-w-8 lw:shrink-0 lw:items-center lw:[&_svg]:size-5", C = E(
    "lw:cursor-pointer lw:rounded-sm lw:text-xs lw:leading-[18px] lw:font-semibold lw:tracking-[0.02em] lw:hover:underline lw:hover:underline-offset-2 lw:focus-visible:shadow-[0_0_0_2px_var(--lw-link-ring)]",
    Gl
  ), I = T ? "#ffffff" : u, L = /* @__PURE__ */ l("span", { "aria-hidden": !0, className: "lw:shrink-0 lw:text-xs lw:text-faint", children: "·" }), J = m ? /* @__PURE__ */ v(
    "div",
    {
      "data-testid": "account-menu-links",
      className: "lw:mt-0.5 lw:flex lw:min-w-0 lw:flex-row lw:items-center lw:gap-1.5 lw:whitespace-nowrap",
      children: [
        p ? /* @__PURE__ */ v(xe, { children: [
          /* @__PURE__ */ l(
            "button",
            {
              type: "button",
              onClick: () => D(p),
              "data-testid": "account-menu-view-profile",
              className: E(C, "lw:shrink-0"),
              style: { color: I },
              children: "View profile"
            }
          ),
          L
        ] }) : null,
        /* @__PURE__ */ l(
          "button",
          {
            type: "button",
            onClick: () => D(m),
            "data-testid": "account-menu-ai-usage",
            className: E(C, "lw:shrink-0"),
            style: { color: I },
            children: "My AI usage"
          }
        ),
        _ ? /* @__PURE__ */ v(xe, { children: [
          L,
          /* @__PURE__ */ l(
            "span",
            {
              "data-testid": "account-menu-ai-usage-caption",
              className: "lw:min-w-0 lw:truncate lw:text-xs lw:leading-[18px] lw:text-faint",
              children: _
            }
          )
        ] }) : null
      ]
    }
  ) : null, X = /* @__PURE__ */ v("div", { className: "lw:flex lw:flex-row lw:items-center lw:gap-2.5 lw:p-3", children: [
    r(36),
    /* @__PURE__ */ v("div", { className: "lw:min-w-0 lw:flex-1", children: [
      /* @__PURE__ */ l("p", { className: "lw:truncate lw:text-sm lw:leading-5 lw:font-semibold lw:text-foreground", children: s }),
      i ? /* @__PURE__ */ l(
        "p",
        {
          "data-testid": "account-menu-email",
          className: "lw:truncate lw:text-xs lw:leading-[18px] lw:text-muted-foreground",
          children: i
        }
      ) : null,
      a || S ? /* @__PURE__ */ v("div", { className: "lw:flex lw:min-w-0 lw:flex-row lw:flex-wrap lw:items-center lw:gap-x-1.5 lw:gap-y-0.5", children: [
        a ? /* @__PURE__ */ l(
          "span",
          {
            "data-role": !0,
            "data-testid": "account-menu-role",
            className: "lw:block lw:min-w-0 lw:truncate lw:text-xs lw:leading-[1.66] lw:tracking-[0.02em] lw:text-muted-foreground",
            children: a
          }
        ) : null,
        S ? (
          // Nexa's out-of-office notice colours (contrast-checked there), with its values as fallbacks
          /* @__PURE__ */ l(
            "span",
            {
              "data-testid": "account-menu-status",
              className: "lw:block lw:max-w-full lw:truncate lw:rounded-sm lw:px-1.5 lw:text-xs lw:leading-[18px] lw:font-semibold lw:bg-[var(--ooo-notice-bg,#fef3c7)] lw:text-[var(--ooo-notice-fg,#92400e)] lw:dark:bg-[var(--ooo-notice-bg,#3d2f12)] lw:dark:text-[var(--ooo-notice-fg,#fbbf24)]",
              children: S
            }
          )
        ) : null
      ] }) : null,
      J,
      p && !m ? /* @__PURE__ */ l(
        "span",
        {
          "data-hint": !0,
          "data-testid": "account-menu-view-profile",
          className: "lw:truncate lw:text-xs lw:leading-[1.66] lw:font-semibold lw:tracking-[0.02em] lw:underline lw:underline-offset-2",
          style: { color: I },
          children: "View profile"
        }
      ) : null
    ] })
  ] });
  return /* @__PURE__ */ v(
    fn,
    {
      open: e && !!t,
      onOpenChange: (W) => {
        W || n();
      },
      modal: !b,
      children: [
        /* @__PURE__ */ l(
          mn,
          {
            virtualRef: k
          }
        ),
        /* @__PURE__ */ l(
          kt,
          {
            ...y,
            unstyled: !0,
            side: "right",
            align: "end",
            sideOffset: 0,
            collisionPadding: 16,
            onOpenAutoFocus: (W) => {
              W.preventDefault(), b || ws(j.current);
            },
            onCloseAutoFocus: (W) => {
              var ie;
              W.preventDefault(), b || (ie = t == null ? void 0 : t.focus) == null || ie.call(t);
            },
            className: "lw:max-w-[calc(100vw-32px)]",
            children: /* @__PURE__ */ v(
              "div",
              {
                "data-testid": "account-menu",
                "data-glass": A ? "true" : void 0,
                className: E(
                  A ? (
                    // The rows give up their own hover fill: one drop of
                    // glass (the lens) glides behind whichever is hovered
                    "lw:relative lw:rounded-md"
                  ) : Ec
                ),
                style: {
                  // With a cost beside "My AI usage" the card grows to fit that line
                  // (up to CAPTION_EXTRA_PX wider); otherwise it is the sidebar's width.
                  width: _ ? "max-content" : o,
                  minWidth: o,
                  maxWidth: _ ? o + _c : o,
                  "--lw-menu-tint": d,
                  "--lw-link-ring": ct(u, 0.6)
                },
                children: [
                  A ? /* @__PURE__ */ l(
                    el,
                    {
                      isDark: T,
                      solid: O,
                      className: E(
                        "lw:absolute lw:inset-0 lw:origin-bottom-left lw:rounded-[inherit]",
                        Ie
                      ),
                      style: {
                        animation: `${Zl} ${wr.duration}ms ${wr.easing} both`
                      }
                    }
                  ) : null,
                  /* @__PURE__ */ v(
                    "div",
                    {
                      ...z.containerProps,
                      className: A ? E(
                        "lw:relative lw:flex lw:flex-col lw:overflow-hidden lw:rounded-[inherit]",
                        Ie
                      ) : "lw:contents",
                      style: A ? {
                        animation: `${Jl} ${fr.duration}ms ${fr.easing} 70ms both`
                      } : void 0,
                      children: [
                        z.lens,
                        p && !m ? /* @__PURE__ */ l(
                          "button",
                          {
                            type: "button",
                            onClick: () => D(p),
                            "data-testid": "account-menu-header",
                            className: E(
                              "lw:group lw:relative lw:block lw:w-full lw:cursor-pointer lw:text-left lw:transition-colors lw:duration-150 lw:[&_[data-hint]]:hidden lw:hover:[&_[data-hint]]:block lw:hover:[&_[data-role]]:hidden lw:focus-visible:[&_[data-hint]]:block lw:focus-visible:[&_[data-role]]:hidden",
                              !A && "lw:hover:bg-(--lw-menu-tint) lw:focus-visible:bg-(--lw-menu-tint)",
                              Gl
                            ),
                            children: X
                          }
                        ) : /* @__PURE__ */ l(
                          "div",
                          {
                            "data-testid": "account-menu-header",
                            className: "lw:relative",
                            children: X
                          }
                        ),
                        /* @__PURE__ */ l(an, { className: "lw:relative" }),
                        w ? /* @__PURE__ */ v(
                          "div",
                          {
                            "data-testid": "menu-item-theme",
                            className: E(
                              ee,
                              "lw:relative lw:mx-1 lw:mt-1 lw:flex lw:items-center lw:py-1 lw:hover:bg-transparent"
                            ),
                            children: [
                              /* @__PURE__ */ l(
                                "span",
                                {
                                  className: E(
                                    F,
                                    "lw:text-muted-foreground"
                                  ),
                                  children: /* @__PURE__ */ l(Gs, {})
                                }
                              ),
                              /* @__PURE__ */ l("span", { className: "lw:flex-1 lw:text-foreground", children: "Theme" }),
                              /* @__PURE__ */ l(
                                Sc,
                                {
                                  glass: A,
                                  mode: f,
                                  onToggle: g,
                                  accentColor: u,
                                  tint: d
                                }
                              )
                            ]
                          }
                        ) : null,
                        /* @__PURE__ */ v(
                          io,
                          {
                            ref: j,
                            className: E(
                              "lw:px-1 lw:pb-1",
                              w ? "lw:pt-0" : "lw:pt-1"
                            ),
                            children: [
                              N.map((W) => /* @__PURE__ */ v(
                                Kn,
                                {
                                  onClick: () => H(W),
                                  "data-testid": `menu-item-${W.key}`,
                                  className: E(
                                    ee,
                                    "lw:text-foreground"
                                  ),
                                  children: [
                                    /* @__PURE__ */ l(
                                      "span",
                                      {
                                        className: E(
                                          F,
                                          "lw:text-muted-foreground"
                                        ),
                                        children: W.icon
                                      }
                                    ),
                                    /* @__PURE__ */ l("span", { className: "lw:flex-1", children: W.label }),
                                    /* @__PURE__ */ l(Hl, { count: W.badge })
                                  ]
                                },
                                W.key
                              )),
                              R ? /* @__PURE__ */ l(mc, {}) : null,
                              R ? /* @__PURE__ */ v(
                                Kn,
                                {
                                  onClick: () => D(R),
                                  "data-testid": "menu-item-logout",
                                  className: E(
                                    ee,
                                    "lw:text-destructive"
                                  ),
                                  children: [
                                    /* @__PURE__ */ l("span", { className: F, children: /* @__PURE__ */ l(vr, {}) }),
                                    "Log out"
                                  ]
                                }
                              ) : null
                            ]
                          }
                        )
                      ]
                    }
                  )
                ]
              }
            )
          }
        )
      ]
    }
  );
}, Tc = Rc, Ac = "lw:outline-none lw:focus:outline-none", Cc = ({
  mainLinks: e,
  secondaryLinks: t = [],
  activePath: n,
  onLinkClick: o,
  logo: r,
  title: s,
  onBrandClick: i,
  brandMenuOpen: a,
  brandColor: u,
  headerBackgroundColor: d,
  headerForegroundColor: w,
  activeAccentColor: f = "#01584f",
  activeBackgroundColor: g,
  groupArrowColor: p,
  groupAccentColor: m,
  activeForegroundColor: _,
  foregroundColor: S,
  surfaceBackgroundColor: x,
  flyoutSurfaceColor: N,
  collapsed: R,
  expandedWidth: A,
  collapsedWidth: y,
  topContent: b,
  submenuMode: T,
  color: O,
  hoverColor: j,
  avatarColor: k,
  showProfile: z = !0,
  userName: D = "User",
  userEmail: H,
  userRole: ee,
  userAvatar: F,
  showNotifications: C = !0,
  notificationCount: I = 0,
  onNotificationsClick: L,
  notificationsTriggerProps: J,
  notificationsOpen: X,
  whatsNewCount: W = 0,
  onProfileClick: ie,
  onAiUsageClick: V,
  aiUsageCaption: te,
  userStatus: ve,
  menuItems: Q,
  onLogout: ne,
  theme: ce = "light",
  showThemeToggler: he = !0,
  onThemeToggle: Se
}) => {
  const ke = Je(), M = Zn(x, ke), Y = O ?? S ?? (ke ? "#ffffff" : f), U = j ?? m ?? tn(f), G = k ?? f, le = c.useRef(null), [ae, fe] = c.useState(!1), Ae = tl({
    open: ae,
    onOpen: () => fe(!0),
    onClose: () => fe(!1)
  }), ge = ee ? _r(ee) : void 0, Pe = (_e) => /* @__PURE__ */ l(
    so,
    {
      name: D,
      avatar: F,
      color: G,
      size: _e
    }
  ), Ue = I + W, Ee = R && T === "flyout", Ce = C ? /* @__PURE__ */ l(
    ao,
    {
      count: Ue,
      onClick: L,
      triggerProps: J,
      active: X,
      color: Y,
      hoverColor: U,
      tooltipPlacement: "right",
      testId: "panel-notifications"
    }
  ) : null, me = z ? /* @__PURE__ */ v(
    "button",
    {
      type: "button",
      ref: le,
      onClick: () => fe(!0),
      ...Ae.triggerProps,
      "aria-haspopup": "menu",
      "aria-expanded": ae,
      "aria-label": "Account menu",
      "data-testid": "panel-user-button",
      className: E(
        "lw:flex lw:min-w-0 lw:cursor-pointer lw:items-center lw:justify-start lw:gap-2.5 lw:rounded-[10px] lw:hover:bg-(--lw-footer-tint)",
        R ? "lw:flex-[0_0_auto]" : "lw:flex-1",
        // On the flyout rail the 36px avatar fills a 44px button,
        // matching the rail's icon buttons
        Ee ? "lw:p-1" : "lw:p-1.5",
        ae ? "lw:bg-(--lw-footer-tint)" : "lw:bg-transparent",
        Ac
      ),
      style: { "--lw-footer-tint": U },
      children: [
        R && !Ee && C ? (
          // Collapsed: no room for the bell, so unread shows as a dot
          /* @__PURE__ */ l(
            is,
            {
              dot: !0,
              count: Ue,
              className: "lw:rounded-full",
              badgeClassName: "lw:top-[14%] lw:right-[14%]",
              children: Pe(36)
            }
          )
        ) : Pe(R ? 36 : 40),
        R ? null : /* @__PURE__ */ v("span", { className: "lw:block lw:min-w-0 lw:text-left", children: [
          /* @__PURE__ */ l(
            "span",
            {
              className: "lw:block lw:truncate lw:text-sm lw:leading-[1.3] lw:font-semibold",
              style: { color: Y },
              children: D
            }
          ),
          ge ? /* @__PURE__ */ l(
            "span",
            {
              "data-testid": "panel-user-role",
              className: "lw:block lw:truncate lw:text-xs lw:leading-[1.3] lw:tracking-[0.02em] lw:opacity-85",
              style: { color: Y },
              children: ge
            }
          ) : null
        ] })
      ]
    }
  ) : null, pe = !!Ce && (!R || Ee || !me), ye = me || pe ? /* @__PURE__ */ v(
    "div",
    {
      className: E(
        "lw:flex lw:items-center lw:justify-center lw:gap-1",
        Ee ? "lw:flex-col" : "lw:flex-row"
      ),
      children: [
        Ee && pe ? Ce : null,
        me,
        !Ee && pe ? Ce : null
      ]
    }
  ) : void 0;
  return /* @__PURE__ */ v(
    "div",
    {
      "data-testid": "panel-sidebar",
      "data-collapsed": R ? "true" : "false",
      className: "lw:flex lw:min-h-0 lw:flex-auto lw:flex-col",
      children: [
        /* @__PURE__ */ l(
          Bl,
          {
            mainLinks: e,
            secondaryLinks: t,
            activePath: n,
            onLinkClick: o,
            showHeaderBar: !0,
            logo: r,
            title: s,
            onBrandClick: i,
            brandMenuOpen: a,
            brandColor: u,
            headerBackgroundColor: d,
            headerForegroundColor: w,
            activeAccentColor: f,
            activeBackgroundColor: g,
            groupArrowColor: p,
            groupAccentColor: m,
            activeForegroundColor: _,
            foregroundColor: S,
            surfaceBackgroundColor: M,
            flyoutSurfaceColor: N,
            collapsed: R,
            expandedWidth: A,
            collapsedWidth: y,
            topContent: b,
            footer: ye,
            submenuMode: T
          }
        ),
        z ? /* @__PURE__ */ l(
          Tc,
          {
            open: ae,
            anchorEl: le.current,
            onClose: () => fe(!1),
            width: Math.max(A - 16, 240),
            renderAvatar: Pe,
            userName: D,
            userEmail: H,
            roleLabel: ge,
            accentColor: f,
            tint: U,
            showThemeToggler: he,
            theme: ce,
            onThemeToggle: Se,
            onProfileClick: ie,
            onAiUsageClick: V,
            aiUsageCaption: te,
            userStatus: ve,
            onLinkClick: o,
            menuItems: Q,
            onLogout: ne,
            glass: T === "flyout",
            contentProps: Ae.contentProps,
            openedByHover: Ae.openedByHover
          }
        ) : null
      ]
    }
  );
}, Oc = Cc, Ic = ({
  compact: e,
  color: t,
  hoverColor: n,
  showProfile: o,
  hoverOpen: r = !1,
  whatsNewCount: s = 0,
  notificationsTriggerProps: i,
  notificationsOpen: a,
  ...u
}) => {
  var b;
  const {
    avatarColor: d,
    showNotifications: w,
    notificationCount: f,
    onNotificationsClick: g,
    userName: p = "User",
    userRole: m,
    userAvatar: _
  } = u, S = c.useRef(null), [x, N] = c.useState(
    null
  ), R = !!x, A = tl({
    open: R,
    onOpen: () => N(S.current),
    onClose: () => N(null)
  }), y = c.useRef(e);
  return c.useEffect(() => {
    e && !y.current && N(null), y.current = e;
  }, [e]), !w && !o ? null : /* @__PURE__ */ v(xe, { children: [
    /* @__PURE__ */ v(
      "div",
      {
        ref: S,
        "data-testid": "sidebar-footer",
        className: E(
          "lw:flex lw:w-full lw:items-center lw:gap-1",
          e ? "lw:flex-col" : "lw:flex-row"
        ),
        children: [
          o && /* @__PURE__ */ l(
            Ze,
            {
              title: e ? p : "",
              side: "right",
              arrow: !0,
              disabled: R,
              children: /* @__PURE__ */ l(
                "button",
                {
                  type: "button",
                  onClick: () => N(S.current),
                  ...r ? A.triggerProps : {},
                  "aria-label": `Account menu for ${p}`,
                  "aria-haspopup": "menu",
                  "aria-expanded": R,
                  "data-testid": "sidebar-user",
                  className: E(
                    "lw:inline-flex lw:min-w-0 lw:cursor-pointer lw:items-center lw:justify-start lw:gap-2.5 lw:rounded-lg lw:text-left lw:outline-none lw:transition-colors lw:hover:bg-(--lw-hover) lw:focus-visible:outline-2 lw:focus-visible:outline-solid lw:focus-visible:outline-(--lw-fg)",
                    // 4px around the avatar, on the glass rail too
                    e ? "lw:flex-none lw:p-1" : "lw:flex-auto lw:px-2 lw:py-1.5"
                  ),
                  style: {
                    color: t,
                    "--lw-fg": t,
                    "--lw-hover": n,
                    ...R ? { backgroundColor: n } : {}
                  },
                  children: /* @__PURE__ */ l(
                    rs,
                    {
                      name: p,
                      role: m,
                      avatar: _,
                      avatarColor: d,
                      showText: !e
                    }
                  )
                }
              )
            }
          ),
          w && /* @__PURE__ */ l(
            ao,
            {
              count: f + s,
              onClick: g,
              triggerProps: r ? i : void 0,
              active: a,
              color: t,
              hoverColor: n,
              tooltipPlacement: "right",
              testId: "sidebar-notifications"
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ l(
      ss,
      {
        anchorEl: x,
        onClose: () => N(null),
        placement: e ? "beside" : "above",
        width: e || (b = S.current) == null ? void 0 : b.clientWidth,
        contentProps: A.contentProps,
        openedByHover: A.openedByHover,
        ...u
      }
    )
  ] });
}, $c = Ic, kc = 120, Dc = 300, mr = $e(Br), pr = $e(Jn), Mc = (e) => {
  var t;
  return ((t = e == null ? void 0 : e.querySelector("input, textarea")) == null ? void 0 : t.value) ?? "";
}, Lc = 'input, textarea, [contenteditable="true"]', Ul = (e) => {
  var t;
  (t = e == null ? void 0 : e.querySelector(Lc)) == null || t.focus();
}, Pc = "lw:[&_:is([data-slot=input],[data-slot=button],input:not([data-slot]))]:rounded-[6px] lw:[&_:is([data-slot=input],[data-slot=button]):focus-visible]:border-(--lw-accent) lw:[&_:is([data-slot=input]):focus-visible]:ring-(--lw-accent)", hr = (e) => e ? `Search (${e.join("")})` : "Search", Fc = ({
  search: e,
  icon: t,
  mode: n,
  onExpand: o,
  autoFocus: r = !1,
  onAutoFocused: s,
  color: i,
  hoverColor: a,
  shortcutKeys: u
}) => {
  const d = no(), w = c.useContext(wn), f = c.useRef(null), [g, p] = c.useState(null);
  return c.useEffect(() => {
    n === "full" && r && (Ul(f.current), s == null || s());
  }, [n, r, s]), n === "full" ? /* @__PURE__ */ l(
    "div",
    {
      ref: f,
      "data-testid": "sidebar-search",
      "data-lw-host": "",
      className: "lw:w-full",
      children: e
    }
  ) : n === "popover" && w ? /* @__PURE__ */ l(
    Bc,
    {
      search: e,
      icon: t,
      color: i,
      railTooltip: d,
      tooltip: hr(u)
    }
  ) : /* @__PURE__ */ l(
    "div",
    {
      "data-testid": "sidebar-search",
      className: "lw:flex lw:w-full lw:justify-center",
      children: /* @__PURE__ */ v(
        fn,
        {
          open: !!g,
          onOpenChange: (m) => !m && p(null),
          children: [
            /* @__PURE__ */ l(
              Ze,
              {
                title: hr(u),
                side: "right",
                arrow: !0,
                ...d,
                children: /* @__PURE__ */ l(mn, { asChild: !0, children: /* @__PURE__ */ l(
                  "button",
                  {
                    type: "button",
                    "aria-label": "Search",
                    onClick: (m) => n === "expand" ? o == null ? void 0 : o() : p(m.currentTarget),
                    className: "lw:inline-flex lw:size-11 lw:shrink-0 lw:cursor-pointer lw:items-center lw:justify-center lw:rounded-lg lw:outline-none lw:transition-colors lw:hover:bg-(--lw-hover) lw:focus-visible:ring-2 lw:focus-visible:ring-ring lw:[&_svg]:size-6",
                    style: {
                      color: i,
                      "--lw-hover": a
                    },
                    children: t ?? /* @__PURE__ */ l(Xl, {})
                  }
                ) })
              }
            ),
            /* @__PURE__ */ l(
              kt,
              {
                side: "right",
                align: "start",
                sideOffset: 8,
                collisionPadding: 8,
                onOpenAutoFocus: (m) => {
                  m.preventDefault(), Ul(m.currentTarget);
                },
                className: "lw:w-80 lw:p-2",
                children: /* @__PURE__ */ l("div", { "data-lw-host": "", children: e })
              }
            )
          ]
        }
      )
    }
  );
}, Bc = ({ search: e, icon: t, color: n, railTooltip: o, tooltip: r }) => {
  const s = Je();
  sa(s, ct(n, s ? 0.3 : 0.35));
  const i = `rgb(${qn()})`, a = ql(s ? "#1e2430" : "#ffffff"), u = c.useRef(null), d = c.useRef(null), [w, f] = c.useState(!1), g = c.useRef(!1), p = c.useRef(void 0), m = c.useRef(void 0), _ = () => {
    clearTimeout(p.current), clearTimeout(m.current);
  }, S = c.useCallback(() => {
    _(), g.current = !1, f(!1);
  }, []), x = () => {
    clearTimeout(m.current), w || (clearTimeout(p.current), p.current = setTimeout(
      () => f(!0),
      kc
    ));
  }, N = () => {
    clearTimeout(p.current), clearTimeout(m.current), m.current = setTimeout(() => {
      !g.current && !Mc(d.current) && f(!1);
    }, Dc);
  };
  return c.useEffect(() => _, []), c.useEffect(() => {
    if (!w)
      return;
    const R = setTimeout(() => Ul(d.current)), A = (b) => {
      var O, j;
      const T = b.target;
      !((O = d.current) != null && O.contains(T)) && !((j = u.current) != null && j.contains(T)) && S();
    }, y = (b) => {
      var T;
      b.key === "Escape" && (S(), (T = u.current) == null || T.focus());
    };
    return document.addEventListener("pointerdown", A), document.addEventListener("keydown", y), () => {
      clearTimeout(R), document.removeEventListener("pointerdown", A), document.removeEventListener("keydown", y);
    };
  }, [w, S]), /* @__PURE__ */ l(
    "div",
    {
      "data-testid": "sidebar-search",
      className: "lw:flex lw:w-full lw:justify-center",
      children: /* @__PURE__ */ v(
        fn,
        {
          open: w,
          onOpenChange: (R) => !R && S(),
          modal: !1,
          children: [
            /* @__PURE__ */ l(
              Ze,
              {
                title: w ? "" : r,
                side: "right",
                arrow: !0,
                ...o,
                children: /* @__PURE__ */ l(mn, { asChild: !0, children: /* @__PURE__ */ l(
                  "button",
                  {
                    ref: u,
                    type: "button",
                    "aria-label": "Search",
                    "aria-expanded": w,
                    onMouseEnter: x,
                    onMouseLeave: N,
                    onClick: () => {
                      _(), g.current = !0, f(!0);
                    },
                    className: "lw:inline-flex lw:shrink-0 lw:cursor-pointer lw:items-center lw:justify-center lw:outline-none lw:focus-visible:ring-2 lw:focus-visible:ring-ring",
                    style: {
                      width: Te,
                      height: Te,
                      color: n,
                      borderRadius: ot
                    },
                    children: t ?? /* @__PURE__ */ l(
                      Xl,
                      {
                        style: {
                          width: Pl,
                          height: Pl
                        }
                      }
                    )
                  }
                ) })
              }
            ),
            /* @__PURE__ */ l(
              kt,
              {
                unstyled: !0,
                side: "right",
                align: "center",
                sideOffset: 14,
                collisionPadding: 8,
                onOpenAutoFocus: (R) => R.preventDefault(),
                onCloseAutoFocus: (R) => R.preventDefault(),
                onInteractOutside: (R) => {
                  var A;
                  (A = u.current) != null && A.contains(R.target) && R.preventDefault();
                },
                className: "lw:z-[1300]",
                children: /* @__PURE__ */ v(
                  "div",
                  {
                    ref: d,
                    "data-testid": "sidebar-search-card",
                    onMouseEnter: x,
                    onMouseLeave: N,
                    className: "lw:relative lw:w-80 lw:p-2",
                    style: { borderRadius: ot },
                    children: [
                      /* @__PURE__ */ l(
                        el,
                        {
                          isDark: s,
                          solid: a,
                          className: E(
                            "lw:absolute lw:inset-0 lw:origin-left lw:rounded-[inherit]",
                            Ie
                          ),
                          style: {
                            animation: `${Zl} ${mr.duration}ms ${mr.easing} both`
                          }
                        }
                      ),
                      /* @__PURE__ */ l(
                        "div",
                        {
                          "data-lw-host": "",
                          className: E(
                            "lw:relative",
                            Pc,
                            Ie
                          ),
                          style: {
                            "--lw-accent": i,
                            animation: `${Jl} ${pr.duration}ms ${pr.easing} 60ms both`
                          },
                          children: e
                        }
                      )
                    ]
                  }
                )
              }
            )
          ]
        }
      )
    }
  );
}, zc = Fc, Hc = 80, Wc = 300, Gc = 32, Uc = (e) => {
  const t = c.useRef(/* @__PURE__ */ new WeakSet()), n = c.useRef(void 0), o = c.useRef(void 0), [r, s] = c.useState(!1), [i, a] = c.useState(!1), [u, d] = c.useState(!1), w = c.useRef(null), f = () => {
    clearTimeout(n.current), clearTimeout(o.current), n.current = void 0, o.current = void 0;
  };
  c.useEffect(() => {
    if (!e) {
      f(), s(!1), a(!1), d(!1);
      return;
    }
    const m = (N) => {
      var A;
      if (N.pointerType !== "mouse")
        return;
      const R = N.clientX <= Gc;
      R && ((A = w.current) == null || A.style.setProperty(
        "--edge-glow-y",
        `${N.clientY}px`
      )), d(R);
    }, _ = () => d(!1), S = () => {
      clearTimeout(n.current), n.current = void 0, o.current === void 0 && (o.current = setTimeout(() => {
        o.current = void 0, s(!1), a(!1);
      }, Wc));
    }, x = (N) => {
      t.current.has(N) || S();
    };
    return document.addEventListener("mouseover", x), document.addEventListener("pointermove", m, {
      passive: !0
    }), document.documentElement.addEventListener("mouseleave", S), document.documentElement.addEventListener("mouseleave", _), () => {
      f(), document.removeEventListener("mouseover", x), document.removeEventListener("pointermove", m), document.documentElement.removeEventListener(
        "mouseleave",
        S
      ), document.documentElement.removeEventListener(
        "mouseleave",
        _
      );
    };
  }, [e]);
  const g = {
    onMouseOver: (m) => {
      t.current.add(m.nativeEvent), clearTimeout(o.current), o.current = void 0, !r && n.current === void 0 && (n.current = setTimeout(() => {
        n.current = void 0, s(!0);
      }, Hc));
    },
    onFocus: (m) => {
      Xc(m.target) && a(!0);
    },
    onBlur: (m) => {
      const _ = m.relatedTarget;
      (!_ || !m.currentTarget.contains(_)) && a(!1);
    },
    onKeyDown: (m) => {
      m.key === "Escape" && (a(!1), s(!1));
    }
  }, p = e && (r || i);
  return {
    shown: p,
    nearEdge: e && u && !p,
    glowRef: w,
    rootProps: g
  };
}, Xc = (e) => {
  try {
    return e.matches(":focus-visible");
  } catch {
    return !0;
  }
}, Kc = Uc, jc = 100, Yc = () => {
  const e = c.useRef(null), t = c.useRef(void 0), n = c.useRef(/* @__PURE__ */ new WeakSet()), [o, r] = c.useState(!1), [s, i] = c.useState(!1), a = () => {
    clearTimeout(t.current), t.current = void 0;
  };
  return c.useEffect(() => {
    const d = (f) => {
      n.current.has(f) || (a(), r(!1));
    }, w = () => {
      a(), r(!1);
    };
    return document.addEventListener("mouseover", d), document.documentElement.addEventListener("mouseleave", w), () => {
      a(), document.removeEventListener("mouseover", d), document.documentElement.removeEventListener(
        "mouseleave",
        w
      );
    };
  }, []), c.useEffect(() => {
    if (!s)
      return;
    const d = (w) => {
      var f;
      (f = e.current) != null && f.contains(w.target) || i(!1);
    };
    return document.addEventListener("pointerdown", d), () => document.removeEventListener("pointerdown", d);
  }, [s]), {
    expanded: o || s,
    pin: () => i(!0),
    rootProps: {
      ref: e,
      onMouseOver: (d) => {
        n.current.add(d.nativeEvent), !o && t.current === void 0 && (t.current = setTimeout(() => {
          t.current = void 0, r(!0);
        }, jc));
      },
      // Focus moving to an element outside unpins; a null target (the
      // focused element unmounted as the panel swapped layouts) does not.
      onBlur: (d) => {
        const w = d.relatedTarget;
        w && !d.currentTarget.contains(w) && i(!1);
      },
      onKeyDown: (d) => {
        d.key === "Escape" && i(!1);
      }
    }
  };
}, qc = Yc, Vc = (e) => {
  const t = Array.from((e == null ? void 0 : e.children) ?? []).find(
    (a) => a.tagName === "ASIDE"
  );
  if (!t)
    return null;
  const n = t.querySelector("[data-rail-surface]") ?? t, { right: o, width: r } = t.getBoundingClientRect(), { top: s, height: i } = n.getBoundingClientRect();
  return r <= 0 || i <= 0 ? null : { left: o, top: s, height: i };
}, Zc = 300, Jc = "width 220ms cubic-bezier(0.4, 0, 0.2, 1), box-shadow 220ms ease", gr = 72, kl = 90, Qc = 18, ed = "transform 240ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity 180ms ease", td = 68, br = () => typeof navigator < "u" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent), nd = typeof window > "u" ? Zt : js, ld = ({
  children: e,
  sidebarLinks: t = [],
  secondarySidebarLinks: n = [],
  appName: o = "Dashboard",
  showSidebar: r = !0,
  showSidebarRailTitles: s = !1,
  sidebarVariant: i = "rail",
  sidebarSubmenu: a = "expand",
  sidebarAutoHide: u = !1,
  sidebarAlwaysExpanded: d = !1,
  mobileNavigation: w = "bottom-bar",
  mobileBottomBarLinks: f,
  logo: g,
  onBrandClick: p,
  searchComponent: m,
  searchIcon: _,
  notificationsIcon: S,
  searchShortcut: x = !1,
  brandColor: N,
  contentPadding: R = Mr,
  userMenuItems: A,
  sidebarBackgroundColor: y,
  sidebarHeaderBackgroundColor: b,
  groupAccentColor: T,
  activeSidebarForegroundColor: O,
  enableRefreshToken: j = !1,
  holdSessionSkeleton: k = !1,
  sessionSkeletonContent: z,
  activePath: D,
  onLinkClick: H,
  showProfile: ee = !0,
  userName: F,
  userRole: C,
  userAvatar: I,
  userEmail: L,
  onLogout: J,
  showSettings: X = !0,
  onSettingsClick: W,
  onProfileClick: ie,
  onAiUsageClick: V,
  aiUsageCaption: te,
  userStatus: ve,
  showNotifications: Q = !0,
  notificationCount: ne = 0,
  NotificationSidebarContent: ce,
  whatsNewCount: he = 0,
  onNotificationsClick: Se,
  platforms: ke,
  currentPlatformKey: M,
  onPlatformSelect: Y,
  onVerify: U,
  alertProps: G,
  style: le,
  sidebarStyles: ae,
  contentStyles: fe,
  className: Ae,
  sidebarClassName: ge,
  contentClassName: Pe,
  accentColor: Ue,
  sidebarAccentColor: Ee,
  sidebarActiveBackgroundColor: Ce,
  sidebarGroupArrowColor: me,
  sidebarForegroundColor: pe,
  contentBackgroundColor: ye,
  theme: _e = "light",
  darkModeSelector: pn,
  showThemeToggler: Dt = !1,
  onThemeToggle: Mt,
  GlobalChatSidebar: ht,
  useChatSidebar: gt,
  chatPanelMode: nl = "docked",
  chatPanelPosition: ll = "right",
  chatPanelWidth: hn = 420,
  onChatClose: gn,
  showAssistant: Qe = !1,
  assistantPlacement: bt = "sidebar",
  assistantShortcut: bn = "j",
  onAssistantClick: dt,
  assistantActive: Lt = !1,
  assistantBusy: ut = !1,
  assistantLabel: ol = "Nexa",
  customNavbar: Pt,
  customNavbarProps: h,
  sessionManagedByHost: P = !1,
  redirectToLogin: q,
  apiBaseUrl: K
}) => {
  const B = Vr(), Z = _e === "dark", be = Ue ?? "#01584f", ue = Ee ?? be, Re = Fr(
    typeof ye == "object" ? ye[_e] : ye,
    Z
  ), we = i === "collapsible", ze = i === "panel", xn = ze && r && !B, et = i === "rail-labeled", ps = we || et, Xe = Zn(
    y,
    Z
  ), rl = b ?? Xe, De = pe ?? (Z ? "#ffffff" : ue), Ft = T ?? tn(De), Bt = b ? Ml(rl) : De, co = ($) => /* @__PURE__ */ l(
    "div",
    {
      role: "img",
      "aria-label": `${o} logo`,
      className: "lw:size-7 lw:shrink-0",
      style: {
        backgroundColor: $,
        maskImage: "url(/lumora-logo.svg)",
        maskRepeat: "no-repeat",
        maskPosition: "center",
        maskSize: "contain",
        WebkitMaskImage: "url(/lumora-logo.svg)",
        WebkitMaskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        WebkitMaskSize: "contain"
      }
    }
  ), vn = N ?? Bt, [uo, zt] = Ye(
    null
  ), sl = ((ke == null ? void 0 : ke.length) ?? 0) > 1, hs = xl(() => zt(null), []), gs = ($) => {
    zt(null), Y ? Y($) : $.key !== M && $.url && window.location.assign($.url);
  }, al = !B && (ln(a, i) || !(we || ze)), wo = ($) => sl ? /* @__PURE__ */ l(
    yc,
    {
      anchorEl: uo,
      onClose: hs,
      onOpen: zt,
      hoverOpen: al,
      platforms: ke,
      currentKey: M,
      onSelect: gs,
      accentColor: be,
      glass: a === "flyout" && (we || ze) && !B,
      children: $
    }
  ) : $, yn = sl ? ($) => zt($.currentTarget) : p, En = sl ? !!uo : void 0, il = wo(
    g ?? co(vn)
  ), bs = wo(
    g ?? co(N ?? De)
  ), cl = qc(), He = ln(a, i), fo = Ql(
    d,
    a,
    i
  ), Ke = He || !(fo || cl.expanded), Me = r && !B && ua(u, a, i), xt = Kc(Me), mo = He ? "popover" : "expand", po = He ? nn : Ll, ho = He ? "transparent" : Xe, go = He && !b ? "transparent" : rl, [xs, bo] = Ye(!1), vs = xl(() => bo(!1), []), We = Pr({
    showSidebar: r,
    isMobile: B,
    sidebarVariant: i,
    sidebarSubmenu: a,
    sidebarAutoHide: u,
    sidebarAlwaysExpanded: d
  }), [xo, vt] = Ye(!1), [vo, dl] = Ye(!1), Le = B && w === "bottom-bar", yo = `calc(${as}px + env(safe-area-inset-bottom, 0px))`, [tt, Eo] = Ye({ open: !1, tab: "notifications" }), ul = () => Eo(($) => ({ ...$, open: !1 })), No = Q && !!ce, So = _n(null), [wl, ys] = Ye(null), Ht = xl(() => {
    const $ = B ? null : Vc(So.current);
    ys(
      (oe) => oe && $ && oe.left === $.left && oe.top === $.top && oe.height === $.height ? oe : $
    );
  }, [B]);
  Zt(() => {
    if (tt.open)
      return Ht(), window.addEventListener("resize", Ht), () => window.removeEventListener("resize", Ht);
  }, [tt.open, Ht]);
  const _o = ($) => {
    vt(!1), dl(!1), Ht(), Eo({ open: !0, tab: $ });
  }, wt = tl({
    open: tt.open,
    onOpen: () => _o("notifications"),
    onClose: ul
  }), Ro = No ? wt.triggerProps : void 0, je = xt.shown || Me && tt.open && wt.openedByHover, [Es, Ns] = Ye(0), [Ss, _s] = Ye(je);
  Ss !== je && (_s(je), je || (Ns(($) => $ + 1), zt(null)));
  const [Rs, To] = Ye(!0), [Ts, Ao] = Ye(!1), fl = gt == null ? void 0 : gt(), Co = (fl == null ? void 0 : fl.isOpen) ?? !1, Oo = nl === "floating" ? "floating" : "docked", As = Oo === "docked" && Co && ht && !B ? hn : 0, Nn = _n(U), Io = _n(!1), ml = Ks(
    () => P ? null : bi(K ?? ""),
    [K, P]
  );
  Zt(() => {
    Nn.current = U;
  }, [U]);
  const pl = _n(dt);
  pl.current = dt;
  const Wt = Qe && bn ? bn.toLowerCase() : null;
  Zt(() => {
    if (!Wt)
      return;
    const $ = (oe) => {
      (oe.metaKey || oe.ctrlKey) && !oe.altKey && !oe.shiftKey && oe.key.toLowerCase() === Wt && pl.current && (oe.preventDefault(), pl.current());
    };
    return window.addEventListener("keydown", $), () => window.removeEventListener("keydown", $);
  }, [Wt]);
  const $o = ($) => {
    const oe = J($);
    oe instanceof Promise && oe.catch((nt) => {
      console.error("Error in logout handler:", nt);
    });
  };
  if (nd(() => {
    if (P) {
      Ao(!0), To(!1);
      return;
    }
    (() => {
      var oe;
      try {
        const { isAuthenticated: nt } = hi();
        if (!nt) {
          console.log("No session found, redirecting to login"), dn(), q == null || q();
          return;
        }
        if (!Io.current) {
          const { user: Ut, error: bl } = gi();
          if (Ut && !bl) {
            const Ls = {
              name: Ut.name || "",
              email: Ut.email || "",
              profilePicture: Ut.profilePicture || "",
              role: Ut.role || ""
            };
            Io.current = !0, (oe = Nn.current) == null || oe.call(Nn, Ls);
          } else
            bl && console.error("Error getting user data:", bl);
        }
        Ao(!0);
      } catch (nt) {
        console.error("Error checking session:", nt), dn(), q == null || q();
      } finally {
        To(!1);
      }
    })();
  }, [q, P]), Zt(() => {
    !j || !ml || xi(ml, q);
  }, [j, ml]), Rs || k)
    return /* @__PURE__ */ l(
      mi,
      {
        theme: _e,
        darkModeSelector: pn,
        sidebarVariant: i,
        sidebarSubmenu: a,
        sidebarAutoHide: u,
        sidebarAlwaysExpanded: d,
        showSidebar: r,
        contentPadding: R,
        sidebarBackgroundColor: y,
        contentBackgroundColor: ye,
        content: z
      }
    );
  if (!Ts)
    return null;
  const Gt = m ?? (Pt ? /* @__PURE__ */ l(Pt, { ...h }) : null), hl = ce && (() => _o("notifications")), Cs = ne + he, ko = {
    avatarColor: ue,
    // The standard menu only runs `onClick`, so path rows navigate here.
    menuItems: A == null ? void 0 : A.map(
      ($) => $.onClick || !$.path ? $ : { ...$, onClick: () => H == null ? void 0 : H($.path) }
    ),
    showNotifications: Q,
    notificationCount: ne,
    whatsNewCount: he,
    onNotificationsClick: hl,
    notificationsTriggerProps: Ro,
    notificationsOpen: tt.open,
    showProfile: ee,
    userName: F,
    userRole: C,
    userAvatar: I,
    showSettings: X,
    onSettingsClick: W,
    showThemeToggler: Dt,
    theme: _e,
    onThemeToggle: Mt,
    onLogout: $o
  }, gl = ($, oe = !1) => /* @__PURE__ */ l(
    $c,
    {
      ...ko,
      compact: $,
      hoverOpen: oe,
      color: De,
      hoverColor: Ft
    }
  ), Do = Wt ? [br() ? "⌘" : "Ctrl", Wt.toUpperCase()] : void 0, Os = ($) => Qe && bt === "sidebar" ? /* @__PURE__ */ l(
    or,
    {
      variant: $ ? "sidebar-icon" : "sidebar",
      onClick: dt,
      active: Lt,
      busy: ut,
      shortcutKeys: Do,
      accentColor: De
    }
  ) : null, Is = x ? [br() ? "⌘" : "Ctrl", x.toUpperCase()] : void 0, $s = ($) => Gt ? /* @__PURE__ */ l(
    zc,
    {
      search: Gt,
      icon: _,
      mode: $,
      onExpand: () => {
        cl.pin(), bo(!0);
      },
      autoFocus: xs,
      onAutoFocused: vs,
      color: De,
      hoverColor: Ft,
      shortcutKeys: Is
    }
  ) : null, Sn = ($) => {
    const oe = Os($ !== "full"), nt = $s($);
    return oe || nt ? /* @__PURE__ */ v(
      "div",
      {
        className: E(
          "lw:flex lw:flex-col",
          $ === "full" ? "lw:items-stretch" : "lw:items-center"
        ),
        style: { gap: He ? Vn : 12 },
        children: [
          oe,
          He && oe && nt ? /* @__PURE__ */ l(
            "div",
            {
              role: "separator",
              className: "lw:w-full lw:border-t lw:border-solid",
              style: {
                borderTopColor: tn(De)
              }
            }
          ) : null,
          nt
        ]
      }
    ) : void 0;
  }, Mo = () => /* @__PURE__ */ l(
    Bl,
    {
      mainLinks: t,
      secondaryLinks: n,
      activePath: D,
      onLinkClick: H,
      showHeaderBar: we,
      logo: il,
      title: o,
      onBrandClick: yn,
      brandMenuOpen: En,
      brandColor: vn,
      headerBackgroundColor: we ? go : void 0,
      headerForegroundColor: we ? Bt : void 0,
      activeAccentColor: ue,
      activeBackgroundColor: Ce,
      groupArrowColor: me,
      groupAccentColor: T,
      activeForegroundColor: O,
      foregroundColor: pe,
      surfaceBackgroundColor: ho,
      flyoutSurfaceColor: Xe,
      collapsed: et || Ke,
      showLabels: et,
      expandedWidth: Fn,
      collapsedWidth: et ? $r : po,
      topContent: Sn(
        et ? "popover" : Ke ? mo : "full"
      ),
      footer: gl(
        et || Ke,
        al
      ),
      submenuMode: He ? "flyout" : "inline"
    }
  ), Lo = ($) => He ? ks($) : Ds($), ks = ($) => /* @__PURE__ */ v(
    "aside",
    {
      ...Me ? xt.rootProps : {},
      "data-auto-hide": Me ? "true" : void 0,
      "data-shown": Me ? String(je) : void 0,
      className: E(
        // Above the page, including its sticky app bars
        "lw:top-0 lw:h-screen",
        Me ? (
          // and above dialogs (1300), so a modal never covers the
          // edge; under menus, popovers and toasts (1400)
          "lw:pointer-events-none lw:fixed lw:left-0 lw:z-[1350]"
        ) : "lw:sticky lw:z-[1101] lw:shrink-0 lw:self-start"
      ),
      style: Me ? { width: ia } : {
        width: We,
        minWidth: We,
        backgroundColor: Re
      },
      children: [
        Me && /* @__PURE__ */ l(
          "div",
          {
            "data-testid": "sidebar-edge-reveal",
            "aria-hidden": "true",
            className: "lw:pointer-events-auto lw:absolute lw:inset-y-0 lw:left-0",
            style: { width: Qc }
          }
        ),
        Me && /* @__PURE__ */ l(
          "div",
          {
            ref: xt.glowRef,
            "data-testid": "sidebar-edge-glow",
            "data-visible": String(xt.nearEdge && !je),
            "aria-hidden": "true",
            className: "lw:pointer-events-none lw:absolute lw:inset-y-0 lw:left-0 lw:transition-opacity lw:duration-200 lw:ease-[ease]",
            style: {
              "--edge-glow-y": "50%",
              width: gr,
              // A pool of light at the edge, where the pointer is
              background: `radial-gradient(${gr}px ${kl}px at 0 var(--edge-glow-y), ${ct(De, Z ? 0.5 : 0.4)}, ${ct(De, 0)})`,
              opacity: xt.nearEdge && !je ? 1 : 0
            },
            children: /* @__PURE__ */ l(
              "span",
              {
                className: "lw:absolute lw:inset-y-0 lw:left-0 lw:w-[3px]",
                style: {
                  background: `linear-gradient(180deg, transparent calc(var(--edge-glow-y) - ${kl}px), ${ct(De, Z ? 0.95 : 0.85)} var(--edge-glow-y), transparent calc(var(--edge-glow-y) + ${kl}px))`
                }
              }
            )
          }
        ),
        /* @__PURE__ */ v(
          "div",
          {
            "data-testid": "sidebar-hover-panel",
            "data-expanded": "false",
            "data-glass": "true",
            "data-rail-surface": "",
            className: E(
              "lw:absolute lw:flex lw:flex-col",
              Me && Tr,
              ge
            ),
            style: {
              top: it,
              bottom: it,
              left: it,
              width: nn,
              borderRadius: Dr,
              ...Me && {
                pointerEvents: je ? "auto" : "none",
                opacity: je ? 1 : 0,
                transform: je ? "none" : `translateX(calc(-100% - ${2 * it}px))`,
                transition: ed
              },
              ...ae
            },
            children: [
              /* @__PURE__ */ l(
                el,
                {
                  isDark: Z,
                  solid: Xe,
                  className: "lw:absolute lw:inset-0",
                  style: { borderRadius: "inherit" }
                }
              ),
              /* @__PURE__ */ l(
                "div",
                {
                  className: "lw:relative lw:flex lw:min-h-0 lw:flex-auto lw:flex-col lw:overflow-hidden",
                  style: { borderRadius: "inherit" },
                  children: $
                },
                Es
              )
            ]
          }
        )
      ]
    }
  ), Ds = ($) => /* @__PURE__ */ l(
    "aside",
    {
      className: "lw:sticky lw:top-0 lw:z-[1101] lw:h-screen lw:shrink-0 lw:self-start",
      style: {
        width: We,
        minWidth: We
      },
      children: /* @__PURE__ */ l(
        "div",
        {
          ...He ? {} : cl.rootProps,
          "data-testid": "sidebar-hover-panel",
          "data-expanded": Ke ? "false" : "true",
          className: E(
            "lw:absolute lw:top-0 lw:left-0 lw:flex lw:h-full lw:flex-col lw:overflow-hidden lw:border-r lw:border-solid lw:border-border",
            ge
          ),
          style: {
            width: Ke ? Ll : Fn,
            backgroundColor: Xe,
            boxShadow: Ke || fo ? "none" : `4px 0 24px rgba(0, 0, 0, ${Z ? 0.5 : 0.12})`,
            transition: Jc,
            ...ae
          },
          children: $
        }
      )
    }
  ), Ms = Lr(R), ft = B || !wl ? null : Me && !wt.openedByHover ? { ...wl, left: it } : wl;
  return /* @__PURE__ */ l(Nr.Provider, { value: _e, children: /* @__PURE__ */ l(Ar.Provider, { value: ue, children: /* @__PURE__ */ l(Yn.Provider, { value: Xe, children: /* @__PURE__ */ l(cs.Provider, { value: S, children: /* @__PURE__ */ v(
    "div",
    {
      ref: So,
      "data-lw-scope": "",
      "data-lw-theme": _e,
      className: E("lw:flex lw:min-h-screen", Ae),
      style: le,
      children: [
        B && /* @__PURE__ */ l(
          oc,
          {
            height: Pn,
            onMenuClick: r && !Le ? () => vt(!0) : void 0,
            appName: o,
            logo: il,
            onBrandClick: yn,
            brandMenuOpen: En,
            background: rl,
            color: Bt,
            brandColor: vn,
            endContent: Q ? /* @__PURE__ */ l(
              ao,
              {
                count: Cs,
                onClick: hl,
                color: Bt,
                hoverColor: Ft,
                tooltipPlacement: "bottom",
                testId: "mobile-notifications"
              }
            ) : void 0
          }
        ),
        r && !B && et && /* @__PURE__ */ l(
          "aside",
          {
            className: E(
              "lw:sticky lw:top-0 lw:z-[2] lw:flex lw:h-screen lw:shrink-0 lw:flex-col lw:self-start lw:border-r lw:border-solid lw:border-border",
              ge
            ),
            style: {
              width: We,
              minWidth: We,
              ...ae
            },
            children: Mo()
          }
        ),
        r && !B && we && Lo(
          /* @__PURE__ */ v(xe, { children: [
            Mo(),
            (G == null ? void 0 : G.show) && !Ke && /* @__PURE__ */ l(kn, { ...G })
          ] })
        ),
        xn && Lo(
          /* @__PURE__ */ v(xe, { children: [
            /* @__PURE__ */ l(
              Oc,
              {
                mainLinks: t,
                secondaryLinks: n,
                activePath: D,
                onLinkClick: H,
                logo: il,
                title: o,
                onBrandClick: yn,
                brandMenuOpen: En,
                brandColor: vn,
                headerBackgroundColor: go,
                headerForegroundColor: Bt,
                activeAccentColor: ue,
                activeBackgroundColor: Ce,
                groupArrowColor: me,
                groupAccentColor: T,
                activeForegroundColor: O,
                foregroundColor: pe,
                surfaceBackgroundColor: ho,
                flyoutSurfaceColor: Xe,
                collapsed: Ke,
                expandedWidth: Fn,
                collapsedWidth: po,
                topContent: Sn(
                  Ke ? mo : "full"
                ),
                submenuMode: He ? "flyout" : "inline",
                color: De,
                hoverColor: Ft,
                avatarColor: ue,
                showProfile: ee,
                userName: F,
                userEmail: L,
                userRole: C,
                userAvatar: I,
                showNotifications: Q,
                notificationCount: ne,
                onNotificationsClick: No ? hl : Se,
                notificationsTriggerProps: Ro,
                notificationsOpen: tt.open,
                whatsNewCount: he,
                onProfileClick: ie,
                onAiUsageClick: V,
                aiUsageCaption: te,
                userStatus: ve,
                menuItems: A,
                onLogout: $o,
                theme: _e,
                showThemeToggler: Dt,
                onThemeToggle: Mt
              }
            ),
            (G == null ? void 0 : G.show) && !Ke && /* @__PURE__ */ l(kn, { ...G })
          ] })
        ),
        r && !B && !ps && !ze && // The fixed rail: a permanent drawer, its column fixed
        // to the window's left edge
        /* @__PURE__ */ l(
          "div",
          {
            "data-slot": "rail-drawer",
            className: E(
              "lw:z-[2] lw:shrink-0",
              ge
            ),
            style: {
              width: We,
              ...ae
            },
            children: /* @__PURE__ */ v(
              "aside",
              {
                "data-slot": "rail-drawer-paper",
                className: "lw:fixed lw:top-0 lw:left-0 lw:z-[1200] lw:flex lw:h-full lw:flex-col lw:overflow-y-auto lw:px-3 lw:pt-4",
                style: {
                  width: We,
                  backgroundColor: Re
                },
                children: [
                  /* @__PURE__ */ l("div", { className: "lw:mb-3 lw:flex lw:justify-center", children: /* @__PURE__ */ l(
                    Gn,
                    {
                      logo: bs,
                      appName: o,
                      onClick: yn,
                      menuOpen: En,
                      color: N ?? De,
                      testId: "sidebar-header-brand"
                    }
                  ) }),
                  Sn("popover"),
                  /* @__PURE__ */ v("div", { className: "lw:mt-2 lw:flex lw:min-h-0 lw:flex-auto lw:flex-col lw:overflow-y-auto", children: [
                    /* @__PURE__ */ l(
                      Wi,
                      {
                        mainLinks: t,
                        secondaryLinks: n,
                        activePath: D,
                        onLinkClick: H,
                        accentColor: ue,
                        surfaceBackgroundColor: Re,
                        railShowTitles: s
                      }
                    ),
                    (G == null ? void 0 : G.show) && /* @__PURE__ */ l(
                      kn,
                      {
                        ...G
                      }
                    )
                  ] }),
                  /* @__PURE__ */ l("div", { className: "lw:py-3", children: gl(
                    !0,
                    al
                  ) })
                ]
              }
            )
          }
        ),
        r && B && /* @__PURE__ */ l(
          Wl,
          {
            open: xo,
            onOpenChange: vt,
            children: /* @__PURE__ */ v(
              Xn,
              {
                side: Le ? "bottom" : "left",
                "aria-label": "Navigation",
                srTitle: "Navigation",
                overlayClassName: "lw:z-[1201]",
                className: E(
                  "lw:z-[1201] lw:overflow-y-auto lw:border-0",
                  Le ? "lw:max-h-[min(80vh,640px)] lw:rounded-t-2xl lw:pb-[env(safe-area-inset-bottom,0px)]" : "lw:max-w-[85vw]"
                ),
                style: {
                  backgroundColor: Xe
                },
                children: [
                  Le && // Grab handle, marking the sheet as one that closes downwards
                  /* @__PURE__ */ l(
                    "div",
                    {
                      "aria-hidden": "true",
                      className: "lw:mx-auto lw:mt-2 lw:mb-1 lw:h-1 lw:w-9 lw:shrink-0 lw:rounded-[2px] lw:bg-border"
                    }
                  ),
                  /* @__PURE__ */ l(
                    Bl,
                    {
                      mainLinks: t,
                      secondaryLinks: n,
                      activePath: D,
                      onLinkClick: ($) => {
                        H == null || H($), vt(!1);
                      },
                      onLinkAction: () => vt(!1),
                      collapsed: !1,
                      expandedWidth: Le ? "100%" : Zc,
                      activeAccentColor: ue,
                      activeBackgroundColor: Ce,
                      groupArrowColor: me,
                      groupAccentColor: T,
                      activeForegroundColor: O,
                      foregroundColor: pe,
                      surfaceBackgroundColor: Xe,
                      topInsetPx: Le ? 8 : 0,
                      topContent: Le ? void 0 : Sn("full"),
                      footer: Le ? void 0 : gl(!1)
                    }
                  ),
                  (G == null ? void 0 : G.show) && /* @__PURE__ */ l(kn, { ...G })
                ]
              }
            )
          }
        ),
        Le && Gt && /* @__PURE__ */ l(
          nc,
          {
            open: vo,
            onClose: () => dl(!1),
            search: Gt
          }
        ),
        Le && /* @__PURE__ */ l(
          Qi,
          {
            ...ko,
            pinnedLinks: f,
            activePath: D,
            onLinkClick: H,
            onMenuClick: r ? () => vt(!0) : void 0,
            menuOpen: xo,
            onSearchClick: Gt ? () => dl(!0) : void 0,
            searchOpen: vo,
            showAssistant: Qe,
            assistantLabel: ol,
            onAssistantClick: dt,
            assistantActive: Lt,
            showProfile: ee,
            background: Xe,
            color: De,
            activeColor: ue,
            activeBackground: Ft
          }
        ),
        /* @__PURE__ */ l(
          "main",
          {
            "data-lw-host": "",
            className: E(
              "lw-content-padding lw:grow",
              Pe
            ),
            style: {
              ...Ms,
              // Where sticky page elements should pin (below the mobile bar)
              "--lumora-sticky-top": B ? `${Pn}px` : "0px",
              padding: "var(--lumora-content-padding)",
              width: We ? `calc(100% - ${We}px)` : "100%",
              marginTop: B ? `${Pn}px` : 0,
              // Keep the last content clear of the bottom bar
              ...Le && {
                paddingBottom: `calc(var(--lumora-content-padding) + ${yo})`
              },
              backgroundColor: Re,
              ...fe
            },
            children: e
          }
        ),
        ht && /* @__PURE__ */ l(
          Oi,
          {
            open: Co,
            variant: Oo,
            position: ll,
            width: hn,
            sidebarWidthPx: We,
            bottomOffsetPx: Qe && bt === "floating" ? td : 0,
            fullScreen: B,
            fullScreenBottom: Le ? yo : "0px",
            onClose: gn,
            children: /* @__PURE__ */ l(ht, {})
          }
        ),
        Qe && bt === "floating" && !Le && /* @__PURE__ */ l(
          or,
          {
            variant: "floating",
            rightOffsetPx: As,
            shortcutKeys: Do,
            onClick: dt,
            active: Lt,
            busy: ut
          }
        ),
        Q && ce && /* @__PURE__ */ l(
          Wl,
          {
            open: tt.open,
            modal: !wt.openedByHover,
            onOpenChange: ($) => {
              $ || ul();
            },
            children: /* @__PURE__ */ l(
              Xn,
              {
                ...wt.contentProps,
                onMouseOver: Me && wt.openedByHover ? xt.rootProps.onMouseOver : void 0,
                onOpenAutoFocus: ($) => {
                  wt.openedByHover && $.preventDefault();
                },
                side: ft ? "left" : "right",
                srTitle: "Updates",
                className: ft ? "lw-slide-from-edge lw:overflow-hidden lw:rounded-lg lw:border-0" : "lw:overflow-hidden lw:rounded-l-lg lw:border-0",
                style: ft ? {
                  width: 380,
                  maxWidth: `calc(100vw - ${ft.left}px)`,
                  left: ft.left,
                  top: ft.top,
                  height: ft.height
                } : {
                  width: 380,
                  maxWidth: "100vw"
                },
                children: /* @__PURE__ */ l(
                  "div",
                  {
                    "data-lw-host": "",
                    className: "lw:flex lw:min-h-0 lw:flex-1 lw:flex-col",
                    children: /* @__PURE__ */ l(
                      ce,
                      {
                        onClose: ul,
                        initialTab: tt.tab
                      },
                      tt.tab
                    )
                  }
                )
              }
            )
          }
        )
      ]
    }
  ) }) }) }) });
}, hd = ld, Fe = {
  50: "hsl(210, 100%, 95%)",
  100: "hsl(210, 100%, 92%)",
  200: "hsl(210, 100%, 80%)",
  300: "hsl(210, 100%, 65%)",
  400: "hsl(210, 98%, 48%)",
  500: "hsl(210, 98%, 42%)",
  600: "hsl(210, 98%, 55%)",
  700: "hsl(210, 100%, 35%)",
  800: "hsl(210, 100%, 16%)",
  900: "hsl(210, 100%, 21%)"
}, Be = {
  50: "hsl(220, 35%, 97%)",
  100: "hsl(220, 30%, 94%)",
  200: "hsl(220, 20%, 88%)",
  300: "hsl(220, 20%, 80%)",
  400: "hsl(220, 20%, 65%)",
  500: "hsl(220, 20%, 42%)",
  600: "hsl(220, 20%, 35%)",
  700: "hsl(220, 20%, 25%)",
  800: "hsl(220, 30%, 6%)",
  900: "hsl(220, 35%, 3%)"
}, yt = {
  300: "hsl(120, 61%, 77%)",
  400: "hsl(120, 44%, 53%)",
  500: "hsl(120, 59%, 30%)",
  700: "hsl(120, 75%, 16%)",
  800: "hsl(120, 84%, 10%)"
}, Et = {
  300: "hsl(45, 90%, 65%)",
  400: "hsl(45, 90%, 40%)",
  500: "hsl(45, 90%, 35%)",
  700: "hsl(45, 94%, 20%)",
  800: "hsl(45, 95%, 16%)"
}, Nt = {
  300: "hsl(0, 90%, 65%)",
  400: "hsl(0, 90%, 40%)",
  500: "hsl(0, 90%, 30%)",
  700: "hsl(0, 94%, 18%)",
  800: "hsl(0, 95%, 12%)"
}, St = (e, t) => {
  const n = /^hsl\((.+)\)$/.exec(e);
  if (n)
    return `hsla(${n[1]}, ${t})`;
  const o = /^#([0-9a-f]{6})$/i.exec(e);
  if (o) {
    const r = parseInt(o[1], 16);
    return `rgba(${r >> 16 & 255}, ${r >> 8 & 255}, ${r & 255}, ${t})`;
  }
  return e;
}, Ge = (e) => `${e / 16}rem`, re = (...e) => [
  `${e[0]}px ${e[1]}px ${e[2]}px ${e[3]}px rgba(0,0,0,0.2)`,
  `${e[4]}px ${e[5]}px ${e[6]}px ${e[7]}px rgba(0,0,0,0.14)`,
  `${e[8]}px ${e[9]}px ${e[10]}px ${e[11]}px rgba(0,0,0,0.12)`
].join(","), od = [
  "none",
  re(0, 2, 1, -1, 0, 1, 1, 0, 0, 1, 3, 0),
  re(0, 3, 1, -2, 0, 2, 2, 0, 0, 1, 5, 0),
  re(0, 3, 3, -2, 0, 3, 4, 0, 0, 1, 8, 0),
  re(0, 2, 4, -1, 0, 4, 5, 0, 0, 1, 10, 0),
  re(0, 3, 5, -1, 0, 5, 8, 0, 0, 1, 14, 0),
  re(0, 3, 5, -1, 0, 6, 10, 0, 0, 1, 18, 0),
  re(0, 4, 5, -2, 0, 7, 10, 1, 0, 2, 16, 1),
  re(0, 5, 5, -3, 0, 8, 10, 1, 0, 3, 14, 2),
  re(0, 5, 6, -3, 0, 9, 12, 1, 0, 3, 16, 2),
  re(0, 6, 6, -3, 0, 10, 14, 1, 0, 4, 18, 3),
  re(0, 6, 7, -4, 0, 11, 15, 1, 0, 4, 20, 3),
  re(0, 7, 8, -4, 0, 12, 17, 2, 0, 5, 22, 4),
  re(0, 7, 8, -4, 0, 13, 19, 2, 0, 5, 24, 4),
  re(0, 7, 9, -4, 0, 14, 21, 2, 0, 5, 26, 4),
  re(0, 8, 9, -5, 0, 15, 22, 2, 0, 6, 28, 5),
  re(0, 8, 10, -5, 0, 16, 24, 2, 0, 6, 30, 5),
  re(0, 8, 11, -5, 0, 17, 26, 2, 0, 6, 32, 5),
  re(0, 9, 11, -5, 0, 18, 28, 2, 0, 7, 34, 6),
  re(0, 9, 12, -6, 0, 19, 29, 2, 0, 7, 36, 6),
  re(0, 10, 13, -6, 0, 20, 31, 3, 0, 8, 38, 7),
  re(0, 10, 13, -6, 0, 21, 33, 3, 0, 8, 40, 7),
  re(0, 10, 14, -6, 0, 22, 35, 3, 0, 8, 42, 7),
  re(0, 11, 14, -7, 0, 23, 36, 3, 0, 9, 44, 8),
  re(0, 11, 15, -7, 0, 24, 38, 3, 0, 9, 46, 8)
], gd = (e) => {
  const t = e === "dark", n = [...od];
  return n[1] = t ? "hsla(220, 30%, 5%, 0.7) 0px 4px 16px 0px, hsla(220, 25%, 10%, 0.8) 0px 8px 16px -5px" : "hsla(220, 30%, 5%, 0.07) 0px 4px 16px 0px, hsla(220, 25%, 10%, 0.07) 0px 8px 16px -5px", {
    palette: {
      mode: e,
      primary: {
        light: t ? Fe[300] : Fe[200],
        main: Fe[400],
        dark: Fe[700],
        contrastText: Fe[50]
      },
      info: t ? {
        light: Fe[500],
        main: Fe[700],
        dark: Fe[900],
        contrastText: Fe[300]
      } : {
        light: Fe[100],
        main: Fe[300],
        dark: Fe[600],
        contrastText: Be[50]
      },
      warning: t ? { light: Et[400], main: Et[500], dark: Et[700] } : { light: Et[300], main: Et[400], dark: Et[800] },
      error: t ? { light: Nt[400], main: Nt[500], dark: Nt[700] } : { light: Nt[300], main: Nt[400], dark: Nt[800] },
      success: t ? { light: yt[400], main: yt[500], dark: yt[700] } : { light: yt[300], main: yt[400], dark: yt[800] },
      grey: Be,
      divider: t ? St(Be[700], 0.6) : St(Be[300], 0.4),
      background: t ? { default: Be[900], paper: "hsl(220, 30%, 7%)" } : { default: "hsl(0, 0%, 99%)", paper: "hsl(220, 35%, 97%)" },
      text: t ? { primary: "hsl(0, 0%, 100%)", secondary: Be[400] } : { primary: Be[800], secondary: Be[600] },
      action: t ? {
        hover: St(Be[600], 0.2),
        selected: St(Be[600], 0.3)
      } : {
        hover: St(Be[200], 0.2),
        selected: St(Be[200], 0.3)
      }
    },
    typography: {
      fontFamily: "Inter, sans-serif",
      h1: {
        fontSize: Ge(48),
        fontWeight: 600,
        lineHeight: 1.2,
        letterSpacing: -0.5
      },
      h2: { fontSize: Ge(36), fontWeight: 600, lineHeight: 1.2 },
      h3: { fontSize: Ge(30), lineHeight: 1.2 },
      h4: { fontSize: Ge(24), fontWeight: 600, lineHeight: 1.5 },
      h5: { fontSize: Ge(20), fontWeight: 600 },
      h6: { fontSize: Ge(18), fontWeight: 600 },
      subtitle1: { fontSize: Ge(18) },
      subtitle2: { fontSize: Ge(14), fontWeight: 500 },
      body1: { fontSize: Ge(14) },
      body2: { fontSize: Ge(14), fontWeight: 400 },
      caption: { fontSize: Ge(12), fontWeight: 400 }
    },
    shape: {
      borderRadius: 8
    },
    shadows: n
  };
};
export {
  de as AUTH_ERROR_CODES,
  ia as AUTO_HIDE_RAIL_WIDTH_PX,
  se as AuthError,
  Bl as CollapsibleSidebar,
  md as FullBleedSection,
  ii as Kbd,
  mi as LumoraShellSkeleton,
  hd as LumoraWrapper,
  dn as clearAuthTokens,
  hd as default,
  pd as getAuthErrorMessage,
  cn as getAuthTokens,
  gi as getCurrentUser,
  gd as getDesignTokens,
  hi as isAuthenticated,
  zl as logAuthError,
  Jr as storeAuthTokens
};
