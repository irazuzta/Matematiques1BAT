/* Trigonometria: figures i laboratoris de la teoria (docs/trigonometria).
 *
 *   <div class="trig-fig" data-fig="nom" ...></div>   figura estàtica
 *   <div class="trig-semblanca"></div>                triangles semblants (Tales)
 *   <div class="trig-unit" data-mode="raons|reduccio|equacio" data-rao="sin|cos|tan"
 *        data-angle="150" data-k="0.5"></div>        circumferència goniomètrica
 *   <div class="trig-ambigu" data-alpha="30" data-b="4" data-a="3"></div>
 *   <div class="trig-onada" data-f="sin|cos"></div>    de la circumferència a la gràfica
 *   <div class="trig-graph" data-f="sin|cos|tan" data-x="-2,2" data-k="0.5"></div>
 *
 * Tot es dibuixa amb SVG i classes CSS (trig-lab.css), de manera que els
 * colors s'adapten al mode clar i al mode fosc.
 */
(function () {
  "use strict";

  var NS = "http://www.w3.org/2000/svg";
  var DEG = Math.PI / 180;
  /* Mode d'impressió (?print=1): el fa servir llibre/figures.js per fer les
     «fotografies» de les figures per al llibre en PDF. Els interactius es
     dibuixen en un estat fix (o en diverses vinyetes) i sense controls. */
  var PRINT = typeof location !== "undefined" && /[?&]print=1\b/.test(location.search);
  if (PRINT && typeof document !== "undefined") document.documentElement.classList.add("trig-print");

  /* ---------------- utilitats ---------------- */

  function mk(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) if (attrs[k] !== undefined && attrs[k] !== null) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }
  function tex(s) {
    if (window.katex) {
      try {
        return window.katex.renderToString(s, { throwOnError: false });
      } catch (e) {
        /* text pla */
      }
    }
    return s;
  }
  function num(x, d) {
    if (d === undefined) d = 3;
    if (Math.abs(x) < 0.5 * Math.pow(10, -d)) x = 0;
    var s = x.toFixed(d);
    if (s.indexOf(".") >= 0) s = s.replace(/0+$/, "").replace(/\.$/, "");
    if (s === "-0") s = "0";
    return s.replace(".", "{,}");
  }
  function fix(x, d) {
    return x.toFixed(d).replace(".", "{,}");
  }
  function mod360(a) {
    a = a % 360;
    return a < 0 ? a + 360 : a;
  }

  /* Valors exactes dels angles notables (múltiples de 30° i de 45°). */
  var R3 = "\\tfrac{\\sqrt3}{2}", R2 = "\\tfrac{\\sqrt2}{2}", H = "\\tfrac12", T3 = "\\tfrac{\\sqrt3}{3}";
  var EXACT = {
    0: ["0", "1", "0"], 30: [H, R3, T3], 45: [R2, R2, "1"], 60: [R3, H, "\\sqrt3"], 90: ["1", "0", null],
  };
  function exact(a) {
    a = mod360(Math.round(a));
    var q = Math.floor(a / 90), r = a % 90, ref, s = [1, 1, 1];
    if (a % 30 !== 0 && a % 45 !== 0) return null;
    if (q === 0) ref = r;
    else if (q === 1) { ref = r === 0 ? 90 : 90 - r; s = [1, -1, -1]; }
    else if (q === 2) { ref = r; s = [-1, -1, 1]; }
    else { ref = r === 0 ? 90 : 90 - r; s = [-1, 1, -1]; }
    if (a === 90) return EXACT[90];
    if (a === 180) return ["0", "-1", "0"];
    if (a === 270) return ["-1", "0", null];
    var v = EXACT[ref];
    return v.map(function (t, i) {
      if (t === null) return null;
      if (t === "0") return "0";
      return (s[i] < 0 ? "-" : "") + t;
    });
  }
  function radTex(a) {
    // angle en graus -> radians en funció de pi si és "bonic"
    var g = gcd(Math.round(a), 180);
    var n = Math.round(a) / g, d = 180 / g;
    if (Math.abs(a - Math.round(a)) > 1e-9) return null;
    if (n === 0) return "0";
    if (d > 12) return null;
    var nn = n === 1 ? "" : n === -1 ? "-" : String(n);
    return d === 1 ? nn + "\\pi" : "\\tfrac{" + (nn === "" ? "" : nn) + "\\pi}{" + d + "}";
  }
  function gcd(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { var t = b; b = a % b; a = t; }
    return a || 1;
  }

  /* Llenç amb coordenades "matemàtiques" (y cap amunt). */
  function Canvas(node, o) {
    this.x0 = o.x0; this.x1 = o.x1; this.y0 = o.y0; this.y1 = o.y1;
    this.w = o.w || 520;
    this.pad = o.pad === undefined ? 8 : o.pad;
    this.k = (this.w - 2 * this.pad) / (this.x1 - this.x0);
    this.ky = o.ky ? o.ky * this.k : this.k;
    this.h = Math.round((this.y1 - this.y0) * this.ky + 2 * this.pad);
    this.svg = mk("svg", {
      viewBox: "0 0 " + this.w + " " + this.h, class: "trig-svg", role: "img",
      "aria-label": o.label || "Figura", style: o.maxw ? "max-width:" + o.maxw + "px" : null,
    }, node);
    this.g = this.svg;
  }
  Canvas.prototype.X = function (x) { return this.pad + (x - this.x0) * this.k; };
  Canvas.prototype.Y = function (y) { return this.h - this.pad - (y - this.y0) * this.ky; };
  Canvas.prototype.group = function (cls) { return mk("g", { class: cls }, this.svg); };
  Canvas.prototype.line = function (x1, y1, x2, y2, cls, p) {
    return mk("line", { x1: this.X(x1), y1: this.Y(y1), x2: this.X(x2), y2: this.Y(y2), class: cls }, p || this.g);
  };
  Canvas.prototype.poly = function (pts, cls, p, open) {
    var self = this;
    var s = pts.map(function (q) { return self.X(q[0]).toFixed(2) + "," + self.Y(q[1]).toFixed(2); }).join(" ");
    return mk(open ? "polyline" : "polygon", { points: s, class: cls }, p || this.g);
  };
  Canvas.prototype.circle = function (x, y, r, cls, p) {
    return mk("circle", { cx: this.X(x), cy: this.Y(y), r: r * this.k, class: cls }, p || this.g);
  };
  Canvas.prototype.dot = function (x, y, cls, p, r) {
    return mk("circle", { cx: this.X(x), cy: this.Y(y), r: r || 4, class: "tg-dot " + (cls || "") }, p || this.g);
  };
  Canvas.prototype.text = function (x, y, s, cls, anchor, dx, dy, p) {
    var t = mk("text", {
      x: this.X(x) + (dx || 0), y: this.Y(y) + (dy || 0), class: "tg-t " + (cls || ""),
      "text-anchor": anchor || "middle", "dominant-baseline": "middle",
    }, p || this.g);
    t.textContent = s;
    if (!/^[A-Za-zα-ωΑ-Ω][\u2080-\u2089']?$/.test(s)) t.classList.add("tg-up");
    return t;
  };
  /* arc de circumferència (graus, sentit antihorari) com a polilínia */
  Canvas.prototype.arc = function (cx, cy, r, a0, a1, cls, p, closed) {
    var n = Math.max(8, Math.ceil(Math.abs(a1 - a0) / 3));
    var pts = closed ? [[cx, cy]] : [];
    for (var i = 0; i <= n; i++) {
      var a = (a0 + (a1 - a0) * i / n) * DEG;
      pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
    return this.poly(pts, cls, p, !closed);
  };
  /* marca d'angle en el vèrtex V entre les direccions cap a P i cap a Q */
  Canvas.prototype.angle = function (V, P, Q, r, label, cls, lr) {
    var a0 = Math.atan2(P[1] - V[1], P[0] - V[0]) / DEG;
    var a1 = Math.atan2(Q[1] - V[1], Q[0] - V[0]) / DEG;
    var d = a1 - a0;
    while (d <= -180) d += 360;
    while (d > 180) d -= 360;
    this.arc(V[0], V[1], r, a0, a0 + d, "tg-angfill " + (cls || ""), null, true);
    this.arc(V[0], V[1], r, a0, a0 + d, "tg-ang " + (cls || ""));
    if (label) {
      var m = (a0 + d / 2) * DEG, rr = lr || r * 1.75;
      this.text(V[0] + rr * Math.cos(m), V[1] + rr * Math.sin(m), label, "tg-lab " + (cls || ""));
    }
  };
  Canvas.prototype.right = function (V, P, Q, s) {
    var u = unit(P[0] - V[0], P[1] - V[1]), v = unit(Q[0] - V[0], Q[1] - V[1]);
    this.poly([[V[0] + s * u[0], V[1] + s * u[1]], [V[0] + s * (u[0] + v[0]), V[1] + s * (u[1] + v[1])], [V[0] + s * v[0], V[1] + s * v[1]]], "tg-thin", null, true);
  };
  /* etiqueta al mig d'un segment, desplaçada cap a fora (costat esquerre o dret) */
  Canvas.prototype.side = function (P, Q, s, off, cls) {
    var m = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
    var n = unit(-(Q[1] - P[1]), Q[0] - P[0]);
    return this.text(m[0] + off * n[0], m[1] + off * n[1], s, "tg-lab " + (cls || ""));
  };
  function unit(x, y) {
    var l = Math.hypot(x, y) || 1;
    return [x / l, y / l];
  }

  function figWrap(node) {
    node.classList.add("trig-box");
    return node;
  }

  /* ---------------- figures estàtiques ---------------- */

  var FIGS = {};

  /* Triangle rectangle amb noms dels costats respecte de l'angle α */
  FIGS["triangle-rect"] = function (node) {
    var c = new Canvas(node, { x0: -0.6, x1: 5.6, y0: -0.6, y1: 3.2, w: 460, maxw: 460, label: "Triangle rectangle" });
    var A = [0, 0], B = [4.4, 0], C = [4.4, 2.6];
    c.poly([A, B, C], "tg-tri");
    c.right(B, A, C, 0.28);
    c.angle(A, B, C, 0.75, "α", "tg-c-ang");
    c.side(A, C, "hipotenusa", 0.32);
    c.side(B, C, "catet oposat a α", -0.15).setAttribute("text-anchor", "start");
    c.side(A, B, "catet contigu a α", -0.3);
    [A, B, C].forEach(function (P) { c.dot(P[0], P[1]); });
  };

  /* Triangles notables: meitat d'equilàter i meitat de quadrat */
  FIGS["notables"] = function (node) {
    var c = new Canvas(node, { x0: -0.3, x1: 5.0, y0: -0.45, y1: 2.05, w: 520, maxw: 560, label: "Triangles per als angles notables" });
    var s3 = Math.sqrt(3);
    var A = [0, 0], M = [1, 0], B = [2, 0], C = [1, s3];
    c.poly([A, B, C], "tg-tri tg-faint");
    c.poly([A, M, C], "tg-tri");
    c.right(M, A, C, 0.13);
    c.angle(A, M, C, 0.35, "60°", "tg-c-ang", 0.62);
    c.angle(C, A, M, 0.35, "30°", "tg-c-ang", 0.6);
    c.side(A, C, "2", 0.15);
    c.side(A, M, "1", -0.18);
    c.side(M, C, "√3", -0.18);
    c.side(C, B, "2", 0.15).classList.add("tg-faint-t");
    var o = 3.1, P = [o, 0], Q = [o + 1.5, 0], R = [o + 1.5, 1.5], S = [o, 1.5];
    c.poly([P, Q, R, S], "tg-tri tg-faint");
    c.poly([P, Q, R], "tg-tri");
    c.right(Q, P, R, 0.13);
    c.angle(P, Q, R, 0.4, "45°", "tg-c-ang", 0.66);
    c.side(P, Q, "1", -0.18);
    c.side(Q, R, "1", -0.16);
    c.side(R, P, "√2", -0.2);
  };

  /* Interpretació geomètrica: hipotenusa 1 i tangent */
  FIGS["interpretacio"] = function (node) {
    var a = +(node.getAttribute("data-alpha") || 35);
    var c = new Canvas(node, { x0: -0.18, x1: 1.55, y0: -0.2, y1: 1.12, w: 420, maxw: 420, label: "Sinus, cosinus i tangent amb hipotenusa 1" });
    var co = Math.cos(a * DEG), si = Math.sin(a * DEG), ta = Math.tan(a * DEG);
    c.arc(0, 0, 1, -5, 95, "tg-circ");
    c.line(-0.1, 0, 1.45, 0, "tg-axis");
    c.line(0, -0.1, 0, 1.08, "tg-axis");
    c.line(1, -0.08, 1, 1.05, "tg-thin tg-dash");
    c.poly([[0, 0], [1, ta]], "tg-thin tg-dash", null, true);
    c.line(0, 0, co, si, "tg-main");
    c.line(co, 0, co, si, "tg-sin tg-thick");
    c.line(0, 0, co, 0, "tg-cos tg-thick");
    c.line(1, 0, 1, ta, "tg-tan tg-thick");
    c.right([co, 0], [0, 0], [co, si], 0.045);
    c.angle([0, 0], [1, 0], [co, si], 0.2, "α", "tg-c-ang", 0.29);
    c.text(co / 2 - 0.05, si / 2 + 0.06, "1", "tg-lab");
    c.text(co + 0.03, si / 2, "sin α", "tg-lab tg-c-sin", "start");
    c.text(co / 2, -0.075, "cos α", "tg-lab tg-c-cos");
    c.text(1.03, ta / 2, "tan α", "tg-lab tg-c-tan", "start");
    c.dot(co, si); c.text(co, si, "P", "tg-lab", "end", -6, -10);
    c.dot(1, ta); c.text(1, ta, "T", "tg-lab", "start", 6, -8);
    c.text(0, 0, "O", "tg-lab", "end", -6, 10);
    c.dot(1, 0); c.text(1, 0, "A", "tg-lab", "start", 6, 12);
  };

  /* Fletxa en arc (graus, de a0 a a1) amb la punta al final */
  function arcArrow(c, r, a0, a1, cls, size, headCls) {
    var s = size || 0.09, sg = a1 > a0 ? 1 : -1;
    var back = (s * 1.7 / r) / DEG;
    c.arc(0, 0, r, a0, a1 - sg * back * 0.6, cls);
    var t = a1 * DEG;
    var E = [r * Math.cos(t), r * Math.sin(t)];
    var tb = (a1 - sg * back) * DEG;
    var B = [r * Math.cos(tb), r * Math.sin(tb)], n = [Math.cos(tb), Math.sin(tb)];
    c.poly([E, [B[0] + n[0] * s * 0.65, B[1] + n[1] * s * 0.65], [B[0] - n[0] * s * 0.65, B[1] - n[1] * s * 0.65]], "tg-ah " + (headCls || ""));
  }

  /* Circumferència goniomètrica: elements d'un angle i sentit de gir */
  FIGS["goniometrica"] = function (node) {
    var a = +(node.getAttribute("data-alpha") || 55);
    var c = new Canvas(node, { x0: -1.55, x1: 2.25, y0: -1.42, y1: 1.42, w: 540, maxw: 540, label: "Circumferència goniomètrica: costat inicial, costat final, angle i sentit de gir" });
    var co = Math.cos(a * DEG), si = Math.sin(a * DEG);
    c.line(-1.45, 0, 1.45, 0, "tg-axis");
    c.line(0, -1.35, 0, 1.35, "tg-axis");
    c.text(1.45, 0, "x", "tg-lab", "start", 5, 0);
    c.text(0, 1.35, "y", "tg-lab", "start", 7, 4);
    c.circle(0, 0, 1, "tg-circ");
    c.text(1, 0, "1", "tg-tick", "start", 4, 11);
    c.text(0, 1, "1", "tg-tick", "start", 5, -9);
    c.text(-1, 0, "−1", "tg-tick", "end", -3, 11);
    c.text(0, -1, "−1", "tg-tick", "start", 5, 10);
    // angle
    c.arc(0, 0, 0.3, 0, a, "tg-angfill tg-c-ang", null, true);
    arcArrow(c, 0.3, 0, a, "tg-ang tg-c-ang", 0.055);
    c.text(0.43 * Math.cos(a / 2 * DEG), 0.43 * Math.sin(a / 2 * DEG), "α", "tg-lab tg-c-ang");
    // costats
    c.line(0, 0, 1, 0, "tg-cos tg-thick");
    c.line(0, 0, co, si, "tg-sin tg-thick");
    c.dot(0, 0);
    c.text(0, 0, "O", "tg-lab", "end", -6, 12);
    c.dot(co, si, "tg-c-ang", null, 5.5);
    c.text(co, si, "P", "tg-lab", "start", 8, -9);
    // sentit de gir
    arcArrow(c, 1.2, 15, 75, "tg-ang tg-thick2 tg-c-ang", 0.085);
    c.text(1.02, 1.17, "sentit positiu", "tg-lab tg-c-ang", "start");
    c.text(1.02, 1.0, "(antihorari)", "tg-lab tg-c-ang", "start");
    arcArrow(c, 1.2, -15, -75, "tg-thin tg-neg", 0.075, "tg-neg");
    c.text(1.02, -1.0, "sentit negatiu", "tg-lab tg-faint-t", "start");
    c.text(1.02, -1.17, "(horari)", "tg-lab tg-faint-t", "start");
  };

  /* Primer quadrant: triangle dins la circumferència i P = (cos α, sin α) */
  FIGS["primer-quadrant"] = function (node) {
    var a = +(node.getAttribute("data-alpha") || 38);
    var c = new Canvas(node, { x0: -0.22, x1: 1.75, y0: -0.24, y1: 1.2, w: 440, maxw: 440, label: "Triangle rectangle d'hipotenusa 1 dins la circumferència goniomètrica" });
    var co = Math.cos(a * DEG), si = Math.sin(a * DEG);
    c.line(-0.15, 0, 1.25, 0, "tg-axis");
    c.line(0, -0.15, 0, 1.15, "tg-axis");
    c.text(1.25, 0, "x", "tg-lab", "start", 5, 0);
    c.text(0, 1.15, "y", "tg-lab", "start", 7, 4);
    c.arc(0, 0, 1, -4, 94, "tg-circ");
    c.text(1, 0, "1", "tg-tick", "start", 4, 11);
    c.text(0, 1, "1", "tg-tick", "end", -5, -6);
    c.poly([[0, 0], [co, 0], [co, si]], "tg-tri");
    c.right([co, 0], [0, 0], [co, si], 0.05);
    c.angle([0, 0], [1, 0], [co, si], 0.22, "α", "tg-c-ang", 0.31);
    c.line(co, 0, co, si, "tg-sin tg-thick");
    c.line(0, 0, co, 0, "tg-cos tg-thick");
    c.line(0, 0, co, si, "tg-main");
    c.text(co / 2 - 0.04, si / 2 + 0.05, "1", "tg-lab", "end");
    c.text(co + 0.04, si / 2, "sin α", "tg-lab tg-c-sin", "start");
    c.text(co / 2, 0, "cos α", "tg-lab tg-c-cos", "middle", 0, 15);
    c.dot(0, 0);
    c.text(0, 0, "O", "tg-lab", "end", -6, 12);
    c.text(co, 0, "A", "tg-lab", "start", 5, 13);
    c.dot(co, si, "tg-c-ang", null, 5.5);
    c.text(co, si, "P(cos α, sin α)", "tg-lab", "start", 8, -10);
  };

  /* El radian */
  FIGS["radian"] = function (node) {
    var c = new Canvas(node, { x0: -1.25, x1: 1.6, y0: -1.15, y1: 1.15, w: 360, maxw: 340, label: "Un radian" });
    var t = 180 / Math.PI;
    c.circle(0, 0, 1, "tg-circ");
    c.arc(0, 0, 1, 0, t, "tg-angfill tg-c-ang", null, true);
    c.arc(0, 0, 1, 0, t, "tg-sin tg-thick");
    c.line(0, 0, 1, 0, "tg-main");
    c.line(0, 0, Math.cos(1), Math.sin(1), "tg-main");
    c.arc(0, 0, 0.22, 0, t, "tg-ang tg-c-ang");
    c.text(0.33 * Math.cos(0.5), 0.33 * Math.sin(0.5), "1 rad", "tg-lab tg-c-ang", "start");
    c.text(0.5, -0.09, "r", "tg-lab");
    c.text(0.5 * Math.cos(1) - 0.09, 0.5 * Math.sin(1) + 0.03, "r", "tg-lab");
    c.text(1.08 * Math.cos(0.5) + 0.03, 1.08 * Math.sin(0.5) + 0.02, "arc = r", "tg-lab tg-c-sin", "start");
    c.dot(0, 0);
  };

  /* Simetries a la circumferència: data-tipus = sup | mig | oposat ; data-alpha */
  FIGS["simetria"] = function (node) {
    var tipus = node.getAttribute("data-tipus") || "sup";
    var a = +(node.getAttribute("data-alpha") || 35);
    var b = { sup: 180 - a, mig: 180 + a, oposat: -a }[tipus];
    var lab = { sup: "180° − α", mig: "180° + α", oposat: "−α" }[tipus];
    var c = new Canvas(node, { x0: -1.45, x1: 1.45, y0: -1.3, y1: 1.3, w: 330, maxw: 300, label: "Angles relacionats a la circumferència goniomètrica" });
    c.line(-1.35, 0, 1.35, 0, "tg-axis");
    c.line(0, -1.25, 0, 1.25, "tg-axis");
    c.circle(0, 0, 1, "tg-circ");
    var P = [Math.cos(a * DEG), Math.sin(a * DEG)], Q = [Math.cos(b * DEG), Math.sin(b * DEG)];
    if (tipus === "sup") c.line(0, -1.2, 0, 1.2, "tg-sym");
    if (tipus === "oposat") c.line(-1.3, 0, 1.3, 0, "tg-sym");
    if (tipus === "mig") c.line(P[0], P[1], Q[0], Q[1], "tg-sym");
    [[P, "tg-c-sin"], [Q, "tg-c-tan"]].forEach(function (z) {
      var R = z[0];
      c.line(0, 0, R[0], R[1], "tg-main");
      c.line(R[0], 0, R[0], R[1], "tg-thin tg-dash");
      c.line(0, R[1], R[0], R[1], "tg-thin tg-dash");
    });
    c.arc(0, 0, 0.26, 0, a, "tg-ang tg-c-sin");
    c.text(0.4 * Math.cos(a / 2 * DEG), 0.4 * Math.sin(a / 2 * DEG), "α", "tg-lab tg-c-sin");
    var b0 = Math.min(0, b), b1 = Math.max(0, b);
    c.arc(0, 0, 0.16, b0, b1, "tg-ang tg-c-tan");
    c.dot(P[0], P[1], "tg-c-sin");
    c.dot(Q[0], Q[1], "tg-c-tan");
    c.text(P[0], P[1], "α", "tg-lab tg-c-sin", P[0] >= 0 ? "start" : "end", P[0] >= 0 ? 8 : -8, P[1] >= 0 ? -8 : 10);
    c.text(Q[0], Q[1], lab, "tg-lab tg-c-tan", Q[0] >= 0 ? "start" : "end", Q[0] >= 0 ? 8 : -8, Q[1] >= 0 ? -8 : 12);
  };

  /* Doble observació: data-a1 (angle més llunyà), data-a2 (més proper), data-d, data-obj (muntanya|edifici) */
  FIGS["doble"] = function (node) {
    var a1 = node.getAttribute("data-a1") || "29°", a2 = node.getAttribute("data-a2") || "32°";
    var d = node.getAttribute("data-d") || "300 m", obj = node.getAttribute("data-obj") || "muntanya";
    var c = new Canvas(node, { x0: -0.3, x1: 10.3, y0: -0.9, y1: 4.4, w: 560, maxw: 560, label: "Doble observació" });
    var M = [1.6, 4], Mp = [1.6, 0], Q = [6.2, 0], P = [9.6, 0];
    if (obj === "muntanya") {
      c.poly([[-0.1, 0], [0.5, 1.6], [1.0, 2.9], [1.6, 4], [2.3, 2.6], [2.8, 1.3], [3.2, 0]], "tg-mount");
    } else {
      c.poly([[0.9, 0], [2.3, 0], [2.3, 4], [0.9, 4]], "tg-mount");
    }
    c.line(-0.2, 0, 10.2, 0, "tg-axis");
    c.line(M[0], M[1], Mp[0], Mp[1], "tg-sin tg-thick");
    c.line(M[0], M[1], Q[0], Q[1], "tg-thin");
    c.line(M[0], M[1], P[0], P[1], "tg-thin");
    c.right(Mp, M, Q, 0.25);
    c.angle(Q, Mp, M, 0.9, a2, "tg-c-ang", 1.45);
    c.angle(P, [0, 0], M, 1.6, a1, "tg-c-ang", 2.2);
    c.text(obj === "muntanya" ? M[0] + 0.25 : 2.5, 2, "h", "tg-lab tg-c-sin", "start");
    c.text((Mp[0] + Q[0]) / 2, -0.35, "x", "tg-lab");
    c.text((Q[0] + P[0]) / 2, -0.35, d, "tg-lab");
    c.text(Q[0], 0, "Q", "tg-lab", "middle", 0, 30);
    c.text(P[0], 0, "P", "tg-lab", "middle", 0, 30);
    c.dot(Q[0], Q[1]); c.dot(P[0], P[1]);
  };

  /* Triangle qualsevol amb la notació: vèrtexs A, B, C; costats a, b, c; angles α, β, γ */
  FIGS["triangle"] = function (node) {
    var c = new Canvas(node, { x0: -0.5, x1: 6.5, y0: -0.6, y1: 3.7, w: 440, maxw: 440, label: "Triangle qualsevol" });
    var A = [0, 0], B = [6, 0], C = [2, 3.3];
    c.poly([A, B, C], "tg-tri");
    c.angle(A, B, C, 0.6, "α", "tg-c-ang");
    c.angle(B, C, A, 0.6, "β", "tg-c-ang");
    c.angle(C, A, B, 0.5, "γ", "tg-c-ang");
    c.side(B, C, "a", -0.28, "tg-c-sin");
    c.side(A, C, "b", 0.28, "tg-c-sin");
    c.side(A, B, "c", -0.3, "tg-c-sin");
    c.text(A[0], A[1], "A", "tg-lab", "end", -6, 8);
    c.text(B[0], B[1], "B", "tg-lab", "start", 6, 8);
    c.text(C[0], C[1], "C", "tg-lab", "middle", 0, -14);
  };

  /* Triangle rectangle amb la notació dels apunts: angle recte a A */
  FIGS["triangle-rect-abc"] = function (node) {
    var c = new Canvas(node, { x0: -0.6, x1: 5.4, y0: -0.6, y1: 3.4, w: 420, maxw: 420, label: "Triangle rectangle ABC" });
    var A = [0, 0], B = [4.6, 0], C = [0, 2.8];
    c.poly([A, B, C], "tg-tri");
    c.right(A, B, C, 0.3);
    c.angle(B, C, A, 0.75, "β", "tg-c-ang");
    c.angle(C, A, B, 0.55, "γ", "tg-c-ang");
    c.side(B, C, "a", -0.3, "tg-c-sin");
    c.side(A, C, "b", 0.3, "tg-c-sin");
    c.side(A, B, "c", -0.3, "tg-c-sin");
    c.text(A[0], A[1], "A", "tg-lab", "end", -6, 8);
    c.text(B[0], B[1], "B", "tg-lab", "start", 6, 8);
    c.text(C[0], C[1], "C", "tg-lab", "end", -6, -6);
  };

  /* Estratègia de l'altura: data-obtus="1" per al cas amb el peu fora */
  FIGS["altura"] = function (node) {
    var lb = node.getAttribute("data-b") || "b", la = node.getAttribute("data-alpha") || "α", lc = node.getAttribute("data-c");
    var c = new Canvas(node, { x0: -0.5, x1: 6.5, y0: lc ? -1.45 : -0.9, y1: 3.6, w: 440, maxw: 440, label: "Altura d'un triangle" });
    var A = [0, 0], B = [6, 0], C = [2.2, 3.2], Hh = [2.2, 0];
    c.poly([A, B, C], "tg-tri");
    c.line(C[0], C[1], Hh[0], Hh[1], "tg-sin tg-thick tg-dash");
    c.right(Hh, B, C, 0.22);
    c.angle(A, B, C, 0.6, la, "tg-c-ang", la.length > 1 ? 1.05 : null);
    c.side(A, C, lb, lb.length > 1 ? 0.45 : 0.3);
    c.side(B, C, "a", -0.3);
    c.text(C[0] + 0.18, 1.5, "h", "tg-lab tg-c-sin", "start");
    if (lc) {
      var yd = -1.05;
      c.line(A[0], yd, B[0], yd, "tg-thin");
      c.line(A[0], yd - 0.1, A[0], yd + 0.1, "tg-thin");
      c.line(B[0], yd - 0.1, B[0], yd + 0.1, "tg-thin");
      c.text((A[0] + B[0]) / 2, yd, lc, "tg-lab", "middle", 0, 0).classList.add("tg-onbg");
    }
    c.text(1.1, -0.3, "x", "tg-lab tg-c-cos");
    c.text(4.1, -0.3, "c − x", "tg-lab tg-c-cos");
    c.text(A[0], A[1], "A", "tg-lab", "end", -6, 8);
    c.text(B[0], B[1], "B", "tg-lab", "start", 6, 8);
    c.text(C[0], C[1], "C", "tg-lab", "middle", 0, -14);
    c.text(Hh[0], Hh[1], "H", "tg-lab", "middle", 0, 30);
  };

  /* Projecció d'un segment de longitud ℓ sobre una recta */
  FIGS["projeccio"] = function (node) {
    var a = 35, l = 3, co = Math.cos(a * DEG), si = Math.sin(a * DEG);
    var c = new Canvas(node, { x0: -0.1, x1: 4.6, y0: -0.62, y1: 2.85, w: 330, maxw: 330, label: "Projecció d'un segment sobre una recta" });
    var P = [0.8, 0.9], Q = [0.8 + l * co, 0.9 + l * si], R = [Q[0], P[1]];
    c.line(0, 0, 4.4, 0, "tg-axis");
    c.text(4.4, 0, "r", "tg-lab", "start", 4, -2);
    c.line(P[0], P[1], P[0], 0, "tg-thin tg-dash");
    c.line(Q[0], Q[1], Q[0], 0, "tg-thin tg-dash");
    c.line(P[0], P[1], R[0], R[1], "tg-thin tg-dash");
    c.right([P[0], 0], [4, 0], P, 0.13);
    c.right([Q[0], 0], [0, 0], Q, 0.13);
    c.angle(P, R, Q, 0.55, "α", "tg-c-ang", 0.8);
    c.line(P[0], 0, Q[0], 0, "tg-cos tg-thick");
    c.line(P[0], P[1], Q[0], Q[1], "tg-main");
    c.side(P, Q, "ℓ", 0.2);
    c.text((P[0] + Q[0]) / 2, 0, "ℓ cos α", "tg-lab tg-c-cos", "middle", 0, 16);
    c.dot(P[0], P[1]);
    c.dot(Q[0], Q[1]);
  };

  /* Altura d'un triangle sobre el costat c: h = b sin α */
  FIGS["altura-b"] = function (node) {
    var c = new Canvas(node, { x0: -0.45, x1: 5.5, y0: -0.75, y1: 3.0, w: 330, maxw: 330, label: "Altura d'un triangle sobre el costat c" });
    var A = [0, 0], B = [5, 0], C = [1.9, 2.6], H = [1.9, 0];
    c.poly([A, B, C], "tg-tri");
    c.line(C[0], C[1], H[0], H[1], "tg-sin tg-thick tg-dash");
    c.right(H, B, C, 0.2);
    c.angle(A, B, C, 0.55, "α", "tg-c-ang");
    c.side(A, C, "b", 0.28);
    c.text(3.45, 0, "c", "tg-lab", "middle", 0, 16);
    c.text(H[0] + 0.15, 1.25, "h = b sin α", "tg-lab tg-c-sin", "start");
    c.text(A[0], A[1], "A", "tg-lab", "end", -6, 8);
    c.text(B[0], B[1], "B", "tg-lab", "start", 6, 8);
    c.text(C[0], C[1], "C", "tg-lab", "middle", 0, -13);
    c.text(H[0], H[1], "H", "tg-lab", "middle", 0, 26);
  };

  /* Hexàgon regular: un dels 12 triangles rectangles amb l'apotema */
  FIGS["hexagon"] = function (node) {
    var c = new Canvas(node, { x0: -2.6, x1: 2.6, y0: -2.35, y1: 2.35, w: 340, maxw: 320, label: "Hexàgon regular dividit en triangles" });
    var V = [];
    for (var i = 0; i < 6; i++) V.push([2 * Math.cos((i * 60 - 30) * DEG), 2 * Math.sin((i * 60 - 30) * DEG)]);
    c.poly(V, "tg-tri tg-faint");
    V.forEach(function (v) { c.line(0, 0, v[0], v[1], "tg-thin"); });
    // triangle destacat: centre, vèrtex V[0] (a -30°) i V[1] (a 30°); apotema cap al punt mitjà (a 0°)
    var M = [(V[0][0] + V[1][0]) / 2, 0];
    c.poly([[0, 0], M, V[1]], "tg-tri");
    c.line(0, 0, M[0], M[1], "tg-cos tg-thick");
    c.line(M[0], M[1], V[1][0], V[1][1], "tg-sin tg-thick");
    c.right(M, [0, 0], V[1], 0.14);
    c.angle([0, 0], M, V[1], 0.5, "30°", "tg-c-ang", 0.8);
    c.text(M[0] / 2, 0, "ap", "tg-lab tg-c-cos", "middle", 0, 14);
    c.text(M[0], V[1][1] / 2, "2", "tg-lab tg-c-sin", "start", 7, 0);
    c.side(V[1], V[2], "4", -0.2);
    c.dot(0, 0);
    c.text(0, 0, "O", "tg-lab", "end", -6, 10);
  };

  /* Les tres situacions del teorema de Pitàgores generalitzat */
  FIGS["pitagores"] = function (node) {
    var c = new Canvas(node, { x0: -0.2, x1: 9.6, y0: -0.75, y1: 2.6, w: 560, maxw: 600, label: "Angle agut, recte i obtús" });
    var cases = [[0, 70, "α < 90°", "a² < b² + c²"], [3.3, 90, "α = 90°", "a² = b² + c²"], [6.6, 120, "α > 90°", "a² > b² + c²"]];
    cases.forEach(function (z) {
      var o = z[0], A = [o + (z[1] > 90 ? 0.9 : 0.2), 0], b = 2.2, cc = 2.0;
      var B = [A[0] + cc, 0], C = [A[0] + b * Math.cos(z[1] * DEG) * 0.95, b * Math.sin(z[1] * DEG) * 0.95];
      c.poly([A, B, C], "tg-tri");
      if (z[1] === 90) c.right(A, B, C, 0.18); else c.angle(A, B, C, 0.3, null, "tg-c-ang");
      c.side(B, C, "a", -0.2, "tg-c-sin");
      c.text(A[0] + 1.1, -0.38, z[2], "tg-lab");
      c.text(A[0] + 1.1, -0.72, z[3], "tg-lab tg-c-sin");
    });
  };

  /* ---------- figures dels problemes de triangles qualssevol ---------- */

  /* Parcel·la triangular amb el camí perpendicular (solució) */
  FIGS["parcela"] = function (node) {
    var c = new Canvas(node, { x0: -1.1, x1: 9.1, y0: -1.0, y1: 6.8, w: 320, maxw: 320, label: "Parcel·la triangular amb un camí perpendicular" });
    var A = [0, 0], B = [8, 0], C = [6.5 * Math.cos(72 * DEG), 6.5 * Math.sin(72 * DEG)], H = [C[0], 0];
    c.poly([A, B, C], "tg-tri");
    c.line(A[0], 0, H[0], 0, "tg-cos tg-thick");
    c.line(C[0], C[1], H[0], H[1], "tg-sin tg-thick tg-dash");
    c.right(H, B, C, 0.3);
    c.angle(A, B, C, 0.8, "72°", "tg-c-ang", 1.45);
    c.side(A, C, "65 m", 0.75);
    c.side(B, C, "a", -0.35);
    c.text(5.0, 0, "80 m", "tg-lab", "middle", 0, 16);
    c.text(H[0] / 2, 0, "x", "tg-lab tg-c-cos", "middle", 0, 16);
    c.text(C[0] + 0.25, C[1] / 2, "h", "tg-lab tg-c-sin", "start");
    c.text(A[0], A[1], "A", "tg-lab", "end", -6, 8);
    c.text(B[0], B[1], "B", "tg-lab", "start", 6, 8);
    c.text(C[0], C[1], "C", "tg-lab", "middle", 0, -13);
    c.text(H[0], H[1], "H", "tg-lab", "middle", 0, 30);
  };

  /* Secció d'una teulada a dues aigües */
  FIGS["teulada"] = function (node) {
    var c = new Canvas(node, { x0: -1.0, x1: 13.0, y0: -1.9, y1: 4.4, w: 440, maxw: 440, label: "Secció d'una teulada a dues aigües" });
    var ca = (36 + 144 - 64) / 144, A = [0, 0], B = [12, 0], C = [6 * ca, 6 * Math.sqrt(1 - ca * ca)], H = [C[0], 0];
    c.line(A[0], 0, A[0], -1.5, "tg-thin");
    c.line(B[0], 0, B[0], -1.5, "tg-thin");
    c.line(-0.8, -1.5, 12.8, -1.5, "tg-axis");
    c.poly([A, B, C], "tg-tri");
    c.line(A[0], A[1], C[0], C[1], "tg-main");
    c.line(C[0], C[1], B[0], B[1], "tg-main");
    c.line(C[0], C[1], H[0], H[1], "tg-sin tg-dash");
    c.right(H, B, C, 0.3);
    c.text(C[0] + 0.2, C[1] / 2, "h", "tg-lab tg-c-sin", "start");
    c.angle(A, B, C, 1.3, "α", "tg-c-ang");
    c.angle(B, C, A, 1.6, "β", "tg-c-ang");
    c.side(A, C, "6 m", 0.6);
    c.side(C, B, "8 m", 0.6);
    c.text(9, 0, "12 m", "tg-lab", "middle", 0, 16);
    c.text(A[0], A[1], "A", "tg-lab", "end", -6, -6);
    c.text(B[0], B[1], "B", "tg-lab", "start", 6, -6);
    c.text(C[0], C[1], "C", "tg-lab", "middle", 0, -13);
  };

  /* Angle de tir: jugador desplaçat per fora del pal (solució) */
  FIGS["porteria"] = function (node) {
    var s = 0.25, ca = (400 + 7.32 * 7.32 - 576) / (2 * 20 * 7.32), sa = Math.sqrt(1 - ca * ca);
    var B = [0, 0], A = [7.32 * s, 0], P = [A[0] - 20 * ca * s, 20 * sa * s], H = [P[0], 0];
    var c = new Canvas(node, { x0: -2.0, x1: 5.2, y0: -0.95, y1: 5.1, w: 370, maxw: 370, label: "Angle de tir des d'un punt desplaçat" });
    c.line(-1.9, 0, 4.9, 0, "tg-axis");
    c.text(-1.9, 0, "línia de gol", "tg-lab", "start", 0, -12);
    c.poly([P, A, B], "tg-tri");
    c.line(A[0], 0, H[0], 0, "tg-cos tg-thick");
    c.line(P[0], P[1], H[0], H[1], "tg-sin tg-thick tg-dash");
    c.line(B[0], 0, A[0], 0, "tg-main");
    c.right(H, A, P, 0.22);
    c.angle(P, B, A, 1.5, null, "tg-c-ang");
    c.text(3.55, 4.25, "16,09°", "tg-lab tg-c-ang", "end");
    c.angle(A, P, B, 0.32, "114,71°", "tg-c-ang", 0.75);
    c.angle(A, H, P, 0.45, "65,29°", "tg-c-ang", 0.95);
    c.side(B, P, "24 m", 0.32);
    c.side(A, P, "20 m", -0.35);
    c.text(A[0] / 2, 0, "7,32 m", "tg-lab", "middle", 0, 16);
    c.text((A[0] + H[0]) / 2, 0, "x", "tg-lab tg-c-cos", "middle", 0, 16);
    c.text(P[0] + 0.15, P[1] / 2, "d", "tg-lab tg-c-sin", "start");
    c.dot(B[0], B[1]);
    c.dot(A[0], A[1]);
    c.dot(P[0], P[1]);
    c.text(B[0], B[1], "B", "tg-lab", "middle", 0, 30);
    c.text(A[0], A[1], "A", "tg-lab", "middle", 0, 30);
    c.text(P[0], P[1], "P", "tg-lab", "start", 8, -6);
    c.text(H[0], H[1], "H", "tg-lab", "middle", 0, 30);
  };

  /* Pal vertical en un pendent i la seva ombra; data-sol="1" mostra els angles del triangle */
  FIGS["pal-pendent"] = function (node) {
    var sol = node.getAttribute("data-sol") === "1";
    var S = [0, 0], B = [6 * Math.cos(12 * DEG), 6 * Math.sin(12 * DEG)], T = [B[0], B[1] + 6 * Math.sin(38 * DEG) / Math.sin(40 * DEG)];
    var R = [S[0] + 1.2 * T[0], S[1] + 1.2 * T[1]];
    var c = new Canvas(node, { x0: -1.6, x1: 8.8, y0: -1.0, y1: 8.6, w: 340, maxw: 340, label: "Pal vertical en un pendent i la seva ombra" });
    c.line(-1.4, -1.4 * Math.tan(12 * DEG), 8.6, 8.6 * Math.tan(12 * DEG), "tg-axis");
    c.line(S[0], S[1], R[0], R[1], "tg-thin tg-dash");
    c.text(R[0], R[1], "raig de sol", "tg-lab", "end", -8, 2);
    if (sol) {
      c.poly([S, B, T], "tg-tri");
      c.line(B[0] - 2.2, B[1], B[0] + 1.2, B[1], "tg-thin tg-dash");
      c.angle(B, [B[0] - 2, B[1]], S, 1.6, "12°", "tg-c-ang", 2.25);
      c.angle(S, B, T, 1.4, "38°", "tg-c-ang", 2.0);
      c.angle(B, T, S, 0.6, "102°", "tg-c-ang", 1.05);
      c.angle(T, S, B, 0.9, "40°", "tg-c-ang", 1.45);
    } else {
      c.line(S[0], S[1], 2.8, 0, "tg-thin tg-dash");
      c.angle(S, [3, 0], B, 2.4, "12°", "tg-c-ang", 3.05);
      c.angle(S, [3, 0], T, 1.2, "50°", "tg-c-ang", 1.75);
    }
    c.line(S[0], S[1], B[0], B[1], "tg-cos tg-thick");
    c.line(B[0], B[1], T[0], T[1], "tg-sin tg-thick");
    c.side(S, B, "6 m", sol ? -0.42 : 0.42);
    c.text(B[0] + 0.2, (B[1] + T[1]) / 2, "h", "tg-lab tg-c-sin", "start");
    c.text(S[0], S[1], "S", "tg-lab", "end", -6, 6);
    c.text(B[0], B[1], "B", "tg-lab", "start", 7, 10);
    c.text(T[0], T[1], "T", "tg-lab", "start", 7, -4);
  };

  function mountFigs() {
    var nodes = document.querySelectorAll(".trig-fig");
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (n.getAttribute("data-ready")) continue;
      n.setAttribute("data-ready", "1");
      var f = FIGS[n.getAttribute("data-fig")];
      figWrap(n);
      try {
        if (f) f(n);
      } catch (e) {
        if (window.console) console.error(e);
      }
    }
  }

  /* ---------------- controls ---------------- */

  function slider(parent, label, min, max, step, val, onInput) {
    var row = el("label", "trig-ctl");
    var s = el("span", "trig-ctl__l", label);
    var inp = el("input");
    inp.type = "range"; inp.min = min; inp.max = max; inp.step = step; inp.value = val;
    var out = el("span", "trig-ctl__v");
    row.appendChild(s); row.appendChild(inp); row.appendChild(out);
    parent.appendChild(row);
    inp.addEventListener("input", function () { onInput(+inp.value); });
    return { input: inp, out: out };
  }

  /* ---------------- triangles semblants ---------------- */

  function mountSemblanca(node) {
    figWrap(node);
    var box = el("div", "trig-figbox");
    node.appendChild(box);
    var ctl = el("div", "trig-ctls");
    node.appendChild(ctl);
    var tab = el("div", "trig-read");
    node.appendChild(tab);
    var c = new Canvas(box, { x0: -0.3, x1: 5.0, y0: -0.4, y1: 4.2, w: 420, maxw: 420, label: "Triangles rectangles semblants" });
    var g = null;
    var HYP = [2, 3.25, 4.5];
    var CLS = ["tg-c-cos", "tg-c-tan", "tg-c-sin"];
    function draw(a) {
      if (g) g.remove();
      g = c.group("");
      c.g = g;
      var co = Math.cos(a * DEG), si = Math.sin(a * DEG);
      c.line(0, 0, 4.8, 0, "tg-axis");
      c.line(0, 0, 4.7 * co, 4.7 * si, "tg-axis");
      HYP.slice().reverse().forEach(function (h, j) {
        var i = HYP.length - 1 - j;
        c.poly([[0, 0], [h * co, 0], [h * co, h * si]], "tg-tri tg-tri-" + i);
        c.right([h * co, 0], [0, 0], [h * co, h * si], 0.13);
        c.dot(h * co, h * si, CLS[i]);
      });
      c.angle([0, 0], [1, 0], [co, si], 0.45, "α", "tg-c-ang", 0.66);
      c.g = c.svg;
      var rows = HYP.map(function (h, i) {
        var o = h * si, ct = h * co;
        return "<tr><td><span class='trig-sw " + CLS[i] + "'></span></td><td>" + tex(fix(o, 2)) + "</td><td>" + tex(fix(ct, 2)) + "</td><td>" + tex(fix(h, 2)) +
          "</td><td>" + tex(fix(o / h, 3)) + "</td><td>" + tex(fix(ct / h, 3)) + "</td><td>" + tex(fix(o / ct, 3)) + "</td></tr>";
      }).join("");
      tab.innerHTML = "<div class='md-typeset__table'><table class='trig-tab'><thead><tr><th></th><th>op.</th><th>cont.</th><th>hip.</th><th>" +
        tex("\\frac{\\text{op.}}{\\text{hip.}}") + "</th><th>" + tex("\\frac{\\text{cont.}}{\\text{hip.}}") + "</th><th>" + tex("\\frac{\\text{op.}}{\\text{cont.}}") + "</th></tr></thead><tbody>" + rows + "</tbody></table></div>";
      s.out.innerHTML = tex(a + "^\\circ");
    }
    var s = slider(ctl, "Angle α", 10, 80, 1, +(node.getAttribute("data-alpha") || 35), draw);
    draw(+s.input.value);
    if (PRINT) ctl.style.display = "none";
  }

  /* ---------------- circumferència goniomètrica ---------------- */

  function quadrant(a) {
    a = mod360(a);
    if (a % 90 === 0) return null;
    return Math.floor(a / 90) + 1;
  }
  var QN = ["", "primer", "segon", "tercer", "quart"];

  function valTex(name, a, v, ex) {
    var s = "\\" + name + " " + a + "^\\circ = ";
    if (v === null) return s.replace(" = ", "") + "\\ \\text{no existeix}";
    if (ex !== null && ex !== undefined) {
      var dec = num(v, 3);
      var isInt = /^-?\d+$/.test(ex);
      return s + ex + (isInt ? "" : "\\approx " + dec);
    }
    return "\\" + name + " " + a + "^\\circ \\approx " + num(v, 3);
  }

  function relTex(a) {
    // relació amb l'angle de referència del primer quadrant
    var q = quadrant(a);
    if (!q) return null;
    a = mod360(a);
    var r, f;
    if (q === 1) return { r: a, rel: "\\text{L'angle ja és del primer quadrant.}" };
    if (q === 2) { r = 180 - a; f = [["\\sin", ""], ["\\cos", "-"], ["\\tan", "-"]]; }
    if (q === 3) { r = a - 180; f = [["\\sin", "-"], ["\\cos", "-"], ["\\tan", ""]]; }
    if (q === 4) { r = 360 - a; f = [["\\sin", "-"], ["\\cos", ""], ["\\tan", "-"]]; }
    var form = { 2: "180^\\circ-" + r + "^\\circ", 3: "180^\\circ+" + r + "^\\circ", 4: "360^\\circ-" + r + "^\\circ" }[q];
    return {
      r: r, form: form,
      rel: f.map(function (z) { return z[0] + " " + a + "^\\circ=" + z[1] + z[0] + " " + r + "^\\circ"; }).join("\\qquad "),
    };
  }

  function mountUnit(node) {
    figWrap(node);
    var mode = node.getAttribute("data-mode") || "raons";
    var rao = node.getAttribute("data-rao") || "sin";
    var useRad = node.getAttribute("data-unit") === "rad";
    var box = el("div", "trig-figbox");
    node.appendChild(box);
    var ctl = el("div", "trig-ctls");
    node.appendChild(ctl);
    var read = el("div", "trig-read");
    node.appendChild(read);
    var L = mode === "equacio" ? 1.6 : 1.5;
    var c = new Canvas(box, { x0: -L, x1: L, y0: -L, y1: L, w: 360, maxw: 380, label: "Circumferència goniomètrica" });
    var base = c.group("");
    c.g = base;
    c.line(-L + 0.05, 0, L - 0.05, 0, "tg-axis");
    c.line(0, -L + 0.05, 0, L - 0.05, "tg-axis");
    c.circle(0, 0, 1, "tg-circ");
    var qpos = [[0.95, 0.95, "I"], [-0.95, 0.95, "II"], [-0.95, -0.95, "III"], [0.95, -0.95, "IV"]];
    var qf = mode === "equacio" ? (L - 0.14) / 0.95 : L / 1.5;
    qpos.forEach(function (q) { c.text(q[0] * qf, q[1] * qf, q[2], "tg-quad"); });
    c.text(1, 0, "1", "tg-tick", "start", 4, 10);
    c.text(0, 1, "1", "tg-tick", "start", 5, -8);
    c.text(-1, 0, "−1", "tg-tick", "end", -3, 10);
    c.text(0, -1, "−1", "tg-tick", "start", 5, 9);
    var dyn = c.group("");
    c.g = c.svg;
    var showTan = mode !== "reduccio";
    var state = { a: +(node.getAttribute("data-angle") || (mode === "equacio" ? 0 : 150)), k: +(node.getAttribute("data-k") || 0.5) };

    function drawRaons() {
      var a = state.a, co = Math.cos(a * DEG), si = Math.sin(a * DEG);
      c.g = dyn;
      var q = quadrant(a);
      if (mode === "reduccio" && q && q !== 1) {
        var rr = relTex(a).r, cr = Math.cos(rr * DEG), sr = Math.sin(rr * DEG);
        c.poly([[0, 0], [cr, 0], [cr, sr]], "tg-ghost");
        c.line(0, 0, cr, sr, "tg-thin tg-dash");
        c.dot(cr, sr, "tg-ghostdot", null, 3.5);
        c.text(cr, sr, rr + "°", "tg-lab tg-faint-t", "start", 7, -8);
        if (q === 2) c.line(0, -1.3, 0, 1.3, "tg-sym");
        if (q === 4) c.line(-1.3, 0, 1.3, 0, "tg-sym");
        if (q === 3) c.line(co, si, cr, sr, "tg-sym");
      }
      if (showTan && Math.abs(co) > 1e-9) {
        var t = si / co, tc = Math.max(-L + 0.05, Math.min(L - 0.05, t));
        c.line(1, -L + 0.05, 1, L - 0.05, "tg-thin tg-dash");
        // recta OP prolongada fins a x = 1
        var ext = co > 0 ? 1 : -1;
        if (Math.abs(t) <= L) {
          c.line(0, 0, 1, t, "tg-thin tg-dash");
          if (co < 0) c.line(0, 0, co, si, "tg-thin");
        }
        c.line(1, 0, 1, tc, "tg-tan tg-thick");
        if (Math.abs(t) <= L) c.dot(1, t, "tg-c-tan", null, 3.5);
        void ext;
      }
      var ar = 0.22;
      c.arc(0, 0, ar, 0, a, "tg-ang tg-c-ang");
      c.line(0, 0, co, si, "tg-main");
      c.line(co, 0, co, si, "tg-sin tg-thick");
      c.line(0, 0, co, 0, "tg-cos tg-thick");
      c.dot(co, si, "tg-handle", null, 7);
      c.text(co, si, "P", "tg-lab", co >= 0 ? "start" : "end", co >= 0 ? 10 : -10, si >= 0 ? -10 : 14);
      c.g = c.svg;

      var ex = exact(a), sTex = [valTex("sin", a, si, ex && ex[0]), valTex("cos", a, co, ex && ex[1]), valTex("tan", a, Math.abs(co) < 1e-12 ? null : si / co, ex && ex[2])];
      var rad = radTex(a);
      var head = "<p class='trig-read__h'>" + tex("\\alpha=" + a + "^\\circ" + (rad ? "=" + rad + "\\ \\text{rad}" : "")) + " · " +
        (q ? "<strong>" + QN[q] + " quadrant</strong>" : "<strong>sobre un eix</strong>") + "</p>";
      var body = "<p class='trig-vals'><span class='tg-c-sin'>" + tex(sTex[0]) + "</span><span class='tg-c-cos'>" + tex(sTex[1]) + "</span>" +
        (showTan ? "<span class='tg-c-tan'>" + tex(sTex[2]) + "</span>" : "") + "</p>";
      if (mode === "reduccio") {
        var rel = relTex(a);
        if (rel && q !== 1) {
          body += "<p>" + tex(a + "^\\circ=" + rel.form) + ". L'angle de referència és " + tex(rel.r + "^\\circ") + ":</p><p class='trig-vals'>" + tex(rel.rel) + "</p>";
        } else if (q === 1) {
          body += "<p>Arrossega el punt a un altre quadrant per veure'n l'angle de referència.</p>";
        }
      }
      read.innerHTML = head + body;
      sl.out.innerHTML = tex(a + "^\\circ");
    }

    /* mode equació: totes les solucions de sin x = k, cos x = k o tan x = k */
    var NOTABLE = {
      sc: [[0, "0"], [0.5, "\\tfrac12"], [Math.SQRT1_2, "\\tfrac{\\sqrt2}{2}"], [Math.sqrt(3) / 2, "\\tfrac{\\sqrt3}{2}"], [1, "1"]],
      tan: [[0, "0"], [Math.sqrt(3) / 3, "\\tfrac{\\sqrt3}{3}"], [1, "1"], [Math.sqrt(3), "\\sqrt3"]],
    };
    /* si k és molt a prop d'un valor notable, l'hi enganxem */
    function snapK(k) {
      var list = rao === "tan" ? NOTABLE.tan : NOTABLE.sc;
      for (var i = 0; i < list.length; i++) {
        var v = list[i][0];
        if (Math.abs(Math.abs(k) - v) < 0.006) {
          var neg = k < 0 && v !== 0;
          return { v: neg ? -v : v, tex: (neg ? "-" : "") + list[i][1] };
        }
      }
      return { v: k, tex: num(k, 2) };
    }
    function solsOf(k) {
      if (rao === "sin") {
        if (Math.abs(k) > 1 + 1e-12) return [];
        var a = Math.asin(Math.max(-1, Math.min(1, k))) / DEG;
        return uniq([mod360(a), mod360(180 - a)]);
      }
      if (rao === "cos") {
        if (Math.abs(k) > 1 + 1e-12) return [];
        var b = Math.acos(Math.max(-1, Math.min(1, k))) / DEG;
        return uniq([mod360(b), mod360(-b)]);
      }
      var t = Math.atan(k) / DEG;
      return uniq([mod360(t), mod360(t + 180)]);
    }
    function uniq(v) {
      var o = [];
      v.forEach(function (x) {
        if (Math.abs(x - Math.round(x)) < 1e-7) x = Math.round(x);
        if (x >= 360 - 1e-9) x = 0;
        if (!o.some(function (y) { return Math.abs(y - x) < 1e-6; })) o.push(x);
      });
      return o.sort(function (p, q) { return p - q; });
    }
    function degTex(x) {
      if (Math.abs(x - Math.round(x)) < 1e-7) return Math.round(x) + "^\\circ";
      // graus i minuts
      var d = Math.floor(x), m = Math.round((x - d) * 60);
      if (m === 60) { d += 1; m = 0; }
      return d + "^\\circ\\," + m + "'";
    }
    /* angle (en graus) escrit en la unitat triada */
    function angTex(x) {
      if (!useRad) return degTex(x);
      if (Math.abs(x - Math.round(x)) < 1e-7) {
        var r = radTex(Math.round(x));
        if (r) return r;
      }
      return num(x * DEG, 3);
    }
    /* angle (en graus) en text pla per a les etiquetes del dibuix */
    function angPlain(x) {
      var exact = Math.abs(x - Math.round(x)) < 1e-7;
      if (!useRad) {
        if (exact) return " = " + Math.round(x) + "°";
        var d = Math.floor(x), m = Math.round((x - d) * 60);
        if (m === 60) { d += 1; m = 0; }
        return " ≈ " + d + "°" + m + "′";
      }
      if (exact) {
        var dg = Math.round(x);
        if (dg === 0) return " = 0";
        var g = gcd(dg, 180), n = dg / g, dd = 180 / g;
        if (dd <= 12) return " = " + (n === 1 ? "" : n) + "π" + (dd === 1 ? "" : "/" + dd);
      }
      return " ≈ " + (x * DEG).toFixed(3).replace(".", ",");
    }
    function approxSign(x) {
      if (useRad) return Math.abs(x - Math.round(x)) < 1e-7 && radTex(Math.round(x)) ? "=" : "\\approx ";
      return Math.abs(x - Math.round(x)) < 1e-7 ? "=" : "\\approx ";
    }
    function drawEq() {
      var sk = snapK(state.k), k = sk.v;
      c.g = dyn;
      if (rao === "sin") c.line(-L + 0.05, k, L - 0.05, k, "tg-kline");
      else if (rao === "cos") c.line(k, -L + 0.05, k, L - 0.05, "tg-kline");
      else {
        c.line(1, -L + 0.05, 1, L - 0.05, "tg-thin tg-dash");
        var r = 1.55, at = Math.atan(k);
        c.line(-r * Math.cos(at), -r * Math.sin(at), r * Math.cos(at), r * Math.sin(at), "tg-kline");
        if (Math.abs(k) <= L - 0.05) c.dot(1, k, "tg-c-tan", null, 3.5);
        c.line(1, 0, 1, Math.max(-L + 0.05, Math.min(L - 0.05, k)), "tg-tan tg-thick");
      }
      var sols = solsOf(k);
      sols.forEach(function (x, i) {
        var co = Math.cos(x * DEG), si = Math.sin(x * DEG);
        c.line(0, 0, co, si, "tg-main");
        if (x > 0) c.arc(0, 0, 0.16 + 0.1 * i, 0, x, "tg-ang " + (i ? "tg-c-tan" : "tg-c-ang"));
        if (rao === "sin") c.line(co, 0, co, si, "tg-sin tg-thick");
        if (rao === "cos") c.line(0, 0, co, 0, "tg-cos tg-thick");
        c.dot(co, si, i ? "tg-c-tan" : "tg-c-ang", null, 6);
        // etiqueta lluny de la recta k: a sobre/sota (sinus), a un costat (cosinus) o perpendicular (tangent)
        var lx, ly, anc;
        if (rao === "sin") {
          lx = co; ly = si + (si >= 0 ? 0.13 : -0.15); anc = co >= 0 ? "start" : "end";
          lx += co >= 0 ? -0.02 : 0.02;
        } else if (rao === "cos") {
          lx = co + (co >= 0 ? 0.09 : -0.09); ly = si + (si >= 0 ? 0.08 : -0.1); anc = co >= 0 ? "start" : "end";
        } else {
          var nx = -si, ny = co;
          lx = co + nx * 0.12; ly = si + ny * 0.12; anc = nx >= 0 ? "start" : "end";
        }
        c.text(lx, ly, "x" + "\u2081\u2082"[i] + angPlain(x), "tg-lab tg-sol " + (i ? "tg-c-tan" : "tg-c-ang"), anc, 0, 0);
      });
      c.g = c.svg;
      var fn = "\\" + rao;
      var kt = sk.tex;
      var per = useRad ? "2\\pi k" : "360^\\circ k";
      var perT = useRad ? "\\pi k" : "180^\\circ k";
      var html = "<p class='trig-read__h'>" + tex(fn + " x = " + kt) + "</p>";
      if (!sols.length) {
        html += "<p>No hi ha cap solució: " + tex("-1\\le " + fn + " x\\le 1") + ".</p>";
      } else {
        var calc = (rao === "sin" ? Math.asin(k) : rao === "cos" ? Math.acos(k) : Math.atan(k)) / DEG;
        if (Math.abs(calc - Math.round(calc)) < 1e-7) calc = Math.round(calc);
        html += "<p>La calculadora" + (useRad ? " (en mode radians)" : "") + " dona " +
          tex("\\text{" + ({ sin: "arcsin", cos: "arccos", tan: "arctan" })[rao] + "}" + (kt.charAt(0) === "-" ? "\\left(" + kt + "\\right)" : "\\," + kt) + approxSign(calc) + angTex(calc)) + ". " +
          (sols.length === 1 ? "A la primera volta només hi ha una solució:" : "A la primera volta hi ha dues solucions:") + "</p>";
        html += "<p class='trig-vals'>" + sols.map(function (x, i) { return tex("x_" + (i + 1) + approxSign(x) + angTex(x)); }).join("") + "</p>";
        var all;
        if (rao === "tan") all = tex("x" + approxSign(sols[0]) + angTex(sols[0]) + "+" + perT + "\\quad(k\\in\\mathbb Z)");
        else all = tex(sols.map(function (x) { return angTex(x) + "+" + per; }).join(",\\quad ") + "\\quad(k\\in\\mathbb Z)");
        html += "<p>Totes les solucions: " + all + "</p>";
        if (rao === "tan" && sols.length === 2) html += "<p class='trig-hint'>" + "Les dues solucions estan separades mitja volta, i per això s'escriuen juntes." + "</p>";
      }
      read.innerHTML = html;
      sl.out.innerHTML = tex(kt);
    }

    function redraw() {
      while (dyn.firstChild) dyn.removeChild(dyn.firstChild);
      if (mode === "equacio") drawEq(); else drawRaons();
    }

    var sl;
    if (mode === "equacio") {
      var segs = el("div", "trig-segs");
      ctl.appendChild(segs);
      var segR = el("div", "eq-seg");
      segR.setAttribute("role", "group");
      segR.setAttribute("aria-label", "Raó trigonomètrica");
      var segU = el("div", "eq-seg");
      segU.setAttribute("role", "group");
      segU.setAttribute("aria-label", "Unitats");
      segs.appendChild(segR);
      segs.appendChild(segU);
      var bR = {}, bU = {};
      [["sin", "sin x = k"], ["cos", "cos x = k"], ["tan", "tan x = k"]].forEach(function (o) {
        var b = el("button", "eq-seg__b", o[1]);
        b.type = "button";
        b.addEventListener("click", function () { setRao(o[0]); });
        segR.appendChild(b);
        bR[o[0]] = b;
      });
      [["deg", "Graus"], ["rad", "Radians"]].forEach(function (o) {
        var b = el("button", "eq-seg__b", o[1]);
        b.type = "button";
        b.addEventListener("click", function () {
          useRad = o[0] === "rad";
          mark();
          redraw();
        });
        segU.appendChild(b);
        bU[o[0]] = b;
      });
      var mark = function () {
        for (var r in bR) {
          bR[r].classList.toggle("is-on", r === rao);
          bR[r].setAttribute("aria-pressed", r === rao ? "true" : "false");
        }
        bU.deg.classList.toggle("is-on", !useRad);
        bU.rad.classList.toggle("is-on", useRad);
        bU.deg.setAttribute("aria-pressed", useRad ? "false" : "true");
        bU.rad.setAttribute("aria-pressed", useRad ? "true" : "false");
      };
      var setLim = function () {
        var lim = rao === "tan" ? 3 : 1.2;
        sl.input.min = -lim;
        sl.input.max = lim;
        if (Math.abs(state.k) > lim) state.k = lim * Math.sign(state.k);
        sl.input.value = state.k;
      };
      var setRao = function (r) {
        rao = r;
        setLim();
        mark();
        redraw();
      };
      sl = slider(ctl, "Valor de k", -1.2, 1.2, 0.01, state.k, function (v) { state.k = v; redraw(); });
      setLim();
      mark();
    } else {
      sl = slider(ctl, "Angle α", 0, 360, 1, state.a, function (v) { state.a = v; redraw(); });
      // arrossegar el punt P
      var drag = false;
      function setFrom(e) {
        var r = c.svg.getBoundingClientRect();
        var px = (e.clientX - r.left) * c.w / r.width, py = (e.clientY - r.top) * c.h / r.height;
        var x = (px - c.pad) / c.k + c.x0, y = (c.h - c.pad - py) / c.k + c.y0;
        var a = Math.round(mod360(Math.atan2(y, x) / DEG));
        if (a === 360) a = 0;
        state.a = a;
        sl.input.value = a;
        redraw();
      }
      c.svg.addEventListener("pointerdown", function (e) { drag = true; c.svg.setPointerCapture(e.pointerId); setFrom(e); });
      c.svg.addEventListener("pointermove", function (e) { if (drag) setFrom(e); });
      c.svg.addEventListener("pointerup", function () { drag = false; });
      c.svg.classList.add("is-drag");
      var bt = el("div", "trig-btns");
      [30, 45, 60, 120, 135, 150, 210, 225, 240, 300, 315, 330].forEach(function (v) {
        var b = el("button", "trig-btn", v + "°");
        b.type = "button";
        b.addEventListener("click", function () { state.a = v; sl.input.value = v; redraw(); });
        bt.appendChild(b);
      });
      ctl.appendChild(bt);
    }
    redraw();
    if (PRINT) ctl.style.display = "none";
  }

  /* ---------------- descoberta dels quadrants ---------------- */

  var DISC_MSG = {
    1: "Al **primer quadrant** les dues coordenades de $P$ són **positives**, i són el cosinus i el sinus que ja coneixem: $P=(\\cos\\alpha,\\sin\\alpha)$.",
    2: "Ara $P$ és al **segon quadrant**, a l'esquerra de l'eix vertical: la seva **abscissa és negativa** i l'ordenada continua sent positiva. Encara hi podem dibuixar un triangle rectangle, però ara queda a l'esquerra.",
    3: "Ara $P$ és al **tercer quadrant**, a baix i a l'esquerra: **les dues coordenades són negatives**.",
    4: "Ara $P$ és al **quart quadrant**, a baix i a la dreta: l'abscissa torna a ser positiva, però l'**ordenada és negativa**.",
    0: "$P$ és sobre un **eix**: una de les dues coordenades és $0$ i el triangle desapareix.",
  };

  /* Versió per imprimir: quatre vinyetes, una per quadrant */
  function printDescobreix(node) {
    figWrap(node);
    var grid = el("div", "trig-printgrid is-4");
    node.appendChild(grid);
    [40, 130, 220, 310].forEach(function (a) {
      var cell = el("div", "trig-printcell");
      grid.appendChild(cell);
      var L = 1.35;
      var c = new Canvas(cell, { x0: -L, x1: L, y0: -L, y1: L, w: 220, label: "Punt P al quadrant de " + a + "°" });
      var co = Math.cos(a * DEG), si = Math.sin(a * DEG);
      c.line(-L + 0.05, 0, L - 0.05, 0, "tg-axis");
      c.line(0, -L + 0.05, 0, L - 0.05, "tg-axis");
      c.circle(0, 0, 1, "tg-circ");
      c.arc(0, 0, 0.25, 0, a, "tg-ang tg-c-ang");
      c.poly([[0, 0], [co, 0], [co, si]], "tg-tri");
      c.line(co, 0, co, si, "tg-sin tg-thick");
      c.line(0, 0, co, 0, "tg-cos tg-thick");
      c.line(0, 0, co, si, "tg-main");
      c.dot(co, si, "tg-c-ang", null, 5);
      c.text(co, si, "P", "tg-lab", co >= 0 ? "start" : "end", co >= 0 ? 8 : -8, si >= 0 ? -8 : 13);
      var q = quadrant(a);
      cell.appendChild(el("p", "trig-printcap", tex("\\alpha=" + a + "^\\circ") + " · " + QN[q] + " quadrant<br>" +
        tex("P\\approx(" + num(co, 2) + ";\\ " + num(si, 2) + ")")));
    });
  }

  function mountDescobreix(node) {
    if (PRINT) return printDescobreix(node);
    figWrap(node);
    var box = el("div", "trig-figbox");
    node.appendChild(box);
    var ctl = el("div", "trig-ctls");
    node.appendChild(ctl);
    var read = el("div", "trig-read");
    node.appendChild(read);
    var L = 1.4;
    var c = new Canvas(box, { x0: -L, x1: L, y0: -L, y1: L, w: 360, maxw: 380, label: "Circumferència goniomètrica: descobreix els quadrants" });
    var base = c.group("");
    c.g = base;
    c.line(-L + 0.05, 0, L - 0.05, 0, "tg-axis");
    c.line(0, -L + 0.05, 0, L - 0.05, "tg-axis");
    c.circle(0, 0, 1, "tg-circ");
    c.text(1, 0, "1", "tg-tick", "start", 4, 10);
    c.text(0, 1, "1", "tg-tick", "start", 5, -8);
    c.text(-1, 0, "−1", "tg-tick", "end", -3, 10);
    c.text(0, -1, "−1", "tg-tick", "start", 5, 9);
    var dyn = c.group("");
    // cobertes dels quadrants encara no visitats
    var covers = {};
    var QR = { 2: [-L, 0, 0, L], 3: [-L, -L, 0, 0], 4: [0, -L, L, 0] };
    var cg = c.group("tg-covers");
    [2, 3, 4].forEach(function (q) {
      var r = QR[q];
      var g = mk("g", { class: "tg-cover" }, cg);
      mk("rect", { x: c.X(r[0]), y: c.Y(r[3]), width: c.X(r[2]) - c.X(r[0]), height: c.Y(r[1]) - c.Y(r[3]) }, g);
      var t = mk("text", { x: c.X((r[0] + r[2]) / 2), y: c.Y((r[1] + r[3]) / 2), "text-anchor": "middle", "dominant-baseline": "middle" }, g);
      t.textContent = "?";
      covers[q] = g;
    });
    c.g = c.svg;
    var seen = { 1: true };
    var start = +(node.getAttribute("data-angle") || 40);
    var state = { a: start, last: 1 };

    function draw() {
      var a = state.a, co = Math.cos(a * DEG), si = Math.sin(a * DEG);
      while (dyn.firstChild) dyn.removeChild(dyn.firstChild);
      var q = quadrant(a);
      var isNew = false;
      if (q && !seen[q]) {
        seen[q] = true;
        isNew = true;
        covers[q].classList.add("is-open");
      }
      c.g = dyn;
      c.arc(0, 0, 0.22, 0, a, "tg-ang tg-c-ang");
      if (q) {
        c.poly([[0, 0], [co, 0], [co, si]], "tg-tri");
        c.right([co, 0], [0, 0], [co, si], 0.07);
      }
      c.line(co, 0, co, si, "tg-sin tg-thick");
      c.line(0, 0, co, 0, "tg-cos tg-thick");
      c.line(0, 0, co, si, "tg-main");
      c.text(co / 2 + (si >= 0 ? -0.06 : 0.06) * Math.sign(co || 1), si / 2 + 0.06, "1", "tg-lab", "middle");
      c.dot(co, si, "tg-handle", null, 7);
      c.text(co, si, "P", "tg-lab", co >= 0 ? "start" : "end", co >= 0 ? 10 : -10, si >= 0 ? -10 : 14);
      c.g = c.svg;
      var all = seen[2] && seen[3] && seen[4];
      var key = q || 0;
      var html = "<p class='trig-read__h'>" + tex("\\alpha=" + a + "^\\circ") + " · " + (q ? "<strong>" + QN[q] + " quadrant</strong>" : "<strong>sobre un eix</strong>") + "</p>";
      html += "<p class='trig-coords'>" + tex("P\\approx\\big(") + "<span class='tg-c-cos'>" + tex(num(co, 3)) + "</span>" + tex(";\\ ") +
        "<span class='tg-c-sin'>" + tex(num(si, 3)) + "</span>" + tex("\\big)") + "</p>";
      html += "<p class='trig-msg" + (isNew ? " is-new" : "") + "'>" + richTxt(DISC_MSG[key]) + "</p>";
      if (all) html += "<p class='trig-msg is-done'>" + richTxt("Ja has recorregut **tota la circumferència**. Per a qualsevol angle, el punt $P$ té unes coordenades ben definides, que poden ser positives, negatives o zero.") + "</p>";
      else html += "<p class='trig-hint'>" + richTxt("Continua obrint l'angle per descobrir els quadrants amagats.") + "</p>";
      read.innerHTML = html;
      sl.out.innerHTML = tex(a + "^\\circ");
    }
    var sl = slider(ctl, "Angle α", 0, 360, 1, start, function (v) { state.a = v; draw(); });
    var drag = false;
    function setFrom(e) {
      var r = c.svg.getBoundingClientRect();
      var px = (e.clientX - r.left) * c.w / r.width, py = (e.clientY - r.top) * c.h / r.height;
      var x = (px - c.pad) / c.k + c.x0, y = (c.h - c.pad - py) / c.k + c.y0;
      var a = Math.round(mod360(Math.atan2(y, x) / DEG));
      if (a === 360) a = 0;
      state.a = a;
      sl.input.value = a;
      draw();
    }
    c.svg.addEventListener("pointerdown", function (e) { drag = true; c.svg.setPointerCapture(e.pointerId); setFrom(e); });
    c.svg.addEventListener("pointermove", function (e) { if (drag) setFrom(e); });
    c.svg.addEventListener("pointerup", function () { drag = false; });
    c.svg.classList.add("is-drag");
    var reset = el("button", "trig-btn", "↺ Torna a començar");
    reset.type = "button";
    reset.addEventListener("click", function () {
      seen = { 1: true };
      [2, 3, 4].forEach(function (q) { covers[q].classList.remove("is-open"); });
      state.a = start;
      sl.input.value = start;
      draw();
    });
    ctl.appendChild(reset);
    draw();
  }

  /* text amb **negreta** i $fórmules$ */
  function richTxt(str) {
    return String(str).split("$").map(function (seg, i) {
      return i % 2 === 1 ? tex(seg) : seg.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    }).join("");
  }

  /* ---------------- cas ambigu del teorema del sinus ---------------- */

  function mountAmbigu(node, cell) {
    if (PRINT && !cell) {
      figWrap(node);
      var grid = el("div", "trig-printgrid is-3");
      node.appendChild(grid);
      [1.5, 3, 5].forEach(function (a) {
        var sub = el("div", "trig-printcell");
        sub.setAttribute("data-alpha", node.getAttribute("data-alpha") || "30");
        sub.setAttribute("data-b", node.getAttribute("data-b") || "4");
        sub.setAttribute("data-a", String(a));
        grid.appendChild(sub);
        mountAmbigu(sub, true);
      });
      return;
    }
    if (!cell) figWrap(node);
    var al = +(node.getAttribute("data-alpha") || 30), b = +(node.getAttribute("data-b") || 4);
    var box = el("div", "trig-figbox");
    node.appendChild(box);
    var ctl = el("div", "trig-ctls");
    node.appendChild(ctl);
    var read = el("div", "trig-read");
    node.appendChild(read);
    var c = cell
      ? new Canvas(box, { x0: -1.6, x1: 8.4, y0: -0.8, y1: 3.3, w: 300, label: "Cas ambigu del teorema del sinus" })
      : new Canvas(box, { x0: -2.6, x1: 9.7, y0: -0.8, y1: 3.4, w: 600, maxw: 640, label: "Cas ambigu del teorema del sinus" });
    // la circumferència de radi a pot sortir de la figura: la retallem perquè no tapi el text
    c.svg.classList.add("is-clipped");
    var dyn = c.group("");
    var A = [0, 0], C = [b * Math.cos(al * DEG), b * Math.sin(al * DEG)], h = C[1];
    function draw(a) {
      while (dyn.firstChild) dyn.removeChild(dyn.firstChild);
      c.g = dyn;
      c.line(-2.5, 0, 0, 0, "tg-thin tg-dash");
      c.line(0, 0, 9.5, 0, "tg-axis");
      var d2 = a * a - h * h, xs = [], bad = [];
      if (d2 >= -1e-9) {
        var s = Math.sqrt(Math.max(0, d2));
        [C[0] - s, C[0] + s].forEach(function (x) {
          if (x > 1e-6 && !xs.some(function (y) { return Math.abs(y - x) < 1e-6; })) xs.push(x);
          else if (x <= 1e-6 && s > 1e-6) bad.push(x);
        });
      }
      // només la part de la circumferència de radi a que passa a prop de la base, com un traç de compàs
      var run = [];
      var flush = function () {
        if (run.length > 1) c.poly(run, "tg-circ tg-dash", null, true);
        run = [];
      };
      for (var t = 0; t <= 720; t++) {
        var th = (t / 2) * DEG;
        var px = C[0] + a * Math.cos(th), py = C[1] + a * Math.sin(th);
        if (py <= 1.5 && py >= -0.62 && px >= -2.55 && px <= 9.65) run.push([px, py]);
        else flush();
      }
      flush();
      xs.slice().reverse().forEach(function (x, i) {
        c.poly([A, [x, 0], C], "tg-tri " + (xs.length === 2 && i === 1 ? "tg-tri-0" : "tg-tri-2"));
      });
      c.line(A[0], A[1], C[0], C[1], "tg-main");
      c.angle(A, [1, 0], C, 0.7, al + "°", "tg-c-ang", 1.05);
      c.side(A, C, "b = " + num(b, 1).replace("{,}", ","), 0.32);
      c.line(C[0], C[1], C[0], 0, "tg-thin tg-dash");
      c.text(C[0] + 0.1, h / 2, "h", "tg-lab tg-faint-t", "start");
      xs.forEach(function (x, i) {
        c.line(C[0], C[1], x, 0, "tg-sin tg-thick");
        c.dot(x, 0, "tg-c-sin");
        c.text(x, 0, xs.length === 2 ? "B" + "\u2081\u2082"[i] : "B", "tg-lab", "middle", 0, 18);
      });
      bad.forEach(function (x) {
        c.line(C[0], C[1], x, 0, "tg-thin tg-dash");
        c.dot(x, 0, "tg-discard", null, 5);
      });
      c.dot(C[0], C[1]);
      c.text(C[0], C[1], "C", "tg-lab", "middle", 0, -14);
      c.text(0, 0, "A", "tg-lab", "end", -6, 8);
      c.g = c.svg;
      var at = num(a, 2), ht = num(h, 2);
      var msg;
      if (!xs.length) msg = "Com que " + tex("a<h=" + ht) + ", el costat " + tex("a") + " no arriba a la base: <strong>no hi ha cap triangle</strong>.";
      else if (Math.abs(a - h) < 0.005) msg = "Com que " + tex("a=h") + ", hi ha <strong>un sol triangle</strong>, i és rectangle.";
      else if (xs.length === 2) msg = "Com que " + tex("h<a<b") + ", la circumferència talla la base en dos punts: <strong>hi ha dos triangles</strong> (un amb " + tex("\\beta") + " agut i un altre amb " + tex("\\beta") + " obtús).";
      else msg = "Com que " + tex("a\\geq b") + ", l'altre punt de tall (el blanc) queda a l'esquerra d'" + tex("A") + ", fora del costat de l'angle: <strong>hi ha un sol triangle</strong>.";
      if (cell) {
        var nT = !xs.length ? "cap triangle" : xs.length === 2 ? "dos triangles" : "un triangle";
        read.innerHTML = "<p class='trig-printcap'>" + tex("a=" + at) + ": <strong>" + nT + "</strong></p>";
        return;
      }
      read.innerHTML = "<p class='trig-read__h'>" + tex("a=" + at + ",\\quad b=" + num(b, 2) + ",\\quad h=b\\sin\\alpha=" + ht) + "</p><p>" + msg + "</p>";
      sl.out.innerHTML = tex(at);
    }
    var sl = slider(ctl, "Costat a", 1, 6, 0.05, +(node.getAttribute("data-a") || 3), draw);
    draw(+sl.input.value);
    if (PRINT) ctl.style.display = "none";
  }

  /* ---------------- de la circumferència a la gràfica ---------------- */

  function piTick(v) {
    // v en unitats de pi/2
    var map = { 0: "0", 1: "π/2", 2: "π", 3: "3π/2", 4: "2π", 5: "5π/2", 6: "3π", 7: "7π/2", 8: "4π" };
    if (v < 0) return "−" + map[-v];
    return map[v];
  }

  function mountOnada(node) {
    figWrap(node);
    var f = node.getAttribute("data-f") || "sin";
    var box = el("div", "trig-figbox");
    node.appendChild(box);
    var ctl = el("div", "trig-ctls");
    node.appendChild(ctl);
    var TW = 2 * Math.PI;
    var c = new Canvas(box, { x0: -1.25, x1: 1.6 + TW + 0.3, y0: -1.3, y1: 1.3, w: 640, maxw: 720, label: "De la circumferència a la gràfica de " + f + " x" });
    var ox = 1.6;
    var base = c.group("");
    c.g = base;
    c.circle(0, 0, 1, "tg-circ");
    c.line(-1.15, 0, 1.15, 0, "tg-axis");
    c.line(0, -1.2, 0, 1.2, "tg-axis");
    c.line(ox - 0.1, 0, ox + TW + 0.25, 0, "tg-axis");
    c.line(ox, -1.2, ox, 1.2, "tg-axis");
    for (var i = 1; i <= 4; i++) {
      c.line(ox + i * Math.PI / 2, -0.05, ox + i * Math.PI / 2, 0.05, "tg-axis");
      c.text(ox + i * Math.PI / 2, 0, piTick(i), "tg-tick", "middle", 0, 14);
    }
    c.text(ox, 1, "1", "tg-tick", "end", -4, 0);
    c.text(ox, -1, "−1", "tg-tick", "end", -4, 0);
    c.line(ox - 0.04, 1, ox + 0.04, 1, "tg-axis");
    c.line(ox - 0.04, -1, ox + 0.04, -1, "tg-axis");
    var full = [];
    for (var j = 0; j <= 200; j++) {
      var t = TW * j / 200;
      full.push([ox + t, f === "sin" ? Math.sin(t) : Math.cos(t)]);
    }
    c.poly(full, "tg-curve tg-faint", null, true);
    var dyn = c.group("");
    c.g = c.svg;
    function draw(a) {
      while (dyn.firstChild) dyn.removeChild(dyn.firstChild);
      c.g = dyn;
      var t = a * DEG, co = Math.cos(t), si = Math.sin(t), y = f === "sin" ? si : co;
      var pts = [];
      for (var j = 0; j <= Math.max(2, Math.round(a / 2)); j++) {
        var s = t * j / Math.max(2, Math.round(a / 2));
        pts.push([ox + s, f === "sin" ? Math.sin(s) : Math.cos(s)]);
      }
      c.poly(pts, "tg-curve " + (f === "sin" ? "tg-c-sin" : "tg-c-cos"), null, true);
      c.arc(0, 0, 1, 0, a, "tg-tan tg-thick");
      c.line(0, 0, co, si, "tg-main");
      if (f === "sin") {
        c.line(co, 0, co, si, "tg-sin tg-thick");
        c.line(co, si, ox + t, si, "tg-thin tg-dash");
        c.line(ox + t, 0, ox + t, si, "tg-sin tg-thick");
      } else {
        c.line(0, 0, co, 0, "tg-cos tg-thick");
        c.line(ox + t, 0, ox + t, co, "tg-cos tg-thick");
      }
      c.line(ox, -0.001, ox + t, -0.001, "tg-tan tg-thick");
      c.dot(co, si, "tg-handle", null, 5.5);
      c.dot(ox + t, y, f === "sin" ? "tg-c-sin" : "tg-c-cos", null, 5);
      c.g = c.svg;
      var rad = radTex(a);
      sl.out.innerHTML = tex("x=" + a + "^\\circ" + (rad ? "=" + rad : "\\approx" + num(t, 2)) + "\\ \\text{rad}");
    }
    var sl = slider(ctl, "Angle x", 0, 360, 1, +(node.getAttribute("data-angle") || 120), draw);
    var play = el("button", "trig-btn", "▶ Reprodueix");
    play.type = "button";
    var timer = null;
    play.addEventListener("click", function () {
      if (timer) { clearInterval(timer); timer = null; play.textContent = "▶ Reprodueix"; return; }
      var v = +sl.input.value >= 360 ? 0 : +sl.input.value;
      play.textContent = "❚❚ Atura";
      timer = setInterval(function () {
        v += 2;
        if (v > 360) { clearInterval(timer); timer = null; play.textContent = "▶ Reprodueix"; return; }
        sl.input.value = v; draw(v);
      }, 30);
    });
    ctl.appendChild(play);
    if (PRINT) ctl.style.display = "none";
    draw(+sl.input.value);
  }

  /* ---------------- gràfiques de funcions ---------------- */

  function mountGraph(node) {
    figWrap(node);
    var f = node.getAttribute("data-f") || "sin";
    var xr = (node.getAttribute("data-x") || "-2,2").split(",").map(Number);
    var kAttr = node.getAttribute("data-k");
    var x0 = xr[0] * Math.PI, x1 = xr[1] * Math.PI;
    var amp = +(node.getAttribute("data-amp") || 1), freq = +(node.getAttribute("data-freq") || 1);
    var ref = node.getAttribute("data-ref");
    var Y = f === "tan" ? 3.2 : +(node.getAttribute("data-y") || Math.max(1.45, Math.abs(amp) + 0.45));
    var c = new Canvas(node, { x0: x0 - 0.25, x1: x1 + 0.25, y0: -Y, y1: Y, w: +(node.getAttribute("data-w") || 640), ky: f === "tan" ? 0.42 : 1, maxw: 720, label: node.getAttribute("data-mono") ? "Gràfica d'una funció trigonomètrica" : "Gràfica de y = " + f + " x" });
    // quadrícula a múltiples de pi/2
    var i0 = Math.ceil(xr[0] * 2), i1 = Math.floor(xr[1] * 2), later = [];
    for (var i = i0; i <= i1; i++) {
      var x = i * Math.PI / 2;
      c.line(x, -Y + 0.05, x, Y - 0.05, "tg-grid");
      if (i !== 0) later.push([x, 0, piTick(i), "middle", 0, 14]);
      if (f === "tan" && i % 2 !== 0) c.line(x, -Y + 0.05, x, Y - 0.05, "tg-asym");
    }
    var yt = f === "tan" ? [-3, -2, -1, 1, 2, 3] : Math.abs(amp) > 1.5 ? [-2, -1, 1, 2] : [-1, 1];
    yt.forEach(function (y) {
      c.line(x0 - 0.2, y, x1 + 0.2, y, "tg-grid");
      later.push([x0 <= 0 && x1 > 0 && x0 < 0 ? 0 : x0, y, y < 0 ? "−" + (-y) : String(y), "end", -5, 0]);
    });
    c.line(x0 - 0.2, 0, x1 + 0.2, 0, "tg-axis");
    if (x0 <= 0 && x1 >= 0) c.line(0, -Y + 0.05, 0, Y - 0.05, "tg-axis");
    var cls = "tg-curve " + (node.getAttribute("data-mono") ? "tg-c-sin" : ({ sin: "tg-c-sin", cos: "tg-c-cos", tan: "tg-c-tan" })[f]);
    var fn = { sin: Math.sin, cos: Math.cos, tan: Math.tan }[f];
    if (f === "tan") {
      for (var b = Math.floor(xr[0]) - 1; b <= Math.ceil(xr[1]); b++) {
        var lo = Math.max(x0, (b - 0.5) * Math.PI + 0.001), hi = Math.min(x1, (b + 0.5) * Math.PI - 0.001);
        if (hi <= lo) continue;
        var pts = [];
        for (var j = 0; j <= 160; j++) {
          var t = lo + (hi - lo) * j / 160, y = Math.tan(t);
          if (Math.abs(y) <= Y - 0.05) pts.push([t, y]);
        }
        if (pts.length > 1) c.poly(pts, cls, null, true);
      }
    } else {
      var p = [], p0 = [];
      for (var k = 0; k <= 400; k++) {
        var tt = x0 + (x1 - x0) * k / 400;
        p.push([tt, amp * fn(freq * tt)]);
        p0.push([tt, fn(tt)]);
      }
      if (ref) c.poly(p0, "tg-curve tg-faint", null, true);
      c.poly(p, cls, null, true);
    }
    later.forEach(function (t) { c.text(t[0], t[1], t[2], "tg-tick", t[3], t[4], t[5]); });
    if (kAttr !== null) {
      var kv = +kAttr;
      c.line(x0 - 0.2, kv, x1 + 0.2, kv, "tg-kline");
      // solucions dins de l'interval
      var base = f === "sin" ? [Math.asin(kv), Math.PI - Math.asin(kv)] : f === "cos" ? [Math.acos(kv), -Math.acos(kv)] : [Math.atan(kv)];
      var per = f === "tan" ? Math.PI : 2 * Math.PI;
      base.forEach(function (s0) {
        for (var n = -6; n <= 6; n++) {
          var s = s0 + n * per;
          if (s >= x0 - 1e-9 && s <= x1 + 1e-9 && !isNaN(s)) c.dot(s, kv, "tg-c-ang", null, 4.5);
        }
      });
    }
  }

  /* ---------------- inici ---------------- */

  function init() {
    mountFigs();
    var map = [
      [".trig-semblanca", mountSemblanca], [".trig-descobreix", mountDescobreix], [".trig-unit", mountUnit], [".trig-ambigu", mountAmbigu],
      [".trig-onada", mountOnada], [".trig-graph", mountGraph],
    ];
    map.forEach(function (m) {
      var nodes = document.querySelectorAll(m[0]);
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        if (n.getAttribute("data-ready")) continue;
        n.setAttribute("data-ready", "1");
        try {
          m[1](n);
        } catch (e) {
          if (window.console) console.error(e);
        }
      }
    });
  }

  if (typeof document$ !== "undefined" && document$.subscribe) document$.subscribe(init);
  else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
