import { jsx as o, jsxs as y, Fragment as ve } from "react/jsx-runtime";
import { ChevronRightIcon as $s, ChevronUpIcon as ks, ChevronDownIcon as Ds, SparklesIcon as Ls, BellIcon as fr, SettingsIcon as Ms, LogOutIcon as mr, MenuIcon as pr, SearchIcon as Uo, CheckIcon as Ps, SunMoonIcon as Fs, SunIcon as Bs, MoonIcon as zs } from "lucide-react";
import * as c from "react";
import { useState as Ke, useCallback as go, useRef as _n, useEffect as qt, useMemo as Hs, useLayoutEffect as Ws } from "react";
import { clsx as Gs } from "clsx";
import { extendTailwindMerge as Us } from "tailwind-merge";
import { Tooltip as Rt, Slot as Xs, Popover as Hn, DropdownMenu as Ct, Dialog as Vt } from "radix-ui";
import { createPortal as hr } from "react-dom";
import $l from "axios";
import { cva as Ks } from "class-variance-authority";
const js = Us({ prefix: "lw" });
function v(...e) {
  return js(Gs(e));
}
const kl = "lw:flex lw:flex-row lw:items-center lw:gap-2 lw:min-w-0 lw:shrink-0 lw:[&_svg]:text-inherit lw:[&_svg]:fill-current", Ys = ({
  logo: e,
  title: t,
  appName: n,
  onClick: l,
  color: r,
  testId: s,
  menuOpen: i
}) => {
  const a = /* @__PURE__ */ y(ve, { children: [
    t ? /* @__PURE__ */ o(
      "h6",
      {
        className: "lw:overflow-hidden lw:text-ellipsis lw:whitespace-nowrap lw:text-[18px] lw:leading-none lw:font-semibold lw:uppercase",
        style: { color: r },
        children: t
      }
    ) : null,
    e
  ] });
  return l ? /* @__PURE__ */ o(
    "button",
    {
      type: "button",
      onClick: l,
      "aria-label": i === void 0 ? `${n} home` : `${n}: switch platform`,
      ...i !== void 0 && {
        "aria-haspopup": "menu",
        "aria-expanded": i
      },
      "data-testid": s,
      className: v(
        kl,
        "lw:cursor-pointer lw:rounded-lg lw:px-1 lw:-mx-1 lw:outline-none lw:hover:bg-accent lw:focus-visible:outline-2 lw:focus-visible:outline-solid lw:focus-visible:outline-offset-2 lw:focus-visible:outline-(--lw-brand-color)"
      ),
      style: { color: r, "--lw-brand-color": r },
      children: a
    }
  ) : /* @__PURE__ */ o("div", { "data-testid": s, className: kl, style: { color: r }, children: a });
}, Wn = Ys, gr = c.createContext(void 0), qs = () => typeof document < "u" && document.documentElement.getAttribute("data-color-scheme") === "dark", Vs = (e) => {
  if (typeof MutationObserver > "u" || typeof document > "u")
    return () => {
    };
  const t = new MutationObserver(e);
  return t.observe(document.documentElement, {
    attributes: !0,
    attributeFilter: ["data-color-scheme"]
  }), () => t.disconnect();
}, Ve = () => {
  const e = c.useContext(gr), t = c.useSyncExternalStore(
    Vs,
    qs,
    () => !1
  );
  return e ? e === "dark" : t;
}, dn = () => ({
  "data-lw-scope": "",
  "data-lw-theme": Ve() ? "dark" : "light"
}), br = c.forwardRef(({ className: e, sideOffset: t = 4, arrow: n = !1, children: l, ...r }, s) => {
  const i = dn();
  return /* @__PURE__ */ o(Rt.Portal, { children: /* @__PURE__ */ y(
    Rt.Content,
    {
      ref: s,
      ...i,
      "data-slot": "tooltip-content",
      sideOffset: t,
      className: v(
        "lw:z-[1500] lw:max-w-xs lw:rounded-md lw:bg-tooltip lw:px-2 lw:py-1 lw:text-xs lw:font-medium lw:text-tooltip-foreground lw:animate-in lw:fade-in-0 lw:zoom-in-95 lw:data-[state=closed]:animate-out lw:data-[state=closed]:fade-out-0 lw:data-[state=closed]:zoom-out-95",
        e
      ),
      ...r,
      children: [
        l,
        n ? /* @__PURE__ */ o(
          Rt.Arrow,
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
br.displayName = "TooltipContent";
function qe({
  title: e,
  children: t,
  side: n = "top",
  align: l,
  sideOffset: r,
  open: s,
  onOpenChange: i,
  delayDuration: a = 300,
  contentClassName: u,
  contentStyle: d,
  disabled: p = !1,
  arrow: w = !1,
  disableHoverableContent: g = !0
}) {
  const f = e == null || e === "" || e === !1, [h, _] = c.useState(!1);
  (p || f) && h && _(!1);
  const S = (x) => {
    s === void 0 && _(x), i == null || i(x);
  };
  return /* @__PURE__ */ o(
    Rt.Provider,
    {
      delayDuration: a,
      disableHoverableContent: g,
      children: /* @__PURE__ */ y(
        Rt.Root,
        {
          open: p || f ? !1 : s ?? h,
          onOpenChange: S,
          children: [
            /* @__PURE__ */ o(Rt.Trigger, { asChild: !0, children: t }),
            f ? null : /* @__PURE__ */ o(
              br,
              {
                side: n,
                align: l,
                sideOffset: r,
                className: u,
                style: d,
                arrow: w,
                children: e
              }
            )
          ]
        }
      )
    }
  );
}
const bo = (e, t) => (n) => {
  e == null || e(n), t(n);
}, Zs = ({
  children: e,
  onOpenChange: t,
  ...n
}) => {
  const [l, r] = c.useState(!1), s = c.useRef(!1), i = c.useRef(!1), a = c.Children.only(e), u = c.cloneElement(a, {
    onPointerEnter: bo(a.props.onPointerEnter, () => {
      s.current = !0;
    }),
    onPointerLeave: bo(a.props.onPointerLeave, () => {
      s.current = !1, i.current = !1;
    }),
    onClickCapture: bo(a.props.onClickCapture, () => {
      i.current = !0, r(!1);
    })
  });
  return /* @__PURE__ */ o(
    qe,
    {
      ...n,
      open: l,
      onOpenChange: (d) => {
        d && (!s.current || i.current) || (r(d), t == null || t(d));
      },
      children: u
    }
  );
}, Mn = Zs, Do = !1, Ot = (e) => e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey, Tt = (e) => {
  var t;
  return !!((t = e.subitems) != null && t.length);
}, St = (e, t) => e ? `${e}/${t.text}` : t.text, st = (e, t) => {
  var n;
  return t ? e.path && t === e.path ? !0 : ((n = e.subitems) == null ? void 0 : n.some((l) => st(l, t))) ?? !1 : !1;
}, je = (e, t) => !!(t && e.path === t), Xo = (e, t) => (e ?? []).flatMap((n) => {
  const l = n.icon ?? t;
  return Tt(n) ? Xo(n.subitems, l) : n.path ? [{ sub: n, icon: l }] : [];
}), Lo = (e) => {
  const t = Kn(e);
  if (!t)
    return "#ffffff";
  const [n, l, r] = t.map((i) => {
    const a = i / 255;
    return a <= 0.03928 ? a / 12.92 : ((a + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * n + 0.7152 * l + 0.0722 * r > 0.5 ? "#0b1f1c" : "#ffffff";
}, en = (e) => {
  const t = Kn(e);
  if (!t)
    return "rgba(1, 88, 79, 0.12)";
  const [n, l, r] = t;
  return `rgba(${n}, ${l}, ${r}, 0.14)`;
}, it = (e, t) => {
  const n = Kn(e);
  return n ? `rgba(${n[0]}, ${n[1]}, ${n[2]}, ${t})` : e;
}, Kn = (e) => {
  let t = e.trim().replace(/^#/, "");
  if (t.length === 3 && (t = t.split("").map((l) => l + l).join("")), t.length !== 6 || /[^0-9a-fA-F]/.test(t))
    return null;
  const n = parseInt(t, 16);
  return [n >> 16 & 255, n >> 8 & 255, n & 255];
}, xr = (e) => e.replace(/_/g, " ").split(/\s+/).filter(Boolean).join(" ").toUpperCase(), Ko = (e) => e ? "rgba(255, 255, 255, 0.12)" : "rgba(15, 23, 42, 0.1)", Js = (e) => e ? "0 12px 32px -8px rgba(0, 0, 0, 0.6)" : "0 12px 32px -8px rgba(15, 23, 42, 0.18), 0 2px 6px rgba(15, 23, 42, 0.06)", Qs = "lw-tile-in", Ie = "lw-motion-none", vr = "lw-motion-fade", yr = "lw-motion-fade-fast", nt = 6, jo = "9, 193, 174", Er = c.createContext(
  void 0
), jn = c.createContext(
  void 0
), Yo = (e) => c.useContext(jn) ?? e, Yn = () => {
  const e = c.useContext(Er), t = e ? Kn(e) : null;
  return t ? t.join(", ") : jo;
}, ea = (e, t, n = jo) => ({
  // Solid: the surface colour, a hairline edge and a shadow
  className: "lw:relative",
  style: {
    backgroundColor: t,
    boxShadow: `${Js(e)}, 0 0 0 1px ${Ko(e)}`
  }
}), qo = (e, t) => ({
  className: "lw:rounded-md lw:border lw:border-solid lw:px-2.5 lw:py-1.5 lw:text-[0.8125rem] lw:leading-[1.4] lw:font-semibold",
  style: {
    color: e ? "#ffffff" : "#0b1f1c",
    backgroundColor: t ?? (e ? "rgb(30, 36, 48)" : "#ffffff"),
    borderColor: Ko(e),
    boxShadow: e ? "0 6px 16px -6px rgba(0, 0, 0, 0.6)" : "0 6px 16px -6px rgba(15, 23, 42, 0.2)"
  }
}), Nr = (e) => e ? "#ffffff" : "#0b1f1c", Vo = "lw-glass-grow", Zo = "lw-content-in", Sr = (e, t = jo, n = `rgba(${t}, 0.2)`) => ({
  // Solid: a flat tint of the accent
  background: `rgba(${t}, ${e ? 0.2 : 0.12})`,
  boxShadow: "none"
}), _r = (e, t, n = "solid") => n === "solid" ? { background: e, boxShadow: "none" } : {
  background: it(e, t ? 0.16 : 0.1),
  boxShadow: `inset 0 0 0 1px ${it(e, 0.45)}`
}, ta = (e, t) => {
  const n = (l) => ({
    className: "lw-glass-well",
    style: {
      "--lw-well-bg": l.bg,
      "--lw-well-shadow": l.shadow,
      "--lw-well-hover-bg": l.hoverBg,
      "--lw-well-focus-bg": l.focusBg,
      "--lw-well-focus-shadow": l.focusShadow
    }
  });
  {
    const l = `inset 0 0 0 1px ${Ko(e)}`, r = e ? "rgba(255, 255, 255, 0.06)" : "#ffffff";
    return n({
      bg: e ? "rgba(255, 255, 255, 0.04)" : "#ffffff",
      shadow: l,
      hoverBg: r,
      focusBg: r,
      focusShadow: `${l}, 0 0 0 3px ${t}`
    });
  }
}, na = 100, Rr = 80, Pn = 56, Zt = 72, tn = 64, Re = 44, Mo = 24, qn = 4, at = 8, Tr = 1.4, Ar = nt, oa = tn + 2 * at, Cr = { xs: 2, md: "18px" }, la = ["xs", "sm", "md", "lg", "xl"], ra = 8, Dl = (e) => typeof e == "number" ? `${e * ra}px` : e, Or = (e) => typeof e == "object" ? Object.fromEntries(
  la.filter((t) => e[t] !== void 0).map((t) => [
    `--lw-cp-${t}`,
    Dl(e[t])
  ])
) : { "--lw-cp-xs": Dl(e) }, nn = (e, t) => e === "flyout" && (t === "collapsible" || t === "panel"), sa = (e, t, n) => e && nn(t, n), Ir = ({
  showSidebar: e,
  isMobile: t,
  sidebarVariant: n,
  sidebarSubmenu: l,
  sidebarAutoHide: r = !1
}) => !e || t ? 0 : n === "rail-labeled" ? Rr : nn(l, n) ? r ? 0 : tn + 2 * at : n === "collapsible" || n === "panel" ? Zt : na, Vn = (e, t) => e ?? (t ? "hsl(220, 30%, 7%)" : "#ffffff"), $r = (e, t) => e ?? (t ? "hsl(220, 35%, 9%)" : "#f2f9fc"), kr = { stiffness: 320, damping: 24 }, Dr = { stiffness: 320, damping: 28 }, Jo = { stiffness: 520, damping: 20 }, Qo = { stiffness: 380, damping: 36 }, Zn = { stiffness: 260, damping: 28 }, aa = "cubic-bezier(0.32, 1.28, 0.52, 1)", ia = 420, Ll = 60, ca = (() => {
  try {
    return typeof CSS < "u" && typeof CSS.supports == "function" && CSS.supports("animation-timing-function", "linear(0, 1)");
  } catch {
    return !1;
  }
})(), Ml = /* @__PURE__ */ new Map(), $e = ({
  stiffness: e,
  damping: t,
  mass: n = 1
}) => {
  const l = `${e}/${t}/${n}`, r = Ml.get(l);
  if (r)
    return r;
  if (!ca)
    return { easing: aa, duration: ia };
  const s = 1 / 600;
  let i = 0, a = 0, u = 0, d = 1 / Ll;
  const p = [0];
  for (; u < 3; ) {
    const g = (-e * (i - 1) - t * a) / n;
    if (a += g * s, i += a * s, u += s, u >= d && (p.push(i), d += 1 / Ll, Math.abs(i - 1) < 1e-3 && Math.abs(a) < 0.01))
      break;
  }
  p[p.length - 1] = 1;
  const w = {
    easing: `linear(${p.map((g) => Number(g.toFixed(4))).join(", ")})`,
    duration: Math.round(u * 1e3)
  };
  return Ml.set(l, w), w;
}, on = (e) => !!(e && typeof e.animate == "function"), It = () => typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, da = (e) => {
  !e || typeof e.getAnimations != "function" || e.getAnimations({ subtree: !1 }).forEach((t) => t.cancel());
}, ua = (e, t = 1.14) => {
  if (!on(e) || It())
    return;
  const n = $e(Jo);
  e.animate(
    [
      { transform: "scale(1)", easing: "cubic-bezier(0.2, 0, 0, 1)" },
      { transform: `scale(${t})`, offset: 0.18, easing: n.easing },
      { transform: "scale(1)" }
    ],
    { duration: Math.round(n.duration / 0.82) }
  );
}, wa = 1.6, Lr = 110, ln = 110, fa = 6, lt = $e(Qo), ma = (e, t = Lr) => e >= t ? 0 : (1 + Math.cos(Math.PI * e / t)) / 2, Mr = (e, t) => {
  const { offsetWidth: n, offsetHeight: l } = e;
  if (!(n > 0 && l > 0))
    return 1 / 0;
  const r = t.getBoundingClientRect(), s = r.left + t.clientLeft, i = r.top + t.clientTop, a = e.getBoundingClientRect(), u = a.left + a.width / 2, d = a.top + a.height / 2, p = Math.min(
    u - n / 2 - s,
    s + t.clientWidth - (u + n / 2)
  ), w = Math.min(
    d - l / 2 - i,
    i + t.clientHeight - (d + l / 2)
  );
  return Math.min(1 + 2 * p / n, 1 + 2 * w / l);
}, Pr = (e, {
  enabled: t,
  axis: n,
  itemSelector: l,
  glyphSelector: r,
  transition: s,
  maxScale: i = wa,
  reach: a = Lr,
  carrierSelector: u,
  spacing: d = 0,
  hoveredOnly: p = !1,
  boundsRef: w
}) => {
  const g = c.useRef(0), f = c.useRef(
    /* @__PURE__ */ new WeakMap()
  ), h = c.useRef(/* @__PURE__ */ new Set()), _ = c.useRef(null), S = (A) => {
    var I;
    _.current !== A && ((I = _.current) == null || I.removeAttribute("data-dock-hovered"), A == null || A.setAttribute("data-dock-hovered", ""), _.current = A);
  }, x = c.useRef(/* @__PURE__ */ new Set()), E = s ? `, ${s}` : "", R = p ? `${lt.duration}ms ${lt.easing}` : `${ln}ms ease-out`, C = (A) => u ? A.closest(u) : null, N = (A) => {
    const [I = "0", P = "0"] = A.split(" ").filter(Boolean);
    return n === "x" ? parseFloat(I) || 0 : parseFloat(P) || 0;
  }, b = (A) => {
    const I = C(A);
    if (!I)
      return 0;
    const P = getComputedStyle(I).translate;
    return N(
      P && P !== "none" ? P : I.style.translate
    );
  }, T = (A, I) => {
    var H;
    const J = (n === "x" ? A.offsetWidth : A.offsetHeight) * (Number(A.style.scale) || 1) / 2, U = O(A) + N(((H = C(A)) == null ? void 0 : H.style.translate) ?? "");
    return Math.max(0, Math.abs(I - U) - J);
  }, O = (A) => {
    const I = A.getBoundingClientRect();
    return (n === "x" ? I.left + I.width / 2 : I.top + I.height / 2) - b(A);
  }, K = (A) => {
    const I = A.getBoundingClientRect();
    return Array.from(A.querySelectorAll(l)).filter((P) => {
      var te;
      const J = (te = P.parentElement) == null ? void 0 : te.closest(l);
      if (J && A.contains(J))
        return !1;
      const U = P.getBoundingClientRect(), H = O(P), ae = n === "x" ? H : U.left + U.width / 2, q = n === "x" ? U.top + U.height / 2 : H;
      return U.width > 0 && ae >= I.left && ae <= I.right && q >= I.top && q <= I.bottom;
    }).map((P) => ({
      item: P,
      glyph: r ? P.querySelector(r) : P
    })).filter(
      (P) => P.glyph !== null
    );
  }, L = (A, I) => {
    if (I === A)
      return i;
    let P = f.current.get(I);
    if (P === void 0) {
      const H = Number(I.style.scale) || 1, ae = I.getBoundingClientRect();
      P = { width: ae.width / H, height: ae.height / H }, f.current.set(I, P);
    }
    if (!(P.width > 0 && P.height > 0))
      return 1;
    const J = A.getBoundingClientRect(), U = Math.min(
      J.width / P.width,
      J.height / P.height
    );
    return Math.max(1, Math.min(U, i));
  }, F = (A) => {
    const I = w == null ? void 0 : w.current;
    return I != null && I.contains(A) ? Mr(A, I) : 1 / 0;
  }, $ = () => {
    var A, I, P, J;
    cancelAnimationFrame(g.current), h.current.forEach((U) => {
      U.style.transition = `scale ${lt.duration}ms ${lt.easing}${E}`, U.style.scale = "";
    }), h.current.clear(), S(null), x.current.forEach((U) => {
      U.style.transition = `translate ${lt.duration}ms ${lt.easing}`, U.style.translate = "", U.style.removeProperty("--dock-scale");
    }), x.current.clear(), (A = e.current) == null || A.style.setProperty(
      "--dock-scale-timing",
      `${lt.duration}ms ${lt.easing}`
    ), (I = e.current) == null || I.style.removeProperty("--dock-spread"), (P = e.current) == null || P.style.removeProperty("--dock-max-scale"), (J = e.current) == null || J.style.removeProperty("--dock-active-scale");
  }, X = (A, I, P) => {
    const J = n === "x" ? I : P, U = K(A).map(({ item: q, glyph: te }) => {
      const ie = O(q), ne = p ? q === _.current ? 1 : 0 : ma(Math.abs(J - ie), a), ce = 1 + (Math.max(1, Math.min(L(q, te), F(te))) - 1) * ne;
      te.style.transition = `scale ${R}${E}`, ce > 1.001 ? (te.style.scale = ce.toFixed(3), h.current.add(te)) : h.current.has(te) && (te.style.scale = "", h.current.delete(te));
      const Ee = n === "x" ? q.offsetWidth : q.offsetHeight, ge = (ce - 1) * Ee + 2 * d * ne;
      return { item: q, centre: ie, scale: ce, growth: ge };
    });
    A.style.setProperty("--dock-scale-timing", R), A.style.setProperty(
      "--dock-max-scale",
      Math.max(1, ...U.map(({ scale: q }) => q)).toFixed(3)
    );
    const H = U.find(({ item: q }) => q.dataset.active === "true");
    if (A.style.setProperty(
      "--dock-active-scale",
      ((H == null ? void 0 : H.scale) ?? 1).toFixed(3)
    ), !u)
      return;
    const ae = U.reduce((q, { growth: te }) => q + te, 0);
    A.style.setProperty("--dock-spread", `${ae.toFixed(1)}px`), U.forEach(({ item: q, centre: te, scale: ie, growth: ne }) => {
      const ee = C(q);
      if (!ee)
        return;
      const ce = U.reduce(
        (Ee, ge) => ge.centre < te ? Ee + ge.growth : Ee,
        ne / 2
      );
      ee.style.transition = `translate ${R}`, Math.abs(ce) > 0.1 || ie > 1.001 ? (ee.style.translate = n === "x" ? `${ce.toFixed(1)}px 0` : `0 ${ce.toFixed(1)}px`, ee.style.setProperty("--dock-scale", ie.toFixed(3)), x.current.add(ee)) : x.current.has(ee) && (ee.style.translate = "", ee.style.removeProperty("--dock-scale"), x.current.delete(ee));
    });
  }, oe = (A) => {
    if (A.pointerType && A.pointerType !== "mouse" || It())
      return;
    const I = A.currentTarget, { clientX: P, clientY: J } = A;
    cancelAnimationFrame(g.current), g.current = requestAnimationFrame(() => {
      const U = I.getBoundingClientRect(), H = n === "x" ? J : P, [ae, q] = n === "x" ? [U.top, U.bottom] : [U.left, U.right];
      if (H < ae || H > q) {
        $();
        return;
      }
      if (p) {
        const te = n === "x" ? P : J, ie = _.current;
        if (!(ie && I.contains(ie) && T(ie, te) <= fa)) {
          let ee = null, ce = 1 / 0;
          K(I).forEach(({ item: Ee }) => {
            const ge = T(Ee, te);
            ge < ce && (ee = Ee, ce = ge);
          }), ee && S(ee);
        }
      }
      X(I, P, J);
    });
  }, B = (A) => {
    const I = e.current;
    if (!t || !I || It())
      return;
    p && S(A);
    const P = A.getBoundingClientRect();
    X(I, P.left + P.width / 2, P.top + P.height / 2);
  };
  return c.useEffect(() => {
    t || $();
  }, [t]), c.useEffect(() => () => cancelAnimationFrame(g.current), []), {
    containerProps: t ? { onPointerMove: oe, onPointerLeave: $, onScrollCapture: $ } : {},
    swellOn: B,
    settle: $
  };
}, rn = "data-rail-item", Fr = `[${rn}], button, [role="button"]`, un = c.createContext(!1), el = () => {
  const e = c.useContext(un), t = Ve(), n = c.useContext(jn);
  if (!e)
    return {};
  const l = qo(t, n);
  return {
    arrow: !1,
    contentClassName: l.className,
    contentStyle: l.style,
    sideOffset: 6
  };
}, At = $e(Qo), tl = ({
  enabled: e,
  isDark: t,
  selector: n,
  size: l,
  radius: r,
  pinSelector: s,
  pinKey: i = null
}) => {
  const a = c.useRef(null), u = Yn(), [d, p] = c.useState(null), w = c.useRef(null), g = c.useRef(null), f = (N, b) => {
    g.current = b;
    const T = b.getBoundingClientRect(), O = N.getBoundingClientRect(), K = l ?? T.width, L = l ?? T.height, F = {
      top: Math.round(T.top - O.top + (T.height - L) / 2),
      left: Math.round(T.left - O.left + (T.width - K) / 2),
      width: Math.round(K),
      height: Math.round(L)
    };
    p(
      ($) => $ && $.visible && $.top === F.top && $.left === F.left && $.width === F.width && $.height === F.height ? $ : { ...F, visible: !0, instant: !($ != null && $.visible) }
    );
  }, h = (N, b) => {
    var O;
    const T = (O = b == null ? void 0 : b.closest) == null ? void 0 : O.call(b, n);
    return T && N.contains(T) ? T : null;
  }, _ = (N) => {
    if (!e)
      return;
    const b = h(N.currentTarget, N.target);
    b && f(N.currentTarget, b);
  }, S = (N) => {
    if (!e)
      return;
    const b = h(N.currentTarget, N.target);
    b && N.target.matches(":focus-visible") && f(N.currentTarget, b);
  }, x = () => {
    var T;
    const N = (T = a.current) == null ? void 0 : T.parentElement, b = s && (N == null ? void 0 : N.querySelector(s));
    return N && b ? { container: N, item: b } : null;
  }, E = () => {
    const N = x();
    if (N) {
      f(N.container, N.item);
      return;
    }
    g.current = null, p((b) => b != null && b.visible ? { ...b, visible: !1 } : b);
  };
  c.useEffect(() => {
    var b, T;
    if (!e)
      return;
    const N = x();
    N ? f(N.container, N.item) : (T = (b = a.current) == null ? void 0 : b.parentElement) != null && T.matches(":hover") || E();
  }, [e, i]);
  const R = (N) => {
    const b = N.relatedTarget;
    (!b || !N.currentTarget.contains(b)) && (N.currentTarget.matches(":hover") || E());
  };
  return c.useEffect(() => {
    const N = a.current;
    if (!(d != null && d.visible)) {
      w.current = null;
      return;
    }
    const b = w.current;
    if (w.current = d.top, !on(N) || It() || b === null || d.instant)
      return;
    const T = Math.min(Math.abs(d.top - b) / 600, 0.08);
    T && N.animate(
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
      { duration: At.duration, easing: "ease-out" }
    );
  }, [d == null ? void 0 : d.top, d == null ? void 0 : d.visible, d == null ? void 0 : d.instant]), {
    lens: e && d ? /* @__PURE__ */ o(
      "div",
      {
        ref: a,
        "aria-hidden": !0,
        "data-glass-lens": "",
        "data-visible": d.visible ? "true" : "false",
        className: v(
          "lw:pointer-events-none lw:absolute lw:top-0 lw:left-0",
          vr
        ),
        style: {
          ...Sr(t, u),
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
          transition: d.instant ? `opacity 160ms ease, scale var(--dock-scale-timing, ${ln}ms ease-out)` : `translate ${At.duration}ms ${At.easing}, width 220ms ease, height 220ms ease, opacity 160ms ease, scale var(--dock-scale-timing, ${ln}ms ease-out)`
        }
      }
    ) : null,
    // A scroll inside the container moves the items out from under it
    containerProps: e ? {
      onMouseOver: _,
      onMouseLeave: E,
      onFocus: S,
      onBlur: R,
      onScrollCapture: E
    } : {}
  };
}, pa = (e, t, n = null) => {
  const l = tl({
    enabled: e,
    isDark: t,
    selector: Fr,
    // The rail's buttons exactly, so the hover sits on the item
    size: Re,
    radius: nt,
    pinSelector: `[${rn}][data-open="true"]`,
    pinKey: n
  });
  return {
    ...l,
    lens: l.lens ? c.cloneElement(l.lens, {
      "data-testid": "sidebar-rail-lens"
    }) : null
  };
}, ha = (e, t) => {
  let n = 0, l = 0, r = e;
  for (; r && r !== t; ) {
    n += r.offsetTop, l += r.offsetLeft;
    const a = r.offsetParent;
    for (let u = r.parentElement; u && u !== t && (n -= u.scrollTop, l -= u.scrollLeft, u !== a); u = u.parentElement)
      ;
    r = a;
  }
  if (r === t && e.offsetWidth)
    return {
      top: Math.round(n),
      left: Math.round(l),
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
}, Pl = ({
  enabled: e,
  isDark: t,
  color: n,
  containerRef: l
}) => {
  const r = c.useRef(null), [s, i] = c.useState(null), a = c.useRef(null), u = c.useCallback(
    (p) => {
      const w = l.current;
      if (!e || !w)
        return;
      const g = w.querySelector(
        `[${rn}][data-active="true"]`
      );
      if (!g) {
        i(
          (h) => h != null && h.visible ? { ...h, visible: !1 } : h
        );
        return;
      }
      const f = ha(g, w);
      i(
        (h) => h && h.visible && h.top === f.top && h.left === f.left && h.width === f.width && h.height === f.height ? h : {
          ...f,
          visible: !0,
          instant: p || !(h != null && h.visible)
        }
      );
    },
    [e, l]
  );
  return c.useLayoutEffect(() => {
    u(!1);
  }), c.useEffect(() => {
    const p = l.current;
    if (!e || !p)
      return;
    let w = 0;
    const g = () => {
      cancelAnimationFrame(w), w = requestAnimationFrame(() => u(!1));
    }, f = typeof ResizeObserver > "u" ? null : new ResizeObserver(() => u(!0));
    f == null || f.observe(p);
    const h = typeof MutationObserver > "u" ? null : new MutationObserver(g);
    return h == null || h.observe(p, {
      subtree: !0,
      childList: !0,
      attributes: !0,
      attributeFilter: ["data-active", "class", "hidden"]
    }), () => {
      cancelAnimationFrame(w), f == null || f.disconnect(), h == null || h.disconnect();
    };
  }, [e, l, u]), c.useEffect(() => {
    const p = r.current;
    if (!(s != null && s.visible)) {
      a.current = null;
      return;
    }
    const w = a.current;
    if (a.current = s.top, w === null || s.instant || !on(p) || It())
      return;
    const g = Math.min(Math.abs(s.top - w) / 600, 0.08);
    g && p.animate(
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
      { duration: At.duration, easing: "ease-out" }
    );
  }, [s == null ? void 0 : s.top, s == null ? void 0 : s.visible, s == null ? void 0 : s.instant]), { glass: e && s ? /* @__PURE__ */ o(
    "div",
    {
      ref: r,
      "aria-hidden": !0,
      "data-active-glass": "",
      "data-testid": "sidebar-rail-active",
      "data-visible": s.visible ? "true" : "false",
      className: v(
        "lw:pointer-events-none lw:absolute lw:top-0 lw:left-0",
        vr
      ),
      style: {
        ..._r(n, t),
        borderRadius: `${nt}px`,
        width: s.width,
        height: s.height,
        translate: `${s.left}px ${s.top}px`,
        // Swells with its item (useDockMagnify); fades in and out at
        // its item's size, never popping from smaller
        scale: "var(--dock-active-scale, 1)",
        opacity: s.visible ? 1 : 0,
        // Its scale on the item's own timing, swelling and settling
        // (useDockMagnify), so the two move as one
        transition: s.instant ? `opacity 160ms ease, scale var(--dock-scale-timing, ${ln}ms ease-out)` : `translate ${At.duration}ms ${At.easing}, width 220ms ease, height 220ms ease, opacity 160ms ease, scale var(--dock-scale-timing, ${ln}ms ease-out)`
      }
    }
  ) : null };
}, Oe = 52, xo = 2, ga = 10, ba = Oe / 2, vo = "[data-flyout-tile]", nl = 4, ol = 32, Po = ol + nl, xa = 104, Ut = 24, Br = "background 160ms ease, color 160ms ease, transform 120ms ease", va = 10, zr = 10, Fl = zr + 2, ya = 18, Bl = 1.08, Ea = (e) => {
  for (let t = e.parentElement; t; t = t.parentElement) {
    const { overflowY: n } = getComputedStyle(t);
    if (n === "auto" || n === "scroll")
      return t;
  }
  return null;
}, Na = (e) => {
  const t = Ea(e);
  if (!t)
    return Bl;
  const n = Mr(e, t);
  return Math.min(Bl, n / Math.min(n, Tr));
}, Sa = 1190, _a = 1195, Ra = 1355, zl = 120, Ta = 220, Hl = 200, Wl = 8, Gl = $e(kr), Ye = $e(Qo), Ul = $e(Zn), Xl = 8192, Aa = ({ left: e, top: t, width: n, height: l, radius: r }) => {
  const s = Math.min(r, n / 2, l / 2), i = e + n, a = t + l, u = `A ${s} ${s} 0 0 1`;
  return `path(evenodd, 'M 0 0 H ${Xl} V ${Xl} H 0 Z M ${e + s} ${t} H ${i - s} ${u} ${i} ${t + s} V ${a - s} ${u} ${i - s} ${a} H ${e + s} ${u} ${e} ${a - s} V ${t + s} ${u} ${e + s} ${t} Z')`;
}, Ca = ({
  group: e,
  groupKey: t,
  anchor: n,
  railEdge: l,
  railShape: r,
  activePath: s,
  focusFirst: i = !1,
  onNavigate: a,
  onClose: u,
  panelProps: d,
  accentColor: p,
  activeBackgroundColor: w,
  activeForegroundColor: g,
  solidSurface: f
}) => {
  var ze;
  const h = Ve(), _ = dn(), S = !!(e && n), x = c.useRef(null);
  e && t && (x.current = { group: e, key: t });
  const E = x.current, R = c.useRef(null);
  n && (R.current = { anchor: n, railEdge: l });
  const [C, N] = c.useState(S);
  S && !C && N(!0);
  const [b, T] = c.useState(S);
  S && !b && T(!0), c.useEffect(() => {
    if (S)
      return;
    const M = setTimeout(() => T(!1), Hl);
    return () => clearTimeout(M);
  }, [S]);
  const O = c.useRef(null), [K, L] = c.useState({
    x: 0,
    y: 0
  }), F = c.useCallback(() => {
    const M = R.current, Y = O.current;
    if (!M || !Y)
      return;
    const D = M.anchor.getBoundingClientRect(), Z = Y.offsetHeight, Q = Math.round(M.railEdge + va), ue = D.top + D.height / 2 - Z / 2, pe = window.innerHeight - Z - Wl, ye = Math.round(
      Math.max(Wl, Math.min(ue, pe))
    );
    L((Se) => Se.x === Q && Se.y === ye ? Se : { x: Q, y: ye });
  }, []);
  c.useLayoutEffect(() => {
    if (!C)
      return;
    F(), window.addEventListener("resize", F), window.addEventListener("scroll", F, !0);
    const M = typeof ResizeObserver > "u" || !O.current ? null : new ResizeObserver(F);
    return M && O.current && M.observe(O.current), () => {
      window.removeEventListener("resize", F), window.removeEventListener("scroll", F, !0), M == null || M.disconnect();
    };
  }, [C, F, n, l, t]), c.useEffect(() => {
    if (!n)
      return;
    const M = Na(n);
    M > 1.001 && ua(n, M);
  }, [n]);
  const [$, X] = c.useState(!1);
  c.useEffect(() => {
    if (!S) {
      X(!1);
      return;
    }
    let M = 0;
    const Y = requestAnimationFrame(() => {
      M = requestAnimationFrame(() => X(!0));
    });
    return () => {
      cancelAnimationFrame(Y), cancelAnimationFrame(M);
    };
  }, [S]);
  const oe = c.useMemo(
    () => E ? Xo(E.group.subitems, E.group.icon) : [],
    [E]
  ), B = c.useRef(null), A = Pr(B, {
    enabled: S,
    axis: "x",
    itemSelector: vo,
    transition: Br,
    // A bigger swell than the rail's: the tiles are the destination
    maxScale: xo,
    // The neighbours make room as it grows, and a little more
    carrierSelector: '[role="menuitem"]',
    spacing: ga,
    // Only the tile under the pointer swells; the rest keep their size
    hoveredOnly: !0
  }), I = c.useRef(void 0), P = c.useCallback((M) => {
    var Q;
    (Q = I.current) == null || Q.call(I), I.current = void 0;
    const Y = M == null ? void 0 : M.parentElement;
    if (!M || !Y || typeof MutationObserver > "u")
      return;
    const D = () => {
      const ue = M.offsetLeft - M.offsetWidth / 2, pe = Math.max(0, -ue), ye = ue + pe, Se = ye + M.offsetWidth;
      let Me = 0;
      const Ge = (we, he, fe) => {
        we < Se && we + he > ye && (Me = Math.max(Me, -fe - Fl));
      }, be = (xo - 1) * Oe / 2;
      Y.querySelectorAll(vo).forEach((we) => {
        Ge(
          we.offsetLeft - be,
          xo * Oe,
          we.offsetTop - be
        );
        const he = we.closest('[role="menuitem"]'), fe = he == null ? void 0 : he.querySelector("[data-flyout-name]"), Ze = fe == null ? void 0 : fe.parentElement;
        fe && Ze && we.dataset.flyoutNameSide === "above" && Ge(
          Ze.offsetLeft,
          fe.offsetWidth,
          Ze.offsetTop + fe.offsetTop - be
        );
      });
      const Te = Me > 0 || pe > 0 ? `calc(-50% + ${pe.toFixed(1)}px) ${(-Me).toFixed(1)}px` : "";
      M.style.translate !== Te && (M.style.translate = Te);
    };
    D();
    const Z = new MutationObserver(D);
    Z.observe(Y, {
      subtree: !0,
      attributes: !0,
      attributeFilter: ["style"]
    }), I.current = () => Z.disconnect();
  }, []), J = c.useRef([]), [U, H] = c.useState([]);
  c.useLayoutEffect(() => {
    const M = () => {
      const D = oe.map(
        (Z, Q) => {
          var ue;
          return ((ue = J.current[Q]) == null ? void 0 : ue.offsetWidth) ?? 0;
        }
      );
      H(
        (Z) => Z.length === D.length && Z.every((Q, ue) => Q === D[ue]) ? Z : D
      );
    };
    if (M(), typeof ResizeObserver > "u")
      return;
    const Y = new ResizeObserver(M);
    return J.current.slice(0, oe.length).forEach((D) => D && Y.observe(D)), () => Y.disconnect();
  }, [oe]);
  const ae = Ia(U, oe.length), q = c.useRef([]), te = oe.findIndex(
    ({ sub: M }) => je(M, s)
  ), [ie, ne] = c.useState(0);
  c.useEffect(() => {
    ne(Math.max(te, 0));
  }, [t]), c.useEffect(() => {
    if (!S || !i)
      return;
    const M = setTimeout(() => {
      var Y;
      return (Y = q.current[0]) == null ? void 0 : Y.focus();
    });
    return () => clearTimeout(M);
  }, [S, i, t]);
  const ee = (M) => {
    var D;
    const Y = Math.max(0, Math.min(M, oe.length - 1));
    ne(Y), (D = q.current[Y]) == null || D.focus();
  }, ce = (M, Y) => {
    var D;
    switch (M.key) {
      case "ArrowRight":
        ee(Y + 1);
        break;
      case "ArrowLeft":
        Y === 0 ? u(!0) : ee(Y - 1);
        break;
      case " ":
        (D = q.current[Y]) == null || D.click();
        break;
      case "Home":
        ee(0);
        break;
      case "End":
        ee(oe.length - 1);
        break;
      case "Tab":
        u(!0);
        break;
      default:
        return;
    }
    M.preventDefault();
  }, Ee = "var(--lw-text-primary)", ge = h ? "#ffffff" : p;
  return /* @__PURE__ */ y(ve, { children: [
    b ? /* @__PURE__ */ o(
      "div",
      {
        "data-testid": "sidebar-flyout-scrim",
        "data-flyout-scrim": "",
        "data-state": S ? "open" : "closed",
        "aria-hidden": !0,
        onClick: () => u(),
        className: v(
          "lw:fixed lw:inset-y-0 lw:right-0",
          S ? "lw:animate-in lw:fade-in-0" : "lw:animate-out lw:fade-out-0 lw:[animation-fill-mode:forwards]"
        ),
        style: {
          left: r ? 0 : `${l}px`,
          // Clicks in the cut-out reach the rail beneath
          ...r ? { clipPath: Aa(r) } : {},
          zIndex: Sa,
          animationDuration: `${S ? Ta : Hl}ms`,
          // The flyout's only surface: a wash from the rail across
          // the page, strongest behind the tiles, fading to the right
          background: h ? "linear-gradient(90deg, rgba(24, 30, 40, 0.97) 0%, rgba(24, 30, 40, 0.9) 30%, rgba(24, 30, 40, 0.6) 55%, rgba(24, 30, 40, 0.2) 100%)" : "linear-gradient(90deg, rgba(236, 239, 243, 0.88) 0%, rgba(236, 239, 243, 0.78) 30%, rgba(236, 239, 243, 0.45) 55%, rgba(236, 239, 243, 0.1) 100%)"
        }
      }
    ) : null,
    C && typeof document < "u" ? hr(
      /* @__PURE__ */ o(
        "div",
        {
          ref: O,
          ..._,
          className: v(
            "lw:fixed lw:top-0 lw:left-0",
            Ie
          ),
          style: {
            zIndex: (ze = R.current) != null && ze.anchor.closest(
              '[data-auto-hide="true"]'
            ) ? Ra : _a,
            transform: `translate(${K.x}px, ${K.y}px)`,
            transition: $ ? `transform ${Ye.duration}ms ${Ye.easing}` : "none"
          },
          children: /* @__PURE__ */ o(
            Oa,
            {
              in: S,
              onExited: () => N(!1),
              panelProps: d,
              groupText: E == null ? void 0 : E.group.text,
              children: E ? /* @__PURE__ */ y(
                "div",
                {
                  ref: B,
                  role: "menu",
                  "aria-label": E.group.text,
                  ...A.containerProps,
                  onBlur: (M) => {
                    M.currentTarget.contains(
                      M.relatedTarget
                    ) || A.settle();
                  },
                  className: v(
                    "lw:relative",
                    Ie
                  ),
                  style: {
                    width: ae.width,
                    height: Po + Oe + nl + ol,
                    // The panel stretches as the dock pushes
                    // the pages along, as the Dock's shelf does
                    marginRight: "var(--dock-spread, 0px)",
                    // In step with the pages it makes room for
                    transition: `margin-right var(--dock-scale-timing, ${Ye.duration}ms ${Ye.easing})`
                  },
                  children: [
                    /* @__PURE__ */ o(
                      "span",
                      {
                        ref: P,
                        "aria-hidden": !0,
                        "data-testid": "sidebar-flyout-heading",
                        className: v(
                          "lw:pointer-events-none lw:absolute lw:bottom-full lw:left-1/2 lw:-translate-x-1/2 lw:text-[1.125rem] lw:leading-normal lw:font-bold lw:tracking-[0.08em] lw:whitespace-nowrap lw:uppercase",
                          Ie
                        ),
                        style: {
                          marginBottom: Fl,
                          transition: `translate var(--dock-scale-timing, ${Ye.duration}ms ${Ye.easing})`,
                          // The pages' own name colour
                          color: Nr(h)
                        },
                        children: E.group.text
                      }
                    ),
                    oe.map(({ sub: M, icon: Y }, D) => /* @__PURE__ */ o(
                      Wr,
                      {
                        ref: (Z) => {
                          q.current[D] = Z;
                        },
                        nameRef: (Z) => {
                          J.current[D] = Z;
                        },
                        tileLeft: ae.tiles[D],
                        nameLeft: ae.names[D],
                        sub: M,
                        icon: Y,
                        index: D,
                        active: je(
                          M,
                          s
                        ),
                        tabIndex: D === ie ? 0 : -1,
                        onClick: (Z) => {
                          Ot(Z) && (Z.preventDefault(), a(M.path), u());
                        },
                        onKeyDown: (Z) => ce(Z, D),
                        onFocus: (Z) => {
                          ne(D);
                          const Q = Z.currentTarget.querySelector(
                            vo
                          );
                          Q && Z.currentTarget.matches(
                            ":focus-visible"
                          ) && A.swellOn(Q);
                        },
                        accentColor: p,
                        activeBackgroundColor: w,
                        activeForegroundColor: g,
                        labelColor: Ee,
                        iconColor: ge,
                        surface: f,
                        isDark: h
                      },
                      M.path
                    ))
                  ]
                },
                E.key
              ) : null
            }
          )
        }
      ),
      document.body
    ) : null
  ] });
}, Oa = ({
  in: e,
  onExited: t,
  panelProps: n,
  groupText: l,
  children: r
}) => {
  const s = c.useRef(null), i = (u) => {
    s.current = u;
    const { ref: d } = n;
    typeof d == "function" ? d(u) : d && (d.current = u);
  }, a = c.useRef(e);
  return a.current = e, c.useLayoutEffect(() => {
    const u = s.current;
    if (da(u), e) {
      on(u) && !It() && u.animate(
        [
          { opacity: 0, transform: "translateX(-8px)" },
          { opacity: 1, transform: "none" }
        ],
        { duration: Ul.duration, easing: Ul.easing }
      );
      return;
    }
    if (!on(u)) {
      t == null || t();
      return;
    }
    let d = !1;
    const p = () => {
      !d && !a.current && (d = !0, t == null || t());
    }, w = setTimeout(p, zl + 100);
    return u.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: zl,
      easing: "ease-in",
      fill: "forwards"
    }).finished.then(p, p), () => clearTimeout(w);
  }, [e]), /* @__PURE__ */ o(
    "div",
    {
      ref: i,
      onMouseEnter: n.onMouseEnter,
      onMouseLeave: n.onMouseLeave,
      "data-testid": "sidebar-flyout",
      "data-group": l,
      className: "lw:relative lw:before:absolute lw:before:inset-y-0 lw:before:left-[-12px] lw:before:w-3 lw:before:content-['']",
      style: { padding: zr },
      children: r
    }
  );
}, Hr = (e) => e % 2 === 1, Ia = (e, t) => {
  const n = [], l = [];
  let r = -Ut, s = -Ut, i = -Ut;
  for (let a = 0; a < t; a += 1) {
    const u = e[a] || Oe, d = Hr(a), p = d ? s : i, w = Math.max(
      r + Ut + Oe / 2,
      p + Ut + u / 2
    );
    r = w + Oe / 2, d ? s = w + u / 2 : i = w + u / 2, n.push(Math.round(w - Oe / 2)), l.push(Math.round(w - u / 2));
  }
  return {
    tiles: n,
    names: l,
    width: Math.round(Math.max(r, s, i, 0))
  };
}, Wr = c.forwardRef(
  ({
    nameRef: e,
    tileLeft: t,
    nameLeft: n,
    sub: l,
    icon: r,
    index: s,
    active: i,
    tabIndex: a,
    onClick: u,
    onKeyDown: d,
    onFocus: p,
    accentColor: w,
    activeBackgroundColor: g,
    activeForegroundColor: f,
    labelColor: h,
    iconColor: _,
    surface: S,
    isDark: x
  }, E) => {
    const R = Hr(s), C = qo(x, S), N = Nr(x), b = {
      animation: `${Qs} ${Gl.duration}ms ${Gl.easing} both`,
      animationDelay: `${s * ya}ms`
    }, T = x ? N : w, O = {
      // Hovered or focused, the tile and its name take the rail's hover
      // colour — a tint of the accent, whatever the accent is — mixed
      // into the surface so it is solid rather than see-through
      "--lw-tile-hover": `color-mix(in srgb, ${w} ${x ? 20 : 12}%, ${S})`,
      "--lw-tile-outline": w,
      // The current page's icon takes the accent's foreground
      "--lw-tile-icon": i ? f : _
    };
    return /* @__PURE__ */ y(
      "a",
      {
        ref: E,
        href: l.path,
        role: "menuitem",
        tabIndex: a,
        "aria-current": i ? "page" : void 0,
        "data-testid": `sidebar-subitem-${l.text}`,
        "data-active": i ? "true" : "false",
        onClick: u,
        onKeyDown: d,
        onFocus: p,
        className: "lw:group/tile lw:pointer-events-none lw:absolute lw:inset-0 lw:block lw:no-underline lw:outline-none",
        style: { ...O, color: h },
        children: [
          /* @__PURE__ */ o(
            "span",
            {
              "data-flyout-bridge": "",
              "aria-hidden": !0,
              className: "lw:pointer-events-auto lw:absolute lw:top-0 lw:block lw:h-full",
              style: { left: t, width: Oe }
            }
          ),
          /* @__PURE__ */ o(
            "span",
            {
              "data-flyout-tile": "",
              "data-flyout-name-side": R ? "above" : "below",
              className: v(
                C.className,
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
                ...C.style,
                // Cards of their own: a surface and a soft shadow, no
                // edge, lifted a little more than a resting label
                border: "none",
                boxShadow: x ? "0 1px 2px rgba(0, 0, 0, 0.5), 0 8px 20px -6px rgba(0, 0, 0, 0.7)" : "0 1px 2px rgba(15, 23, 42, 0.08), 0 8px 20px -6px rgba(15, 23, 42, 0.28)",
                left: t,
                top: Po,
                width: Oe,
                height: Oe,
                borderRadius: ba,
                // Grows about its centre, so the row stays level; its
                // name moves aside to clear it (see the name's slot)
                transformOrigin: "center",
                transition: `scale ${Ye.duration}ms ${Ye.easing}, ${Br}`,
                // The current page: the accent, solid, its icon and text in
                // the accent's foreground — as the current page on the rail
                ...i ? {
                  background: g ?? w,
                  color: f
                } : {},
                ...b
              },
              children: r
            }
          ),
          /* @__PURE__ */ o(
            "span",
            {
              "data-flyout-slot": "",
              className: v(
                "lw:pointer-events-auto lw:absolute lw:flex",
                Ie
              ),
              style: {
                left: n,
                top: R ? 0 : Po + Oe + nl,
                height: ol,
                // Held against its own tile, not floating mid-band; a
                // name too long for the band bleeds away from the tile
                alignItems: R ? "flex-end" : "flex-start",
                // Pushed away from its tile by as much as the tile
                // grows towards it (`--dock-scale`, on the page)
                translate: `0 calc((var(--dock-scale, 1) - 1) * ${R ? -Oe / 2 : Oe / 2}px)`,
                transition: `translate var(--dock-scale-timing, ${Ye.duration}ms ${Ye.easing})`
              },
              children: /* @__PURE__ */ o(
                "span",
                {
                  ref: e,
                  "data-flyout-name": "",
                  "data-text": l.text,
                  className: v(
                    "lw:block lw:px-2 lw:py-0 lw:text-center lw:text-[0.75rem] lw:leading-4 lw:text-balance lw:transition-colors lw:duration-150",
                    "lw:after:invisible lw:after:block lw:after:h-0 lw:after:overflow-hidden lw:after:font-semibold lw:after:content-[attr(data-text)]",
                    i ? "lw:font-semibold" : "lw:font-medium",
                    "lw:group-has-[[data-dock-hovered]]/tile:font-semibold lw:[[role=menu]:not(:has([data-dock-hovered]))_[role=menuitem]:hover_&]:font-semibold lw:group-focus-visible/tile:font-semibold",
                    Ie
                  ),
                  style: {
                    maxWidth: xa,
                    color: i ? T : N,
                    ...b
                  },
                  children: l.text
                }
              )
            }
          )
        ]
      }
    );
  }
);
Wr.displayName = "FlyoutTile";
const $a = Ca;
function sn({
  orientation: e = "horizontal",
  className: t,
  ...n
}) {
  return /* @__PURE__ */ o(
    "div",
    {
      role: "separator",
      "aria-orientation": e,
      "data-slot": "separator",
      className: v(
        "lw:shrink-0 lw:bg-border",
        e === "horizontal" ? "lw:h-px lw:w-full" : "lw:w-px lw:self-stretch",
        t
      ),
      ...n
    }
  );
}
const ka = 50, Gr = 250, Da = (e) => {
  const [t, n] = c.useState(null), l = c.useRef(t);
  l.current = t;
  const r = c.useRef(/* @__PURE__ */ new Map()), s = c.useRef(null), i = c.useRef(void 0), a = c.useRef(void 0), u = () => {
    clearTimeout(i.current), i.current = void 0;
  }, d = () => {
    clearTimeout(a.current), a.current = void 0;
  }, p = (x, E, R = !1) => {
    u(), d(), n({ key: x, pinned: E, focusFirst: R });
  }, w = c.useCallback((x = !1) => {
    var R, C;
    u(), d();
    const E = (R = l.current) == null ? void 0 : R.key;
    n(null), x && E && ((C = r.current.get(E)) == null || C.focus());
  }, []), g = () => {
    u(), !(!l.current || l.current.pinned) && (d(), a.current = setTimeout(() => w(), Gr));
  };
  c.useEffect(() => {
    e || w();
  }, [e, w]), c.useEffect(
    () => () => {
      u(), d();
    },
    []
  );
  const f = t !== null;
  return c.useEffect(() => {
    if (!f)
      return;
    const x = (C) => {
      var b;
      const N = C;
      return N ? (b = s.current) != null && b.contains(N) ? !0 : [...r.current.values()].some((T) => T.contains(N)) : !1;
    }, E = (C) => {
      x(C.target) || w();
    }, R = (C) => {
      var N;
      C.key === "Escape" && w(
        !!((N = s.current) != null && N.contains(document.activeElement))
      );
    };
    return document.addEventListener("pointerdown", E), document.addEventListener("keydown", R), () => {
      document.removeEventListener("pointerdown", E), document.removeEventListener("keydown", R);
    };
  }, [f, w]), {
    state: t,
    close: w,
    triggerProps: (x) => ({
      ref: (E) => {
        E ? r.current.set(x, E) : r.current.delete(x);
      },
      onMouseEnter: () => {
        if (!e)
          return;
        d();
        const E = l.current;
        if (E) {
          E.key !== x && p(x, E.pinned);
          return;
        }
        u(), i.current = setTimeout(
          () => p(x, !1),
          ka
        );
      },
      onMouseLeave: g,
      onClick: (E) => {
        var R;
        if (E.detail === 0) {
          p(x, !0, !0);
          return;
        }
        ((R = l.current) == null ? void 0 : R.key) !== x && p(x, !1);
      },
      onKeyDown: (E) => {
        E.key === "ArrowRight" && (E.preventDefault(), p(x, !0, !0));
      }
    }),
    flyoutProps: {
      ref: s,
      onMouseEnter: d,
      onMouseLeave: g
    },
    onRailLeafEnter: () => {
      u(), l.current && !l.current.pinned && w();
    },
    getTrigger: (x) => r.current.get(x) ?? null
  };
}, La = Da, Ma = 264, Pa = 72, Kl = 64, Fa = "lw:outline-none lw:focus:outline-none lw:focus-visible:outline-none", Ba = 16, za = 14, Ha = 32, Wa = 20, jl = "0.7rem", Rn = $e(Jo), yo = "var(--lw-hover-wash)", Ga = "#ffffff", Xt = (e, t) => ({
  className: v(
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
}), _t = c.forwardRef(
  ({ href: e, disabled: t, ...n }, l) => e ? /* @__PURE__ */ o(
    "a",
    {
      ref: l,
      href: e,
      ...n
    }
  ) : /* @__PURE__ */ o(
    "button",
    {
      ref: l,
      type: "button",
      disabled: t,
      ...n
    }
  )
);
_t.displayName = "RowControl";
const Eo = "lw:relative lw:flex lw:w-full lw:min-w-0 lw:grow lw:items-center lw:justify-start lw:text-left lw:no-underline lw:transition-colors lw:duration-150 lw:outline-none lw:focus-visible:bg-selected lw:disabled:opacity-40", Tn = "lw:inline-flex lw:shrink-0 lw:text-inherit lw:[&_svg]:size-6", An = "lw:my-1 lw:min-w-0 lw:flex-auto", No = v(
  "lw:relative lw:inline-flex lw:shrink-0 lw:items-center lw:justify-center lw:p-2 lw:transition-[background-color,border-radius,color] lw:duration-150 lw:disabled:opacity-40 lw:[&_svg]:size-6",
  Fa
), ft = ({ text: e, variant: t = "body1", center: n = !1, fontSize: l, fontWeight: r }) => {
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
    const p = new ResizeObserver(() => u());
    return p.observe(d), () => p.disconnect();
  }, [u]), /* @__PURE__ */ o(
    qe,
    {
      title: e,
      side: "right",
      arrow: !0,
      delayDuration: 400,
      disabled: !i,
      children: /* @__PURE__ */ o(
        "span",
        {
          ref: s,
          className: v(
            "lw:block lw:overflow-hidden lw:text-ellipsis lw:whitespace-nowrap lw:text-inherit",
            t === "caption" ? "lw:text-xs lw:leading-[1.66]" : "lw:text-sm lw:leading-normal",
            n && "lw:w-full lw:text-center lw:leading-[1.1]"
          ),
          style: {
            ...l ? { fontSize: l } : {},
            ...r ? { fontWeight: r } : {}
          },
          children: e
        }
      )
    }
  );
}, Ua = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 5 8'><path d='M0.5 0.9L4.1 4L0.5 7.1Z' stroke='black' stroke-width='1' stroke-linejoin='round'/></svg>"
)}")`, Xa = 4, Ka = (e) => Math.max(0, Math.min(Xa, Fn - e)), ja = ({
  open: e,
  size: t = Ba
}) => /* @__PURE__ */ o(
  e ? ks : Ds,
  {
    "aria-hidden": !0,
    className: "lw:shrink-0 lw:opacity-75",
    style: { width: t, height: t }
  }
), Yl = ({ open: e }) => /* @__PURE__ */ o(
  $s,
  {
    "aria-hidden": !0,
    className: v(
      "lw:size-5! lw:shrink-0 lw:opacity-75 lw:transition-transform lw:duration-150",
      e && "lw:rotate-90"
    )
  }
), Cn = 600, rt = `${qn}px`, Fn = (tn - Re) / 2, Ya = (e) => {
  const t = Math.max(0, e - Fn);
  return {
    paddingLeft: `${Math.max(0, Fn - t)}px`,
    paddingRight: `${Math.max(0, Fn - e)}px`
  };
};
function qa(e, t) {
  const [n, l] = c.useState(0);
  return c.useLayoutEffect(() => {
    const r = e.current;
    if (!t || !r) {
      l(0);
      return;
    }
    const s = () => {
      const a = getComputedStyle(r), u = parseFloat(a.borderLeftWidth) + parseFloat(a.borderRightWidth);
      l(Math.max(0, r.offsetWidth - r.clientWidth - u));
    };
    if (s(), typeof ResizeObserver > "u")
      return;
    const i = new ResizeObserver(s);
    return i.observe(r), r.firstElementChild && i.observe(r.firstElementChild), () => i.disconnect();
  }, [e, t]), n;
}
function Va(e) {
  const [t, n] = c.useState(!1);
  return c.useLayoutEffect(() => {
    const l = e.current, r = l == null ? void 0 : l.firstElementChild;
    if (!l || !r)
      return;
    const s = () => {
      const a = getComputedStyle(l), u = r.offsetHeight + parseFloat(a.paddingTop) + parseFloat(a.paddingBottom);
      n(u > l.clientHeight + 0.5);
    };
    if (s(), typeof ResizeObserver > "u")
      return;
    const i = new ResizeObserver(s);
    return i.observe(l), i.observe(r), () => i.disconnect();
  }, [e]), t;
}
const On = 8;
function Za(e, t, n) {
  c.useEffect(() => {
    const l = e.current;
    if (!l)
      return;
    const r = (u) => {
      const d = Array.from(
        l.querySelectorAll('[data-active="true"]')
      ).filter((f) => f.offsetHeight > 0).pop();
      if (!d)
        return;
      const p = l.getBoundingClientRect(), w = d.getBoundingClientRect();
      let g = 0;
      w.top < p.top + On ? g = w.top - p.top - On : w.bottom > p.bottom - On && (g = w.bottom - p.bottom + On), g !== 0 && l.scrollBy({ top: g, behavior: u });
    }, s = requestAnimationFrame(() => r("smooth")), i = window.setTimeout(() => r("smooth"), 350), a = typeof ResizeObserver > "u" ? null : new ResizeObserver(() => r("auto"));
    return a == null || a.observe(l), () => {
      cancelAnimationFrame(s), window.clearTimeout(i), a == null || a.disconnect();
    };
  }, [e, t, n]);
}
const Ja = ({
  mainLinks: e,
  secondaryLinks: t = [],
  activePath: n,
  onLinkClick: l,
  onLinkAction: r,
  logo: s,
  title: i,
  onBrandClick: a,
  brandMenuOpen: u,
  showHeaderBar: d = !1,
  headerBackgroundColor: p,
  headerForegroundColor: w,
  brandColor: g,
  activeAccentColor: f = "#01584f",
  activeBackgroundColor: h,
  groupArrowColor: _,
  groupAccentColor: S,
  activeForegroundColor: x,
  foregroundColor: E,
  surfaceBackgroundColor: R,
  flyoutSurfaceColor: C,
  collapsed: N = !1,
  expandedWidth: b = Ma,
  collapsedWidth: T = Pa,
  showLabels: O = !1,
  topInsetPx: K = 0,
  topContent: L,
  footer: F,
  submenuMode: $ = "inline"
}) => {
  var bn;
  const X = Ve(), oe = c.useContext(jn), B = $ === "flyout" && N && !O, A = La(B), I = c.useRef(null), P = c.useRef(null), J = c.useRef(null), U = c.useRef(null);
  Za(U, n, N);
  const H = qa(U, B), ae = Va(U), q = pa(B, X, ((bn = A.state) == null ? void 0 : bn.key) ?? null), te = Pr(I, {
    enabled: B,
    axis: "y",
    itemSelector: Fr,
    maxScale: Tr,
    // One button's pitch: the one under the pointer swells, its
    // neighbours only as the pointer crosses over to them
    reach: Re + qn,
    // Only 4px of padding at the scroller's ends: the first and last
    // buttons swell less, or the last would scroll the rail
    boundsRef: U,
    transition: `transform ${Rn.duration}ms ${Rn.easing}, background-color 160ms ease`
  }), ie = {
    ...q.containerProps,
    ...te.containerProps,
    ...B ? {
      onScrollCapture: () => {
        var m, z;
        (z = (m = q.containerProps).onScrollCapture) == null || z.call(m), te.settle();
      }
    } : {}
  }, ne = h ?? f, ee = Pl({
    enabled: B,
    isDark: X,
    color: ne,
    containerRef: P
  }), ce = Pl({
    enabled: B,
    isDark: X,
    color: ne,
    containerRef: J
  }), Ee = c.useMemo(
    () => e.filter((m) => m.aboveSearch),
    [e]
  ), ge = c.useMemo(
    () => e.filter((m) => !m.aboveSearch),
    [e]
  ), { close: ze } = A;
  c.useEffect(() => {
    ze();
  }, [n, ze]);
  const [M, Y] = c.useState(
    {}
  ), D = x ?? Lo(ne), Z = { bg: ne, fg: D }, Q = S ?? en(f), ue = Vn(R, X), pe = E ?? (X ? "var(--lw-text-primary)" : f), ye = p ?? ue, Se = w ?? (p ? Lo(ye) : E ?? (X ? Ga : f)), Me = en(Se), Ge = (m) => {
    l == null || l(m);
  }, be = (m) => m ? {
    href: m,
    onClick: (z) => {
      Ot(z) && (z.preventDefault(), Ge(m));
    }
  } : {}, Te = (m, z) => {
    Y((G) => ({ ...G, [m]: !z }));
  }, we = (m, z) => M[z] ?? st(m, n), he = (m, z) => Xt(
    {
      fg: m ? D : pe,
      bg: m ? ne : void 0
    },
    m || O ? Z : { bg: z }
  ), fe = (m) => {
    const z = je(m, n), G = he(z, Q), W = /* @__PURE__ */ y(
      _t,
      {
        disabled: !m.path,
        ...be(m.path),
        "data-testid": `sidebar-item-${m.text}`,
        "data-active": z ? "true" : "false",
        "data-selected": z ? "true" : void 0,
        className: v(
          Eo,
          "lw:rounded-lg lw:px-3",
          m.subtitle ? "lw:py-2" : "lw:py-2.5",
          // Room for the action button laid over the row's end
          m.action && "lw:pr-12",
          G.className
        ),
        style: G.style,
        children: [
          /* @__PURE__ */ o(
            "span",
            {
              className: Tn,
              style: { minWidth: m.subtitle ? 48 : 36 },
              children: m.icon
            }
          ),
          /* @__PURE__ */ y(
            "span",
            {
              className: v(An, m.subtitle && "lw:my-0"),
              children: [
                /* @__PURE__ */ o(
                  ft,
                  {
                    text: m.text,
                    fontWeight: Cn
                  }
                ),
                m.subtitle ? /* @__PURE__ */ o("span", { className: "lw:block lw:opacity-85", children: /* @__PURE__ */ o(
                  ft,
                  {
                    text: m.subtitle,
                    fontSize: "0.8125rem"
                  }
                ) }) : null
              ]
            }
          )
        ]
      },
      m.text
    );
    if (!m.action)
      return W;
    const { action: j } = m, V = z ? D : pe;
    return /* @__PURE__ */ y("div", { className: "lw:relative", children: [
      W,
      /* @__PURE__ */ o(Mn, { title: j.label, side: "right", arrow: !0, children: /* @__PURE__ */ o(
        "button",
        {
          type: "button",
          "aria-label": j.label,
          "data-testid": `sidebar-action-${m.text}`,
          onClick: () => {
            j.onClick(), r == null || r();
          },
          className: v(
            "lw:absolute lw:top-1/2 lw:right-2 lw:inline-flex lw:size-[30px] lw:-translate-y-1/2 lw:items-center lw:justify-center lw:rounded-md lw:border lw:border-solid lw:transition-colors lw:[&_svg]:size-[18px]",
            "lw:hover:bg-(--lw-action-hover-bg)",
            // No lingering outline after a click; a clear ring for keyboard focus
            "lw:focus:outline-none lw:focus-visible:outline-2 lw:focus-visible:outline-offset-1 lw:focus-visible:outline-solid lw:focus-visible:outline-(--lw-action-ring)"
          ),
          style: {
            borderColor: z ? "rgba(255, 255, 255, 0.35)" : Q,
            color: V,
            "--lw-action-hover-bg": z ? "rgba(255, 255, 255, 0.15)" : Q,
            "--lw-action-ring": V
          },
          children: j.icon
        }
      ) })
    ] }, m.text);
  }, Ze = (m) => {
    const z = st(m, n), G = je(m, n), W = St("", m), j = we(m, W), V = he(G, Q);
    return /* @__PURE__ */ y(
      "div",
      {
        "data-testid": `sidebar-group-${m.text}`,
        className: "lw:rounded-lg",
        style: {
          backgroundColor: z ? Q : "transparent"
        },
        children: [
          /* @__PURE__ */ y(
            _t,
            {
              onClick: () => Te(W, j),
              "data-testid": `sidebar-item-${m.text}`,
              "data-active": G ? "true" : "false",
              "aria-expanded": j,
              className: v(
                Eo,
                "lw:rounded-lg lw:px-3 lw:py-2.5",
                V.className
              ),
              style: V.style,
              children: [
                /* @__PURE__ */ o("span", { className: Tn, style: { minWidth: 36 }, children: m.icon }),
                /* @__PURE__ */ o("span", { className: An, children: /* @__PURE__ */ o(
                  ft,
                  {
                    text: m.text,
                    fontWeight: Cn
                  }
                ) }),
                /* @__PURE__ */ o(Yl, { open: j })
              ]
            }
          ),
          j ? /* @__PURE__ */ o(
            "div",
            {
              "data-testid": `sidebar-children-${m.text}`,
              className: "lw:pb-1 lw:animate-in lw:fade-in-0",
              children: m.subitems.map(
                (me) => kt(me, W, 1)
              )
            }
          ) : null
        ]
      },
      m.text
    );
  }, kt = (m, z, G) => {
    const W = St(z, m), j = Ha + (G - 1) * Wa, V = v(
      Eo,
      "lw:mx-1 lw:w-[calc(100%-8px)] lw:rounded-lg lw:py-1.5 lw:pr-4"
    );
    if (Tt(m)) {
      const _e = st(m, n), Ae = je(m, n), Ce = we(m, W), xn = he(Ae, yo);
      return /* @__PURE__ */ y("div", { "data-testid": `sidebar-group-${m.text}`, children: [
        /* @__PURE__ */ y(
          _t,
          {
            onClick: () => Te(W, Ce),
            "data-testid": `sidebar-subitem-${m.text}`,
            "data-active": _e ? "true" : "false",
            "aria-expanded": Ce,
            className: v(V, xn.className),
            style: { ...xn.style, paddingLeft: j },
            children: [
              m.icon ? /* @__PURE__ */ o(
                "span",
                {
                  className: Tn,
                  style: { minWidth: 32 },
                  children: m.icon
                }
              ) : null,
              /* @__PURE__ */ o("span", { className: An, children: /* @__PURE__ */ o(
                ft,
                {
                  text: m.text,
                  fontWeight: Cn
                }
              ) }),
              /* @__PURE__ */ o(Yl, { open: Ce })
            ]
          }
        ),
        Ce ? /* @__PURE__ */ o(
          "div",
          {
            "data-testid": `sidebar-children-${m.text}`,
            className: "lw:animate-in lw:fade-in-0",
            children: m.subitems.map(
              (Pe) => kt(Pe, W, G + 1)
            )
          }
        ) : null
      ] }, W);
    }
    const me = je(m, n), xe = he(me, yo);
    return /* @__PURE__ */ y(
      _t,
      {
        disabled: !m.path,
        ...be(m.path),
        "data-testid": `sidebar-subitem-${m.text}`,
        "data-active": me ? "true" : "false",
        "data-selected": me ? "true" : void 0,
        className: v(V, xe.className),
        style: { ...xe.style, paddingLeft: j },
        children: [
          m.icon ? /* @__PURE__ */ o("span", { className: Tn, style: { minWidth: 32 }, children: m.icon }) : null,
          /* @__PURE__ */ o("span", { className: An, children: /* @__PURE__ */ o(
            ft,
            {
              text: m.text,
              fontWeight: Cn
            }
          ) })
        ]
      },
      W
    );
  }, Dt = v(
    "lw:rounded-md! lw:[&_svg]:size-6 lw:hover:bg-transparent! lw:active:[transform:scale(0.88)] lw:active:duration-[90ms] lw:motion-reduce:active:[transform:none]",
    Ie
  ), mt = (m) => ({
    ...m ? { backgroundColor: "transparent" } : {},
    transition: `transform ${Rn.duration}ms ${Rn.easing}, background-color 160ms ease`
  }), pt = qo(X, oe), mn = (m, z, G, W, j, V) => {
    const me = !j, xe = O ? Xt(
      {
        fg: W ? D : pe,
        bg: W ? ne : void 0
      },
      Z
    ) : (
      // Icon-only collapsed rail (collapsible variant): original
      // hover — accent when active, else a subtle tint; no
      // foreground change. The glass rail has no hover of its own.
      Xt(
        {
          fg: W ? D : pe,
          bg: W ? ne : void 0
        },
        B ? void 0 : {
          bg: W ? ne : V != null && V.insideGroup ? yo : Q,
          radius: "8px"
        }
      )
    ), _e = B ? Re : 44, Ae = /* @__PURE__ */ y(
      _t,
      {
        "aria-label": z,
        disabled: me,
        ...be(j),
        onMouseEnter: B ? A.onRailLeafEnter : void 0,
        ...B ? { [rn]: "" } : {},
        "data-testid": (V == null ? void 0 : V.testId) ?? `sidebar-item-${z}`,
        "data-active": W ? "true" : "false",
        className: v(
          No,
          xe.className,
          O ? (
            // 8px padding on all sides of the item container.
            "lw:flex lw:h-auto lw:w-full lw:max-w-full lw:flex-col lw:gap-0.5 lw:rounded-lg lw:p-2 lw:[&_svg]:size-[22px]"
          ) : W ? "lw:rounded-lg" : "lw:rounded-full",
          !O && B && Dt
        ),
        style: {
          ...xe.style,
          ...O ? {} : { width: _e, height: _e },
          ...!O && B ? mt(W) : {}
        },
        children: [
          G,
          O ? /* @__PURE__ */ o(
            ft,
            {
              text: z,
              variant: "caption",
              center: !0,
              fontSize: jl
            }
          ) : null
        ]
      }
    );
    return O ? me ? /* @__PURE__ */ o("span", { children: Ae }, m) : /* @__PURE__ */ o(c.Fragment, { children: Ae }, m) : /* @__PURE__ */ o(
      Mn,
      {
        title: z,
        side: "right",
        arrow: !B,
        ...B ? {
          contentClassName: pt.className,
          contentStyle: pt.style,
          sideOffset: 6
        } : {},
        children: me ? /* @__PURE__ */ o("span", { children: Ae }) : Ae
      },
      m
    );
  }, to = (m) => {
    var j;
    const z = st(m, n), G = St("", m), W = ((j = A.state) == null ? void 0 : j.key) === G;
    return /* @__PURE__ */ o(
      "div",
      {
        "data-testid": `sidebar-group-${m.text}`,
        className: "lw:flex lw:w-full lw:justify-center",
        children: /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            ...A.triggerProps(G),
            "aria-label": m.text,
            "aria-haspopup": "menu",
            "aria-expanded": W,
            "data-testid": `sidebar-item-${m.text}`,
            "data-active": z ? "true" : "false",
            "data-open": W ? "true" : "false",
            [rn]: "",
            className: v(
              No,
              Dt,
              // The icon stays centred, in line with every other icon
              // down the rail; the arrow sits in the room beside it,
              // just past the button, in the rail's side gutter (drawn
              // back inside it when the scrollbar takes that gutter).
              // Pointed at, or its pages already out, it has said its piece
              "lw:after:pointer-events-none lw:after:absolute lw:after:top-1/2 lw:after:h-[8px] lw:after:w-[5px] lw:after:-translate-y-1/2 lw:after:content-[''] lw:after:transition-opacity lw:after:duration-150 lw:after:right-(--lw-arrow-right) lw:after:bg-(--lw-arrow-bg) lw:after:opacity-(--lw-arrow-opacity) lw:after:[mask:var(--lw-arrow-mask)] lw:hover:after:opacity-0 lw:data-[open=true]:after:opacity-0"
            ),
            style: {
              width: Re,
              height: Re,
              color: z ? D : pe,
              // Open, the rail's hover lens stays on it (useRailLens)
              // rather than a fill of its own under the lens
              backgroundColor: z ? ne : "transparent",
              ...mt(z),
              "--lw-arrow-right": `${-Ka(H)}px`,
              "--lw-arrow-bg": _ ?? "currentColor",
              "--lw-arrow-opacity": _ ? 1 : 0.55,
              "--lw-arrow-mask": `${Ua} center / contain no-repeat`
            },
            children: m.icon
          }
        )
      },
      m.text
    );
  }, pn = (m) => {
    const z = st(m, n), G = je(m, n), W = St("", m), j = we(m, W), V = Xt(
      {
        fg: G ? D : pe,
        bg: G ? ne : void 0
      },
      O ? Z : { bg: G ? ne : "transparent" }
    ), me = /* @__PURE__ */ y(
      "button",
      {
        type: "button",
        "aria-label": m.text,
        "aria-expanded": j,
        onClick: () => Te(W, j),
        "data-testid": `sidebar-item-${m.text}`,
        "data-active": G ? "true" : "false",
        className: v(
          No,
          V.className,
          "lw:flex lw:max-w-full lw:flex-col lw:rounded-[10px]",
          // 8px padding on all sides of the labeled item container.
          O ? "lw:w-full lw:gap-0.5 lw:p-2" : "lw:w-11 lw:px-2 lw:py-1.5"
        ),
        style: V.style,
        children: [
          O ? /* @__PURE__ */ o("span", { className: "lw:flex lw:items-center lw:justify-center lw:[&_svg]:size-[22px]", children: m.icon }) : m.icon,
          O ? /* @__PURE__ */ o(
            ft,
            {
              text: m.text,
              variant: "caption",
              center: !0,
              fontSize: jl
            }
          ) : null,
          /* @__PURE__ */ o(ja, { open: j, size: za })
        ]
      }
    ), xe = O ? me : /* @__PURE__ */ o(Mn, { title: m.text, side: "right", arrow: !0, children: me }), _e = Xt(
      { bg: z ? Q : void 0 },
      O ? void 0 : { bg: Q }
    );
    return /* @__PURE__ */ y(
      "div",
      {
        "data-testid": `sidebar-group-${m.text}`,
        className: v(
          "lw:flex lw:w-full lw:flex-col lw:items-center lw:gap-1 lw:rounded-[10px] lw:py-1",
          _e.className
        ),
        style: _e.style,
        children: [
          xe,
          j ? Xo(m.subitems, m.icon).map(
            ({ sub: Ae, icon: Ce }) => mn(
              Ae.path,
              Ae.text,
              Ce,
              je(Ae, n),
              Ae.path,
              {
                insideGroup: !0,
                testId: `sidebar-subitem-${Ae.text}`
              }
            )
          ) : null
        ]
      },
      m.text
    );
  }, no = (m) => /* @__PURE__ */ o("div", { className: "lw:flex lw:w-full lw:justify-center", children: mn(
    m.text,
    m.subtitle ? `${m.text} · ${m.subtitle}` : m.text,
    m.icon,
    je(m, n),
    m.path,
    { testId: `sidebar-item-${m.text}` }
  ) }, m.text), ot = (m) => Tt(m) ? B ? to(m) : N ? pn(m) : Ze(m) : N ? no(m) : fe(m), ct = (m) => /* @__PURE__ */ o(
    "div",
    {
      className: v(
        "lw:flex lw:w-full lw:flex-col lw:gap-1",
        N ? "lw:items-center" : "lw:items-stretch"
      ),
      children: m.map((z, G) => {
        const W = (V) => /* @__PURE__ */ o(
          sn,
          {
            "data-testid": `sidebar-divider-${V === "before" ? "before-" : ""}${z.text}`,
            className: "lw:self-stretch",
            style: {
              marginBlock: B ? rt : "8px",
              width: "auto"
            }
          }
        ), j = z.dividerAfter && G < m.length - 1;
        return z.dividerBefore || j ? /* @__PURE__ */ y(c.Fragment, { children: [
          z.dividerBefore ? W("before") : null,
          ot(z),
          j ? W("after") : null
        ] }, z.text) : ot(z);
      })
    }
  ), Lt = N ? T : b, dt = () => {
    var me, xe;
    const { state: m } = A, z = m ? [...e, ...t].find(
      (_e) => Tt(_e) && St("", _e) === m.key
    ) ?? null : null, G = z ? ((me = I.current) == null ? void 0 : me.getBoundingClientRect().right) ?? T : T, W = z ? ((xe = I.current) == null ? void 0 : xe.closest("[data-rail-surface]")) ?? I.current : null, j = W == null ? void 0 : W.getBoundingClientRect(), V = W && j ? {
      left: j.left,
      top: j.top,
      width: j.width,
      height: j.height,
      radius: parseFloat(
        getComputedStyle(W).borderTopRightRadius
      ) || 0
    } : null;
    return /* @__PURE__ */ o(
      $a,
      {
        group: z,
        groupKey: z ? m.key : null,
        anchor: z ? A.getTrigger(m.key) : null,
        railEdge: G,
        railShape: V,
        activePath: n,
        focusFirst: m == null ? void 0 : m.focusFirst,
        onNavigate: Ge,
        onClose: A.close,
        panelProps: A.flyoutProps,
        accentColor: f,
        activeBackgroundColor: h,
        activeForegroundColor: D,
        solidSurface: C ?? ue
      }
    );
  }, Mt = d ? /* @__PURE__ */ o(
    "div",
    {
      "data-testid": "sidebar-header",
      className: v(
        "lw:flex lw:shrink-0 lw:items-center lw:justify-center",
        // On the floating rail the logo sits 12px from the top and
        // 12px above Nexa — a section apart, wider than the 4px
        // between items
        B && "lw:py-3"
      ),
      style: {
        backgroundColor: ye,
        ...B ? {} : { height: Kl, minHeight: Kl }
      },
      children: s || i ? /* @__PURE__ */ o(
        Wn,
        {
          logo: s,
          title: N ? void 0 : i,
          appName: i || "App",
          onClick: a,
          menuOpen: u,
          color: g ?? Se,
          testId: "sidebar-header-brand"
        }
      ) : null
    }
  ) : null, hn = !d && s ? /* @__PURE__ */ o(
    "div",
    {
      className: "lw:flex lw:shrink-0 lw:justify-center lw:pt-4",
      style: { paddingBottom: B ? rt : "8px" },
      children: /* @__PURE__ */ o(
        Wn,
        {
          logo: s,
          appName: i || "App",
          onClick: a,
          menuOpen: u,
          color: g ?? Se,
          testId: "sidebar-header-brand"
        }
      )
    }
  ) : null, ht = O ? 4 : B ? 6 : N ? 8 : 12, gn = v(
    B ? "lw:not-supports-[selector(::-webkit-scrollbar)]:[scrollbar-width:thin] lw:not-supports-[selector(::-webkit-scrollbar)]:[scrollbar-color:transparent_transparent] lw:not-supports-[selector(::-webkit-scrollbar)]:hover:[scrollbar-color:var(--lw-border-color)_transparent] lw:not-supports-[selector(::-webkit-scrollbar)]:has-[:focus-visible]:[scrollbar-color:var(--lw-border-color)_transparent] lw:[&::-webkit-scrollbar]:w-1.5" : "lw:[scrollbar-width:thin] lw:[scrollbar-color:transparent_transparent] lw:hover:[scrollbar-color:var(--lw-border-color)_transparent] lw:has-[:focus-visible]:[scrollbar-color:var(--lw-border-color)_transparent] lw:[&::-webkit-scrollbar]:w-2",
    "lw:[&::-webkit-scrollbar-thumb]:rounded-[4px] lw:[&::-webkit-scrollbar-thumb]:bg-transparent lw:[&:hover::-webkit-scrollbar-thumb]:bg-border lw:[&:has(:focus-visible)::-webkit-scrollbar-thumb]:bg-border"
  );
  return /* @__PURE__ */ o(un.Provider, { value: B, children: /* @__PURE__ */ y(
    "nav",
    {
      ref: I,
      ...ie,
      "aria-label": "Main sidebar",
      "data-testid": "collapsible-sidebar",
      "data-collapsed": N ? "true" : "false",
      "data-labeled": O ? "true" : "false",
      className: v(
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
        B && "lw:relative lw:[&_:is(button,a,[role=button]):not([data-active=true]):not([data-rail-keep-fill]):hover]:bg-transparent! lw:[&>:not([data-glass-lens],[data-active-glass],[data-flyout-scrim])]:relative"
      ),
      style: { width: Lt, minWidth: Lt, backgroundColor: ue },
      children: [
        q.lens,
        Mt ?? hn,
        Ee.length > 0 ? /* @__PURE__ */ y(
          "div",
          {
            ref: J,
            className: "lw:relative lw:shrink-0",
            style: {
              marginInline: ht,
              paddingBottom: B ? rt : "8px"
            },
            children: [
              ce.glass,
              ct(Ee)
            ]
          }
        ) : null,
        L ? /* @__PURE__ */ o(
          "div",
          {
            className: "lw:shrink-0",
            style: {
              paddingInline: ht,
              paddingBlock: B ? 0 : 8
            },
            children: L
          }
        ) : null,
        /* @__PURE__ */ o(
          "div",
          {
            ref: U,
            "data-testid": "sidebar-links-scroller",
            className: v(
              "lw:flex lw:min-h-0 lw:flex-auto lw:flex-col",
              gn
            ),
            style: {
              overflowY: ae ? "auto" : "hidden",
              overflowX: "hidden",
              // On the floating rail the bar (when it takes space at all)
              // stands in for the right padding, and the left padding
              // follows it, so the 44px column keeps equal gaps in the
              // capsule whether the bar is classic, overlay or absent.
              // (The inline collapsed rail keeps its padding: its open
              // groups tint the full row width.)
              ...B ? Ya(H) : { paddingInline: ht },
              paddingTop: K && !d ? `${K}px` : B ? rt : "8px",
              paddingBottom: B ? rt : "16px"
            },
            children: /* @__PURE__ */ y(
              "div",
              {
                ref: P,
                className: "lw:relative lw:flex lw:flex-[1_0_auto] lw:flex-col",
                children: [
                  ee.glass,
                  ct(ge),
                  t.length > 0 ? /* @__PURE__ */ y(
                    "div",
                    {
                      className: "lw:mt-auto",
                      style: {
                        paddingTop: B ? rt : "16px"
                      },
                      children: [
                        F ? null : /* @__PURE__ */ o(
                          sn,
                          {
                            style: {
                              marginBottom: B ? rt : "8px"
                            }
                          }
                        ),
                        ct(t)
                      ]
                    }
                  ) : null
                ]
              }
            )
          }
        ),
        F ? /* @__PURE__ */ o(
          "div",
          {
            className: v(
              "lw:shrink-0 lw:pb-3",
              B && "lw:[&_button_svg]:size-6"
            ),
            style: { paddingInline: ht },
            children: /* @__PURE__ */ o(
              "div",
              {
                style: {
                  borderTop: `1px solid ${Me}`,
                  paddingTop: B ? rt : "12px"
                },
                children: F
              }
            )
          }
        ) : null,
        B ? dt() : null
      ]
    }
  ) });
}, Fo = Ja, Bn = "var(--lumora-content-padding, 0px)", So = `calc(${Bn} * -1)`, Qa = {
  "background.paper": "var(--lw-bg-surface)",
  "background.default": "var(--lw-bg-page)"
}, ei = (e) => e && typeof e == "object" && !Array.isArray(e) ? Object.fromEntries(
  Object.entries(e).filter(
    ([t, n]) => !t.includes("&") && !t.startsWith("@") && (typeof n == "string" || typeof n == "number")
  )
) : {}, ti = ({
  children: e,
  flushTop: t = !0,
  sticky: n = !1,
  background: l = "var(--lw-bg-surface)",
  divider: r = !0,
  inset: s = !0,
  className: i,
  style: a,
  sx: u
}) => /* @__PURE__ */ o(
  "div",
  {
    "data-testid": "full-bleed-section",
    className: v(
      r && "lw:border-b lw:border-solid lw:border-border",
      // Above page content, below the sidebar drawer and menus
      n && "lw:sticky lw:z-[3]",
      i
    ),
    style: {
      marginLeft: So,
      marginRight: So,
      marginTop: t ? So : 0,
      // Space below it, like any other block on the page
      marginBottom: Bn,
      paddingLeft: s ? Bn : 0,
      paddingRight: s ? Bn : 0,
      backgroundColor: Qa[l] ?? l,
      ...n && {
        position: "sticky",
        // Under the mobile top bar on phones, the viewport top on desktop
        top: "var(--lumora-sticky-top, 0px)"
      },
      ...ei(u),
      ...a
    },
    children: e
  }
), dd = ti, ni = ({ keys: e }) => /* @__PURE__ */ o(
  "kbd",
  {
    "aria-hidden": "true",
    className: "lw:inline-flex lw:h-5 lw:shrink-0 lw:items-center lw:gap-1 lw:rounded-sm lw:border lw:border-solid lw:border-border lw:bg-surface lw:px-1.5 lw:font-[inherit] lw:text-[11px] lw:leading-none lw:text-muted-foreground",
    children: e.map((t) => /* @__PURE__ */ o("span", { children: t }, t))
  }
), oi = ni;
function Gn({
  className: e,
  style: t,
  variant: n = "rounded",
  animate: l = !0,
  ...r
}) {
  return /* @__PURE__ */ o(
    "span",
    {
      "data-slot": "skeleton",
      "aria-hidden": !0,
      className: v(
        "lw:block lw:bg-skeleton",
        n === "circular" && "lw:rounded-full",
        n === "rounded" && "lw:rounded-md",
        n === "text" && "lw:h-[1em] lw:rounded-sm",
        l && "lw:animate-[lw-skeleton-pulse_2s_ease-in-out_0.5s_infinite]",
        e
      ),
      style: t,
      ...r
    }
  );
}
const li = "(max-width: 899.95px)", ri = (e) => (t) => {
  var l;
  if (typeof window > "u" || !window.matchMedia)
    return () => {
    };
  const n = window.matchMedia(e);
  return (l = n.addEventListener) == null || l.call(n, "change", t), () => {
    var r;
    return (r = n.removeEventListener) == null ? void 0 : r.call(n, "change", t);
  };
};
function si(e) {
  const t = c.useMemo(() => ri(e), [e]);
  return c.useSyncExternalStore(
    t,
    () => typeof window < "u" && window.matchMedia ? window.matchMedia(e).matches : !1,
    () => !1
  );
}
const Ur = () => si(li), ai = 6, ii = 8, ql = (e, t) => typeof e == "object" ? e[t] : e, _o = ({ width: e, height: t = 20, className: n }) => /* @__PURE__ */ o(
  Gn,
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
), xt = ({ size: e, variant: t = "rounded" }) => /* @__PURE__ */ o(
  Gn,
  {
    variant: t,
    className: "lw:shrink-0",
    style: { width: e, height: e }
  }
), Ro = ({
  themeMode: e,
  sidebarVariant: t = "rail",
  sidebarSubmenu: n = "expand",
  sidebarAutoHide: l = !1,
  showSidebar: r = !0,
  contentPadding: s = Cr,
  sidebarBackgroundColor: i,
  contentBackgroundColor: a,
  content: u
}) => {
  const d = Ur(), p = e === "dark", w = Ir({
    showSidebar: r,
    isMobile: d,
    sidebarVariant: t,
    sidebarSubmenu: n,
    sidebarAutoHide: l
  }), g = nn(n, t) ? {
    gutterPx: at,
    radiusPx: Ar
  } : void 0, f = Pn, h = Vn(
    ql(i, e),
    p
  ), _ = $r(
    ql(a, e),
    p
  ), S = Or(s), x = g ? /* @__PURE__ */ y("div", { className: "lw:flex lw:flex-col lw:items-center lw:pt-3", children: [
    /* @__PURE__ */ o(xt, { size: 36 }),
    /* @__PURE__ */ o(
      "div",
      {
        className: "lw:mt-4 lw:flex lw:flex-col lw:items-center",
        style: { gap: qn },
        children: Array.from({ length: ii }, (E, R) => /* @__PURE__ */ o(
          "div",
          {
            className: "lw:flex lw:items-center lw:justify-center",
            style: {
              width: Re,
              height: Re
            },
            children: /* @__PURE__ */ o(xt, { size: Mo })
          },
          R
        ))
      }
    )
  ] }) : /* @__PURE__ */ y("div", { className: "lw:flex lw:flex-col lw:items-center lw:gap-4 lw:pt-4", children: [
    /* @__PURE__ */ o(xt, { size: 32 }),
    /* @__PURE__ */ o("div", { className: "lw:h-2" }),
    Array.from({ length: ai }, (E, R) => /* @__PURE__ */ o(xt, { size: 28 }, R))
  ] });
  return /* @__PURE__ */ y(
    "div",
    {
      role: "status",
      "aria-busy": "true",
      "aria-label": "Checking session",
      "data-lw-scope": "",
      "data-lw-theme": e,
      className: "lw:flex lw:min-h-screen",
      style: { backgroundColor: _ },
      children: [
        d && /* @__PURE__ */ y(
          "div",
          {
            className: "lw:fixed lw:top-0 lw:right-0 lw:left-0 lw:z-[1] lw:flex lw:items-center lw:gap-4 lw:px-4",
            style: {
              height: f,
              backgroundColor: h
            },
            children: [
              /* @__PURE__ */ o(xt, { size: 24 }),
              /* @__PURE__ */ o(_o, { width: 96 }),
              /* @__PURE__ */ o("div", { className: "lw:grow" }),
              /* @__PURE__ */ o(xt, { size: 32, variant: "circular" })
            ]
          }
        ),
        !d && w > 0 && /* @__PURE__ */ o(
          "div",
          {
            className: "lw:relative lw:shrink-0",
            style: { width: w },
            children: /* @__PURE__ */ o(
              "div",
              {
                className: "lw:fixed",
                style: g ? {
                  top: g.gutterPx,
                  bottom: g.gutterPx,
                  left: g.gutterPx,
                  width: w - 2 * g.gutterPx,
                  borderRadius: g.radiusPx,
                  backgroundColor: h
                } : {
                  top: 0,
                  bottom: 0,
                  left: 0,
                  width: w,
                  backgroundColor: h
                },
                children: x
              }
            )
          }
        ),
        /* @__PURE__ */ o(
          "div",
          {
            className: "lw-content-padding lw:min-w-0 lw:grow",
            "data-lw-host": "",
            style: {
              ...S,
              "--lumora-sticky-top": d ? `${f}px` : "0px",
              padding: "var(--lumora-content-padding)",
              marginTop: d ? f : 0
            },
            children: u ?? /* @__PURE__ */ y(ve, { children: [
              /* @__PURE__ */ o(_o, { width: 220, height: 40 }),
              /* @__PURE__ */ o(_o, { width: 320, className: "lw:mb-6" }),
              /* @__PURE__ */ o("div", { className: "lw:mb-6 lw:flex lw:flex-row lw:gap-4", children: Array.from(
                { length: d ? 2 : 4 },
                (E, R) => /* @__PURE__ */ o(
                  Gn,
                  {
                    className: "lw:h-24 lw:flex-1"
                  },
                  R
                )
              ) }),
              /* @__PURE__ */ o(Gn, { className: "lw:h-[360px]" })
            ] })
          }
        )
      ]
    }
  );
}, Vl = { background: "hsl(220, 35%, 3%)", color: "#ffffff" }, ci = ({
  theme: e = "light",
  darkModeSelector: t,
  ...n
}) => {
  if (!t)
    return /* @__PURE__ */ o(Ro, { themeMode: e, ...n });
  const l = [
    '[data-lw-skeleton-mode="dark"]{display:none}',
    '[data-lw-skeleton-mode="light"]{display:contents}',
    `${t} [data-lw-skeleton-mode="light"]{display:none}`,
    `${t} [data-lw-skeleton-mode="dark"]{display:contents}`,
    `${t} body{background-color:${Vl.background};color:${Vl.color}}`
  ].join(`
`);
  return /* @__PURE__ */ y(ve, { children: [
    /* @__PURE__ */ o("style", { dangerouslySetInnerHTML: { __html: l } }),
    /* @__PURE__ */ o("div", { "data-lw-skeleton-mode": "light", children: /* @__PURE__ */ o(Ro, { themeMode: "light", ...n }) }),
    /* @__PURE__ */ o("div", { "data-lw-skeleton-mode": "dark", children: /* @__PURE__ */ o(Ro, { themeMode: "dark", ...n }) })
  ] });
}, di = ci;
class se extends Error {
  constructor(t, n, l = null) {
    super(t), this.name = "AuthError", this.code = n, this.originalError = l, this.timestamp = (/* @__PURE__ */ new Date()).toISOString();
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
}, tt = {
  ACCESS_TOKEN: "accessToken",
  REFRESH_TOKEN: "refreshToken",
  USER: "user"
}, ui = () => {
  if (!(typeof window > "u" || !window.localStorage))
    try {
      const e = localStorage.getItem(
        tt.ACCESS_TOKEN
      ), t = localStorage.getItem(
        tt.REFRESH_TOKEN
      ), n = localStorage.getItem(tt.USER);
      e && !localStorage.getItem(Ne.ACCESS_TOKEN) && localStorage.setItem(Ne.ACCESS_TOKEN, e), t && !localStorage.getItem(Ne.REFRESH_TOKEN) && localStorage.setItem(
        Ne.REFRESH_TOKEN,
        t
      ), n && !localStorage.getItem(Ne.USER) && localStorage.setItem(Ne.USER, n), (e || t || n) && (localStorage.removeItem(tt.ACCESS_TOKEN), localStorage.removeItem(tt.REFRESH_TOKEN), localStorage.removeItem(tt.USER));
    } catch (e) {
      console.warn("Failed to migrate legacy localStorage keys:", e);
    }
}, To = (e) => {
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
}, Ao = (e, t) => {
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
}, Xr = (e) => {
  try {
    return typeof window > "u" ? (console.warn("localStorage removal attempted on server side"), !1) : window.localStorage ? (window.localStorage.removeItem(e), !0) : (console.warn("localStorage is not available"), !1);
  } catch (t) {
    return t.name !== "SecurityError" && console.warn(`Could not remove localStorage key "${e}"`), !1;
  }
}, an = () => {
  try {
    ui();
    const e = To(Ne.ACCESS_TOKEN), t = To(Ne.REFRESH_TOKEN), n = To(Ne.USER);
    let l = null;
    if (n)
      try {
        l = JSON.parse(n);
      } catch {
        n && n !== "null" && n !== "undefined" && console.warn(
          "Invalid user data in localStorage, clearing:",
          n.substring(0, 50)
        ), Xr(Ne.USER);
      }
    return {
      accessToken: e,
      refreshToken: t,
      user: l
    };
  } catch (e) {
    throw e instanceof se ? e : new se(
      "Failed to retrieve authentication tokens",
      de.UNKNOWN_ERROR,
      e
    );
  }
}, wi = () => {
  try {
    const { accessToken: e, refreshToken: t } = an();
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
}, Kr = (e, t, n = null) => {
  try {
    if (!e && !t)
      throw new se(
        "At least one token must be provided",
        de.TOKEN_INVALID
      );
    return e && Ao(Ne.ACCESS_TOKEN, e), t && Ao(Ne.REFRESH_TOKEN, t), n && Ao(Ne.USER, JSON.stringify(n)), {
      success: !0,
      error: null
    };
  } catch (l) {
    return console.error("Failed to store authentication tokens:", l), {
      success: !1,
      error: l instanceof se ? l : new se(
        "Failed to store tokens",
        de.UNKNOWN_ERROR,
        l
      )
    };
  }
}, cn = () => {
  try {
    return [
      Ne.ACCESS_TOKEN,
      Ne.REFRESH_TOKEN,
      Ne.USER,
      // Also clear legacy keys for complete cleanup
      tt.ACCESS_TOKEN,
      tt.REFRESH_TOKEN,
      tt.USER
    ].map((l) => Xr(l)).every((l) => l) || console.warn("Some tokens could not be removed from localStorage"), {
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
}, fi = () => {
  try {
    const { user: e } = an();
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
}, ud = (e) => {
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
}, Bo = (e, t = "Unknown") => {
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
}, mi = (e) => {
  if (!e)
    throw new Error("API base URL is required to create axios client");
  const t = $l.create({
    baseURL: e,
    headers: {
      "Content-Type": "application/json"
    }
  });
  let n = !1, l = null, r = [];
  const s = (i, a) => {
    r.forEach(({ resolve: u, reject: d }) => {
      i ? d(i) : a && u(a);
    }), r = [];
  };
  return t.interceptors.request.use(
    (i) => {
      const { accessToken: a } = an();
      return a && i.headers && (i.headers.Authorization = `Bearer ${a}`), i;
    },
    (i) => Promise.reject(i)
  ), t.interceptors.response.use(
    (i) => i,
    async (i) => {
      var g;
      const a = i.config, u = (g = i.response) == null ? void 0 : g.status, d = (a == null ? void 0 : a.url) || "", p = d.includes("/auth/refresh");
      if (u !== 401 || a._retry || p)
        return Promise.reject(i);
      a._retry = !0;
      const { refreshToken: w } = an();
      if (!w) {
        const f = new Error(
          "No refresh token available for token refresh"
        );
        return Bo(f, "AxiosClient - Token Refresh"), cn(), typeof window < "u" && (window.location.href = "/login"), Promise.reject(i);
      }
      if (n && l)
        return new Promise((f, h) => {
          r.push({ resolve: f, reject: h });
        }).then((f) => {
          const {
            accessToken: h,
            refreshToken: _
          } = f;
          if (a.headers && (a.headers.Authorization = `Bearer ${h}`), d.includes("/auth/logout"))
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
        }).catch((f) => Promise.reject(f));
      n = !0, l = $l.post(
        `${e}/auth/refresh`,
        {
          refresh_token: w
        }
      );
      try {
        const f = await l, { accessToken: h, refreshToken: _ } = f.data;
        if (Kr(h, _, null), s(null, {
          accessToken: h,
          refreshToken: _
        }), a.headers && (a.headers.Authorization = `Bearer ${h}`), d.includes("/auth/logout"))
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
      } catch (f) {
        return Bo(
          f,
          "AxiosClient - Token Refresh Failed"
        ), s(f), cn(), typeof window < "u" && (window.location.href = "/login"), Promise.reject(f);
      } finally {
        n = !1, l = null;
      }
    }
  ), t;
}, pi = async (e, t) => {
  const { accessToken: n, refreshToken: l } = an();
  if (n)
    return !0;
  if (l)
    try {
      const r = await e.post("/auth/refresh", {
        refresh_token: l
      });
      if (r.data.success && r.data.accessToken)
        return Kr(
          r.data.accessToken,
          r.data.refreshToken || null,
          null
        ), !0;
    } catch (r) {
      Bo(r, "TokenValidator - Refresh Failed");
    }
  return cn(), t ? t() : window.location.href = "/login", !1;
}, hi = ({ size: e = 20 }) => /* @__PURE__ */ y(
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
      /* @__PURE__ */ o(
        "path",
        {
          d: "M21.7931 29.9243V20.5466L11.0774 10.4528V20.5466L21.7931 29.9243Z",
          fill: "#05A393"
        }
      ),
      /* @__PURE__ */ o(
        "path",
        {
          d: "M21.7931 20.1102L21.7931 10.0939L11.0774 0V10.0939L21.7931 20.1102Z",
          fill: "#049586"
        }
      ),
      /* @__PURE__ */ o(
        "path",
        {
          d: "M2.19027e-05 29.9243V20.5466L10.7157 10.4528V20.5466L2.19027e-05 29.9243Z",
          fill: "#09C1AE"
        }
      ),
      /* @__PURE__ */ o(
        "path",
        {
          d: "M22.1555 19.4716V10.0939L32.8712 0V10.0939L22.1555 19.4716Z",
          fill: "#016F63"
        }
      )
    ]
  }
), Jt = hi, Zl = $e(Jo), jr = "#09C1AE", gi = "0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)", bi = "0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)", In = "lw:relative lw:overflow-hidden lw:[&>*]:relative lw:[&>*]:z-[2]", $n = ({
  radiusPx: e,
  cover: t
}) => /* @__PURE__ */ y(ve, { children: [
  /* @__PURE__ */ o(
    "span",
    {
      "aria-hidden": !0,
      className: "lw:pointer-events-none lw:absolute! lw:inset-[-50%] lw:z-0! lw:animate-spin lw:motion-reduce:animate-none",
      style: {
        background: `conic-gradient(from 0deg, rgba(9, 193, 174, 0.25) 0deg 250deg, ${jr} 300deg, #0DD4BF 330deg, rgba(9, 193, 174, 0.25) 360deg)`,
        animationDuration: "3s"
      }
    }
  ),
  /* @__PURE__ */ o(
    "span",
    {
      "aria-hidden": !0,
      className: "lw:pointer-events-none lw:absolute! lw:inset-[2px] lw:z-[1]!",
      style: { borderRadius: e - 2, background: t }
    }
  )
] }), xi = ({
  variant: e,
  onClick: t,
  active: n = !1,
  busy: l = !1,
  shortcutKeys: r,
  accentColor: s = "#01584f",
  rightOffsetPx: i = 0
}) => {
  const a = el(), u = c.useContext(un), d = Ve(), p = r ? `Ask Nexa (${r.join("")})` : "Ask Nexa", w = {
    type: "button",
    onClick: t,
    "aria-label": "Ask Nexa",
    "aria-pressed": n,
    "data-testid": "assistant-button"
  }, g = v(
    "lw:border lw:border-solid lw:bg-[rgba(9,193,174,0.08)] lw:hover:bg-[rgba(9,193,174,0.14)]",
    n ? "lw:border-[#09C1AE]" : "lw:border-[rgba(9,193,174,0.45)]"
  );
  if (e === "sidebar")
    return /* @__PURE__ */ y(
      "button",
      {
        ...w,
        "data-variant": "sidebar",
        className: v(
          "lw:flex lw:h-11 lw:w-full lw:cursor-pointer lw:items-center lw:justify-start lw:gap-2.5 lw:rounded-lg lw:px-3 lw:outline-none lw:transition-[border-color,background-color] lw:duration-150 lw:focus-visible:outline-2 lw:focus-visible:outline-solid lw:focus-visible:outline-[#09C1AE] lw:focus-visible:outline-offset-2",
          g,
          l && In
        ),
        style: { color: s },
        children: [
          l && /* @__PURE__ */ o($n, { radiusPx: 8, cover: "var(--lw-bg-surface)" }),
          /* @__PURE__ */ o(Jt, { size: 20 }),
          /* @__PURE__ */ o("span", { className: "lw:grow lw:text-left lw:text-sm lw:font-semibold lw:text-inherit", children: "Ask Nexa" }),
          r && /* @__PURE__ */ o(oi, { keys: r })
        ]
      }
    );
  if (e === "sidebar-icon" && u && Do) {
    const f = _r(jr, d, "clear");
    return /* @__PURE__ */ o(qe, { title: p, side: "right", arrow: !0, ...a, children: /* @__PURE__ */ y(
      "button",
      {
        ...w,
        "data-variant": "sidebar-icon",
        "data-rail-keep-fill": !0,
        className: v(
          "lw:inline-flex lw:cursor-pointer lw:items-center lw:justify-center lw:outline-none lw:hover:[transform:scale(1.07)] lw:active:[transform:scale(0.92)] lw:active:[transition-duration:90ms]! lw:motion-reduce:hover:[transform:none] lw:motion-reduce:active:[transform:none] lw:[&_svg]:[filter:drop-shadow(0_1px_1.5px_rgba(0,0,0,0.25))]",
          Ie,
          l && In
        ),
        style: {
          width: Re,
          height: Re,
          borderRadius: nt,
          background: f.background,
          boxShadow: n ? `${f.boxShadow}, 0 0 0 3px rgba(13, 212, 191, 0.3), 0 0 18px rgba(13, 212, 191, 0.45)` : f.boxShadow,
          backdropFilter: "blur(8px) saturate(180%)",
          WebkitBackdropFilter: "blur(8px) saturate(180%)",
          transition: `transform ${Zl.duration}ms ${Zl.easing}, box-shadow 200ms ease`
        },
        children: [
          l && // The same light over a glass interior (tint over an
          // opaque base, so the beam stays a 2px line)
          /* @__PURE__ */ o(
            $n,
            {
              radiusPx: nt,
              cover: `${f.background}, ${d ? "#16202c" : "#f2fbfa"}`
            }
          ),
          /* @__PURE__ */ o(Jt, { size: 18 })
        ]
      }
    ) });
  }
  if (e === "sidebar-icon") {
    const f = u ? Re : 44;
    return /* @__PURE__ */ o(qe, { title: p, side: "right", arrow: !0, ...a, children: /* @__PURE__ */ y(
      "button",
      {
        ...w,
        "data-variant": "sidebar-icon",
        "data-rail-keep-fill": u || void 0,
        className: v(
          "lw:inline-flex lw:shrink-0 lw:cursor-pointer lw:items-center lw:justify-center lw:rounded-lg lw:outline-none lw:transition-colors lw:focus-visible:ring-2 lw:focus-visible:ring-ring",
          g,
          l && In
        ),
        style: { width: f, height: f },
        children: [
          l && /* @__PURE__ */ o($n, { radiusPx: 8, cover: "var(--lw-bg-surface)" }),
          /* @__PURE__ */ o(Jt, { size: u ? 18 : 20 })
        ]
      }
    ) });
  }
  return /* @__PURE__ */ o(qe, { title: p, side: "left", children: /* @__PURE__ */ y(
    "button",
    {
      ...w,
      "data-variant": "floating",
      className: v(
        "lw:fixed lw:bottom-6 lw:z-[1150] lw:inline-flex lw:size-[52px] lw:cursor-pointer lw:items-center lw:justify-center lw:rounded-2xl lw:bg-surface lw:p-0 lw:outline-offset-2 lw:transition-[right,box-shadow] lw:duration-[225ms] lw:ease-in-out lw:[box-shadow:var(--lw-shadow-rest)] lw:hover:[box-shadow:var(--lw-shadow-hover)] lw:focus-visible:outline-2 lw:focus-visible:outline-solid lw:focus-visible:outline-[#09C1AE]",
        n ? "lw:outline-2 lw:outline-solid lw:outline-[#09C1AE]" : "lw:outline-none",
        l && In
      ),
      style: {
        right: 24 + i,
        "--lw-shadow-rest": gi,
        "--lw-shadow-hover": bi
      },
      children: [
        l && /* @__PURE__ */ o($n, { radiusPx: 16, cover: "var(--lw-bg-surface)" }),
        /* @__PURE__ */ o("span", { className: "lw:flex lw:items-center", children: /* @__PURE__ */ o(Jt, { size: 26 }) })
      ]
    }
  ) });
}, Jl = xi, vi = Ks(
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
), Jn = c.forwardRef(
  ({
    className: e,
    variant: t,
    size: n,
    asChild: l = !1,
    type: r = "button",
    ...s
  }, i) => {
    const a = l ? Xs.Root : "button";
    return /* @__PURE__ */ o(
      a,
      {
        ref: i,
        "data-slot": "button",
        type: l ? void 0 : r,
        className: v(vi({ variant: t, size: n }), e),
        ...s
      }
    );
  }
);
Jn.displayName = "Button";
const yi = ({
  title: e = "",
  message: t = "",
  buttonText: n = "",
  onButtonClick: l,
  show: r = !0
}) => r ? /* @__PURE__ */ y("div", { className: "lw:m-3 lw:shrink-0 lw:rounded-lg lw:border lw:border-solid lw:border-border lw:bg-card lw:p-4 lw:text-card-foreground", children: [
  /* @__PURE__ */ o(Ls, { className: "lw:size-5", "aria-hidden": !0 }),
  /* @__PURE__ */ o("p", { className: "lw:mb-[0.35em] lw:text-sm lw:font-semibold", children: e }),
  /* @__PURE__ */ o("p", { className: "lw:mb-4 lw:text-sm lw:text-muted-foreground", children: t }),
  /* @__PURE__ */ o(Jn, { size: "sm", className: "lw:w-full", onClick: l, children: n })
] }) : null, kn = yi, Co = 225, Kt = 195, Oo = "cubic-bezier(0, 0, 0.2, 1)", Io = "cubic-bezier(0.4, 0, 0.6, 1)", jt = 24, Ei = 720, Ni = 1140, Si = 1250, _i = ({
  open: e,
  children: t,
  variant: n,
  position: l,
  width: r,
  sidebarWidthPx: s,
  bottomOffsetPx: i,
  fullScreen: a,
  fullScreenBottom: u = "0px",
  onClose: d
}) => {
  const p = c.useRef(!1);
  c.useEffect(() => {
    const N = requestAnimationFrame(() => {
      p.current = !0;
    });
    return () => cancelAnimationFrame(N);
  }, []);
  const [w, g] = c.useState(e), [f, h] = c.useState(e);
  c.useEffect(() => {
    if (!e) {
      h(!1);
      return;
    }
    g(!0);
    const N = requestAnimationFrame(() => h(!0));
    return () => cancelAnimationFrame(N);
  }, [e]), c.useEffect(() => {
    if (!e || !d)
      return;
    const N = (b) => {
      b.key === "Escape" && d();
    };
    return window.addEventListener("keydown", N), () => window.removeEventListener("keydown", N);
  }, [e, d]);
  const _ = n === "docked", S = jt + i;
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
    ...l === "left" ? { left: s + jt } : { right: jt },
    width: r,
    maxWidth: `calc(100vw - ${jt * 2}px)`,
    height: `min(${Ei}px, calc(100vh - ${S + jt}px))`,
    borderRadius: "12px"
  }, !e && !w)
    return null;
  const E = e && f, R = !p.current, C = _ ? {
    transform: E ? "none" : "translateX(100%)",
    transition: e ? `transform ${R ? 0 : Co}ms ${Oo}` : `transform ${Kt}ms ${Io}, visibility 0ms linear ${Kt}ms`
  } : {
    transform: E ? "none" : "scale(0.75, 0.5625)",
    opacity: E ? 1 : 0,
    transformOrigin: l === "left" ? "bottom left" : "bottom right",
    transition: e ? `opacity ${Co}ms ${Oo}, transform ${Math.round(Co * 0.666)}ms ${Oo}` : `opacity ${Kt}ms ${Io}, transform ${Kt}ms ${Io}, visibility 0ms linear ${Kt}ms`
  };
  return /* @__PURE__ */ o(
    "div",
    {
      role: _ ? "complementary" : "dialog",
      "aria-label": "Nexa chat",
      "aria-hidden": e ? void 0 : !0,
      "data-testid": "chat-panel",
      "data-variant": n,
      "data-lw-host": "",
      className: `lw:fixed lw:flex lw:flex-col lw:overflow-hidden lw:border lw:border-solid lw:border-border lw:bg-surface lw:text-foreground lw:shadow-popover ${yr}`,
      style: {
        zIndex: _ ? Ni : Si,
        visibility: e ? "visible" : "hidden",
        ...x,
        ...C
      },
      children: t
    }
  );
}, Ri = _i, wn = Hn.Root, fn = Hn.Anchor, Ti = "lw:rounded-md lw:border lw:border-solid lw:border-border lw:bg-popover lw:text-popover-foreground lw:shadow-popover lw:outline-none", $t = c.forwardRef(
  ({
    className: e,
    align: t = "start",
    sideOffset: n = 4,
    unstyled: l = !1,
    ...r
  }, s) => {
    const i = dn();
    return /* @__PURE__ */ o(Hn.Portal, { children: /* @__PURE__ */ o(
      Hn.Content,
      {
        ref: s,
        ...i,
        "data-slot": "popover-content",
        align: t,
        sideOffset: n,
        className: v(
          "lw:z-[1400] lw:outline-none",
          !l && v(
            Ti,
            "lw:p-3 lw:data-[state=open]:animate-in lw:data-[state=open]:fade-in-0 lw:data-[state=open]:zoom-in-95 lw:data-[state=closed]:animate-out lw:data-[state=closed]:fade-out-0 lw:data-[state=closed]:zoom-out-95"
          ),
          e
        ),
        ...r
      }
    ) });
  }
);
$t.displayName = "PopoverContent";
const Ai = 180, Ql = 250, Ci = "#01584F", Yr = "var(--lw-text-muted)", Oi = ({
  text: e,
  testId: t
}) => {
  const n = c.useRef(null), [l, r] = c.useState(!1), s = c.useCallback(() => {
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
  }, [s]), /* @__PURE__ */ o(
    qe,
    {
      title: e,
      side: "right",
      arrow: !0,
      delayDuration: 400,
      disabled: !l,
      children: /* @__PURE__ */ o(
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
}, Ii = "lw:inline-flex lw:shrink-0 lw:items-center lw:justify-center lw:transition-[background-color,border-radius] lw:duration-150 lw:outline-none lw:focus-visible:ring-2 lw:focus-visible:ring-ring lw:disabled:cursor-default lw:disabled:opacity-50 lw:[&_svg]:size-6", qr = (e, t, n, l) => {
  const r = e ? 48 : 44, s = e ? Yr : t, i = e ? Ci : t, a = v(
    Ii,
    l ? "lw:h-auto lw:w-full lw:max-w-full lw:flex-col lw:rounded-sm lw:px-2 lw:py-1" : n ? "lw:rounded-sm" : "lw:rounded-full lw:hover:rounded-sm",
    !n && "lw:hover:bg-accent"
  ), u = {
    color: n ? "#ffffff" : s,
    backgroundColor: n ? i : void 0,
    ...l ? { minWidth: r, minHeight: r } : { width: r, height: r }
  };
  return { activeBg: i, className: a, style: u };
}, Vr = ({ link: e }) => /* @__PURE__ */ y("span", { className: "lw:flex lw:w-full lw:flex-col lw:items-center lw:gap-2", children: [
  /* @__PURE__ */ o("span", { className: "lw:flex lw:items-center lw:justify-center lw:text-inherit", children: e.icon }),
  /* @__PURE__ */ o(
    Oi,
    {
      text: e.text,
      testId: `rail-item-caption-${e.text}`
    }
  )
] }), Zr = (e, t, n) => n ? e : /* @__PURE__ */ o(Mn, { title: t, side: "right", arrow: !0, children: e }), $i = (e) => {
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
  const l = n.indexOf(document.activeElement), r = e.key === "Home" ? 0 : e.key === "End" ? n.length - 1 : e.key === "ArrowDown" ? (l + 1) % n.length : (l - 1 + n.length) % n.length;
  n[r].focus();
}, ki = ({
  link: e,
  activePath: t,
  onLinkClick: n,
  accentColor: l,
  isSecondary: r,
  surfaceBackgroundColor: s,
  railShowTitles: i
}) => {
  const [a, u] = c.useState(!1), d = c.useRef(
    null
  ), p = c.useRef(null), w = c.useRef(null), g = c.useRef(!1), f = c.useRef(!1), h = c.useId(), _ = () => {
    d.current && (clearTimeout(d.current), d.current = null);
  }, S = () => {
    _(), d.current = setTimeout(() => {
      u(!1), d.current = null;
    }, Ai);
  }, x = () => {
    _(), u(!0);
  };
  c.useEffect(() => {
    if (!a)
      return;
    const L = (F) => {
      var $;
      F.key === "Escape" && (u(!1), ($ = w.current) == null || $.focus());
    };
    return document.addEventListener("keydown", L), () => document.removeEventListener("keydown", L);
  }, [a]), c.useEffect(() => {
    if (!a || !f.current)
      return;
    const L = globalThis.requestAnimationFrame(() => {
      var $;
      const F = ($ = p.current) == null ? void 0 : $.querySelector(
        '[role="menuitem"]'
      );
      F == null || F.focus(), f.current = !1;
    });
    return () => cancelAnimationFrame(L);
  }, [a]);
  const E = st(e, t), {
    activeBg: R,
    className: C,
    style: N
  } = qr(r, l, E, i), b = {
    "aria-label": e.text,
    onFocus: () => {
      g.current || x();
    },
    onBlur: (L) => {
      var $;
      const F = L.relatedTarget;
      F && (($ = p.current) != null && $.contains(F)) || S();
    },
    onKeyDown: (L) => {
      L.key === "ArrowDown" && (L.preventDefault(), f.current = !0, x());
    },
    onClick: (L) => {
      L.stopPropagation(), !(e.path && !Ot(L)) && (L.preventDefault(), e.path && (n == null || n(e.path)));
    },
    "aria-haspopup": "menu",
    "aria-expanded": a,
    "aria-controls": a ? h : void 0,
    "data-testid": `rail-submenu-trigger-${e.text}`,
    className: C,
    style: N
  }, T = i ? /* @__PURE__ */ o(Vr, { link: e }) : e.icon, O = e.path ? /* @__PURE__ */ o(
    "a",
    {
      ref: w,
      href: e.path,
      ...b,
      children: T
    }
  ) : /* @__PURE__ */ o(
    "button",
    {
      ref: w,
      type: "button",
      ...b,
      children: T
    }
  );
  return /* @__PURE__ */ y(wn, { open: a, children: [
    /* @__PURE__ */ o("div", { className: "lw:flex lw:w-full lw:justify-center", children: /* @__PURE__ */ o(fn, { asChild: !0, children: /* @__PURE__ */ o(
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
        children: Zr(O, e.text, i)
      }
    ) }) }),
    /* @__PURE__ */ o(
      $t,
      {
        ref: p,
        unstyled: !0,
        side: "right",
        align: "start",
        sideOffset: 8,
        onOpenAutoFocus: (L) => L.preventDefault(),
        onCloseAutoFocus: (L) => L.preventDefault(),
        onInteractOutside: (L) => {
          var F;
          if ((F = w.current) != null && F.contains(L.target)) {
            L.preventDefault();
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
          maxWidth: Ql
        },
        children: /* @__PURE__ */ o(
          "div",
          {
            id: h,
            role: "menu",
            onKeyDown: $i,
            style: { maxWidth: Ql },
            children: K(e.subitems, e.text, 0)
          }
        )
      }
    )
  ] });
  function K(L, F, $) {
    return L.flatMap((X) => {
      const oe = St(F, X), B = 16 + $ * 12;
      if (Tt(X))
        return [
          /* @__PURE__ */ o(
            "div",
            {
              role: "presentation",
              title: X.text,
              className: "lw:overflow-hidden lw:pr-4 lw:text-[0.7rem] lw:leading-[28px] lw:font-medium lw:tracking-[0.06em] lw:text-ellipsis lw:whitespace-nowrap lw:uppercase lw:text-muted-foreground",
              style: { paddingLeft: B },
              children: X.text
            },
            oe
          ),
          ...K(X.subitems, oe, $ + 1)
        ];
      const A = je(X, t), I = X.path ? "a" : "div";
      return [
        /* @__PURE__ */ y(
          I,
          {
            role: "menuitem",
            tabIndex: -1,
            title: X.text,
            "aria-disabled": X.path ? void 0 : !0,
            "data-selected": A ? "true" : void 0,
            ...X.path ? { href: X.path } : {},
            onClick: (P) => {
              X.path && Ot(P) && (P.preventDefault(), n == null || n(X.path), u(!1));
            },
            className: v(
              "lw:mx-1 lw:my-[1px] lw:flex lw:min-h-8 lw:max-w-full lw:cursor-pointer lw:items-center lw:overflow-hidden lw:rounded-sm lw:pr-4 lw:text-sm lw:outline-none lw:select-none lw:[&_svg]:size-5",
              !A && "lw:hover:bg-accent lw:focus-visible:bg-selected",
              !X.path && "lw:pointer-events-none lw:opacity-40"
            ),
            style: {
              paddingLeft: B,
              color: A ? "#ffffff" : r ? Yr : l,
              backgroundColor: A ? R : void 0
            },
            children: [
              X.icon ? /* @__PURE__ */ o("span", { className: "lw:inline-flex lw:min-w-9 lw:shrink-0 lw:text-inherit", children: X.icon }) : null,
              /* @__PURE__ */ o("span", { className: "lw:min-w-0 lw:flex-auto lw:overflow-hidden lw:text-ellipsis lw:whitespace-nowrap", children: X.text })
            ]
          },
          oe
        )
      ];
    });
  }
}, Di = ({
  link: e,
  activePath: t,
  onLinkClick: n,
  accentColor: l,
  isSecondary: r,
  railShowTitles: s
}) => {
  const i = !!(e.path && t === e.path), { className: a, style: u } = qr(
    r,
    l,
    i,
    s
  ), d = (w) => {
    w.stopPropagation(), !(e.path && !Ot(w)) && (w.preventDefault(), e.path && (n == null || n(e.path)));
  }, p = s ? /* @__PURE__ */ o(Vr, { link: e }) : e.icon;
  return Zr(
    e.path ? /* @__PURE__ */ o(
      "a",
      {
        href: e.path,
        "aria-label": e.text,
        onClick: d,
        className: a,
        style: u,
        children: p
      }
    ) : /* @__PURE__ */ o(
      "button",
      {
        type: "button",
        "aria-label": e.text,
        onClick: d,
        disabled: !0,
        className: a,
        style: u,
        children: p
      }
    ),
    e.text,
    s
  );
}, Li = () => /* @__PURE__ */ o("div", { className: "lw:flex lw:w-full lw:justify-center", children: /* @__PURE__ */ o(sn, { className: "lw:w-[60%]" }) }), Mi = () => /* @__PURE__ */ o("div", { className: "lw:my-4 lw:flex lw:w-full lw:justify-center", children: /* @__PURE__ */ o(sn, { className: "lw:w-[60%]" }) }), er = (e, t) => e.map((n, l) => /* @__PURE__ */ y(c.Fragment, { children: [
  t(n, l),
  l < e.length - 1 ? /* @__PURE__ */ o(Li, {}) : null
] }, l)), Pi = ({
  mainLinks: e,
  secondaryLinks: t = [],
  activePath: n,
  onLinkClick: l,
  accentColor: r = "#01584f",
  surfaceBackgroundColor: s,
  railShowTitles: i = !1
}) => {
  const a = (d, p) => Tt(d) ? /* @__PURE__ */ o(
    ki,
    {
      link: d,
      activePath: n,
      onLinkClick: l,
      accentColor: r,
      isSecondary: p,
      surfaceBackgroundColor: s,
      railShowTitles: i
    }
  ) : /* @__PURE__ */ o(
    Di,
    {
      link: d,
      activePath: n,
      onLinkClick: l,
      accentColor: r,
      isSecondary: p,
      railShowTitles: i
    }
  ), u = i ? "lw:gap-2.5" : "lw:gap-2";
  return /* @__PURE__ */ y(
    "div",
    {
      className: v(
        "lw:box-border lw:flex lw:w-full lw:grow lw:flex-col lw:items-center lw:justify-start lw:pt-4",
        u
      ),
      children: [
        er(e, (d) => a(d, !1)),
        t.length > 0 ? /* @__PURE__ */ y(ve, { children: [
          /* @__PURE__ */ o(Mi, {}),
          /* @__PURE__ */ o("div", { className: "lw:mt-auto lw:pb-4", children: /* @__PURE__ */ o(
            "div",
            {
              className: v(
                "lw:flex lw:flex-col lw:items-center",
                u
              ),
              children: er(
                t,
                (d) => a(d, !0)
              )
            }
          ) })
        ] }) : null
      ]
    }
  );
}, Fi = Pi, Bi = Ct.Root, zi = Ct.Trigger, Hi = "lw:relative lw:flex lw:min-h-8 lw:cursor-pointer lw:items-center lw:gap-2 lw:rounded-sm lw:px-2 lw:py-1 lw:text-sm lw:outline-none lw:select-none lw:focus:bg-accent lw:data-[highlighted]:bg-accent lw:data-[disabled]:pointer-events-none lw:data-[disabled]:opacity-50 lw:data-[variant=destructive]:text-destructive lw:[&_svg]:pointer-events-none lw:[&_svg]:shrink-0 lw:[&_svg:not([class*='size-'])]:size-4", Wi = "lw:z-[1400] lw:max-h-(--radix-dropdown-menu-content-available-height) lw:min-w-40 lw:overflow-x-hidden lw:overflow-y-auto lw:rounded-md lw:border lw:border-solid lw:border-border lw:bg-popover lw:p-1 lw:text-popover-foreground lw:shadow-popover lw:data-[state=open]:animate-in lw:data-[state=open]:fade-in-0 lw:data-[state=open]:zoom-in-95 lw:data-[state=closed]:animate-out lw:data-[state=closed]:fade-out-0 lw:data-[state=closed]:zoom-out-95", Jr = c.forwardRef(
  ({
    className: e,
    sideOffset: t = 4,
    align: n = "start",
    unstyled: l = !1,
    ...r
  }, s) => {
    const i = dn();
    return /* @__PURE__ */ o(Ct.Portal, { children: /* @__PURE__ */ o(
      Ct.Content,
      {
        ref: s,
        ...i,
        "data-slot": "dropdown-menu-content",
        sideOffset: t,
        align: n,
        className: v(
          l ? "lw:z-[1400] lw:outline-none" : Wi,
          e
        ),
        ...r
      }
    ) });
  }
);
Jr.displayName = "DropdownMenuContent";
const Qt = c.forwardRef(({ className: e, variant: t = "default", ...n }, l) => /* @__PURE__ */ o(
  Ct.Item,
  {
    ref: l,
    "data-slot": "dropdown-menu-item",
    "data-variant": t,
    className: v(Hi, e),
    ...n
  }
));
Qt.displayName = "DropdownMenuItem";
const zn = c.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ o(
  Ct.Separator,
  {
    ref: n,
    "data-slot": "dropdown-menu-separator",
    className: v("lw:-mx-1 lw:my-1 lw:h-px lw:bg-border", e),
    ...t
  }
));
zn.displayName = "DropdownMenuSeparator";
const Gi = (e) => e ? xr(e) : "USER", Ui = (e) => e.split(/\s+/).filter(Boolean).slice(0, 2).map((t) => t.charAt(0).toUpperCase()).join(""), tr = "lw:max-w-full lw:overflow-hidden lw:text-ellipsis lw:whitespace-nowrap", zo = ({ count: e }) => e ? /* @__PURE__ */ o("span", { className: "lw:h-5 lw:min-w-[22px] lw:rounded-[10px] lw:bg-destructive-fill lw:px-1.5 lw:text-center lw:text-xs lw:leading-5 lw:font-semibold lw:text-white", children: e > 99 ? "99+" : e }) : null, ll = ({ name: e, avatar: t, color: n, size: l = 36 }) => {
  const [r, s] = c.useState(!1);
  c.useEffect(() => s(!1), [t]);
  const i = !!t && !r;
  return /* @__PURE__ */ o(
    "span",
    {
      className: "lw:relative lw:inline-flex lw:shrink-0 lw:items-center lw:justify-center lw:overflow-hidden lw:rounded-full lw:leading-none lw:font-semibold lw:text-white lw:select-none",
      style: {
        width: l,
        height: l,
        fontSize: l * 0.36,
        backgroundColor: i ? void 0 : n
      },
      children: i ? /* @__PURE__ */ o(
        "img",
        {
          src: t,
          alt: e,
          onError: () => s(!0),
          className: "lw:size-full lw:object-cover"
        }
      ) : Ui(e)
    }
  );
}, Qr = ({ name: e, role: t, avatar: n, avatarColor: l, showText: r }) => /* @__PURE__ */ y(ve, { children: [
  /* @__PURE__ */ o(ll, { name: e, avatar: n, color: l }),
  r && /* @__PURE__ */ y("span", { className: "lw:flex lw:min-w-0 lw:grow lw:flex-col lw:items-start lw:text-left", children: [
    /* @__PURE__ */ o(
      "span",
      {
        className: v(
          tr,
          "lw:text-sm lw:leading-[1.43] lw:font-semibold"
        ),
        children: e
      }
    ),
    /* @__PURE__ */ o(
      "span",
      {
        className: v(
          tr,
          "lw:text-xs lw:leading-[1.66] lw:opacity-80"
        ),
        children: Gi(t)
      }
    )
  ] })
] }), Xi = {
  above: { side: "top", align: "start", sideOffset: 8 },
  "above-end": { side: "top", align: "end", sideOffset: 8 },
  beside: { side: "right", align: "end", sideOffset: 12 }
}, Dn = "lw:mx-1 lw:min-h-9 lw:gap-0 lw:rounded-md lw:px-4 lw:text-sm lw:[&_svg:not([class*='size-'])]:size-5", Ln = "lw:inline-flex lw:min-w-9 lw:shrink-0 lw:items-center lw:text-muted-foreground", Ki = ({
  anchorEl: e,
  onClose: t,
  placement: n,
  width: l,
  contentProps: r,
  openedByHover: s = !1,
  avatarColor: i,
  showNotifications: a,
  notificationCount: u,
  onNotificationsClick: d,
  userName: p = "User",
  userRole: w,
  userAvatar: g,
  menuItems: f = [],
  showSettings: h,
  onSettingsClick: _,
  showThemeToggler: S,
  theme: x,
  onThemeToggle: E,
  onLogout: R
}) => {
  const C = (L) => () => {
    t(), L == null || L();
  }, N = !!e, b = N ? e.getBoundingClientRect() : null, T = c.useRef(null);
  c.useEffect(() => {
    N && typeof document < "u" && (T.current = document.activeElement);
  }, [N]);
  const O = Xi[n], K = (L, F) => {
    const $ = x === L;
    return /* @__PURE__ */ o(
      "button",
      {
        type: "button",
        "aria-pressed": $,
        disabled: !E,
        onClick: () => !$ && (E == null ? void 0 : E()),
        className: v(
          "lw:h-8 lw:flex-1 lw:cursor-pointer lw:rounded-md lw:text-sm lw:font-medium lw:outline-none lw:transition-colors lw:focus-visible:ring-2 lw:focus-visible:ring-ring lw:disabled:cursor-default lw:disabled:opacity-50",
          $ ? "lw:bg-surface lw:text-foreground lw:shadow-[0_1px_3px_rgba(0,0,0,0.12),0_1px_1px_rgba(0,0,0,0.08)]" : "lw:text-muted-foreground lw:hover:text-foreground"
        ),
        children: F
      }
    );
  };
  return /* @__PURE__ */ y(ve, { children: [
    N && !s && typeof document < "u" ? hr(
      /* @__PURE__ */ o(
        "div",
        {
          "aria-hidden": "true",
          "data-slot": "menu-backdrop",
          className: "lw:fixed lw:inset-0 lw:z-[1399]"
        }
      ),
      document.body
    ) : null,
    /* @__PURE__ */ y(
      Bi,
      {
        open: N,
        onOpenChange: (L) => !L && t(),
        modal: !1,
        children: [
          /* @__PURE__ */ o(zi, { asChild: !0, children: /* @__PURE__ */ o(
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
          /* @__PURE__ */ y(
            Jr,
            {
              ...r,
              side: O.side,
              align: O.align,
              sideOffset: O.sideOffset,
              collisionPadding: 8,
              onOpenAutoFocus: (L) => {
                s && L.preventDefault();
              },
              onCloseAutoFocus: (L) => {
                var F, $;
                L.preventDefault(), s || ($ = (F = T.current) == null ? void 0 : F.focus) == null || $.call(F);
              },
              className: "lw:min-w-0 lw:rounded-[10px] lw:px-0 lw:py-1 lw:shadow-[0_8px_24px_rgba(0,0,0,0.12)]",
              style: {
                width: l ?? 240,
                maxWidth: "calc(100vw - 16px)"
              },
              children: [
                /* @__PURE__ */ o("div", { className: "lw:flex lw:flex-row lw:items-center lw:gap-2.5 lw:px-3 lw:py-2", children: /* @__PURE__ */ o(
                  Qr,
                  {
                    name: p,
                    role: w,
                    avatar: g,
                    avatarColor: i,
                    showText: !0
                  }
                ) }),
                /* @__PURE__ */ o(zn, { className: "lw:mx-0" }),
                a && /* @__PURE__ */ y(
                  Qt,
                  {
                    className: Dn,
                    onSelect: C(d),
                    children: [
                      /* @__PURE__ */ o("span", { className: Ln, children: /* @__PURE__ */ o(fr, {}) }),
                      /* @__PURE__ */ o("span", { className: "lw:flex-auto", children: "Notifications" }),
                      /* @__PURE__ */ o(zo, { count: u })
                    ]
                  }
                ),
                f.map((L) => /* @__PURE__ */ y(
                  Qt,
                  {
                    className: Dn,
                    onSelect: C(L.onClick),
                    children: [
                      /* @__PURE__ */ o("span", { className: Ln, children: L.icon }),
                      /* @__PURE__ */ o("span", { className: "lw:flex-auto", children: L.label }),
                      /* @__PURE__ */ o(zo, { count: L.badge })
                    ]
                  },
                  L.key
                )),
                h && /* @__PURE__ */ y(
                  Qt,
                  {
                    className: Dn,
                    onSelect: C(_),
                    children: [
                      /* @__PURE__ */ o("span", { className: Ln, children: /* @__PURE__ */ o(Ms, {}) }),
                      /* @__PURE__ */ o("span", { className: "lw:flex-auto", children: "Settings" })
                    ]
                  }
                ),
                S && /* @__PURE__ */ y(ve, { children: [
                  /* @__PURE__ */ o(zn, { className: "lw:mx-0" }),
                  /* @__PURE__ */ y("div", { className: "lw:px-3 lw:py-2", children: [
                    /* @__PURE__ */ o("span", { className: "lw:mb-1.5 lw:block lw:text-xs lw:leading-[1.5] lw:font-normal lw:tracking-[0.08em] lw:text-muted-foreground lw:uppercase", children: "— Theme" }),
                    /* @__PURE__ */ y(
                      "div",
                      {
                        role: "group",
                        "aria-label": "Theme",
                        className: "lw:flex lw:gap-1 lw:rounded-lg lw:bg-accent lw:p-1",
                        children: [
                          K("light", "Light"),
                          K("dark", "Dark")
                        ]
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ o(zn, { className: "lw:mx-0" }),
                /* @__PURE__ */ y(
                  Qt,
                  {
                    className: v(
                      Dn,
                      // The dark palette's error colors are too dim on the dark menu
                      x === "dark" ? "lw:text-[hsl(0,90%,65%)]" : "lw:text-destructive"
                    ),
                    onSelect: C(R),
                    children: [
                      /* @__PURE__ */ o("span", { className: v(Ln, "lw:text-inherit"), children: /* @__PURE__ */ o(mr, { className: "lw:size-5 lw:text-current" }) }),
                      /* @__PURE__ */ o("span", { className: "lw:flex-auto", children: "Log out" })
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
}, es = Ki, ts = 64, ji = 2, Yt = ({
  label: e,
  icon: t,
  onClick: n,
  active: l,
  color: r,
  activeColor: s,
  activeBackground: i,
  ariaLabel: a,
  haspopup: u,
  isPage: d = !1,
  href: p,
  testId: w
}) => {
  const g = v(
    "lw:flex lw:h-full lw:min-w-0 lw:flex-[1_1_0] lw:cursor-pointer lw:flex-col lw:items-center lw:justify-center lw:gap-0.5 lw:border-0 lw:bg-transparent lw:p-0 lw:no-underline lw:outline-none lw:select-none",
    "lw:focus-visible:outline-2 lw:focus-visible:outline-offset-[-4px] lw:focus-visible:outline-(--lw-item-active) lw:focus-visible:outline-solid"
  ), f = {
    color: l ? s : r,
    "--lw-item-active": s
  }, h = /* @__PURE__ */ y(ve, { children: [
    /* @__PURE__ */ o(
      "span",
      {
        className: "lw:flex lw:h-7 lw:min-w-12 lw:items-center lw:justify-center lw:rounded-[14px] lw:transition-colors lw:duration-150 lw:[&>svg]:size-6",
        style: {
          backgroundColor: l ? i : "transparent"
        },
        children: t
      }
    ),
    /* @__PURE__ */ o(
      "span",
      {
        className: v(
          "lw:text-[11px] lw:leading-[1.2] lw:text-inherit",
          l ? "lw:font-semibold" : "lw:font-medium"
        ),
        children: e
      }
    )
  ] }), _ = {
    onClick: n,
    "aria-label": a ?? e,
    "aria-haspopup": u,
    "aria-expanded": u ? l : void 0,
    "aria-current": d && l ? "page" : void 0,
    "data-testid": w,
    className: g,
    style: f
  };
  return p ? /* @__PURE__ */ o("a", { href: p, ..._, children: h }) : /* @__PURE__ */ o("button", { type: "button", ..._, children: h });
}, Yi = ({
  onMenuClick: e,
  menuOpen: t,
  onSearchClick: n,
  searchOpen: l,
  showAssistant: r,
  assistantLabel: s = "Nexa",
  onAssistantClick: i,
  assistantActive: a,
  showProfile: u,
  background: d,
  color: p,
  activeColor: w,
  activeBackground: g,
  pinnedLinks: f = [],
  activePath: h,
  onLinkClick: _,
  ...S
}) => {
  const x = f.filter((O) => O.path).slice(0, ji), [E, R] = c.useState(
    null
  ), { userName: C = "User", userAvatar: N, avatarColor: b } = S, T = { color: p, activeColor: w, activeBackground: g };
  return /* @__PURE__ */ y(
    "nav",
    {
      "aria-label": "Mobile navigation",
      "data-testid": "mobile-bottom-nav",
      className: "lw:fixed lw:right-0 lw:bottom-0 lw:left-0 lw:z-[1199] lw:flex lw:items-stretch lw:border-t lw:border-solid lw:border-border lw:pb-[env(safe-area-inset-bottom,0px)]",
      style: {
        height: `calc(${ts}px + env(safe-area-inset-bottom, 0px))`,
        backgroundColor: d
      },
      children: [
        e && /* @__PURE__ */ o(
          Yt,
          {
            label: "Menu",
            icon: /* @__PURE__ */ o(pr, {}),
            onClick: e,
            active: t,
            haspopup: "dialog",
            testId: "mobile-nav-menu",
            ...T
          }
        ),
        x.map((O) => /* @__PURE__ */ o(
          Yt,
          {
            label: O.text,
            icon: O.icon,
            href: O.path,
            onClick: (K) => {
              Ot(K) && (K.preventDefault(), _ == null || _(O.path));
            },
            active: st(O, h),
            isPage: !0,
            testId: `mobile-nav-link-${O.text}`,
            ...T
          },
          O.path
        )),
        r && /* @__PURE__ */ o(
          Yt,
          {
            label: s,
            ariaLabel: `Ask ${s}`,
            icon: /* @__PURE__ */ o(
              "span",
              {
                className: "lw:flex lw:h-7 lw:w-10 lw:items-center lw:justify-center lw:rounded-lg lw:border lw:border-solid lw:bg-[rgba(9,193,174,0.1)]",
                style: {
                  borderColor: a ? "#09C1AE" : "rgba(9, 193, 174, 0.45)"
                },
                children: /* @__PURE__ */ o(Jt, { size: 18 })
              }
            ),
            onClick: i,
            active: a,
            testId: "mobile-nav-nexa",
            ...T
          }
        ),
        n && /* @__PURE__ */ o(
          Yt,
          {
            label: "Search",
            icon: /* @__PURE__ */ o(Uo, {}),
            onClick: n,
            active: l,
            haspopup: "dialog",
            testId: "mobile-nav-search",
            ...T
          }
        ),
        u && /* @__PURE__ */ y(ve, { children: [
          /* @__PURE__ */ o(
            Yt,
            {
              label: "Account",
              ariaLabel: `Account menu for ${C}`,
              icon: /* @__PURE__ */ o(
                ll,
                {
                  name: C,
                  avatar: N,
                  color: b,
                  size: 26
                }
              ),
              onClick: (O) => R(O.currentTarget),
              active: !!E,
              haspopup: "menu",
              testId: "mobile-nav-account",
              ...T
            }
          ),
          /* @__PURE__ */ o(
            es,
            {
              anchorEl: E,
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
}, qi = Yi, Ho = Vt.Root, Vi = {
  right: "lw:inset-y-0 lw:right-0 lw:h-full lw:border-l lw:data-[state=open]:slide-in-from-right lw:data-[state=closed]:slide-out-to-right",
  left: "lw:inset-y-0 lw:left-0 lw:h-full lw:border-r lw:data-[state=open]:slide-in-from-left lw:data-[state=closed]:slide-out-to-left",
  top: "lw:inset-x-0 lw:top-0 lw:h-auto lw:border-b lw:data-[state=open]:slide-in-from-top lw:data-[state=closed]:slide-out-to-top",
  bottom: "lw:inset-x-0 lw:bottom-0 lw:h-auto lw:border-t lw:data-[state=open]:slide-in-from-bottom lw:data-[state=closed]:slide-out-to-bottom"
}, Un = c.forwardRef(
  ({
    className: e,
    children: t,
    side: n = "right",
    overlay: l = !0,
    overlayClassName: r,
    srTitle: s,
    ...i
  }, a) => {
    const u = dn();
    return /* @__PURE__ */ y(Vt.Portal, { children: [
      l ? /* @__PURE__ */ o(
        Vt.Overlay,
        {
          ...u,
          "data-slot": "sheet-overlay",
          "data-invisible": l === "invisible" ? "true" : void 0,
          className: v(
            "lw:fixed lw:inset-0 lw:z-[1200] lw:data-[state=open]:animate-in lw:data-[state=open]:fade-in-0 lw:data-[state=closed]:animate-out lw:data-[state=closed]:fade-out-0",
            l === "invisible" ? "lw:bg-transparent" : "lw:bg-black/35",
            r
          )
        }
      ) : null,
      /* @__PURE__ */ y(
        Vt.Content,
        {
          ref: a,
          ...u,
          "data-slot": "sheet-content",
          "data-side": n,
          "aria-describedby": void 0,
          className: v(
            "lw:fixed lw:z-[1200] lw:flex lw:flex-col lw:border-solid lw:border-border lw:bg-popover lw:text-popover-foreground lw:shadow-popover lw:outline-none lw:transition lw:ease-in-out lw:data-[state=open]:animate-in lw:data-[state=open]:duration-200 lw:data-[state=closed]:animate-out lw:data-[state=closed]:duration-150",
            Vi[n],
            e
          ),
          ...i,
          children: [
            s ? /* @__PURE__ */ o(Vt.Title, { className: "lw:sr-only", children: s }) : null,
            t
          ]
        }
      )
    ] });
  }
);
Un.displayName = "SheetContent";
const Zi = ({
  open: e,
  onClose: t,
  search: n
}) => /* @__PURE__ */ o(Ho, { open: e, onOpenChange: (l) => !l && t(), children: /* @__PURE__ */ o(
  Un,
  {
    side: "top",
    "aria-label": "Search",
    srTitle: "Search",
    onOpenAutoFocus: (l) => {
      var s;
      const r = (s = l.currentTarget) == null ? void 0 : s.querySelector(
        'input, textarea, [contenteditable="true"]'
      );
      r && (l.preventDefault(), r.focus());
    },
    className: "lw:rounded-b-xl lw:border-b-0 lw:p-4 lw:pt-[calc(16px+env(safe-area-inset-top,0px))]",
    children: /* @__PURE__ */ y(
      "div",
      {
        "data-testid": "mobile-search-sheet",
        className: "lw:flex lw:flex-row lw:items-center lw:gap-2",
        children: [
          /* @__PURE__ */ o("div", { "data-lw-host": "", className: "lw:min-w-0 lw:flex-auto", children: n }),
          /* @__PURE__ */ o(
            Jn,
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
) }), Ji = Zi, Qi = ({
  height: e,
  onMenuClick: t,
  appName: n,
  logo: l,
  onBrandClick: r,
  brandMenuOpen: s,
  background: i,
  color: a,
  brandColor: u = a,
  endContent: d
}) => /* @__PURE__ */ o(
  "header",
  {
    className: "lw:fixed lw:top-0 lw:right-0 lw:left-0 lw:z-[1100] lw:flex lw:flex-col lw:border-b lw:border-solid lw:border-border",
    style: { height: e, background: i, color: a },
    children: /* @__PURE__ */ y(
      "div",
      {
        className: "lw:flex lw:items-center lw:gap-2 lw:px-2",
        style: { minHeight: e },
        children: [
          t && /* @__PURE__ */ o(
            Jn,
            {
              variant: "bare",
              size: "none",
              "aria-label": "Open navigation menu",
              onClick: t,
              className: "lw:size-10 lw:rounded-full lw:text-inherit lw:hover:bg-black/5 lw:dark:hover:bg-white/10 lw:[&_svg:not([class*=size-])]:size-6",
              style: { color: a },
              children: /* @__PURE__ */ o(pr, {})
            }
          ),
          /* @__PURE__ */ o(
            Wn,
            {
              title: n,
              appName: n,
              logo: l,
              onClick: r,
              menuOpen: s,
              color: u,
              testId: "mobile-brand"
            }
          ),
          d ? /* @__PURE__ */ o("div", { className: "lw:ml-auto lw:flex lw:items-center", children: d }) : null
        ]
      }
    )
  }
), ec = Qi;
function ns({
  count: e = 0,
  max: t = 99,
  dot: n = !1,
  showZero: l = !1,
  invisible: r,
  children: s,
  className: i,
  badgeClassName: a,
  badgeStyle: u,
  label: d
}) {
  const p = r ?? (!l && e <= 0);
  return /* @__PURE__ */ y(
    "span",
    {
      className: v(
        "lw:relative lw:inline-flex lw:shrink-0 lw:align-middle",
        i
      ),
      children: [
        s,
        /* @__PURE__ */ o(
          "span",
          {
            "data-slot": "badge",
            "data-dot": n ? "true" : void 0,
            "data-invisible": p ? "true" : "false",
            "aria-hidden": d ? void 0 : !0,
            "aria-label": d,
            className: v(
              "lw:pointer-events-none lw:absolute lw:top-0 lw:right-0 lw:z-[1] lw:flex lw:translate-x-1/2 lw:-translate-y-1/2 lw:items-center lw:justify-center lw:rounded-full lw:bg-destructive-fill lw:font-semibold lw:text-white lw:transition-transform lw:duration-200",
              n ? "lw:size-2" : "lw:h-5 lw:min-w-5 lw:px-1.5 lw:text-[0.75rem] lw:leading-none",
              p && "lw:scale-0",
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
const os = c.createContext(void 0), tc = ({
  count: e,
  onClick: t,
  triggerProps: n,
  active: l,
  color: r,
  hoverColor: s,
  tooltipPlacement: i,
  testId: a
}) => {
  const u = el(), d = c.useContext(os), p = c.useContext(un), w = e ? `Notifications, ${e} unread` : "Notifications";
  return /* @__PURE__ */ o(
    qe,
    {
      title: w,
      side: i,
      arrow: !0,
      ...u,
      disabled: l,
      children: /* @__PURE__ */ o(
        "button",
        {
          type: "button",
          onClick: t,
          ...n,
          "aria-label": w,
          "data-testid": a,
          className: v(
            "lw:inline-flex lw:shrink-0 lw:cursor-pointer lw:items-center lw:justify-center lw:rounded-lg lw:outline-none lw:transition-colors lw:hover:bg-(--lw-hover) lw:focus-visible:outline-2 lw:focus-visible:outline-solid lw:focus-visible:outline-(--lw-fg) lw:[&_svg]:size-6",
            !p && "lw:p-2"
          ),
          style: {
            color: r,
            "--lw-fg": r,
            "--lw-hover": s,
            ...p ? {
              width: Re,
              height: Re
            } : {}
          },
          children: /* @__PURE__ */ o(
            ns,
            {
              count: e,
              max: 99,
              badgeClassName: "lw:h-4 lw:min-w-4 lw:px-1 lw:text-[10px]",
              children: d ?? /* @__PURE__ */ o(fr, {})
            }
          )
        }
      )
    }
  );
}, rl = tc, nr = 14, nc = 18, oc = "blur(12px) saturate(180%) brightness(1.04)", lc = (() => {
  var t;
  if (typeof navigator > "u")
    return !1;
  const e = (t = navigator.userAgentData) == null ? void 0 : t.brands;
  return !!(e != null && e.some(({ brand: n }) => /Chromium/.test(n)));
})(), rc = (e, t, n) => {
  const l = Math.min(0.45, n / e), r = Math.min(0.45, n / t), s = `<svg xmlns="http://www.w3.org/2000/svg" width="${e}" height="${t}"><defs><linearGradient id="x" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#ff0000"/><stop offset="${l}" stop-color="#800000"/><stop offset="${1 - l}" stop-color="#800000"/><stop offset="1" stop-color="#000000"/></linearGradient><linearGradient id="y" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#00ff00"/><stop offset="${r}" stop-color="#008000"/><stop offset="${1 - r}" stop-color="#008000"/><stop offset="1" stop-color="#000000"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#x)"/><rect width="100%" height="100%" fill="url(#y)" style="mix-blend-mode:screen"/></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(s)}`;
}, sc = 140, or = 0.22, ac = 0.14, ic = (e, t, n) => {
  const l = c.useRef(n);
  l.current = n, c.useEffect(() => {
    if (!t || typeof document > "u" || typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-transparency: reduce)").matches)
      return;
    const r = { x: 0, y: 0, i: 0 }, s = { x: 0, y: 0, i: 0 };
    let i = 0;
    const a = () => {
      var f;
      const g = e.current;
      g && (g.style.setProperty("--lx", `${s.x.toFixed(1)}px`), g.style.setProperty("--ly", `${s.y.toFixed(1)}px`), g.style.setProperty("--li", s.i.toFixed(3)), (f = l.current) == null || f.call(l, s.x, s.y, s.i));
    }, u = () => {
      s.x += (r.x - s.x) * or, s.y += (r.y - s.y) * or, s.i += (r.i - s.i) * ac;
      const g = Math.abs(r.x - s.x) < 0.3 && Math.abs(r.y - s.y) < 0.3 && Math.abs(r.i - s.i) < 3e-3;
      g && (s.x = r.x, s.y = r.y, s.i = r.i), a(), i = g ? 0 : requestAnimationFrame(u);
    }, d = () => {
      i || (i = requestAnimationFrame(u));
    }, p = (g) => {
      const f = e.current;
      if (g.pointerType === "touch" || !f)
        return;
      const h = f.getBoundingClientRect();
      if (!h.width || !h.height)
        return;
      r.x = (g.clientX - h.left) * f.offsetWidth / h.width, r.y = (g.clientY - h.top) * f.offsetHeight / h.height;
      const _ = Math.max(
        h.left - g.clientX,
        0,
        g.clientX - h.right
      ), S = Math.max(
        h.top - g.clientY,
        0,
        g.clientY - h.bottom
      );
      r.i = Math.max(0, 1 - Math.hypot(_, S) / sc), s.i < 0.01 && (s.x = r.x, s.y = r.y), d();
    }, w = () => {
      r.i = 0, d();
    };
    return document.addEventListener("pointermove", p, { passive: !0 }), document.documentElement.addEventListener("mouseleave", w), () => {
      cancelAnimationFrame(i), document.removeEventListener("pointermove", p), document.documentElement.removeEventListener("mouseleave", w);
    };
  }, [e, t]);
}, ls = c.forwardRef(
  ({
    isDark: e,
    solid: t,
    className: n,
    style: l,
    "data-testid": r,
    refract: s = !0,
    light: i = !0,
    onLight: a
  }, u) => {
    const d = c.useRef(null), p = s && Do;
    ic(d, i && Do, a);
    const w = Yn(), g = `lumora-glass-${c.useId().replace(/[^a-zA-Z0-9-]/g, "")}`, [f, h] = c.useState(null), _ = c.useRef(null), S = c.useCallback(
      (C) => {
        var b;
        if (d.current = C, typeof u == "function" ? u(C) : u && (u.current = C), (b = _.current) == null || b.disconnect(), _.current = null, !C || !p || !lc || typeof ResizeObserver > "u")
          return;
        const N = () => {
          const T = C.offsetWidth, O = C.offsetHeight;
          h(
            (K) => (K == null ? void 0 : K.width) === T && K.height === O ? K : T && O ? { width: T, height: O } : null
          );
        };
        _.current = new ResizeObserver(N), _.current.observe(C), N();
      },
      [u, p]
    ), x = c.useMemo(
      () => f ? rc(f.width, f.height, nr) : null,
      [f]
    ), E = p && !!(x && f), R = ea(e, t, w);
    return /* @__PURE__ */ y(ve, { children: [
      E ? /* @__PURE__ */ o(
        "svg",
        {
          "aria-hidden": !0,
          width: "0",
          height: "0",
          style: { position: "absolute", pointerEvents: "none" },
          children: /* @__PURE__ */ y(
            "filter",
            {
              id: g,
              x: "0",
              y: "0",
              width: f.width,
              height: f.height,
              filterUnits: "userSpaceOnUse",
              primitiveUnits: "userSpaceOnUse",
              colorInterpolationFilters: "sRGB",
              children: [
                /* @__PURE__ */ o(
                  "feImage",
                  {
                    href: x,
                    x: "0",
                    y: "0",
                    width: f.width,
                    height: f.height,
                    preserveAspectRatio: "none",
                    result: "map"
                  }
                ),
                /* @__PURE__ */ o(
                  "feGaussianBlur",
                  {
                    in: "map",
                    stdDeviation: nr / 3,
                    result: "softMap"
                  }
                ),
                /* @__PURE__ */ o(
                  "feDisplacementMap",
                  {
                    in: "SourceGraphic",
                    in2: "softMap",
                    scale: nc,
                    xChannelSelector: "R",
                    yChannelSelector: "G"
                  }
                )
              ]
            }
          )
        }
      ) : null,
      /* @__PURE__ */ o(
        "div",
        {
          ref: S,
          "aria-hidden": !0,
          "data-testid": r,
          "data-refract": E ? "true" : void 0,
          className: v(
            R.className,
            E && "lw:reduce-transparency:[backdrop-filter:none]! lw:reduce-transparency:[-webkit-backdrop-filter:none]!",
            n
          ),
          style: {
            ...R.style,
            ...E ? {
              backdropFilter: `url(#${g}) ${oc}`
            } : {},
            ...l
          }
        }
      )
    ] });
  }
);
ls.displayName = "GlassLayer";
const Qn = ls, cc = '[role="menuitem"]:not([aria-disabled="true"])', rs = (e) => Array.from(e.querySelectorAll(cc)), ss = (e) => {
  if (!e)
    return !1;
  const t = e.querySelector(
    '[role="menuitem"][data-selected="true"]'
  ) ?? rs(e)[0];
  return t == null || t.focus(), !!t;
}, sl = c.forwardRef(({ className: e, onKeyDown: t, ...n }, l) => /* @__PURE__ */ o(
  "ul",
  {
    ref: l,
    role: "menu",
    className: v(
      "lw:relative lw:m-0 lw:list-none lw:outline-none",
      e
    ),
    onKeyDown: (r) => {
      if (t == null || t(r), r.defaultPrevented)
        return;
      const s = rs(r.currentTarget);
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
sl.displayName = "ShellMenuList";
const Xn = c.forwardRef(({ className: e, onKeyDown: t, selected: n, ...l }, r) => /* @__PURE__ */ o(
  "li",
  {
    ref: r,
    role: "menuitem",
    tabIndex: -1,
    "data-selected": n ? "true" : void 0,
    className: v(
      "lw:relative lw:flex lw:cursor-pointer lw:items-center lw:outline-none lw:select-none lw:transition-colors",
      e
    ),
    onKeyDown: (s) => {
      t == null || t(s), !s.defaultPrevented && (s.key === "Enter" || s.key === " ") && (s.preventDefault(), s.currentTarget.click());
    },
    ...l
  }
));
Xn.displayName = "ShellMenuItem";
const dc = ({
  className: e
}) => /* @__PURE__ */ o(
  "li",
  {
    role: "separator",
    className: v("lw:my-1 lw:h-px lw:list-none lw:bg-border", e)
  }
), uc = 150, wc = ({
  open: e,
  onOpen: t,
  onClose: n
}) => {
  const l = c.useRef(void 0), r = c.useRef(null), [s, i] = c.useState(!1), [a, u] = c.useState(!1), [d, p] = c.useState(e);
  e !== d && (p(e), e && (u(s), i(!1)));
  const w = c.useRef({ open: e, openedByHover: a, onOpen: t, onClose: n });
  w.current = { open: e, openedByHover: a, onOpen: t, onClose: n };
  const g = () => {
    clearTimeout(l.current), l.current = void 0;
  }, f = c.useRef(!1), h = c.useRef(!1), _ = c.useRef(void 0), S = () => {
    h.current = !1, _.current && (document.removeEventListener("pointermove", _.current), _.current = void 0);
  }, x = (b) => {
    const T = r.current, O = T == null ? void 0 : T.getBoundingClientRect();
    return b.target instanceof Node && !!(T != null && T.contains(b.target)) || !!O && b.clientX >= O.left && b.clientX <= O.right && b.clientY >= O.top && b.clientY <= O.bottom;
  }, E = () => {
    S(), h.current = !0, _.current = (b) => {
      b.pointerType === "mouse" && !x(b) && S();
    }, document.addEventListener("pointermove", _.current);
  };
  c.useEffect(
    () => () => {
      g(), e && !f.current && E(), f.current = !1;
    },
    [e]
  ), c.useEffect(() => S, []);
  const R = (b) => {
    b.pointerType === "mouse" && (g(), w.current.open ? w.current.openedByHover && (l.current = setTimeout(() => {
      f.current = !0, w.current.onClose();
    }, Gr)) : i(!1));
  };
  return { triggerProps: {
    onPointerEnter: (b) => {
      if (b.pointerType !== "mouse" || (g(), r.current = b.currentTarget, w.current.open || h.current))
        return;
      const T = b.currentTarget;
      l.current = setTimeout(() => {
        w.current.open || (i(!0), w.current.onOpen(T));
      }, uc);
    },
    onPointerLeave: R,
    // The click that follows opens it as a hover would, so leaving closes it
    onPointerDown: (b) => {
      b.pointerType === "mouse" && (g(), r.current = b.currentTarget, w.current.open || i(!0));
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
}, eo = wc, lr = $e(Dr), rr = $e(Zn), fc = 240, mc = 8, as = '[data-rail-surface], [data-testid="sidebar-hover-panel"], aside', is = (e) => {
  const t = e.getBoundingClientRect(), n = e.closest(as);
  if (!n)
    return t;
  const l = n.getBoundingClientRect().right + mc;
  return new DOMRect(l, t.top, 0, t.height);
}, pc = "lw:overflow-hidden lw:rounded-xl lw:border lw:border-solid lw:border-border lw:bg-popover lw:text-popover-foreground lw:shadow-[0_8px_24px_rgba(0,0,0,0.12)]", hc = ({
  anchorEl: e,
  onClose: t,
  platforms: n,
  currentKey: l,
  onSelect: r,
  accentColor: s,
  glass: i = !1,
  contentProps: a,
  openedByHover: u = !1
}) => {
  const d = Ve(), p = !!e, w = !!(e != null && e.closest(as)), g = Yo(d ? "hsl(220, 30%, 7%)" : "#ffffff"), f = c.useRef(null), h = c.useMemo(
    () => ({
      current: e && {
        // Lets floating-ui follow the anchor's scroll parents and resizes
        contextElement: e,
        getBoundingClientRect: () => is(e)
      }
    }),
    [e]
  ), _ = tl({
    enabled: i,
    isDark: d,
    selector: '[role="menuitem"]',
    radius: nt
  }), S = /* @__PURE__ */ o(
    sl,
    {
      ref: f,
      "aria-label": "Switch platform",
      "data-testid": "platform-menu-list",
      className: "lw:p-1",
      children: n.map((x) => {
        const E = x.key === l, R = x.accentColor ?? s;
        return /* @__PURE__ */ y(
          Xn,
          {
            selected: E,
            onClick: () => r(x),
            "data-testid": `platform-item-${x.key}`,
            className: v(
              // Compact: 14px name over a 12px description.
              "lw:px-3 lw:py-1.5",
              i ? (
                // Glass: the tick marks the current platform and
                // the lens is the only hover fill
                "lw:rounded-md"
              ) : "lw:rounded-lg lw:hover:bg-accent lw:focus-visible:bg-accent lw:data-[selected=true]:bg-selected"
            ),
            children: [
              /* @__PURE__ */ o("span", { className: "lw:flex lw:min-w-6 lw:shrink-0 lw:items-center", children: /* @__PURE__ */ o(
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
              /* @__PURE__ */ y("span", { className: "lw:min-w-0 lw:flex-auto", children: [
                /* @__PURE__ */ o("span", { className: "lw:block lw:text-sm lw:leading-5 lw:font-semibold lw:text-foreground", children: x.name }),
                x.description ? /* @__PURE__ */ o("span", { className: "lw:block lw:text-xs lw:leading-[18px] lw:text-muted-foreground", children: x.description }) : null
              ] }),
              E ? /* @__PURE__ */ o(
                Ps,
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
  return /* @__PURE__ */ y(
    wn,
    {
      open: p,
      onOpenChange: (x) => {
        x || t();
      },
      modal: !u,
      children: [
        /* @__PURE__ */ o(
          fn,
          {
            virtualRef: h
          }
        ),
        /* @__PURE__ */ o(
          $t,
          {
            unstyled: !0,
            side: w ? "right" : "bottom",
            align: "start",
            sideOffset: w ? 0 : 8,
            collisionPadding: 16,
            ...a,
            onClick: (x) => x.stopPropagation(),
            onInteractOutside: (x) => {
              a == null || a.onInteractOutside(x), x.target instanceof Node && (e != null && e.contains(x.target)) && x.preventDefault();
            },
            onOpenAutoFocus: (x) => {
              x.preventDefault(), u || ss(f.current);
            },
            onCloseAutoFocus: (x) => {
              var E;
              x.preventDefault(), u || (E = e == null ? void 0 : e.focus) == null || E.call(e);
            },
            className: "lw:max-w-[calc(100vw-32px)]",
            children: /* @__PURE__ */ o(
              "div",
              {
                "data-testid": "platform-menu",
                "data-glass": i ? "true" : void 0,
                className: i ? "lw:relative lw:rounded-md" : pc,
                style: { minWidth: fc },
                children: i ? /* @__PURE__ */ y(ve, { children: [
                  /* @__PURE__ */ o(
                    Qn,
                    {
                      isDark: d,
                      solid: g,
                      className: v(
                        "lw:absolute lw:inset-0 lw:origin-top-left lw:rounded-[inherit]",
                        Ie
                      ),
                      style: {
                        animation: `${Vo} ${lr.duration}ms ${lr.easing} both`
                      }
                    }
                  ),
                  /* @__PURE__ */ y(
                    "div",
                    {
                      ..._.containerProps,
                      className: v(
                        "lw:relative lw:overflow-hidden lw:rounded-[inherit]",
                        Ie
                      ),
                      style: {
                        animation: `${Zo} ${rr.duration}ms ${rr.easing} 70ms both`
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
}, gc = ({ children: e, anchorEl: t, onOpen: n, hoverOpen: l = !1, ...r }) => {
  const s = c.useRef(null), i = !!(t && s.current && t.contains(s.current)), a = eo({
    open: i,
    // The brand button anchors the menu, as a click on it does
    onOpen: (u) => n(u.closest("button") ?? u),
    onClose: r.onClose
  });
  return /* @__PURE__ */ y(
    "span",
    {
      ref: s,
      ...l ? a.triggerProps : {},
      "data-testid": "platform-switcher-logo",
      className: "lw:relative lw:inline-flex lw:items-center lw:justify-center lw:p-1.5 lw:after:absolute lw:after:right-px lw:after:bottom-px lw:after:border-solid lw:after:[border-width:0_0_5px_5px] lw:after:[border-color:transparent_transparent_currentColor_transparent] lw:after:opacity-55 lw:after:content-['']",
      children: [
        e,
        /* @__PURE__ */ o(
          hc,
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
}, Wo = "lw:outline-none lw:focus:outline-none", bc = "lw:flex lw:flex-col lw:overflow-hidden lw:rounded-xl lw:border lw:border-solid lw:border-border lw:bg-popover lw:text-popover-foreground lw:shadow-[0_8px_24px_rgba(0,0,0,0.12)]", sr = $e(Dr), ar = $e(Zn), xc = '[role="menuitem"], button[data-testid="account-menu-header"], [data-testid="menu-item-theme"]', vc = ({ mode: e, onToggle: t, accentColor: n, tint: l, glass: r = !1 }) => {
  const s = Ve(), i = Yn(), a = c.useRef(null), u = c.useRef(null), d = (g) => {
    var f;
    g !== e && (t == null || t()), (f = (g === "light" ? a : u).current) == null || f.focus();
  }, p = (g) => {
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
  }, w = (g, f, h, _) => {
    const S = e === g;
    return /* @__PURE__ */ o(
      "button",
      {
        type: "button",
        ref: _,
        role: "radio",
        "aria-checked": S,
        "aria-label": f,
        tabIndex: S ? 0 : -1,
        onClick: () => d(g),
        "data-testid": `theme-segment-${g}`,
        className: v(
          "lw:inline-flex lw:h-6 lw:w-8 lw:cursor-pointer lw:items-center lw:justify-center lw:transition-[background-color,color,box-shadow,transform] lw:duration-150 lw:ease-out lw:focus-visible:shadow-[0_0_0_2px_var(--lw-seg-ring)]",
          r ? "lw:rounded-md" : "lw:rounded-full",
          !S && "lw:text-muted-foreground lw:hover:text-foreground",
          // On glass each mode answers the pointer itself, so the
          // row's lens is not the only thing that moves
          r && "lw:hover:scale-[1.06] lw:active:scale-[0.94]",
          r && !S && (s ? "lw:hover:bg-white/12" : "lw:hover:bg-white/75"),
          Wo
        ),
        style: {
          "--lw-seg-ring": it(n, 0.6),
          // White on dark: the accent is too dim against a dark surface
          ...S ? {
            color: s ? "#ffffff" : n,
            backgroundColor: l,
            ...r ? Sr(s, i) : {}
          } : {}
        },
        children: /* @__PURE__ */ o(h, { className: "lw:size-4" })
      }
    );
  };
  return /* @__PURE__ */ y(
    "div",
    {
      role: "radiogroup",
      "aria-label": "Theme",
      "data-testid": "theme-segments",
      onKeyDown: p,
      className: v(
        "lw:flex lw:shrink-0 lw:flex-row lw:gap-0.5 lw:bg-selected lw:p-[3px]",
        r ? "lw:rounded-md" : "lw:rounded-full"
      ),
      children: [
        w("light", "Light", Bs, a),
        w("dark", "Dark", zs, u)
      ]
    }
  );
}, yc = 80, Ec = ({
  open: e,
  anchorEl: t,
  onClose: n,
  width: l,
  renderAvatar: r,
  userName: s,
  userEmail: i,
  roleLabel: a,
  accentColor: u,
  tint: d,
  showThemeToggler: p,
  theme: w,
  onThemeToggle: g,
  onProfileClick: f,
  onAiUsageClick: h,
  aiUsageCaption: _,
  userStatus: S,
  onLinkClick: x,
  menuItems: E = [],
  onLogout: R,
  glass: C = !1,
  contentProps: N,
  openedByHover: b = !1
}) => {
  const T = Ve(), O = Yo(T ? "hsl(220, 30%, 7%)" : "#ffffff"), K = c.useRef(null), L = c.useMemo(
    () => ({
      current: t && {
        contextElement: t,
        getBoundingClientRect: () => is(t)
      }
    }),
    [t]
  ), F = tl({
    enabled: C,
    isDark: T,
    selector: xc,
    radius: nt
  }), $ = (H) => {
    n(), H == null || H();
  }, X = (H) => {
    n(), H.onClick ? H.onClick() : H.path && (x == null || x(H.path));
  }, oe = v(
    "lw:min-h-8 lw:gap-1 lw:px-3 lw:py-1.5 lw:text-sm lw:leading-5",
    C ? "lw:rounded-md" : "lw:rounded-lg lw:hover:bg-(--lw-menu-tint) lw:focus-visible:bg-(--lw-menu-tint)"
  ), B = "lw:flex lw:min-w-8 lw:shrink-0 lw:items-center lw:[&_svg]:size-5", A = v(
    "lw:cursor-pointer lw:rounded-sm lw:text-xs lw:leading-[18px] lw:font-semibold lw:tracking-[0.02em] lw:hover:underline lw:hover:underline-offset-2 lw:focus-visible:shadow-[0_0_0_2px_var(--lw-link-ring)]",
    Wo
  ), I = T ? "#ffffff" : u, P = /* @__PURE__ */ o("span", { "aria-hidden": !0, className: "lw:shrink-0 lw:text-xs lw:text-faint", children: "·" }), J = h ? /* @__PURE__ */ y(
    "div",
    {
      "data-testid": "account-menu-links",
      className: "lw:mt-0.5 lw:flex lw:min-w-0 lw:flex-row lw:items-center lw:gap-1.5 lw:whitespace-nowrap",
      children: [
        f ? /* @__PURE__ */ y(ve, { children: [
          /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              onClick: () => $(f),
              "data-testid": "account-menu-view-profile",
              className: v(A, "lw:shrink-0"),
              style: { color: I },
              children: "View profile"
            }
          ),
          P
        ] }) : null,
        /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            onClick: () => $(h),
            "data-testid": "account-menu-ai-usage",
            className: v(A, "lw:shrink-0"),
            style: { color: I },
            children: "My AI usage"
          }
        ),
        _ ? /* @__PURE__ */ y(ve, { children: [
          P,
          /* @__PURE__ */ o(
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
  ) : null, U = /* @__PURE__ */ y("div", { className: "lw:flex lw:flex-row lw:items-center lw:gap-2.5 lw:p-3", children: [
    r(36),
    /* @__PURE__ */ y("div", { className: "lw:min-w-0 lw:flex-1", children: [
      /* @__PURE__ */ o("p", { className: "lw:truncate lw:text-sm lw:leading-5 lw:font-semibold lw:text-foreground", children: s }),
      i ? /* @__PURE__ */ o(
        "p",
        {
          "data-testid": "account-menu-email",
          className: "lw:truncate lw:text-xs lw:leading-[18px] lw:text-muted-foreground",
          children: i
        }
      ) : null,
      a || S ? /* @__PURE__ */ y("div", { className: "lw:flex lw:min-w-0 lw:flex-row lw:flex-wrap lw:items-center lw:gap-x-1.5 lw:gap-y-0.5", children: [
        a ? /* @__PURE__ */ o(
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
          /* @__PURE__ */ o(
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
      f && !h ? /* @__PURE__ */ o(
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
  return /* @__PURE__ */ y(
    wn,
    {
      open: e && !!t,
      onOpenChange: (H) => {
        H || n();
      },
      modal: !b,
      children: [
        /* @__PURE__ */ o(
          fn,
          {
            virtualRef: L
          }
        ),
        /* @__PURE__ */ o(
          $t,
          {
            ...N,
            unstyled: !0,
            side: "right",
            align: "end",
            sideOffset: 0,
            collisionPadding: 16,
            onOpenAutoFocus: (H) => {
              H.preventDefault(), b || ss(K.current);
            },
            onCloseAutoFocus: (H) => {
              var ae;
              H.preventDefault(), b || (ae = t == null ? void 0 : t.focus) == null || ae.call(t);
            },
            className: "lw:max-w-[calc(100vw-32px)]",
            children: /* @__PURE__ */ y(
              "div",
              {
                "data-testid": "account-menu",
                "data-glass": C ? "true" : void 0,
                className: v(
                  C ? (
                    // The rows give up their own hover fill: one drop of
                    // glass (the lens) glides behind whichever is hovered
                    "lw:relative lw:rounded-md"
                  ) : bc
                ),
                style: {
                  // With a cost beside "My AI usage" the card grows to fit that line
                  // (up to CAPTION_EXTRA_PX wider); otherwise it is the sidebar's width.
                  width: _ ? "max-content" : l,
                  minWidth: l,
                  maxWidth: _ ? l + yc : l,
                  "--lw-menu-tint": d,
                  "--lw-link-ring": it(u, 0.6)
                },
                children: [
                  C ? /* @__PURE__ */ o(
                    Qn,
                    {
                      isDark: T,
                      solid: O,
                      className: v(
                        "lw:absolute lw:inset-0 lw:origin-bottom-left lw:rounded-[inherit]",
                        Ie
                      ),
                      style: {
                        animation: `${Vo} ${sr.duration}ms ${sr.easing} both`
                      }
                    }
                  ) : null,
                  /* @__PURE__ */ y(
                    "div",
                    {
                      ...F.containerProps,
                      className: C ? v(
                        "lw:relative lw:flex lw:flex-col lw:overflow-hidden lw:rounded-[inherit]",
                        Ie
                      ) : "lw:contents",
                      style: C ? {
                        animation: `${Zo} ${ar.duration}ms ${ar.easing} 70ms both`
                      } : void 0,
                      children: [
                        F.lens,
                        f && !h ? /* @__PURE__ */ o(
                          "button",
                          {
                            type: "button",
                            onClick: () => $(f),
                            "data-testid": "account-menu-header",
                            className: v(
                              "lw:group lw:relative lw:block lw:w-full lw:cursor-pointer lw:text-left lw:transition-colors lw:duration-150 lw:[&_[data-hint]]:hidden lw:hover:[&_[data-hint]]:block lw:hover:[&_[data-role]]:hidden lw:focus-visible:[&_[data-hint]]:block lw:focus-visible:[&_[data-role]]:hidden",
                              !C && "lw:hover:bg-(--lw-menu-tint) lw:focus-visible:bg-(--lw-menu-tint)",
                              Wo
                            ),
                            children: U
                          }
                        ) : /* @__PURE__ */ o(
                          "div",
                          {
                            "data-testid": "account-menu-header",
                            className: "lw:relative",
                            children: U
                          }
                        ),
                        /* @__PURE__ */ o(sn, { className: "lw:relative" }),
                        p ? /* @__PURE__ */ y(
                          "div",
                          {
                            "data-testid": "menu-item-theme",
                            className: v(
                              oe,
                              "lw:relative lw:mx-1 lw:mt-1 lw:flex lw:items-center lw:py-1 lw:hover:bg-transparent"
                            ),
                            children: [
                              /* @__PURE__ */ o(
                                "span",
                                {
                                  className: v(
                                    B,
                                    "lw:text-muted-foreground"
                                  ),
                                  children: /* @__PURE__ */ o(Fs, {})
                                }
                              ),
                              /* @__PURE__ */ o("span", { className: "lw:flex-1 lw:text-foreground", children: "Theme" }),
                              /* @__PURE__ */ o(
                                vc,
                                {
                                  glass: C,
                                  mode: w,
                                  onToggle: g,
                                  accentColor: u,
                                  tint: d
                                }
                              )
                            ]
                          }
                        ) : null,
                        /* @__PURE__ */ y(
                          sl,
                          {
                            ref: K,
                            className: v(
                              "lw:px-1 lw:pb-1",
                              p ? "lw:pt-0" : "lw:pt-1"
                            ),
                            children: [
                              E.map((H) => /* @__PURE__ */ y(
                                Xn,
                                {
                                  onClick: () => X(H),
                                  "data-testid": `menu-item-${H.key}`,
                                  className: v(
                                    oe,
                                    "lw:text-foreground"
                                  ),
                                  children: [
                                    /* @__PURE__ */ o(
                                      "span",
                                      {
                                        className: v(
                                          B,
                                          "lw:text-muted-foreground"
                                        ),
                                        children: H.icon
                                      }
                                    ),
                                    /* @__PURE__ */ o("span", { className: "lw:flex-1", children: H.label }),
                                    /* @__PURE__ */ o(zo, { count: H.badge })
                                  ]
                                },
                                H.key
                              )),
                              R ? /* @__PURE__ */ o(dc, {}) : null,
                              R ? /* @__PURE__ */ y(
                                Xn,
                                {
                                  onClick: () => $(R),
                                  "data-testid": "menu-item-logout",
                                  className: v(
                                    oe,
                                    "lw:text-destructive"
                                  ),
                                  children: [
                                    /* @__PURE__ */ o("span", { className: B, children: /* @__PURE__ */ o(mr, {}) }),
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
}, Nc = Ec, Sc = "lw:outline-none lw:focus:outline-none", _c = ({
  mainLinks: e,
  secondaryLinks: t = [],
  activePath: n,
  onLinkClick: l,
  logo: r,
  title: s,
  onBrandClick: i,
  brandMenuOpen: a,
  brandColor: u,
  headerBackgroundColor: d,
  headerForegroundColor: p,
  activeAccentColor: w = "#01584f",
  activeBackgroundColor: g,
  groupArrowColor: f,
  groupAccentColor: h,
  activeForegroundColor: _,
  foregroundColor: S,
  surfaceBackgroundColor: x,
  flyoutSurfaceColor: E,
  collapsed: R,
  expandedWidth: C,
  collapsedWidth: N,
  topContent: b,
  submenuMode: T,
  color: O,
  hoverColor: K,
  avatarColor: L,
  showProfile: F = !0,
  userName: $ = "User",
  userEmail: X,
  userRole: oe,
  userAvatar: B,
  showNotifications: A = !0,
  notificationCount: I = 0,
  onNotificationsClick: P,
  notificationsTriggerProps: J,
  notificationsOpen: U,
  whatsNewCount: H = 0,
  onProfileClick: ae,
  onAiUsageClick: q,
  aiUsageCaption: te,
  userStatus: ie,
  menuItems: ne,
  onLogout: ee,
  theme: ce = "light",
  showThemeToggler: Ee = !0,
  onThemeToggle: ge
}) => {
  const ze = Ve(), M = Vn(x, ze), Y = O ?? S ?? (ze ? "#ffffff" : w), D = K ?? h ?? en(w), Z = L ?? w, Q = c.useRef(null), [ue, pe] = c.useState(!1), ye = eo({
    open: ue,
    onOpen: () => pe(!0),
    onClose: () => pe(!1)
  }), Se = oe ? xr(oe) : void 0, Me = (Ze) => /* @__PURE__ */ o(
    ll,
    {
      name: $,
      avatar: B,
      color: Z,
      size: Ze
    }
  ), Ge = I + H, be = R && T === "flyout", Te = A ? /* @__PURE__ */ o(
    rl,
    {
      count: Ge,
      onClick: P,
      triggerProps: J,
      active: U,
      color: Y,
      hoverColor: D,
      tooltipPlacement: "right",
      testId: "panel-notifications"
    }
  ) : null, we = F ? /* @__PURE__ */ y(
    "button",
    {
      type: "button",
      ref: Q,
      onClick: () => pe(!0),
      ...ye.triggerProps,
      "aria-haspopup": "menu",
      "aria-expanded": ue,
      "aria-label": "Account menu",
      "data-testid": "panel-user-button",
      className: v(
        "lw:flex lw:min-w-0 lw:cursor-pointer lw:items-center lw:justify-start lw:gap-2.5 lw:rounded-[10px] lw:hover:bg-(--lw-footer-tint)",
        R ? "lw:flex-[0_0_auto]" : "lw:flex-1",
        // On the flyout rail the 36px avatar fills a 44px button,
        // matching the rail's icon buttons
        be ? "lw:p-1" : "lw:p-1.5",
        ue ? "lw:bg-(--lw-footer-tint)" : "lw:bg-transparent",
        Sc
      ),
      style: { "--lw-footer-tint": D },
      children: [
        R && !be && A ? (
          // Collapsed: no room for the bell, so unread shows as a dot
          /* @__PURE__ */ o(
            ns,
            {
              dot: !0,
              count: Ge,
              className: "lw:rounded-full",
              badgeClassName: "lw:top-[14%] lw:right-[14%]",
              children: Me(36)
            }
          )
        ) : Me(R ? 36 : 40),
        R ? null : /* @__PURE__ */ y("span", { className: "lw:block lw:min-w-0 lw:text-left", children: [
          /* @__PURE__ */ o(
            "span",
            {
              className: "lw:block lw:truncate lw:text-sm lw:leading-[1.3] lw:font-semibold",
              style: { color: Y },
              children: $
            }
          ),
          Se ? /* @__PURE__ */ o(
            "span",
            {
              "data-testid": "panel-user-role",
              className: "lw:block lw:truncate lw:text-xs lw:leading-[1.3] lw:tracking-[0.02em] lw:opacity-85",
              style: { color: Y },
              children: Se
            }
          ) : null
        ] })
      ]
    }
  ) : null, he = !!Te && (!R || be || !we), fe = we || he ? /* @__PURE__ */ y(
    "div",
    {
      className: v(
        "lw:flex lw:items-center lw:justify-center lw:gap-1",
        be ? "lw:flex-col" : "lw:flex-row"
      ),
      children: [
        be && he ? Te : null,
        we,
        !be && he ? Te : null
      ]
    }
  ) : void 0;
  return /* @__PURE__ */ y(
    "div",
    {
      "data-testid": "panel-sidebar",
      "data-collapsed": R ? "true" : "false",
      className: "lw:flex lw:min-h-0 lw:flex-auto lw:flex-col",
      children: [
        /* @__PURE__ */ o(
          Fo,
          {
            mainLinks: e,
            secondaryLinks: t,
            activePath: n,
            onLinkClick: l,
            showHeaderBar: !0,
            logo: r,
            title: s,
            onBrandClick: i,
            brandMenuOpen: a,
            brandColor: u,
            headerBackgroundColor: d,
            headerForegroundColor: p,
            activeAccentColor: w,
            activeBackgroundColor: g,
            groupArrowColor: f,
            groupAccentColor: h,
            activeForegroundColor: _,
            foregroundColor: S,
            surfaceBackgroundColor: M,
            flyoutSurfaceColor: E,
            collapsed: R,
            expandedWidth: C,
            collapsedWidth: N,
            topContent: b,
            footer: fe,
            submenuMode: T
          }
        ),
        F ? /* @__PURE__ */ o(
          Nc,
          {
            open: ue,
            anchorEl: Q.current,
            onClose: () => pe(!1),
            width: Math.max(C - 16, 240),
            renderAvatar: Me,
            userName: $,
            userEmail: X,
            roleLabel: Se,
            accentColor: w,
            tint: D,
            showThemeToggler: Ee,
            theme: ce,
            onThemeToggle: ge,
            onProfileClick: ae,
            onAiUsageClick: q,
            aiUsageCaption: te,
            userStatus: ie,
            onLinkClick: l,
            menuItems: ne,
            onLogout: ee,
            glass: T === "flyout",
            contentProps: ye.contentProps,
            openedByHover: ye.openedByHover
          }
        ) : null
      ]
    }
  );
}, Rc = _c, Tc = ({
  compact: e,
  color: t,
  hoverColor: n,
  showProfile: l,
  hoverOpen: r = !1,
  whatsNewCount: s = 0,
  notificationsTriggerProps: i,
  notificationsOpen: a,
  ...u
}) => {
  var b;
  const {
    avatarColor: d,
    showNotifications: p,
    notificationCount: w,
    onNotificationsClick: g,
    userName: f = "User",
    userRole: h,
    userAvatar: _
  } = u, S = c.useRef(null), [x, E] = c.useState(
    null
  ), R = !!x, C = eo({
    open: R,
    onOpen: () => E(S.current),
    onClose: () => E(null)
  }), N = c.useRef(e);
  return c.useEffect(() => {
    e && !N.current && E(null), N.current = e;
  }, [e]), !p && !l ? null : /* @__PURE__ */ y(ve, { children: [
    /* @__PURE__ */ y(
      "div",
      {
        ref: S,
        "data-testid": "sidebar-footer",
        className: v(
          "lw:flex lw:w-full lw:items-center lw:gap-1",
          e ? "lw:flex-col" : "lw:flex-row"
        ),
        children: [
          l && /* @__PURE__ */ o(
            qe,
            {
              title: e ? f : "",
              side: "right",
              arrow: !0,
              disabled: R,
              children: /* @__PURE__ */ o(
                "button",
                {
                  type: "button",
                  onClick: () => E(S.current),
                  ...r ? C.triggerProps : {},
                  "aria-label": `Account menu for ${f}`,
                  "aria-haspopup": "menu",
                  "aria-expanded": R,
                  "data-testid": "sidebar-user",
                  className: v(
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
                  children: /* @__PURE__ */ o(
                    Qr,
                    {
                      name: f,
                      role: h,
                      avatar: _,
                      avatarColor: d,
                      showText: !e
                    }
                  )
                }
              )
            }
          ),
          p && /* @__PURE__ */ o(
            rl,
            {
              count: w + s,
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
    /* @__PURE__ */ o(
      es,
      {
        anchorEl: x,
        onClose: () => E(null),
        placement: e ? "beside" : "above",
        width: e || (b = S.current) == null ? void 0 : b.clientWidth,
        contentProps: C.contentProps,
        openedByHover: C.openedByHover,
        ...u
      }
    )
  ] });
}, Ac = Tc, Cc = 120, Oc = 300, ir = $e(kr), cr = $e(Zn), Ic = (e) => {
  var t;
  return ((t = e == null ? void 0 : e.querySelector("input, textarea")) == null ? void 0 : t.value) ?? "";
}, $c = 'input, textarea, [contenteditable="true"]', Go = (e) => {
  var t;
  (t = e == null ? void 0 : e.querySelector($c)) == null || t.focus();
}, kc = "lw:[&_:is([data-slot=input],[data-slot=button],input:not([data-slot]))]:rounded-[6px] lw:[&_:is([data-slot=input],[data-slot=button]):focus-visible]:border-(--lw-accent) lw:[&_:is([data-slot=input]):focus-visible]:ring-(--lw-accent)", dr = (e) => e ? `Search (${e.join("")})` : "Search", Dc = ({
  search: e,
  icon: t,
  mode: n,
  onExpand: l,
  autoFocus: r = !1,
  onAutoFocused: s,
  color: i,
  hoverColor: a,
  shortcutKeys: u
}) => {
  const d = el(), p = c.useContext(un), w = c.useRef(null), [g, f] = c.useState(null);
  return c.useEffect(() => {
    n === "full" && r && (Go(w.current), s == null || s());
  }, [n, r, s]), n === "full" ? /* @__PURE__ */ o(
    "div",
    {
      ref: w,
      "data-testid": "sidebar-search",
      "data-lw-host": "",
      className: "lw:w-full",
      children: e
    }
  ) : n === "popover" && p ? /* @__PURE__ */ o(
    Lc,
    {
      search: e,
      icon: t,
      color: i,
      railTooltip: d,
      tooltip: dr(u)
    }
  ) : /* @__PURE__ */ o(
    "div",
    {
      "data-testid": "sidebar-search",
      className: "lw:flex lw:w-full lw:justify-center",
      children: /* @__PURE__ */ y(
        wn,
        {
          open: !!g,
          onOpenChange: (h) => !h && f(null),
          children: [
            /* @__PURE__ */ o(
              qe,
              {
                title: dr(u),
                side: "right",
                arrow: !0,
                ...d,
                children: /* @__PURE__ */ o(fn, { asChild: !0, children: /* @__PURE__ */ o(
                  "button",
                  {
                    type: "button",
                    "aria-label": "Search",
                    onClick: (h) => n === "expand" ? l == null ? void 0 : l() : f(h.currentTarget),
                    className: "lw:inline-flex lw:size-11 lw:shrink-0 lw:cursor-pointer lw:items-center lw:justify-center lw:rounded-lg lw:outline-none lw:transition-colors lw:hover:bg-(--lw-hover) lw:focus-visible:ring-2 lw:focus-visible:ring-ring lw:[&_svg]:size-6",
                    style: {
                      color: i,
                      "--lw-hover": a
                    },
                    children: t ?? /* @__PURE__ */ o(Uo, {})
                  }
                ) })
              }
            ),
            /* @__PURE__ */ o(
              $t,
              {
                side: "right",
                align: "start",
                sideOffset: 8,
                collisionPadding: 8,
                onOpenAutoFocus: (h) => {
                  h.preventDefault(), Go(h.currentTarget);
                },
                className: "lw:w-80 lw:p-2",
                children: /* @__PURE__ */ o("div", { "data-lw-host": "", children: e })
              }
            )
          ]
        }
      )
    }
  );
}, Lc = ({ search: e, icon: t, color: n, railTooltip: l, tooltip: r }) => {
  const s = Ve();
  ta(s, it(n, s ? 0.3 : 0.35));
  const i = `rgb(${Yn()})`, a = Yo(s ? "#1e2430" : "#ffffff"), u = c.useRef(null), d = c.useRef(null), [p, w] = c.useState(!1), g = c.useRef(!1), f = c.useRef(void 0), h = c.useRef(void 0), _ = () => {
    clearTimeout(f.current), clearTimeout(h.current);
  }, S = c.useCallback(() => {
    _(), g.current = !1, w(!1);
  }, []), x = () => {
    clearTimeout(h.current), p || (clearTimeout(f.current), f.current = setTimeout(
      () => w(!0),
      Cc
    ));
  }, E = () => {
    clearTimeout(f.current), clearTimeout(h.current), h.current = setTimeout(() => {
      !g.current && !Ic(d.current) && w(!1);
    }, Oc);
  };
  return c.useEffect(() => _, []), c.useEffect(() => {
    if (!p)
      return;
    const R = setTimeout(() => Go(d.current)), C = (b) => {
      var O, K;
      const T = b.target;
      !((O = d.current) != null && O.contains(T)) && !((K = u.current) != null && K.contains(T)) && S();
    }, N = (b) => {
      var T;
      b.key === "Escape" && (S(), (T = u.current) == null || T.focus());
    };
    return document.addEventListener("pointerdown", C), document.addEventListener("keydown", N), () => {
      clearTimeout(R), document.removeEventListener("pointerdown", C), document.removeEventListener("keydown", N);
    };
  }, [p, S]), /* @__PURE__ */ o(
    "div",
    {
      "data-testid": "sidebar-search",
      className: "lw:flex lw:w-full lw:justify-center",
      children: /* @__PURE__ */ y(
        wn,
        {
          open: p,
          onOpenChange: (R) => !R && S(),
          modal: !1,
          children: [
            /* @__PURE__ */ o(
              qe,
              {
                title: p ? "" : r,
                side: "right",
                arrow: !0,
                ...l,
                children: /* @__PURE__ */ o(fn, { asChild: !0, children: /* @__PURE__ */ o(
                  "button",
                  {
                    ref: u,
                    type: "button",
                    "aria-label": "Search",
                    "aria-expanded": p,
                    onMouseEnter: x,
                    onMouseLeave: E,
                    onClick: () => {
                      _(), g.current = !0, w(!0);
                    },
                    className: "lw:inline-flex lw:shrink-0 lw:cursor-pointer lw:items-center lw:justify-center lw:outline-none lw:focus-visible:ring-2 lw:focus-visible:ring-ring",
                    style: {
                      width: Re,
                      height: Re,
                      color: n,
                      borderRadius: nt
                    },
                    children: t ?? /* @__PURE__ */ o(
                      Uo,
                      {
                        style: {
                          width: Mo,
                          height: Mo
                        }
                      }
                    )
                  }
                ) })
              }
            ),
            /* @__PURE__ */ o(
              $t,
              {
                unstyled: !0,
                side: "right",
                align: "center",
                sideOffset: 14,
                collisionPadding: 8,
                onOpenAutoFocus: (R) => R.preventDefault(),
                onCloseAutoFocus: (R) => R.preventDefault(),
                onInteractOutside: (R) => {
                  var C;
                  (C = u.current) != null && C.contains(R.target) && R.preventDefault();
                },
                className: "lw:z-[1300]",
                children: /* @__PURE__ */ y(
                  "div",
                  {
                    ref: d,
                    "data-testid": "sidebar-search-card",
                    onMouseEnter: x,
                    onMouseLeave: E,
                    className: "lw:relative lw:w-80 lw:p-2",
                    style: { borderRadius: nt },
                    children: [
                      /* @__PURE__ */ o(
                        Qn,
                        {
                          isDark: s,
                          solid: a,
                          className: v(
                            "lw:absolute lw:inset-0 lw:origin-left lw:rounded-[inherit]",
                            Ie
                          ),
                          style: {
                            animation: `${Vo} ${ir.duration}ms ${ir.easing} both`
                          }
                        }
                      ),
                      /* @__PURE__ */ o(
                        "div",
                        {
                          "data-lw-host": "",
                          className: v(
                            "lw:relative",
                            kc,
                            Ie
                          ),
                          style: {
                            "--lw-accent": i,
                            animation: `${Zo} ${cr.duration}ms ${cr.easing} 60ms both`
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
}, Mc = Dc, Pc = 80, Fc = 300, Bc = 32, zc = (e) => {
  const t = c.useRef(/* @__PURE__ */ new WeakSet()), n = c.useRef(void 0), l = c.useRef(void 0), [r, s] = c.useState(!1), [i, a] = c.useState(!1), [u, d] = c.useState(!1), p = c.useRef(null), w = () => {
    clearTimeout(n.current), clearTimeout(l.current), n.current = void 0, l.current = void 0;
  };
  c.useEffect(() => {
    if (!e) {
      w(), s(!1), a(!1), d(!1);
      return;
    }
    const h = (E) => {
      var C;
      if (E.pointerType !== "mouse")
        return;
      const R = E.clientX <= Bc;
      R && ((C = p.current) == null || C.style.setProperty(
        "--edge-glow-y",
        `${E.clientY}px`
      )), d(R);
    }, _ = () => d(!1), S = () => {
      clearTimeout(n.current), n.current = void 0, l.current === void 0 && (l.current = setTimeout(() => {
        l.current = void 0, s(!1), a(!1);
      }, Fc));
    }, x = (E) => {
      t.current.has(E) || S();
    };
    return document.addEventListener("mouseover", x), document.addEventListener("pointermove", h, {
      passive: !0
    }), document.documentElement.addEventListener("mouseleave", S), document.documentElement.addEventListener("mouseleave", _), () => {
      w(), document.removeEventListener("mouseover", x), document.removeEventListener("pointermove", h), document.documentElement.removeEventListener(
        "mouseleave",
        S
      ), document.documentElement.removeEventListener(
        "mouseleave",
        _
      );
    };
  }, [e]);
  const g = {
    onMouseOver: (h) => {
      t.current.add(h.nativeEvent), clearTimeout(l.current), l.current = void 0, !r && n.current === void 0 && (n.current = setTimeout(() => {
        n.current = void 0, s(!0);
      }, Pc));
    },
    onFocus: (h) => {
      Hc(h.target) && a(!0);
    },
    onBlur: (h) => {
      const _ = h.relatedTarget;
      (!_ || !h.currentTarget.contains(_)) && a(!1);
    },
    onKeyDown: (h) => {
      h.key === "Escape" && (a(!1), s(!1));
    }
  }, f = e && (r || i);
  return {
    shown: f,
    nearEdge: e && u && !f,
    glowRef: p,
    rootProps: g
  };
}, Hc = (e) => {
  try {
    return e.matches(":focus-visible");
  } catch {
    return !0;
  }
}, Wc = zc, Gc = 100, Uc = () => {
  const e = c.useRef(null), t = c.useRef(void 0), n = c.useRef(/* @__PURE__ */ new WeakSet()), [l, r] = c.useState(!1), [s, i] = c.useState(!1), a = () => {
    clearTimeout(t.current), t.current = void 0;
  };
  return c.useEffect(() => {
    const d = (w) => {
      n.current.has(w) || (a(), r(!1));
    }, p = () => {
      a(), r(!1);
    };
    return document.addEventListener("mouseover", d), document.documentElement.addEventListener("mouseleave", p), () => {
      a(), document.removeEventListener("mouseover", d), document.documentElement.removeEventListener(
        "mouseleave",
        p
      );
    };
  }, []), c.useEffect(() => {
    if (!s)
      return;
    const d = (p) => {
      var w;
      (w = e.current) != null && w.contains(p.target) || i(!1);
    };
    return document.addEventListener("pointerdown", d), () => document.removeEventListener("pointerdown", d);
  }, [s]), {
    expanded: l || s,
    pin: () => i(!0),
    rootProps: {
      ref: e,
      onMouseOver: (d) => {
        n.current.add(d.nativeEvent), !l && t.current === void 0 && (t.current = setTimeout(() => {
          t.current = void 0, r(!0);
        }, Gc));
      },
      // Focus moving to an element outside unpins; a null target (the
      // focused element unmounted as the panel swapped layouts) does not.
      onBlur: (d) => {
        const p = d.relatedTarget;
        p && !d.currentTarget.contains(p) && i(!1);
      },
      onKeyDown: (d) => {
        d.key === "Escape" && i(!1);
      }
    }
  };
}, Xc = Uc, Kc = (e) => {
  const t = Array.from((e == null ? void 0 : e.children) ?? []).find(
    (a) => a.tagName === "ASIDE"
  );
  if (!t)
    return null;
  const n = t.querySelector("[data-rail-surface]") ?? t, { right: l, width: r } = t.getBoundingClientRect(), { top: s, height: i } = n.getBoundingClientRect();
  return r <= 0 || i <= 0 ? null : { left: l, top: s, height: i };
}, jc = 300, $o = 288, Yc = "width 220ms cubic-bezier(0.4, 0, 0.2, 1), box-shadow 220ms ease", ur = 72, ko = 90, qc = 18, Vc = "transform 240ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity 180ms ease", Zc = 68, wr = () => typeof navigator < "u" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent), Jc = typeof window > "u" ? qt : Ws, Qc = ({
  children: e,
  sidebarLinks: t = [],
  secondarySidebarLinks: n = [],
  appName: l = "Dashboard",
  showSidebar: r = !0,
  showSidebarRailTitles: s = !1,
  sidebarVariant: i = "rail",
  sidebarSubmenu: a = "expand",
  sidebarAutoHide: u = !1,
  mobileNavigation: d = "bottom-bar",
  mobileBottomBarLinks: p,
  logo: w,
  onBrandClick: g,
  searchComponent: f,
  searchIcon: h,
  notificationsIcon: _,
  searchShortcut: S = !1,
  brandColor: x,
  contentPadding: E = Cr,
  userMenuItems: R,
  sidebarBackgroundColor: C,
  sidebarHeaderBackgroundColor: N,
  groupAccentColor: b,
  activeSidebarForegroundColor: T,
  enableRefreshToken: O = !1,
  holdSessionSkeleton: K = !1,
  sessionSkeletonContent: L,
  activePath: F,
  onLinkClick: $,
  showProfile: X = !0,
  userName: oe,
  userRole: B,
  userAvatar: A,
  userEmail: I,
  onLogout: P,
  showSettings: J = !0,
  onSettingsClick: U,
  onProfileClick: H,
  onAiUsageClick: ae,
  aiUsageCaption: q,
  userStatus: te,
  showNotifications: ie = !0,
  notificationCount: ne = 0,
  NotificationSidebarContent: ee,
  whatsNewCount: ce = 0,
  onNotificationsClick: Ee,
  platforms: ge,
  currentPlatformKey: ze,
  onPlatformSelect: M,
  onVerify: Y,
  alertProps: D,
  style: Z,
  sidebarStyles: Q,
  contentStyles: ue,
  className: pe,
  sidebarClassName: ye,
  contentClassName: Se,
  accentColor: Me,
  sidebarAccentColor: Ge,
  sidebarActiveBackgroundColor: be,
  sidebarGroupArrowColor: Te,
  sidebarForegroundColor: we,
  contentBackgroundColor: he,
  theme: fe = "light",
  darkModeSelector: Ze,
  showThemeToggler: kt = !1,
  onThemeToggle: Dt,
  GlobalChatSidebar: mt,
  useChatSidebar: pt,
  chatPanelMode: mn = "docked",
  chatPanelPosition: to = "right",
  chatPanelWidth: pn = 420,
  onChatClose: no,
  showAssistant: ot = !1,
  assistantPlacement: ct = "sidebar",
  assistantShortcut: Lt = "j",
  onAssistantClick: dt,
  assistantActive: Mt = !1,
  assistantBusy: hn = !1,
  assistantLabel: ht = "Nexa",
  customNavbar: gn,
  customNavbarProps: bn,
  redirectToLogin: m,
  apiBaseUrl: z
}) => {
  const G = Ur(), W = fe === "dark", j = Me ?? "#01584f", V = Ge ?? j, me = $r(
    typeof he == "object" ? he[fe] : he,
    W
  ), xe = i === "collapsible", _e = i === "panel", Ae = _e && r && !G, Ce = i === "rail-labeled", xn = xe || Ce, Pe = Vn(
    C,
    W
  ), oo = N ?? Pe, ke = we ?? (W ? "#ffffff" : V), Pt = b ?? en(ke), Ft = N ? Lo(oo) : ke, al = (k) => /* @__PURE__ */ o(
    "div",
    {
      role: "img",
      "aria-label": `${l} logo`,
      className: "lw:size-7 lw:shrink-0",
      style: {
        backgroundColor: k,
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
  ), vn = x ?? Ft, [il, Bt] = Ke(
    null
  ), lo = ((ge == null ? void 0 : ge.length) ?? 0) > 1, cs = go(() => Bt(null), []), ds = (k) => {
    Bt(null), M ? M(k) : k.key !== ze && k.url && window.location.assign(k.url);
  }, ro = !G && (nn(a, i) || !(xe || _e)), cl = (k) => lo ? /* @__PURE__ */ o(
    gc,
    {
      anchorEl: il,
      onClose: cs,
      onOpen: Bt,
      hoverOpen: ro,
      platforms: ge,
      currentKey: ze,
      onSelect: ds,
      accentColor: j,
      glass: a === "flyout" && (xe || _e) && !G,
      children: k
    }
  ) : k, yn = lo ? (k) => Bt(k.currentTarget) : g, En = lo ? !!il : void 0, so = cl(
    w ?? al(vn)
  ), us = cl(
    w ?? al(x ?? ke)
  ), ao = Xc(), He = nn(a, i), Ue = He || !ao.expanded, De = r && !G && sa(u, a, i), gt = Wc(De), dl = He ? "popover" : "expand", ul = He ? tn : Zt, wl = He ? "transparent" : Pe, fl = He && !N ? "transparent" : oo, [ws, ml] = Ke(!1), fs = go(() => ml(!1), []), Je = Ir({
    showSidebar: r,
    isMobile: G,
    sidebarVariant: i,
    sidebarSubmenu: a,
    sidebarAutoHide: u
  }), [pl, bt] = Ke(!1), [hl, io] = Ke(!1), Le = G && d === "bottom-bar", gl = `calc(${ts}px + env(safe-area-inset-bottom, 0px))`, [Qe, bl] = Ke({ open: !1, tab: "notifications" }), co = () => bl((k) => ({ ...k, open: !1 })), xl = ie && !!ee, vl = _n(null), [uo, ms] = Ke(null), zt = go(() => {
    const k = G ? null : Kc(vl.current);
    ms(
      (le) => le && k && le.left === k.left && le.top === k.top && le.height === k.height ? le : k
    );
  }, [G]);
  qt(() => {
    if (Qe.open)
      return zt(), window.addEventListener("resize", zt), () => window.removeEventListener("resize", zt);
  }, [Qe.open, zt]);
  const yl = (k) => {
    bt(!1), io(!1), zt(), bl({ open: !0, tab: k });
  }, ut = eo({
    open: Qe.open,
    onOpen: () => yl("notifications"),
    onClose: co
  }), El = xl ? ut.triggerProps : void 0, Xe = gt.shown || De && Qe.open && ut.openedByHover, [ps, hs] = Ke(0), [gs, bs] = Ke(Xe);
  gs !== Xe && (bs(Xe), Xe || (hs((k) => k + 1), Bt(null)));
  const [xs, vs] = Ke(!0), [ys, Es] = Ke(!1), wo = pt == null ? void 0 : pt(), Nl = (wo == null ? void 0 : wo.isOpen) ?? !1, Sl = mn === "floating" ? "floating" : "docked", Ns = Sl === "docked" && Nl && mt && !G ? pn : 0, Nn = _n(Y), _l = _n(!1), Rl = Hs(
    () => mi(z),
    [z]
  );
  qt(() => {
    Nn.current = Y;
  }, [Y]);
  const fo = _n(dt);
  fo.current = dt;
  const Ht = ot && Lt ? Lt.toLowerCase() : null;
  qt(() => {
    if (!Ht)
      return;
    const k = (le) => {
      (le.metaKey || le.ctrlKey) && !le.altKey && !le.shiftKey && le.key.toLowerCase() === Ht && fo.current && (le.preventDefault(), fo.current());
    };
    return window.addEventListener("keydown", k), () => window.removeEventListener("keydown", k);
  }, [Ht]);
  const Tl = (k) => {
    const le = P(k);
    le instanceof Promise && le.catch((et) => {
      console.error("Error in logout handler:", et);
    });
  };
  if (Jc(() => {
    (() => {
      var le;
      try {
        const { isAuthenticated: et } = wi();
        if (!et) {
          console.log("No session found, redirecting to login"), cn(), m();
          return;
        }
        if (!_l.current) {
          const { user: Gt, error: ho } = fi();
          if (Gt && !ho) {
            const Is = {
              name: Gt.name || "",
              email: Gt.email || "",
              profilePicture: Gt.profilePicture || "",
              role: Gt.role || ""
            };
            _l.current = !0, (le = Nn.current) == null || le.call(Nn, Is);
          } else
            ho && console.error("Error getting user data:", ho);
        }
        Es(!0);
      } catch (et) {
        console.error("Error checking session:", et), cn(), m();
      } finally {
        vs(!1);
      }
    })();
  }, [m]), qt(() => {
    O && pi(Rl, m);
  }, [O, Rl]), xs || K)
    return /* @__PURE__ */ o(
      di,
      {
        theme: fe,
        darkModeSelector: Ze,
        sidebarVariant: i,
        sidebarSubmenu: a,
        sidebarAutoHide: u,
        showSidebar: r,
        contentPadding: E,
        sidebarBackgroundColor: C,
        contentBackgroundColor: he,
        content: L
      }
    );
  if (!ys)
    return null;
  const Wt = f ?? (gn ? /* @__PURE__ */ o(gn, { ...bn }) : null), mo = ee && (() => yl("notifications")), Ss = ne + ce, Al = {
    avatarColor: V,
    // The standard menu only runs `onClick`, so path rows navigate here.
    menuItems: R == null ? void 0 : R.map(
      (k) => k.onClick || !k.path ? k : { ...k, onClick: () => $ == null ? void 0 : $(k.path) }
    ),
    showNotifications: ie,
    notificationCount: ne,
    whatsNewCount: ce,
    onNotificationsClick: mo,
    notificationsTriggerProps: El,
    notificationsOpen: Qe.open,
    showProfile: X,
    userName: oe,
    userRole: B,
    userAvatar: A,
    showSettings: J,
    onSettingsClick: U,
    showThemeToggler: kt,
    theme: fe,
    onThemeToggle: Dt,
    onLogout: Tl
  }, po = (k, le = !1) => /* @__PURE__ */ o(
    Ac,
    {
      ...Al,
      compact: k,
      hoverOpen: le,
      color: ke,
      hoverColor: Pt
    }
  ), Cl = Ht ? [wr() ? "⌘" : "Ctrl", Ht.toUpperCase()] : void 0, _s = (k) => ot && ct === "sidebar" ? /* @__PURE__ */ o(
    Jl,
    {
      variant: k ? "sidebar-icon" : "sidebar",
      onClick: dt,
      active: Mt,
      busy: hn,
      shortcutKeys: Cl,
      accentColor: ke
    }
  ) : null, Rs = S ? [wr() ? "⌘" : "Ctrl", S.toUpperCase()] : void 0, Ts = (k) => Wt ? /* @__PURE__ */ o(
    Mc,
    {
      search: Wt,
      icon: h,
      mode: k,
      onExpand: () => {
        ao.pin(), ml(!0);
      },
      autoFocus: ws,
      onAutoFocused: fs,
      color: ke,
      hoverColor: Pt,
      shortcutKeys: Rs
    }
  ) : null, Sn = (k) => {
    const le = _s(k !== "full"), et = Ts(k);
    return le || et ? /* @__PURE__ */ y(
      "div",
      {
        className: v(
          "lw:flex lw:flex-col",
          k === "full" ? "lw:items-stretch" : "lw:items-center"
        ),
        style: { gap: He ? qn : 12 },
        children: [
          le,
          He && le && et ? /* @__PURE__ */ o(
            "div",
            {
              role: "separator",
              className: "lw:w-full lw:border-t lw:border-solid",
              style: {
                borderTopColor: en(ke)
              }
            }
          ) : null,
          et
        ]
      }
    ) : void 0;
  }, Ol = () => /* @__PURE__ */ o(
    Fo,
    {
      mainLinks: t,
      secondaryLinks: n,
      activePath: F,
      onLinkClick: $,
      showHeaderBar: xe,
      logo: so,
      title: l,
      onBrandClick: yn,
      brandMenuOpen: En,
      brandColor: vn,
      headerBackgroundColor: xe ? fl : void 0,
      headerForegroundColor: xe ? Ft : void 0,
      activeAccentColor: V,
      activeBackgroundColor: be,
      groupArrowColor: Te,
      groupAccentColor: b,
      activeForegroundColor: T,
      foregroundColor: we,
      surfaceBackgroundColor: wl,
      flyoutSurfaceColor: Pe,
      collapsed: Ce || Ue,
      showLabels: Ce,
      expandedWidth: $o,
      collapsedWidth: Ce ? Rr : ul,
      topContent: Sn(
        Ce ? "popover" : Ue ? dl : "full"
      ),
      footer: po(
        Ce || Ue,
        ro
      ),
      submenuMode: He ? "flyout" : "inline"
    }
  ), Il = (k) => He ? As(k) : Cs(k), As = (k) => /* @__PURE__ */ y(
    "aside",
    {
      ...De ? gt.rootProps : {},
      "data-auto-hide": De ? "true" : void 0,
      "data-shown": De ? String(Xe) : void 0,
      className: v(
        // Above the page, including its sticky app bars
        "lw:top-0 lw:h-screen",
        De ? (
          // and above dialogs (1300), so a modal never covers the
          // edge; under menus, popovers and toasts (1400)
          "lw:pointer-events-none lw:fixed lw:left-0 lw:z-[1350]"
        ) : "lw:sticky lw:z-[1101] lw:shrink-0 lw:self-start"
      ),
      style: De ? { width: oa } : {
        width: Je,
        minWidth: Je,
        backgroundColor: me
      },
      children: [
        De && /* @__PURE__ */ o(
          "div",
          {
            "data-testid": "sidebar-edge-reveal",
            "aria-hidden": "true",
            className: "lw:pointer-events-auto lw:absolute lw:inset-y-0 lw:left-0",
            style: { width: qc }
          }
        ),
        De && /* @__PURE__ */ o(
          "div",
          {
            ref: gt.glowRef,
            "data-testid": "sidebar-edge-glow",
            "data-visible": String(gt.nearEdge && !Xe),
            "aria-hidden": "true",
            className: "lw:pointer-events-none lw:absolute lw:inset-y-0 lw:left-0 lw:transition-opacity lw:duration-200 lw:ease-[ease]",
            style: {
              "--edge-glow-y": "50%",
              width: ur,
              // A pool of light at the edge, where the pointer is
              background: `radial-gradient(${ur}px ${ko}px at 0 var(--edge-glow-y), ${it(ke, W ? 0.5 : 0.4)}, ${it(ke, 0)})`,
              opacity: gt.nearEdge && !Xe ? 1 : 0
            },
            children: /* @__PURE__ */ o(
              "span",
              {
                className: "lw:absolute lw:inset-y-0 lw:left-0 lw:w-[3px]",
                style: {
                  background: `linear-gradient(180deg, transparent calc(var(--edge-glow-y) - ${ko}px), ${it(ke, W ? 0.95 : 0.85)} var(--edge-glow-y), transparent calc(var(--edge-glow-y) + ${ko}px))`
                }
              }
            )
          }
        ),
        /* @__PURE__ */ y(
          "div",
          {
            "data-testid": "sidebar-hover-panel",
            "data-expanded": "false",
            "data-glass": "true",
            "data-rail-surface": "",
            className: v(
              "lw:absolute lw:flex lw:flex-col",
              De && yr,
              ye
            ),
            style: {
              top: at,
              bottom: at,
              left: at,
              width: tn,
              borderRadius: Ar,
              ...De && {
                pointerEvents: Xe ? "auto" : "none",
                opacity: Xe ? 1 : 0,
                transform: Xe ? "none" : `translateX(calc(-100% - ${2 * at}px))`,
                transition: Vc
              },
              ...Q
            },
            children: [
              /* @__PURE__ */ o(
                Qn,
                {
                  isDark: W,
                  solid: Pe,
                  className: "lw:absolute lw:inset-0",
                  style: { borderRadius: "inherit" }
                }
              ),
              /* @__PURE__ */ o(
                "div",
                {
                  className: "lw:relative lw:flex lw:min-h-0 lw:flex-auto lw:flex-col lw:overflow-hidden",
                  style: { borderRadius: "inherit" },
                  children: k
                },
                ps
              )
            ]
          }
        )
      ]
    }
  ), Cs = (k) => /* @__PURE__ */ o(
    "aside",
    {
      className: "lw:sticky lw:top-0 lw:z-[1101] lw:h-screen lw:shrink-0 lw:self-start",
      style: {
        width: Zt,
        minWidth: Zt
      },
      children: /* @__PURE__ */ o(
        "div",
        {
          ...He ? {} : ao.rootProps,
          "data-testid": "sidebar-hover-panel",
          "data-expanded": Ue ? "false" : "true",
          className: v(
            "lw:absolute lw:top-0 lw:left-0 lw:flex lw:h-full lw:flex-col lw:overflow-hidden lw:border-r lw:border-solid lw:border-border",
            ye
          ),
          style: {
            width: Ue ? Zt : $o,
            backgroundColor: Pe,
            boxShadow: Ue ? "none" : `4px 0 24px rgba(0, 0, 0, ${W ? 0.5 : 0.12})`,
            transition: Yc,
            ...Q
          },
          children: k
        }
      )
    }
  ), Os = Or(E), wt = G || !uo ? null : De && !ut.openedByHover ? { ...uo, left: at } : uo;
  return /* @__PURE__ */ o(gr.Provider, { value: fe, children: /* @__PURE__ */ o(Er.Provider, { value: V, children: /* @__PURE__ */ o(jn.Provider, { value: Pe, children: /* @__PURE__ */ o(os.Provider, { value: _, children: /* @__PURE__ */ y(
    "div",
    {
      ref: vl,
      "data-lw-scope": "",
      "data-lw-theme": fe,
      className: v("lw:flex lw:min-h-screen", pe),
      style: Z,
      children: [
        G && /* @__PURE__ */ o(
          ec,
          {
            height: Pn,
            onMenuClick: r && !Le ? () => bt(!0) : void 0,
            appName: l,
            logo: so,
            onBrandClick: yn,
            brandMenuOpen: En,
            background: oo,
            color: Ft,
            brandColor: vn,
            endContent: ie ? /* @__PURE__ */ o(
              rl,
              {
                count: Ss,
                onClick: mo,
                color: Ft,
                hoverColor: Pt,
                tooltipPlacement: "bottom",
                testId: "mobile-notifications"
              }
            ) : void 0
          }
        ),
        r && !G && Ce && /* @__PURE__ */ o(
          "aside",
          {
            className: v(
              "lw:sticky lw:top-0 lw:z-[2] lw:flex lw:h-screen lw:shrink-0 lw:flex-col lw:self-start lw:border-r lw:border-solid lw:border-border",
              ye
            ),
            style: {
              width: Je,
              minWidth: Je,
              ...Q
            },
            children: Ol()
          }
        ),
        r && !G && xe && Il(
          /* @__PURE__ */ y(ve, { children: [
            Ol(),
            (D == null ? void 0 : D.show) && !Ue && /* @__PURE__ */ o(kn, { ...D })
          ] })
        ),
        Ae && Il(
          /* @__PURE__ */ y(ve, { children: [
            /* @__PURE__ */ o(
              Rc,
              {
                mainLinks: t,
                secondaryLinks: n,
                activePath: F,
                onLinkClick: $,
                logo: so,
                title: l,
                onBrandClick: yn,
                brandMenuOpen: En,
                brandColor: vn,
                headerBackgroundColor: fl,
                headerForegroundColor: Ft,
                activeAccentColor: V,
                activeBackgroundColor: be,
                groupArrowColor: Te,
                groupAccentColor: b,
                activeForegroundColor: T,
                foregroundColor: we,
                surfaceBackgroundColor: wl,
                flyoutSurfaceColor: Pe,
                collapsed: Ue,
                expandedWidth: $o,
                collapsedWidth: ul,
                topContent: Sn(
                  Ue ? dl : "full"
                ),
                submenuMode: He ? "flyout" : "inline",
                color: ke,
                hoverColor: Pt,
                avatarColor: V,
                showProfile: X,
                userName: oe,
                userEmail: I,
                userRole: B,
                userAvatar: A,
                showNotifications: ie,
                notificationCount: ne,
                onNotificationsClick: xl ? mo : Ee,
                notificationsTriggerProps: El,
                notificationsOpen: Qe.open,
                whatsNewCount: ce,
                onProfileClick: H,
                onAiUsageClick: ae,
                aiUsageCaption: q,
                userStatus: te,
                menuItems: R,
                onLogout: Tl,
                theme: fe,
                showThemeToggler: kt,
                onThemeToggle: Dt
              }
            ),
            (D == null ? void 0 : D.show) && !Ue && /* @__PURE__ */ o(kn, { ...D })
          ] })
        ),
        r && !G && !xn && !_e && // The fixed rail: a permanent drawer, its column fixed
        // to the window's left edge
        /* @__PURE__ */ o(
          "div",
          {
            "data-slot": "rail-drawer",
            className: v(
              "lw:z-[2] lw:shrink-0",
              ye
            ),
            style: {
              width: Je,
              ...Q
            },
            children: /* @__PURE__ */ y(
              "aside",
              {
                "data-slot": "rail-drawer-paper",
                className: "lw:fixed lw:top-0 lw:left-0 lw:z-[1200] lw:flex lw:h-full lw:flex-col lw:overflow-y-auto lw:px-3 lw:pt-4",
                style: {
                  width: Je,
                  backgroundColor: me
                },
                children: [
                  /* @__PURE__ */ o("div", { className: "lw:mb-3 lw:flex lw:justify-center", children: /* @__PURE__ */ o(
                    Wn,
                    {
                      logo: us,
                      appName: l,
                      onClick: yn,
                      menuOpen: En,
                      color: x ?? ke,
                      testId: "sidebar-header-brand"
                    }
                  ) }),
                  Sn("popover"),
                  /* @__PURE__ */ y("div", { className: "lw:mt-2 lw:flex lw:min-h-0 lw:flex-auto lw:flex-col lw:overflow-y-auto", children: [
                    /* @__PURE__ */ o(
                      Fi,
                      {
                        mainLinks: t,
                        secondaryLinks: n,
                        activePath: F,
                        onLinkClick: $,
                        accentColor: V,
                        surfaceBackgroundColor: me,
                        railShowTitles: s
                      }
                    ),
                    (D == null ? void 0 : D.show) && /* @__PURE__ */ o(
                      kn,
                      {
                        ...D
                      }
                    )
                  ] }),
                  /* @__PURE__ */ o("div", { className: "lw:py-3", children: po(
                    !0,
                    ro
                  ) })
                ]
              }
            )
          }
        ),
        r && G && /* @__PURE__ */ o(
          Ho,
          {
            open: pl,
            onOpenChange: bt,
            children: /* @__PURE__ */ y(
              Un,
              {
                side: Le ? "bottom" : "left",
                "aria-label": "Navigation",
                srTitle: "Navigation",
                overlayClassName: "lw:z-[1201]",
                className: v(
                  "lw:z-[1201] lw:overflow-y-auto lw:border-0",
                  Le ? "lw:max-h-[min(80vh,640px)] lw:rounded-t-2xl lw:pb-[env(safe-area-inset-bottom,0px)]" : "lw:max-w-[85vw]"
                ),
                style: {
                  backgroundColor: Pe
                },
                children: [
                  Le && // Grab handle, marking the sheet as one that closes downwards
                  /* @__PURE__ */ o(
                    "div",
                    {
                      "aria-hidden": "true",
                      className: "lw:mx-auto lw:mt-2 lw:mb-1 lw:h-1 lw:w-9 lw:shrink-0 lw:rounded-[2px] lw:bg-border"
                    }
                  ),
                  /* @__PURE__ */ o(
                    Fo,
                    {
                      mainLinks: t,
                      secondaryLinks: n,
                      activePath: F,
                      onLinkClick: (k) => {
                        $ == null || $(k), bt(!1);
                      },
                      onLinkAction: () => bt(!1),
                      collapsed: !1,
                      expandedWidth: Le ? "100%" : jc,
                      activeAccentColor: V,
                      activeBackgroundColor: be,
                      groupArrowColor: Te,
                      groupAccentColor: b,
                      activeForegroundColor: T,
                      foregroundColor: we,
                      surfaceBackgroundColor: Pe,
                      topInsetPx: Le ? 8 : 0,
                      topContent: Le ? void 0 : Sn("full"),
                      footer: Le ? void 0 : po(!1)
                    }
                  ),
                  (D == null ? void 0 : D.show) && /* @__PURE__ */ o(kn, { ...D })
                ]
              }
            )
          }
        ),
        Le && Wt && /* @__PURE__ */ o(
          Ji,
          {
            open: hl,
            onClose: () => io(!1),
            search: Wt
          }
        ),
        Le && /* @__PURE__ */ o(
          qi,
          {
            ...Al,
            pinnedLinks: p,
            activePath: F,
            onLinkClick: $,
            onMenuClick: r ? () => bt(!0) : void 0,
            menuOpen: pl,
            onSearchClick: Wt ? () => io(!0) : void 0,
            searchOpen: hl,
            showAssistant: ot,
            assistantLabel: ht,
            onAssistantClick: dt,
            assistantActive: Mt,
            showProfile: X,
            background: Pe,
            color: ke,
            activeColor: V,
            activeBackground: Pt
          }
        ),
        /* @__PURE__ */ o(
          "main",
          {
            "data-lw-host": "",
            className: v(
              "lw-content-padding lw:grow",
              Se
            ),
            style: {
              ...Os,
              // Where sticky page elements should pin (below the mobile bar)
              "--lumora-sticky-top": G ? `${Pn}px` : "0px",
              padding: "var(--lumora-content-padding)",
              width: Je ? `calc(100% - ${Je}px)` : "100%",
              marginTop: G ? `${Pn}px` : 0,
              // Keep the last content clear of the bottom bar
              ...Le && {
                paddingBottom: `calc(var(--lumora-content-padding) + ${gl})`
              },
              backgroundColor: me,
              ...ue
            },
            children: e
          }
        ),
        mt && /* @__PURE__ */ o(
          Ri,
          {
            open: Nl,
            variant: Sl,
            position: to,
            width: pn,
            sidebarWidthPx: Je,
            bottomOffsetPx: ot && ct === "floating" ? Zc : 0,
            fullScreen: G,
            fullScreenBottom: Le ? gl : "0px",
            onClose: no,
            children: /* @__PURE__ */ o(mt, {})
          }
        ),
        ot && ct === "floating" && !Le && /* @__PURE__ */ o(
          Jl,
          {
            variant: "floating",
            rightOffsetPx: Ns,
            shortcutKeys: Cl,
            onClick: dt,
            active: Mt,
            busy: hn
          }
        ),
        ie && ee && /* @__PURE__ */ o(
          Ho,
          {
            open: Qe.open,
            modal: !ut.openedByHover,
            onOpenChange: (k) => {
              k || co();
            },
            children: /* @__PURE__ */ o(
              Un,
              {
                ...ut.contentProps,
                onMouseOver: De && ut.openedByHover ? gt.rootProps.onMouseOver : void 0,
                onOpenAutoFocus: (k) => {
                  ut.openedByHover && k.preventDefault();
                },
                side: wt ? "left" : "right",
                srTitle: "Updates",
                className: wt ? "lw-slide-from-edge lw:overflow-hidden lw:rounded-lg lw:border-0" : "lw:overflow-hidden lw:rounded-l-lg lw:border-0",
                style: wt ? {
                  width: 380,
                  maxWidth: `calc(100vw - ${wt.left}px)`,
                  left: wt.left,
                  top: wt.top,
                  height: wt.height
                } : {
                  width: 380,
                  maxWidth: "100vw"
                },
                children: /* @__PURE__ */ o(
                  "div",
                  {
                    "data-lw-host": "",
                    className: "lw:flex lw:min-h-0 lw:flex-1 lw:flex-col",
                    children: /* @__PURE__ */ o(
                      ee,
                      {
                        onClose: co,
                        initialTab: Qe.tab
                      },
                      Qe.tab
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
}, wd = Qc, Fe = {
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
}, vt = {
  300: "hsl(120, 61%, 77%)",
  400: "hsl(120, 44%, 53%)",
  500: "hsl(120, 59%, 30%)",
  700: "hsl(120, 75%, 16%)",
  800: "hsl(120, 84%, 10%)"
}, yt = {
  300: "hsl(45, 90%, 65%)",
  400: "hsl(45, 90%, 40%)",
  500: "hsl(45, 90%, 35%)",
  700: "hsl(45, 94%, 20%)",
  800: "hsl(45, 95%, 16%)"
}, Et = {
  300: "hsl(0, 90%, 65%)",
  400: "hsl(0, 90%, 40%)",
  500: "hsl(0, 90%, 30%)",
  700: "hsl(0, 94%, 18%)",
  800: "hsl(0, 95%, 12%)"
}, Nt = (e, t) => {
  const n = /^hsl\((.+)\)$/.exec(e);
  if (n)
    return `hsla(${n[1]}, ${t})`;
  const l = /^#([0-9a-f]{6})$/i.exec(e);
  if (l) {
    const r = parseInt(l[1], 16);
    return `rgba(${r >> 16 & 255}, ${r >> 8 & 255}, ${r & 255}, ${t})`;
  }
  return e;
}, We = (e) => `${e / 16}rem`, re = (...e) => [
  `${e[0]}px ${e[1]}px ${e[2]}px ${e[3]}px rgba(0,0,0,0.2)`,
  `${e[4]}px ${e[5]}px ${e[6]}px ${e[7]}px rgba(0,0,0,0.14)`,
  `${e[8]}px ${e[9]}px ${e[10]}px ${e[11]}px rgba(0,0,0,0.12)`
].join(","), ed = [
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
], fd = (e) => {
  const t = e === "dark", n = [...ed];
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
      warning: t ? { light: yt[400], main: yt[500], dark: yt[700] } : { light: yt[300], main: yt[400], dark: yt[800] },
      error: t ? { light: Et[400], main: Et[500], dark: Et[700] } : { light: Et[300], main: Et[400], dark: Et[800] },
      success: t ? { light: vt[400], main: vt[500], dark: vt[700] } : { light: vt[300], main: vt[400], dark: vt[800] },
      grey: Be,
      divider: t ? Nt(Be[700], 0.6) : Nt(Be[300], 0.4),
      background: t ? { default: Be[900], paper: "hsl(220, 30%, 7%)" } : { default: "hsl(0, 0%, 99%)", paper: "hsl(220, 35%, 97%)" },
      text: t ? { primary: "hsl(0, 0%, 100%)", secondary: Be[400] } : { primary: Be[800], secondary: Be[600] },
      action: t ? {
        hover: Nt(Be[600], 0.2),
        selected: Nt(Be[600], 0.3)
      } : {
        hover: Nt(Be[200], 0.2),
        selected: Nt(Be[200], 0.3)
      }
    },
    typography: {
      fontFamily: "Inter, sans-serif",
      h1: {
        fontSize: We(48),
        fontWeight: 600,
        lineHeight: 1.2,
        letterSpacing: -0.5
      },
      h2: { fontSize: We(36), fontWeight: 600, lineHeight: 1.2 },
      h3: { fontSize: We(30), lineHeight: 1.2 },
      h4: { fontSize: We(24), fontWeight: 600, lineHeight: 1.5 },
      h5: { fontSize: We(20), fontWeight: 600 },
      h6: { fontSize: We(18), fontWeight: 600 },
      subtitle1: { fontSize: We(18) },
      subtitle2: { fontSize: We(14), fontWeight: 500 },
      body1: { fontSize: We(14) },
      body2: { fontSize: We(14), fontWeight: 400 },
      caption: { fontSize: We(12), fontWeight: 400 }
    },
    shape: {
      borderRadius: 8
    },
    shadows: n
  };
};
export {
  de as AUTH_ERROR_CODES,
  oa as AUTO_HIDE_RAIL_WIDTH_PX,
  se as AuthError,
  Fo as CollapsibleSidebar,
  dd as FullBleedSection,
  oi as Kbd,
  di as LumoraShellSkeleton,
  wd as LumoraWrapper,
  cn as clearAuthTokens,
  wd as default,
  ud as getAuthErrorMessage,
  an as getAuthTokens,
  fi as getCurrentUser,
  fd as getDesignTokens,
  wi as isAuthenticated,
  Bo as logAuthError,
  Kr as storeAuthTokens
};
