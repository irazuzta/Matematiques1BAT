#!/usr/bin/env node
/* «Fotografies» de les figures i els interactius del web per al llibre en PDF.
 *
 * Les figures del web (trig-lab.js, sistemes-lab.js...) es dibuixen amb
 * JavaScript. Per posar-les al llibre, aquest script obre cada pàgina del tema
 * amb un navegador sense pantalla, en mode d'impressió (?print=1: els
 * interactius surten en un estat fix i sense controls), i desa cada figura com
 * un PDF vectorial. llibre.py les inclou després en el mateix ordre.
 *
 * Ús (des de l'arrel del repositori, amb el web ja construït a site/):
 *
 *     zensical build
 *     node llibre/figures.js trigonometria
 *     node llibre/figures.js trigonometria practicar
 *
 * Genera llibre/fig/<tema>/<apartat>-<n>.pdf i llibre/fig/<tema>/figures.json.
 * Amb «practicar», fa el mateix amb les pàgines d'exercicis (només les figures
 * dels enunciats, no les de les solucions plegades) i les desa a
 * llibre/fig/<tema>-practicar/, per al llistat en PDF (exercicis/llistat.py).
 * Necessita Playwright (npm install playwright) i la font TeX Gyre Pagella.
 */
"use strict";

const fs = require("fs");
const path = require("path");
const http = require("http");
const { chromium } = require("playwright");

const ARREL = path.dirname(__dirname);
const SITE = path.join(ARREL, "site");
const DOCS = path.join(ARREL, "docs");

// Classes de les figures que van al llibre (en l'ordre en què apareixen a la pàgina)
const SELECTOR = [".trig-fig", ".trig-graph", ".trig-semblanca", ".trig-descobreix", ".trig-unit",
  ".trig-ambigu", ".trig-onada", ".sys-demo"].map((c) => ".md-content " + c).join(", ");
const INTERACTIUS = ["trig-semblanca", "trig-descobreix", "trig-unit", "trig-ambigu", "trig-onada"];

const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml",
  ".png": "image/png", ".json": "application/json", ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf" };

function servidor() {
  return new Promise((resolve) => {
    const srv = http.createServer((req, res) => {
      let p = decodeURIComponent(req.url.split("?")[0]);
      let f = path.join(SITE, p);
      if (f.endsWith(path.sep) || (fs.existsSync(f) && fs.statSync(f).isDirectory())) f = path.join(f, "index.html");
      if (!f.startsWith(SITE) || !fs.existsSync(f)) {
        res.writeHead(404);
        res.end();
        return;
      }
      res.writeHead(200, { "Content-Type": MIME[path.extname(f)] || "application/octet-stream" });
      fs.createReadStream(f).pipe(res);
    });
    srv.listen(0, "127.0.0.1", () => resolve(srv));
  });
}

function apartats(tema, practicar) {
  if (practicar) {
    return fs.readdirSync(path.join(DOCS, tema, "practicar")).filter((f) => /^\d\d_.*\.md$/.test(f)).sort()
      .map((f) => tema + "/practicar/" + f);
  }
  const md = fs.readFileSync(path.join(DOCS, tema, "llibre.md"), "utf8");
  return [...md.matchAll(/^--8<-- "([^"]+)"/gm)].map((m) => m[1]).filter((r) => !r.endsWith("index.md"));
}

async function main() {
  const tema = process.argv[2];
  if (!tema) {
    console.error("Ús: node llibre/figures.js <tema> [practicar]");
    process.exit(1);
  }
  const practicar = process.argv[3] === "practicar";
  const out = path.join(ARREL, "llibre", "fig", tema + (practicar ? "-practicar" : ""));
  // a les pàgines d'exercicis, les figures de dins de les solucions (details) no hi van
  const fora = practicar ? ".no-print, details" : ".no-print";
  fs.mkdirSync(out, { recursive: true });
  for (const f of fs.readdirSync(out)) if (f.endsWith(".pdf")) fs.unlinkSync(path.join(out, f));

  const srv = await servidor();
  const base = "http://127.0.0.1:" + srv.address().port + "/";
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1200, height: 900 }, colorScheme: "light" });
  const page = await ctx.newPage();
  const snap = await ctx.newPage();
  await snap.emulateMedia({ media: "screen", colorScheme: "light" });
  const manifest = {};
  let total = 0;

  for (const rel of apartats(tema, practicar)) {
    const stem = path.basename(rel, ".md");
    const url = base + rel.replace(/\.md$/, "/") + "?print=1";
    await page.goto(url, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(500);
    const n = await page.$$eval(SELECTOR, (els, fora) => els.filter((e) => !e.closest(fora)).length, fora);
    manifest[stem] = [];
    for (let i = 0; i < n; i++) {
      // Copiem la figura i-èsima (ja dibuixada) a una pàgina neta i la desem en PDF
      const info = await page.evaluate(({ sel, i, interactius, fora }) => {
        const el = [...document.querySelectorAll(sel)].filter((e) => !e.closest(fora))[i];
        const cls = interactius.concat(["trig-fig", "trig-graph", "sys-demo"]).find((c) => el.classList.contains(c));
        // capçalera anterior (per a l'enllaç del codi QR)
        let anchor = "";
        document.querySelectorAll(".md-content h2[id], .md-content h3[id]").forEach((h) => {
          if (h.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) anchor = h.id;
        });
        // amplada: la de l'SVG més ample (els que són dins d'un bloc plegat tenen amplada 0)
        const svgs = [...el.querySelectorAll("svg")];
        let w = 0;
        svgs.forEach((s) => {
          const r = s.getBoundingClientRect().width;
          const vb = s.viewBox && s.viewBox.baseVal ? s.viewBox.baseVal.width : 0;
          const mx = parseFloat(s.style.maxWidth) || vb;
          w = Math.max(w, r || Math.min(vb, mx));
        });
        if (el.querySelector(".trig-read p, .trig-tab")) w = Math.max(w, 560);
        if (el.querySelector(".trig-printgrid")) w = Math.max(w, 900);
        const attrs = (n) => [...n.attributes].map((a) => a.name + '="' + a.value.replace(/"/g, "&quot;") + '"').join(" ");
        const links = [...document.querySelectorAll('link[rel="stylesheet"]')].map((l) => '<link rel="stylesheet" href="' + l.href + '">').join("");
        return { cls, mode: el.getAttribute("data-mode") || "", anchor, w: Math.ceil(w), html: el.outerHTML,
          htmlAttrs: attrs(document.documentElement), bodyAttrs: attrs(document.body), links };
      }, { sel: SELECTOR, i, interactius: INTERACTIUS, fora });
      const doc = "<!doctype html><html " + info.htmlAttrs + "><head><meta charset=\"utf-8\">" + info.links +
        "<style>@page{margin:0 !important}html,body{margin:0;padding:0;background:#fff !important}" +
        "#snap{width:" + info.w + "px;padding:3px 2px;margin:0}" +
        "#snap .trig-box{margin:0 !important}#snap .md-typeset,#snap{font-family:'TeX Gyre Pagella',serif}" +
        "</style></head><body " + info.bodyAttrs + "><div id=\"snap\" class=\"md-typeset\">" + info.html + "</div></body></html>";
      await snap.setViewportSize({ width: info.w + 4, height: 900 });
      await snap.setContent(doc, { waitUntil: "load" });
      await snap.evaluate(() => document.fonts.ready);
      const dim = await snap.$eval("#snap", (e) => { const r = e.getBoundingClientRect(); return { w: Math.ceil(r.width), h: Math.ceil(r.height) }; });
      if (process.env.SNAPDEBUG) console.log(stem, i + 1, JSON.stringify(await snap.evaluate(() => {
        const d = document.documentElement, b = document.body, w = document.getElementById("snap");
        const wide = [...w.querySelectorAll("*")].map((e) => [e.tagName + "." + (e.getAttribute("class") || ""), Math.round(e.getBoundingClientRect().width), Math.round(e.scrollWidth)]).filter((x) => x[1] > w.clientWidth + 2 || x[2] > w.clientWidth + 2).slice(0, 4);
        return { sw: d.scrollWidth, sh: d.scrollHeight, bw: b.getBoundingClientRect().width, top: w.getBoundingClientRect().top, wide };
      })), dim);
      info.w = dim.w;
      info.h = dim.h;
      await snap.setViewportSize({ width: info.w, height: info.h + 2 });
      const file = stem + "-" + String(i + 1).padStart(2, "0") + ".pdf";
      await snap.pdf({ path: path.join(out, file), width: info.w + "px", height: info.h + 2 + "px",
        printBackground: true, pageRanges: "1", margin: { top: "0", right: "0", bottom: "0", left: "0" } });
      manifest[stem].push({ n: i + 1, file, cls: info.cls, mode: info.mode, anchor: info.anchor,
        interactiu: INTERACTIUS.includes(info.cls), w: info.w, h: info.h });
      total++;
    }
    console.log(stem + ": " + n + " figures");
  }
  fs.writeFileSync(path.join(out, "figures.json"), JSON.stringify(manifest, null, 1) + "\n");
  await browser.close();
  srv.close();
  console.log("Total: " + total + " figures a " + path.relative(ARREL, out));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
