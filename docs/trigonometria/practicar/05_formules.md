# Fórmules trigonomètriques

Exercicis 34–40. Intenta resoldre cada exercici abans de desplegar-ne la solució pas a pas. Pots tenir al davant la [taula de fórmules](../05_formules_equacions.md#taula-resum).

### Exercici 34

Calcula el valor exacte, a partir de les raons de $30^\circ$, $45^\circ$ i $60^\circ$:

| | |
|:--|:--|
| **a)** $\cos75^\circ$ | **b)** $\sin105^\circ$ |
| **c)** $\tan15^\circ$ | **d)** $\sin22^\circ\,30'$ |

??? note "Mostra la solució"

    **a)** $75^\circ=45^\circ+30^\circ$. Amb el cosinus de la suma:

    $$
    \begin{aligned}
    \cos75^\circ &=\cos45^\circ\cos30^\circ-\sin45^\circ\sin30^\circ\\
    &=\frac{\sqrt2}{2}\cdot\frac{\sqrt3}{2}-\frac{\sqrt2}{2}\cdot\frac12=\frac{\sqrt6-\sqrt2}{4}.
    \end{aligned}
    $$

    **b)** $105^\circ=60^\circ+45^\circ$. Amb el sinus de la suma:

    $$
    \begin{aligned}
    \sin105^\circ &=\sin60^\circ\cos45^\circ+\cos60^\circ\sin45^\circ\\
    &=\frac{\sqrt3}{2}\cdot\frac{\sqrt2}{2}+\frac12\cdot\frac{\sqrt2}{2}=\frac{\sqrt6+\sqrt2}{4}.
    \end{aligned}
    $$

    **c)** $15^\circ=45^\circ-30^\circ$. Amb la tangent de la diferència:

    $$
    \begin{aligned}
    \tan15^\circ &=\frac{\tan45^\circ-\tan30^\circ}{1+\tan45^\circ\tan30^\circ}\\
    &=\frac{1-\frac{\sqrt3}{3}}{1+\frac{\sqrt3}{3}}=\frac{3-\sqrt3}{3+\sqrt3}.
    \end{aligned}
    $$

    Racionalitzem multiplicant pel conjugat del denominador:

    $$
    \begin{aligned}
    \frac{(3-\sqrt3)^2}{(3+\sqrt3)(3-\sqrt3)} &=\frac{9-6\sqrt3+3}{9-3}\\
    &=\frac{12-6\sqrt3}{6}=2-\sqrt3.
    \end{aligned}
    $$

    **d)** $22^\circ\,30'=\dfrac{45^\circ}{2}$, del primer quadrant. Amb el sinus de l'angle meitat:

    $$
    \begin{aligned}
    \sin22{,}5^\circ &=\sqrt{\frac{1-\cos45^\circ}{2}}=\sqrt{\frac{1-\frac{\sqrt2}{2}}{2}}\\
    &=\sqrt{\frac{2-\sqrt2}{4}}=\frac{\sqrt{2-\sqrt2}}{2}.
    \end{aligned}
    $$

### Exercici 35

Transforma en producte i calcula el valor exacte:

| | |
|:--|:--|
| **a)** $\sin75^\circ-\sin15^\circ$ | **b)** $\cos75^\circ+\cos15^\circ$ |
| **c)** $\cos75^\circ-\cos15^\circ$ | **d)** $\sin105^\circ+\sin15^\circ$ |

??? note "Mostra la solució"

    En els tres primers, $\dfrac{A+B}{2}=45^\circ$ i $\dfrac{A-B}{2}=30^\circ$.

    **a)** $\sin75^\circ-\sin15^\circ=2\cos45^\circ\sin30^\circ=2\cdot\dfrac{\sqrt2}{2}\cdot\dfrac12=\dfrac{\sqrt2}{2}$

    **b)** $\cos75^\circ+\cos15^\circ=2\cos45^\circ\cos30^\circ=2\cdot\dfrac{\sqrt2}{2}\cdot\dfrac{\sqrt3}{2}=\dfrac{\sqrt6}{2}$

    **c)** $\cos75^\circ-\cos15^\circ=-2\sin45^\circ\sin30^\circ=-2\cdot\dfrac{\sqrt2}{2}\cdot\dfrac12=-\dfrac{\sqrt2}{2}$

    **d)** Ara $\dfrac{A+B}{2}=60^\circ$ i $\dfrac{A-B}{2}=45^\circ$: $\sin105^\circ+\sin15^\circ=2\sin60^\circ\cos45^\circ=2\cdot\dfrac{\sqrt3}{2}\cdot\dfrac{\sqrt2}{2}=\dfrac{\sqrt6}{2}$

### Exercici 36

Sabem que $\cos\alpha=-\dfrac34$ i que $90^\circ<\alpha<180^\circ$. Calcula, sense trobar l'angle $\alpha$:

| | |
|:--|:--|
| **a)** $\sin2\alpha$ | **b)** $\cos2\alpha$ |
| **c)** $\sin(\alpha+30^\circ)$ | **d)** $\cos(60^\circ-\alpha)$ |
| **e)** $\cos\dfrac{\alpha}{2}$ | **f)** $\tan\dfrac{\alpha}{2}$ |

??? note "Mostra la solució"

    Primer trobem $\sin\alpha$. Com que $\alpha$ és del segon quadrant, el sinus és positiu:

    $$\sin^2\alpha=1-\frac{9}{16}=\frac{7}{16}\ \Longrightarrow\ \sin\alpha=\frac{\sqrt7}{4}.$$

    **a)** $\sin2\alpha=2\sin\alpha\cos\alpha=2\cdot\dfrac{\sqrt7}{4}\cdot\left(-\dfrac34\right)=-\dfrac{3\sqrt7}{8}$

    **b)** $\cos2\alpha=\cos^2\alpha-\sin^2\alpha=\dfrac{9}{16}-\dfrac{7}{16}=\dfrac18$

    **c)** $\sin(\alpha+30^\circ)=\sin\alpha\cos30^\circ+\cos\alpha\sin30^\circ=\dfrac{\sqrt7}{4}\cdot\dfrac{\sqrt3}{2}-\dfrac34\cdot\dfrac12=\dfrac{\sqrt{21}-3}{8}$

    **d)** $\cos(60^\circ-\alpha)=\cos60^\circ\cos\alpha+\sin60^\circ\sin\alpha=\dfrac12\cdot\left(-\dfrac34\right)+\dfrac{\sqrt3}{2}\cdot\dfrac{\sqrt7}{4}=\dfrac{\sqrt{21}-3}{8}$

    Dona el mateix que l'apartat anterior perquè $60^\circ-\alpha$ i $\alpha+30^\circ$ són complementaris.

    **e)** Com que $90^\circ<\alpha<180^\circ$, tenim $45^\circ<\dfrac{\alpha}{2}<90^\circ$: primer quadrant, signe positiu.

    $$\cos\frac{\alpha}{2}=\sqrt{\frac{1+\cos\alpha}{2}}=\sqrt{\frac{1-\frac34}{2}}=\sqrt{\frac18}=\frac{\sqrt2}{4}$$

    **f)** També amb signe positiu:

    $$\tan\frac{\alpha}{2}=\sqrt{\frac{1-\cos\alpha}{1+\cos\alpha}}=\sqrt{\frac{7/4}{1/4}}=\sqrt7$$

### Exercici 37

Sabem que $\sin\alpha=\dfrac35$, amb $\alpha$ al primer quadrant, i que $\cos\beta=-\dfrac{5}{13}$, amb $\beta$ al segon quadrant. Calcula $\sin(\alpha+\beta)$, $\cos(\alpha-\beta)$ i $\tan(\alpha+\beta)$.

??? note "Mostra la solució"

    Primer completem les raons de cada angle amb la identitat fonamental i el signe del quadrant:

    $$
    \begin{gathered}
    \cos\alpha=\sqrt{1-\frac{9}{25}}=\frac45,\\[6pt]
    \sin\beta=\sqrt{1-\frac{25}{169}}=\frac{12}{13}.
    \end{gathered}
    $$

    Ara apliquem les fórmules:

    $$
    \begin{aligned}
    \sin(\alpha+\beta) &=\sin\alpha\cos\beta+\cos\alpha\sin\beta\\
    &=\frac35\cdot\left(-\frac{5}{13}\right)+\frac45\cdot\frac{12}{13}\\
    &=\frac{-15+48}{65}=\frac{33}{65}
    \end{aligned}
    $$

    $$
    \begin{aligned}
    \cos(\alpha-\beta) &=\cos\alpha\cos\beta+\sin\alpha\sin\beta\\
    &=\frac45\cdot\left(-\frac{5}{13}\right)+\frac35\cdot\frac{12}{13}\\
    &=\frac{-20+36}{65}=\frac{16}{65}
    \end{aligned}
    $$

    Per a la tangent ens cal $\cos(\alpha+\beta)$:

    $$
    \begin{gathered}
    \cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta\\[5pt]
    =\frac{-20-36}{65}=-\frac{56}{65}\\[5pt]
    \Longrightarrow\ \tan(\alpha+\beta)=\frac{33/65}{-56/65}=-\frac{33}{56}
    \end{gathered}
    $$

### Exercici 38

Desenvolupa i simplifica les expressions següents:

- **a)** $\sin(45^\circ+\alpha)-\cos(\alpha-45^\circ)$
- **b)** $\dfrac{\cos2\alpha}{\cos\alpha+\sin\alpha}$
- **c)** $\dfrac{\sin2\alpha}{1+\cos2\alpha}$
- **d)** $\sin\alpha\cos2\alpha-\cos\alpha\sin2\alpha$

??? note "Mostra la solució"

    **a)** Desenvolupem cada terme, amb $\sin45^\circ=\cos45^\circ=\dfrac{\sqrt2}{2}$:

    $$
    \begin{aligned}
    \sin(45^\circ+\alpha)&=\frac{\sqrt2}{2}\cos\alpha+\frac{\sqrt2}{2}\sin\alpha\\
    \cos(\alpha-45^\circ)&=\frac{\sqrt2}{2}\cos\alpha+\frac{\sqrt2}{2}\sin\alpha
    \end{aligned}
    $$

    Són iguals, i per tant la diferència és $0$.

    **b)** El numerador és una diferència de quadrats:

    $$
    \begin{aligned}
    \frac{\cos^2\alpha-\sin^2\alpha}{\cos\alpha+\sin\alpha} &=\frac{(\cos\alpha+\sin\alpha)(\cos\alpha-\sin\alpha)}{\cos\alpha+\sin\alpha}\\
    &=\cos\alpha-\sin\alpha.
    \end{aligned}
    $$

    **c)** Triem $\cos2\alpha=2\cos^2\alpha-1$ perquè l'$1$ del denominador desaparegui:

    $$\frac{2\sin\alpha\cos\alpha}{1+2\cos^2\alpha-1}=\frac{2\sin\alpha\cos\alpha}{2\cos^2\alpha}=\frac{\sin\alpha}{\cos\alpha}=\tan\alpha.$$

    **d)** És el desenvolupament del sinus d'una diferència, llegit al revés:

    $$
    \begin{aligned}
    \sin\alpha\cos2\alpha-\cos\alpha\sin2\alpha &=\sin(\alpha-2\alpha)\\
    &=\sin(-\alpha)=-\sin\alpha.
    \end{aligned}
    $$

### Exercici 39

Demostra les identitats següents:

- **a)** $(\sin\alpha+\cos\alpha)^2-(\sin\alpha-\cos\alpha)^2=2\sin2\alpha$
- **b)** $\cos^4\alpha-\sin^4\alpha=\cos2\alpha$
- **c)** $\tan\alpha+\dfrac{1}{\tan\alpha}=\dfrac{2}{\sin2\alpha}$
- **d)** $\dfrac{1-\cos2\alpha}{\sin2\alpha}=\tan\alpha$
- **e)** $\sin(\alpha+\beta)\cdot\sin(\alpha-\beta)=\sin^2\alpha-\sin^2\beta$

??? note "Mostra la solució"

    **a)** Desenvolupem els quadrats: els termes $\sin^2\alpha$ i $\cos^2\alpha$ s'anul·len i els dobles productes se sumen.

    $$
    \begin{aligned}
    &(\sin\alpha+\cos\alpha)^2-(\sin\alpha-\cos\alpha)^2\\
    &=2\sin\alpha\cos\alpha-(-2\sin\alpha\cos\alpha)\\
    &=4\sin\alpha\cos\alpha=2\sin2\alpha.
    \end{aligned}
    $$

    **b)** Diferència de quadrats i identitat fonamental:

    $$
    \begin{aligned}
    &\cos^4\alpha-\sin^4\alpha\\
    &=(\cos^2\alpha+\sin^2\alpha)(\cos^2\alpha-\sin^2\alpha)\\
    &=1\cdot\cos2\alpha.
    \end{aligned}
    $$

    **c)** Passem a sinus i cosinus:

    $$
    \begin{aligned}
    \frac{\sin\alpha}{\cos\alpha}+\frac{\cos\alpha}{\sin\alpha} &=\frac{\sin^2\alpha+\cos^2\alpha}{\sin\alpha\cos\alpha}\\
    &=\frac{1}{\sin\alpha\cos\alpha}\\
    &=\frac{2}{2\sin\alpha\cos\alpha}=\frac{2}{\sin2\alpha}.
    \end{aligned}
    $$

    **d)** Triem $\cos2\alpha=1-2\sin^2\alpha$:

    $$
    \begin{aligned}
    \frac{1-(1-2\sin^2\alpha)}{2\sin\alpha\cos\alpha} &=\frac{2\sin^2\alpha}{2\sin\alpha\cos\alpha}\\
    &=\frac{\sin\alpha}{\cos\alpha}=\tan\alpha.
    \end{aligned}
    $$

    **e)** Desenvolupem els dos factors: és una suma per una diferència.

    $$
    \begin{aligned}
    &(\sin\alpha\cos\beta+\cos\alpha\sin\beta)\\
    &\quad\cdot(\sin\alpha\cos\beta-\cos\alpha\sin\beta)\\
    &=\sin^2\alpha\cos^2\beta-\cos^2\alpha\sin^2\beta\\
    &=\sin^2\alpha(1-\sin^2\beta)\\
    &\quad-(1-\sin^2\alpha)\sin^2\beta\\
    &=\sin^2\alpha-\sin^2\alpha\sin^2\beta\\
    &\quad-\sin^2\beta+\sin^2\alpha\sin^2\beta\\
    &=\sin^2\alpha-\sin^2\beta.
    \end{aligned}
    $$

### Exercici 40

Fes servir les fórmules de la suma i de l'angle doble per demostrar que

$$\sin3x=3\sin x-4\sin^3x.$$

??? note "Mostra la solució"

    Escrivim $3x=2x+x$ i apliquem el sinus de la suma:

    $$\sin3x=\sin(2x+x)=\sin2x\cos x+\cos2x\sin x.$$

    Substituïm $\sin2x=2\sin x\cos x$ i $\cos2x=1-2\sin^2x$ (triem aquesta versió perquè volem que només quedi el sinus):

    $$
    \begin{aligned}
    \sin3x&=2\sin x\cos^2x+(1-2\sin^2x)\sin x\\
    &=2\sin x(1-\sin^2x)+\sin x-2\sin^3x\\
    &=2\sin x-2\sin^3x+\sin x-2\sin^3x\\
    &=3\sin x-4\sin^3x.
    \end{aligned}
    $$
