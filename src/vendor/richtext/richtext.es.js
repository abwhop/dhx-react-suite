/**
@license

DHTMLX Richtext v.2.0.4 

This software is covered by DHTMLX Evaluation License and purposed only for evaluation.
Contact sales@dhtmlx.com to get Commercial or Enterprise license.
Usage without proper license is prohibited.

(c) XB Software.

**/
var Vn = Array.isArray, Yn = Array.from, Wo = Object.defineProperty, qt = Object.getOwnPropertyDescriptor, xi = Object.getOwnPropertyDescriptors, Jo = Object.prototype, Xo = Array.prototype, je = Object.getPrototypeOf;
function ie(n) {
  return typeof n == "function";
}
const at = () => {
};
function Zo(n) {
  for (var t = 0; t < n.length; t++)
    n[t]();
}
const Pt = 2, mi = 4, Se = 8, nn = 16, St = 32, Ee = 64, $t = 128, Ve = 256, mt = 512, Qt = 1024, rn = 2048, Tt = 4096, Te = 8192, yi = 16384, ue = 32768, Qo = 65536, bi = 1 << 18, wi = 1 << 19, se = Symbol("$state"), $o = Symbol("");
function ki(n) {
  return n === this.v;
}
function on(n, t) {
  return n != n ? t == t : n !== t || n !== null && typeof n == "object" || typeof n == "function";
}
function Wn(n) {
  return !on(n, this.v);
}
function ts(n) {
  throw new Error("effect_in_teardown");
}
function es() {
  throw new Error("effect_in_unowned_derived");
}
function ns(n) {
  throw new Error("effect_orphan");
}
function rs() {
  throw new Error("effect_update_depth_exceeded");
}
function is(n) {
  throw new Error("props_invalid_value");
}
function os() {
  throw new Error("state_descriptors_fixed");
}
function ss() {
  throw new Error("state_prototype_fixed");
}
function as() {
  throw new Error("state_unsafe_local_read");
}
function ls() {
  throw new Error("state_unsafe_mutation");
}
function xt(n) {
  return {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: n,
    reactions: null,
    equals: ki,
    version: 0
  };
}
function H(n) {
  return /* @__PURE__ */ cs(xt(n));
}
// @__NO_SIDE_EFFECTS__
function Jn(n, t = !1) {
  const e = xt(n);
  return t || (e.equals = Wn), rt !== null && rt.l !== null && (rt.l.s ??= []).push(e), e;
}
// @__NO_SIDE_EFFECTS__
function cs(n) {
  return nt !== null && nt.f & Pt && (At === null ? As([n]) : At.push(n)), n;
}
function T(n, t) {
  return nt !== null && ln() && nt.f & (Pt | nn) && // If the source was created locally within the current derived, then
  // we allow the mutation.
  (At === null || !At.includes(n)) && ls(), Tn(n, t);
}
function Tn(n, t) {
  return n.equals(t) || (n.v = t, n.version = Hi(), Ci(n, Qt), ln() && tt !== null && tt.f & mt && !(tt.f & St) && (pt !== null && pt.includes(n) ? (Dt(tt, Qt), un(tt)) : Kt === null ? Is([n]) : Kt.push(n))), t;
}
function Ci(n, t) {
  var e = n.reactions;
  if (e !== null)
    for (var r = ln(), i = e.length, o = 0; o < i; o++) {
      var s = e[o], a = s.f;
      a & Qt || !r && s === tt || (Dt(s, t), a & (mt | $t) && (a & Pt ? Ci(
        /** @type {Derived} */
        s,
        rn
      ) : un(
        /** @type {Effect} */
        s
      )));
    }
}
const Xn = 1, Zn = 2, Si = 4, us = 8, ds = 16, fs = 1, hs = 2, ps = 4, gs = 8, _s = 16, vs = 4, xs = 1, ms = 2, _t = Symbol();
let Ei = !1;
function M(n, t = null, e) {
  if (typeof n != "object" || n === null || se in n)
    return n;
  const r = je(n);
  if (r !== Jo && r !== Xo)
    return n;
  var i = /* @__PURE__ */ new Map(), o = Vn(n), s = xt(0);
  o && i.set("length", xt(
    /** @type {any[]} */
    n.length
  ));
  var a;
  return new Proxy(
    /** @type {any} */
    n,
    {
      defineProperty(u, l, c) {
        (!("value" in c) || c.configurable === !1 || c.enumerable === !1 || c.writable === !1) && os();
        var f = i.get(l);
        return f === void 0 ? (f = xt(c.value), i.set(l, f)) : T(f, M(c.value, a)), !0;
      },
      deleteProperty(u, l) {
        var c = i.get(l);
        if (c === void 0)
          l in u && i.set(l, xt(_t));
        else {
          if (o && typeof l == "string") {
            var f = (
              /** @type {Source<number>} */
              i.get("length")
            ), d = Number(l);
            Number.isInteger(d) && d < f.v && T(f, d);
          }
          T(c, _t), Or(s);
        }
        return !0;
      },
      get(u, l, c) {
        if (l === se)
          return n;
        var f = i.get(l), d = l in u;
        if (f === void 0 && (!d || qt(u, l)?.writable) && (f = xt(M(d ? u[l] : _t, a)), i.set(l, f)), f !== void 0) {
          var h = p(f);
          return h === _t ? void 0 : h;
        }
        return Reflect.get(u, l, c);
      },
      getOwnPropertyDescriptor(u, l) {
        var c = Reflect.getOwnPropertyDescriptor(u, l);
        if (c && "value" in c) {
          var f = i.get(l);
          f && (c.value = p(f));
        } else if (c === void 0) {
          var d = i.get(l), h = d?.v;
          if (d !== void 0 && h !== _t)
            return {
              enumerable: !0,
              configurable: !0,
              value: h,
              writable: !0
            };
        }
        return c;
      },
      has(u, l) {
        if (l === se)
          return !0;
        var c = i.get(l), f = c !== void 0 && c.v !== _t || Reflect.has(u, l);
        if (c !== void 0 || tt !== null && (!f || qt(u, l)?.writable)) {
          c === void 0 && (c = xt(f ? M(u[l], a) : _t), i.set(l, c));
          var d = p(c);
          if (d === _t)
            return !1;
        }
        return f;
      },
      set(u, l, c, f) {
        var d = i.get(l), h = l in u;
        if (o && l === "length")
          for (var g = c; g < /** @type {Source<number>} */
          d.v; g += 1) {
            var _ = i.get(g + "");
            _ !== void 0 ? T(_, _t) : g in u && (_ = xt(_t), i.set(g + "", _));
          }
        d === void 0 ? (!h || qt(u, l)?.writable) && (d = xt(void 0), T(d, M(c, a)), i.set(l, d)) : (h = d.v !== _t, T(d, M(c, a)));
        var v = Reflect.getOwnPropertyDescriptor(u, l);
        if (v?.set && v.set.call(f, c), !h) {
          if (o && typeof l == "string") {
            var w = (
              /** @type {Source<number>} */
              i.get("length")
            ), x = Number(l);
            Number.isInteger(x) && x >= w.v && T(w, x + 1);
          }
          Or(s);
        }
        return !0;
      },
      ownKeys(u) {
        p(s);
        var l = Reflect.ownKeys(u).filter((d) => {
          var h = i.get(d);
          return h === void 0 || h.v !== _t;
        });
        for (var [c, f] of i)
          f.v !== _t && !(c in u) && l.push(c);
        return l;
      },
      setPrototypeOf() {
        ss();
      }
    }
  );
}
function Or(n, t = 1) {
  T(n, n.v + t);
}
var ae, Ti, Ai;
function ys() {
  if (ae === void 0) {
    ae = window;
    var n = Element.prototype, t = Node.prototype;
    Ti = qt(t, "firstChild").get, Ai = qt(t, "nextSibling").get, n.__click = void 0, n.__className = "", n.__attributes = null, n.__styles = null, n.__e = void 0, Text.prototype.__t = void 0;
  }
}
function Ae(n = "") {
  return document.createTextNode(n);
}
// @__NO_SIDE_EFFECTS__
function ye(n) {
  return Ti.call(n);
}
// @__NO_SIDE_EFFECTS__
function sn(n) {
  return Ai.call(n);
}
function P(n, t) {
  return /* @__PURE__ */ ye(n);
}
function U(n, t) {
  {
    var e = (
      /** @type {DocumentFragment} */
      /* @__PURE__ */ ye(
        /** @type {Node} */
        n
      )
    );
    return e instanceof Comment && e.data === "" ? /* @__PURE__ */ sn(e) : e;
  }
}
function K(n, t = 1, e = !1) {
  let r = n;
  for (; t--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ sn(r);
  return r;
}
function bs(n) {
  n.textContent = "";
}
// @__NO_SIDE_EFFECTS__
function j(n) {
  var t = Pt | Qt;
  tt === null ? t |= $t : tt.f |= wi;
  const e = {
    children: null,
    ctx: rt,
    deps: null,
    equals: ki,
    f: t,
    fn: n,
    reactions: null,
    v: (
      /** @type {V} */
      null
    ),
    version: 0,
    parent: tt
  };
  if (nt !== null && nt.f & Pt) {
    var r = (
      /** @type {Derived} */
      nt
    );
    (r.children ??= []).push(e);
  }
  return e;
}
// @__NO_SIDE_EFFECTS__
function ws(n) {
  const t = /* @__PURE__ */ j(n);
  return t.equals = Wn, t;
}
function Ii(n) {
  var t = n.children;
  if (t !== null) {
    n.children = null;
    for (var e = 0; e < t.length; e += 1) {
      var r = t[e];
      r.f & Pt ? Qn(
        /** @type {Derived} */
        r
      ) : Bt(
        /** @type {Effect} */
        r
      );
    }
  }
}
function Li(n) {
  var t, e = tt;
  kt(n.parent);
  try {
    Ii(n), t = Ui(n);
  } finally {
    kt(e);
  }
  return t;
}
function Di(n) {
  var t = Li(n), e = (oe || n.f & $t) && n.deps !== null ? rn : mt;
  Dt(n, e), n.equals(t) || (n.v = t, n.version = Hi());
}
function Qn(n) {
  Ii(n), we(n, 0), Dt(n, Te), n.v = n.children = n.deps = n.ctx = n.reactions = null;
}
function ks(n) {
  tt === null && nt === null && ns(), nt !== null && nt.f & $t && es(), nr && ts();
}
function Cs(n, t) {
  var e = t.last;
  e === null ? t.last = t.first = n : (e.next = n, n.prev = e, t.last = n);
}
function de(n, t, e, r = !0) {
  var i = (n & Ee) !== 0, o = tt, s = {
    ctx: rt,
    deps: null,
    deriveds: null,
    nodes_start: null,
    nodes_end: null,
    f: n | Qt,
    first: null,
    fn: t,
    last: null,
    next: null,
    parent: i ? null : o,
    prev: null,
    teardown: null,
    transitions: null,
    version: 0
  };
  if (e) {
    var a = le;
    try {
      Mr(!0), cn(s), s.f |= yi;
    } catch (c) {
      throw Bt(s), c;
    } finally {
      Mr(a);
    }
  } else t !== null && un(s);
  var u = e && s.deps === null && s.first === null && s.nodes_start === null && s.teardown === null && (s.f & wi) === 0;
  if (!u && !i && r && (o !== null && Cs(s, o), nt !== null && nt.f & Pt)) {
    var l = (
      /** @type {Derived} */
      nt
    );
    (l.children ??= []).push(s);
  }
  return s;
}
function Fi(n) {
  const t = de(Se, null, !1);
  return Dt(t, mt), t.teardown = n, t;
}
function Lt(n) {
  ks();
  var t = tt !== null && (tt.f & St) !== 0 && rt !== null && !rt.m;
  if (t) {
    var e = (
      /** @type {ComponentContext} */
      rt
    );
    (e.e ??= []).push({
      fn: n,
      effect: tt,
      reaction: nt
    });
  } else {
    var r = Ie(n);
    return r;
  }
}
function Ss(n) {
  const t = de(Ee, n, !0);
  return () => {
    Bt(t);
  };
}
function Ie(n) {
  return de(mi, n, !1);
}
function $n(n) {
  return de(Se, n, !0);
}
function q(n) {
  return Vt(n);
}
function Vt(n, t = 0) {
  return de(Se | nn | t, n, !0);
}
function Ot(n, t = !0) {
  return de(Se | St, n, !0, t);
}
function Ni(n) {
  var t = n.teardown;
  if (t !== null) {
    const e = nr, r = nt;
    Rr(!0), It(null);
    try {
      t.call(null);
    } finally {
      Rr(e), It(r);
    }
  }
}
function Pi(n) {
  var t = n.deriveds;
  if (t !== null) {
    n.deriveds = null;
    for (var e = 0; e < t.length; e += 1)
      Qn(t[e]);
  }
}
function Oi(n, t = !1) {
  var e = n.first;
  for (n.first = n.last = null; e !== null; ) {
    var r = e.next;
    Bt(e, t), e = r;
  }
}
function Es(n) {
  for (var t = n.first; t !== null; ) {
    var e = t.next;
    t.f & St || Bt(t), t = e;
  }
}
function Bt(n, t = !0) {
  var e = !1;
  if ((t || n.f & bi) && n.nodes_start !== null) {
    for (var r = n.nodes_start, i = n.nodes_end; r !== null; ) {
      var o = r === i ? null : (
        /** @type {TemplateNode} */
        /* @__PURE__ */ sn(r)
      );
      r.remove(), r = o;
    }
    e = !0;
  }
  Oi(n, t && !e), Pi(n), we(n, 0), Dt(n, Te);
  var s = n.transitions;
  if (s !== null)
    for (const u of s)
      u.stop();
  Ni(n);
  var a = n.parent;
  a !== null && a.first !== null && Mi(n), n.next = n.prev = n.teardown = n.ctx = n.deps = n.parent = n.fn = n.nodes_start = n.nodes_end = null;
}
function Mi(n) {
  var t = n.parent, e = n.prev, r = n.next;
  e !== null && (e.next = r), r !== null && (r.prev = e), t !== null && (t.first === n && (t.first = r), t.last === n && (t.last = e));
}
function be(n, t) {
  var e = [];
  tr(n, e, !0), Ri(e, () => {
    Bt(n), t && t();
  });
}
function Ri(n, t) {
  var e = n.length;
  if (e > 0) {
    var r = () => --e || t();
    for (var i of n)
      i.out(r);
  } else
    t();
}
function tr(n, t, e) {
  if (!(n.f & Tt)) {
    if (n.f ^= Tt, n.transitions !== null)
      for (const s of n.transitions)
        (s.is_global || e) && t.push(s);
    for (var r = n.first; r !== null; ) {
      var i = r.next, o = (r.f & ue) !== 0 || (r.f & St) !== 0;
      tr(r, t, o ? e : !1), r = i;
    }
  }
}
function Ye(n) {
  Bi(n, !0);
}
function Bi(n, t) {
  if (n.f & Tt) {
    Le(n) && cn(n), n.f ^= Tt;
    for (var e = n.first; e !== null; ) {
      var r = e.next, i = (e.f & ue) !== 0 || (e.f & St) !== 0;
      Bi(e, i ? t : !1), e = r;
    }
    if (n.transitions !== null)
      for (const o of n.transitions)
        (o.is_global || t) && o.in();
  }
}
let An = !1, In = [];
function Ts() {
  An = !1;
  const n = In.slice();
  In = [], Zo(n);
}
function an(n) {
  An || (An = !0, queueMicrotask(Ts)), In.push(n);
}
function er(n) {
  throw new Error("lifecycle_outside_component");
}
let We = !1, le = !1, nr = !1;
function Mr(n) {
  le = n;
}
function Rr(n) {
  nr = n;
}
let Ln = [], xe = 0;
let nt = null;
function It(n) {
  nt = n;
}
let tt = null;
function kt(n) {
  tt = n;
}
let At = null;
function As(n) {
  At = n;
}
let pt = null, vt = 0, Kt = null;
function Is(n) {
  Kt = n;
}
let zi = 0, oe = !1, rt = null;
function Hi() {
  return ++zi;
}
function ln() {
  return rt !== null && rt.l === null;
}
function Le(n) {
  var t = n.f;
  if (t & Qt)
    return !0;
  if (t & rn) {
    var e = n.deps, r = (t & $t) !== 0;
    if (e !== null) {
      var i;
      if (t & Ve) {
        for (i = 0; i < e.length; i++)
          (e[i].reactions ??= []).push(n);
        n.f ^= Ve;
      }
      for (i = 0; i < e.length; i++) {
        var o = e[i];
        if (Le(
          /** @type {Derived} */
          o
        ) && Di(
          /** @type {Derived} */
          o
        ), r && tt !== null && !oe && !o?.reactions?.includes(n) && (o.reactions ??= []).push(n), o.version > n.version)
          return !0;
      }
    }
    r || Dt(n, mt);
  }
  return !1;
}
function Ls(n, t, e) {
  throw n;
}
function Ui(n) {
  var t = pt, e = vt, r = Kt, i = nt, o = oe, s = At, a = rt, u = n.f;
  pt = /** @type {null | Value[]} */
  null, vt = 0, Kt = null, nt = u & (St | Ee) ? null : n, oe = !le && (u & $t) !== 0, At = null, rt = n.ctx;
  try {
    var l = (
      /** @type {Function} */
      (0, n.fn)()
    ), c = n.deps;
    if (pt !== null) {
      var f;
      if (we(n, vt), c !== null && vt > 0)
        for (c.length = vt + pt.length, f = 0; f < pt.length; f++)
          c[vt + f] = pt[f];
      else
        n.deps = c = pt;
      if (!oe)
        for (f = vt; f < c.length; f++)
          (c[f].reactions ??= []).push(n);
    } else c !== null && vt < c.length && (we(n, vt), c.length = vt);
    return l;
  } finally {
    pt = t, vt = e, Kt = r, nt = i, oe = o, At = s, rt = a;
  }
}
function Ds(n, t) {
  let e = t.reactions;
  if (e !== null) {
    var r = e.indexOf(n);
    if (r !== -1) {
      var i = e.length - 1;
      i === 0 ? e = t.reactions = null : (e[r] = e[i], e.pop());
    }
  }
  e === null && t.f & Pt && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (pt === null || !pt.includes(t)) && (Dt(t, rn), t.f & ($t | Ve) || (t.f ^= Ve), we(
    /** @type {Derived} **/
    t,
    0
  ));
}
function we(n, t) {
  var e = n.deps;
  if (e !== null)
    for (var r = t; r < e.length; r++)
      Ds(n, e[r]);
}
function cn(n) {
  var t = n.f;
  if (!(t & Te)) {
    Dt(n, mt);
    var e = tt;
    tt = n;
    try {
      t & nn ? Es(n) : Oi(n), Pi(n), Ni(n);
      var r = Ui(n);
      n.teardown = typeof r == "function" ? r : null, n.version = zi;
    } catch (i) {
      Ls(
        /** @type {Error} */
        i
      );
    } finally {
      tt = e;
    }
  }
}
function Fs() {
  xe > 1e3 && (xe = 0, rs()), xe++;
}
function Ns(n) {
  var t = n.length;
  if (t !== 0) {
    Fs();
    var e = le;
    le = !0;
    try {
      for (var r = 0; r < t; r++) {
        var i = n[r];
        i.f & mt || (i.f ^= mt);
        var o = [];
        qi(i, o), Ps(o);
      }
    } finally {
      le = e;
    }
  }
}
function Ps(n) {
  var t = n.length;
  if (t !== 0)
    for (var e = 0; e < t; e++) {
      var r = n[e];
      !(r.f & (Te | Tt)) && Le(r) && (cn(r), r.deps === null && r.first === null && r.nodes_start === null && (r.teardown === null ? Mi(r) : r.fn = null));
    }
}
function Os() {
  if (We = !1, xe > 1001)
    return;
  const n = Ln;
  Ln = [], Ns(n), We || (xe = 0);
}
function un(n) {
  We || (We = !0, queueMicrotask(Os));
  for (var t = n; t.parent !== null; ) {
    t = t.parent;
    var e = t.f;
    if (e & (Ee | St)) {
      if (!(e & mt)) return;
      t.f ^= mt;
    }
  }
  Ln.push(t);
}
function qi(n, t) {
  var e = n.first, r = [];
  t: for (; e !== null; ) {
    var i = e.f, o = (i & St) !== 0, s = o && (i & mt) !== 0;
    if (!s && !(i & Tt))
      if (i & Se) {
        o ? e.f ^= mt : Le(e) && cn(e);
        var a = e.first;
        if (a !== null) {
          e = a;
          continue;
        }
      } else i & mi && r.push(e);
    var u = e.next;
    if (u === null) {
      let f = e.parent;
      for (; f !== null; ) {
        if (n === f)
          break t;
        var l = f.next;
        if (l !== null) {
          e = l;
          continue t;
        }
        f = f.parent;
      }
    }
    e = u;
  }
  for (var c = 0; c < r.length; c++)
    a = r[c], t.push(a), qi(a, t);
}
function p(n) {
  var t = n.f, e = (t & Pt) !== 0;
  if (e && t & Te) {
    var r = Li(
      /** @type {Derived} */
      n
    );
    return Qn(
      /** @type {Derived} */
      n
    ), r;
  }
  if (nt !== null) {
    At !== null && At.includes(n) && as();
    var i = nt.deps;
    pt === null && i !== null && i[vt] === n ? vt++ : pt === null ? pt = [n] : pt.push(n), Kt !== null && tt !== null && tt.f & mt && !(tt.f & St) && Kt.includes(n) && (Dt(tt, Qt), un(tt));
  } else if (e && /** @type {Derived} */
  n.deps === null) {
    var o = (
      /** @type {Derived} */
      n
    ), s = o.parent;
    s !== null && !s.deriveds?.includes(o) && (s.deriveds ??= []).push(o);
  }
  return e && (o = /** @type {Derived} */
  n, Le(o) && Di(o)), n.v;
}
function Nt(n) {
  return n && p(n);
}
function jt(n) {
  const t = nt;
  try {
    return nt = null, n();
  } finally {
    nt = t;
  }
}
const Ms = -3585;
function Dt(n, t) {
  n.f = n.f & Ms | t;
}
function ft(n) {
  return (
    /** @type {T} */
    Ki().get(n)
  );
}
function De(n, t) {
  return Ki().set(n, t), t;
}
function Ki(n) {
  return rt === null && er(), rt.c ??= new Map(Rs(rt) || void 0);
}
function Rs(n) {
  let t = n.p;
  for (; t !== null; ) {
    const e = t.c;
    if (e !== null)
      return e;
    t = t.p;
  }
  return null;
}
function Z(n, t = !1, e) {
  rt = {
    p: rt,
    c: null,
    e: null,
    m: !1,
    s: n,
    x: null,
    l: null
  }, t || (rt.l = {
    s: null,
    u: null,
    r1: [],
    r2: xt(!1)
  });
}
function Q(n) {
  const t = rt;
  if (t !== null) {
    n !== void 0 && (t.x = n);
    const s = t.e;
    if (s !== null) {
      var e = tt, r = nt;
      t.e = null;
      try {
        for (var i = 0; i < s.length; i++) {
          var o = s[i];
          kt(o.effect), It(o.reaction), Ie(o.fn);
        }
      } finally {
        kt(e), It(r);
      }
    }
    rt = t.p, t.m = !0;
  }
  return n || /** @type {T} */
  {};
}
function Bs(n) {
  if (!(typeof n != "object" || !n || n instanceof EventTarget)) {
    if (se in n)
      Dn(n);
    else if (!Array.isArray(n))
      for (let t in n) {
        const e = n[t];
        typeof e == "object" && e && se in e && Dn(e);
      }
  }
}
function Dn(n, t = /* @__PURE__ */ new Set()) {
  if (typeof n == "object" && n !== null && // We don't want to traverse DOM elements
  !(n instanceof EventTarget) && !t.has(n)) {
    t.add(n), n instanceof Date && n.getTime();
    for (let r in n)
      try {
        Dn(n[r], t);
      } catch {
      }
    const e = je(n);
    if (e !== Object.prototype && e !== Array.prototype && e !== Map.prototype && e !== Set.prototype && e !== Date.prototype) {
      const r = xi(e);
      for (let i in r) {
        const o = r[i].get;
        if (o)
          try {
            o.call(n);
          } catch {
          }
      }
    }
  }
}
const Gi = /* @__PURE__ */ new Set(), Fn = /* @__PURE__ */ new Set();
function zs(n, t, e, r) {
  function i(o) {
    if (r.capture || _e.call(t, o), !o.cancelBubble) {
      var s = nt, a = tt;
      It(null), kt(null);
      try {
        return e.call(this, o);
      } finally {
        It(s), kt(a);
      }
    }
  }
  return n.startsWith("pointer") || n.startsWith("touch") || n === "wheel" ? an(() => {
    t.addEventListener(n, i, r);
  }) : t.addEventListener(n, i, r), i;
}
function Gt(n, t, e, r, i) {
  var o = { capture: r, passive: i }, s = zs(n, t, e, o);
  (t === document.body || t === window || t === document) && Fi(() => {
    t.removeEventListener(n, s, o);
  });
}
function V(n) {
  for (var t = 0; t < n.length; t++)
    Gi.add(n[t]);
  for (var e of Fn)
    e(n);
}
function _e(n) {
  var t = this, e = (
    /** @type {Node} */
    t.ownerDocument
  ), r = n.type, i = n.composedPath?.() || [], o = (
    /** @type {null | Element} */
    i[0] || n.target
  ), s = 0, a = n.__root;
  if (a) {
    var u = i.indexOf(a);
    if (u !== -1 && (t === document || t === /** @type {any} */
    window)) {
      n.__root = t;
      return;
    }
    var l = i.indexOf(t);
    if (l === -1)
      return;
    u <= l && (s = u);
  }
  if (o = /** @type {Element} */
  i[s] || n.target, o !== t) {
    Wo(n, "currentTarget", {
      configurable: !0,
      get() {
        return o || e;
      }
    });
    var c = nt, f = tt;
    It(null), kt(null);
    try {
      for (var d, h = []; o !== null; ) {
        var g = o.assignedSlot || o.parentNode || /** @type {any} */
        o.host || null;
        try {
          var _ = o["__" + r];
          if (_ !== void 0 && !/** @type {any} */
          o.disabled)
            if (Vn(_)) {
              var [v, ...w] = _;
              v.apply(o, [n, ...w]);
            } else
              _.call(o, n);
        } catch (x) {
          d ? h.push(x) : d = x;
        }
        if (n.cancelBubble || g === t || g === null)
          break;
        o = g;
      }
      if (d) {
        for (let x of h)
          queueMicrotask(() => {
            throw x;
          });
        throw d;
      }
    } finally {
      n.__root = t, delete n.currentTarget, It(c), kt(f);
    }
  }
}
function rr(n) {
  var t;
  t = document.head.appendChild(Ae());
  try {
    Vt(() => n(t), bi);
  } finally {
  }
}
function ji(n) {
  var t = document.createElement("template");
  return t.innerHTML = n, t.content;
}
function ke(n, t) {
  var e = (
    /** @type {Effect} */
    tt
  );
  e.nodes_start === null && (e.nodes_start = n, e.nodes_end = t);
}
// @__NO_SIDE_EFFECTS__
function D(n, t) {
  var e = (t & xs) !== 0, r = (t & ms) !== 0, i, o = !n.startsWith("<!>");
  return () => {
    i === void 0 && (i = ji(o ? n : "<!>" + n), e || (i = /** @type {Node} */
    /* @__PURE__ */ ye(i)));
    var s = (
      /** @type {TemplateNode} */
      r ? document.importNode(i, !0) : i.cloneNode(!0)
    );
    if (e) {
      var a = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ ye(s)
      ), u = (
        /** @type {TemplateNode} */
        s.lastChild
      );
      ke(a, u);
    } else
      ke(s, s);
    return s;
  };
}
function ce(n = "") {
  {
    var t = Ae(n + "");
    return ke(t, t), t;
  }
}
function $() {
  var n = document.createDocumentFragment(), t = document.createComment(""), e = Ae();
  return n.append(t, e), ke(t, e), n;
}
function y(n, t) {
  n !== null && n.before(
    /** @type {Node} */
    t
  );
}
const Hs = ["touchstart", "touchmove"];
function Us(n) {
  return Hs.includes(n);
}
let Nn = !0;
function ct(n, t) {
  var e = t == null ? "" : typeof t == "object" ? t + "" : t;
  e !== (n.__t ??= n.nodeValue) && (n.__t = e, n.nodeValue = e == null ? "" : e + "");
}
function Br(n, t) {
  return qs(n, t);
}
const ee = /* @__PURE__ */ new Map();
function qs(n, { target: t, anchor: e, props: r = {}, events: i, context: o, intro: s = !0 }) {
  ys();
  var a = /* @__PURE__ */ new Set(), u = (f) => {
    for (var d = 0; d < f.length; d++) {
      var h = f[d];
      if (!a.has(h)) {
        a.add(h);
        var g = Us(h);
        t.addEventListener(h, _e, { passive: g });
        var _ = ee.get(h);
        _ === void 0 ? (document.addEventListener(h, _e, { passive: g }), ee.set(h, 1)) : ee.set(h, _ + 1);
      }
    }
  };
  u(Yn(Gi)), Fn.add(u);
  var l = void 0, c = Ss(() => {
    var f = e ?? t.appendChild(Ae());
    return Ot(() => {
      if (o) {
        Z({});
        var d = (
          /** @type {ComponentContext} */
          rt
        );
        d.c = o;
      }
      i && (r.$$events = i), Nn = s, l = n(f, r) || {}, Nn = !0, o && Q();
    }), () => {
      for (var d of a) {
        t.removeEventListener(d, _e);
        var h = (
          /** @type {number} */
          ee.get(d)
        );
        --h === 0 ? (document.removeEventListener(d, _e), ee.delete(d)) : ee.set(d, h);
      }
      Fn.delete(u), Pn.delete(l), f !== e && f.parentNode?.removeChild(f);
    };
  });
  return Pn.set(l, c), l;
}
let Pn = /* @__PURE__ */ new WeakMap();
function Ks(n) {
  const t = Pn.get(n);
  t && t();
}
function B(n, t, e, r = null, i = !1) {
  var o = n, s = null, a = null, u = null, l = i ? ue : 0;
  Vt(() => {
    u !== (u = !!t()) && (u ? (s ? Ye(s) : s = Ot(() => e(o)), a && be(a, () => {
      a = null;
    })) : (a ? Ye(a) : r && (a = Ot(() => r(o))), s && be(s, () => {
      s = null;
    })));
  }, l);
}
function Vi(n, t, e) {
  var r = n, i = _t, o;
  Vt(() => {
    on(i, i = t()) && (o && be(o), o = Ot(() => e(r)));
  });
}
let vn = null;
function Ce(n, t) {
  return t;
}
function Gs(n, t, e, r) {
  for (var i = [], o = t.length, s = 0; s < o; s++)
    tr(t[s].e, i, !0);
  var a = o > 0 && i.length === 0 && e !== null;
  if (a) {
    var u = (
      /** @type {Element} */
      /** @type {Element} */
      e.parentNode
    );
    bs(u), u.append(
      /** @type {Element} */
      e
    ), r.clear(), Ht(n, t[0].prev, t[o - 1].next);
  }
  Ri(i, () => {
    for (var l = 0; l < o; l++) {
      var c = t[l];
      a || (r.delete(c.k), Ht(n, c.prev, c.next)), Bt(c.e, !a);
    }
  });
}
function Mt(n, t, e, r, i, o = null) {
  var s = n, a = { flags: t, items: /* @__PURE__ */ new Map(), first: null }, u = (t & Si) !== 0;
  if (u) {
    var l = (
      /** @type {Element} */
      n
    );
    s = l.appendChild(Ae());
  }
  var c = null, f = !1;
  Vt(() => {
    var d = e(), h = Vn(d) ? d : d == null ? [] : Yn(d), g = h.length;
    if (!(f && g === 0)) {
      f = g === 0;
      {
        var _ = (
          /** @type {Effect} */
          nt
        );
        js(h, a, s, i, t, (_.f & Tt) !== 0, r);
      }
      o !== null && (g === 0 ? c ? Ye(c) : c = Ot(() => o(s)) : c !== null && be(c, () => {
        c = null;
      })), e();
    }
  });
}
function js(n, t, e, r, i, o, s) {
  var a = (i & us) !== 0, u = (i & (Xn | Zn)) !== 0, l = n.length, c = t.items, f = t.first, d = f, h, g = null, _, v = [], w = [], x, A, S, k;
  if (a)
    for (k = 0; k < l; k += 1)
      x = n[k], A = s(x, k), S = c.get(A), S !== void 0 && (S.a?.measure(), (_ ??= /* @__PURE__ */ new Set()).add(S));
  for (k = 0; k < l; k += 1) {
    if (x = n[k], A = s(x, k), S = c.get(A), S === void 0) {
      var E = d ? (
        /** @type {TemplateNode} */
        d.e.nodes_start
      ) : e;
      g = Ys(
        E,
        t,
        g,
        g === null ? t.first : g.next,
        x,
        A,
        k,
        r,
        i
      ), c.set(A, g), v = [], w = [], d = g.next;
      continue;
    }
    if (u && Vs(S, x, k, i), S.e.f & Tt && (Ye(S.e), a && (S.a?.unfix(), (_ ??= /* @__PURE__ */ new Set()).delete(S))), S !== d) {
      if (h !== void 0 && h.has(S)) {
        if (v.length < w.length) {
          var O = w[0], L;
          g = O.prev;
          var F = v[0], z = v[v.length - 1];
          for (L = 0; L < v.length; L += 1)
            zr(v[L], O, e);
          for (L = 0; L < w.length; L += 1)
            h.delete(w[L]);
          Ht(t, F.prev, z.next), Ht(t, g, F), Ht(t, z, O), d = O, g = z, k -= 1, v = [], w = [];
        } else
          h.delete(S), zr(S, d, e), Ht(t, S.prev, S.next), Ht(t, S, g === null ? t.first : g.next), Ht(t, g, S), g = S;
        continue;
      }
      for (v = [], w = []; d !== null && d.k !== A; )
        (o || !(d.e.f & Tt)) && (h ??= /* @__PURE__ */ new Set()).add(d), w.push(d), d = d.next;
      if (d === null)
        continue;
      S = d;
    }
    v.push(S), g = S, d = S.next;
  }
  if (d !== null || h !== void 0) {
    for (var b = h === void 0 ? [] : Yn(h); d !== null; )
      (o || !(d.e.f & Tt)) && b.push(d), d = d.next;
    var m = b.length;
    if (m > 0) {
      var C = i & Si && l === 0 ? e : null;
      if (a) {
        for (k = 0; k < m; k += 1)
          b[k].a?.measure();
        for (k = 0; k < m; k += 1)
          b[k].a?.fix();
      }
      Gs(t, b, C, c);
    }
  }
  a && an(() => {
    if (_ !== void 0)
      for (S of _)
        S.a?.apply();
  }), tt.first = t.first && t.first.e, tt.last = g && g.e;
}
function Vs(n, t, e, r) {
  r & Xn && Tn(n.v, t), r & Zn ? Tn(
    /** @type {Value<number>} */
    n.i,
    e
  ) : n.i = e;
}
function Ys(n, t, e, r, i, o, s, a, u) {
  var l = vn;
  try {
    var c = (u & Xn) !== 0, f = (u & ds) === 0, d = c ? f ? /* @__PURE__ */ Jn(i) : xt(i) : i, h = u & Zn ? xt(s) : s, g = {
      i: h,
      v: d,
      k: o,
      a: null,
      // @ts-expect-error
      e: null,
      prev: e,
      next: r
    };
    return vn = g, g.e = Ot(() => a(n, d, h), Ei), g.e.prev = e && e.e, g.e.next = r && r.e, e === null ? t.first = g : (e.next = g, e.e.next = g.e), r !== null && (r.prev = g, r.e.prev = g.e), g;
  } finally {
    vn = l;
  }
}
function zr(n, t, e) {
  for (var r = n.next ? (
    /** @type {TemplateNode} */
    n.next.e.nodes_start
  ) : e, i = t ? (
    /** @type {TemplateNode} */
    t.e.nodes_start
  ) : e, o = (
    /** @type {TemplateNode} */
    n.e.nodes_start
  ); o !== r; ) {
    var s = (
      /** @type {TemplateNode} */
      /* @__PURE__ */ sn(o)
    );
    i.before(o), o = s;
  }
}
function Ht(n, t, e) {
  t === null ? n.first = e : (t.next = e, t.e.next = e && e.e), e !== null && (e.prev = t, e.e.prev = t && t.e);
}
function Ws(n, t, e, r, i) {
  var o = n, s = "", a;
  Vt(() => {
    s !== (s = t() ?? "") && (a !== void 0 && (Bt(a), a = void 0), s !== "" && (a = Ot(() => {
      var u = s + "", l = ji(u);
      ke(
        /** @type {TemplateNode} */
        /* @__PURE__ */ ye(l),
        /** @type {TemplateNode} */
        l.lastChild
      ), o.before(l);
    })));
  });
}
function ut(n, t, ...e) {
  var r = n, i = at, o;
  Vt(() => {
    i !== (i = t()) && (o && (Bt(o), o = null), o = Ot(() => (
      /** @type {SnippetFn} */
      i(r, ...e)
    )));
  }, ue);
}
function Js(n, t, e) {
  var r = n, i, o;
  Vt(() => {
    i !== (i = t()) && (o && (be(o), o = null), i && (o = Ot(() => e(r, i))));
  }, ue);
}
function Rt(n, t, e) {
  Ie(() => {
    var r = jt(() => t(n, e?.()) || {});
    if (e && r?.update) {
      var i = !1, o = (
        /** @type {any} */
        {}
      );
      $n(() => {
        var s = e();
        Bs(s), i && on(o, s) && (o = s, r.update(s));
      }), i = !0;
    }
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
let Hr = !1;
function Xs() {
  Hr || (Hr = !0, document.addEventListener(
    "reset",
    (n) => {
      Promise.resolve().then(() => {
        if (!n.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            n.target.elements
          )
            t.__on_r?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possiblity of stopPropagation)
    { capture: !0 }
  ));
}
function et(n, t, e, r) {
  var i = n.__attributes ??= {};
  i[t] !== (i[t] = e) && (t === "style" && "__styles" in n && (n.__styles = {}), t === "loading" && (n[$o] = e), e == null ? n.removeAttribute(t) : typeof e != "string" && Zs(n).includes(t) ? n[t] = e : n.setAttribute(t, e));
}
var Ur = /* @__PURE__ */ new Map();
function Zs(n) {
  var t = Ur.get(n.nodeName);
  if (t) return t;
  Ur.set(n.nodeName, t = []);
  for (var e, r = je(n), i = Element.prototype; i !== r; ) {
    e = xi(r);
    for (var o in e)
      e[o].set && t.push(o);
    r = je(r);
  }
  return t;
}
function ht(n, t) {
  var e = n.__className, r = Qs(t);
  (e !== r || Ei) && (t == null ? n.removeAttribute("class") : n.className = r, n.__className = r);
}
function Qs(n) {
  return n ?? "";
}
function dt(n, t, e) {
  if (e) {
    if (n.classList.contains(t)) return;
    n.classList.add(t);
  } else {
    if (!n.classList.contains(t)) return;
    n.classList.remove(t);
  }
}
const $s = () => performance.now(), Ut = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (n) => requestAnimationFrame(n)
  ),
  now: () => $s(),
  tasks: /* @__PURE__ */ new Set()
};
function Yi(n) {
  Ut.tasks.forEach((t) => {
    t.c(n) || (Ut.tasks.delete(t), t.f());
  }), Ut.tasks.size !== 0 && Ut.tick(Yi);
}
function ta(n) {
  let t;
  return Ut.tasks.size === 0 && Ut.tick(Yi), {
    promise: new Promise((e) => {
      Ut.tasks.add(t = { c: n, f: e });
    }),
    abort() {
      Ut.tasks.delete(t);
    }
  };
}
function Re(n, t) {
  n.dispatchEvent(new CustomEvent(t));
}
function ea(n) {
  if (n === "float") return "cssFloat";
  if (n === "offset") return "cssOffset";
  if (n.startsWith("--")) return n;
  const t = n.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (e) => e[0].toUpperCase() + e.slice(1)
  ).join("");
}
function qr(n) {
  const t = {}, e = n.split(";");
  for (const r of e) {
    const [i, o] = r.split(":");
    if (!i || o === void 0) break;
    const s = ea(i.trim());
    t[s] = o.trim();
  }
  return t;
}
const na = (n) => n;
function Wi(n, t, e, r) {
  var i = (n & vs) !== 0, o = "both", s, a = t.inert, u, l;
  function c() {
    var _ = nt, v = tt;
    It(null), kt(null);
    try {
      return s ??= e()(t, r?.() ?? /** @type {P} */
      {}, {
        direction: o
      });
    } finally {
      It(_), kt(v);
    }
  }
  var f = {
    is_global: i,
    in() {
      t.inert = a, Re(t, "introstart"), u = On(t, c(), l, 1, () => {
        Re(t, "introend"), u?.abort(), u = s = void 0;
      });
    },
    out(_) {
      t.inert = !0, Re(t, "outrostart"), l = On(t, c(), u, 0, () => {
        Re(t, "outroend"), _?.();
      });
    },
    stop: () => {
      u?.abort(), l?.abort();
    }
  }, d = (
    /** @type {Effect} */
    tt
  );
  if ((d.transitions ??= []).push(f), Nn) {
    var h = i;
    if (!h) {
      for (var g = (
        /** @type {Effect | null} */
        d.parent
      ); g && g.f & ue; )
        for (; (g = g.parent) && !(g.f & nn); )
          ;
      h = !g || (g.f & yi) !== 0;
    }
    h && Ie(() => {
      jt(() => f.in());
    });
  }
}
function On(n, t, e, r, i) {
  var o = r === 1;
  if (ie(t)) {
    var s, a = !1;
    return an(() => {
      if (!a) {
        var v = t({ direction: o ? "in" : "out" });
        s = On(n, v, e, r, i);
      }
    }), {
      abort: () => {
        a = !0, s?.abort();
      },
      deactivate: () => s.deactivate(),
      reset: () => s.reset(),
      t: () => s.t()
    };
  }
  if (e?.deactivate(), !t?.duration)
    return i(), {
      abort: at,
      deactivate: at,
      reset: at,
      t: () => r
    };
  const { delay: u = 0, css: l, tick: c, easing: f = na } = t;
  var d = [];
  if (o && e === void 0 && (c && c(0, 1), l)) {
    var h = qr(l(0, 1));
    d.push(h, h);
  }
  var g = () => 1 - r, _ = n.animate(d, { duration: u });
  return _.onfinish = () => {
    var v = e?.t() ?? 1 - r;
    e?.abort();
    var w = r - v, x = (
      /** @type {number} */
      t.duration * Math.abs(w)
    ), A = [];
    if (x > 0) {
      if (l)
        for (var S = Math.ceil(x / 16.666666666666668), k = 0; k <= S; k += 1) {
          var E = v + w * f(k / S), O = l(E, 1 - E);
          A.push(qr(O));
        }
      g = () => {
        var L = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          _.currentTime
        );
        return v + w * f(L / x);
      }, c && ta(() => {
        if (_.playState !== "running") return !1;
        var L = g();
        return c(L, 1 - L), !0;
      });
    }
    _ = n.animate(A, { duration: x, fill: "forwards" }), _.onfinish = () => {
      g = () => r, c?.(r, 1 - r), i();
    };
  }, {
    abort: () => {
      _ && (_.cancel(), _.effect = null, _.onfinish = at);
    },
    deactivate: () => {
      i = at;
    },
    reset: () => {
      r === 0 && c?.(1, 0);
    },
    t: () => g()
  };
}
function ra(n, t, e, r = e) {
  n.addEventListener(t, e);
  const i = n.__on_r;
  i ? n.__on_r = () => {
    i(), r();
  } : n.__on_r = r, Xs();
}
function xn(n, t, e = t) {
  var r = ln();
  ra(n, "input", () => {
    var i = Kr(n) ? Gr(n.value) : n.value;
    e(i), r && i !== (i = t()) && (n.value = i ?? "");
  }), $n(() => {
    var i = t();
    Kr(n) && i === Gr(n.value) || n.type === "date" && !i && !n.value || i !== n.value && (n.value = i ?? "");
  });
}
function Kr(n) {
  var t = n.type;
  return t === "number" || t === "range";
}
function Gr(n) {
  return n === "" ? null : +n;
}
function jr(n, t) {
  return n === t || n?.[se] === t;
}
function ot(n = {}, t, e, r) {
  return Ie(() => {
    var i, o;
    return $n(() => {
      i = o, o = [], jt(() => {
        n !== e(...o) && (t(n, ...o), i && jr(e(...i), n) && t(null, ...i));
      });
    }), () => {
      an(() => {
        o && jr(e(...o), n) && t(null, ...o);
      });
    };
  }), n;
}
function ia(n, t, e) {
  if (n == null)
    return t(void 0), at;
  const r = jt(
    () => n.subscribe(
      t,
      // @ts-expect-error
      e
    )
  );
  return r.unsubscribe ? () => r.unsubscribe() : r;
}
let Be = !1;
function lt(n, t, e) {
  const r = e[t] ??= {
    store: null,
    source: /* @__PURE__ */ Jn(void 0),
    unsubscribe: at
  };
  if (r.store !== n)
    if (r.unsubscribe(), r.store = n ?? null, n == null)
      r.source.v = void 0, r.unsubscribe = at;
    else {
      var i = !0;
      r.unsubscribe = ia(n, (o) => {
        i ? r.source.v = o : T(r.source, o);
      }), i = !1;
    }
  return p(r.source);
}
function te() {
  const n = {};
  return Fi(() => {
    for (var t in n)
      n[t].unsubscribe();
  }), n;
}
function oa(n) {
  var t = Be;
  try {
    return Be = !1, [n(), Be];
  } finally {
    Be = t;
  }
}
const sa = {
  get(n, t) {
    if (!n.exclude.includes(t))
      return n.props[t];
  },
  set(n, t) {
    return !1;
  },
  getOwnPropertyDescriptor(n, t) {
    if (!n.exclude.includes(t) && t in n.props)
      return {
        enumerable: !0,
        configurable: !0,
        value: n.props[t]
      };
  },
  has(n, t) {
    return n.exclude.includes(t) ? !1 : t in n.props;
  },
  ownKeys(n) {
    return Reflect.ownKeys(n.props).filter((t) => !n.exclude.includes(t));
  }
};
// @__NO_SIDE_EFFECTS__
function aa(n, t, e) {
  return new Proxy(
    { props: n, exclude: t },
    sa
  );
}
const la = {
  get(n, t) {
    let e = n.props.length;
    for (; e--; ) {
      let r = n.props[e];
      if (ie(r) && (r = r()), typeof r == "object" && r !== null && t in r) return r[t];
    }
  },
  set(n, t, e) {
    let r = n.props.length;
    for (; r--; ) {
      let i = n.props[r];
      ie(i) && (i = i());
      const o = qt(i, t);
      if (o && o.set)
        return o.set(e), !0;
    }
    return !1;
  },
  getOwnPropertyDescriptor(n, t) {
    let e = n.props.length;
    for (; e--; ) {
      let r = n.props[e];
      if (ie(r) && (r = r()), typeof r == "object" && r !== null && t in r) {
        const i = qt(r, t);
        return i && !i.configurable && (i.configurable = !0), i;
      }
    }
  },
  has(n, t) {
    for (let e of n.props)
      if (ie(e) && (e = e()), e != null && t in e) return !0;
    return !1;
  },
  ownKeys(n) {
    const t = [];
    for (let e of n.props) {
      ie(e) && (e = e());
      for (const r in e)
        t.includes(r) || t.push(r);
    }
    return t;
  }
};
function ca(...n) {
  return new Proxy({ props: n }, la);
}
function Vr(n) {
  for (var t = tt, e = tt; t !== null && !(t.f & (St | Ee)); )
    t = t.parent;
  try {
    return kt(t), n();
  } finally {
    kt(e);
  }
}
function I(n, t, e, r) {
  var i = (e & fs) !== 0, o = (e & hs) !== 0, s = (e & gs) !== 0, a = (e & _s) !== 0, u = !1, l;
  s ? [l, u] = oa(() => (
    /** @type {V} */
    n[t]
  )) : l = /** @type {V} */
  n[t];
  var c = qt(n, t)?.set, f = (
    /** @type {V} */
    r
  ), d = !0, h = !1, g = () => (h = !0, d && (d = !1, a ? f = jt(
    /** @type {() => V} */
    r
  ) : f = /** @type {V} */
  r), f);
  l === void 0 && r !== void 0 && (c && o && is(), l = g(), c && c(l));
  var _;
  if (o)
    _ = () => {
      var E = (
        /** @type {V} */
        n[t]
      );
      return E === void 0 ? g() : (d = !0, h = !1, E);
    };
  else {
    var v = Vr(
      () => (i ? j : ws)(() => (
        /** @type {V} */
        n[t]
      ))
    );
    v.f |= Qo, _ = () => {
      var E = p(v);
      return E !== void 0 && (f = /** @type {V} */
      void 0), E === void 0 ? f : E;
    };
  }
  if (!(e & ps))
    return _;
  if (c) {
    var w = n.$$legacy;
    return function(E, O) {
      return arguments.length > 0 ? ((!o || !O || w || u) && c(O ? _() : E), E) : _();
    };
  }
  var x = !1, A = !1, S = /* @__PURE__ */ Jn(l), k = Vr(
    () => /* @__PURE__ */ j(() => {
      var E = _(), O = p(S);
      return x ? (x = !1, A = !0, O) : (A = !1, S.v = E);
    })
  );
  return i || (k.equals = Wn), function(E, O) {
    if (arguments.length > 0) {
      const L = O ? p(k) : o && s ? M(E) : E;
      return k.equals(L) || (x = !0, T(S, L), h && f !== void 0 && (f = L), jt(() => p(k))), E;
    }
    return p(k);
  };
}
function yt(n) {
  rt === null && er(), rt.l !== null ? da(rt).m.push(n) : Lt(() => {
    const t = jt(n);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function ua(n) {
  rt === null && er(), yt(() => () => jt(n));
}
function da(n) {
  var t = (
    /** @type {ComponentContextLegacy} */
    n.l
  );
  return t.u ??= { a: [], b: [], m: [] };
}
const fa = "5";
typeof window < "u" && (window.__svelte ||= { v: /* @__PURE__ */ new Set() }).v.add(fa);
const ne = [];
function ha(n, t = at) {
  let e = null;
  const r = /* @__PURE__ */ new Set();
  function i(a) {
    if (on(n, a) && (n = a, e)) {
      const u = !ne.length;
      for (const l of r)
        l[1](), ne.push(l, n);
      if (u) {
        for (let l = 0; l < ne.length; l += 2)
          ne[l][0](ne[l + 1]);
        ne.length = 0;
      }
    }
  }
  function o(a) {
    i(a(
      /** @type {T} */
      n
    ));
  }
  function s(a, u = at) {
    const l = [a, u];
    return r.add(l), r.size === 1 && (e = t(i, o) || at), a(
      /** @type {T} */
      n
    ), () => {
      r.delete(l), r.size === 0 && e && (e(), e = null);
    };
  }
  return { set: i, update: o, subscribe: s };
}
const pa = /* @__PURE__ */ new Map([
  [24584, [24586]],
  [24585, [24586]]
]), Ji = /* @__PURE__ */ new Map([
  [24586, [24585, 24584]],
  [24585, [24585, 24584]],
  [24584, [24585, 24584]]
]), Mn = /* @__PURE__ */ new Map([
  [40966, /* @__PURE__ */ new Set([40966])],
  [40974, /* @__PURE__ */ new Set([40973, 40974])],
  [40973, /* @__PURE__ */ new Set([40973, 40974])]
]), Ct = 8388608, Xi = 1, ir = 2, or = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  OTHER: 0,
  INLINE: 32768,
  TEXT: 32771,
  FORMAT: 40964,
  PARAGRAPH: 24578,
  IMAGE: 32773,
  RULER: 16396,
  LINK: 40966,
  SUBSCRIPT: 40973,
  SUPERSCRIPT: 40974,
  NEWLINE: 32775,
  END: 8191,
  SPAN: 40968,
  OL: 24585,
  UL: 24584,
  LI: 24586,
  BREAK: 16395,
  BLOCK: 16384,
  CONTAINS: 8192,
  CHUNK_END_CURSOR: Ct,
  blockKids: pa,
  blockParents: Ji,
  nestingLogic: Mn,
  BLOCK_STYLES: Xi,
  INLINE_STYLES: ir
}, Symbol.toStringTag, { value: "Module" })), sr = 1, ar = 2, lr = 3, dn = 6, Zi = 7, Je = 8, cr = 10, ur = 11, Qi = 12, dr = 13, fr = 14, Xe = 15;
let ga = 1e3;
function hr() {
  return ga++;
}
const _a = 1001, va = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  addAction: hr,
  ACTION_TYPE: sr,
  ACTION_BACKSPACE: ar,
  ACTION_DELETE: lr,
  ACTION_INSERT: dn,
  ACTION_WRAP: Zi,
  FOCUS_MOVE: _a,
  ACTION_RESET: Je,
  ACTION_SET_PROPERTY: cr,
  ACTION_PATCH: ur,
  ACTION_UNWRAP: Qi,
  ACTION_COPY: dr,
  ACTION_CUT: fr,
  ACTION_PASTE: Xe
}, Symbol.toStringTag, { value: "Module" })), xa = 0, Wt = 1, Yr = 2, ma = 1, ya = 2, Wr = 1, $i = 2, ba = 4;
class wa {
  _node;
  _handler;
  constructor(t, e) {
    this._node = t, this._handler = e, document.addEventListener("selectionchange", () => {
      const r = this.read();
      r && this._handler(r[0], r[1]);
    }), document.addEventListener(
      "click",
      (r) => {
        const i = r.target;
        if (i.tagName === "IMG") {
          const o = parseInt(i.dataset.id), s = { id: o, pos: 0 }, a = { id: o, pos: Ct };
          this.paint(s, a);
        }
      },
      !0
    );
  }
  getBox(t) {
    return this._node.querySelector(`[data-id="${t}"]`).getBoundingClientRect();
  }
  paint(t, e) {
    if (!t)
      return;
    const r = window.getSelection();
    r.removeAllRanges();
    const i = document.createRange(), o = this._node.querySelector(`[data-id="${t.id}"]`);
    let s = o;
    e = e || t, e.id != t.id && (s = this._node.querySelector(`[data-id="${e.id}"]`)), t.pos === Ct ? i.setStart(o.parentNode, Jr(o) + 1) : i.setStart(o.firstChild || o, t.pos), e.pos === Ct ? i.setEnd(s.parentNode, Jr(s) + 1) : i.setEnd(s.firstChild || s, e.pos), r.addRange(i);
  }
  read() {
    const t = window.getSelection();
    if (!t.anchorNode || !this._node.contains(t.anchorNode))
      return null;
    const e = t.type === "Range", r = t.anchorNode, i = t.focusNode;
    let o = this._toInline(r, t.anchorOffset, !1), s = null;
    return e && typeof t.focusOffset == "number" && (s = this._toInline(i, t.focusOffset, !0)), r ? (s && (o.id === s.id ? s.pos < o.pos && ([o, s] = [s, o]) : o.target.compareDocumentPosition(s.target) & 10 && ([o, s] = [s, o])), [o, s]) : null;
  }
  _toInline(t, e, r) {
    if (!t.getAttribute || !t.getAttribute("data-id")) {
      const s = t.parentElement;
      s.getAttribute && s.getAttribute("data-id") ? t = s : t === this._node && t.childNodes.length ? t = t.childNodes[e] : t = t.firstChild;
    }
    let i = parseInt(t.getAttribute("data-id")), o = t;
    if (t.tagName !== "SPAN") {
      const s = t.childNodes;
      s.length ? (o = s[e], o && (e === 0 || !r) ? (o.tagName === "A" && o.firstElementChild instanceof HTMLElement && (o = o.firstElementChild), e = 0) : (o = s[e - 1], e = Ct), i = parseInt(o.dataset.id)) : e = 0;
    } else
      t.firstChild.nodeValue === "​" && (e = 0);
    return { id: i, pos: e, target: o };
  }
}
function Jr(n) {
  return Array.from(n.parentNode.childNodes).indexOf(n);
}
const pr = typeof navigator < "u" && navigator.platform.indexOf("Mac") > -1, to = 8, ka = 45, Rn = 13, Ca = 9, Sa = 27, Ea = 32, Ta = 37, Aa = 38, Ia = 39, La = 40, Da = 35, Fa = 36, Na = 33, Pa = 34, eo = 46, Oa = 65, no = 66, Ma = 67, ro = 73, Ra = 75, Ba = 80, io = 85, oo = 88, za = 89, Ha = 90, ve = pr ? 1024 : 512, Bn = 2048, Ua = pr ? 512 : 1024, qa = 4096, Ka = pr ? "⌘" : "Ctrl", Ga = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  BACKSPACE: to,
  INSERT: ka,
  ENTER: Rn,
  TAB: Ca,
  ESC: Sa,
  SPACE: Ea,
  LEFT: Ta,
  UP: Aa,
  RIGHT: Ia,
  DOWN: La,
  END: Da,
  HOME: Fa,
  PAGEUP: Na,
  PAGEDOWN: Pa,
  DEL: eo,
  A: Oa,
  B: no,
  C: Ma,
  I: ro,
  K: Ra,
  P: Ba,
  U: io,
  X: oo,
  Y: za,
  Z: Ha,
  CTRL: ve,
  SHIFT: Bn,
  META: Ua,
  ALT: qa,
  ctrlName: Ka
}, Symbol.toStringTag, { value: "Module" }));
class ja {
  _keys;
  _doc;
  constructor(t) {
    this._doc = t, this._keys = /* @__PURE__ */ new Map([
      [to, Xr(ar)],
      [eo, Xr(lr)],
      [Rn, Zr({ tag: 16395, props: {} })],
      [Rn + Bn, Zr({ tag: 32775 })],
      [ve + no, ze({ mode: Wt, props: { bold: !0 } })],
      [ve + ro, ze({ mode: Wt, props: { italic: !0 } })],
      [ve + io, ze({ mode: Wt, props: { underline: !0 } })],
      [
        ve + Bn + oo,
        ze({ mode: Wt, props: { strike: !0 } })
      ]
    ]);
  }
  add(t, e) {
    e ? this._keys.set(t, e) : this._keys.delete(t);
  }
  handler(t) {
    const e = t.which + (t.ctrlKey ? 512 : 0) + (t.metaKey ? 1024 : 0) + (t.shiftKey ? 2048 : 0) + (t.altKey ? 4096 : 0), r = this._keys.get(e);
    if (r && r(this._doc, t) !== !1) {
      t.preventDefault();
      return;
    }
    if (t.ctrlKey || t.metaKey)
      return;
    const i = t.key;
    i.length > 1 || t.altKey || (this._doc.exec(sr, i), t.preventDefault());
  }
}
function ze(n) {
  return (t) => (t.getCursor()[1] ? t.exec(cr, n) : t.exec(dn, { ...n, tag: 32771 }), !0);
}
function Xr(n) {
  return (t) => (t.exec(n, null), !0);
}
function Zr(n) {
  return (t) => (t.exec(dn, n), !0);
}
function so(n, t, e) {
  const r = [], i = [];
  return t.forEach((o) => {
    r.push(n(o, i, e));
  }), r.join("");
}
function ao(n, t, e) {
  switch (n.type) {
    case 32773: {
      const r = uo(n.props);
      return `<img src="${n.props.url}"${r ? ` style="${r}"` : ""}>`;
    }
    case 32775:
      return "<br>";
    case 40966:
      return t.push("</a>"), `<a href="${n.props.url || "#"}">`;
    case 40974:
      return t.push("</sup>"), "<sup>";
    case 40973:
      return t.push("</sub>"), "<sub>";
    case 24578: {
      const r = n.props.tag || "p";
      t.push(`</${r}>`);
      const i = Qe(n.props);
      return `<${r}${i ? ` style="${i}"` : ""}>`;
    }
    case 24586: {
      t.push("</li>");
      const r = Qe(n.props);
      return `<li${r ? ` style="${r}"` : ""}>`;
    }
    case 40968: {
      const r = Ze(n.props);
      return t.push("</span>"), `<span${r ? ` style="${r}"` : ""}>`;
    }
    case 24585:
      return t.push("</ol>"), "<ol>";
    case 24584:
      return t.push("</ul>"), "<ul>";
    case 8191:
      return t.pop();
    case 32771: {
      const r = Ze(n.props);
      return r ? `<span style="${r}">${n.text}</span>` : lo(n.text);
    }
    case 16396:
      return "<hr>";
    default:
      return console.log("Not supported node:", n), "";
  }
}
const Va = new RegExp("[ ]{2,}|>[ ]{1,}", "g");
function lo(n) {
  return n.replace(Va, (t) => t[0] === ">" ? ">" + "&nbsp;".repeat(t.length - 1) : "&nbsp;".repeat(t.length));
}
function co(n) {
  return lo(so(ao, n, null));
}
function Ze(n) {
  let t = "";
  return n && (n.bold && (t += "font-weight:bold;"), n.italic && (t += "font-style:italic;"), (n.underline || n.strike) && (t += `text-decoration:${n.underline ? "underline" : ""}${n.underline && n.strike ? " " : ""}${n.strike ? "line-through" : ""};`), n.color && (t += `color:${n.color};`), n.background && (t += `background:${n.background};`), n.fontSize && (t += `font-size:${n.fontSize};`), n.fontFamily && (t += `font-family:${n.fontFamily};`)), t;
}
function Qe(n) {
  let t = "";
  return n && n.align && (t += `text-align:${n.align};`), n && n.indent && (t += `margin-left:${n.indent}px;`), n && n.lineHeight && (t += `line-height:${n.lineHeight};`), t;
}
function uo(n) {
  let t = "";
  return n && n.width && (t += `width:${n.width}px;`), n && n.height && (t += `height:${n.height}px;`), t;
}
let fe;
function gr(n, t, e) {
  if (t == "paste") {
    const r = (e.clipboardData?.getData("text/plain") || "").replace(
      /\r/g,
      ""
    );
    if (r) {
      if (r != fe) {
        const i = [];
        if (r) {
          const o = r.split(`

`);
          o.forEach((s) => {
            o.length > 1 && i.push({ type: 24578, props: {} });
            const a = s.split(`
`);
            a.forEach((u, l) => {
              i.push({ type: 32771, props: {}, text: u }), l != a.length - 1 && i.push({ type: 32775, props: {} });
            }), o.length > 1 && i.push({ type: 8191, props: {} });
          });
        }
        n.getTape().copyArr = i;
      }
    } else {
      const i = e.clipboardData?.files;
      if (i) {
        const o = [...i].filter(
          (s) => s.type.indexOf("image") != -1
        );
        if (o.length) {
          const s = o.map((a) => {
            let u, l;
            const c = new Promise((d, h) => {
              u = d, l = h;
            }), f = new FileReader();
            return f.onloadend = () => u(f.result), f.onerror = () => l(), f.readAsDataURL(a), c;
          });
          return Promise.all(s).then(
            (a) => n.getTape().copyArr = a.map((u) => ({
              type: 32773,
              props: { url: u }
            }))
          ).finally(() => n.exec(Xe)), e.preventDefault();
        }
      }
    }
    n.exec(Xe);
  } else {
    t == "copy" ? n.exec(dr) : n.exec(fr);
    const r = [], i = [];
    n.getTape().copyArr.forEach((s) => i.push(ao(s, r))), e.clipboardData?.setData("text/html", i.join(""));
    const o = document.getSelection();
    fe = o ? o.toString() : "", e.clipboardData?.setData("text/plain", fe), fe = fe.replace(/\r/g, "");
  }
  e.preventDefault();
}
const Ya = {
  Roboto: !0,
  "Open Sans": !0,
  "PT Sans": !0,
  Arial: !0,
  Georgia: !0,
  Tahoma: !0,
  "Times New Roman": !0,
  Verdana: !0,
  Calibri: !0
}, Wa = {
  "12px": !0,
  "14px": !0,
  "16px": !0,
  "18px": !0,
  "20px": !0,
  "24px": !0,
  "28px": !0,
  "32px": !0,
  "36px": !0
};
let _r = 1;
function Ja() {
  return _r;
}
function Xa(n) {
  _r = n;
}
function Y() {
  return _r++;
}
function Za(n, t) {
  if (n) {
    debugger;
    throw t;
  }
}
class Qa {
  _pool;
  _order;
  _isDirty = -1;
  constructor(t) {
    this._pool = /* @__PURE__ */ new Map(), this._order = t;
  }
  getIndex(t) {
    let e = this._pool.get(t);
    return this.ensure(e) && (e = this._pool.get(t)), typeof e > "u" ? -1 : e;
  }
  setIndex(t, e) {
    this._pool.set(t, e);
  }
  deleteIndex(t) {
    for (let e = t.length - 1; e >= 0; e--)
      this._pool.delete(t[e]);
  }
  deleteIndexRange(t, e) {
    for (let r = t + e - 1; r >= t; r--)
      this._pool.delete(r);
  }
  ensure(t) {
    if (this._isDirty === -1 || t !== -1 && typeof t < "u" && this._isDirty > t)
      return !1;
    const e = this._order(), r = e.length;
    for (let i = this._isDirty; i < r; i++)
      this._pool.set(e[i].id, i);
    return this._isDirty = -1, !0;
  }
  setDirty(t) {
    (this._isDirty === -1 || t < this._isDirty) && (this._isDirty = t);
  }
}
const qe = (n) => n.type & 32768 && !(n.type & 8192), Yt = (n) => (n.type & 16384) > 0, Ke = {}, wt = () => ({
  id: Y(),
  type: 8191,
  props: Ke
});
let vr = class {
  _order;
  _pool;
  copyArr;
  constructor() {
    this.reset();
  }
  isEmpty() {
    return !this._order.length;
  }
  setDefault() {
    this.reset(), this.addBlock();
  }
  addBlock() {
    const t = { id: Y(), type: 32771, props: {}, text: "" };
    return this.addChunk(-1, { id: Y(), type: 24578, props: {} }), this.addChunk(-1, t), this.addChunk(-1, wt()), t;
  }
  reset() {
    this._order = [], this._pool = new Qa(() => this._order);
  }
  parse(t) {
    this.reset(), this._order = [...t], this._pool.setDirty(0);
  }
  copy(t, e) {
    if (this.copyArr = [], e) {
      let r = 0;
      const i = this._getCursorSet(t).map((l) => {
        const c = structuredClone(this._order[l.pos]);
        return !r && Yt(c) && (r = l.id), delete c.id, c;
      }), o = this._getCursorSet(e).find(
        (l) => Yt(this._order[l.pos])
      )?.id;
      this.copyArr = i.reverse(), r == o && (this.copyArr = this.copyArr.filter((l) => !Yt(l)));
      const s = this._order.findIndex((l) => l.id == t.id), a = this._order.findIndex((l) => l.id == e.id);
      for (let l = s; l <= a; l++) {
        const c = this._order[l], f = structuredClone(c);
        delete f.id, c.text && (l == s ? f.text = f.text.substring(
          t.pos,
          s == a ? e.pos : f.text.length
        ) : l == a && (f.text = f.text.substring(0, e.pos))), this.copyArr.push(f);
      }
      let u = 0;
      this.copyArr.forEach((l) => {
        l.type == 8191 ? u-- : qe(l) || u++;
      });
      for (let l = 0; l < u; l++)
        this.copyArr.push({ type: 8191, props: {} });
      if (this.copyArr[0].type == 24585 || this.copyArr[0].type == 24584) {
        const l = this.copyArr.length;
        for (let c = 0; c < l; c++) {
          const f = this.copyArr[c];
          if (!((f.type == 24584 || f.type == 24585) && this._getEndIndex(c, this.copyArr) == l - 1 - c)) {
            c > 1 && (this.copyArr = this.copyArr.slice(c - 1, l - (c - 1)));
            break;
          }
        }
      }
    }
  }
  paste(t) {
    if (!this.copyArr || !this.copyArr.length)
      return;
    const e = this._order.findIndex((a) => a.id == t.id), r = this._order[e];
    let i = this._getCursorSet(t).map((a) => this._order[a.pos]);
    const o = i.filter((a) => Yt(a));
    let s = [...this.copyArr].map((a) => ({ ...a, id: Y() }));
    return o[0].type == 24586 && (s[0].type == 24585 || s[0].type == 24584) && this._getEndIndex(0, s) == s.length - 1 && (s = s.slice(1, s.length - 1), i = i.splice(0, i.indexOf(o[0]) + 1)), s[0].type & 32768 && (i = i.filter((a) => !Yt(a))), this._paste(r, s, t, i, e);
  }
  _getPastePos(t, e, r, i) {
    let o = null;
    const s = e.pos == (r.text !== void 0 ? r.text.length : Ct);
    if (s || e.pos == 0) {
      for (let a = 0; a < t.length; a++)
        if (o = i + (a + 1) * (s ? 1 : -1), this._order[o].type != (s ? 8191 : t[a].type)) {
          o = null;
          break;
        }
      s && o && o++;
    }
    return o;
  }
  _paste(t, e, r, i, o) {
    const s = this._getPastePos(i, r, t, o);
    let a;
    s !== null ? (this._order.splice(s, 0, ...e), a = this._order.indexOf(e[e.length - 1])) : (e = [
      ...new Array(i.length).fill(void 0).map(() => ({ type: 8191, id: Y(), props: {} })),
      ...e,
      ...i.reverse().map((l) => {
        const c = structuredClone(l);
        return c.id = Y(), c;
      })
    ], (t.text && r.pos != 0 || t.type == 32773 && r.pos == Ct) && e.unshift({
      ...structuredClone(t),
      text: (t.text || "").substring(0, r.pos)
    }), a = o + e.length - 1, (t.text && r.pos != t.text.length || t.type == 32773 && r.pos == 0) && e.push({
      ...structuredClone(t),
      id: t.type == 32773 ? t.id : Y(),
      text: (t.text || "").substring(r.pos)
    }), this._order.indexOf(e[e.length - 1]), this._order.splice(o, 1, ...e));
    const u = this._order[this.getPrevIndex(
      a + 1,
      (l) => l.text !== void 0 || l.type == 32773
    )];
    return this._pool.setDirty(0), {
      id: u.id,
      pos: u.type == 32773 ? Ct : (u.text || "").length
    };
  }
  addChunkText(t, e, r) {
    const i = this._pool.getIndex(t), { index: o, pos: s } = this._ensureTextNode(i, e);
    return this._addChunkText(o, s, r);
  }
  ensureTextNode(t) {
    const e = this._pool.getIndex(t.id), { index: r, pos: i } = this._ensureTextNode(e, t.pos);
    return { id: this._order[r].id, pos: i };
  }
  _ensureTextNode(t, e) {
    let r = this._order[t];
    if (r.type !== 32771) {
      if (e === 0) {
        const i = this._order[t - 1];
        i.type !== 32771 ? this.addLeafChunk(t, 32771, "") : (e = i.text.length, t = t - 1);
      } else
        t = t + 1, this._order[t].type !== 32771 && this.addLeafChunk(t, 32771, ""), e = 0;
      r = this._order[t];
    }
    return { index: t, pos: e };
  }
  _addChunkText(t, e, r) {
    const i = this._order[t];
    return e < 0 && (e = i.text.length + 1 - e), Za(e > i.text.length, "invalid text position"), this._order[t] = {
      ...i,
      text: i.text.substring(0, e) + r + i.text.substring(e)
    }, { id: i.id, pos: e + r.length };
  }
  deleteChunkText(t, e, r) {
    const i = this._pool.getIndex(t), { index: o, pos: s } = this._ensureTextNode(i, e);
    return this._deleteChunkText(o, s, r);
  }
  _mergeAfterDelete(t, e, r) {
    if (e > 0) {
      const i = this._order[e], o = this._order[e + 1];
      this._canBeMerged(i, o) && (t.id == o.id && (t = { id: i.id, pos: i.text.length + t.pos }), this._order[e] = {
        ...i,
        text: i.text + o.text
      }, this._deleteChunk(e + 1, 1, 0), r && r.forEach((s) => {
        s.id === o.id && (s.id = i.id, s.pos = i.text.length + s.pos);
      }));
    }
    return t;
  }
  _canBeMerged(t, e) {
    if (t.type !== 32771 || e.type !== 32771)
      return !1;
    const r = Object.keys(t.props), i = Object.keys(e.props);
    return !(r.find((o) => e.props[o] !== t.props[o]) || i.find((o) => e.props[o] !== t.props[o]));
  }
  _deleteChunkText(t, e, r) {
    const i = this._order[t];
    e < 0 && i.type === 32771 && (e = i.text.length + 1 + e);
    let o = !1;
    const s = (u) => (!(u.type & 32768) && u.type !== 8191 && (o = !0), u.type & 32768 && !(u.type & 8192));
    let a = -1;
    if (r)
      if (e === 0) {
        const u = this.getPrevIndex(t, s);
        if (u >= 0) {
          const l = this._order[u];
          if (o) {
            const c = this.deleteRange(
              { id: l.id, pos: l.text ? l.text.length : 0 },
              { id: i.id, pos: 0 }
            );
            return i.text === "" && l.id !== i.id && (this.deleteChunk(i.id), a = u), this._mergeAfterDelete(c, u);
          }
          if (l.type === 32771)
            return i.text === "" && this._deleteChunk(t, 1, 0), this.deleteChunkText(l.id, -1, r);
          this._deleteChunk(u, 1, 0), a = u - 1;
        }
      } else {
        let u = i.text.substring(0, e);
        const l = [...new Intl.Segmenter().segment(u)].map(
          (c) => c.segment
        );
        return l.pop(), u = l.join(""), this._order[t] = {
          ...i,
          text: u + i.text.substring(e)
        }, { id: i.id, pos: u.length };
      }
    else if (e === i.text.length) {
      const u = this.getNextIndex(t, s);
      if (u >= 0) {
        const l = this._order[u];
        if (o)
          return this.deleteRange(
            { id: i.id, pos: i.text.length },
            { id: l.id, pos: 0 }
          );
        if (l.type === 32771)
          return i.text === "" && this._deleteChunk(t, 1, 0), this._mergeAfterDelete(
            this.deleteChunkText(l.id, 0, r),
            t - 1
          );
        this._deleteChunk(u, 1, 0), a = t;
      }
    } else {
      const u = i.text.substring(e), l = [...new Intl.Segmenter().segment(u)].map(
        (c) => c.segment
      );
      return l.shift(), this._order[t] = {
        ...i,
        text: i.text.substring(0, e) + l.join("")
      }, { id: i.id, pos: e };
    }
    return this._mergeAfterDelete({ id: i.id, pos: e }, a);
  }
  _tryToMerge(t, e) {
    const r = this._pool.getIndex(t);
    let i, o;
    if (e < 0 ? (i = r, o = this.getNextIndex(r, qe)) : (o = r, i = this.getPrevIndex(r, qe)), !i || !o)
      return;
    const s = this._order[i], a = this._order[o];
    if (s.type !== 32771 || a.type !== 32771)
      return;
    const u = this._getChunkSet(i), l = this._getChunkSet(o);
    if (u.length === l.length) {
      t:
        for (let c = 0; c < u.length; c++)
          if (u[c] !== l[c]) {
            for (let f = c; f < u.length; f++)
              if (u[c].type !== l[c].type || u[c].type & 16384)
                return;
            break t;
          }
      return this._order[i] = {
        ...s,
        text: s.text + a.text
      }, this._order.splice(i + 1, o - i), this._pool.setDirty(i + 1), { id: s.id, pos: s.text.length };
    }
  }
  _getChunk(t) {
    return this._order[this._pool.getIndex(t)];
  }
  _getEndIndex(t, e) {
    let r = t, i = 1;
    for (; i > 0; ) {
      r++;
      const o = (e || this._order)[r];
      o.type === 8191 && i--, o.type & 8192 && i++;
    }
    return r;
  }
  deleteChunk(t) {
    const e = this._pool.getIndex(t);
    if (e >= 0) {
      const r = (this._order[e].type & 8192 ? this._getEndIndex(e) - e : 0) + 1;
      this._deleteChunk(e, r, 0);
    }
  }
  _deleteChunk(t, e, r) {
    const i = this._order[t + e], o = this._order[t - 1];
    if (this._pool.deleteIndex(this._order.slice(t, t + e).map((s) => s.id)), this._order.splice(t, e), this._pool.setDirty(t), o && i && i.type === 8191 && o.type & 8192) {
      if (Wr & r) {
        const s = Y();
        return this._order.splice(t, 0, { id: s, type: 32771, text: "", props: {} }), { id: s, ind: t };
      } else if (this._order.length > 2)
        return this._deleteChunk(t - 1, 2, 0);
    }
    return { id: i.id, ind: t };
  }
  addLeafChunk(t, e, r) {
    const i = { id: Y(), text: r, type: e, props: Ke };
    return this._order.splice(t, 0, i), this._pool.setDirty(t), i;
  }
  addBlockChunk(t, e, r) {
    const i = { id: Y(), type: e, props: r }, o = wt();
    return this._order.splice(t, 0, i, o), this._pool.setDirty(t), i;
  }
  addChunk(t, e) {
    t === -1 ? (this._order.push(e), this._pool.setIndex(e.id, this._order.length - 1)) : (this._order.splice(t, 0, e), this._pool.setIndex(e.id, t), this._pool.setDirty(t));
  }
  nextIndex(t) {
    const e = this._pool.getIndex(t);
    return e >= 0 ? e + 1 : e;
  }
  prevIndex(t) {
    const e = this._pool.getIndex(t);
    return e >= 0 ? e - 1 : e;
  }
  forEach(t) {
    this._order.forEach(t);
  }
  getPrev(t, e) {
    return this._order[this.getNextIndex(t, e)];
  }
  getNext(t, e) {
    return this._order[this.getNextIndex(t, e)];
  }
  getPrevIndex(t, e) {
    for (; --t >= 0; ) {
      const r = this._order[t];
      if (e(r))
        return t;
    }
    return -1;
  }
  getNextIndex(t, e) {
    const r = this._order.length;
    for (; ++t < r; ) {
      const i = this._order[t];
      if (e(i))
        return t;
    }
    return -1;
  }
  _ensureCursor(t) {
    const e = this._order[t];
    let r = e.type;
    if (r & 32768 && !(r & 8192))
      return { id: e.id, pos: 0 };
    const i = this._order[t - 1];
    return r = i.type, r & 32768 && !(r & 8192) ? {
      id: i.id,
      pos: i.type === 32771 ? i.text.length : Ct
    } : { id: this.addLeafChunk(t, 32771, "").id, pos: 0 };
  }
  getIndex(t) {
    return this._pool.getIndex(t);
  }
  deleteRange(t, e) {
    if (t.id === e.id) {
      const r = this._pool.getIndex(t.id), i = this._order[r];
      if (i.type === 32771)
        return this._order[r] = {
          ...i,
          text: i.text.substring(0, t.pos) + i.text.substring(e.pos)
        }, t;
      {
        const o = this._deleteChunk(r, 1, Wr);
        return this._ensureCursor(o.ind);
      }
    } else {
      const r = this._getCursorSet(t), i = this._getCursorSet(e);
      return this._normalizeBaseLevel(r, i), t = this.ensureTextNode(t), e = this.ensureTextNode(e), this._extractAndMergePart(r, i, t, e);
    }
  }
  getChunk(t) {
    return this._order[this._pool.getIndex(t)];
  }
  getChunkAt(t) {
    return this._order[t];
  }
  _getBlockCursor(t) {
    let e = this._pool.getIndex(t), r = 0;
    for (; e >= 0; ) {
      const i = this._order[e];
      if (i.type & 16384 && r <= 0)
        return { id: i.id, pos: e };
      i.type & 8192 ? r-- : i.type === 8191 && r++, e--;
    }
    throw "block not find";
  }
  _collectChunkCursors(t, e) {
    const r = [];
    let i = 1;
    for (; i > 0; ) {
      t++;
      const o = this._order[t];
      o.type === 8191 && i--, o.type & 8192 && i++, o.type === e && r.push({ id: o.id, pos: t });
    }
    return r;
  }
  _getParentCursor(t) {
    let e = this._pool.getIndex(t), r = 0;
    for (; e >= 0; ) {
      e--;
      const i = this._order[e];
      if (i.type & 8192 ? r-- : i.type === 8191 && r++, r < 0)
        return { id: i.id, pos: e };
    }
    throw "parent not find";
  }
  _getCursorSet(t) {
    const e = [];
    let r = this._pool.getIndex(t.id), i = 0;
    for (; r >= 0; r--) {
      const o = this._order[r];
      o.type === 8191 ? i -= 1 : o.type & 8192 && (i += 1, i > 0 && (e.push({ id: o.id, pos: r }), i = 0));
    }
    return e;
  }
  getParent(t, e) {
    let r = this._pool.getIndex(t.id), i = 0;
    for (; r >= 0; r--) {
      const o = this._order[r];
      if (o.type === 8191)
        i -= 1;
      else if (o.type & 8192 && (i += 1, i > 0)) {
        if (e(o))
          return { id: o.id, pos: r };
        i = 0;
      }
    }
    return null;
  }
  _getChunkSet(t) {
    const e = [];
    let r = 0;
    for (; t >= 0; t--) {
      const i = this._order[t];
      i.type === 8191 ? r -= 1 : i.type & 8192 && (r += 1, r > 0 && (e.push(i), r = 0));
    }
    return e;
  }
  _normalizeBaseLevel(t, e) {
    for (; t.length && e.length && t[t.length - 1].id === e[e.length - 1].id; )
      e.pop(), t.pop();
  }
  _extractAndMergePart(t, e, r, i) {
    const o = this._pool.getIndex(r.id), s = this._pool.getIndex(i.id), a = this._order[o], u = this._order[s];
    let l = t.map((v) => this._order[v.pos]), c = e.map((v) => this._order[v.pos]);
    a.type === 32771 && r.pos !== a.text.length && (this._order[o] = {
      ...a,
      text: a.text.substring(0, r.pos)
    }), u.type === 32771 && i.pos !== 0 && (this._order[s] = {
      ...u,
      text: u.text.substring(i.pos)
    });
    let f = s - o - 1, d = o + 1, h = -1;
    for (let v = 0; v < c.length; v++)
      if (c[v].type & 16384) {
        h = v;
        break;
      }
    let g = -1;
    for (let v = 0; v < l.length; v++)
      if (l[v].type & 16384) {
        g = v;
        break;
      }
    if (h != -1) {
      const v = e[h].pos, w = this._getEndIndex(v);
      let x = [];
      for (let k = 0; k < g; k++)
        x.push(wt());
      for (let k = h - 1; k >= 0; k--)
        x.push(c[k]);
      const A = this._order.splice(s, w - s);
      x = x.concat(A), this._order.splice(o + 1, 0, ...x);
      const S = this._deleteEmptyBlocks(
        e[h].pos + x.length,
        s - v - 1
      );
      f -= S, c = c.slice(h + S), e = e.slice(h + S), l = l.slice(g), t = t.slice(g), this._pool.setDirty(o + 1), d += x.length;
    }
    const _ = [];
    for (let v = 0; v < l.length; v++)
      _.push(wt());
    for (let v = c.length - 1; v >= 0; v--)
      _.push(c[v]);
    return this._deleteSegment(d, f, _), this._mergeAfterDelete(r, o);
  }
  _deleteEmptyBlocks(t, e, r = 0) {
    const i = this._order[t], o = this._order[t + 1 + r * 2 + e];
    return o && o.type === 8191 && i && i.type & 16384 ? this._deleteEmptyBlocks(t - 1, e, r + 1) : (r && this._deleteSegment(t + 1, r * 2 + e), r + e);
  }
  _deleteSegment(t, e, r = []) {
    if (!e)
      return;
    const i = [];
    for (let o = 0; o < e; o++)
      i.push(this._order[o + t].id);
    this._pool.deleteIndex(i), this._order.splice(t, e, ...r), this._pool.setDirty(t);
  }
  getLength() {
    return this._order.length;
  }
  getProps(t, e, r, i) {
    let o = this._pool.getIndex(t.id);
    const s = this._order[o], a = {}, u = Object.assign({}, s.props);
    let l = r && r[s.type];
    l && (r = null, l(t, s));
    const c = this._getCursorSet(t);
    for (let f = 0; f < c.length; f++) {
      const d = this._order[c[f].pos];
      d.props && Object.keys(d.props).length && (d.type & 16384 ? Object.assign(a, d.props) : Object.assign(u, d.props));
      const h = r && r[d.type];
      h && (r = null, h(c[f], d));
    }
    if (e) {
      o++;
      const f = this._pool.getIndex(e.id);
      for (; o <= f; ) {
        const d = this._order[o];
        d.type !== 8191 && (d.type & 16384 ? Qr(a, d.props) : Qr(u, d.props)), o++;
      }
    }
    if (l = r && r[0], l && l(t, s), i) {
      if (i & Xi)
        return a;
      if (i & ir)
        return u;
    }
    return { ...a, ...u };
  }
  insertChunk(t, e, r, i) {
    const { index: o, pos: s } = this._ensureTextNode(
      this._pool.getIndex(t.id),
      t.pos
    );
    if (e & 16384)
      return this._insertBlockChunk(
        {
          id: this._order[o].id,
          pos: s
        },
        e,
        r
      );
    const a = [], u = this._newTag(e, r, a), l = a.length > 1 || i & $i, c = this._splitText(o, s, !l, a);
    this._order.splice(o + 1, 0, ...a), this._pool.setDirty(o + 1);
    const f = l ? u : c;
    return Mn.has(e) && this._cleanFromNested(o, o + a.length), { id: f, pos: 0 };
  }
  insertChunkNext(t, e, r) {
    const i = this._pool.getIndex(t.id), o = this._getEndIndex(i), s = [], a = this._newTag(e, r, s);
    return this._order.splice(o + 1, 0, ...s), this._pool.setDirty(o + 1), { id: a, pos: 0 };
  }
  _isEndOfBlock(t, e) {
    let r = this._order[t];
    if (r.type === 32771) {
      if (e !== r.text.length)
        return 0;
      t++;
    }
    for (; r = this._order[t], r; ) {
      if (r.type & 16384)
        return t;
      if (r.type !== 8191)
        return 0;
      t++;
    }
    return -1;
  }
  _insertBlockChunk(t, e, r) {
    const i = this._pool.getIndex(t.id), o = this._isEndOfBlock(i, t.pos), s = this._getCursorSet(t);
    let a = [], u = null, l = !0;
    const c = Ji.get(e);
    let f = s.length, d = null;
    for (let v = 0; v < f; v++) {
      const w = this._order[s[v].pos];
      if (w.type & 16384) {
        if (c && c.includes(w.type)) {
          f = v, l = d != e;
          break;
        }
        l = w.type !== e;
      }
      a.push(wt()), d = w.type;
    }
    l && (r || (r = {}), u = this._newTag(e, r, a));
    const h = i + 1 + a.length;
    for (let v = f - 1; v >= 0; v--) {
      const w = this._order[s[v].pos];
      a.push({ id: Y(), type: w.type, props: o ? Ke : w.props });
    }
    let g, _ = 0;
    return o ? (_ = f - 1, a = a.slice(0, a.length - _), g = Y(), a.push({ id: g, type: 32771, text: "", props: Ke })) : g = this._splitText(i, t.pos, !l, a), this._order.splice(i + 1, _, ...a), this._pool.setDirty(i + 1), o || this._deleteEmptyBlocks(h, 0), { id: u || g, pos: 0 };
  }
  _splitText(t, e, r, i) {
    const o = this._order[t], s = o.text.length !== e || e === 0;
    let a = 0;
    return s && (this._order[t] = {
      ...o,
      text: o.text.substring(0, e)
    }), (s || r) && (a = Y(), i.push({
      id: a,
      type: o.type,
      text: o.text.substring(e),
      props: { ...o.props }
    })), a;
  }
  _splitTextAt(t, e, r) {
    const i = [], o = this._splitText(t, e, r, i);
    return i.length && (this._order.splice(t + 1, 0, ...i), this._pool.setDirty(t + 1)), o;
  }
  _newTag(t, e, r) {
    if (t & 8192) {
      const o = Y();
      return r.push(
        { id: Y(), type: t, props: e },
        { id: o, type: 32771, text: "", props: {} },
        wt()
      ), o;
    }
    const i = { id: Y(), type: t, props: e };
    return t === 32771 && (i.text = ""), r.push(i), i.id;
  }
  unwrapRange(t, e, r) {
    const i = this._getCursorSet(t);
    for (let o = 0; o < i.length; o++) {
      const s = i[o].pos;
      if (this._order[s].type === r) {
        const a = this._getEndTag(s), u = e ? [e] : [];
        this._order.splice(a, 1), this._mergeAfterDelete(t, a - 1, u), this._order.splice(s, 1), t = this._mergeAfterDelete(t, s - 1, u), this._pool.setDirty(s);
        break;
      }
    }
    return [t, e];
  }
  _getEndTag(t) {
    let e = 0;
    for (let r = t + 1; r < this._order.length; r++) {
      const i = this._order[r];
      if (i.type === 8191 && !e)
        return r;
      i.type === 8191 ? e-- : i.type & 8192 && e++;
    }
    return -1;
  }
  wrapNode(t, e, r) {
    const i = this._pool.getIndex(t.id);
    return this._order.splice(i + 1, 0, wt()), this._order.splice(i, 0, { id: Y(), type: e, props: r }), this._pool.setDirty(i), t;
  }
  wrapRange(t, e, r, i) {
    const o = this._ensureTextNode(
      this._pool.getIndex(t.id),
      t.pos
    );
    let s = o.index;
    t = { id: this._order[s].id, pos: o.pos };
    const a = this._ensureTextNode(
      this._pool.getIndex(e.id),
      e.pos
    );
    let u = a.index;
    e = { id: this._order[u].id, pos: a.pos }, this._splitTextAt(u, e.pos, !1);
    const l = this._splitTextAt(s, t.pos, !1);
    s += l ? 1 : 0, u += (l ? 1 : 0) + 1;
    const c = this._order[s], f = this._order[u - 1];
    if (t.id === e.id)
      this._wrapRange(s, u, r, i);
    else {
      let d = this._getCursorSet(t), h = this._getCursorSet(e);
      if (this._normalizeBaseLevel(d, h), !d.length && !h.length)
        this._wrapRange(s, u, r, i);
      else {
        d = this._topInlineLevel(d), h = this._topInlineLevel(h);
        const g = this._formSplit(d, d), _ = this._formSplit(h, h);
        this._injectBlock(u, _), this._injectBlock(s, g), s += d.length, u += d.length * 2 + h.length, this._wrapOneByOne(s, u, r, i);
      }
    }
    return [
      { id: c.id, pos: 0 },
      { id: f.id, pos: f.text.length }
    ];
  }
  toArray() {
    return [...this._order];
  }
  _wrapRange(t, e, r, i) {
    this._order.splice(t, 0, {
      id: Y(),
      type: r,
      props: i
    }), this._order.splice(e + 1, 0, wt()), this._cleanFromNested(t, e + 2), this._pool.setDirty(t);
  }
  _formSplit(t, e) {
    const r = [];
    for (let i = t.length - 1; i >= 0; i--)
      r.push(wt());
    for (let i = e.length - 1; i >= 0; i--) {
      const o = this._order[e[i].pos];
      r.push({ id: o.id, type: o.type, props: { ...o.props } });
    }
    return r;
  }
  _injectBlock(t, e) {
    this._order.splice(t, 0, ...e), this._pool.setDirty(t);
  }
  _wrapOneByOne(t, e, r, i) {
    let o = 0, s = 2;
    for (this._order.splice(e, 0, wt()), e -= 1; e > t; ) {
      const a = this._order[e];
      a.type === 8191 ? (o++, o === 0 && (this._order.splice(e, 0, wt()), s++)) : a.type & 8192 && (o--, o === -1 && (this._order.splice(e + 1, 0, { id: Y(), type: r, props: i }), s++)), e--;
    }
    this._order.splice(t, 0, { id: Y(), type: r, props: i }), this._cleanFromNested(t, e + s);
  }
  _cleanFromNested(t, e) {
    const r = this._getChunkSet(t - 1).reverse(), i = r.map((o) => o.type);
    for (let o = t; o < e; o++) {
      const s = this._order[o], a = Mn.get(s.type);
      if (a) {
        const u = i.findIndex((l) => a.has(l));
        if (u !== -1) {
          const l = r.length - u, c = this._getEndIndex(o) + l;
          for (let f = r.length - 1; f >= u; f--)
            this._order.splice(o, 0, wt());
          for (let f = u; f < r.length; f++)
            this._order.splice(c + l, 0, { ...r[f], id: Y() });
          o -= 1, e += l * 2;
          continue;
        }
      }
      s.type & 8192 && (r.push(s), i.push(s.type)), s.type === 8191 && (r.pop(), i.pop());
    }
    return !0;
  }
  _topInlineLevel(t) {
    const e = t.length;
    for (let r = 0; r < e; r++)
      if (this._order[t[r].pos].type & 16384)
        return t.slice(0, r);
    return t;
  }
  _setChunkProperty(t, e, r) {
    const i = this._pool.getIndex(t.id);
    this._setPropertyRange(i, i, () => !0, e, r);
  }
  _setBlockProperty(t, e, r, i) {
    const o = this.getPrevIndex(this._pool.getIndex(t.id), Yt);
    let s = o;
    e && e.id !== t.id && (s = this.getPrevIndex(this._pool.getIndex(e.id), Yt)), this._setPropertyRange(o, s, (a) => (a.type & 16384) > 0, r, i);
  }
  findChunk(t) {
    for (let e = 0; e < this._order.length; e++) {
      const r = this._order[e];
      if (t(r))
        return { id: r.id, pos: e };
    }
    return null;
  }
  patchChunk(t, e) {
    const r = this._pool.getIndex(t), i = this._order[r];
    if (i)
      for (const o in e)
        e[o] === null ? delete i.props[o] : i.props[o] = e[o];
    this._order[r] = { ...i }, this._pool.setDirty(r);
  }
  _setPropertyRange(t, e, r, i, o) {
    const s = o === Yr ? [] : Object.keys(i);
    for (let a = t; a <= e; a++) {
      const u = this._order[a];
      if (r(u)) {
        let l;
        if (o === Yr)
          l = { ...i };
        else {
          l = u.props ? { ...u.props } : {};
          for (let c = 0; c < s.length; c++) {
            const f = s[c];
            i[f] === null ? delete l[f] : l[f] = i[f];
          }
        }
        this._order[a] = { ...u, props: l };
      }
    }
  }
  _setProperty(t, e, r, i) {
    let o = t.id, s = t.pos, a, u = 0, l = this._pool.getIndex(t.id), c;
    if (!e)
      c = l;
    else {
      a = e.id, u = e.pos, c = this._pool.getIndex(e.id);
      const d = this._order[c];
      d.type === 32771 && e.pos < d.text.length && (e.pos === 0 ? c-- : (this._breakNode(d, c, e.pos), u = e.pos));
      const h = this._order[l];
      if (h.type === 32771 && t.pos > 0)
        if (t.pos === h.text.length)
          l++;
        else {
          const g = this._breakNode(h, l, t.pos);
          o = g.id, s = 0, h.id === d.id && (a = g.id, u -= t.pos), l++, c++;
        }
    }
    this._setPropertyRange(l, c, (d) => d.type === 32771, r, i);
    const f = a ? this._mergeAfterDelete({ id: a, pos: u }, c) : null;
    return f || this._mergeAfterDelete({ id: o, pos: s }, l), [this._mergeAfterDelete(
      { id: o, pos: s },
      l - 1,
      f ? [f] : void 0
    ), f];
  }
  _breakNode(t, e, r) {
    this._order[e] = {
      ...t,
      text: t.text.slice(0, r)
    };
    const i = Y(), o = {
      ...t,
      id: i,
      type: t.type,
      props: { ...t.props },
      text: t.text.slice(r)
    };
    return this._order.splice(e + 1, 0, o), this._pool.setIndex(i, e + 1), this._pool.setDirty(e + 1), o;
  }
  _isEmptyBlock(t) {
    const e = this._pool.getIndex(t.id), r = this._getEndIndex(e);
    for (let i = e; i < r; i++) {
      const o = this._order[i];
      if (o.type === 32771 && o.text.length > 0)
        return !1;
    }
    return !0;
  }
};
function Qr(n, t) {
  Object.keys(n).forEach((e) => {
    t[e] !== n[e] && (n[e] = "");
  });
}
const $a = 1, mn = 2, He = {};
function fo(n, t, e) {
  n = n.replace(/[\n\t ]+/g, " ");
  const r = (t ? t.document : document).createElement("div");
  r.innerHTML = n;
  const i = new vr();
  return ho(r, i, { block: {}, text: {} }, { inBlock: 0, onlyBlocksInside: !0 }, e), i;
}
function ho(n, t, e, r, i) {
  const o = n.childNodes;
  for (let s = 0; s < o.length; s++)
    tl(
      o[s],
      t,
      e,
      { ...r, i: s, last: o.length - 1 },
      i
    );
}
function tl(n, t, e, r, i) {
  const o = e.block, s = e.text, { inBlock: a, i: u, last: l, onlyBlocksInside: c } = r;
  if (n.nodeType === n.TEXT_NODE) {
    const v = el(n, a === 0 || a === mn && u === 0, a === 0 || a === mn && u === l);
    a === 0 ? v && v != " " && (t.addChunk(-1, { id: Y(), type: 24578, props: { tag: "p" } }), t.addChunk(-1, { type: 32771, id: Y(), text: v, props: He }), t.addChunk(-1, { id: Y(), type: 8191, props: He })) : c || t.addChunk(-1, { type: 32771, id: Y(), text: v, props: { ...s } });
    return;
  }
  const f = n.nodeName;
  if (f === "BR") {
    t.addChunk(-1, { type: 32775, id: Y(), props: {} });
    return;
  }
  let d = -1;
  const h = { ...s }, g = { ...o }, _ = {};
  switch (nl(n, h, g, i), f) {
    case "H1":
      d = 24578, g.tag = "h1";
      break;
    case "H2":
      d = 24578, g.tag = "h2";
      break;
    case "H3":
      d = 24578, g.tag = "h3";
      break;
    case "H4":
      d = 24578, g.tag = "h4";
      break;
    case "H5":
      d = 24578, g.tag = "h5";
      break;
    case "H6":
      d = 24578, g.tag = "h6";
      break;
    case "BLOCKQUOTE":
      d = 24578, g.tag = "blockquote";
      break;
    case "B":
    case "STRONG":
      h.bold = !0;
      break;
    case "I":
    case "EM":
      h.italic = !0;
      break;
    case "U":
      h.underline = !0;
      break;
    case "STRIKE":
    case "S":
      h.strike = !0;
      break;
    case "A":
      _.url = n.getAttribute("href"), d = 40966;
      break;
    case "SUB":
      d = 40973;
      break;
    case "SUP":
      d = 40974;
      break;
    case "IMG":
      _.url = n.getAttribute("src"), d = 32773;
      break;
    case "HR":
      d = 16396;
      break;
    case "P":
      d = 24578, g.tag = "p";
      break;
    case "UL":
      d = 24584;
      break;
    case "OL":
      d = 24585;
      break;
    case "LI":
      d = 24586;
      break;
  }
  if (d != -1 && t.addChunk(-1, {
    id: Y(),
    type: d,
    props: { ..._, ...g }
  }), d === -1 || d & 8192) {
    if (g.tag && delete g.tag, n.childNodes.length === 0 && d & 16384)
      t.addChunk(-1, {
        type: 32771,
        id: Y(),
        props: He,
        text: ""
      });
    else {
      const v = d == 24585 || d == 24584, w = d !== -1 && d & 16384 ? mn : $a;
      ho(n, t, { block: g, text: h }, { inBlock: w, onlyBlocksInside: v }, i);
    }
    d !== -1 && t.addChunk(-1, { id: Y(), type: 8191, props: He });
  }
}
function el(n, t, e) {
  let r = n.textContent.replace(/[\n\t ]{2,}/, " ");
  return t && r[0] === " " && (r = r.substring(1)), e && r[r.length - 1] === " " && (r = r.substring(0, r.length - 1)), r.replace(/\xA0/g, " ");
}
function nl(n, t, e, r) {
  const {
    fontSize: i,
    fontWeight: o,
    textAlign: s,
    fontFamily: a,
    color: u,
    background: l,
    textDecoration: c,
    fontStyle: f,
    marginLeft: d,
    lineHeight: h,
    width: g,
    height: _
  } = n.style, v = r?.defaultFontSize || "14px", w = r?.defaultFontFamily || "Arial";
  let x = !1;
  if (i && (t.fontSize = Wa[i] ? i : v, x = !0), o && (t.bold = o === "bold" || parseInt(o, 10) >= 600, x = !0), a) {
    const A = a.split(",").map((S) => S.trim().replace(/^["']|["']$/g, "")).find((S) => Ya[S]) || w;
    t.fontFamily = A.includes(" ") ? `'${A}'` : A, x = !0;
  }
  return u && (t.color = u, x = !0), l && (t.background = l, x = !0), c && (t.strike = c.indexOf("line-through") !== -1, t.underline = c.indexOf("underline") !== -1, x = !0), f && (t.italic = f === "italic", x = !0), s && (e.align = s, x = !0), d && (e.indent = parseInt(d), x = !0), h && (e.lineHeight = h, x = !0), g && (e.width = parseInt(g), x = !0), _ && (e.height = parseInt(_), x = !0), x;
}
function $r(n, t, e) {
  return t.wrapNode(e, 24586, {});
}
function rl(n, t, e) {
  const r = t.getIndex(e.id);
  let i = t.getNext(r, qe);
  return i || (i = t.addBlock()), { id: i.id, pos: 0 };
}
const il = /* @__PURE__ */ new Map([
  [24584, $r],
  [24585, $r],
  [16396, rl]
]);
let ti = class {
  _handlers;
  constructor() {
    this._handlers = [];
  }
  add(t) {
    this._handlers.push(t);
  }
  call(t, e, r) {
    let i = !0;
    for (let o = 0; o < this._handlers.length; o++)
      this._handlers[o](t, e, r) === !1 && (i = !1);
    return i;
  }
};
class ol {
  plugins;
  _start;
  _end;
  _tape;
  constructor(t) {
    t ? t === !0 ? this.reset(!0) : (this._tape = t, this.resetCursor()) : this.reset(), this.plugins = {
      action: new ti(),
      change: new ti()
    };
  }
  reset(t) {
    this._tape = new vr(), t || (this._tape.addBlockChunk(0, 24578, {}), this._tape.addLeafChunk(1, 32771, "")), this.resetCursor();
  }
  resetCursor() {
    const t = this._tape.getNext(-1, (e) => e.type === 32771);
    t && (this._start = { id: t.id, pos: 0 }, this._end = null);
  }
  getTape() {
    return this._tape;
  }
  setCursor(t, e, r) {
    e = e && (e.id !== t.id || e.pos !== t.pos) ? e : null, r && ([t, e] = this.normalizeSelection(t, e)), this._start = t, this._end = e;
  }
  normalizeSelection(t, e) {
    if (e) {
      const r = (s) => s.type === 32771 || s.type === 32773, i = this.getTape(), o = i.getChunk(t.id);
      if (t.pos == (o.text !== void 0 ? o.text.length : Ct) && (o.type === 32773 || o.text)) {
        const s = i.getChunkAt(
          i.getNextIndex(i.getIndex(t.id), r)
        );
        if (s.id === e.id && e.pos === 0)
          return [t, null];
        t = {
          id: s.id,
          pos: 0
        };
      }
      if (e.pos === 0) {
        const s = i.getChunk(e.id);
        if (s.type === 32773 || s.text) {
          const a = i.getChunkAt(
            i.getPrevIndex(i.getIndex(e.id), r)
          );
          e = {
            id: a.id,
            pos: a.text !== void 0 ? a.text.length : Ct
          };
        }
      }
    }
    return [t, e || null];
  }
  getCursor() {
    return [this._start, this._end];
  }
  exec(t, e) {
    if (this.plugins.action.call(this, t, e)) {
      switch (t) {
        case sr: {
          this._deleteSelection(), this.doInsert(this._start, e);
          break;
        }
        case ar: {
          if (!this._deleteSelection()) {
            const { id: r, pos: i } = this._start, o = this._tape.deleteChunkText(r, i, !0);
            this.setCursor(o);
          }
          break;
        }
        case lr: {
          if (!this._deleteSelection()) {
            const { id: r, pos: i } = this._start, o = this._tape.deleteChunkText(r, i, !1);
            this.setCursor(o);
          }
          break;
        }
        case dr: {
          this._tape.copy(this._start, this._end);
          break;
        }
        case fr: {
          this._tape.copy(this._start, this._end), this._deleteSelection();
          break;
        }
        case Xe: {
          this._deleteSelection();
          const r = this._tape.paste(this._start);
          r && this.setCursor(r);
          break;
        }
        case dn: {
          this._deleteSelection();
          let { tag: r, props: i } = e;
          i = i || {};
          const { mode: o } = e;
          let s = this._start, a = 0;
          if (r === 16395) {
            const u = this._tape._getBlockCursor(s.id), l = this._tape.getChunkAt(u.pos);
            if (l.type === 24586 && this._tape._isEmptyBlock(l)) {
              const c = this._tape._getParentCursor(l.id), f = this._tape._collectChunkCursors(c.pos, 24586);
              r = 0, f.length === 1 ? (s = this._tape.insertChunkNext(c, 24578, {}), this._tape.deleteChunk(c.id)) : f[f.length - 1].id === l.id ? (s = this._tape.insertChunkNext(c, 24578, {}), this._tape.deleteChunk(l.id)) : r = l.type;
            } else
              r = l.type;
          } else if (r === 32771) {
            if (o === Wt || o === xa) {
              const u = this._tape.getChunk(s.id);
              if (u.type === 32771 && u.text === "") {
                this.doSetProperty(this._start, null, { props: i, mode: o });
                return;
              }
              const l = this._tape.getProps(
                s,
                null,
                null,
                ir
              );
              if (o === Wt)
                for (const h in i)
                  l[h] ? delete l[h] : l[h] = i[h];
              else
                Object.assign(l, i);
              i = l;
              const c = this._tape.getIndex(s.id), f = this._tape.getChunkAt(c + 1);
              if (u.type === 32771 && u.text.length === s.pos && f.type & 32768 && this._tape._canBeMerged({ id: 1, type: 32771, props: i }, f)) {
                this.setCursor({ id: f.id, pos: 0 });
                return;
              }
              const d = this._tape.getChunkAt(c - 1);
              if (s.pos === 0 && d.type & 32768 && this._tape._canBeMerged({ id: 1, type: 32771, props: i }, d)) {
                this.setCursor({
                  id: d.id,
                  pos: d.text.length
                });
                return;
              }
            }
            a = a | $i;
          }
          if (r) {
            s = this._tape.insertChunk(s, r, i, a);
            const u = il.get(r);
            u && (s = u(this, this._tape, s));
          }
          this.setCursor(s);
          break;
        }
        case Zi: {
          const { tag: r, props: i = {}, mode: o = 0 } = e;
          if (!this._end)
            throw "no end cursor";
          const [s, a] = this._tape.wrapRange(
            this._start,
            this._end,
            r,
            i
          ), u = o & ba;
          this.setCursor(u ? a : s, u ? null : a);
          break;
        }
        case Qi: {
          const { tag: r } = e, [i, o] = this._tape.unwrapRange(
            this._start,
            this._end,
            r
          );
          this.setCursor(i, o);
          break;
        }
        case ur: {
          const { id: r, props: i } = e;
          this.getTape().patchChunk(r, i);
          break;
        }
        case cr: {
          this.doSetProperty(this._start, this._end, e);
          break;
        }
        case Je: {
          const { data: r, reset: i } = e;
          this.getTape().parse(r), i && this.resetCursor();
          break;
        }
      }
      this.plugins.change.call(this);
    }
  }
  doSetProperty(t, e, r) {
    const { target: i, mode: o, cursor: s } = r;
    let a = r.props;
    if (o === Wt) {
      const u = this.getTape().getProps(t, null);
      a = { ...a };
      for (const l in a)
        u[l] && (a[l] = null);
    }
    i === ma ? this.getTape()._setBlockProperty(t, e, a, o) : i === ya || !e ? this.getTape()._setChunkProperty(s || t, a, o) : ([t, e] = this.getTape()._setProperty(t, e, a, o), this.setCursor(t, e));
  }
  doInsert(t, e) {
    const { id: r, pos: i } = t;
    t = this._tape.addChunkText(r, i, e), this.setCursor(t);
  }
  setValue(t, e, r) {
    e = e || fo;
    const i = e(t, null, r);
    i.isEmpty() && i.setDefault(), this.exec(Je, { data: i.toArray(), reset: !0 });
  }
  getValue(t) {
    return t = t || co, t(this.getTape());
  }
  _deleteSelection() {
    if (this._end) {
      const t = this._tape.deleteRange(this._start, this._end);
      return this.setCursor(t), !0;
    }
    return !1;
  }
}
function sl(n, t, e) {
  switch (n.type) {
    case 40968:
    case 40966:
    case 32773:
      return "";
    case 32775:
      return `
`;
    case 24586:
      return e.secondLi ? `
- ` : (e.secondLi = !0, "- ");
    case 32771:
      return n.text;
    default:
      if (n.type & 16384)
        if (e.secondLi = !1, e.firstBlock)
          e.firstBlock = !1;
        else
          return `

`;
      return "";
  }
}
function al(n) {
  return so(sl, n, { firstBlock: !0 });
}
function ll(n) {
  const t = new vr();
  return ul(t, n.split(`
`)), t;
}
const cl = {}, re = () => ({ id: Y(), type: 8191, props: cl });
function ul(n, t) {
  t.length || n.addChunk(-1, { type: 32771, id: Y(), text: "", props: {} });
  let e = 0, r = !1;
  t.forEach((i) => {
    if (!i.trim()) {
      e === 1 && (n.addChunk(-1, re()), r && (n.addChunk(-1, re()), r = !1), e = 0);
      return;
    }
    e === 0 ? (i.startsWith("- ") ? (n.addChunk(-1, { id: Y(), type: 24584, props: {} }), n.addChunk(-1, { id: Y(), type: 24586, props: {} }), i = i.substring(2), r = !0) : n.addChunk(-1, { id: Y(), type: 24578, props: {} }), e = 1) : e === 1 && (r && i.startsWith("- ") ? (n.addChunk(-1, re()), n.addChunk(-1, { id: Y(), type: 24586, props: {} }), i = i.substring(2)) : n.addChunk(-1, { type: 32775, id: Y(), props: {} })), n.addChunk(-1, { type: 32771, id: Y(), text: i, props: {} });
  }), e && (n.addChunk(-1, re()), r && n.addChunk(-1, re())), n.isEmpty() && (n.addChunk(-1, { id: Y(), type: 24578, props: {} }), n.addChunk(-1, { type: 32771, id: Y(), text: "", props: {} }), n.addChunk(-1, re()));
}
class dl {
  _state;
  _create;
  _update;
  constructor(t, e) {
    this._state = [], this._create = t, this._update = e;
  }
  render(t, e) {
    const r = this._state, i = r.length - 1, o = e.toArray(), s = o.length - 1;
    let a = t;
    t = t.firstChild;
    for (let u = 0, l = 0; u < i || l < s; ) {
      const c = r[u], f = o[l];
      if (!f || f.type === 8191 && c && c.type !== 8191)
        u = this._removeTillEnd(a, t, r, u);
      else if (!c || c.type === 8191 && f && f.type !== 8191)
        l = this._addTillEnd(a, t, o, l);
      else {
        if (c.type === 8191)
          t = a.nextSibling, a = a.parentNode;
        else if (f !== c && (t = this._updateDom(a, t, f, c)), f.type & 8192)
          c.type & 8192 ? (a = t, t = t.firstChild) : (l = this._addTillEnd(t, t.firstChild, o, l + 1), t = t.nextSibling);
        else {
          if (c.type & 8192) {
            let d = 1;
            for (; d > 0; ) {
              const h = r[u + 1].type;
              h & 8192 ? d++ : h === 8191 && d--, u++;
            }
          }
          t = t.nextSibling;
        }
        l++, u++;
      }
    }
    this._state = o;
  }
  _removeTillEnd(t, e, r, i) {
    let o = 1;
    for (; o; ) {
      const s = r[i];
      if (!s)
        return NaN;
      if (s.type === 8191)
        o--;
      else {
        if (o === 1 && e) {
          const a = e.nextSibling;
          t.removeChild(e), e = a;
        }
        s.type & 8192 && o++;
      }
      i++;
    }
    return i - 1;
  }
  _addTillEnd(t, e, r, i) {
    let o = 1;
    for (; o; ) {
      const s = r[i];
      if (!s)
        break;
      if (s.type === 8191)
        t = t.parentNode, o--;
      else {
        const a = this._addToDom(t, s, -1);
        s.type & 8192 && (o++, t = a);
      }
      i++;
    }
    return i - 1;
  }
  _addToDom(t, e, r) {
    const i = t.childNodes[r], o = this._create(e);
    return i ? t.insertBefore(o, i) : t.appendChild(o), o;
  }
  _removeFromDom(t, e) {
    t.removeChild(t.childNodes[e]);
  }
  _updateDom(t, e, r, i) {
    if (!this._update(e, r, i)) {
      const o = this._create(r);
      return this._replaceNode(
        t,
        e,
        o,
        (r.type & 8192) > 0 && (i.type & 8192) > 0
      ), o;
    }
    return e;
  }
  _replaceNode(t, e, r, i) {
    if (e) {
      if (t.insertBefore(r, e), i) {
        const o = e.childNodes.length;
        for (let s = 0; s < o; s++)
          r.appendChild(e.childNodes[0]);
      }
      t.removeChild(e);
    } else
      t.appendChild(r);
  }
}
function fl(n, t) {
  const e = (t || window).document, { type: r, props: i, id: o, text: s } = n;
  let a;
  switch (r) {
    case 24578:
      a = e.createElement(i.tag || "p");
      break;
    case 24585:
      a = e.createElement("ol");
      break;
    case 24584:
      a = e.createElement("ul");
      break;
    case 16396:
      a = e.createElement("hr");
      break;
    case 24586:
      a = e.createElement("li");
      break;
    case 32775:
      a = e.createElement("br");
      break;
    case 32773: {
      a = e.createElement("img"), a.setAttribute("src", go(n));
      const u = uo(i);
      u && a.setAttribute("style", u);
      break;
    }
    case 40966:
      a = e.createElement("a"), a.setAttribute("href", po(n));
      break;
    case 40974:
      a = e.createElement("sup");
      break;
    case 40973:
      a = e.createElement("sub");
      break;
    default:
      a = e.createElement("span");
  }
  if (a.setAttribute("data-id", o.toString()), r === 32771) {
    a.appendChild(e.createTextNode(s || "​"));
    const u = Ze(i);
    u && a.setAttribute("style", u);
  } else if (r & 16384) {
    const u = Qe(i);
    u && a.setAttribute("style", u);
  }
  return a;
}
function hl(n, t, e) {
  if (t.type != e.type)
    return !1;
  if (t.id !== e.id && n.setAttribute("data-id", t.id.toString()), t.type === 32771) {
    if (t.text !== e.text && (n.firstChild.nodeValue = t.text || "​"), t.props !== e.props) {
      const r = Ze(t.props);
      r ? n.setAttribute("style", r) : n.hasAttribute("style") && n.removeAttribute("style");
    }
  } else {
    if (t.props !== e.props) {
      if (t.props.tag && e.props.tag && t.props.tag != e.props.tag)
        return !1;
      const r = Qe(t.props);
      r ? n.setAttribute("style", r) : n.hasAttribute("style") && n.removeAttribute("style");
    }
    if (t.type === 40966 && n.setAttribute("href", po(t)), t.type === 32773) {
      n.setAttribute("src", go(t));
      let r = "";
      t.props.width && (r += `width:${t.props.width}px;`), t.props.height && (r += `height:${t.props.height}px;`), r ? n.setAttribute("style", r) : n.removeAttribute("style");
    }
  }
  return !0;
}
function po(n) {
  return n.props.url || "#";
}
function go(n) {
  return n.props.url || "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
}
const _o = hr(), vo = hr();
class pl {
  _history;
  _pointer;
  _skip;
  constructor() {
    this._skip = !1, this.reset();
  }
  undo(t) {
    if (this._pointer > 0) {
      const { order: e, left: r, right: i, seed: o } = this._history[this._pointer - 1];
      this.skip(() => {
        t.setCursor(r, i), Xa(o), t.exec(Je, { data: e }), this._pointer--;
      });
    }
  }
  redo(t) {
    if (this._pointer < this._history.length) {
      const { action: e, value: r, left: i, right: o } = this._history[this._pointer];
      this.skip(() => {
        t.setCursor(i, o), t.exec(e, r), this._pointer++;
      });
    }
  }
  skip(t) {
    const e = this._skip;
    this._skip = !0;
    try {
      t();
    } finally {
      this._skip = e;
    }
  }
  getState() {
    return [this._pointer > 0, this._pointer < this._history.length];
  }
  getHistory() {
    return this._history.slice(0, this._pointer);
  }
  reset() {
    this._pointer = 0, this._history = [];
  }
  call(t, e, r) {
    if (e === _o)
      this.undo(t);
    else if (e === vo)
      this.redo(t);
    else {
      if (this._skip || e === ur)
        return;
      this._pointer < this._history.length && this._history.splice(this._pointer);
      const [i, o] = t.getCursor(), s = Ja();
      this._history.push({
        seed: s,
        action: e,
        value: r,
        order: t.getTape().toArray(),
        left: i,
        right: o
      }), this._pointer++;
    }
  }
}
const gl = {
  ...va,
  ACTION_UNDO: _o,
  ACTION_REDO: vo
};
function _l(n, t = "data-id") {
  let e = n;
  for (!e.tagName && n.target && (e = n.target); e; ) {
    if (e.getAttribute && e.getAttribute(t))
      return e;
    e = e.parentNode;
  }
  return null;
}
function vl(n, t = "data-id") {
  const e = _l(n, t);
  return e ? xo(e.getAttribute(t)) : null;
}
function xo(n) {
  if (typeof n == "string") {
    const t = n * 1;
    if (!isNaN(t)) return t;
  }
  return n;
}
function xl() {
  return {
    addEvent: function(n, t, e) {
      return n.addEventListener(t, e), () => n.removeEventListener(t, e);
    },
    addGlobalEvent: function(n, t) {
      return document.addEventListener(n, t), () => document.removeEventListener(n, t);
    },
    getTopNode: function() {
      return window.document.body;
    }
  };
}
const Jt = xl();
function mo(n) {
  Object.assign(Jt, n);
}
function ml(n, t) {
  for (let e = n.length - 1; e >= 0; e--)
    if (n[e] === t) {
      n.splice(e, 1);
      break;
    }
}
let yo = /* @__PURE__ */ new Date(), $e = !1, Ue = [];
const Xt = [], ei = (n) => {
  if ($e) {
    $e = !1;
    return;
  }
  for (let t = Xt.length - 1; t >= 0; t--) {
    const { node: e, date: r, props: i } = Xt[t];
    if (!(r > yo) && !e.contains(n.target) && e !== n.target && (i.callback && i.callback(n), i.modal || n.defaultPrevented))
      break;
  }
}, yl = (n) => {
  yo = /* @__PURE__ */ new Date(), $e = !0;
  for (let t = Xt.length - 1; t >= 0; t--) {
    const { node: e } = Xt[t];
    if (!e.contains(n.target) && e !== n.target) {
      $e = !1;
      break;
    }
  }
};
function Fe(n, t) {
  Ue.length || (Ue = [
    Jt.addGlobalEvent("click", ei),
    Jt.addGlobalEvent("contextmenu", ei),
    Jt.addGlobalEvent("mousedown", yl)
  ]), typeof t != "object" && (t = { callback: t });
  const e = { node: n, date: /* @__PURE__ */ new Date(), props: t };
  return Xt.push(e), {
    destroy() {
      ml(Xt, e), Xt.length || (Ue.forEach((r) => r()), Ue = []);
    }
  };
}
const bl = (n) => n.indexOf("bottom") !== -1, wl = (n) => n.indexOf("left") !== -1, ni = (n) => n.indexOf("right") !== -1, kl = (n) => n.indexOf("top") !== -1, ri = (n) => n.indexOf("fit") !== -1, ii = (n) => n.indexOf("overlap") !== -1, Cl = (n) => n.indexOf("center") !== -1;
function Sl(n, t) {
  let e = 0;
  const r = Jt.getTopNode();
  for (; n && n !== r; ) {
    const i = getComputedStyle(n).position;
    if ((i === "absolute" || i === "relative" || i === "fixed") && (e = parseInt(getComputedStyle(n).zIndex) || 0), n = n.parentNode, n === t) break;
  }
  return e;
}
let gt, zt, he, Et;
function bo(n, t, e = "bottom", r = 0, i = 0) {
  if (!n) return null;
  gt = r, zt = i, he = "auto";
  let o = 0, s = 0;
  const a = El(n), u = ii(e) ? Jt.getTopNode() : a;
  if (!a) return null;
  const l = a.getBoundingClientRect(), c = n.getBoundingClientRect(), f = u.getBoundingClientRect();
  if (t) {
    const g = Sl(t, a);
    o = Math.max(g + 1, 20);
  }
  if (t) {
    if (Et = t.getBoundingClientRect(), ri(e) && (he = Et.width + "px"), e !== "point")
      if (Cl(e))
        ri(e) ? gt = 0 : (gt = f.width / 2, s = 1), zt = (f.height - c.height) / 2;
      else {
        const g = ii(e) ? 0 : 1;
        gt = ni(e) ? Et.right + g : Et.left - g, zt = bl(e) ? Et.bottom + 1 : Et.top;
      }
  } else Et = { left: r, right: r, top: i, bottom: i };
  wl(e) && (gt = Et.left, s = 2), kl(e) && (zt = Et.top - c.height);
  const d = zt + c.height - f.bottom;
  return d > 0 && (zt -= d), gt + c.width - f.right > 0 && (ni(e) ? s = 2 : gt = f.right - c.width), s && (gt = Math.round(gt - c.width * s / 2)), gt < 0 && (e !== "left" ? gt = 0 : gt = Et.right), gt += u.scrollLeft - l.left, zt += u.scrollTop - l.top, he = he || "auto", { x: gt, y: zt, z: o, width: he };
}
function El(n) {
  const t = Jt.getTopNode();
  for (; n; ) {
    n = n.parentNode;
    const e = getComputedStyle(n).position;
    if (n === t || e === "relative" || e === "absolute" || e === "fixed")
      return n;
  }
  return null;
}
let oi = (/* @__PURE__ */ new Date()).valueOf();
function xr() {
  return oi += 1, oi;
}
function si(n) {
  return n && typeof n == "object" && !Array.isArray(n);
}
function zn(n, t) {
  for (const e in t) {
    const r = t[e];
    si(n[e]) && si(r) ? n[e] = zn(
      { ...n[e] },
      t[e]
    ) : n[e] = t[e];
  }
  return n;
}
function mr(n) {
  return {
    getGroup(t) {
      const e = n[t];
      return (r) => e && e[r] || r;
    },
    getRaw() {
      return n;
    },
    extend(t, e) {
      if (!t) return this;
      let r;
      return e ? r = zn({ ...t }, n) : r = zn({ ...n }, t), mr(r);
    }
  };
}
V(["input", "change"]);
const Tl = (n, t) => {
  t.onclick && t.onclick(n);
};
var Al = /* @__PURE__ */ D("<i></i>"), Il = /* @__PURE__ */ D("<button><!> <!></button>");
function wo(n, t) {
  Z(t, !0);
  let e = I(t, "type", 3, ""), r = I(t, "css", 3, ""), i = I(t, "icon", 3, ""), o = I(t, "disabled", 3, !1), s = I(t, "title", 3, ""), a = I(t, "text", 3, ""), u = /* @__PURE__ */ j(() => {
    let d = e() ? e().split(" ").filter((h) => h !== "").map((h) => "wx-" + h).join(" ") : "";
    return r() + (r() ? " " : "") + d;
  });
  var l = Il();
  l.__click = [Tl, t];
  var c = P(l);
  B(c, i, (d) => {
    var h = Al();
    q(() => ht(h, `${i() ?? ""} svelte-locm57`)), y(d, h);
  });
  var f = K(c, 2);
  B(
    f,
    () => t.children,
    (d) => {
      var h = $(), g = U(h);
      ut(g, () => t.children), y(d, h);
    },
    (d) => {
      var h = ce();
      q(() => ct(h, a())), y(d, h);
    }
  ), q(() => {
    et(l, "title", s()), ht(l, `${`wx-button ${p(u)}` ?? ""} svelte-locm57`), l.disabled = o(), dt(l, "wx-icon", i() && !t.children);
  }), y(n, l), Q();
}
V(["click"]);
V(["change"]);
var Ll = /* @__PURE__ */ D("<div><!></div>");
function Dl(n, t) {
  Z(t, !0);
  let e = I(t, "position", 7, "bottom"), r = I(t, "align", 7, "start"), i = I(t, "autoFit", 3, !0), o = I(t, "oncancel", 3, null), s = I(t, "width", 3, "100%"), a;
  Lt(() => {
    if (i()) {
      const f = a.getBoundingClientRect(), d = document.body.getBoundingClientRect();
      return f.right >= d.right && r("end"), f.bottom >= d.bottom && e("top"), `${e()}-${r()}`;
    }
  });
  function u(f) {
    o() && o()(f);
  }
  var l = Ll(), c = P(l);
  ut(c, () => t.children ?? at), Rt(l, (f, d) => Fe(f, d), () => u), ot(l, (f) => a = f, () => a), q(() => {
    ht(l, `wx-dropdown ${`wx-${e()}-${r()}` ?? ""} svelte-1jzzq2v`), et(l, "style", `width:${s() ?? ""}`);
  }), y(n, l), Q();
}
V(["click"]);
V(["keydown", "change"]);
V(["click"]);
function Fl() {
  let n = null, t = !1, e, r, i, o;
  const s = (d, h, g, _) => {
    e = d, r = h, i = g, o = _;
  }, a = (d) => {
    n = d, t = n !== null, i(n);
  }, u = (d, h) => {
    const g = d === null ? null : Math.max(0, Math.min(n + d, r.length - 1));
    g !== n && (a(g), e ? l(g, h) : requestAnimationFrame(() => l(g, h)));
  }, l = (d, h) => {
    if (d !== null && e) {
      const g = e.querySelectorAll(".wx-list > .wx-item")[d];
      g && (g.scrollIntoView({ block: "nearest" }), h && h.preventDefault());
    }
  };
  return { move: (d) => {
    const h = vl(d), g = r.findIndex((_) => _.id == h);
    g !== n && a(g);
  }, keydown: (d, h) => {
    switch (d.code) {
      case "Enter":
        t ? o() : a(0);
        break;
      case "Space":
        t || a(0);
        break;
      case "Escape":
        i(n = null);
        break;
      case "Tab":
        i(n = null);
        break;
      case "ArrowDown":
        u(t ? 1 : h || 0, d);
        break;
      case "ArrowUp":
        u(t ? -1 : h || 0, d);
        break;
    }
  }, init: s, navigate: u };
}
var Nl = /* @__PURE__ */ D('<div class="wx-item svelte-fl05h9"><!></div>'), Pl = /* @__PURE__ */ D('<div class="wx-no-data svelte-fl05h9"> </div>'), Ol = /* @__PURE__ */ D('<div class="wx-list svelte-fl05h9"><!></div>');
function ko(n, t) {
  Z(t, !0);
  let e = I(t, "items", 19, () => []), r = H(void 0), i = H(null);
  const o = ft("wx-i18n").getGroup("core"), { move: s, keydown: a, init: u, navigate: l } = Fl(), c = (h) => {
    h && h.stopPropagation(), t.onselect && t.onselect({ id: e()[p(i)]?.id });
  };
  Lt(() => {
    u(p(r), e(), (h) => T(i, M(h)), c);
  }), yt(() => {
    t.onready && t.onready({ navigate: l, keydown: a, move: s });
  });
  var f = $(), d = U(f);
  B(d, () => p(i) !== null, (h) => {
    Dl(h, {
      oncancel: () => l(null),
      children: (g, _) => {
        var v = Ol();
        v.__click = c, v.__mousemove = s;
        var w = P(v);
        B(
          w,
          () => e().length,
          (x) => {
            var A = $(), S = U(A);
            Mt(S, 19, e, (k) => k.id, (k, E, O) => {
              var L = Nl(), F = P(L);
              B(
                F,
                () => t.children,
                (z) => {
                  var b = $(), m = U(b);
                  ut(m, () => t.children, () => ({ option: p(E) })), y(z, b);
                },
                (z) => {
                  var b = ce();
                  q(() => ct(b, p(E).label)), y(z, b);
                }
              ), q(() => {
                et(L, "data-id", p(E).id), dt(L, "wx-focus", p(O) === p(i));
              }), y(k, L);
            }), y(x, A);
          },
          (x) => {
            var A = Pl(), S = P(A);
            q(() => ct(S, o("No data"))), y(x, A);
          }
        ), ot(v, (x) => T(r, x), () => p(r)), y(g, v);
      },
      $$slots: { default: !0 }
    });
  }), y(n, f), Q();
}
V(["click", "mousemove"]);
V(["click", "keydown", "input"]);
const yn = (n, t, e) => t.onchange && t.onchange({ value: e(), input: !0 }), bn = (n, t, e) => t.onchange && t.onchange({ value: e() });
function Ml(n, t, e) {
  n.stopPropagation(), t(""), e.onchange && e.onchange({ value: t() });
}
var Rl = /* @__PURE__ */ D('<input type="password" class="svelte-9z0rem">'), Bl = /* @__PURE__ */ D('<input type="number" class="svelte-9z0rem">'), zl = /* @__PURE__ */ D('<input class="svelte-9z0rem">'), Hl = /* @__PURE__ */ D("<i></i>"), Ul = /* @__PURE__ */ D('<i class="wx-icon wxi-close svelte-9z0rem"></i> <!>', 1), ql = /* @__PURE__ */ D("<i></i>"), Kl = /* @__PURE__ */ D("<div><!> <!></div>");
function Hn(n, t) {
  Z(t, !0);
  let e = I(t, "value", 15, ""), r = I(t, "id", 19, xr), i = I(t, "readonly", 3, !1), o = I(t, "focus", 3, !1), s = I(t, "select", 3, !1), a = I(t, "type", 3, "text"), u = I(t, "placeholder", 3, ""), l = I(t, "disabled", 3, !1), c = I(t, "error", 3, !1), f = I(t, "inputStyle", 3, ""), d = I(t, "title", 3, ""), h = I(t, "css", 3, ""), g = I(t, "clear", 3, !1), _ = /* @__PURE__ */ j(() => t.icon && h().indexOf("wx-icon-left") === -1 ? "wx-icon-right " + h() : h()), v = /* @__PURE__ */ j(() => t.icon && h().indexOf("wx-icon-left") !== -1), w;
  yt(() => {
    setTimeout(
      () => {
        o() && w && w.focus(), s() && w && w.select();
      },
      1
    );
  });
  var x = Kl(), A = P(x);
  B(
    A,
    () => a() == "password",
    (k) => {
      var E = Rl();
      E.__input = [yn, t, e], E.__change = [bn, t, e], ot(E, (O) => w = O, () => w), q(() => {
        et(E, "id", r()), E.readOnly = i(), E.disabled = l(), et(E, "placeholder", u()), et(E, "style", f()), et(E, "title", d());
      }), xn(E, e), y(k, E);
    },
    (k) => {
      var E = $(), O = U(E);
      B(
        O,
        () => a() == "number",
        (L) => {
          var F = Bl();
          F.__input = [yn, t, e], F.__change = [bn, t, e], ot(F, (z) => w = z, () => w), q(() => {
            et(F, "id", r()), F.readOnly = i(), F.disabled = l(), et(F, "placeholder", u()), et(F, "style", f()), et(F, "title", d());
          }), xn(F, e), y(L, F);
        },
        (L) => {
          var F = zl();
          F.__input = [yn, t, e], F.__change = [bn, t, e], ot(F, (z) => w = z, () => w), q(() => {
            et(F, "id", r()), F.readOnly = i(), F.disabled = l(), et(F, "placeholder", u()), et(F, "title", d()), et(F, "style", f());
          }), xn(F, e), y(L, F);
        },
        !0
      ), y(k, E);
    }
  );
  var S = K(A, 2);
  B(
    S,
    () => g() && !l() && e(),
    (k) => {
      var E = Ul(), O = U(E);
      O.__click = [Ml, e, t];
      var L = K(O, 2);
      B(L, () => p(v), (F) => {
        var z = Hl();
        q(() => ht(z, `wx-icon ${t.icon ?? ""} svelte-9z0rem`)), y(F, z);
      }), y(k, E);
    },
    (k) => {
      var E = $(), O = U(E);
      B(
        O,
        () => t.icon,
        (L) => {
          var F = ql();
          q(() => ht(F, `wx-icon ${t.icon ?? ""} svelte-9z0rem`)), y(L, F);
        },
        null,
        !0
      ), y(k, E);
    }
  ), q(() => {
    ht(x, `wx-text ${p(_) ?? ""} svelte-9z0rem`), dt(x, "wx-error", c()), dt(x, "wx-disabled", l()), dt(x, "wx-clear", g());
  }), y(n, x), Q();
}
V(["input", "change", "click"]);
V(["click"]);
V(["click"]);
V(["click"]);
V(["click"]);
V(["click"]);
V(["click", "keydown", "input"]);
var Gl = /* @__PURE__ */ D('<div class="wx-popup svelte-1e189n0"><!></div>');
function yr(n, t) {
  Z(t, !0);
  let e = I(t, "left", 3, 0), r = I(t, "top", 3, 0), i = I(t, "at", 3, "bottom"), o = I(t, "parent", 3, null), s = null, a = H(0), u = H(0), l = H("auto");
  function c() {
    if (!s) return;
    const g = bo(s, o(), i(), e(), r());
    g && (T(a, M(g.x)), T(u, M(g.y)), T(l, M(g.width)));
  }
  t.mount && t.mount(c), yt(c), Lt(() => {
    c(o());
  });
  function f(g) {
    t.oncancel && t.oncancel(g);
  }
  var d = Gl(), h = P(d);
  ut(h, () => t.children ?? at), Rt(d, (g, _) => Fe(g, _), () => f), ot(d, (g) => s = g, () => s), q(() => et(d, "style", `position:fixed;top:${p(u) ?? ""}px;left:${p(a) ?? ""}px;width:${p(l) ?? ""};`)), y(n, d), Q();
}
V(["click"]);
V(["change"]);
V(["click", "keydown"]);
V(["click"]);
V(["change", "click"]);
V(["input", "change"]);
V(["change"]);
V(["click"]);
V(["click", "input"]);
const jl = (n) => n;
function Co(n, { delay: t = 0, duration: e = 400, easing: r = jl } = {}) {
  const i = +getComputedStyle(n).opacity;
  return {
    delay: t,
    duration: e,
    easing: r,
    css: (o) => `opacity: ${o * i}`
  };
}
function Vl(n, t) {
  t().remove && t().remove();
}
var Yl = /* @__PURE__ */ D('<div role="status" aria-live="polite"><div class="wx-text svelte-764ko7"> </div> <div class="wx-button svelte-764ko7"><i class="wxi-close svelte-764ko7"></i></div></div>');
function Wl(n, t) {
  Z(t, !0);
  let e = I(t, "notice", 19, () => ({}));
  var r = Yl(), i = P(r), o = P(i), s = K(i, 2), a = P(s);
  a.__click = [Vl, e], q(() => {
    ht(r, `wx-notice wx-${(e().type ? e().type : "") ?? ""} svelte-764ko7`), ct(o, e().text);
  }), Wi(3, r, () => Co), y(n, r), Q();
}
V(["click"]);
var Jl = /* @__PURE__ */ D('<div class="wx-notices svelte-ervf1h"></div>');
function Xl(n, t) {
  let e = I(t, "data", 19, () => []);
  var r = Jl();
  Mt(r, 21, e, (i) => i.id, (i, o) => {
    Wl(i, {
      get notice() {
        return p(o);
      }
    });
  }), y(n, r);
}
function Zl(n, t) {
  switch (n.code) {
    case "Enter": {
      const e = n.target.tagName;
      if (e === "TEXTAREA" || e === "BUTTON") return;
      t.onconfirm && t.onconfirm({ ev: n });
      break;
    }
    case "Escape":
      t.oncancel && t.oncancel({ ev: n });
      break;
  }
}
var Ql = /* @__PURE__ */ D('<div class="wx-header svelte-at32q2"> </div>'), $l = /* @__PURE__ */ D('<div class="wx-button svelte-at32q2"><!></div>'), tc = /* @__PURE__ */ D('<div class="wx-buttons svelte-at32q2"></div>'), ec = /* @__PURE__ */ D('<div class="wx-modal svelte-at32q2" tabindex="0"><div class="wx-window svelte-at32q2"><!> <div><!></div> <!></div></div>');
function nc(n, t) {
  Z(t, !0);
  const e = ft("wx-i18n").getGroup("core"), r = I(t, "title", 3, ""), i = I(t, "buttons", 19, () => ["cancel", "ok"]);
  function o(h, g) {
    const _ = { ev: h, button: g };
    g === "cancel" ? t.oncancel && t.oncancel(_) : t.onconfirm && t.onconfirm(_);
  }
  let s;
  yt(() => {
    s.focus();
  });
  var a = ec();
  a.__keydown = [Zl, t];
  var u = P(a), l = P(u);
  B(
    l,
    () => t.header,
    (h) => {
      var g = $(), _ = U(g);
      ut(_, () => t.header), y(h, g);
    },
    (h) => {
      var g = $(), _ = U(g);
      B(
        _,
        r,
        (v) => {
          var w = Ql(), x = P(w);
          q(() => ct(x, r())), y(v, w);
        },
        null,
        !0
      ), y(h, g);
    }
  );
  var c = K(l, 2), f = P(c);
  ut(f, () => t.children);
  var d = K(c, 2);
  B(
    d,
    () => t.footer,
    (h) => {
      var g = $(), _ = U(g);
      ut(_, () => t.footer), y(h, g);
    },
    (h) => {
      var g = tc();
      Mt(g, 21, i, Ce, (_, v) => {
        var w = $l(), x = P(w), A = /* @__PURE__ */ j(() => `block ${(p(v) === "ok" ? "primary" : "secondary") ?? ""}`);
        wo(x, {
          get type() {
            return p(A);
          },
          onclick: (S) => o(S, p(v)),
          children: (S, k) => {
            var E = ce();
            q(() => ct(E, e(p(v)))), y(S, E);
          },
          $$slots: { default: !0 }
        }), y(_, w);
      }), y(h, g);
    }
  ), ot(a, (h) => s = h, () => s), Wi(3, a, () => Co, () => ({ duration: 100 })), y(n, a), Q();
}
V(["keydown"]);
var rc = /* @__PURE__ */ D("<!> <!> <!>", 1);
function ic(n, t) {
  Z(t, !0);
  let e = H(null);
  function r(c) {
    return T(e, M({ ...c })), new Promise((f, d) => {
      p(e).resolve = (h) => {
        T(e, null), f(h);
      }, p(e).reject = (h) => {
        T(e, null), d(h);
      };
    });
  }
  let i = H(M([]));
  function o(c) {
    c = { ...c }, c.id = c.id || xr(), c.remove = () => T(i, M(p(i).filter((f) => f.id !== c.id))), c.expire != -1 && setTimeout(c.remove, c.expire || 5100), T(i, M([...p(i), c]));
  }
  De("wx-helpers", { showNotice: o, showModal: r });
  var s = rc(), a = U(s);
  ut(a, () => t.children ?? at);
  var u = K(a, 2);
  B(u, () => p(e), (c) => {
    nc(c, {
      get title() {
        return p(e).title;
      },
      get buttons() {
        return p(e).buttons;
      },
      get onconfirm() {
        return p(e).resolve;
      },
      get oncancel() {
        return p(e).reject;
      },
      children: (f, d) => {
        var h = ce();
        q(() => ct(h, p(e).message)), y(f, h);
      },
      $$slots: { default: !0 }
    });
  });
  var l = K(u, 2);
  Xl(l, {
    get data() {
      return p(i);
    }
  }), y(n, s), Q();
}
V(["click"]);
var oc = /* @__PURE__ */ D('<div class="wx-portal svelte-1dixdmq"><div><!></div></div>');
function br(n, t) {
  Z(t, !0);
  let e = null, r = I(t, "theme", 15, ""), i = [];
  const o = (c) => {
    i && i.push(c);
  };
  r() === "" && r(ft("wx-theme"));
  function s(c) {
    for (; c !== document.body && !c.getAttribute("data-wx-portal-root"); )
      c = c.parentNode;
    return c;
  }
  yt(() => {
    (t.target || s(e)).appendChild(e), i && i.forEach((f) => f());
  }), ua(() => {
    e && e.parentNode && e.parentNode.removeChild(e);
  });
  var a = oc(), u = P(a), l = P(u);
  return ut(l, () => t.children ?? at, () => ({ mount: o })), ot(u, (c) => e = c, () => e), q(() => ht(u, `wx-${r() ?? ""}-theme svelte-1dixdmq`)), y(n, a), Q({ mount: o });
}
function sc(n) {
  var t = $(), e = U(t);
  Ws(
    e,
    () => `<style>
@font-face {
font-family: 'Roboto';
font-style: normal;
font-weight: 400;
src: local(''),
    url('https://cdn.svar.dev/fonts/roboto/regular.woff2') format('woff2'),
    url('https://cdn.svar.dev/fonts/roboto/regular.woff') format('woff');
}
@font-face {
font-family: 'Roboto';
font-style: normal;
font-weight: 500;
src: local(''),
    url('https://cdn.svar.dev/fonts/roboto/500.woff2') format('woff2'),
    url('https://cdn.svar.dev/fonts/roboto/500.woff') format('woff');
}
</style>`
  ), y(n, t);
}
var ac = /* @__PURE__ */ D('<link rel="preconnect" href="https://cdn.svar.dev" crossorigin=""> <!> <link rel="stylesheet" href="https://cdn.svar.dev/fonts/wxi/wx-icons.css">', 1), lc = /* @__PURE__ */ D('<div class="wx-material-theme" style="height:100%"><!></div>');
function ai(n, t) {
  Z(t, !0);
  let e = I(t, "fonts", 3, !0);
  De("wx-theme", "material");
  var r = $();
  rr((o) => {
    var s = $(), a = U(s);
    B(a, e, (u) => {
      var l = ac(), c = K(U(l), 2);
      sc(c), y(u, l);
    }), y(o, s);
  });
  var i = U(r);
  B(i, () => t.children, (o) => {
    var s = lc(), a = P(s);
    ut(a, () => t.children), y(o, s);
  }), y(n, r), Q();
}
const cc = "en-US", uc = {
  monthFull: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ],
  monthShort: [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
  ],
  dayFull: [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
  ],
  dayShort: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  hours: "Hours",
  minutes: "Minutes",
  done: "Done",
  clear: "Clear",
  today: "Today",
  am: ["am", "AM"],
  pm: ["pm", "PM"],
  weekStart: 7,
  clockFormat: 24
}, dc = {
  ok: "OK",
  cancel: "Cancel",
  select: "Select",
  "No data": "No data"
}, fc = {
  timeFormat: "%H:%i",
  dateFormat: "%m/%d/%Y",
  monthYearFormat: "%F %Y",
  yearFormat: "%Y"
}, wr = {
  core: dc,
  calendar: uc,
  formats: fc,
  lang: cc
}, hc = "zh-CN", pc = {
  monthFull: [
    "一月",
    "二月",
    "三月",
    "四月",
    "五月",
    "六月",
    "七月",
    "八月",
    "九月",
    "十月",
    "十一月",
    "十二月"
  ],
  monthShort: [
    "一月",
    "二月",
    "三月",
    "四月",
    "五月",
    "六月",
    "七月",
    "八月",
    "九月",
    "十月",
    "十一月",
    "十二月"
  ],
  dayFull: [
    "星期日",
    "星期一",
    "星期二",
    "星期三",
    "星期四",
    "星期五",
    "星期六"
  ],
  dayShort: ["周日", "周一", "周二", "周三", "周四", "周五", "周六"],
  hours: "小时",
  minutes: "分钟",
  done: "完成",
  clear: "清除",
  today: "今天",
  am: ["", ""],
  pm: ["", ""],
  weekStart: 7,
  clockFormat: 24
}, gc = {
  ok: "确定",
  cancel: "取消",
  select: "选择",
  "No data": "没有数据"
}, _c = {
  timeFormat: "%H:%i",
  dateFormat: "%Y-%m-%d",
  monthYearFormat: "%F %Y",
  yearFormat: "%Y"
}, vc = {
  core: gc,
  calendar: pc,
  formats: _c,
  lang: hc
}, xc = "de-DE", mc = {
  monthFull: [
    "Januar",
    "Februar",
    "März",
    "April",
    "Mai",
    "Juni",
    "Juli",
    "August",
    "September",
    "Oktober",
    "November",
    "Dezember"
  ],
  monthShort: [
    "Jan",
    "Feb",
    "Mrz",
    "Apr",
    "Mai",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Okt",
    "Nov",
    "Dez"
  ],
  dayFull: [
    "Sonntag",
    "Montag",
    "Dienstag",
    "Mittwoch",
    "Donnerstag",
    "Freitag",
    "Samstag"
  ],
  dayShort: ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"],
  hours: "Stunden",
  minutes: "Minuten",
  done: "Fertig",
  clear: "Entfernen",
  today: "Heute",
  weekStart: 1,
  clockFormat: 24
}, yc = {
  ok: "OK",
  cancel: "Abbrechen",
  select: "Auswählen",
  "No data": "Keine Daten"
}, bc = {
  timeFormat: "%H:%i",
  dateFormat: "%d.%m.%Y",
  monthYearFormat: "%F %Y",
  yearFormat: "%Y"
}, wc = {
  core: yc,
  calendar: mc,
  formats: bc,
  lang: xc
};
function kc(n, t) {
  Z(t, !0);
  let e = I(t, "words", 3, null), r = I(t, "optional", 3, !1), i = ft("wx-i18n");
  i || (i = mr(wr)), i = i.extend(e(), r()), De("wx-i18n", i);
  var o = $(), s = U(o);
  ut(s, () => t.children ?? at), y(n, o), Q();
}
var Cc = Array.isArray, Sc = Object.defineProperty;
function Ec(n) {
  for (var t = 0; t < n.length; t++)
    n[t]();
}
let Un = !1, qn = [];
function Tc() {
  Un = !1;
  const n = qn.slice();
  qn = [], Ec(n);
}
function Ac(n) {
  Un || (Un = !0, queueMicrotask(Tc)), qn.push(n);
}
function Ic(n) {
  try {
    return n();
  } finally {
  }
}
function Lc(n, t, e, r) {
  function i(o) {
    if (r.capture || Fc.call(t, o), !o.cancelBubble)
      return Ic(() => e.call(this, o));
  }
  return n.startsWith("pointer") || n.startsWith("touch") || n === "wheel" ? Ac(() => {
    t.addEventListener(n, i, r);
  }) : t.addEventListener(n, i, r), i;
}
function Dc(n, t, e, r = {}) {
  var i = Lc(t, n, e, r);
  return () => {
    n.removeEventListener(t, i, r);
  };
}
function Fc(n) {
  var t = this, e = (
    /** @type {Node} */
    t.ownerDocument
  ), r = n.type, i = n.composedPath?.() || [], o = (
    /** @type {null | Element} */
    i[0] || n.target
  ), s = 0, a = n.__root;
  if (a) {
    var u = i.indexOf(a);
    if (u !== -1 && (t === document || t === /** @type {any} */
    window)) {
      n.__root = t;
      return;
    }
    var l = i.indexOf(t);
    if (l === -1)
      return;
    u <= l && (s = u);
  }
  if (o = /** @type {Element} */
  i[s] || n.target, o !== t) {
    Sc(n, "currentTarget", {
      configurable: !0,
      get() {
        return o || e;
      }
    });
    try {
      for (var c, f = []; o !== null; ) {
        var d = o.assignedSlot || o.parentNode || /** @type {any} */
        o.host || null;
        try {
          var h = o["__" + r];
          if (h !== void 0 && !/** @type {any} */
          o.disabled)
            if (Cc(h)) {
              var [g, ..._] = h;
              g.apply(o, [n, ..._]);
            } else
              h.call(o, n);
        } catch (v) {
          c ? f.push(v) : c = v;
        }
        if (n.cancelBubble || d === t || d === null)
          break;
        o = d;
      }
      if (c) {
        for (let v of f)
          queueMicrotask(() => {
            throw v;
          });
        throw c;
      }
    } finally {
      n.__root = t, delete n.currentTarget;
    }
  }
}
(/* @__PURE__ */ new Date()).valueOf();
const So = {
  addEvent: Dc
};
mo(So);
const Eo = {
  richtext: {
    // buttons/actions
    Undo: "Undo",
    Redo: "Redo",
    Style: "Style",
    "Font family": "Font family",
    "Font size": "Font size",
    Bold: "Bold",
    Italic: "Italic",
    Underline: "Underline",
    Strikethrough: "Strikethrough",
    Subscript: "Subscript",
    Superscript: "Superscript",
    "Text color": "Text color",
    "Background color": "Background color",
    "Left align": "Left align",
    "Center align": "Center align",
    "Right align": "Right align",
    Justify: "Justify",
    "Line height": "Line height",
    Outdent: "Outdent",
    Indent: "Indent",
    "Insert link": "Insert link",
    "Insert image": "Insert image",
    "Insert horizontal line": "Insert horizontal line",
    "Clear formatting": "Clear formatting",
    Print: "Print",
    "Fullscreen mode": "Fullscreen mode",
    "Layout mode": "Layout mode",
    "Classic mode": "Classic mode",
    "Document mode": "Document mode",
    // menubar exclusive options
    File: "File",
    Import: "Import",
    Export: "Export",
    Edit: "Edit",
    Cut: "Cut",
    Copy: "Copy",
    Paste: "Paste",
    View: "View",
    Insert: "Insert",
    Format: "Format",
    Help: "Help",
    New: "New",
    Link: "Link",
    Image: "Image",
    "Horizontal line": "Horizontal line",
    Text: "Text",
    "Heading 1": "Heading 1",
    "Heading 2": "Heading 2",
    "Heading 3": "Heading 3",
    "Heading 4": "Heading 4",
    "Heading 5": "Heading 5",
    "Heading 6": "Heading 6",
    Align: "Align",
    Left: "Left",
    Center: "Center",
    Right: "Right",
    Justified: "Justified",
    "Keyboard shortcuts": "Keyboard shortcuts",
    // clipboard
    "Operation failed. Please check your browser's clipboard permissions.": "Operation failed. Please check your browser's clipboard permissions.",
    // block style dropdown
    Heading: "Heading",
    Quote: "Quote",
    Paragraph: "Paragraph",
    "Text style": "Text style",
    Lists: "Lists",
    normal: "normal",
    default: "default",
    // lists
    "Bulleted list": "Bulleted list",
    "Numbered list": "Numbered list",
    // links
    "Enter text to display": "Enter text to display",
    "Paste link": "Paste link",
    "Link copied to clipboard": "Link copied to clipboard",
    // shortcut groups
    "Text formatting": "Text formatting",
    Editing: "Editing",
    "Special actions": "Special actions",
    // colors
    Black: "Black",
    Gray: "Gray",
    White: "White",
    Red: "Red",
    Orange: "Orange",
    Yellow: "Yellow",
    Lime: "Lime",
    Green: "Green",
    Teal: "Teal",
    Cyan: "Cyan",
    Blue: "Blue",
    Indigo: "Indigo",
    Magenta: "Magenta",
    // shades
    "Light gray": "Light gray",
    "Medium gray": "Medium gray",
    "Dark gray": "Dark gray",
    "Light red": "Light red",
    "Medium red": "Medium red",
    "Dark red": "Dark red",
    "Light orange": "Light orange",
    "Medium orange": "Medium orange",
    "Dark orange": "Dark orange",
    "Light yellow": "Light yellow",
    "Medium yellow": "Medium yellow",
    "Dark yellow": "Dark yellow",
    "Light lime": "Light lime",
    "Medium lime": "Medium lime",
    "Dark lime": "Dark lime",
    "Light green": "Light green",
    "Medium green": "Medium green",
    "Dark green": "Dark green",
    "Light teal": "Light teal",
    "Medium teal": "Medium teal",
    "Dark teal": "Dark teal",
    "Light cyan": "Light cyan",
    "Medium cyan": "Medium cyan",
    "Dark cyan": "Dark cyan",
    "Light blue": "Light blue",
    "Medium blue": "Medium blue",
    "Dark blue": "Dark blue",
    "Light indigo": "Light indigo",
    "Medium indigo": "Medium indigo",
    "Dark indigo": "Dark indigo",
    "Light magenta": "Light magenta",
    "Medium magenta": "Medium magenta",
    "Dark magenta": "Dark magenta"
  }
}, Nc = {
  richtext: {
    // buttons/actions,
    Undo: "撤销",
    Redo: "重做",
    Style: "样式",
    "Font family": "字体",
    "Font size": "字体大小",
    Bold: "粗体",
    Italic: "斜体",
    Underline: "下划线",
    Strikethrough: "删除线",
    Subscript: "下标",
    Superscript: "上标",
    "Text color": "文本颜色",
    "Background color": "背景颜色",
    "Left align": "左对齐",
    "Center align": "居中对齐",
    "Right align": "右对齐",
    Justify: "两端对齐",
    "Line height": "行高",
    Outdent: "减少缩进",
    Indent: "增加缩进",
    "Insert link": "插入链接",
    "Insert image": "插入图片",
    "Insert horizontal line": "插入水平线",
    "Clear formatting": "清除格式",
    Print: "打印",
    "Fullscreen mode": "全屏模式",
    "Layout mode": "布局模式",
    "Classic mode": "经典模式",
    "Document mode": "文档模式",
    // menubar exclusive options
    File: "文件",
    Import: "导入",
    Export: "导出",
    Edit: "编辑",
    Cut: "剪切",
    Copy: "复制",
    Paste: "粘贴",
    View: "视图",
    Insert: "插入",
    Format: "格式",
    Help: "帮助",
    New: "新建",
    Link: "链接",
    Image: "图片",
    "Horizontal line": "水平线",
    Text: "文本",
    "Heading 1": "标题 1",
    "Heading 2": "标题 2",
    "Heading 3": "标题 3",
    "Heading 4": "标题 4",
    "Heading 5": "标题 5",
    "Heading 6": "标题 6",
    Align: "对齐",
    Left: "左",
    Center: "居中",
    Right: "右",
    Justified: "两端对齐",
    "Keyboard shortcuts": "键盘快捷键",
    // clipboard
    "Operation failed. Please check your browser's clipboard permissions.": "操作失败。请检查浏览器的剪贴板权限。",
    // block style dropdown
    Heading: "标题",
    Quote: "引用",
    Paragraph: "段落",
    "Text style": "文本样式",
    Lists: "列表",
    normal: "普通的",
    default: "默认",
    // lists
    "Bulleted list": "项目符号列表",
    "Numbered list": "编号列表",
    // links
    "Enter text to display": "输入要显示的文本",
    "Paste link": "粘贴链接",
    "Link copied to clipboard": "链接已复制到剪贴板",
    // shortcut groups
    "Text formatting": "文本格式化",
    Editing: "编辑",
    "Special actions": "特殊操作",
    // colors
    Black: "黑色",
    Gray: "灰色",
    White: "白色",
    Red: "红色",
    Orange: "橙色",
    Yellow: "黄色",
    Lime: "酸橙色",
    Green: "绿色",
    Teal: "水鸭色",
    Cyan: "青色",
    Blue: "蓝色",
    Indigo: "靛蓝色",
    Magenta: "洋红色",
    // shades
    "Light gray": "浅灰色",
    "Medium gray": "中灰色",
    "Dark gray": "深灰色",
    "Light red": "浅红色",
    "Medium red": "中红色",
    "Dark red": "深红色",
    "Light orange": "浅橙色",
    "Medium orange": "中橙色",
    "Dark orange": "深橙色",
    "Light yellow": "浅黄色",
    "Medium yellow": "中黄色",
    "Dark yellow": "深黄色",
    "Light lime": "浅酸橙色",
    "Medium lime": "中酸橙色",
    "Dark lime": "深酸橙色",
    "Light green": "浅绿色",
    "Medium green": "中绿色",
    "Dark green": "深绿色",
    "Light teal": "浅水鸭色",
    "Medium teal": "中水鸭色",
    "Dark teal": "深水鸭色",
    "Light cyan": "浅青色",
    "Medium cyan": "中青色",
    "Dark cyan": "深青色",
    "Light blue": "浅蓝色",
    "Medium blue": "中蓝色",
    "Dark blue": "深蓝色",
    "Light indigo": "浅靛蓝色",
    "Medium indigo": "中靛蓝色",
    "Dark indigo": "深靛蓝色",
    "Light magenta": "浅洋红色",
    "Medium magenta": "中洋红色",
    "Dark magenta": "深洋红色"
  }
}, Pc = {
  richtext: {
    // buttons/actions
    Undo: "Rückgängig",
    Redo: "Wiederholen",
    Style: "Stil",
    "Font family": "Schriftart",
    "Font size": "Schriftgröße",
    Bold: "Fett",
    Italic: "Kursiv",
    Underline: "Unterstrichen",
    Strikethrough: "Durchgestrichen",
    Subscript: "Tiefgestellt",
    Superscript: "Hochgestellt",
    "Text color": "Textfarbe",
    "Background color": "Hintergrundfarbe",
    "Left align": "Linksbündig",
    "Center align": "Zentriert",
    "Right align": "Rechtsbündig",
    Justify: "Blocksatz",
    "Line height": "Zeilenhöhe",
    Outdent: "Einzug verringern",
    Indent: "Einzug erhöhen",
    "Insert link": "Link einfügen",
    "Insert image": "Bild einfügen",
    "Insert horizontal line": "Horizontale Linie einfügen",
    "Clear formatting": "Formatierung löschen",
    Print: "Drucken",
    "Fullscreen mode": "Vollbildmodus",
    "Layout mode": "Layout-Modus",
    "Classic mode": "Klassischer Modus",
    "Document mode": "Dokumentenmodus",
    // menubar exclusive options
    File: "Datei",
    Import: "Importieren",
    Export: "Exportieren",
    Edit: "Bearbeiten",
    Cut: "Ausschneiden",
    Copy: "Kopieren",
    Paste: "Einfügen",
    View: "Ansicht",
    Insert: "Einfügen",
    Format: "Format",
    Help: "Hilfe",
    New: "Neu",
    Link: "Link",
    Image: "Bild",
    "Horizontal line": "Horizontale Linie",
    Text: "Text",
    "Heading 1": "Überschrift 1",
    "Heading 2": "Überschrift 2",
    "Heading 3": "Überschrift 3",
    "Heading 4": "Überschrift 4",
    "Heading 5": "Überschrift 5",
    "Heading 6": "Überschrift 6",
    Align: "Ausrichten",
    Left: "Links",
    Center: "Zentriert",
    Right: "Rechts",
    Justified: "Blocksatz",
    "Keyboard shortcuts": "Tastenkürzel",
    // clipboard
    "Operation failed. Please check your browser's clipboard permissions.": "Operation fehlgeschlagen. Bitte überprüfen Sie die Berechtigungen für die Zwischenablage Ihres Browsers.",
    // block style dropdown
    Heading: "Überschrift",
    Quote: "Zitat",
    Paragraph: "Absatz",
    "Text style": "Textstil",
    Lists: "Listen",
    normal: "normal",
    default: "standard",
    // lists
    "Bulleted list": "Liste mit Aufzählungszeichen",
    "Numbered list": "Nummerierte Liste",
    // links
    "Enter text to display": "Text zum Anzeigen eingeben",
    "Paste link": "Link einfügen",
    "Link copied to clipboard": "Link in die Zwischenablage kopiert",
    // shortcut groups
    "Text formatting": "Textformatierung",
    Editing: "Bearbeitung",
    "Special actions": "Spezielle Aktionen",
    // colors
    Black: "Schwarz",
    Gray: "Grau",
    White: "Weiß",
    Red: "Rot",
    Orange: "Orange",
    Yellow: "Gelb",
    Lime: "Limette",
    Green: "Grün",
    Teal: "Türkis",
    Cyan: "Cyan",
    Blue: "Blau",
    Indigo: "Indigo",
    Magenta: "Magenta",
    // shades
    "Light gray": "Hellgrau",
    "Medium gray": "Mittelgrau",
    "Dark gray": "Dunkelgrau",
    "Light red": "Hellrot",
    "Medium red": "Mittelrot",
    "Dark red": "Dunkelrot",
    "Light orange": "Hellorange",
    "Medium orange": "Mittelorange",
    "Dark orange": "Dunkelorange",
    "Light yellow": "Hellgelb",
    "Medium yellow": "Mittleres Gelb",
    "Dark yellow": "Dunkelgelb",
    "Light lime": "Hellgrün",
    "Medium lime": "Mittleres Grün",
    "Dark lime": "Dunkelgrün",
    "Light green": "Hellgrün",
    "Medium green": "Mittleres Grün",
    "Dark green": "Dunkelgrün",
    "Light teal": "Hellblau",
    "Medium teal": "Mittelblau",
    "Dark teal": "Dunkelblau",
    "Light cyan": "Hellcyan",
    "Medium cyan": "Mittleres Cyan",
    "Dark cyan": "Dunkelcyan",
    "Light blue": "Hellblau",
    "Medium blue": "Mittelblau",
    "Dark blue": "Dunkelblau",
    "Light indigo": "Hellindigo",
    "Medium indigo": "Mittelindigo",
    "Dark indigo": "Dunkelindigo",
    "Light magenta": "Hellmagenta",
    "Medium magenta": "Mittleres Magenta",
    "Dark magenta": "Dunkelmagenta"
  }
};
(/* @__PURE__ */ new Date()).valueOf();
class Oc {
  constructor(t) {
    this._nextHandler = null, this._dispatch = t, this.exec = this.exec.bind(this);
  }
  async exec(t, e) {
    return this._dispatch(t, e), this._nextHandler && await this._nextHandler.exec(t, e), e;
  }
  setNext(t) {
    return this._nextHandler = t;
  }
}
(/* @__PURE__ */ new Date()).valueOf();
const To = 2;
class Mc {
  constructor(t) {
    t && (this._writable = t.writable, this._async = t.async), this._values = {}, this._state = {};
  }
  setState(t, e = 0) {
    const r = {};
    return this._wrapProperties(t, this._state, this._values, "", r, e), r;
  }
  getState() {
    return this._values;
  }
  getReactive() {
    return this._state;
  }
  _wrapProperties(t, e, r, i, o, s) {
    for (const a in t) {
      const u = e[a], l = r[a], c = t[a];
      if (u && (l === c && typeof c != "object" || c instanceof Date && l instanceof Date && l.getTime() === c.getTime())) continue;
      const f = i + (i ? "." : "") + a;
      u ? (u.__parse(c, f, o, s) && (r[a] = c), s & To ? o[f] = u.__trigger : u.__trigger()) : (c && c.__reactive ? e[a] = this._wrapNested(c, c, f, o) : e[a] = this._wrapWritable(c), r[a] = c), o[f] = o[f] || null;
    }
  }
  _wrapNested(t, e, r, i) {
    const o = this._wrapWritable(t);
    return this._wrapProperties(t, o, e, r, i, 0), o.__parse = (s, a, u, l) => (this._wrapProperties(s, o, e, a, u, l), !1), o;
  }
  _wrapWritable(t) {
    const e = [], r = function() {
      for (let i = 0; i < e.length; i++) e[i](t);
    };
    return { subscribe: (i) => (e.push(i), this._async ? setTimeout(i, 1, t) : i(t), () => {
      const o = e.indexOf(i);
      o >= 0 && e.splice(o, 1);
    }), __trigger: () => {
      e.length && (this._async ? setTimeout(r, 1) : r());
    }, __parse: function(i) {
      return t = i, !0;
    } };
  }
}
let Rc = class {
  constructor(t, e, r, i) {
    typeof t == "function" ? this._setter = t : this._setter = t.setState.bind(t), this._routes = e, this._parsers = r, this._prev = {}, this._triggers = /* @__PURE__ */ new Map(), this._sources = /* @__PURE__ */ new Map(), this._routes.forEach((o) => {
      o.in.forEach((s) => {
        const a = this._triggers.get(s) || [];
        a.push(o), this._triggers.set(s, a);
      }), o.out.forEach((s) => {
        const a = this._sources.get(s) || {};
        o.in.forEach((u) => a[u] = !0), this._sources.set(s, a);
      });
    }), this._routes.forEach((o) => {
      o.length = Math.max(...o.in.map((s) => Ao(s, this._sources, 1)));
    }), this._bus = i;
  }
  init(t) {
    const e = {};
    for (const r in t) if (this._prev[r] !== t[r]) {
      const i = this._parsers[r];
      e[r] = i ? i(t[r]) : t[r];
    }
    this._prev = this._prev ? { ...this._prev, ...t } : { ...t }, this.setState(e), this._bus && this._bus.exec("init-state", e);
  }
  setStateAsync(t) {
    const e = this._setter(t, To);
    return this._async ? Object.assign(this._async.signals, e) : this._async = { signals: e, timer: setTimeout(this._applyState.bind(this), 1) }, e;
  }
  _applyState() {
    const t = this._async;
    if (t) {
      this._async = null, this._triggerUpdates(t.signals, []);
      for (const e in t.signals) {
        const r = t.signals[e];
        r && r();
      }
    }
  }
  setState(t, e = []) {
    const r = this._setter(t);
    return this._triggerUpdates(r, e), r;
  }
  _triggerUpdates(t, e) {
    const r = Object.keys(t), i = !e.length;
    e = e || [];
    for (let o = 0; o < r.length; o++) {
      const s = r[o], a = this._triggers.get(s);
      a && a.forEach((u) => {
        e.indexOf(u) == -1 && e.push(u);
      });
    }
    i && this._execNext(e);
  }
  _execNext(t) {
    for (; t.length; ) {
      t.sort((r, i) => r.length < i.length ? 1 : -1);
      const e = t[t.length - 1];
      t.splice(t.length - 1), e.exec(t);
    }
  }
};
function Ao(n, t, e) {
  const r = t.get(n);
  if (!r) return e;
  const i = Object.keys(r).map((o) => Ao(o, t, e + 1));
  return Math.max(...i);
}
class Bc {
  constructor() {
    this._nextHandler = null, this._handlers = {}, this._tag = /* @__PURE__ */ new WeakMap(), this.exec = this.exec.bind(this);
  }
  on(t, e, r) {
    let i = this._handlers[t];
    i ? r && r.intercept ? i.unshift(e) : i.push(e) : i = this._handlers[t] = [e], r && r.tag && this._tag.set(e, r.tag);
  }
  intercept(t, e, r) {
    this.on(t, e, { ...r, intercept: !0 });
  }
  detach(t) {
    for (const e in this._handlers) {
      const r = this._handlers[e];
      for (let i = r.length - 1; i >= 0; i--) this._tag.get(r[i]) === t && r.splice(i, 1);
    }
  }
  async exec(t, e) {
    const r = this._handlers[t];
    if (r) for (let i = 0; i < r.length; i++) {
      const o = r[i](e);
      if (o === !1 || o && o.then && await o === !1) return;
    }
    return this._nextHandler && await this._nextHandler.exec(t, e), e;
  }
  setNext(t) {
    return this._nextHandler = t;
  }
}
const zc = () => {
  const n = { "*": { "font-family": "Arial" }, p: { "font-size": "14px" }, blockquote: { "font-size": "14px" }, h1: { "font-size": "32px" }, h2: { "font-size": "24px" }, h3: { "font-size": "18px" }, h4: { "font-size": "16px" }, h5: { "font-size": "14px" }, h6: { "font-size": "12px" } };
  for (const t in n) n[t] = { ...n["*"], ...n[t] };
  return n;
};
function tn(n, t) {
  const e = n.getUploader(), r = t === "image" ? "insert-image" : "import";
  return { handler: () => e.openDialog(t, (i) => n.exec(r, i)), context: { uploaded: (i) => n.exec(r, i) } };
}
function Hc(n, t) {
  const e = document.createElement("a");
  e.href = URL.createObjectURL(n), e.download = t, document.body.appendChild(e), e.click(), document.body.removeChild(e), URL.revokeObjectURL(e.href);
}
const Uc = /* @__PURE__ */ new Map([[24584, [24586]], [24585, [24586]]]), qc = /* @__PURE__ */ new Map([[24586, [24585, 24584]], [24585, [24585, 24584]], [24584, [24585, 24584]]]), Kc = /* @__PURE__ */ new Map([[40966, /* @__PURE__ */ new Set([40966])], [40974, /* @__PURE__ */ new Set([40973, 40974])], [40973, /* @__PURE__ */ new Set([40973, 40974])]]), Gc = 8388608, jc = 1, Vc = 2, Io = Object.freeze(Object.defineProperty({ __proto__: null, OTHER: 0, INLINE: 32768, TEXT: 32771, FORMAT: 40964, PARAGRAPH: 24578, IMAGE: 32773, RULER: 16396, LINK: 40966, SUBSCRIPT: 40973, SUPERSCRIPT: 40974, NEWLINE: 32775, END: 8191, SPAN: 40968, OL: 24585, UL: 24584, LI: 24586, BREAK: 16395, BLOCK: 16384, CONTAINS: 8192, CHUNK_END_CURSOR: Gc, blockKids: Uc, blockParents: qc, nestingLogic: Kc, BLOCK_STYLES: jc, INLINE_STYLES: Vc }, Symbol.toStringTag, { value: "Module" })), Yc = 1, Wc = 2, Jc = 3, Xc = 6, Zc = 7, Qc = 8, $c = 10, tu = 11, eu = 12, nu = 13, ru = 14, iu = 15;
let ou = 1e3;
function kr() {
  return ou++;
}
const su = 1001, au = Object.freeze(Object.defineProperty({ __proto__: null, addAction: kr, ACTION_TYPE: Yc, ACTION_BACKSPACE: Wc, ACTION_DELETE: Jc, ACTION_INSERT: Xc, ACTION_WRAP: Zc, FOCUS_MOVE: su, ACTION_RESET: Qc, ACTION_SET_PROPERTY: $c, ACTION_PATCH: tu, ACTION_UNWRAP: eu, ACTION_COPY: nu, ACTION_CUT: ru, ACTION_PASTE: iu }, Symbol.toStringTag, { value: "Module" })), lu = 0, cu = 1, uu = 2, du = 0, fu = 1, hu = 2, pu = 1, gu = 2, _u = 4, Lo = Object.freeze(Object.defineProperty({ __proto__: null, PROPS_TEXT: du, PROPS_BLOCK: fu, PROPS_UPDATE: lu, PROPS_REPLACE: uu, PROPS_TOGGLE: cu, PROPS_CHUNK: hu, ENSURE_TEXT_NODE: pu, FOCUS_NEW_CHUNK: gu, FOCUS_CHUNK_END: _u }, Symbol.toStringTag, { value: "Module" }));
typeof navigator < "u" && navigator.platform.indexOf("Mac") > -1;
const vu = kr(), xu = kr(), Do = { ...au, ACTION_UNDO: vu, ACTION_REDO: xu }, { TEXT: en, PARAGRAPH: mu, LINK: yu, END: bu } = Io, { ACTION_SET_PROPERTY: Ne, ACTION_INSERT: Cr, ACTION_WRAP: Fo, ACTION_UNWRAP: wu, ACTION_TYPE: ku, ACTION_PATCH: Cu } = Do, { PROPS_TOGGLE: Kn, PROPS_BLOCK: Su, PROPS_REPLACE: Eu, PROPS_UPDATE: No, PROPS_CHUNK: Tu } = Lo;
function Au(n, t) {
  n.getCursor()[1] ? n.exec(Ne, { mode: Kn, props: t }) : n.exec(Cr, { mode: Kn, props: t, tag: en });
}
function wn(n, t) {
  n.exec(Ne, { mode: No, props: t });
}
function Iu(n, t, e) {
  n.exec(Ne, { mode: No, target: Tu, cursor: e, props: t });
}
function pe(n, t) {
  n.exec(Ne, { target: Su, props: t });
}
function kn(n, t) {
  const [, e] = n.getCursor();
  n.exec(e ? Fo : Cr, t);
}
function Lu(n, t) {
  n.exec(Fo, t);
}
function me(n, t) {
  n.exec(wu, t);
}
function li(n, t) {
  n.exec(Cu, t);
}
function Ge(n, t) {
  n.getCursor()[0] || n.resetCursor(), n.exec(Cr, t);
}
function Du(n, t) {
  n.exec(ku, t);
}
function Gn(n, t) {
  const [e, r] = t;
  n.paint({ id: e.start || e.id, pos: e.pos }, r);
}
function Po(n, t, e) {
  t = t || en;
  const [r] = n.getCursor(), i = n.getTape();
  let o = i.nextIndex(r.id), s = i.getChunkAt(o);
  for (; s && s.type !== t; ) e && e(s), o = i.nextIndex(s.id), s = i.getChunkAt(o);
  return s;
}
function Fu(n) {
  const [t, e] = n.getCursor(), r = n.getTape(), i = r.getChunk(t.id);
  Po(n, en, (o) => {
    const s = r.getParent({ id: o.id, pos: 0 }, (a) => a.type === yu);
    (o.type === mu || o.type === bu || s) && (e && e.pos === (i.text && i.text.length) || !e) && (n.setCursor(e || t), Ge(n, { tag: en, mode: Kn }), n.setCursor(t, e));
  });
}
function Nu(n, t) {
  const e = Po(n, t);
  e && n.setCursor({ id: e.id, pos: 0 });
}
function Pu(n) {
  n.exec(Ne, { mode: Eu, props: {} });
}
const { ACTION_UNDO: Ou, ACTION_REDO: Mu } = Do, { IMAGE: ci, LINK: ui, UL: Ru, OL: Bu, RULER: zu, SUBSCRIPT: Cn, SUPERSCRIPT: Sn } = Io, { FOCUS_CHUNK_END: Hu } = Lo, Uu = { bulleted: Ru, numbered: Bu }, qu = 20;
class Ku extends Mc {
  in;
  _router;
  constructor(t) {
    super({ writable: t, async: !1 }), this._router = new Rc(super.setState.bind(this), [], {});
    const e = this.in = new Bc();
    e.on("create-new", ({ reset: r }) => {
      const { _history: i } = this.getState();
      this.setValue(""), r && i.reset();
    }), e.on("undo", () => {
      const { document: r } = this.getState();
      r.exec(Ou);
    }), e.on("redo", () => {
      const { document: r } = this.getState();
      r.exec(Mu);
    }), e.on("cut", () => {
      this.setState({ _clipboard: "cut" }), this.setStateAsync({ _clipboard: null });
    }), e.on("copy", () => {
      this.setState({ _clipboard: "copy" }), this.setStateAsync({ _clipboard: null });
    }), e.on("paste", () => {
      this.setState({ _clipboard: "paste" }), this.setStateAsync({ _clipboard: null });
    }), e.on("set-text-format", (r) => {
      const { document: i } = this.getState();
      Au(i, r);
    }), e.on("set-text-style", ({ tag: r }) => {
      const { document: i, cursorState: o } = this.getState();
      o.tag === "blockquote" && (r = "p"), pe(i, { tag: r });
    }), e.on("set-font-family", ({ fontFamily: r }) => {
      const { document: i } = this.getState();
      wn(i, { fontFamily: r });
    }), e.on("set-font-size", ({ fontSize: r }) => {
      const { document: i } = this.getState();
      wn(i, { fontSize: r });
    }), e.on("set-text-color", (r) => {
      const { document: i } = this.getState();
      wn(i, r);
    }), e.on("align", ({ align: r }) => {
      const { document: i } = this.getState();
      pe(i, { align: r });
    }), e.on("set-line-height", ({ lineHeight: r }) => {
      const { document: i } = this.getState();
      pe(i, { lineHeight: r });
    }), e.on("indent", ({ step: r }) => {
      const { document: i, cursorState: o } = this.getState(), s = o.indent || 0, a = Math.max(0, s + (r || qu));
      pe(i, { indent: a });
    }), e.on("outdent", ({ step: r }) => {
      const { document: i, cursorState: o } = this.getState(), s = o.indent || 0, a = Math.max(0, s + (-r || -20));
      pe(i, { indent: a });
    }), e.on("subscript", () => {
      const { document: r } = this.getState(), [i] = r.getCursor();
      if (r.getTape().getParent(i, (o) => o.type === Cn)) {
        me(r, { tag: Cn });
        return;
      }
      kn(r, { tag: Cn });
    }), e.on("superscript", () => {
      const { document: r } = this.getState(), [i] = r.getCursor();
      if (r.getTape().getParent(i, (o) => o.type === Sn)) {
        me(r, { tag: Sn });
        return;
      }
      kn(r, { tag: Sn });
    }), e.on("insert-list", ({ type: r }) => {
      const { document: i } = this.getState();
      Ge(i, { tag: Uu[r] });
    }), e.on("insert-link", ({ url: r }) => {
      const { document: i } = this.getState();
      kn(i, { tag: ui, props: { url: r || "" }, mode: Hu });
    }), e.on("update-link", ({ id: r, url: i }) => {
      const { document: o } = this.getState();
      li(o, { id: r, props: { url: i } });
    }), e.on("delete-link", () => {
      const { document: r } = this.getState();
      me(r, { tag: ui });
    }), e.on("insert-image", (r) => {
      const { document: i } = this.getState(), [o, s] = i.getCursor(), a = i.getTape().getChunk(o.id).type === ci, u = { uid: r.id, url: r.value, width: r.width, height: r.height };
      o.id === s?.id && a ? li(i, { id: o.id, props: u }) : Ge(i, { tag: ci, props: u });
    }), e.on("resize-image", ({ id: r, width: i, height: o }) => {
      const { document: s } = this.getState();
      Iu(s, { width: i, height: o }, { id: r, pos: 0 });
    }), e.on("insert-line", () => {
      const { document: r } = this.getState();
      Ge(r, { tag: zu });
    }), e.on("clear-text-format", () => {
      const { document: r } = this.getState();
      Pu(r);
    }), e.on("toggle-fullscreen-mode", ({ mode: r }) => {
      const { fullscreenMode: i } = this.getState();
      this.setState({ fullscreenMode: typeof r == "boolean" ? r : !i });
    }), e.on("toggle-layout-mode", ({ mode: r }) => {
      if (!r) {
        const { layoutMode: i } = this.getState();
        r = i === "classic" ? "document" : "classic";
      }
      this.setState({ layoutMode: r });
    }), e.on("print", () => {
      this.setState({ _print: !0 }), this.setStateAsync({ _print: !1 });
    }), e.on("import", (r) => {
      r.html && this.setValue(r.html);
    }), e.on("export", (r) => new Promise((i, o) => {
      const s = r.options || {}, a = s.format || "docx";
      if (a !== "docx" && a !== "pdf") {
        o(new Error(`Unsupported export format: ${a}`));
        return;
      }
      const u = `${s.url || "https://export.dhtmlx.com/richtext"}/export/${a}`, l = `${s.fileName || "data"}.${a}`;
      fetch(u, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ html: this.getValue() }) }).then((c) => c.blob()).then((c) => {
        s.download !== !1 ? Hc(c, l) : r.result = c, i(!0);
      }).catch((c) => {
        console.error("Export failed:", c), o(c);
      });
    })), e.on("show-popup", (r) => {
      const { type: i } = r;
      if (i === null) {
        this.setState({ popup: null });
        return;
      }
      const { document: o, selection: s } = this.getState(), [a] = o.getCursor(), u = s.getBox(a.id);
      this.setState({ popup: { pos: u, ...r } });
    }), e.on("toggle-shortcut-info", ({ mode: r }) => {
      const { _shortcuts: i } = this.getState();
      this.setState({ _shortcuts: typeof r == "boolean" ? r : !i });
    });
  }
  _mergeStyles(t = {}) {
    const e = zc(), r = {};
    for (const i in e) r[i] = { ...e[i], ...t["*"], ...t[i] };
    return r;
  }
  init(t) {
    t.defaultStyles = this._mergeStyles(t.defaultStyles), this._router.init({ document: null, selection: null, history: null, popup: null, cursorState: {}, _clipboard: null, _history: null, _print: !1, _shortcuts: !1, ...t });
  }
  setState(t, e) {
    return this._router.setState(t, e);
  }
  setStateAsync(t) {
    this._router.setStateAsync(t);
  }
  getValue(t) {
    const { document: e } = this.getState();
    return e.getValue(t);
  }
  setValue(t, e) {
    const { document: r } = this.getState();
    r.setValue(t, e);
  }
  preInit(t, e) {
    this.setState({ document: t, _history: e });
  }
  postInit(t) {
    this.setState({ selection: t });
  }
  updateHistory(t) {
    this.setState({ history: t });
  }
  skipAction(t) {
    const { _history: e } = this.getState();
    e.skip(t);
  }
  setCursor(t, e, r) {
    const { document: i } = this.getState();
    i.setCursor(t, e, r);
  }
  updateCursorState(t) {
    const { document: e } = this.getState(), [r, i] = e.getCursor(), o = e.getTape().getProps(r, i, t);
    this.setState({ cursorState: o });
  }
}
const En = { undo: { id: "undo", type: "button", tooltip: "Undo", hotkey: "Ctrl+Z", icon: "wxo-undo" }, redo: { id: "redo", type: "button", tooltip: "Redo", hotkey: "Ctrl+Y", icon: "wxo-redo" }, style: { id: "style", type: "richselect", tooltip: "Style", options: [{ id: "p", label: "Paragraph" }, { id: "h1", label: "Heading 1" }, { id: "h2", label: "Heading 2" }, { id: "h3", label: "Heading 3" }, { id: "h4", label: "Heading 4" }, { id: "h5", label: "Heading 5" }, { id: "h6", label: "Heading 6" }] }, "font-family": { id: "font-family", type: "richselect", tooltip: "Font family", options: [{ id: "Roboto", label: "Roboto" }, { id: "Arial", label: "Arial" }, { id: "Georgia", label: "Georgia" }, { id: "Tahoma", label: "Tahoma" }, { id: "Times New Roman", label: "Times New Roman" }, { id: "Verdana", label: "Verdana" }] }, "font-size": { id: "font-size", type: "richselect", tooltip: "Font size", options: [{ id: "12px", label: "12" }, { id: "14px", label: "14" }, { id: "16px", label: "16" }, { id: "18px", label: "18" }, { id: "20px", label: "20" }, { id: "24px", label: "24" }, { id: "28px", label: "28" }, { id: "32px", label: "32" }, { id: "36px", label: "36" }] }, bold: { id: "bold", type: "button", tooltip: "Bold", hotkey: "Ctrl+B", icon: "wxo-bold" }, italic: { id: "italic", type: "button", tooltip: "Italic", hotkey: "Ctrl+I", icon: "wxo-italic" }, underline: { id: "underline", type: "button", tooltip: "Underline", hotkey: "Ctrl+U", icon: "wxo-underline" }, strike: { id: "strike", type: "button", tooltip: "Strikethrough", hotkey: "Ctrl+Shift+X", icon: "wxo-strike" }, subscript: { id: "subscript", type: "button", tooltip: "Subscript", icon: "wxo-subscript" }, superscript: { id: "superscript", type: "button", tooltip: "Superscript", icon: "wxo-superscript" }, "text-color": { id: "text-color", type: "colorpicker", tooltip: "Text color", icon: "wxo-text-color" }, "background-color": { id: "background-color", type: "colorpicker", tooltip: "Background color", icon: "wxo-background-color" }, align: { id: "align", type: "richselect", tooltip: "Align", icon: "wxo-align-left", options: [{ id: "left", label: "Left", icon: "wxo-align-left" }, { id: "center", label: "Center", icon: "wxo-align-center" }, { id: "right", label: "Right", icon: "wxo-align-right" }, { id: "justify", label: "Justify", icon: "wxo-align-justify" }] }, indent: { id: "indent", type: "button", tooltip: "Indent", icon: "wxo-indent" }, outdent: { id: "outdent", type: "button", tooltip: "Outdent", icon: "wxo-unindent" }, "line-height": { id: "line-height", type: "richselect", tooltip: "Line height", icon: "wxo-line-height", options: [{ id: "1", label: "1.0" }, { id: "1.25", label: "1.25" }, { id: "1.5", label: "1.5" }, { id: "2", label: "2.0" }, { id: "3", label: "3.0" }] }, quote: { id: "quote", type: "button", tooltip: "Quote", icon: "wxo-quote" }, "bulleted-list": { id: "bulleted-list", type: "button", tooltip: "Bulleted list", icon: "wxo-list-bulleted" }, "numbered-list": { id: "numbered-list", type: "button", tooltip: "Numbered list", icon: "wxo-list-numbered" }, link: { id: "link", type: "button", tooltip: "Insert link", hotkey: "Ctrl+K", icon: "wxo-link" }, image: { id: "image", type: "button", tooltip: "Insert image", icon: "wxo-image" }, line: { id: "line", type: "button", tooltip: "Insert horizontal line", icon: "wxo-hr" }, clear: { id: "clear", type: "button", tooltip: "Clear formatting", icon: "wxo-format-clear" }, print: { id: "print", type: "button", tooltip: "Print", hotkey: "Ctrl+P", icon: "wxo-print" }, fullscreen: { id: "fullscreen", type: "button", tooltip: "Fullscreen mode", icon: "wxo-fullscreen" }, mode: { id: "mode", type: "richselect", tooltip: "Layout mode", icon: "wxo-fit-width", options: [{ id: "classic", label: "Classic mode", icon: "wxo-fit-width" }, { id: "document", label: "Document mode", icon: "wxo-fit-document" }] }, shortcuts: { id: "shortcuts", type: "button", tooltip: "Keyboard shortcuts", icon: "wxo-help" } }, Gu = ["undo", "redo", "separator", "style", "separator", "font-family", "font-size", "separator", "bold", "italic", "underline", "strike", "separator", "text-color", "background-color", "separator", "align", "line-height", "outdent", "indent", "separator", "bulleted-list", "numbered-list", "quote", "separator", "link", "image", "separator", "clear", "separator", "fullscreen", "mode"];
function jn(n, t, e) {
  return n === "style" ? "p" : n === "line-height" ? "1.25" : n === "font-family" ? e[t.tag]?.["font-family"] || e.p["font-family"] : n === "font-size" ? e[t.tag]?.["font-size"] || e.p["font-size"] : n === "text-color" ? e[t.tag]?.color || "var(--wx-color-font)" : n === "background-color" ? e[t.tag]?.background || "var(--wx-background)" : null;
}
const ju = [{ id: "#000000", label: "Black" }, { id: "#212121", label: "Dark gray 3" }, { id: "#363636", label: "Dark gray 2" }, { id: "#4D4D4D", label: "Dark gray 1" }, { id: "#666666", label: "Gray" }, { id: "#7F7F7F", label: "Medium gray" }, { id: "#999999", label: "Light gray 3" }, { id: "#B3B3B3", label: "Light gray 2" }, { id: "#D9D9D9", label: "Light gray 1" }, { id: "#FFFFFF", label: "White" }, { id: "#FFE6E6", label: "Light red 3" }, { id: "#FFF0E6", label: "Light orange 3" }, { id: "#FFFBE6", label: "Light yellow 3" }, { id: "#F1FFE6", label: "Light lime 3" }, { id: "#E6FFE6", label: "Light green 3" }, { id: "#E6FFF9", label: "Light teal 3" }, { id: "#E6FFFF", label: "Light cyan 3" }, { id: "#E6F2FF", label: "Light blue 3" }, { id: "#EBE6FF", label: "Light indigo 3" }, { id: "#FCE6FF", label: "Light magenta 3" }, { id: "#FFCCCC", label: "Light red 2" }, { id: "#FFE0CC", label: "Light orange 2" }, { id: "#FFF7CC", label: "Light yellow 2" }, { id: "#E3FFCC", label: "Light lime 2" }, { id: "#CCFFCC", label: "Light green 2" }, { id: "#CCFFF4", label: "Light teal 2" }, { id: "#CCFFFF", label: "Light cyan 2" }, { id: "#CCE6FF", label: "Light blue 2" }, { id: "#D6CCFF", label: "Light indigo 2" }, { id: "#F9CCFF", label: "Light magenta 2" }, { id: "#FF9999", label: "Light red 1" }, { id: "#FFC299", label: "Light orange 1" }, { id: "#FFF099", label: "Light yellow 1" }, { id: "#C7FF99", label: "Light lime 1" }, { id: "#99FF99", label: "Light green 1" }, { id: "#99FFE9", label: "Light teal 1" }, { id: "#99FFFF", label: "Light cyan 1" }, { id: "#99CCFF", label: "Light blue 1" }, { id: "#AD99FF", label: "Light indigo 1" }, { id: "#F399FF", label: "Light magenta 1" }, { id: "#FF6666", label: "Medium red 2" }, { id: "#FFA366", label: "Medium orange 2" }, { id: "#FFE866", label: "Medium yellow 2" }, { id: "#ABFF66", label: "Medium lime 2" }, { id: "#66FF66", label: "Medium green 2" }, { id: "#66FFDD", label: "Medium teal 2" }, { id: "#66FFFF", label: "Medium cyan 2" }, { id: "#66B3FF", label: "Medium blue 2" }, { id: "#8566FF", label: "Medium indigo 2" }, { id: "#ED66FF", label: "Medium magenta 2" }, { id: "#FF3333", label: "Medium red 1" }, { id: "#FF8533", label: "Medium orange 1" }, { id: "#FFE133", label: "Medium yellow 1" }, { id: "#8FFF33", label: "Medium lime 1" }, { id: "#33FF33", label: "Medium green 1" }, { id: "#33FFD2", label: "Medium teal 1" }, { id: "#33FFFF", label: "Medium cyan 1" }, { id: "#3399FF", label: "Medium blue 1" }, { id: "#5C33FF", label: "Medium indigo 1" }, { id: "#E733FF", label: "Medium magenta 1" }, { id: "#FF0000", label: "Red" }, { id: "#FF6600", label: "Orange" }, { id: "#FFDA00", label: "Yellow" }, { id: "#73FF00", label: "Lime" }, { id: "#00FF00", label: "Green" }, { id: "#00FFC7", label: "Teal" }, { id: "#00FFFF", label: "Cyan" }, { id: "#0080FF", label: "Blue" }, { id: "#3300FF", label: "Indigo" }, { id: "#E200FF", label: "Magenta" }, { id: "#CC0000", label: "Dark red" }, { id: "#CC5200", label: "Dark orange" }, { id: "#CCA000", label: "Dark yellow" }, { id: "#59CC00", label: "Dark lime" }, { id: "#00CC00", label: "Dark green" }, { id: "#00CC9F", label: "Dark teal" }, { id: "#00CCCC", label: "Dark cyan" }, { id: "#0066CC", label: "Dark blue" }, { id: "#2900CC", label: "Dark indigo" }, { id: "#B400CC", label: "Dark magenta" }], Vu = 20, Yu = [{ id: "file", text: "File", data: [{ id: "new", text: "New", icon: "wxo-document", action: "create-new" }, { id: "import", text: "Import", icon: "wxo-import" }, { id: "export", text: "Export", icon: "wxo-export", data: [{ id: "docx", text: "DOCX" }, { id: "pdf", text: "PDF" }], action: "export" }, { id: "print", text: "Print", icon: "wxo-print", subtext: "Ctrl+P" }] }, { id: "edit", text: "Edit", data: [{ id: "undo", text: "Undo", icon: "wxo-undo", subtext: "Ctrl+Z" }, { id: "redo", text: "Redo", icon: "wxo-redo", subtext: "Ctrl+Y" }, { type: "separator" }, { id: "cut", text: "Cut", icon: "wxo-content-cut", subtext: "Ctrl+X" }, { id: "copy", text: "Copy", icon: "wxo-content-copy", subtext: "Ctrl+C" }, { id: "paste", text: "Paste", icon: "wxo-content-paste", subtext: "Ctrl+V" }] }, { id: "view", text: "View", data: [{ id: "classic", text: "Classic mode", icon: "wxo-fit-width", action: "toggle-layout-mode" }, { id: "document", text: "Document mode", icon: "wxo-fit-document", action: "toggle-layout-mode" }, { type: "separator" }, { id: "fullscreen", text: "Fullscreen mode", icon: "wxo-fullscreen", action: "toggle-fullscreen-mode" }] }, { id: "insert", text: "Insert", data: [{ id: "link", text: "Link", icon: "wxo-link", action: "show-popup", subtext: "Ctrl+K" }, { id: "image", text: "Image", icon: "wxo-image", action: "insert-image" }, { id: "line", text: "Horizontal line", icon: "wxo-hr", action: "insert-line" }] }, { id: "format", text: "Format", data: [{ id: "text", text: "Text", icon: "wxo-bold", data: [{ id: "bold", text: "Bold", icon: "wxo-bold", action: "set-text-format", subtext: "Ctrl+B" }, { id: "italic", text: "Italic", icon: "wxo-italic", action: "set-text-format", subtext: "Ctrl+I" }, { id: "underline", text: "Underline", icon: "wxo-underline", action: "set-text-format", subtext: "Ctrl+U" }, { id: "strike", text: "Strikethrough", icon: "wxo-strike", action: "set-text-format", subtext: "Ctrl+Shift+X" }, { id: "subscript", text: "Subscript", icon: "wxo-subscript" }, { id: "superscript", text: "Superscript", icon: "wxo-superscript" }, { type: "separator" }, { id: "text-style", text: "Style", icon: "wxo-paragraph", data: [{ id: "p", text: "Paragraph" }, { id: "h1", text: "Heading 1" }, { id: "h2", text: "Heading 2" }, { id: "h3", text: "Heading 3" }, { id: "h4", text: "Heading 4" }, { id: "h5", text: "Heading 5" }, { id: "h6", text: "Heading 6" }], action: "set-text-style" }, { type: "separator" }, { id: "font-family", text: "Font family", icon: "wxo-empty", data: [{ id: "Roboto", text: "Roboto" }, { id: "Arial", text: "Arial" }, { id: "Georgia", text: "Georgia" }, { id: "Tahoma", text: "Tahoma" }, { id: "Times New Roman", text: "Times New Roman" }, { id: "Verdana", text: "Verdana" }], action: "set-font-family" }, { id: "font-size", text: "Font size", icon: "wxo-empty", data: [{ id: "12px", text: "12" }, { id: "14px", text: "14" }, { id: "16px", text: "16" }, { id: "18px", text: "18" }, { id: "20px", text: "20" }, { id: "24px", text: "24" }, { id: "28px", text: "28" }, { id: "32px", text: "32" }, { id: "36px", text: "36" }], action: "set-font-size" }] }, { id: "align", text: "Align", icon: "wxo-align-center", data: [{ id: "left", text: "Left", icon: "wxo-align-left" }, { id: "center", text: "Center", icon: "wxo-align-center" }, { id: "right", text: "Right", icon: "wxo-align-right" }, { id: "justify", text: "Justified", icon: "wxo-align-justify" }], action: "align" }, { id: "line-height", text: "Line height", icon: "wxo-line-height", data: [{ id: "1", text: "1.0" }, { id: "1.25", text: "1.25" }, { id: "1.5", text: "1.5" }, { id: "2", text: "2.0" }, { id: "3", text: "3.0" }], action: "set-line-height" }, { id: "indent", icon: "wxo-indent", text: "Indent" }, { id: "outdent", icon: "wxo-unindent", text: "Outdent" }, { type: "separator" }, { id: "lists", text: "Lists", icon: "wxo-list-bulleted", data: [{ id: "bulleted", text: "Bulleted list", icon: "wxo-list-bulleted" }, { id: "numbered", text: "Numbered list", icon: "wxo-list-numbered" }], action: "insert-list" }, { id: "blockquote", text: "Quote", icon: "wxo-quote", action: "set-text-style" }, { type: "separator" }, { id: "clear", text: "Clear formatting", icon: "wxo-format-clear", action: "clear-text-format" }] }, { id: "help", text: "Help", data: [{ id: "shortcuts", text: "Keyboard shortcuts", icon: "wxo-help", action: "toggle-shortcut-info" }] }], di = { align: "align", "set-text-style": "tag", "set-font-family": "fontFamily", "set-font-size": "fontSize", "set-line-height": "lineHeight", "insert-list": "type", "show-popup": "type", "toggle-layout-mode": "mode", "toggle-shortcut-info": "mode" };
function Oo(n, t) {
  if (!n || !n.length || !t) return null;
  for (const e of n) if (e.data && Array.isArray(e.data)) {
    if (e.data.some((i) => i.id === t.id)) return e;
    const r = Oo(e.data, t);
    if (r) return r;
  }
  return null;
}
function Wu(n, t) {
  const e = t.action, r = t.context || [], i = e.id;
  let o = e.action;
  if (e.action || (o = Oo(r.data, e)?.action || i), o === "insert-image") {
    tn(n, "image").handler();
    return;
  }
  if (o === "import") {
    tn(n, "docx").handler();
    return;
  }
  const s = {};
  o === "set-text-format" ? s[i] = !0 : o === "indent" || o === "outdent" ? s.step = Vu : o === "export" ? s.options = { format: i } : di[o] && (s[di[o]] = o === "toggle-shortcut-info" ? !0 : i), n.exec(o, s);
}
function Mo(n, t) {
  return t.map((e) => e.data && e.data.length > 0 ? { ...e, data: Mo(n, e.data || []) } : { ...e, handler: e.handler || (({ action: r, context: i }) => Wu(n, { action: r, context: i })) });
}
function Ju(n) {
  return Mo(n, Yu);
}
let Ro;
function Xu() {
  if (typeof window > "u") return !0;
  const n = location.hostname, t = ["ZGh0bWx4LmNvbQ==", "ZGh0bWx4Y29kZS5jb20=", "d2ViaXhjb2RlLmNvbQ==", "d2ViaXguaW8=", "cmVwbC5jbw==", "Y3NiLmFwcA==", "cmVwbGl0LmRldg=="];
  for (let e = 0; e < t.length; e++) {
    const r = window.atob(t[e]);
    if (r === n || n.endsWith("." + r)) return !0;
  }
  return !1;
}
Ro = Xu();
function Zu() {
  return Ro;
}
const { CTRL: ge, SHIFT: Qu, K: $u, P: td, Y: ed, Z: fi } = Ga, { ACTION_UNDO: nd, ACTION_REDO: hi } = gl;
function rd(n, t) {
  const e = new ja(t);
  return e.add(ge + fi, (r) => r.exec(nd)), e.add(ge + Qu + fi, (r) => r.exec(hi)), e.add(ge + ed, (r) => r.exec(hi)), e.add(ge + $u, (r, i) => {
    i.preventDefault(), n.exec("show-popup", { type: "link" });
  }), e.add(ge + td, () => n.exec("print")), e;
}
function id(n, t, e) {
  const r = new ClipboardEvent("copy", {
    clipboardData: new DataTransfer()
  });
  gr(n, t ? "cut" : "copy", r), navigator.clipboard.write([
    new window.ClipboardItem({
      "text/plain": r.clipboardData.getData("text/plain"),
      "text/html": r.clipboardData.getData("text/html")
    })
  ]).catch((i) => e(i));
}
function od(n, t) {
  navigator.clipboard.readText().then((e) => {
    const r = new ClipboardEvent("copy", {
      clipboardData: new DataTransfer()
    });
    r.clipboardData.setData("text/plain", e), gr(n, "paste", r);
  }).catch((e) => t(e));
}
function sd(n, t) {
  const e = new ResizeObserver((r) => {
    requestAnimationFrame(() => t(r[0].contentRect));
  });
  return e.observe(n), {
    destroy() {
      e.disconnect();
    }
  };
}
function Bo(n, t) {
  return n.map((e) => {
    const r = t(e);
    return e.data && e.data.length && (r.data = Bo(e.data, t)), r;
  });
}
function zo(n, t) {
  const e = [];
  return n.forEach((r) => {
    if (r.data) {
      const i = zo(r.data, t);
      i.length && e.push({ ...r, data: i });
    } else
      t(r) && e.push(r);
  }), e;
}
let ad = 1;
function Ho(n) {
  return Bo(n, (t) => ({ ...t, id: t.id || ad++ }));
}
const ld = {};
function cd(n) {
  return ld[n];
}
var ud = /* @__PURE__ */ D("<i></i>"), dd = /* @__PURE__ */ D('<span class="wx-value svelte-xfznf6"> </span>'), fd = /* @__PURE__ */ D('<span class="wx-subtext svelte-xfznf6"> </span>'), hd = /* @__PURE__ */ D('<i class="wx-sub-icon wxi-angle-right svelte-xfznf6"></i>'), pd = /* @__PURE__ */ D("<div><!> <!> <!> <!></div>");
function gd(n, t) {
  Z(t, !0);
  let e = I(t, "showSub", 15, !1), r = I(t, "activeItem", 15, null);
  function i() {
    e(t.item.data ? t.item.id : !1), r(this);
  }
  var o = pd();
  o.__click = function(...c) {
    t.onclick?.apply(this, c);
  };
  var s = P(o);
  B(s, () => t.item.icon, (c) => {
    var f = ud();
    q(() => ht(f, `wx-icon ${t.item.icon ?? ""} svelte-xfznf6`)), y(c, f);
  });
  var a = K(s, 2);
  B(
    a,
    () => t.item.type,
    (c) => {
      var f = $();
      const d = /* @__PURE__ */ j(() => cd(t.item.type));
      var h = U(f);
      Js(h, () => p(d), (g, _) => {
        _(g, {
          get item() {
            return t.item;
          }
        });
      }), y(c, f);
    },
    (c) => {
      var f = dd(), d = P(f);
      q(() => ct(d, t.item.text)), y(c, f);
    }
  );
  var u = K(a, 2);
  B(u, () => t.item.subtext, (c) => {
    var f = fd(), d = P(f);
    q(() => ct(d, t.item.subtext)), y(c, f);
  });
  var l = K(u, 2);
  B(l, () => t.item.data, (c) => {
    var f = hd();
    y(c, f);
  }), q(() => {
    ht(o, `wx-item ${(t.item.css || "") ?? ""} svelte-xfznf6`), et(o, "data-id", t.item.id);
  }), Gt("mouseenter", o, i), y(n, o), Q();
}
V(["click"]);
var _d = /* @__PURE__ */ D('<div class="wx-separator svelte-1tqohog"></div>'), vd = /* @__PURE__ */ D("<!> <!>", 1), xd = /* @__PURE__ */ D('<div data-wx-menu="true"></div>');
function Uo(n, t) {
  Z(t, !0);
  let e = I(t, "left", 3, 0), r = I(t, "top", 3, 0), i = I(t, "at", 3, "bottom"), o = I(t, "parent", 3, null), s = I(t, "mount", 3, null), a = I(t, "context", 3, null), u = I(t, "css", 3, ""), l = H(-1e4), c = H(-1e4), f = H(20), d = H(void 0), h = H(void 0), g = H(!1), _ = H(null);
  function v() {
    const k = bo(p(h), o(), i(), e(), r());
    k && (T(l, M(k.x)), T(c, M(k.y)), T(f, M(k.z)), T(d, M(k.width)));
  }
  s() && s()(v), yt(v);
  function w() {
    T(g, !1);
  }
  function x() {
    t.onclick && t.onclick({ action: null });
  }
  const A = /* @__PURE__ */ j(() => Ho(t.options));
  Lt(() => {
    v(o());
  });
  var S = xd();
  Mt(S, 21, () => p(A), (k) => k.id, (k, E) => {
    var O = vd(), L = U(O);
    B(
      L,
      () => p(E).type === "separator",
      (z) => {
        var b = _d();
        y(z, b);
      },
      (z) => {
        gd(z, {
          get item() {
            return p(E);
          },
          get showSub() {
            return p(g);
          },
          set showSub(b) {
            T(g, M(b));
          },
          get activeItem() {
            return p(_);
          },
          set activeItem(b) {
            T(_, M(b));
          },
          onclick: (b) => {
            if (!p(E).data && !b.defaultPrevented) {
              const m = {
                context: a(),
                action: p(E),
                event: b
              };
              p(E).handler && p(E).handler(m), t.onclick && t.onclick(m), b.stopPropagation();
            }
          }
        });
      }
    );
    var F = K(L, 2);
    B(F, () => p(E).data && p(g) === p(E).id, (z) => {
      Uo(z, {
        get css() {
          return u();
        },
        get options() {
          return p(E).data;
        },
        at: "right-overlap",
        get parent() {
          return p(_);
        },
        get context() {
          return a();
        },
        get onclick() {
          return t.onclick;
        }
      });
    }), y(k, O);
  }), Rt(S, (k, E) => Fe(k, E), () => ({ callback: x, modal: !0 })), ot(S, (k) => T(h, k), () => p(h)), q(() => {
    ht(S, `wx-menu ${u() ?? ""} svelte-1tqohog`), et(S, "style", `position:absolute;top:${p(c) ?? ""}px;left:${p(l) ?? ""}px;width:${p(d) ?? ""};z-index:${p(f) ?? ""}`);
  }), Gt("mouseleave", S, w), y(n, S), Q();
}
var md = /* @__PURE__ */ D('<span data-menu-ignore="true"><!></span>'), yd = /* @__PURE__ */ D("<!> <!>", 1);
function bd(n, t) {
  Z(t, !0);
  let e = I(t, "at", 3, "bottom"), r = I(t, "resolver", 3, null), i = I(t, "dataKey", 3, "contextId"), o = I(t, "filter", 3, null), s = I(t, "css", 3, "");
  var a = /* @__PURE__ */ j(() => Nt(u) !== null && o() ? zo(t.options, (x) => o()(x, Nt(u))) : t.options), u = H(null), l = H(null);
  let c = H(0), f = H(0);
  function d(x) {
    T(l, null), t.onclick && t.onclick(x);
  }
  function h(x, A) {
    let S = null;
    for (; x && x.dataset && !S; )
      S = x.dataset[A], x = x.parentNode;
    return S ? xo(S) : null;
  }
  function g(x, A) {
    if (!x) {
      T(l, null);
      return;
    }
    if (x.defaultPrevented) return;
    const S = x.target;
    S && S.dataset && S.dataset.menuIgnore || (T(c, x.clientX + 1), T(f, x.clientY + 1), T(u, M(typeof A < "u" ? A : h(S, i()))), !(r() && (T(u, M(r()(Nt(u), x))), !Nt(u))) && (T(l, M(S)), x.preventDefault()));
  }
  var _ = yd(), v = U(_);
  B(v, () => t.children, (x) => {
    var A = md();
    A.__click = g;
    var S = P(A);
    ut(S, () => t.children ?? at), y(x, A);
  });
  var w = K(v, 2);
  return B(w, () => Nt(l), (x) => {
    br(x, { children: (S, k) => {
      let E = () => k?.().mount;
      var O = $(), L = U(O);
      Vi(L, () => Nt(l), (F) => {
        Uo(F, {
          get css() {
            return s();
          },
          get at() {
            return e();
          },
          get top() {
            return p(f);
          },
          get left() {
            return p(c);
          },
          get mount() {
            return E();
          },
          get parent() {
            return Nt(l);
          },
          get context() {
            return Nt(u);
          },
          onclick: d,
          get options() {
            return Nt(a);
          }
        });
      }), y(S, O);
    }, $$slots: { default: !0 } });
  }), y(n, _), Q({ show: g });
}
V(["click"]);
var wd = (n, t, e) => t(n, p(e), !0), kd = /* @__PURE__ */ D("<button> </button>"), Cd = /* @__PURE__ */ D("<div></div> <!>", 1);
function Sd(n, t) {
  Z(t, !0);
  let e, r = I(t, "css", 3, ""), i = I(t, "menuCss", 3, "");
  const o = /* @__PURE__ */ j(() => Ho(t.options));
  let s = H(void 0), a = H(M([]));
  function u(g) {
    T(s, null), t.onclick && t.onclick(g);
  }
  function l(g, _, v) {
    _.data && _.data.length ? p(s) && v ? T(s, null) : (T(a, M(_.data)), T(s, M(_.id)), e.show(g, _)) : (e.show(null), v ? (t.onclick && t.onclick({ action: _ }), T(s, null)) : T(s, -1));
  }
  function c(g, _) {
    p(s) && l(g, _);
  }
  var f = Cd(), d = U(f);
  Mt(d, 21, () => p(o), (g) => g.id, (g, _) => {
    var v = kd();
    v.__click = [wd, l, _];
    var w = P(v);
    q(() => {
      ht(v, `wx-item ${(p(s) === p(_).id ? "wx-active" : "") ?? ""} svelte-1siwlw5`), ct(w, p(_).text);
    }), Gt("mouseenter", v, (x) => c(x, p(_))), y(g, v);
  });
  var h = K(d, 2);
  ot(
    bd(h, {
      get css() {
        return i();
      },
      onclick: u,
      get options() {
        return p(a);
      }
    }),
    (g) => e = g,
    () => e
  ), q(() => ht(d, `wx-menubar ${r() ?? ""} svelte-1siwlw5`)), y(n, f), Q();
}
V(["click"]);
V(["click"]);
V(["contextmenu"]);
function Ed(n) {
  const t = n.cloneNode(!0);
  t && (t.classList.add("wx-printed-area"), document.body.appendChild(t), window.print(), document.body.removeChild(t));
}
function qo(n, t = []) {
  const e = [
    "wx-richtext-toolbar",
    "wx-richtext-menubar",
    "wx-link-form",
    "wx-link-light-form"
  ];
  t.length > 0 && e.push(...t);
  let r = n;
  for (; r; ) {
    if (r.classList) {
      for (const i of e)
        if (r.classList.contains(i))
          return !0;
    }
    r = r.parentElement;
  }
  return !1;
}
const Sr = typeof navigator < "u" && (navigator.platform && navigator.platform.indexOf("Mac") > -1 || navigator.userAgentData && navigator.userAgentData.platform === "macOS");
function Er(n) {
  const t = [
    ["Ctrl+", "⌘"],
    ["Alt+", "⌥"],
    ["Shift+", "⇧"]
  ];
  let e = n;
  for (const [r, i] of t)
    e = e.replaceAll(r, i);
  return e;
}
var Td = /* @__PURE__ */ D('<div class="wx-richtext-menubar svelte-1cvd7a9"><!></div>');
function Ad(n, t) {
  Z(t, !0);
  const e = ft("wx-i18n").getGroup("richtext"), r = /* @__PURE__ */ j(() => i(Ju(t.api)));
  function i(a) {
    return a.map((u) => {
      const l = { ...u };
      return l.text && (l.text = e(l.text)), l.data && Array.isArray(l.data) && (l.data = i(l.data)), Sr && l.subtext && (l.subtext = Er(l.subtext)), l;
    });
  }
  var o = Td(), s = P(o);
  Sd(s, {
    menuCss: "wx-richtext-menu",
    get options() {
      return p(r);
    }
  }), y(n, o), Q();
}
const Id = 400, Ld = 200;
let Zt = null, Tr = null;
function pi({ getTooltip: n, setTooltip: t }, e, r, i = !1) {
  if (clearTimeout(Tr), i) {
    clearTimeout(Zt), t(null);
    return;
  }
  let o = n();
  if (o && o.target !== e) {
    clearTimeout(Zt), t({ target: e, label: r });
    return;
  }
  Zt = setTimeout(() => {
    t({ target: e, label: r });
  }, Id);
}
function Ko(n) {
  clearTimeout(Zt), Tr = setTimeout(() => {
    n(null);
  }, Ld);
}
function Dd() {
  clearTimeout(Zt), clearTimeout(Tr);
}
function Fd(n, t) {
  const { label: e, setTooltip: r, getTooltip: i } = t, o = (c) => c.querySelector(".wx-dropdown") !== null || c.nextElementSibling?.classList.contains("wx-portal");
  function s(c) {
    pi(
      { getTooltip: i, setTooltip: r },
      c,
      e,
      o(c)
    );
  }
  function a(c) {
    !i() && !o(c) && (clearTimeout(Zt), pi({ getTooltip: i, setTooltip: r }, c, e));
  }
  function u() {
    Ko(r);
  }
  function l() {
    clearTimeout(Zt), r(null);
  }
  return Array.from(n.children).forEach((c) => {
    const f = () => s(c), d = () => a(c);
    c.addEventListener("mouseenter", f), c.addEventListener("mousemove", d), c.addEventListener("mouseleave", u), c.addEventListener("click", l);
  }), {
    destroy() {
      Dd();
    }
  };
}
var Nd = /* @__PURE__ */ D('<div class="wx-toolbar-element svelte-u697x8"><!></div>');
function Ar(n, t) {
  Z(t, !0);
  const e = ft("wx-i18n").getGroup("richtext"), r = /* @__PURE__ */ j(() => e(t.button.tooltip || t.button.label) || ""), i = /* @__PURE__ */ j(() => t.button.hotkey ? ` (${Sr ? Er(t.button.hotkey) : t.button.hotkey})` : ""), o = /* @__PURE__ */ j(() => `${p(r)}${p(i)}`);
  var s = Nd(), a = P(s);
  ut(a, () => t.children ?? at), Rt(s, (u, l) => Fd(u, l), () => ({ label: p(o), ...t.tooltip })), y(n, s), Q();
}
function Pd(n, t) {
  Z(t, !0);
  const e = te(), r = () => lt(d, "$fullscreenMode", e), i = () => lt(c, "$cursorState", e), o = () => lt(h, "$document", e), s = () => lt(f, "$history", e), a = 20, { SUBSCRIPT: u, SUPERSCRIPT: l } = or, {
    cursorState: c,
    history: f,
    fullscreenMode: d,
    document: h
  } = t.api.getReactiveState(), g = /* @__PURE__ */ j(() => t.button.id === "fullscreen" ? `wxo-fullscreen${r() ? "-exit" : ""}` : t.button.icon || ""), _ = /* @__PURE__ */ j(() => t.button.css || ""), v = /* @__PURE__ */ j(() => {
    let A;
    if ((t.button.id === "bold" || t.button.id === "italic" || t.button.id === "underline" || t.button.id === "strike") && (A = i()[t.button.id]), t.button.id === "quote" && (A = i().tag === "blockquote"), t.button.id === "fullscreen" && (A = r()), (t.button.id === "subscript" || t.button.id === "superscript") && i()) {
      const [S] = o().getCursor();
      A = o().getTape().getParent(S, (k) => k.type === (t.button.id === "subscript" ? u : l));
    }
    return A ? "active" : "";
  }), w = /* @__PURE__ */ j(() => t.button.id === "undo" ? s() ? !s()[0] : !0 : t.button.id === "redo" ? s() ? !s()[1] : !0 : t.button.id === "outdent" ? !i().indent : !1);
  function x() {
    switch (t.button.id) {
      case "undo":
        t.api.exec("undo", {});
        break;
      case "redo":
        t.api.exec("redo", {});
        break;
      case "bold":
      case "italic":
      case "underline":
      case "strike":
        t.api.exec("set-text-format", { [t.button.id]: !0 });
        break;
      case "subscript":
        t.api.exec("subscript", {});
        break;
      case "superscript":
        t.api.exec("superscript", {});
        break;
      case "indent":
        t.api.exec("indent", { step: a });
        break;
      case "outdent":
        t.api.exec("outdent", { step: a });
        break;
      case "bulleted-list":
        t.api.exec("insert-list", { type: "bulleted" });
        break;
      case "numbered-list":
        t.api.exec("insert-list", { type: "numbered" });
        break;
      case "link":
        t.api.exec("show-popup", { type: "link" });
        break;
      case "image":
        tn(t.api, "image").handler();
        break;
      case "line":
        t.api.exec("insert-line", {});
        break;
      case "clear":
        t.api.exec("clear-text-format", {});
        break;
      case "quote":
        t.api.exec("set-text-style", { tag: "blockquote" });
        break;
      case "fullscreen":
        t.api.exec("toggle-fullscreen-mode", {});
        break;
      case "print":
        t.api.exec("print", {});
        break;
      case "shortcuts":
        t.api.exec("toggle-shortcut-info", {});
        break;
      default:
        t.button.handler && t.button.handler();
        break;
    }
  }
  Ar(n, {
    get button() {
      return t.button;
    },
    get tooltip() {
      return t.tooltip;
    },
    children: (A, S) => {
      wo(A, {
        get text() {
          return t.button.label;
        },
        get css() {
          return p(_);
        },
        get icon() {
          return p(g);
        },
        onclick: x,
        get type() {
          return p(v);
        },
        get disabled() {
          return p(w);
        }
      });
    },
    $$slots: { default: !0 }
  }), Q();
}
function Od(n) {
  if (!n || n === "-" || !n.startsWith("#")) return !1;
  n = n.replace("#", ""), n.length === 3 && (n = n[0] + n[0] + n[1] + n[1] + n[2] + n[2]);
  const t = parseInt(n.substr(0, 2), 16) || 0, e = parseInt(n.substr(2, 2), 16) || 0, r = parseInt(n.substr(4, 2), 16) || 0;
  return (t * 299 + e * 587 + r * 114) / 1e3 > 120;
}
function Md(n, t) {
  if (!n) return "";
  const e = n.split(" ");
  if (e.length < 3) return t(n);
  const r = e.slice(0, 2).join(" "), i = e.slice(2).join(" ");
  return `${t(r)} ${i}`;
}
var Rd = /* @__PURE__ */ D('<div class="wx-colorpicker-cell svelte-cmm3m1"></div>'), Bd = /* @__PURE__ */ D('<div class="wx-colorpicker svelte-cmm3m1" tabindex="0"><div class="wx-colorpicker-preview svelte-cmm3m1"><i></i> <div class="wx-colorpicker-swatch svelte-cmm3m1"></div></div> <i class="wx-colorpicker-dropdown-icon wxi-menu-down svelte-cmm3m1"></i> <!></div>');
function zd(n, t) {
  Z(t, !0);
  const e = ft("wx-i18n").getGroup("richtext");
  let r = I(t, "disabled", 3, !1), i = I(t, "value", 7, ""), o = I(t, "defaultColor", 3, ""), s = I(t, "options", 3, ju), a = H(!1), u = H(null), l, c, f, d;
  function h(k) {
    f = k.navigate, d = k.keydown, l = k.navigate = (E, O) => (T(a, E !== null), p(a) && p(u).querySelector(".wx-dropdown") && T(a, !1), f?.(E, O)), c = k.keydown = (E, O) => {
      switch (E.code) {
        case "Enter":
          T(a, !0);
          break;
        case "Escape":
        case "Tab":
          T(a, !1);
          break;
      }
      return d?.(E, O);
    };
  }
  function g({ id: k }) {
    (k || k === 0) && (i(k), l(null), t.onchange && t.onchange({ value: i() }));
  }
  const _ = () => s().findIndex((k) => k.id === i());
  var v = Bd();
  v.__click = () => l?.(_()), v.__keydown = (k) => c?.(k, _());
  var w = P(v), x = P(w), A = K(x, 2), S = K(w, 4);
  B(S, () => !r(), (k) => {
    ko(k, {
      get items() {
        return s();
      },
      onready: h,
      onselect: g,
      children: (O, L) => {
        let F = () => L?.().option;
        var z = Rd();
        q(() => et(z, "title", Md(F().label, e) || F().id));
        const b = /* @__PURE__ */ j(() => Od(F().id));
        q(() => {
          et(z, "style", `background-color: ${F().id ?? ""}`), et(z, "data-id", F().id), dt(z, "wx-selected", F().id === i()), dt(z, "wx-light-color", p(b));
        }), y(O, z);
      },
      $$slots: { default: !0 }
    });
  }), Rt(v, (k, E) => Fe(k, E), () => () => T(a, !1)), ot(v, (k) => T(u, k), () => p(u)), q(() => {
    dt(v, "wx-disabled", r()), dt(v, "wx-active", p(a)), ht(x, `wx-colorpicker-icon ${t.icon ?? ""} svelte-cmm3m1`), et(A, "style", `background-color: ${(i() || o()) ?? ""}`);
  }), y(n, v), Q();
}
V(["click", "keydown"]);
var Hd = /* @__PURE__ */ D('<div class="wx-colorpicker-wrapper svelte-1kacsbh"><!></div>');
function Ud(n, t) {
  Z(t, !0);
  const e = te(), r = () => lt(o, "$cursorState", e), i = () => lt(s, "$defaultStyles", e), { cursorState: o, defaultStyles: s } = t.api.getReactiveState(), a = {
    "text-color": "color",
    "background-color": "background"
  }, u = /* @__PURE__ */ j(() => t.button.id === "text-color" ? "wxo-color-text" : "wxo-color-background"), l = /* @__PURE__ */ j(() => r()[a[t.button.id]] || jn(t.button.id, r(), i()));
  function c(f) {
    const { value: d } = f;
    if (!d) return;
    const h = a[t.button.id];
    t.api.exec("set-text-color", { [h]: d });
  }
  Ar(n, {
    get button() {
      return t.button;
    },
    get tooltip() {
      return t.tooltip;
    },
    children: (f, d) => {
      var h = Hd(), g = P(h), _ = /* @__PURE__ */ j(() => jn(t.button.id, r(), i()));
      zd(g, {
        get icon() {
          return p(u);
        },
        get value() {
          return p(l);
        },
        get defaultColor() {
          return p(_);
        },
        onchange: c
      }), y(f, h);
    },
    $$slots: { default: !0 }
  }), Q();
}
function qd(n, t, e) {
  n.stopPropagation(), t(""), e.onchange && e.onchange({ value: t() });
}
var Kd = /* @__PURE__ */ D("<i></i>"), Gd = /* @__PURE__ */ D('<span class="svelte-1ha4d5g"> </span>'), jd = /* @__PURE__ */ D('<span class="wx-placeholder svelte-1ha4d5g"> </span>'), Vd = /* @__PURE__ */ D('<i class="wx-icon wxi-close svelte-1ha4d5g"></i>'), Yd = /* @__PURE__ */ D('<i class="wx-icon wxi-menu-down svelte-1ha4d5g"></i>'), Wd = /* @__PURE__ */ D('<div class="wx-richselect svelte-1ha4d5g" tabindex="0"><div class="wx-label svelte-1ha4d5g"><!></div> <!> <!></div>');
function gi(n, t) {
  Z(t, !0);
  let e = I(t, "value", 15, ""), r = I(t, "options", 19, () => []), i = I(t, "textOptions", 3, null), o = I(t, "placeholder", 3, ""), s = I(t, "icon", 3, ""), a = I(t, "disabled", 3, !1), u = I(t, "error", 3, !1), l = I(t, "title", 3, ""), c = I(t, "textField", 3, "label"), f = I(t, "clear", 3, !1), d = H(!1), h = H(null), g, _, v, w;
  function x(b) {
    v = b.navigate, w = b.keydown, g = b.navigate = (m, C) => (T(d, m !== null), p(d) && p(h).querySelector(".wx-dropdown") && T(d, !1), v?.(m, C)), _ = b.keydown = (m, C) => {
      switch (m.code) {
        case "Enter":
          T(d, !0);
          break;
        case "Escape":
        case "Tab":
          T(d, !1);
          break;
      }
      return w?.(m, C);
    };
  }
  let A = /* @__PURE__ */ j(() => e() || e() === 0 ? (i() || r()).find((b) => b.id === e()) : null);
  function S({ id: b }) {
    (b || b === 0) && (e(b), g(null), t.onchange && t.onchange({ value: e() }));
  }
  const k = () => r().findIndex((b) => b.id === e());
  var E = Wd();
  E.__click = () => g?.(k()), E.__keydown = (b) => _?.(b, k());
  var O = P(E), L = P(O);
  B(
    L,
    s,
    (b) => {
      var m = Kd();
      q(() => ht(m, `wx-label-icon ${s() ?? ""} svelte-1ha4d5g`)), y(b, m);
    },
    (b) => {
      var m = $(), C = U(m);
      B(
        C,
        () => p(A),
        (N) => {
          var R = $(), J = U(R);
          B(
            J,
            () => t.children,
            (W) => {
              var G = $(), it = U(G);
              ut(it, () => t.children, () => p(A)), y(W, G);
            },
            (W) => {
              var G = Gd(), it = P(G);
              q(() => ct(it, p(A)[c()])), y(W, G);
            }
          ), y(N, R);
        },
        (N) => {
          var R = $(), J = U(R);
          B(
            J,
            o,
            (W) => {
              var G = jd(), it = P(G);
              q(() => ct(it, o())), y(W, G);
            },
            (W) => {
              var G = ce(" ");
              y(W, G);
            },
            !0
          ), y(N, R);
        },
        !0
      ), y(b, m);
    }
  );
  var F = K(O, 2);
  B(
    F,
    () => f() && !a() && e(),
    (b) => {
      var m = Vd();
      m.__click = [qd, e, t], y(b, m);
    },
    (b) => {
      var m = Yd();
      y(b, m);
    }
  );
  var z = K(F, 2);
  B(z, () => !a(), (b) => {
    ko(b, {
      get items() {
        return r();
      },
      onready: x,
      onselect: S,
      children: (C, N) => {
        let R = () => N?.().option;
        var J = $(), W = U(J);
        B(
          W,
          () => t.children,
          (G) => {
            var it = $(), bt = U(it);
            ut(bt, () => t.children, R), y(G, it);
          },
          (G) => {
            var it = ce();
            q(() => ct(it, R()[c()])), y(G, it);
          }
        ), y(C, J);
      },
      $$slots: { default: !0 }
    });
  }), Rt(E, (b, m) => Fe(b, m), () => () => T(d, !1)), ot(E, (b) => T(h, b), () => p(h)), q(() => {
    et(E, "title", l()), dt(E, "wx-error", u()), dt(E, "wx-disabled", a()), dt(E, "wx-nowrap", !t.children), dt(E, "wx-active", p(d));
  }), y(n, E), Q();
}
V(["click", "keydown"]);
var Jd = /* @__PURE__ */ D('<div class="wx-mode-label svelte-y6lk4b"><i></i> <div class="wx-label-text"> </div></div>'), Xd = /* @__PURE__ */ D("<div><!></div>");
function Zd(n, t) {
  Z(t, !0);
  const e = te(), r = () => lt(a, "$cursorState", e), i = () => lt(u, "$defaultStyles", e), o = () => lt(l, "$layoutMode", e), s = ft("wx-i18n").getGroup("richtext"), { cursorState: a, defaultStyles: u, layoutMode: l } = t.api.getReactiveState(), c = {
    style: "tag",
    "font-family": "fontFamily",
    "font-size": "fontSize",
    "line-height": "lineHeight"
  }, f = /* @__PURE__ */ j(() => t.button.options.map((x) => ({ ...x, label: s(x.label) })) || []), d = /* @__PURE__ */ j(() => {
    const x = c[t.button.id], A = r()[x];
    return A && A !== "blockquote" ? A : jn(t.button.id, r(), i());
  }), h = /* @__PURE__ */ j(() => o() === "classic" ? "wxo-fit-width" : "wxo-fit-document"), g = /* @__PURE__ */ j(() => r().align ? `wxo-align-${r().align}` : "wxo-align-left"), _ = /* @__PURE__ */ j(() => t.button.id === "mode" ? p(h) : t.button.id === "align" ? p(g) : t.button.icon || ""), v = /* @__PURE__ */ j(() => t.button.id === "mode" || t.button.id === "align");
  function w(x) {
    const { value: A } = x;
    if (A)
      switch (t.button.id) {
        case "line-height":
          t.api.exec("set-line-height", { lineHeight: A });
          break;
        case "font-family":
          t.api.exec("set-font-family", { fontFamily: A });
          break;
        case "font-size":
          t.api.exec("set-font-size", { fontSize: A });
          break;
        case "style":
          t.api.exec("set-text-style", { tag: A });
          break;
        case "mode":
          t.api.exec("toggle-layout-mode", { mode: A });
          break;
        case "align":
          t.api.exec("align", { align: A });
          break;
      }
  }
  Ar(n, {
    get button() {
      return t.button;
    },
    get tooltip() {
      return t.tooltip;
    },
    children: (x, A) => {
      var S = Xd(), k = P(S);
      B(
        k,
        () => p(v),
        (E) => {
          gi(E, {
            get options() {
              return p(f);
            },
            get value() {
              return p(d);
            },
            get icon() {
              return p(_);
            },
            onchange: w,
            children: (L, F = at) => {
              var z = Jd(), b = P(z), m = K(b, 2), C = P(m);
              q(() => {
                ht(b, `wx-icon ${F().icon ?? ""} svelte-y6lk4b`), ct(C, F().label);
              }), y(L, z);
            },
            $$slots: { default: !0 }
          });
        },
        (E) => {
          gi(E, {
            get options() {
              return p(f);
            },
            get value() {
              return p(d);
            },
            get icon() {
              return p(_);
            },
            onchange: w
          });
        }
      ), q(() => {
        ht(S, `wx-richselect-wrapper wx-${t.button.id ?? ""}-wrapper svelte-y6lk4b`), dt(S, "wx-richselect-wide", t.button.id === "font-family" || t.button.id === "style");
      }), y(x, S);
    },
    $$slots: { default: !0 }
  }), Q();
}
var Qd = /* @__PURE__ */ D('<div class="wx-separator svelte-1sg3tzl"></div>');
function $d(n) {
  var t = Qd();
  y(n, t);
}
var tf = /* @__PURE__ */ D('<div class="wx-tooltip svelte-1asv8n8"> </div>'), ef = /* @__PURE__ */ D('<div class="wx-tooltip-wrapper svelte-1asv8n8"><!></div>');
function nf(n, t) {
  Z(t, !0);
  let e = H(null), r = H(!1), i = H(M({ top: 0, left: 0 }));
  const o = () => p(e) && t.target && t.label;
  function s(c) {
    o() && (c ? setTimeout(
      () => {
        o() && (T(i, M(a())), T(r, !0));
      },
      1
    ) : T(i, M(a())));
  }
  function a() {
    const c = t.target.getBoundingClientRect(), f = p(e).getBoundingClientRect(), d = window.innerWidth;
    let h = c.left;
    return c.width > f.width ? h += (c.width - f.width) / 2 : h += c.width / 2 - f.width / 2, h = Math.max(0, h), h = Math.min(h, d - f.width), { top: c.bottom + 2, left: h };
  }
  yt(() => s(!0)), Lt(() => s());
  var u = $(), l = U(u);
  B(l, () => t.target && t.label, (c) => {
    var f = ef(), d = P(f);
    yr(d, {
      get top() {
        return p(i).top;
      },
      get left() {
        return p(i).left;
      },
      children: (h, g) => {
        var _ = tf(), v = P(_);
        ot(_, (w) => T(e, w), () => p(e)), q(() => ct(v, t.label)), y(h, _);
      },
      $$slots: { default: !0 }
    }), q(() => dt(f, "wx-visible", p(r))), y(c, f);
  }), y(n, u), Q();
}
const rf = (n) => n.preventDefault();
var of = /* @__PURE__ */ D('<div class="wx-richtext-toolbar svelte-1lilox1"><!></div> <!>', 1);
function sf(n, t) {
  Z(t, !0);
  let e = H(null);
  const r = {
    getTooltip: () => p(e),
    setTooltip: (f) => T(e, M(f))
  };
  function i(f) {
    return f.map((d) => d === "separator" ? { type: "separator" } : En[d]);
  }
  function o(f) {
    if (!f || !Array.isArray(f)) return i(Gu);
    const d = [];
    function h() {
      return d.length > 0 && d[d.length - 1].type === "separator";
    }
    function g(_) {
      _ && d.push(_);
    }
    for (let _ = 0; _ < f.length; (_ += 1) - 1) {
      const v = f[_];
      if (typeof v == "string") {
        if (v === "separator")
          h() || g({ type: "separator" });
        else {
          const w = En[v];
          w && g(w);
        }
        continue;
      }
      if (v.type === "button" || v.type === "richselect" || v.type === "colorpicker") {
        const w = En[v.id];
        if (w && w.type !== v.type) continue;
        g(w || (v.type === "button" ? v : null));
        continue;
      }
      v.type === "separator" && !h() && g({ type: "separator" });
    }
    return d;
  }
  const s = /* @__PURE__ */ j(() => o(t.items));
  var a = of(), u = U(a);
  u.__mousedown = [rf];
  var l = P(u);
  B(l, () => t.api, (f) => {
    var d = $(), h = U(d);
    Mt(h, 17, () => p(s), Ce, (g, _) => {
      var v = $(), w = U(v);
      B(
        w,
        () => p(_).type === "separator",
        (x) => {
          $d(x);
        },
        (x) => {
          var A = $(), S = U(A);
          Vi(S, () => p(_), (k) => {
            var E = $(), O = U(E);
            B(
              O,
              () => p(_).type === "colorpicker",
              (L) => {
                Ud(L, {
                  get api() {
                    return t.api;
                  },
                  get button() {
                    return p(_);
                  },
                  tooltip: r
                });
              },
              (L) => {
                var F = $(), z = U(F);
                B(
                  z,
                  () => p(_).type === "richselect",
                  (b) => {
                    Zd(b, {
                      get api() {
                        return t.api;
                      },
                      get button() {
                        return p(_);
                      },
                      tooltip: r
                    });
                  },
                  (b) => {
                    Pd(b, {
                      get api() {
                        return t.api;
                      },
                      get button() {
                        return p(_);
                      },
                      tooltip: r
                    });
                  },
                  !0
                ), y(L, F);
              }
            ), y(k, E);
          }), y(x, A);
        }
      ), y(g, v);
    }), y(f, d);
  });
  var c = K(u, 2);
  B(c, () => p(e), (f) => {
    br(f, {
      children: (d, h) => {
        nf(d, ca(() => p(e)));
      },
      $$slots: { default: !0 }
    });
  }), Gt("mouseleave", u, () => Ko((f) => T(e, M(f)))), y(n, a), Q();
}
V(["mousedown"]);
var af = /* @__PURE__ */ D('<div class="wx-resize-handler svelte-13nr9l6"></div>'), lf = /* @__PURE__ */ D('<div class="wx-resizer svelte-13nr9l6"></div>');
function cf(n, t) {
  Z(t, !0);
  let e = H(void 0), r = H(void 0), i = H(void 0), o = H(void 0), s, a, u = H(void 0), l = H(void 0);
  const c = 10, f = 10, d = {
    "top-left": { x: -1, y: -1, c: "nwse" },
    top: { x: 0, y: -1, c: "ns" },
    "top-right": { x: 1, y: -1, c: "nesw" },
    right: { x: 1, y: 0, c: "ew" },
    "bottom-right": { x: 1, y: 1, c: "nwse" },
    bottom: { x: 0, y: 1, c: "ns" },
    "bottom-left": { x: -1, y: 1, c: "nesw" },
    left: { x: -1, y: 0, c: "ew" }
  }, h = Object.entries(d), g = h.map((m) => {
    const C = m[1], N = [`cursor:${C.c}-resize;`];
    return C.x < 0 ? N.push(_("left", 0)) : C.x > 0 ? N.push(_("right", 0)) : N.push(_("left", "50%")), C.y < 0 ? N.push(_("top", 0)) : C.y > 0 ? N.push(_("bottom", 0)) : N.push(_("top", "50%")), N.join(";");
  });
  function _(m, C) {
    return `${m}:${C === 0 ? "var(--wx-image-resizer-marker-offset)" : `calc(${C} - var(--wx-image-resizer-marker-size)/2)`}`;
  }
  const v = (m) => {
    m.addEventListener("click", (C) => {
      const N = C.target;
      N.tagName === "IMG" && (p(u) !== N && (p(u) && F(), T(u, M(N)), p(u).classList.add("wx-image-active")), x(), w());
    });
  };
  function w() {
    T(i, M(p(u).offsetLeft)), T(o, M(p(u).offsetTop));
  }
  function x() {
    T(e, M(p(u).offsetWidth)), T(r, M(p(u).offsetHeight)), s = p(e) / p(r);
  }
  function A(m, C, N, R, J, W) {
    return m < 0 && (m = 0), C < 0 && (C = 0), R * J && (m = C * N, m < a.width + R * W && (m = a.width + R * W, C = m / N)), m = Math.round(m), C = Math.round(C), { width: m, height: C };
  }
  function S() {
    p(u).style.width = p(e) + "px", p(u).style.height = p(r) + "px", w();
  }
  function k(m) {
    a = {
      dir: this.getAttribute("data-dir"),
      width: p(e),
      height: p(r),
      left: p(i),
      top: p(o),
      x: m.clientX,
      y: m.clientY
    }, m.preventDefault();
  }
  function E(m) {
    if (a && a.dir) {
      const C = m.clientX - a.x, N = m.clientY - a.y, R = d[a.dir];
      let J = a.width + R.x * C, W = a.height + R.y * N;
      const G = A(J, W, s, R.x, R.y, C);
      T(e, M(Math.max(G.width, c))), T(r, M(Math.max(G.height, f))), R.x < 0 && p(e) && T(i, a.left - p(e) + a.width), R.y < 0 && p(r) && T(o, a.top - p(r) + a.height);
    }
  }
  function O(m) {
    a ? (a = !1, S(), s = p(e) / p(r), t.onresize && t.onresize({
      width: p(e),
      height: p(r),
      id: p(u).getAttribute("data-id") * 1
    })) : m.target !== p(l) && !qo(m.target) && F();
  }
  function L() {
    p(u) && !a && (x(), w());
  }
  const F = (m) => {
    p(u) && (m != p(u).dataset.id ? (p(u).classList.remove("wx-image-active"), T(u, null)) : (x(), w()));
  };
  var z = $();
  Gt("mousemove", ae, E), Gt("mouseup", ae, O), Gt("resize", ae, L);
  var b = U(z);
  return B(b, () => p(u), (m) => {
    var C = lf();
    Mt(C, 21, () => h, Ce, (N, R, J) => {
      var W = af();
      W.__mousedown = k, q(() => {
        et(W, "data-dir", p(R)[0]), et(W, "style", g[J]);
      }), y(N, W);
    }), ot(C, (N) => T(l, N), () => p(l)), q(() => et(C, "style", `left:${p(i) ?? ""}px;top:${p(o) ?? ""}px;width:${p(e) ?? ""}px;height:${p(r) ?? ""}px;`)), y(m, C);
  }), y(n, z), Q({ initArea: v, resize: L, resetArea: F });
}
V(["mousedown"]);
function uf(n, t) {
  if (n.key === "Escape") {
    t(), n.stopPropagation(), n.preventDefault();
    return;
  }
}
var df = /* @__PURE__ */ D('<div class="wx-shortcut-row svelte-gzsc8q"><span class="wx-shortcut-action"> </span> <span class="wx-shortcut-key svelte-gzsc8q"> </span></div>'), ff = /* @__PURE__ */ D('<div class="wx-shortcut-group svelte-gzsc8q"><div class="wx-shortcut-group-title svelte-gzsc8q"> </div> <div class="wx-shortcut-list svelte-gzsc8q"></div></div>'), hf = /* @__PURE__ */ D('<div class="wx-shortcut-container svelte-gzsc8q" tabindex="0"><div class="wx-shortcut-header svelte-gzsc8q"><div class="wx-shortcut-title svelte-gzsc8q"> </div> <i class="wxi-close wx-icon svelte-gzsc8q"></i></div> <div class="wx-shortcut-content svelte-gzsc8q"></div></div>'), pf = /* @__PURE__ */ D('<div class="wx-shortcut-popup svelte-gzsc8q"><!></div>');
function gf(n, t) {
  Z(t, !0);
  const e = te(), r = () => lt(a, "$selection", e), i = () => lt(s, "$document", e), o = ft("richtext-store"), { document: s, selection: a } = o.getReactiveState(), u = ft("wx-i18n").getGroup("richtext");
  let l = H(null);
  const c = [
    {
      group: "Text formatting",
      items: [
        { action: "Bold", hotkey: "Ctrl+B" },
        { action: "Italic", hotkey: "Ctrl+I" },
        { action: "Underline", hotkey: "Ctrl+U" },
        {
          action: "Strikethrough",
          hotkey: "Ctrl+Shift+X"
        }
      ]
    },
    {
      group: "Editing",
      items: [
        { action: "Undo", hotkey: "Ctrl+Z" },
        {
          action: "Redo",
          hotkey: "Ctrl+Y / Ctrl+Shift+Z"
        },
        { action: "Cut", hotkey: "Ctrl+X" },
        { action: "Copy", hotkey: "Ctrl+C" },
        { action: "Paste", hotkey: "Ctrl+V" }
      ]
    },
    {
      group: "Special actions",
      items: [
        { action: "Insert link", hotkey: "Ctrl+K" },
        { action: "Print", hotkey: "Ctrl+P" }
      ]
    }
  ];
  function f(_) {
    return Sr ? Er(_) : _;
  }
  function d() {
    o.exec("toggle-shortcut-info", { mode: !1 });
  }
  yt(() => (p(l)?.focus(), () => Gn(r(), i().getCursor())));
  var h = pf(), g = P(h);
  yr(g, {
    oncancel: d,
    children: (_, v) => {
      var w = hf();
      w.__keydown = [uf, d];
      var x = P(w), A = P(x), S = P(A);
      q(() => ct(S, u("Keyboard shortcuts")));
      var k = K(A, 2);
      k.__click = d;
      var E = K(x, 2);
      Mt(E, 21, () => c, Ce, (O, L) => {
        var F = ff(), z = P(F), b = P(z);
        q(() => ct(b, u(p(L).group)));
        var m = K(z, 2);
        Mt(m, 21, () => p(L).items, Ce, (C, N) => {
          var R = df(), J = P(R), W = P(J);
          q(() => ct(W, u(p(N).action)));
          var G = K(J, 2), it = P(G);
          q(() => ct(it, f(p(N).hotkey))), y(C, R);
        }), y(O, F);
      }), ot(w, (O) => T(l, O), () => p(l)), y(_, w);
    },
    $$slots: { default: !0 }
  }), y(n, h), Q();
}
V(["keydown", "click"]);
async function _f(n, t, e, r) {
  await navigator.clipboard.writeText(t.url), e({
    expire: 2e3,
    text: r("Link copied to clipboard")
  });
}
function vf(n, t) {
  if (n.key === "Escape") {
    t(n, "cancel"), n.stopPropagation(), n.preventDefault();
    return;
  }
  if (n.key === "Enter") {
    t(n, "save"), n.preventDefault();
    return;
  }
}
var xf = (n, t) => t(n, "save"), mf = (n, t) => t(n, "cancel"), yf = /* @__PURE__ */ D('<div class="wx-link-form-field svelte-w89zvf"><!></div> <i class="wx-link-icon wxi-check svelte-w89zvf"></i> <i class="wx-link-icon wxi-close svelte-w89zvf"></i>', 1), bf = (n, t) => t(n, "edit"), wf = (n, t) => t(n, "unlink"), kf = /* @__PURE__ */ D('<div class="wx-link-url svelte-w89zvf"><a target="blank" class="svelte-w89zvf"> </a></div> <i class="wx-link-icon wxo-edit svelte-w89zvf"></i> <i class="wx-link-icon wxo-content-copy svelte-w89zvf"></i> <i class="wx-link-icon wxo-unlink svelte-w89zvf"></i>', 1), Cf = /* @__PURE__ */ D('<div class="wx-link-light-form svelte-w89zvf"><!></div>');
function Sf(n, t) {
  Z(t, !0);
  let e = I(t, "edit", 7);
  const r = ft("wx-i18n").getGroup("richtext"), { showNotice: i } = ft("wx-helpers");
  function o(l, c) {
    l.stopPropagation(), c === "edit" ? e(!0) : (c === "save" || c === "cancel") && e(!1), t.onaction && t.onaction({ type: c });
  }
  function s({ value: l }) {
    t.onchange && t.onchange({ value: l, type: "url" });
  }
  var a = Cf();
  a.__keydown = [vf, o];
  var u = P(a);
  B(
    u,
    e,
    (l) => {
      var c = yf(), f = U(c), d = P(f);
      Hn(d, {
        onchange: s,
        get value() {
          return t.url;
        },
        focus: !0
      });
      var h = K(f, 2);
      h.__click = [xf, o];
      var g = K(h, 2);
      g.__click = [mf, o], y(l, c);
    },
    (l) => {
      var c = kf(), f = U(c), d = P(f), h = P(d), g = K(f, 2);
      g.__click = [bf, o];
      var _ = K(g, 2);
      _.__click = [_f, t, i, r];
      var v = K(_, 2);
      v.__click = [wf, o], q(() => {
        et(d, "href", t.url), et(d, "title", t.url), ct(h, t.url);
      }), y(l, c);
    }
  ), y(n, a), Q();
}
V(["keydown", "click"]);
function Ef(n, t) {
  if (n.key === "Escape") {
    t(n, "cancel"), n.stopPropagation(), n.preventDefault();
    return;
  }
  if (n.key === "Enter") {
    t(n, "save"), n.preventDefault();
    return;
  }
}
var Tf = (n, t) => t(n, "save"), Af = (n, t) => t(n, "cancel"), If = /* @__PURE__ */ D('<div class="wx-link-form svelte-1lwwwdc"><div class="wx-link-form-header svelte-1lwwwdc"><i class="wx-link-icon wxi-check svelte-1lwwwdc"></i> <i class="wx-link-icon wxi-close svelte-1lwwwdc"></i></div> <div class="wx-link-form-field svelte-1lwwwdc"><!></div> <div class="wx-link-form-field svelte-1lwwwdc"><!></div></div>');
function Lf(n, t) {
  Z(t, !0);
  const e = ft("wx-i18n").getGroup("richtext");
  function r(_, v) {
    _.stopPropagation(), t.onaction && t.onaction({ type: v });
  }
  function i({ value: _ }, v) {
    t.onchange && t.onchange({ value: _, type: v });
  }
  var o = If();
  o.__keydown = [Ef, r];
  var s = P(o), a = P(s);
  a.__click = [Tf, r];
  var u = K(a, 2);
  u.__click = [Af, r];
  var l = K(s, 2), c = P(l), f = /* @__PURE__ */ j(() => e("Enter text to display"));
  Hn(c, {
    get value() {
      return t.text;
    },
    onchange: (_) => i(_, "text"),
    get placeholder() {
      return p(f);
    }
  });
  var d = K(l, 2), h = P(d), g = /* @__PURE__ */ j(() => e("Paste link"));
  Hn(h, {
    get value() {
      return t.url;
    },
    onchange: (_) => i(_, "url"),
    get placeholder() {
      return p(g);
    },
    focus: !0
  }), y(n, o), Q();
}
V(["keydown", "click"]);
function Df(n, t) {
  Z(t, !0);
  const e = te(), r = () => lt(a, "$document", e), i = () => lt(u, "$selection", e), o = 6, s = ft("richtext-store"), { document: a, selection: u } = s.getReactiveState(), { LINK: l, TEXT: c, SPAN: f } = or;
  let d = H(""), h = H(""), g = H(null), _ = H(null);
  const v = /* @__PURE__ */ j(() => t.ctx?.chunk), w = /* @__PURE__ */ j(() => !!t.ctx?.image), x = /* @__PURE__ */ j(() => ({ ...A(p(v)) }));
  function A(C) {
    const N = C?.type !== l, [R, J] = p(_) || r().getCursor(), W = R && J && N;
    return {
      chunk: C,
      create: N,
      text: p(d) || "",
      url: p(h) || C?.props?.url || "",
      showLight: W || !N,
      edit: W ? !0 : N
    };
  }
  function S(C) {
    !p(x).create && !qo(C.target, ["wx-editor"]) && t.hide(), O();
  }
  function k() {
    p(w) || !p(g) || (p(g).removeAttribute("class"), s.skipAction(() => {
      me(r(), { tag: f });
    }), T(g, null));
  }
  function E() {
    const { url: C, create: N, text: R, showLight: J } = p(x), W = p(v)?.props?.url || "";
    k(), N && C && (p(w) || s.skipAction(() => Fu(r())), s.exec("insert-link", { url: C }), !J && !p(w) && Du(r(), R || C), Nu(r(), c), z()), !N && C && C !== W && s.exec("update-link", { id: p(v).id, url: C }), !C && !N && s.exec("delete-link", {}), b();
  }
  function O() {
    k(), p(x).showLight && T(h, M(p(v)?.props?.url || "")), p(x).create && (t.hide(), z()), b();
  }
  function L(C) {
    const { type: N } = C;
    switch (N) {
      case "unlink":
        s.exec("delete-link", {});
        break;
      case "save":
        E();
        break;
      case "cancel":
        O();
        break;
    }
  }
  function F({ value: C, type: N }) {
    N === "text" && T(d, M(C)), N === "url" && T(h, M(C));
  }
  function z() {
    const C = r().getCursor();
    Gn(i(), C);
  }
  function b() {
    T(d, ""), T(h, "");
  }
  yt(() => {
    const [C, N] = r().getCursor();
    if (!(p(w) || !N)) {
      if (p(x).create) {
        if (C.id !== N.id) return;
        if (s.skipAction(() => Lu(r(), { tag: f, props: { link: !0 } })), !p(g)) {
          const J = window.getSelection().getRangeAt(0);
          T(g, M(J.startContainer.parentNode)), p(g).className = "wx-link-selection";
        }
      }
      return p(_) || T(_, M(r().getCursor())), () => {
        if (p(w) || !p(g)) return;
        const R = r().getCursor();
        s.skipAction(() => {
          r().setCursor(...p(_)), me(r(), { tag: f }), r().setCursor(R), Gn(i(), R);
        });
      };
    }
  });
  var m = /* @__PURE__ */ j(() => t.pos.y + t.pos.height + (p(w) ? o : 0));
  yr(n, {
    get top() {
      return p(m);
    },
    get left() {
      return t.pos.x;
    },
    oncancel: S,
    children: (C, N) => {
      var R = $(), J = U(R);
      B(
        J,
        () => p(x).showLight,
        (W) => {
          var G = /* @__PURE__ */ j(() => !!p(x).edit);
          Sf(W, {
            get url() {
              return p(x).url;
            },
            get edit() {
              return p(G);
            },
            onaction: L,
            onchange: F
          });
        },
        (W) => {
          Lf(W, {
            get text() {
              return p(x).text;
            },
            get url() {
              return p(x).url;
            },
            onaction: L,
            onchange: F
          });
        }
      ), y(C, R);
    },
    $$slots: { default: !0 }
  }), Q();
}
function Ff(n, t) {
  const e = /* @__PURE__ */ j(() => t.popup.type), r = /* @__PURE__ */ j(() => t.popup.pos);
  var i = $(), o = U(i);
  B(o, () => p(e) === "link", (s) => {
    Df(s, {
      get pos() {
        return p(r);
      },
      get ctx() {
        return t.ctx;
      },
      get hide() {
        return t.hide;
      }
    });
  }), y(n, i);
}
var Nf = /* @__PURE__ */ D(`<style>@media print {
			body > * {
				display: none;
				padding: 0;
				margin: 0;
			}

			body .wx-printed-area {
				display: block !important;
				min-width: 100%;
				border: none !important;
				padding-right: 10px;
				box-sizing: border-box;
			}
		}</style>`);
function Pf(n, t) {
  Z(t, !0), yt(() => {
    Ed(t.target);
  }), rr((e) => {
    var r = Nf();
    y(e, r);
  }), Q();
}
function Of(n, t, e) {
  const r = p(t)?.chunk;
  (n.ctrlKey || n.metaKey) && r?.type === e && r.props.url && window.open(r.props.url, "_blank");
}
var Mf = /* @__PURE__ */ D('<div class="wx-mark svelte-19csswq"></div>'), Rf = /* @__PURE__ */ D('<!>  <div class="wx-richtext svelte-19csswq"><!> <!> <!> <div class="wx-editor-area svelte-19csswq"><div class="wx-editor-wrapper svelte-19csswq"><div class="wx-editor svelte-19csswq"><div class="wx-editor-content svelte-19csswq"></div> <!> <!></div></div></div> <!></div>', 1);
function Bf(n, t) {
  Z(t, !0);
  const e = te(), r = () => lt(x, "$layoutMode", e), i = () => lt(w, "$document", e), o = () => lt(k, "$_history", e), s = () => lt(S, "$_clipboard", e), a = () => lt(E, "$_print", e), u = () => lt(A, "$popup", e), l = () => lt(O, "$_shortcuts", e), { LINK: c, IMAGE: f, SPAN: d, OTHER: h } = or, g = ft("wx-i18n").getGroup("richtext"), { showNotice: _ } = ft("wx-helpers"), v = ft("richtext-store"), {
    document: w,
    layoutMode: x,
    popup: A,
    _clipboard: S,
    _history: k,
    _print: E,
    _shortcuts: O
  } = v.getReactiveState();
  let L = H(void 0), F = H(void 0), z = H(void 0), b = H(void 0), m = H(void 0);
  const C = /* @__PURE__ */ j(() => r() === "document"), { droparea: N } = v.getUploader().api, R = tn(v, "image").context, J = "TRIAL • ".repeat(60), W = {
    [c]: (X, st) => {
      T(m, M({ chunk: st })), it({ type: "link" }), p(b).resetArea();
    },
    [d]: (X, st) => {
      st.props.link || (T(m, M({ chunk: null })), bt());
    },
    [f]: (X) => {
      if (p(b).resetArea(X.id), X.target && X.target.parentNode.nodeName === "A") {
        const st = i().getTape(), Ft = st.getParent(X, (Yo) => Yo.type === c), _n = st.getChunk(Ft.id);
        T(m, M({ chunk: _n, image: !0 })), it({ type: "link", image: !0 });
        return;
      }
      T(m, M({ chunk: null, image: !0 })), bt();
    },
    [h]: () => {
      p(b).resetArea(), T(m, M({ chunk: null })), bt();
    }
  };
  function G(X) {
    const [st, Ft] = i().getCursor();
    p(F).render(p(L), i().getTape()), v.updateHistory(o().getState()), p(z).paint(st, Ft), X && v.exec("change", {});
  }
  function it(X) {
    v.exec("show-popup", X);
  }
  function bt() {
    v.exec("show-popup", { type: null });
  }
  function fn(X) {
    const { id: st, width: Ft, height: _n } = X;
    v.exec("resize-image", { id: st, width: Ft, height: _n });
  }
  function Pe(X) {
    X.name === "NotAllowedError" && _({
      expire: 4e3,
      text: g("Operation failed. Please check your browser's clipboard permissions.")
    });
  }
  function hn() {
    p(b).resize();
  }
  yt(() => {
    T(F, M(new dl(fl, hl))), T(z, M(new wa(p(L), (st, Ft) => {
      v.setCursor(st, Ft, !0), v.updateCursorState(W);
    }))), p(L).innerHTML = "", p(L).setAttribute("role", "textbox"), p(L).setAttribute("contenteditable", "true"), ["cut", "copy", "paste"].forEach((st) => p(L).addEventListener(st, (Ft) => gr(i(), st, Ft))), i().plugins.change.add(G), i().plugins.action.add(o().call.bind(o()));
    const X = rd(v, i());
    p(L).onkeydown = X.handler.bind(X), v.postInit(p(z)), i().getValue() !== "<p></p>" && G(), v.updateCursorState(W), p(b).initArea(p(L));
  }), Lt(() => {
    s() && (s() === "cut" || s() === "copy" ? id(i(), s() === "cut", Pe) : s() === "paste" && od(i(), Pe));
  });
  var pn = Rf(), Oe = U(pn);
  B(Oe, a, (X) => {
    Pf(X, {
      get target() {
        return p(L);
      }
    });
  });
  var Ir = K(Oe, 2), Lr = P(Ir);
  B(Lr, () => t.menubar, (X) => {
    Ad(X, { api: v });
  });
  var Dr = K(Lr, 2);
  B(Dr, () => t.toolbar, (X) => {
    sf(X, {
      api: v,
      get items() {
        return t.toolbar;
      }
    });
  });
  var Fr = K(Dr, 2);
  B(Fr, () => !Zu(), (X) => {
    var st = Mf();
    st.textContent = J, y(X, st);
  });
  var Nr = K(Fr, 2), Go = P(Nr), gn = P(Go), Me = P(gn);
  Me.__click = [Of, m, c], Rt(Me, (X, st) => sd(X, st), () => hn), ot(Me, (X) => T(L, X), () => p(L));
  var Pr = K(Me, 2);
  ot(cf(Pr, { onresize: fn }), (X) => T(b, M(X)), () => p(b));
  var jo = K(Pr, 2);
  B(jo, u, (X) => {
    Ff(X, {
      get popup() {
        return u();
      },
      get ctx() {
        return p(m);
      },
      hide: bt
    });
  }), Rt(gn, (X, st) => N(X, st), () => R);
  var Vo = K(Nr, 2);
  B(Vo, l, (X) => {
    gf(X, {});
  }), q(() => dt(gn, "wx-document-mode", p(C))), y(n, pn), Q();
}
V(["click"]);
var zf = /* @__PURE__ */ D('<div class="wx-fullscreen-mode-wrapper svelte-1p9eybs"></div>'), Hf = /* @__PURE__ */ D('<div class="wx-content-container svelte-1p9eybs"></div>'), Uf = /* @__PURE__ */ D('<!> <div class="wx-content-container svelte-1p9eybs"><!></div>', 1);
function qf(n, t) {
  Z(t, !0);
  const e = te(), r = () => lt(o, "$fullscreenMode", e), i = ft("richtext-store"), { fullscreenMode: o } = i.getReactiveState();
  let s = H(null), a = H(null);
  function u(h) {
    h.code === "Escape" && r() && i.exec("toggle-fullscreen-mode", { mode: !1 });
  }
  Lt(() => {
    p(s) && p(a) && p(s).appendChild(p(a));
  });
  var l = Uf();
  Gt("keydown", ae, u);
  var c = U(l);
  B(
    c,
    r,
    (h) => {
      br(h, {
        target: document.body,
        children: (g, _) => {
          var v = zf();
          ot(v, (w) => T(s, w), () => p(s)), y(g, v);
        },
        $$slots: { default: !0 }
      });
    },
    (h) => {
      var g = Hf();
      ot(g, (_) => T(s, _), () => p(s)), y(h, g);
    }
  );
  var f = K(c, 2), d = P(f);
  ut(d, () => t.children ?? at), ot(f, (h) => T(a, h), () => p(a)), y(n, l), Q();
}
const Kf = "wx-uploader-api";
function _i(n, t) {
  Array.from(n.target.files).forEach((r) => t(r));
}
var Gf = /* @__PURE__ */ D('<input type="file" class="input svelte-15jokro"> <!>', 1), jf = /* @__PURE__ */ D('<div class="dropzone svelte-15jokro"><span>Drop files here or  <span class="action svelte-15jokro">select files</span></span></div>'), Vf = /* @__PURE__ */ D('<div class="label svelte-15jokro"><input type="file" class="input svelte-15jokro"> <!></div>');
function Yf(n, t) {
  Z(t, !0);
  let e = I(t, "data", 31, () => M([])), r = I(t, "ready", 31, () => M(new Promise(() => ({})))), i = I(t, "accept", 3, ""), o = I(t, "multiple", 3, !0), s = I(t, "folder", 3, !1), a = I(t, "uploadURL", 3, ""), u = I(t, "apiOnly", 3, !1), l = I(t, "disabled", 3, !1), c = H(void 0), f = H(void 0), d = 0, h = {};
  const g = (b, m) => {
    l() || (m = m || {}, b.addEventListener("dragenter", () => {
      m.dragEnter && m.dragEnter(), E();
    }), b.addEventListener("dragleave", () => {
      m.dragEnter && m.dragLeave(), O();
    }), b.addEventListener("dragover", (C) => C.preventDefault(), !0), b.addEventListener(
      "drop",
      (C) => {
        C.preventDefault(), h = m, _(C), m.dragEnter && m.dragLeave();
      },
      !0
    ));
  };
  yt(() => {
    p(c).webkitdirectory = s();
  });
  function _(b) {
    Array.from(b.dataTransfer.items).forEach((C) => {
      const N = C.webkitGetAsEntry();
      N && v(N);
    }), T(f, !1), d = 0;
  }
  function v(b, m) {
    m = m || "", b.isFile ? b.file((C) => {
      w(C);
    }) : b.isDirectory && b.createReader().readEntries((N) => {
      N.forEach((R) => {
        v(R, m + R.name + "/");
      });
    });
  }
  function w(b) {
    const m = {
      ...h,
      id: xr(),
      status: "client",
      name: b.name,
      file: b
    };
    m.selected && m.selected(m), t.onchange && t.onchange(m), o() ? e([...e(), m]) : e([m]), A(m), p(c).value = "";
  }
  function x(b) {
    const m = new FormData();
    m.append("upload", b.file);
    const C = { method: "POST", body: m };
    return fetch(a(), C).then((N) => N.json()).then((N) => ({ id: b.id, ...N }), () => ({ id: b.id, status: "error" })).catch((N) => console.log(N));
  }
  function A(b) {
    if (!b) return;
    const m = typeof a() == "function" ? a()(b) : x(b);
    r(m.then((C) => {
      C.status = C.status || "server", k(b.id, C);
    }).catch((C) => {
      k(b.id, { status: "error", error: C });
    }));
  }
  function S() {
    let b = "server";
    for (let m = 0; m < e().length; (m += 1) - 1) {
      if (e()[m].status === "client") return "client";
      e()[m].status === "error" && (b = "error");
    }
    return b;
  }
  function k(b, m) {
    const C = e().findIndex((J) => J.id == b), N = e(e()[C] = { ...e()[C], ...m }, !0), R = { ...N, status: S() };
    N && N.uploaded && N.uploaded(R), t.onupload && t.onupload(R), N.temp && e(e().filter((J) => J.id != b));
  }
  function E() {
    d === 0 && T(f, !0), d += 1;
  }
  function O() {
    d -= 1, d === 0 && T(f, !1);
  }
  function L(b) {
    h = b || {}, p(c).click();
  }
  De(Kf, { open: L, getState: S, droparea: g });
  var F = $(), z = U(F);
  return B(
    z,
    u,
    (b) => {
      var m = Gf(), C = U(m);
      C.__change = [_i, w], ot(C, (R) => T(c, R), () => p(c));
      var N = K(C, 2);
      ut(N, () => t.children ?? at), q(() => {
        et(C, "accept", i()), C.multiple = o(), C.disabled = l();
      }), y(b, m);
    },
    (b) => {
      var m = Vf(), C = P(m);
      C.__change = [_i, w], ot(C, (R) => T(c, R), () => p(c));
      var N = K(C, 2);
      B(
        N,
        () => t.children,
        (R) => {
          var J = $(), W = U(J);
          ut(W, () => t.children, () => ({ open: L })), y(R, J);
        },
        (R) => {
          var J = jf(), W = P(J), G = K(P(W));
          G.__click = L, y(R, J);
        }
      ), Rt(m, (R) => g(R)), q(() => {
        dt(m, "active", p(f)), dt(m, "wx-disabled", l()), et(C, "accept", i()), C.multiple = o(), C.disabled = l();
      }), y(b, m);
    }
  ), y(n, F), Q({ droparea: g, getState: S, open: L });
}
V(["change", "click"]);
V(["click"]);
function Wf(n, t) {
  Z(t, !0);
  let e = I(t, "imageUploadUrl", 3, ""), r = I(t, "uploaderCtx", 15);
  const i = "https://export.dhtmlx.com/richtext/import/docx", o = {
    image: { accept: "image/*", fieldName: "upload" },
    docx: {
      accept: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      fieldName: "document"
    }
  };
  let s = H("image"), a = H(null), u = M({ image: null, docx: null });
  const l = /* @__PURE__ */ j(() => o[p(s)].accept || "");
  function c(g) {
    return g === "docx" || g === "doc" ? "docx" : "image";
  }
  function f(g) {
    return g.type === o.docx.accept ? "docx" : "image";
  }
  function d(g) {
    const _ = c(g);
    return u[_] || (_ === "docx" ? i : e());
  }
  function h(g) {
    const _ = f(g.file), v = o[_].fieldName, w = d(_), x = new FormData();
    return x.append(v, g.file), fetch(w, { method: "POST", body: x }).then((A) => A.json()).then((A) => ({ id: g.id, ...A }), () => ({ id: g.id, status: "error" })).catch((A) => console.log(A));
  }
  Lt(() => {
    r({
      api: p(a),
      getUploadUrl: d,
      setUploadUrl(g, _) {
        const v = c(g);
        u[v] = _;
      },
      resetUploadUrl(g) {
        if (!g) {
          u.image = null, u.docx = null;
          return;
        }
        const _ = c(g);
        u[_] = null;
      },
      openDialog(g, _) {
        p(a) && (T(s, M(c(g))), setTimeout(
          () => {
            p(a).open({
              uploaded: (v) => {
                _ && _(v);
              }
            });
          },
          0
        ));
      }
    });
  }), ot(
    Yf(n, {
      apiOnly: !0,
      uploadURL: h,
      get accept() {
        return p(l);
      },
      multiple: "false"
    }),
    (g) => T(a, M(g)),
    () => p(a)
  ), Q();
}
var Jf = /* @__PURE__ */ D("<!> <!>", 1);
function Xf(n, t) {
  Z(t, !0);
  let e = I(t, "imageUploadUrl", 3, ""), r = I(t, "value", 3, ""), i = I(t, "toolbar", 3, !0), o = I(t, "menubar", 3, !1), s = I(t, "defaultStyles", 19, () => ({})), a = I(t, "fullscreenMode", 3, !1), u = I(t, "layoutMode", 3, "classic"), l = I(t, "init", 3, null), c = /* @__PURE__ */ aa(t, [
    "$$slots",
    "$$events",
    "$$legacy",
    "imageUploadUrl",
    "value",
    "toolbar",
    "menubar",
    "defaultStyles",
    "fullscreenMode",
    "layoutMode",
    "init"
  ]), f = H(void 0);
  const d = new Ku(ha);
  let h = d.in;
  const g = /-/g;
  let _ = new Oc((G, it) => {
    const bt = "on" + G.replace(g, "");
    c[bt] && c[bt](it);
  });
  h.setNext(_);
  const v = d.getState.bind(d), w = d.getReactive.bind(d), x = () => ({ data: d }), A = h.exec, S = (G) => _ = _.setNext(G), k = h.intercept.bind(h), E = h.on.bind(h), O = h.detach.bind(h), L = (G) => d.getValue(G), F = (G, it) => d.setValue(G, it), z = (G) => G ? new Promise((it) => setTimeout(() => it(p(f)), 1)) : p(f), b = {
    exec: A,
    setNext: S,
    intercept: k,
    on: E,
    detach: O,
    getState: v,
    getReactiveState: w,
    getStores: x,
    getValue: L,
    setValue: F,
    getUploader: z
  };
  De("richtext-store", {
    getState: d.getState.bind(d),
    getReactiveState: d.getReactive.bind(d),
    exec: h.exec.bind(h),
    postInit: d.postInit.bind(d),
    setCursor: d.setCursor.bind(d),
    updateCursorState: d.updateCursorState.bind(d),
    updateHistory: d.updateHistory.bind(d),
    skipAction: d.skipAction.bind(d),
    getUploader: () => p(f)
  });
  let m = !0;
  const C = () => {
    d.init({
      defaultStyles: s(),
      layoutMode: u(),
      fullscreenMode: a()
    }), m && (N(), l() && l()(b), m = !1);
  };
  C(), Lt(C);
  function N() {
    const G = new ol();
    d.preInit(G, new pl()), G.setValue(r());
  }
  var R = Jf(), J = U(R);
  Wf(J, {
    get imageUploadUrl() {
      return e();
    },
    get uploaderCtx() {
      return p(f);
    },
    set uploaderCtx(G) {
      T(f, M(G));
    }
  });
  var W = K(J, 2);
  return kc(W, {
    words: { ...wr, ...Eo },
    optional: !0,
    children: (G, it) => {
      var bt = $(), fn = U(bt);
      B(fn, () => p(f), (Pe) => {
        qf(Pe, {
          children: (hn, pn) => {
            ic(hn, {
              children: (Oe, Ir) => {
                Bf(Oe, {
                  api: b,
                  get toolbar() {
                    return i();
                  },
                  get menubar() {
                    return o();
                  },
                  get defaultStyles() {
                    return s();
                  }
                });
              },
              $$slots: { default: !0 }
            });
          },
          $$slots: { default: !0 }
        });
      }), y(G, bt);
    },
    $$slots: { default: !0 }
  }), y(n, R), Q({
    getState: v,
    getReactiveState: w,
    getStores: x,
    exec: A,
    setNext: S,
    intercept: k,
    on: E,
    detach: O,
    getValue: L,
    setValue: F,
    getUploader: z
  });
}
var Zf = /* @__PURE__ */ D('<link rel="stylesheet" href="https://cdn.dhtmlx.com/fonts/wxo/wxo-icons.css">');
function Qf(n, t) {
  Z(t, !0);
  let e = I(t, "fonts", 3, !0);
  var r = $();
  rr((o) => {
    var s = $(), a = U(s);
    B(a, e, (u) => {
      var l = Zf();
      y(u, l);
    }), y(o, s);
  });
  var i = U(r);
  B(
    i,
    () => t.children,
    (o) => {
      ai(o, {
        get fonts() {
          return e();
        },
        children: (s, a) => {
          var u = $(), l = U(u);
          ut(l, () => t.children), y(s, u);
        },
        $$slots: { default: !0 }
      });
    },
    (o) => {
      ai(o, {
        get fonts() {
          return e();
        }
      });
    }
  ), y(n, r), Q();
}
mo(So);
function $f(n, t, e) {
  const r = document.createElement("DIV");
  r.className = "wx-theme", n.appendChild(r);
  let i = window.getComputedStyle(r).getPropertyValue("--wx-theme-name");
  return n.removeChild(r), (t && t !== i || !t && !i && e) && (i && n.classList.remove(`wx-${i}-theme`), i = t || e, n.classList.add(`wx-${i}-theme`)), i;
}
const vi = {
  material: Qf
};
class rh {
  api;
  config;
  container;
  _richtext;
  constructor(t, e) {
    this.container = typeof t == "string" ? document.querySelector(t) : t, this.config = e, this._init();
  }
  destructor() {
    Ks(this._richtext), this._richtext = this.api = null;
  }
  getValue(t) {
    return this.api.getValue(t);
  }
  setValue(t, e) {
    this.api.setValue(t, e);
  }
  setConfig(t) {
    this.config = { ...this.config, ...t }, this._init();
  }
  setLocale(t) {
    this.setConfig({ locale: t });
  }
  _init() {
    this._richtext && this.destructor();
    const t = $f(
      this.container,
      this.config.theme?.name,
      "material"
    ), e = /* @__PURE__ */ new Map([
      ["wx-i18n", mr(this.config.locale)],
      ["wx-theme", t]
    ]);
    vi[t] && Br(vi[t], {
      target: this.container,
      props: { fonts: this.config.theme?.fonts }
    }), this._richtext = Br(Xf, {
      target: this.container,
      props: this.config,
      context: e,
      intro: !1
    }), this.api = this._richtext;
  }
}
const ih = {
  fromHTML: fo,
  toHTML: co
}, oh = {
  fromText: ll,
  toText: al
};
const sh = {
  en: { ...wr, ...Eo },
  de: { ...wc, ...Pc },
  cn: { ...vc, ...Nc }
};
export {
  rh as Richtext,
  Gu as defaultToolbarButtons,
  ih as html,
  sh as locales,
  oh as text
};
