# Fórmules i equacions trigonomètriques

## Fórmules trigonomètriques

El sinus d'una suma **no** és la suma dels sinus: en general, $\sin(\alpha+\beta)\neq\sin\alpha+\sin\beta$. Per exemple, $\sin(30^\circ+60^\circ)=\sin90^\circ=1$, però $\sin30^\circ+\sin60^\circ=\frac12+\frac{\sqrt3}{2}\approx1{,}37$.

Les fórmules següents diuen com calcular les raons d'una suma, d'una diferència, del doble o de la meitat d'un angle. **No cal memoritzar-les**: les tindràs al formulari. El que cal és saber **triar-les i aplicar-les**.

### Les identitats bàsiques

Les que ja coneixem, vàlides per a qualsevol angle:

$$
\begin{gathered}
\sin^2\alpha+\cos^2\alpha=1,\\[6pt]
\tan\alpha=\frac{\sin\alpha}{\cos\alpha},\\[6pt]
1+\tan^2\alpha=\frac{1}{\cos^2\alpha}.
\end{gathered}
$$

### Suma i diferència d'angles

!!! tip "Raons de la suma i de la diferència"
    $$
    \begin{aligned}
    \sin(\alpha\pm\beta)&=\sin\alpha\cos\beta\pm\cos\alpha\sin\beta\\[4pt]
    \cos(\alpha\pm\beta)&=\cos\alpha\cos\beta\mp\sin\alpha\sin\beta\\[4pt]
    \tan(\alpha\pm\beta)&=\frac{\tan\alpha\pm\tan\beta}{1\mp\tan\alpha\tan\beta}
    \end{aligned}
    $$

    Els signes $\pm$ i $\mp$ es llegeixen **en ordre**: amb el de dalt per a la suma i amb el de baix per a la diferència. Fixa't que en el cosinus el signe **canvia**.

!!! example "**Exemple 1:** valor exacte de $\sin75^\circ$ i de $\cos15^\circ$"
    Escrivim $75^\circ=45^\circ+30^\circ$ i $15^\circ=45^\circ-30^\circ$:

    $$
    \begin{aligned}
    \sin75^\circ&=\sin45^\circ\cos30^\circ+\cos45^\circ\sin30^\circ\\
    &=\frac{\sqrt2}{2}\cdot\frac{\sqrt3}{2}+\frac{\sqrt2}{2}\cdot\frac12=\frac{\sqrt6+\sqrt2}{4}\\[6pt]
    \cos15^\circ&=\cos45^\circ\cos30^\circ+\sin45^\circ\sin30^\circ\\
    &=\frac{\sqrt2}{2}\cdot\frac{\sqrt3}{2}+\frac{\sqrt2}{2}\cdot\frac12=\frac{\sqrt6+\sqrt2}{4}
    \end{aligned}
    $$

    Donen el mateix, com era d'esperar: $75^\circ$ i $15^\circ$ són complementaris.

### Angle doble

Si a les fórmules de la suma fem $\beta=\alpha$, obtenim les raons de $2\alpha$.

!!! tip "Raons de l'angle doble"
    $$
    \begin{gathered}
    \sin2\alpha=2\sin\alpha\cos\alpha,\\[6pt]
    \cos2\alpha=\cos^2\alpha-\sin^2\alpha,\\[6pt]
    \tan2\alpha=\frac{2\tan\alpha}{1-\tan^2\alpha}.
    \end{gathered}
    $$

    Amb la identitat fonamental, el cosinus de l'angle doble es pot escriure només amb el sinus o només amb el cosinus:

    $$\cos2\alpha=1-2\sin^2\alpha=2\cos^2\alpha-1.$$

!!! example "**Exemple 2:** angle doble sense trobar l'angle"
    Sabem que $\sin\alpha=\dfrac35$ i que $\alpha$ és del segon quadrant. Calcula $\sin2\alpha$ i $\cos2\alpha$.

    A l'[apartat 2](02_angle_qualsevol.md) hem vist que aleshores $\cos\alpha=-\dfrac45$. Per tant:

    $$
    \begin{gathered}
    \sin2\alpha=2\cdot\frac35\cdot\left(-\frac45\right)=-\frac{24}{25},\\[6pt]
    \cos2\alpha=\left(-\frac45\right)^2-\left(\frac35\right)^2=\frac{7}{25}.
    \end{gathered}
    $$

### Angle meitat

!!! tip "Raons de l'angle meitat"
    $$
    \begin{gathered}
    \sin\frac{\alpha}{2}=\pm\sqrt{\frac{1-\cos\alpha}{2}},\\[6pt]
    \cos\frac{\alpha}{2}=\pm\sqrt{\frac{1+\cos\alpha}{2}},\\[6pt]
    \tan\frac{\alpha}{2}=\pm\sqrt{\frac{1-\cos\alpha}{1+\cos\alpha}}.
    \end{gathered}
    $$

    El signe és el que correspon al **quadrant de $\dfrac{\alpha}{2}$**.

!!! example "**Exemple 3:** valor exacte de $\sin15^\circ$"
    Com que $15^\circ=\dfrac{30^\circ}{2}$ és del primer quadrant, triem el signe positiu:

    $$
    \begin{aligned}
    \sin15^\circ &=\sqrt{\frac{1-\cos30^\circ}{2}}=\sqrt{\frac{1-\frac{\sqrt3}{2}}{2}}\\
    &=\sqrt{\frac{2-\sqrt3}{4}}=\frac{\sqrt{2-\sqrt3}}{2}\approx0{,}2588.
    \end{aligned}
    $$

### Sumes i diferències en forma de producte

Per resoldre equacions convé sovint tenir **productes** en lloc de sumes.

!!! tip "Transformació de sumes en productes"
    $$
    \begin{aligned}
    \sin A+\sin B&=2\sin\frac{A+B}{2}\cos\frac{A-B}{2}\\[6pt]
    \sin A-\sin B&=2\cos\frac{A+B}{2}\sin\frac{A-B}{2}\\[6pt]
    \cos A+\cos B&=2\cos\frac{A+B}{2}\cos\frac{A-B}{2}\\[6pt]
    \cos A-\cos B&=-2\sin\frac{A+B}{2}\sin\frac{A-B}{2}
    \end{aligned}
    $$

!!! example "**Exemple 4:** $\sin75^\circ+\sin15^\circ$"
    $$
    \begin{aligned}
    \sin75^\circ+\sin15^\circ &=2\sin\frac{75^\circ+15^\circ}{2}\cos\frac{75^\circ-15^\circ}{2}\\
    &=2\sin45^\circ\cos30^\circ\\
    &=2\cdot\frac{\sqrt2}{2}\cdot\frac{\sqrt3}{2}=\frac{\sqrt6}{2}.
    \end{aligned}
    $$

### Taula resum

| | Fórmula |
|:--|:--|
| Suma i diferència | $\sin(\alpha\pm\beta)=\sin\alpha\cos\beta\pm\cos\alpha\sin\beta$ |
| | $\cos(\alpha\pm\beta)=\cos\alpha\cos\beta\mp\sin\alpha\sin\beta$ |
| | $\tan(\alpha\pm\beta)=\dfrac{\tan\alpha\pm\tan\beta}{1\mp\tan\alpha\tan\beta}$ |
| Angle doble | $\sin2\alpha=2\sin\alpha\cos\alpha$ |
| | $\cos2\alpha=\cos^2\alpha-\sin^2\alpha=1-2\sin^2\alpha=2\cos^2\alpha-1$ |
| | $\tan2\alpha=\dfrac{2\tan\alpha}{1-\tan^2\alpha}$ |
| Angle meitat | $\sin\dfrac{\alpha}{2}=\pm\sqrt{\dfrac{1-\cos\alpha}{2}}$, $\quad\cos\dfrac{\alpha}{2}=\pm\sqrt{\dfrac{1+\cos\alpha}{2}}$ |
| Sumes en productes | $\sin A\pm\sin B=2\sin\dfrac{A\pm B}{2}\cos\dfrac{A\mp B}{2}$ |
| | $\cos A+\cos B=2\cos\dfrac{A+B}{2}\cos\dfrac{A-B}{2}$ |
| | $\cos A-\cos B=-2\sin\dfrac{A+B}{2}\sin\dfrac{A-B}{2}$ |

!!! example "**Exemple 5:** demostrar una identitat"
    Demostra que $(\sin\alpha+\cos\alpha)^2=1+\sin2\alpha$.

    Desenvolupem el quadrat del primer membre i hi reconeixem la identitat fonamental i l'angle doble:

    $$
    \begin{aligned}
    (\sin\alpha+\cos\alpha)^2 &=\underbrace{\sin^2\alpha+\cos^2\alpha}_{1}+\underbrace{2\sin\alpha\cos\alpha}_{\sin2\alpha}\\
    &=1+\sin2\alpha.
    \end{aligned}
    $$

??? note "D'on surten aquestes fórmules?"
    Totes es dedueixen de la del **sinus de la suma**, que es demostra amb una figura geomètrica. A partir d'aquesta:

    * canviant $\beta$ per $-\beta$ s'obté la de la diferència, perquè $\sin(-\beta)=-\sin\beta$ i $\cos(-\beta)=\cos\beta$;
    * la del cosinus surt d'escriure $\cos(\alpha+\beta)=\sin\big(90^\circ-(\alpha+\beta)\big)=\sin\big((90^\circ-\alpha)-\beta\big)$;
    * la de la tangent surt de dividir sinus entre cosinus, i de dividir després numerador i denominador per $\cos\alpha\cos\beta$;
    * les de l'angle doble, fent $\beta=\alpha$;
    * les de l'angle meitat, aïllant $\sin\alpha$ o $\cos\alpha$ de $\cos2\alpha=1-2\sin^2\alpha=2\cos^2\alpha-1$ i canviant $\alpha$ per $\frac{\alpha}{2}$;
    * les de sumes en productes, sumant i restant $\sin(\alpha+\beta)$ i $\sin(\alpha-\beta)$ i anomenant $A=\alpha+\beta$ i $B=\alpha-\beta$.

## Equacions trigonomètriques

Una **equació trigonomètrica** és una equació en què la incògnita apareix dins d'una raó trigonomètrica. A diferència de les equacions que hem resolt fins ara, normalment té **infinites solucions**, perquè les raons es repeteixen a cada volta.

### Equacions elementals

Són les del tipus $\sin x=k$, $\cos x=k$ o $\tan x=k$. Totes les altres equacions acabaran reduint-se a una d'aquestes, de manera que cal dominar-les bé. És el que hem preparat a l'[apartat 2](02_angle_qualsevol.md#el-cami-invers-de-la-rao-a-langle).

!!! tip "Pas a pas: equacions elementals"
    1. Trobem **un angle** que compleixi l'equació (amb la taula d'angles notables o amb la calculadora).
    2. Trobem **l'altre angle de la primera volta** amb la mateixa raó:
        * mateix **sinus**: $\alpha$ i $180^\circ-\alpha$;
        * mateix **cosinus**: $\alpha$ i $360^\circ-\alpha$;
        * mateixa **tangent**: $\alpha$ i $180^\circ+\alpha$.
    3. Sumem **voltes senceres** a cada solució: $+360^\circ k$ (o $+2\pi k$ en radians), amb $k$ enter.

<div class="trig-unit" data-mode="equacio" data-rao="cos" data-k="-0.5" markdown="1"></div>

!!! example "**Exemple 6:** $\sin x=\dfrac12$"
    Un angle amb sinus $\frac12$ és $30^\circ$. L'altre de la primera volta és $180^\circ-30^\circ=150^\circ$. Totes les solucions són:

    $$
    \begin{gathered}
    x=30^\circ+360^\circ k\\[6pt]
    \text{i}\\[6pt]
    x=150^\circ+360^\circ k,\\[6pt]
    k\in\mathbb Z.
    \end{gathered}
    $$

    En radians: $x=\dfrac{\pi}{6}+2\pi k$ i $x=\dfrac{5\pi}{6}+2\pi k$.

    Donant valors a $k$ obtenim solucions concretes: amb $k=1$, $390^\circ$ i $510^\circ$; amb $k=-1$, $-330^\circ$ i $-210^\circ$; etc.

!!! example "**Exemple 7:** $\cos x=-\dfrac{\sqrt2}{2}$"
    El cosinus és negatiu: les solucions són al segon i al tercer quadrant. L'angle de referència és $45^\circ$, perquè $\cos45^\circ=\frac{\sqrt2}{2}$. Per tant:

    $$
    \begin{gathered}
    x=180^\circ-45^\circ=135^\circ\\[6pt]
    \text{i}\\[6pt]
    x=180^\circ+45^\circ=225^\circ.
    \end{gathered}
    $$

    Totes les solucions: $x=135^\circ+360^\circ k$ i $x=225^\circ+360^\circ k$.

!!! example "**Exemple 8:** $\tan x=\sqrt3$"
    Un angle amb tangent $\sqrt3$ és $60^\circ$, i l'altre de la primera volta és $60^\circ+180^\circ=240^\circ$. Com que les dues solucions estan separades per mitja volta, les podem escriure juntes:

    $$x=60^\circ+180^\circ k,\qquad k\in\mathbb Z.$$

!!! note "Casos particulars"
    * $\sin x=1$ i $\sin x=-1$ només tenen **una** solució per volta ($90^\circ$ i $270^\circ$), i el mateix passa amb $\cos x=1$ ($0^\circ$) i $\cos x=-1$ ($180^\circ$).
    * $\sin x=k$ i $\cos x=k$ **no tenen solució** si $k>1$ o $k<-1$.
    * $\tan x=k$ **sempre** té solució.

!!! note "Quines solucions donem?"
    Si l'enunciat no diu res, donem **totes** les solucions, amb el $+360^\circ k$. Sovint, però, es demanen només les de la **primera volta**, és a dir, les de l'interval $[0^\circ,360^\circ)$.

### Equacions amb l'argument compost

Quan dins de la raó no hi ha només $x$ sinó una expressió com $2x$ o $x-45^\circ$, fem un **canvi de variable** per convertir-la en una equació elemental.

!!! warning "Compte: el $+360^\circ k$ s'ha de posar abans d'aïllar la $x$"
    Les voltes s'afegeixen a l'**argument**, no a la $x$. Si ho fem al final, perdem solucions.

!!! example "**Exemple 9:** $\sin2x=\dfrac{\sqrt3}{2}$"
    Fem el canvi $t=2x$. L'equació $\sin t=\dfrac{\sqrt3}{2}$ té solucions $t=60^\circ+360^\circ k$ i $t=120^\circ+360^\circ k$. Desfem el canvi dividint-ho **tot** entre $2$:

    $$
    \begin{aligned}
    2x&=60^\circ+360^\circ k &&\Longrightarrow\quad x=30^\circ+180^\circ k\\
    2x&=120^\circ+360^\circ k &&\Longrightarrow\quad x=60^\circ+180^\circ k
    \end{aligned}
    $$

    A la primera volta hi ha **quatre** solucions (amb $k=0$ i $k=1$): $30^\circ$, $60^\circ$, $210^\circ$ i $240^\circ$.

!!! example "**Exemple 10:** $\cos(x-45^\circ)=\dfrac12$"
    Fem el canvi $t=x-45^\circ$. L'equació $\cos t=\dfrac12$ té solucions $t=60^\circ+360^\circ k$ i $t=300^\circ+360^\circ k$. Desfem el canvi sumant $45^\circ$:

    $$x=105^\circ+360^\circ k\qquad\text{i}\qquad x=345^\circ+360^\circ k.$$

### Equacions que es redueixen a una sola raó

Si a l'equació hi apareixen el sinus i el cosinus del mateix angle, i un dels dos està **al quadrat**, la identitat fonamental permet escriure-ho tot amb **una sola raó**. Aleshores un canvi de variable la converteix en una [equació de segon grau](../equacions/01_equacions_polinomiques.md).

!!! example "**Exemple 11:** $2\sin^2x-\sin x-1=0$"
    Ja hi ha una sola raó. Fem el canvi $t=\sin x$:

    $$
    \begin{gathered}
    2t^2-t-1=0\\[5pt]
    \Longrightarrow\ t=\frac{1\pm\sqrt{1+8}}{4}=\frac{1\pm3}{4}\\[5pt]
    \Longrightarrow\ t=1\ \text{ o }\ t=-\frac12.
    \end{gathered}
    $$

    Desfem el canvi i resolem dues equacions elementals:

    * $\sin x=1\ \Rightarrow\ x=90^\circ$.
    * $\sin x=-\dfrac12\ \Rightarrow\ x=210^\circ$ i $x=330^\circ$ (tercer i quart quadrant, amb angle de referència $30^\circ$).

    Solucions a la primera volta: $90^\circ$, $210^\circ$ i $330^\circ$. Totes les solucions s'obtenen sumant-hi $360^\circ k$.

!!! example "**Exemple 12:** $2\sin^2x+3\cos x=3$"
    Hi ha sinus i cosinus. Substituïm $\sin^2x=1-\cos^2x$ perquè només quedi el cosinus:

    $$
    \begin{aligned}
    2(1-\cos^2x)+3\cos x&=3\\
    2-2\cos^2x+3\cos x-3&=0\\
    2\cos^2x-3\cos x+1&=0
    \end{aligned}
    $$

    Amb $t=\cos x$: $2t^2-3t+1=0$, d'on $t=1$ o $t=\dfrac12$.

    * $\cos x=1\ \Rightarrow\ x=0^\circ$.
    * $\cos x=\dfrac12\ \Rightarrow\ x=60^\circ$ i $x=300^\circ$.

    Solucions a la primera volta: $0^\circ$, $60^\circ$ i $300^\circ$.

!!! warning "Compte: no totes les solucions del canvi serveixen"
    Com que $-1\leq\sin x\leq1$ i $-1\leq\cos x\leq1$, si l'equació de segon grau dona un valor de $t$ fora d'aquest interval (per exemple, $t=2$), aquest valor **no dona cap solució** i es descarta. És el mateix que passava amb $t\leq0$ a les equacions exponencials.

### Equacions que es poden factoritzar

Si podem escriure l'equació com un **producte igual a zero**, cada factor dona una equació elemental.

!!! example "**Exemple 13:** $2\sin x\cos x=\cos x$"
    Ho passem tot a un membre i traiem factor comú:

    $$
    \begin{gathered}
    2\sin x\cos x-\cos x=0\\[5pt]
    \Longrightarrow\ \cos x\,(2\sin x-1)=0.
    \end{gathered}
    $$

    Un producte és zero quan ho és algun dels factors:

    * $\cos x=0\ \Rightarrow\ x=90^\circ$ i $x=270^\circ$.
    * $2\sin x-1=0\ \Rightarrow\ \sin x=\dfrac12\ \Rightarrow\ x=30^\circ$ i $x=150^\circ$.

    Solucions a la primera volta: $30^\circ$, $90^\circ$, $150^\circ$ i $270^\circ$.

!!! warning "Compte: no simplifiquis dividint per una raó"
    A l'exemple anterior, si haguéssim dividit els dos membres per $\cos x$, hauríem obtingut $2\sin x=1$ i hauríem **perdut** les solucions $90^\circ$ i $270^\circ$. Dividir per $\cos x$ només és correcte si $\cos x\neq0$. Sempre és més segur **treure factor comú**.

### Equacions homogènies

En algunes equacions tots els termes tenen el **mateix grau** en $\sin x$ i $\cos x$. En aquest cas, dividim per $\cos x$ (o per $\cos^2x$) i queda una equació en $\tan x$. Aquí sí que podem dividir: si $\cos x$ fos $0$, l'equació obligaria que també $\sin x=0$, i això és impossible perquè $\sin^2x+\cos^2x=1$.

!!! example "**Exemple 14:** $\sin x=\sqrt3\cos x$"
    Dividim els dos membres per $\cos x$:

    $$
    \begin{gathered}
    \frac{\sin x}{\cos x}=\sqrt3\\[5pt]
    \Longrightarrow\ \tan x=\sqrt3\\[5pt]
    \Longrightarrow\ x=60^\circ+180^\circ k.
    \end{gathered}
    $$

    A la primera volta: $60^\circ$ i $240^\circ$.

!!! example "**Exemple 15:** $\sin^2x-2\sin x\cos x-3\cos^2x=0$"
    Tots els termes són de grau $2$. Dividim per $\cos^2x$:

    $$
    \begin{gathered}
    \tan^2x-2\tan x-3=0\\[5pt]
    \Longrightarrow\ \tan x=\frac{2\pm\sqrt{4+12}}{2}\\[5pt]
    \Longrightarrow\ \tan x=3\ \text{ o }\ \tan x=-1.
    \end{gathered}
    $$

    * $\tan x=3\ \Rightarrow\ x=\arctan3\approx71{,}57^\circ$ i $x\approx251{,}57^\circ$.
    * $\tan x=-1\ \Rightarrow\ x=135^\circ$ i $x=315^\circ$.

### Equacions amb fórmules

Quan apareixen angles diferents ($x$ i $2x$, per exemple), fem servir les fórmules per escriure-ho tot amb **el mateix angle**.

!!! example "**Exemple 16:** $\cos2x+\sin x=1$"
    Volem només $\sin x$. Triem la versió de l'angle doble que el fa aparèixer, $\cos2x=1-2\sin^2x$:

    $$
    \begin{gathered}
    1-2\sin^2x+\sin x=1\\[5pt]
    \Longrightarrow\ \sin x-2\sin^2x=0\\[5pt]
    \Longrightarrow\ \sin x\,(1-2\sin x)=0.
    \end{gathered}
    $$

    * $\sin x=0\ \Rightarrow\ x=0^\circ$ i $x=180^\circ$.
    * $\sin x=\dfrac12\ \Rightarrow\ x=30^\circ$ i $x=150^\circ$.

    Solucions a la primera volta: $0^\circ$, $30^\circ$, $150^\circ$ i $180^\circ$.

!!! example "**Exemple 17:** $\sin3x+\sin x=0$"
    Transformem la suma en producte, amb $A=3x$ i $B=x$:

    $$
    \begin{gathered}
    2\sin\frac{3x+x}{2}\cos\frac{3x-x}{2}=0\\[5pt]
    \Longrightarrow\ 2\sin2x\cos x=0.
    \end{gathered}
    $$

    * $\sin2x=0\ \Rightarrow\ 2x=0^\circ+180^\circ k\ \Rightarrow\ x=90^\circ k$, és a dir, $0^\circ$, $90^\circ$, $180^\circ$ i $270^\circ$.
    * $\cos x=0\ \Rightarrow\ x=90^\circ$ i $x=270^\circ$, que ja teníem.

    Solucions a la primera volta: $0^\circ$, $90^\circ$, $180^\circ$ i $270^\circ$.

### Solucions estranyes

Igual que a les [equacions irracionals](../equacions/02_equacions_racionals_irracionals.md), si per resoldre l'equació **elevem al quadrat**, poden aparèixer solucions falses. Cal **comprovar-les** a l'equació original.

!!! example "**Exemple 18:** $\sin x+\cos x=1$"
    Elevem els dos membres al quadrat i fem servir l'exemple 5:

    $$
    \begin{gathered}
    (\sin x+\cos x)^2=1\\[5pt]
    \Longrightarrow\ 1+\sin2x=1\\[5pt]
    \Longrightarrow\ \sin2x=0.
    \end{gathered}
    $$

    D'aquí, $2x=180^\circ k$ i $x=90^\circ k$: els candidats de la primera volta són $0^\circ$, $90^\circ$, $180^\circ$ i $270^\circ$. Els comprovem a l'equació original:

    $$
    \begin{aligned}
    x=0^\circ&:\quad 0+1=1 &&\text{(és solució)}\\
    x=90^\circ&:\quad 1+0=1 &&\text{(és solució)}\\
    x=180^\circ&:\quad 0+(-1)=-1\neq1 &&\text{(no és solució)}\\
    x=270^\circ&:\quad -1+0=-1\neq1 &&\text{(no és solució)}
    \end{aligned}
    $$

    Solucions a la primera volta: $0^\circ$ i $90^\circ$.

### Quina tècnica faig servir?

| L'equació… | Tècnica |
|:--|:--|
| té una sola raó aïllada: $\sin x=k$ | Equació elemental |
| té un argument compost: $\sin(2x)$, $\cos(x-45^\circ)$ | Canvi de variable a l'argument |
| té $\sin x$ i $\cos x$, i un al quadrat | Identitat fonamental i canvi $t=\sin x$ o $t=\cos x$ |
| es pot escriure com un producte igual a $0$ | Factor comú i un factor cada vegada |
| té tots els termes del mateix grau | Dividir per $\cos x$ o $\cos^2x$: equació en $\tan x$ |
| té angles diferents: $x$, $2x$, $3x$… | Fórmules, per tenir un sol angle |

!!! tip "Pas a pas: equacions trigonomètriques"
    1. Aconsegueix que hi hagi **un sol angle** (fórmules) i, si pots, **una sola raó** (identitat fonamental).
    2. Passa-ho tot a un membre i **factoritza** o fes un **canvi de variable**.
    3. Resol cada **equació elemental**: troba les solucions de la primera volta.
    4. Afegeix-hi les voltes ($+360^\circ k$) si es demanen totes les solucions.
    5. Si has elevat al quadrat o has multiplicat per una expressió que pot ser zero, **comprova** les solucions.
