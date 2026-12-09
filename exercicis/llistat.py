#!/usr/bin/env python3
"""Llistat d'exercicis en PDF a partir de les pàgines «Per practicar» del web.

Llegeix docs/<tema>/practicar/NN_*.md (només els enunciats: les solucions pas a
pas plegades no hi van) i exercicis/md/<n>_<tema>-solucions.md (respostes
finals), i genera:

  exercicis/tex/<n>_<tema>.tex
  docs/assets/exercicis/<n>_<tema>.pdf            (només enunciats)
  docs/assets/exercicis/<n>_<tema>-complet.pdf    (enunciats i solucions)
  exercicis/pdf/<n>_<tema>-complet.pdf

Ús (des de l'arrel del repositori):

    zensical build
    node llibre/figures.js trigonometria practicar   # si el llistat té figures
    python3 exercicis/llistat.py trigonometria

Necessita XeLaTeX amb les fonts Latin Modern.
"""
import json
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ARREL = Path(__file__).resolve().parent.parent
TEMES = {
    "nombres-reals": 1, "algebra": 2, "equacions": 3,
    "trigonometria": 4, "geometria": 5, "analisi": 6,
}
ESCALA_FIG = 0.75 * 0.75  # px -> pt (0,75) i reducció per al paper

PREAMBUL = r"""\documentclass[13pt,a4paper]{extarticle}
\usepackage{fontspec}
\usepackage{unicode-math}
\setmainfont{Latin Modern Roman}
\setmathfont{Latin Modern Math}
\usepackage{amsmath}
\usepackage{mathtools}
\usepackage[margin=1.8cm]{geometry}
\usepackage{enumitem}
\usepackage{array}
\usepackage{multicol}
\setlength{\columnsep}{1.2em}
\usepackage{graphicx}
\usepackage{needspace}
\graphicspath{{../../llibre/fig/%(tema)s-practicar/}}
\usepackage{eurosym}
\linespread{1.04}
\renewcommand{\arraystretch}{1.28}
\usepackage{newunicodechar}
\newunicodechar{·}{\kern-.13em\textperiodcentered\kern-.13em}
\usepackage{parskip}
\setlength{\parindent}{0pt}
\newif\ifsolucions
\solucionstrue
\begin{document}
\section*{Exercicis i problemes}

\begin{quote}\small Llistat d'exercicis per practicar i consolidar els continguts del bloc. Segueix l'ordre dels apunts i inclou exercicis de diferents nivells de dificultat.\end{quote}

"""
SEPARADOR = "\n\\vspace{1mm}\\hrule\\vspace{3mm}\n\n"
OBRE = "\\par\\noindent\\begin{minipage}{\\linewidth}\n"
TANCA = "\\end{minipage}\\par\\vspace{1.6mm}\n"
ITEMIZE = "\\begin{itemize}[leftmargin=0pt,itemsep=6pt,topsep=4pt,parsep=0pt,label={}]\n"


# ---------------------------------------------------------------- text en línia

def en_linia(s):
    """Markdown en línia -> LaTeX, sense tocar les fórmules $...$."""
    trossos = re.split(r"(\$[^$]+\$)", s)
    out = []
    for i, t in enumerate(trossos):
        if i % 2:
            out.append(t)
            continue
        t = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", t)          # enllaços
        t = t.replace("%", r"\%").replace("&", r"\&").replace("#", r"\#")
        t = re.sub(r"\*\*(.+?)\*\*", r"\\textbf{\1}", t)
        t = re.sub(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])", r"\\emph{\1}", t)
        out.append(t)
    return "".join(out)


# ---------------------------------------------------------------- blocs d'un enunciat

def blocs(linies):
    """Agrupa les línies d'un enunciat en blocs (paràgraf, taula, llista, fórmula, html)."""
    res, i = [], 0
    while i < len(linies):
        l = linies[i]
        if not l.strip():
            i += 1
            continue
        if l.startswith("$$"):
            j = i
            if l.strip() == "$$" or not l.rstrip().endswith("$$") or len(l.strip()) == 2:
                j = i + 1
                while not linies[j].strip().endswith("$$"):
                    j += 1
            res.append(("formula", "\n".join(linies[i:j + 1])))
            i = j + 1
        elif l.startswith("|"):
            j = i
            while j < len(linies) and linies[j].startswith("|"):
                j += 1
            res.append(("taula", linies[i:j]))
            i = j
        elif re.match(r"^[-*] ", l):
            j = i
            while j < len(linies) and (re.match(r"^[-*] ", linies[j]) or linies[j].startswith("  ")):
                j += 1
            res.append(("llista", linies[i:j]))
            i = j
        elif l.lstrip().startswith("<div"):
            j, prof = i, 0
            while True:
                prof += linies[j].count("<div") - linies[j].count("</div>")
                if prof <= 0:
                    break
                j += 1
            res.append(("html", linies[i:j + 1]))
            i = j + 1
        else:
            j = i
            while j < len(linies) and linies[j].strip() and not re.match(r"^(\$\$|\||[-*] |\s*<div)", linies[j]):
                j += 1
            res.append(("par", " ".join(x.strip() for x in linies[i:j])))
            i = j
    return res


def taula(files):
    files = [f for f in files if not re.match(r"^\|[\s:|-]*\|$", f.strip())]
    cel = [[c.strip() for c in f.strip().strip("|").split("|")] for f in files]
    n = max(len(c) for c in cel)
    amp = {2: ".46", 3: ".30", 4: ".23"}.get(n, "%.2f" % (0.92 / n))
    tex = "\\begin{tabular}{@{}" + ("p{%s\\linewidth}" % amp) * n + "@{}}\n"
    for c in cel:
        c = c + [""] * (n - len(c))
        sep = "[9pt]" if "\\dfrac" in "".join(c) else "[3pt]"
        tex += " & ".join(en_linia(x) for x in c) + " \\\\" + sep + "\n"
    return tex + "\\end{tabular}\\par\n"


def llista(files):
    items, act = [], None
    for f in files:
        m = re.match(r"^[-*] (.*)", f)
        if m:
            act = [m.group(1)]
            items.append(act)
        else:
            act.append(f.strip())
    return ITEMIZE + "".join("\\item " + en_linia(" ".join(it)) + "\n" for it in items) + "\\end{itemize}\n"


def formula(s):
    s = s.strip()[2:-2].strip()
    return "\\[\n" + s + "\n\\]\n"


class Figures:
    """Figures fotografiades per llibre/figures.js, en ordre d'aparició a cada pàgina."""

    def __init__(self, tema):
        f = ARREL / "llibre" / "fig" / (tema + "-practicar") / "figures.json"
        self.man = json.loads(f.read_text(encoding="utf8")) if f.exists() else {}
        self.stem, self.i = None, 0

    def pagina(self, stem):
        self.stem, self.i = stem, 0

    def seguent(self):
        figs = self.man.get(self.stem, [])
        if self.i >= len(figs):
            sys.exit("Falta una figura de %s: executa «node llibre/figures.js <tema> practicar»" % self.stem)
        f = figs[self.i]
        self.i += 1
        return f


def html(linies, figs):
    txt = "\n".join(linies)
    n_figs = len(re.findall(r'class="(trig-fig|trig-graph|sys-demo)"', txt))
    if 'class="ineq-pair"' in txt:
        # parella de figures amb peu (p. ex. gràfiques I, II...)
        peus = [l.strip() for l in linies if l.strip() and not l.strip().startswith("<")]
        cel = []
        for k in range(n_figs):
            f = figs.seguent()
            peu = en_linia(peus[k]) if k < len(peus) else ""
            cel.append("\\includegraphics[width=.9\\linewidth]{%s}\\par\\small %s" % (f["file"], peu))
        tex = "\\par\\smallskip\\begin{tabular}{@{}>{\\centering\\arraybackslash}p{.47\\linewidth}>{\\centering\\arraybackslash}p{.47\\linewidth}@{}}\n"
        for k in range(0, len(cel), 2):
            tex += " & ".join(cel[k:k + 2]) + " \\\\[4pt]\n"
        return tex + "\\end{tabular}\\par\n"
    out = ""
    for _ in range(n_figs):
        f = figs.seguent()
        out += "\\par\\smallskip{\\centering\\includegraphics[width=%.1fpt]{%s}\\par}\\smallskip\n" % (
            f["w"] * ESCALA_FIG, f["file"])
    return out


# ---------------------------------------------------------------- pàgines

def pagina(path, num, figs):
    text = path.read_text(encoding="utf8").replace("\r", "")
    figs.pagina(path.stem)
    titol = re.search(r"^# (.+)$", text, re.M).group(1).strip()
    parts = re.split(r"^### Exercici (\d+)\s*$", text, flags=re.M)
    cap = parts[0]
    tex = "\\needspace{6\\baselineskip}\\section*{%d. %s}\n\n" % (num, en_linia(titol))
    nota = [l[1:].strip() for l in cap.splitlines() if l.startswith(">")]
    if nota:
        tex += OBRE + "\\emph{\\small " + en_linia(" ".join(nota)) + "}\\par\n" + TANCA
    for k in range(1, len(parts), 2):
        n, cos = parts[k], parts[k + 1]
        cos = re.split(r"^\?\?\? ", cos, maxsplit=1, flags=re.M)[0]
        cos = re.split(r"^#{1,3} ", cos, maxsplit=1, flags=re.M)[0]
        cos_tex, primer = "", True
        for tipus, b in blocs(cos.splitlines()):
            if tipus == "par":
                cos_tex += ("\\textbf{%s.} " % n if primer else "") + en_linia(b) + "\\par\n"
            else:
                if primer:
                    cos_tex += "\\textbf{%s.}\\par\n" % n
                cos_tex += {"taula": taula, "llista": llista, "formula": formula}.get(tipus, lambda x: html(x, figs))(b)
            primer = False
            cos_tex += "\n" if tipus == "par" else ""
        tex += OBRE + cos_tex.rstrip("\n") + "\n" + TANCA
    return tex


def solucions(path):
    tex = "\\ifsolucions\n\\clearpage\n\\section*{Solucions}\n\\small\\begin{multicols}{2}\n"
    for l in path.read_text(encoding="utf8").splitlines():
        m = re.match(r"^\*\*(Bloc \d+\.)\*\*\s*$", l)
        if m:
            tex += "\n\\textbf{%s}\\par\n" % m.group(1)
            continue
        m = re.match(r"^\*\*(\d+)\.\*\*\s*(.*)$", l)
        if m:
            tex += OBRE + "\\textbf{%s.} %s\\par\n" % (m.group(1), en_linia(m.group(2))) + TANCA
    return tex + "\\end{multicols}\n\\fi\n"


def compila(tex, nom, dir_tex, desti):
    with tempfile.TemporaryDirectory() as tmp:
        f = Path(tmp) / (nom + ".tex")
        f.write_text(tex, encoding="utf8")
        for _ in range(2):
            r = subprocess.run(["xelatex", "-interaction=nonstopmode", "-halt-on-error",
                                "-output-directory", tmp, str(f)], cwd=dir_tex,
                               capture_output=True, text=True)
            if r.returncode:
                print(r.stdout[-3000:])
                sys.exit("Error compilant " + nom)
        for d in desti:
            d.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy(Path(tmp) / (nom + ".pdf"), d)


def main():
    if len(sys.argv) < 2 or sys.argv[1] not in TEMES:
        sys.exit("Ús: python3 exercicis/llistat.py <tema>   (temes: %s)" % ", ".join(TEMES))
    tema = sys.argv[1]
    num = TEMES[tema]
    nom = "%d_%s" % (num, tema.replace("-", "_"))
    pagines = sorted((ARREL / "docs" / tema / "practicar").glob("[0-9][0-9]_*.md"))
    figs = Figures(tema)
    cos = SEPARADOR.join(pagina(p, i + 1, figs) for i, p in enumerate(pagines))
    sol = ARREL / "exercicis" / "md" / (nom + "-solucions.md")
    tex = PREAMBUL % {"tema": tema} + cos + (solucions(sol) if sol.exists() else "") + "\\end{document}\n"
    dir_tex = ARREL / "exercicis" / "tex"
    dir_tex.mkdir(parents=True, exist_ok=True)
    (dir_tex / (nom + ".tex")).write_text(tex, encoding="utf8")
    assets = ARREL / "docs" / "assets" / "exercicis"
    compila(tex, nom + "-complet", dir_tex, [assets / (nom + "-complet.pdf"), ARREL / "exercicis" / "pdf" / (nom + "-complet.pdf")])
    compila(tex.replace("\\solucionstrue", "\\solucionsfalse"), nom, dir_tex, [assets / (nom + ".pdf")])
    print("Fet: %s.pdf i %s-complet.pdf" % (nom, nom))


if __name__ == "__main__":
    main()
