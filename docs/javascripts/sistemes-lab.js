/* Laboratori de sistemes (pàgina equacions/laboratori_sistemes.md).
 *
 * Donat un sistema de dues equacions amb dues incògnites (x, y), dibuixa
 * cada equació com una corba del pla, en troba els punts de tall (que són
 * les solucions del sistema) i en fa la comprovació substituint-los a les
 * dues equacions.
 *
 *   <div id="lab-sistemes"></div>                         laboratori interactiu
 *   <div class="sys-demo" data-e1="x-y=1" data-e2="x^2+y^2=25"></div>   gràfica fixa
 *
 * La part de càlcul (lectura d'expressions, corbes i solucions) no depèn
 * del navegador i es pot provar amb Node: require("./sistemes-lab.js").
 */
(function () {
  "use strict";

  /* ================= lectura d'expressions ================= */

  function SysErr(msg) {
    var e = new Error(msg);
    e.sys = true;
    return e;
  }

  var NAMES = ["sqrt", "arrel", "cbrt", "exp", "abs", "log", "ln", "pi", "e", "x", "y"];
  var HELP_NAMES = "les variables $x$ i $y$, nombres, $e$, $\\pi$, les operacions + − · / ^ i les funcions sqrt( ), cbrt( ), ln( ), log( ), log_2( ), exp( ) i abs( )";

  function normalize(s) {
    return String(s)
      .replace(/[·×∙⋅]/g, "*")
      .replace(/[−–—]/g, "-")
      .replace(/²/g, "^2")
      .replace(/³/g, "^3")
      .replace(/√/g, "sqrt")
      .replace(/π/g, "pi")
      .replace(/[XY]/g, function (c) { return c.toLowerCase(); });
  }

  function tokenize(s) {
    var toks = [];
    var i = 0;
    while (i < s.length) {
      var ch = s[i];
      var rest = s.slice(i);
      var m;
      if (/\s/.test(ch)) {
        i++;
      } else if ((m = /^(\d+([.,]\d+)?|[.,]\d+)/.exec(rest))) {
        toks.push({ t: "num", v: Number(m[1].replace(",", ".")) });
        i += m[1].length;
      } else if ((m = /^log_\{?(\d+([.,]\d+)?)\}?/.exec(rest)) || (m = /^log(\d+)/.exec(rest))) {
        toks.push({ t: "fn", v: "logb", base: Number(m[1].replace(",", ".")) });
        i += m[0].length;
      } else if ((m = /^[a-z]+/.exec(rest))) {
        var w = m[0];
        var j = 0;
        while (j < w.length) {
          var found = null;
          for (var k = 0; k < NAMES.length; k++) {
            if (w.substr(j, NAMES[k].length) === NAMES[k]) {
              found = NAMES[k];
              break;
            }
          }
          if (!found) throw SysErr("No entenc «" + w + "». Pots fer servir " + HELP_NAMES + ".");
          if (found === "x" || found === "y") toks.push({ t: "var", v: found });
          else if (found === "e" || found === "pi") toks.push({ t: "const", v: found });
          else toks.push({ t: "fn", v: found === "arrel" ? "sqrt" : found });
          j += found.length;
        }
        i += w.length;
      } else if ("+-*/^()".indexOf(ch) >= 0) {
        toks.push({ t: ch });
        i++;
      } else {
        throw SysErr("No entenc el símbol «" + ch + "».");
      }
    }
    return toks;
  }

  function parseExpr(src) {
    var toks = tokenize(normalize(src));
    if (!toks.length) throw SysErr("Falta un dels dos membres de l'equació.");
    var p = 0;
    function peek() { return toks[p]; }
    function take(t) {
      if (!toks[p] || toks[p].t !== t) throw SysErr(t === ")" ? "Falta tancar un parèntesi." : "Expressió incompleta.");
      return toks[p++];
    }
    function startsAtom(tk) {
      return tk && (tk.t === "num" || tk.t === "var" || tk.t === "const" || tk.t === "fn" || tk.t === "(");
    }
    function sum() {
      var a = term();
      while (peek() && (peek().t === "+" || peek().t === "-")) {
        var op = toks[p++].t;
        a = { t: "bin", op: op, a: a, b: term() };
      }
      return a;
    }
    function term() {
      var a = unary();
      for (;;) {
        var tk = peek();
        if (tk && (tk.t === "*" || tk.t === "/")) {
          p++;
          a = { t: "bin", op: tk.t, a: a, b: unary() };
        } else if (startsAtom(tk)) {
          a = { t: "bin", op: "*", a: a, b: power(), imp: true };
        } else break;
      }
      return a;
    }
    function unary() {
      var tk = peek();
      if (tk && tk.t === "-") {
        p++;
        return { t: "neg", a: unary() };
      }
      if (tk && tk.t === "+") {
        p++;
        return unary();
      }
      return power();
    }
    function power() {
      var b = atom();
      if (peek() && peek().t === "^") {
        p++;
        return { t: "bin", op: "^", a: b, b: unary() };
      }
      return b;
    }
    function atom() {
      var tk = peek();
      if (!tk) throw SysErr("Expressió incompleta.");
      p++;
      if (tk.t === "num") return { t: "num", v: tk.v };
      if (tk.t === "var") return { t: "var", v: tk.v };
      if (tk.t === "const") return { t: "const", v: tk.v };
      if (tk.t === "(") {
        var e = sum();
        take(")");
        return e;
      }
      if (tk.t === "fn") {
        var arg;
        if (peek() && peek().t === "(") {
          p++;
          arg = sum();
          take(")");
        } else {
          if (!startsAtom(peek())) throw SysErr("Falta l'argument de la funció " + tk.v + ".");
          arg = power();
        }
        return { t: "fn", f: tk.v, a: arg, base: tk.base };
      }
      throw SysErr("Hi ha un signe «" + tk.t + "» que no és al seu lloc.");
    }
    var e = sum();
    if (p < toks.length) throw SysErr(toks[p].t === ")" ? "Sobra un parèntesi de tancar." : "No entenc l'expressió: revisa-la.");
    return e;
  }

  function parseEquation(src) {
    var s = String(src || "").trim();
    if (!s) throw SysErr("Escriu les dues equacions del sistema.");
    var parts = s.split("=");
    if (parts.length !== 2) {
      throw SysErr(parts.length === 1 ? "Cada equació ha de tenir un signe =." : "Cada equació ha de tenir un sol signe =.");
    }
    var L = parseExpr(parts[0]);
    var R = parseExpr(parts[1]);
    var vars = {};
    collectVars(L, vars);
    collectVars(R, vars);
    return { L: L, R: R, src: s, vars: vars };
  }

  function collectVars(n, out) {
    if (!n) return;
    if (n.t === "var") out[n.v] = true;
    collectVars(n.a, out);
    collectVars(n.b, out);
  }

  /* ================= avaluació ================= */

  function ev(n, x, y) {
    switch (n.t) {
      case "num":
        return n.v;
      case "var":
        return n.v === "x" ? x : y;
      case "const":
        return n.v === "e" ? Math.E : Math.PI;
      case "neg":
        return -ev(n.a, x, y);
      case "bin": {
        var a = ev(n.a, x, y);
        var b = ev(n.b, x, y);
        if (n.op === "+") return a + b;
        if (n.op === "-") return a - b;
        if (n.op === "*") return a * b;
        if (n.op === "/") return b === 0 ? NaN : a / b;
        if (a < 0 && Math.abs(b - Math.round(b)) > 1e-12) return NaN;
        if (a === 0 && b < 0) return NaN;
        return Math.pow(a, b);
      }
      case "fn": {
        var v = ev(n.a, x, y);
        switch (n.f) {
          case "sqrt":
            return v < 0 ? NaN : Math.sqrt(v);
          case "cbrt":
            return Math.cbrt(v);
          case "ln":
            return v <= 0 ? NaN : Math.log(v);
          case "log":
            return v <= 0 ? NaN : Math.log(v) / Math.LN10;
          case "logb":
            return v <= 0 || n.base <= 0 || n.base === 1 ? NaN : Math.log(v) / Math.log(n.base);
          case "exp":
            return Math.exp(v);
          case "abs":
            return Math.abs(v);
        }
      }
    }
    return NaN;
  }

  function hFun(eq) {
    return function (x, y) {
      var l = ev(eq.L, x, y);
      var r = ev(eq.R, x, y);
      return l - r;
    };
  }
  function scaleAt(eq, x, y) {
    return 1 + Math.abs(ev(eq.L, x, y)) + Math.abs(ev(eq.R, x, y));
  }

  /* ================= corbes: «marching squares» ================= */

  /* Retorna els segments de la corba H(x,y)=0 dins de la caixa, i les
     cel·les per on passa. Els salts (asímptotes) no es dibuixen. */
  function contour(H, box, nx, ny) {
    var x0 = box.x0, x1 = box.x1, y0 = box.y0, y1 = box.y1;
    var dx = (x1 - x0) / nx, dy = (y1 - y0) / ny;
    var V = new Float64Array((nx + 1) * (ny + 1));
    var i, j, maxAbs = 0, finite = 0;
    for (j = 0; j <= ny; j++) {
      for (i = 0; i <= nx; i++) {
        var v = H(x0 + i * dx, y0 + j * dy);
        V[j * (nx + 1) + i] = v;
        if (isFinite(v)) {
          finite++;
          if (Math.abs(v) > maxAbs) maxAbs = Math.abs(v);
        }
      }
    }
    var segs = [];
    var cells = new Uint8Array(nx * ny);
    function at(ii, jj) { return V[jj * (nx + 1) + ii]; }
    function cross(xa, ya, va, xb, yb, vb) {
      var t = va / (va - vb);
      var px = xa + t * (xb - xa), py = ya + t * (yb - ya);
      // filtre de salts: en una asímptota el valor «interpolat» no és petit
      var hv = H(px, py);
      if (!isFinite(hv) || Math.abs(hv) > 0.25 * (Math.abs(va) + Math.abs(vb))) return null;
      return [px, py];
    }
    for (j = 0; j < ny; j++) {
      for (i = 0; i < nx; i++) {
        var a = at(i, j), b = at(i + 1, j), c = at(i + 1, j + 1), d = at(i, j + 1);
        if (!(isFinite(a) && isFinite(b) && isFinite(c) && isFinite(d))) continue;
        var xa = x0 + i * dx, xb = xa + dx, ya = y0 + j * dy, yb = ya + dy;
        var pts = [];
        // vores: inferior, dreta, superior, esquerra (en ordre)
        if ((a > 0) !== (b > 0)) pts.push(cross(xa, ya, a, xb, ya, b));
        if ((b > 0) !== (c > 0)) pts.push(cross(xb, ya, b, xb, yb, c));
        if ((c > 0) !== (d > 0)) pts.push(cross(xb, yb, c, xa, yb, d));
        if ((d > 0) !== (a > 0)) pts.push(cross(xa, yb, d, xa, ya, a));
        if (!pts.length) continue;
        cells[j * nx + i] = 1;
        if (pts.length === 2) {
          if (pts[0] && pts[1]) segs.push([pts[0], pts[1]]);
        } else if (pts.length === 4) {
          var mid = H(xa + dx / 2, ya + dy / 2);
          var aPos = a > 0;
          if ((mid > 0) === aPos) {
            if (pts[0] && pts[1]) segs.push([pts[0], pts[1]]);
            if (pts[2] && pts[3]) segs.push([pts[2], pts[3]]);
          } else {
            if (pts[0] && pts[3]) segs.push([pts[0], pts[3]]);
            if (pts[1] && pts[2]) segs.push([pts[1], pts[2]]);
          }
        }
      }
    }
    return { segs: segs, cells: cells, nx: nx, ny: ny, dx: dx, dy: dy, maxAbs: maxAbs, finite: finite };
  }

  /* ================= punts de tall ================= */

  function solve2(H1, H2, x, y) {
    // Levenberg–Marquardt amb jacobià numèric: també convergeix en tangències
    var lam = 1e-3;
    var f1 = H1(x, y), f2 = H2(x, y);
    if (!isFinite(f1) || !isFinite(f2)) return null;
    var F = f1 * f1 + f2 * f2;
    for (var it = 0; it < 200; it++) {
      var h = 1e-7 * (1 + Math.abs(x) + Math.abs(y));
      var a = (H1(x + h, y) - H1(x - h, y)) / (2 * h);
      var b = (H1(x, y + h) - H1(x, y - h)) / (2 * h);
      var c = (H2(x + h, y) - H2(x - h, y)) / (2 * h);
      var d = (H2(x, y + h) - H2(x, y - h)) / (2 * h);
      if (![a, b, c, d].every(isFinite)) return null;
      var g1 = a * f1 + c * f2, g2 = b * f1 + d * f2;
      var A11 = a * a + c * c, A12 = a * b + c * d, A22 = b * b + d * d;
      var ok = false;
      for (var tries = 0; tries < 12; tries++) {
        var m11 = A11 + lam * (A11 + 1e-12), m22 = A22 + lam * (A22 + 1e-12);
        var det = m11 * m22 - A12 * A12;
        if (det === 0) {
          lam *= 10;
          continue;
        }
        var sx = -(m22 * g1 - A12 * g2) / det;
        var sy = -(m11 * g2 - A12 * g1) / det;
        var nx = x + sx, ny = y + sy;
        var n1 = H1(nx, ny), n2 = H2(nx, ny);
        var NF = n1 * n1 + n2 * n2;
        if (isFinite(NF) && NF < F) {
          x = nx; y = ny; f1 = n1; f2 = n2; F = NF;
          lam = Math.max(lam / 10, 1e-15);
          ok = true;
          if (Math.abs(sx) + Math.abs(sy) < 1e-15 * (1 + Math.abs(x) + Math.abs(y))) it = 1e9;
          break;
        }
        lam *= 10;
      }
      if (!ok || F < 1e-30) break;
    }
    return { x: x, y: y, f1: f1, f2: f2 };
  }

  function findSolutions(e1, e2) {
    var H1 = hFun(e1), H2 = hFun(e2);
    var found = [];
    var coincident = false;
    var RS = [12, 60, 300];
    for (var r = 0; r < RS.length && !coincident; r++) {
      var R = RS[r], N = 200;
      var box = { x0: -R * 1.0007, x1: R * 0.9993, y0: -R * 1.0011, y1: R * 0.9989 };
      var c1 = contour(H1, box, N, N);
      var c2 = contour(H2, box, N, N);
      // dues equacions amb la mateixa corba?
      if (c1.segs.length > 20) {
        var same = 0, tot = 0;
        for (var s = 0; s < c1.segs.length; s += Math.max(1, Math.floor(c1.segs.length / 200))) {
          var q = c1.segs[s][0];
          var v = H2(q[0], q[1]);
          tot++;
          if (isFinite(v) && Math.abs(v) < 1e-6 * scaleAt(e2, q[0], q[1]) * R) same++;
        }
        if (same > 0.95 * tot) {
          coincident = true;
          break;
        }
      }
      var seeds = [];
      for (var j = 0; j < N; j++) {
        for (var i = 0; i < N; i++) {
          if (!c1.cells[j * N + i]) continue;
          var near = false;
          for (var dj = -1; dj <= 1 && !near; dj++) {
            for (var di = -1; di <= 1 && !near; di++) {
              var ii = i + di, jj = j + dj;
              if (ii >= 0 && jj >= 0 && ii < N && jj < N && c2.cells[jj * N + ii]) near = true;
            }
          }
          if (near) seeds.push([box.x0 + (i + 0.5) * c1.dx, box.y0 + (j + 0.5) * c1.dy]);
        }
      }
      if (seeds.length > 600) {
        var step = Math.ceil(seeds.length / 600);
        seeds = seeds.filter(function (z, k) { return k % step === 0; });
      }
      seeds.forEach(function (sd) {
        var sol = solve2(H1, H2, sd[0], sd[1]);
        if (!sol) return;
        var s1 = scaleAt(e1, sol.x, sol.y), s2 = scaleAt(e2, sol.x, sol.y);
        if (!(Math.abs(sol.f1) < 1e-7 * s1 && Math.abs(sol.f2) < 1e-7 * s2)) return;
        var dup = found.some(function (p) {
          return Math.abs(p.x - sol.x) + Math.abs(p.y - sol.y) < 1e-5 * (1 + Math.abs(p.x) + Math.abs(p.y));
        });
        if (!dup) found.push({ x: sol.x, y: sol.y });
      });
    }
    found.sort(function (p, q) { return p.x - q.x || p.y - q.y; });
    return { coincident: coincident, points: found };
  }

  /* ================= valors exactes ================= */

  function gcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b) {
      var t = b;
      b = a % b;
      a = t;
    }
    return a;
  }
  var SQF = [2, 3, 5, 6, 7, 10, 11, 13, 14, 15, 17, 19, 21, 22, 23, 26, 29, 30, 31, 33, 34, 35, 37, 38, 39, 41, 42, 43, 46, 47];

  function numTex(n) {
    return String(n).replace(".", "{,}");
  }
  function decTex(v, d) {
    var s = v.toFixed(d === undefined ? 3 : d);
    if (s.indexOf(".") >= 0) s = s.replace(/0+$/, "").replace(/\.$/, "");
    if (s === "-0") s = "0";
    return s.replace(".", "{,}");
  }
  function decTxt(v, d) {
    return decTex(v, d).replace("{,}", ",").replace("-", "−");
  }

  /* Intenta escriure v de manera exacta: enter, fracció o (a+b√n)/d. */
  function recognize(v, tol) {
    tol = tol || 1e-7;
    if (!isFinite(v)) return null;
    if (Math.abs(v) < tol) return { tex: "0", val: 0, nice: true, simple: true };
    var q, p;
    for (q = 1; q <= 24; q++) {
      p = Math.round(v * q);
      if (Math.abs(v * q - p) < tol * q * (1 + Math.abs(v))) {
        var g = gcd(p, q);
        p /= g;
        q /= g;
        if (q === 1) return { tex: String(p), val: p, nice: true, simple: true, int: true };
        return { tex: (p < 0 ? "-" : "") + "\\frac{" + Math.abs(p) + "}{" + q + "}", val: p / q, nice: true, simple: false };
      }
    }
    var best = null;
    for (var d = 1; d <= 12; d++) {
      for (var k = 0; k < SQF.length; k++) {
        var n = SQF[k], rn = Math.sqrt(n);
        for (var b = -12; b <= 12; b++) {
          if (!b) continue;
          var a = v * d - b * rn;
          var ar = Math.round(a);
          if (Math.abs(a - ar) < tol * d * (1 + Math.abs(v))) {
            var gg = gcd(gcd(ar, b), d);
            var cand = { a: ar / gg, b: b / gg, n: n, d: d / gg };
            var cost = cand.d * 100 + Math.abs(cand.b) * 10 + n / 100;
            if (!best || cost < best.cost) {
              cand.cost = cost;
              best = cand;
            }
          }
        }
      }
      if (best) break;
    }
    if (best) {
      var root = (Math.abs(best.b) === 1 ? "" : Math.abs(best.b)) + "\\sqrt{" + best.n + "}";
      var num, tex;
      if (best.a === 0) {
        num = root;
        tex = best.d === 1 ? (best.b < 0 ? "-" : "") + num : (best.b < 0 ? "-" : "") + "\\frac{" + num + "}{" + best.d + "}";
      } else {
        num = best.a + (best.b < 0 ? "-" : "+") + root;
        tex = best.d === 1 ? num : "\\frac{" + num + "}{" + best.d + "}";
      }
      return { tex: tex, val: v, nice: true, simple: false };
    }
    return { tex: decTex(v, 3), val: v, nice: false, simple: false };
  }

  /* ================= TeX de les expressions ================= */

  function prec(n) {
    if (n.t === "bin") return n.op === "+" || n.op === "-" ? 1 : n.op === "^" ? 4 : 2;
    if (n.t === "neg") return 2;
    return 5;
  }
  function paren(s) {
    return "\\left(" + s + "\\right)";
  }

  /* sub: {x: {tex, val}, y: {tex, val}} per substituir les variables */
  function toTex(n, sub) {
    switch (n.t) {
      case "num":
        return numTex(n.v);
      case "const":
        return n.v === "e" ? "e" : "\\pi";
      case "var": {
        if (!sub) return n.v;
        return sub[n.v].tex;
      }
      case "neg": {
        var t = toTex(n.a, sub);
        if (prec(n.a) <= 2 || t.charAt(0) === "-") t = paren(t);
        return "-" + t;
      }
      case "fn": {
        var arg = toTex(n.a, sub);
        if (n.f === "sqrt") return "\\sqrt{" + arg + "}";
        if (n.f === "cbrt") return "\\sqrt[3]{" + arg + "}";
        if (n.f === "abs") return "\\left|" + arg + "\\right|";
        if (n.f === "exp") return "e^{" + arg + "}";
        var name = n.f === "ln" ? "\\ln" : n.f === "log" ? "\\log" : "\\log_{" + numTex(n.base) + "}";
        var simple = (n.a.t === "var" || n.a.t === "num" || n.a.t === "const") && arg.charAt(0) !== "-" && arg.indexOf("\\left(") !== 0;
        return name + (simple ? " " + arg : paren(arg));
      }
      case "bin": {
        var A = toTex(n.a, sub), B = toTex(n.b, sub);
        if (n.op === "+") {
          if (B.charAt(0) === "-") B = paren(B);
          return A + "+" + B;
        }
        if (n.op === "-") {
          if (prec(n.b) <= 1 || B.charAt(0) === "-") B = paren(B);
          return A + "-" + B;
        }
        if (n.op === "/") return "\\frac{" + A + "}{" + B + "}";
        if (n.op === "*") {
          if (prec(n.a) <= 1 || (sub && A.charAt(0) === "-")) A = paren(A);
          if (prec(n.b) <= 2 || B.charAt(0) === "-") B = paren(B);
          var dot = /^[0-9]/.test(B) || (sub && !/^\\(sqrt|log|ln)/.test(B)) || /^\\frac/.test(B);
          return A + (dot ? "\\cdot " : "") + B;
        }
        // potència
        var bp = n.a.t === "bin" || n.a.t === "neg" || (n.a.t === "fn" && n.a.f !== "sqrt" && n.a.f !== "abs");
        if (n.a.t === "var" && sub) bp = !/^\d+(\{,\}\d+)?$/.test(sub[n.a.v].tex);
        if (bp) A = paren(A);
        return A + "^{" + B + "}";
      }
    }
    return "";
  }

  function eqTex(eq) {
    return toTex(eq.L) + "=" + toTex(eq.R);
  }

  function isConstNode(n) {
    if (!n) return true;
    if (n.t === "var") return false;
    return isConstNode(n.a) && isConstNode(n.b);
  }

  /* ================= nucli (també per a Node) ================= */

  function analyse(src1, src2) {
    var e1, e2;
    try {
      e1 = parseEquation(src1);
    } catch (err) {
      err.which = 1;
      throw err;
    }
    try {
      e2 = parseEquation(src2);
    } catch (err) {
      err.which = 2;
      throw err;
    }
    var res = { e1: e1, e2: e2 };
    // equacions sense corba (cap punt o tots els punts)
    [e1, e2].forEach(function (eq, k) {
      var c = contour(hFun(eq), { x0: -50.03, x1: 49.97, y0: -50.07, y1: 49.93 }, 160, 160);
      eq.empty = c.segs.length === 0;
      eq.all = c.finite > 0 && c.maxAbs < 1e-12;
      eq.k = k + 1;
    });
    if (e1.all || e2.all) {
      res.kind = "identitat";
      return res;
    }
    var f = findSolutions(e1, e2);
    if (f.coincident) {
      res.kind = "infinites";
      res.points = [];
      return res;
    }
    res.kind = f.points.length ? "solucions" : "cap";
    res.points = f.points.map(function (p) {
      var rx = recognize(p.x), ry = recognize(p.y);
      return { x: rx && rx.nice ? rx.val : p.x, y: ry && ry.nice ? ry.val : p.y, rx: rx, ry: ry, approx: !(rx.nice && ry.nice) };
    });
    return res;
  }

  var CORE = {
    parseEquation: parseEquation,
    ev: ev,
    contour: contour,
    findSolutions: findSolutions,
    recognize: recognize,
    toTex: toTex,
    eqTex: eqTex,
    analyse: analyse,
    hFun: hFun,
  };
  if (typeof module !== "undefined" && module.exports) module.exports = CORE;
  if (typeof window === "undefined" || typeof document === "undefined") return;
  window.SysLab = CORE;

  /* ================= interfície ================= */

  var SVGNS = "http://www.w3.org/2000/svg";
  var EXAMPLES = [
    ["x-y=1", "x^2+y^2=25"],
    ["x+y=7", "xy=12"],
    ["y=x^2-4x+3", "y=x-1"],
    ["x^2+y^2=13", "xy=6"],
    ["x-y=1", "sqrt(x+y)+y=7"],
    ["log(x)+log(y)=2", "x-y=15"],
    ["2^x·2^y=32", "3^x=3·3^y"],
    ["x^2+y^2=2", "x+y=2"],
    ["x^2+y^2=4", "x+y=5"],
    ["2x-y=1", "4x-2y=2"],
  ];

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function tex(s, display) {
    if (window.katex) {
      try {
        return window.katex.renderToString(s, { throwOnError: false, displayMode: !!display });
      } catch (e) {
        /* text pla */
      }
    }
    return "<code>" + esc(s) + "</code>";
  }
  function rich(str) {
    return String(str)
      .split("$")
      .map(function (seg, i) { return i % 2 === 1 ? tex(seg, false) : esc(seg).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"); })
      .join("");
  }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }
  function svg(tag, attrs, parent) {
    var e = document.createElementNS(SVGNS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function pretty(s) {
    return s.replace(/\^2/g, "²").replace(/\^3/g, "³").replace(/\*/g, "·").replace(/-/g, "−").replace(/sqrt/g, "√");
  }

  function niceStep(span) {
    var raw = span / 8;
    var p = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10));
    var m = raw / p;
    return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p;
  }

  function pointLabel(p) {
    var a = p.rx.nice && p.rx.int ? String(p.rx.val) : decTxt(p.x, 2);
    var b = p.ry.nice && p.ry.int ? String(p.ry.val) : decTxt(p.y, 2);
    var sep = /,/.test(a + b) ? "; " : ", ";
    return "(" + a.replace("-", "−") + sep + b.replace("-", "−") + ")";
  }

  /* ---------- gràfica ---------- */

  function SysPlot(node, opts) {
    this.node = node;
    this.W = 640;
    this.H = opts && opts.small ? 360 : 400;
    this.m = { l: 8, r: 8, t: 8, b: 8 };
    this.static = !!(opts && opts.static);
    this.svg = svg("svg", { viewBox: "0 0 " + this.W + " " + this.H, class: "sys-svg", role: "img", "aria-label": (opts && opts.label) || "Gràfica del sistema" }, node);
    this.view = { cx: 0, cy: 0, hy: 6 };
    this.data = null;
    var self = this;
    if (!this.static) {
      var drag = null;
      this.svg.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "touch") return;
        drag = { x: e.clientX, y: e.clientY, cx: self.view.cx, cy: self.view.cy };
        self.svg.setPointerCapture(e.pointerId);
        self.svg.classList.add("is-drag");
      });
      this.svg.addEventListener("pointermove", function (e) {
        if (!drag) return;
        var r = self.svg.getBoundingClientRect();
        var k = (2 * self.view.hy * (self.H / (self.H - self.m.t - self.m.b))) / r.height;
        self.view.cx = drag.cx - (e.clientX - drag.x) * k;
        self.view.cy = drag.cy + (e.clientY - drag.y) * k;
        self.draw();
      });
      var end = function () {
        drag = null;
        self.svg.classList.remove("is-drag");
      };
      this.svg.addEventListener("pointerup", end);
      this.svg.addEventListener("pointercancel", end);
    }
  }
  SysPlot.prototype.box = function () {
    var pw = this.W - this.m.l - this.m.r, ph = this.H - this.m.t - this.m.b;
    var hx = this.view.hy * pw / ph;
    return { x0: this.view.cx - hx, x1: this.view.cx + hx, y0: this.view.cy - this.view.hy, y1: this.view.cy + this.view.hy, pw: pw, ph: ph };
  };
  SysPlot.prototype.fit = function (pts) {
    var xs = [0], ys = [0];
    var far = pts.some(function (p) { return Math.abs(p.x) > 40 || Math.abs(p.y) > 40; });
    if (far) {
      xs = [];
      ys = [];
    }
    pts.forEach(function (p) {
      xs.push(p.x);
      ys.push(p.y);
    });
    var minx = Math.min.apply(null, xs), maxx = Math.max.apply(null, xs);
    var miny = Math.min.apply(null, ys), maxy = Math.max.apply(null, ys);
    var pw = this.W - this.m.l - this.m.r, ph = this.H - this.m.t - this.m.b, ar = pw / ph;
    var hy = Math.max((maxy - miny) / 2, (maxx - minx) / 2 / ar) * 1.35 + 1.5;
    hy = Math.max(hy, 5);
    this.view = { cx: (minx + maxx) / 2, cy: (miny + maxy) / 2, hy: hy };
  };
  SysPlot.prototype.zoom = function (k) {
    this.view.hy *= k;
    this.draw();
  };
  SysPlot.prototype.set = function (data) {
    this.data = data;
    this.draw();
  };
  SysPlot.prototype.draw = function () {
    var s = this.svg;
    while (s.firstChild) s.removeChild(s.firstChild);
    var B = this.box();
    var m = this.m;
    var X = function (x) { return m.l + (x - B.x0) / (B.x1 - B.x0) * B.pw; };
    var Y = function (y) { return m.t + (B.y1 - y) / (B.y1 - B.y0) * B.ph; };
    var clipId = "sysclip" + Math.random().toString(36).slice(2, 8);
    var defs = svg("defs", {}, s);
    var cp = svg("clipPath", { id: clipId }, defs);
    svg("rect", { x: m.l, y: m.t, width: B.pw, height: B.ph }, cp);
    svg("rect", { x: m.l, y: m.t, width: B.pw, height: B.ph, class: "sys-frame" }, s);
    // quadrícula i eixos
    var step = niceStep(B.y1 - B.y0);
    var gGrid = svg("g", { class: "sys-grid" }, s);
    var gTick = svg("g", { class: "sys-ticks" }, s);
    var k;
    var ax = Math.min(Math.max(0, B.y0), B.y1), ay = Math.min(Math.max(0, B.x0), B.x1);
    for (k = Math.ceil(B.x0 / step); k * step <= B.x1; k++) {
      var gx = k * step;
      svg("line", { x1: X(gx), y1: m.t, x2: X(gx), y2: m.t + B.ph }, gGrid);
      if (k !== 0 && X(gx) > m.l + 12 && X(gx) < m.l + B.pw - 12) {
        var tx = svg("text", { x: X(gx), y: Math.min(Y(ax) + 14, m.t + B.ph - 3), "text-anchor": "middle" }, gTick);
        tx.textContent = decTxt(gx, 6);
      }
    }
    for (k = Math.ceil(B.y0 / step); k * step <= B.y1; k++) {
      var gy = k * step;
      svg("line", { x1: m.l, y1: Y(gy), x2: m.l + B.pw, y2: Y(gy) }, gGrid);
      if (k !== 0 && Y(gy) > m.t + 10 && Y(gy) < m.t + B.ph - 8) {
        var ty = svg("text", { x: Math.max(X(ay) - 5, m.l + 22), y: Y(gy) + 4, "text-anchor": "end" }, gTick);
        ty.textContent = decTxt(gy, 6);
      }
    }
    var gAx = svg("g", { class: "sys-axes" }, s);
    if (B.y0 <= 0 && B.y1 >= 0) svg("line", { x1: m.l, y1: Y(0), x2: m.l + B.pw, y2: Y(0) }, gAx);
    if (B.x0 <= 0 && B.x1 >= 0) svg("line", { x1: X(0), y1: m.t, x2: X(0), y2: m.t + B.ph }, gAx);
    if (!this.data) return;
    // corbes
    var gC = svg("g", { "clip-path": "url(#" + clipId + ")" }, s);
    var nx = 240, ny = Math.round(nx * B.ph / B.pw);
    var self = this;
    [this.data.e1, this.data.e2].forEach(function (eq, i) {
      var c = contour(hFun(eq), { x0: B.x0, x1: B.x1, y0: B.y0, y1: B.y1 }, nx, ny);
      var d = c.segs.map(function (sg) {
        return "M" + X(sg[0][0]).toFixed(1) + " " + Y(sg[0][1]).toFixed(1) + "L" + X(sg[1][0]).toFixed(1) + " " + Y(sg[1][1]).toFixed(1);
      }).join("");
      svg("path", { d: d, class: "sys-curve " + (i ? "is-2" : "is-1") }, gC);
    });
    // punts de tall
    var gP = svg("g", { class: "sys-pts" }, s);
    (this.data.points || []).forEach(function (p) {
      var px = X(p.x), py = Y(p.y);
      if (px < m.l - 1 || px > m.l + B.pw + 1 || py < m.t - 1 || py > m.t + B.ph + 1) return;
      svg("circle", { cx: px, cy: py, r: 5.5 }, gP);
      var right = px < m.l + B.pw - 110;
      var t = svg("text", { x: px + (right ? 9 : -9), y: py - 9, "text-anchor": right ? "start" : "end" }, gP);
      t.textContent = pointLabel(p);
    });
    void self;
  };

  /* ---------- resultat en text ---------- */

  function subFor(p) {
    return {
      x: p.rx.nice ? { tex: p.rx.tex, val: p.x } : { tex: decTex(p.x, 3), val: p.x },
      y: p.ry.nice ? { tex: p.ry.tex, val: p.y } : { tex: decTex(p.y, 3), val: p.y },
    };
  }
  function valTex(v, approx) {
    var r = recognize(v, 1e-6);
    if (!approx && r && r.nice) return "=" + r.tex;
    return "\\approx " + decTex(v, 3);
  }

  function checkHtml(eq, p) {
    var sub = subFor(p);
    var l = ev(eq.L, p.x, p.y), r = ev(eq.R, p.x, p.y);
    var ok = Math.abs(l - r) < 1e-6 * (1 + Math.abs(l) + Math.abs(r));
    var t;
    var simple = function (nd) { return nd.t === "var" || nd.t === "num" || nd.t === "const" || (nd.t === "neg" && nd.a.t === "num"); };
    if (simple(eq.L) || simple(eq.R)) {
      t = toTex(eq.L, sub) + (p.approx ? "\\approx " : "=") + toTex(eq.R, sub);
    } else if (isConstNode(eq.R)) {
      t = toTex(eq.L, sub) + valTex(l, p.approx);
    } else if (isConstNode(eq.L)) {
      t = toTex(eq.R, sub) + valTex(r, p.approx);
    } else {
      t = toTex(eq.L, sub) + valTex(l, p.approx) + "\\qquad " + toTex(eq.R, sub) + valTex(r, p.approx);
    }
    return '<div class="sys-check__row"><span class="sys-check__eq">' + tex(t, false) + "</span>" +
      '<span class="sys-ok' + (ok ? "" : " is-bad") + '">' + (ok ? "✓ es compleix" : "✗ no es compleix") + "</span></div>";
  }

  function pointTex(p) {
    var a = p.rx.nice ? p.rx.tex : decTex(p.x, 3), b = p.ry.nice ? p.ry.tex : decTex(p.y, 3);
    return p.approx ? "x\\approx " + a + ",\\quad y\\approx " + b : "x=" + a + ",\\quad y=" + b;
  }

  /* ---------- aplicació ---------- */

  function mount() {
    var root = document.getElementById("lab-sistemes");
    if (!root || root.getAttribute("data-ready")) return;
    root.setAttribute("data-ready", "1");
    root.innerHTML = "";
    root.classList.add("lab");

    var form = el("form", "lab-input sys-input");
    form.setAttribute("autocomplete", "off");
    var brace = el("span", "sys-brace", "{");
    brace.setAttribute("aria-hidden", "true");
    var col = el("div", "sys-input__col");
    function mkInput(id, ph, aria) {
      var i = el("input");
      i.type = "text";
      i.id = id;
      i.spellcheck = false;
      i.setAttribute("autocapitalize", "off");
      i.setAttribute("placeholder", ph);
      i.setAttribute("aria-label", aria);
      return i;
    }
    var in1 = mkInput("sys-e1", "x - y = 1", "Primera equació del sistema");
    var in2 = mkInput("sys-e2", "x^2 + y^2 = 25", "Segona equació del sistema");
    col.appendChild(in1);
    col.appendChild(in2);
    form.appendChild(brace);
    form.appendChild(col);
    var sub = el("button", "eq-submit", "Resol");
    sub.type = "submit";
    sub.hidden = true;
    form.appendChild(sub);
    root.appendChild(form);

    root.appendChild(
      el(
        "p",
        "lab-help",
        "Escriu una equació a cada caixa, amb les incògnites <code>x</code> i <code>y</code> i el signe <code>=</code>. Fes servir <code>^</code> per a les potències (<code>x^2</code>), <code>/</code> per a les fraccions i parèntesis. " +
          "El producte es pot escriure amb <code>*</code> o sense res (<code>xy</code>, <code>2x</code>). També pots fer servir <code>sqrt( )</code> (arrel quadrada), <code>2^x</code>, <code>e^x</code>, <code>ln( )</code>, <code>log( )</code> i <code>log_2( )</code>."
      )
    );

    var ex = el("div", "lab-examples");
    ex.appendChild(el("span", "lab-examples__t", "Exemples:"));
    EXAMPLES.forEach(function (e) {
      var b = el("button", "lab-chip", esc(pretty(e[0]) + " ; " + pretty(e[1])));
      b.type = "button";
      b.addEventListener("click", function () {
        in1.value = e[0];
        in2.value = e[1];
        run(true);
      });
      ex.appendChild(b);
    });
    root.appendChild(ex);

    var err = el("div", "lab-error");
    err.setAttribute("role", "alert");
    err.hidden = true;
    root.appendChild(err);

    var out = el("div", "lab-out");
    out.hidden = true;
    root.appendChild(out);

    var card = el("div", "lab-card sys-summary");
    var secPlot = el("section", "lab-plotwrap");
    var secCheck = el("section", "sys-checksec");
    out.appendChild(card);
    out.appendChild(secPlot);
    out.appendChild(secCheck);

    secPlot.appendChild(el("h3", null, "Gràfica"));
    var legend = el("div", "sys-legend");
    secPlot.appendChild(legend);
    var plotBox = el("div", "sys-plot");
    secPlot.appendChild(plotBox);
    var plot = new SysPlot(plotBox, {});
    var tools = el("div", "sys-tools");
    [["+", "Apropa", 1 / 1.5], ["−", "Allunya", 1.5]].forEach(function (z) {
      var b = el("button", "lab-tool", z[0]);
      b.type = "button";
      b.title = z[1];
      b.setAttribute("aria-label", z[1]);
      b.addEventListener("click", function () { plot.zoom(z[2]); });
      tools.appendChild(b);
    });
    var bc = el("button", "lab-tool", "Centra");
    bc.type = "button";
    bc.addEventListener("click", function () {
      if (current) {
        plot.fit(current.points.length ? current.points : []);
        plot.draw();
      }
    });
    tools.appendChild(bc);
    tools.appendChild(el("span", "sys-tools__hint", "Amb el ratolí, arrossega la gràfica per moure-la."));
    secPlot.appendChild(tools);

    var current = null;

    function run(refit) {
      var r;
      try {
        r = analyse(in1.value, in2.value);
      } catch (e) {
        if (!e.sys) {
          if (window.console) console.error(e);
          e = SysErr("No he pogut entendre les equacions.");
        }
        err.innerHTML = rich((e.which ? "**Equació " + e.which + ":** " : "") + e.message);
        err.hidden = false;
        out.classList.add("is-stale");
        return;
      }
      err.hidden = true;
      out.hidden = false;
      out.classList.remove("is-stale");
      current = r;
      var sysTex = "\\begin{cases}" + eqTex(r.e1) + "\\\\[2pt]" + eqTex(r.e2) + "\\end{cases}";
      var html = '<div class="sys-system">' + tex(sysTex, true) + "</div>";
      var n = r.points ? r.points.length : 0;
      if (r.kind === "identitat") {
        var w = r.e1.all ? 1 : 2;
        html += "<p>" + rich("L'equació " + w + " es compleix per a **tots** els punts del pla: no aporta cap condició. El sistema té infinites solucions, que són tots els punts de l'altra corba.") + "</p>";
      } else if (r.kind === "infinites") {
        html += "<p>" + rich("Les dues equacions tenen **la mateixa gràfica**: tots els punts de la corba compleixen les dues equacions. El sistema té **infinites solucions**.") + "</p>";
      } else if (r.kind === "cap") {
        var why = r.e1.empty || r.e2.empty
          ? "L'equació " + (r.e1.empty ? 1 : 2) + " no té cap punt a la zona estudiada, de manera que "
          : "Les dues corbes no es tallen, de manera que ";
        html += "<p>" + rich(why + "el sistema **no té solució**.") + "</p>";
      } else {
        html += "<p>" + rich(n === 1 ? "Les dues corbes es tallen en **un punt**: el sistema té **una solució**." : "Les dues corbes es tallen en **" + n + " punts**: el sistema té **" + n + " solucions**.") + "</p>";
        html += '<ul class="sys-sols">' + r.points.map(function (p) { return "<li>" + tex(pointTex(p), false) + "</li>"; }).join("") + "</ul>";
        if (r.points.some(function (p) { return p.approx; })) html += '<p class="lab-note">' + rich("Les solucions amb $\\approx$ són aproximades.") + "</p>";
      }
      card.innerHTML = html;

      legend.innerHTML =
        '<span class="sys-legend__i"><span class="sys-sw is-1"></span>' + tex(eqTex(r.e1), false) + "</span>" +
        '<span class="sys-legend__i"><span class="sys-sw is-2"></span>' + tex(eqTex(r.e2), false) + "</span>" +
        (n ? '<span class="sys-legend__i"><span class="sys-sw is-pt"></span>punts de tall</span>' : "");

      if (refit) plot.fit(r.points || []);
      plot.set(r);

      var ch = "";
      if (n) {
        ch += "<h3>Comprovació</h3><p>" + rich("Un punt és solució del sistema si compleix **les dues equacions** alhora, és a dir, si és a les dues corbes. Ho comprovem substituint-hi les coordenades de cada punt de tall.") + "</p>";
        r.points.forEach(function (p, i) {
          ch += '<div class="sys-check"><p class="sys-check__h">' + tex((n > 1 ? "\\text{Punt " + (i + 1) + ":}\\ " : "") + pointTex(p), false) + "</p>" +
            checkHtml(r.e1, p) + checkHtml(r.e2, p) + "</div>";
        });
      }
      secCheck.innerHTML = ch;
    }

    var timer = null;
    [in1, in2].forEach(function (i) {
      i.addEventListener("input", function () {
        clearTimeout(timer);
        timer = setTimeout(function () { run(true); }, 450);
      });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      clearTimeout(timer);
      run(true);
    });

    var s1 = EXAMPLES[0][0], s2 = EXAMPLES[0][1];
    try {
      var qs = new URLSearchParams(window.location.search);
      if (qs.get("e1")) s1 = qs.get("e1");
      if (qs.get("e2")) s2 = qs.get("e2");
    } catch (e3) { /* res */ }
    in1.value = s1;
    in2.value = s2;
    run(true);
  }

  /* ---------- gràfiques fixes per a la teoria ---------- */

  function mountDemos() {
    var nodes = document.querySelectorAll(".sys-demo");
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      if (node.getAttribute("data-ready")) continue;
      node.setAttribute("data-ready", "1");
      try {
        var r = analyse(node.getAttribute("data-e1"), node.getAttribute("data-e2"));
        node.classList.add("sys-demo-box");
        var lg = el("div", "sys-legend");
        lg.innerHTML =
          '<span class="sys-legend__i"><span class="sys-sw is-1"></span>' + tex(eqTex(r.e1), false) + "</span>" +
          '<span class="sys-legend__i"><span class="sys-sw is-2"></span>' + tex(eqTex(r.e2), false) + "</span>";
        node.appendChild(lg);
        var plot = new SysPlot(node, { static: true, small: true, label: "Gràfica del sistema" });
        var vv = (node.getAttribute("data-view") || "").split(",").map(Number);
        if (vv.length === 3 && vv.every(isFinite)) plot.view = { cx: vv[0], cy: vv[1], hy: vv[2] };
        else plot.fit(r.points || []);
        plot.set(r);
      } catch (e) {
        if (window.console) console.error(e);
      }
    }
  }

  function init() {
    mount();
    mountDemos();
  }

  if (typeof document$ !== "undefined" && document$.subscribe) document$.subscribe(init);
  else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
