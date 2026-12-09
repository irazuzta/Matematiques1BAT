# Funcions trigonomètriques

Exercicis 55–60. Intenta resoldre cada exercici abans de desplegar-ne la solució pas a pas.

> En aquest bloc els angles són en **radians**. Recorda canviar el mode de la calculadora.

### Exercici 55

Cert o fals? Justifica la resposta.

- **a)** Un radian és un angle una mica més petit que $60^\circ$.
- **b)** Un angle de $180^\circ$ mesura una mica menys de $3$ radians.
- **c)** Les funcions $\sin x$ i $\cos x$ tenen període $2\pi$.
- **d)** La funció $\tan x$ té període $2\pi$.
- **e)** La gràfica de $\cos x$ és la de $\sin x$ desplaçada $\dfrac{\pi}{2}$ cap a l'esquerra.
- **f)** L'equació $\cos x=1{,}2$ té dues solucions a cada volta.

??? note "Mostra la solució"

    **a)** **Cert.** $1\ \text{rad}=\dfrac{180^\circ}{\pi}\approx57{,}3^\circ$.

    **b)** **Fals.** $180^\circ=\pi\ \text{rad}\approx3{,}14$ rad, que és una mica **més** de $3$.

    **c)** **Cert.** Els valors es repeteixen cada volta sencera, i una volta són $2\pi$ radians.

    **d)** **Fals.** El període de la tangent és $\pi$, perquè $\tan(x+\pi)=\tan x$.

    **e)** **Cert.** $\cos x=\sin\left(x+\dfrac{\pi}{2}\right)$.

    **f)** **Fals.** El recorregut del cosinus és $[-1,1]$: l'equació no té cap solució.

### Exercici 56

Calcula el valor exacte de les expressions següents, sense calculadora:

- **a)** $5\cos\dfrac{\pi}{2}-\cos0+2\cos\pi-\cos\dfrac{3\pi}{2}+\cos2\pi$
- **b)** $\sin\dfrac{\pi}{4}+\sin\dfrac{\pi}{2}+\sin\pi$
- **c)** $\cos\dfrac{5\pi}{3}+\tan\dfrac{4\pi}{3}-\tan\dfrac{7\pi}{6}$
- **d)** $\sqrt3\cos\dfrac{\pi}{6}+\sin\dfrac{\pi}{6}-\sqrt2\cos\dfrac{\pi}{4}-2\sqrt3\sin\dfrac{\pi}{3}$

??? note "Mostra la solució"

    **a)** Són angles sobre els eixos: $5\cdot0-1+2\cdot(-1)-0+1=-2$

    **b)** $\dfrac{\sqrt2}{2}+1+0=\dfrac{2+\sqrt2}{2}$

    **c)** Passem a graus per situar els angles: $\dfrac{5\pi}{3}=300^\circ$, $\dfrac{4\pi}{3}=240^\circ$ i $\dfrac{7\pi}{6}=210^\circ$.

    $$
    \begin{gathered}
    \cos300^\circ=\cos60^\circ=\frac12,\\[6pt]
    \tan240^\circ=\tan60^\circ=\sqrt3,\\[6pt]
    \tan210^\circ=\tan30^\circ=\frac{\sqrt3}{3}.
    \end{gathered}
    $$

    $$\frac12+\sqrt3-\frac{\sqrt3}{3}=\frac12+\frac{2\sqrt3}{3}$$

    **d)** $\sqrt3\cdot\dfrac{\sqrt3}{2}+\dfrac12-\sqrt2\cdot\dfrac{\sqrt2}{2}-2\sqrt3\cdot\dfrac{\sqrt3}{2}=\dfrac32+\dfrac12-1-3=-2$

### Exercici 57

Recorda que, si l'angle es mesura en radians, la longitud d'un arc és $\ell=r\cdot\alpha$.

- **a)** Un arc d'una circumferència de $16$ cm de radi mesura $20$ cm. Troba l'angle central corresponent, en radians i en graus.
- **b)** En una circumferència, a un arc de $12$ cm li correspon un angle de $2{,}5$ radians. Quin és el radi?

??? note "Mostra la solució"

    **a)** $\alpha=\dfrac{\ell}{r}=\dfrac{20}{16}=1{,}25$ rad. En graus: $1{,}25\cdot\dfrac{180^\circ}{\pi}\approx71{,}62^\circ$.

    **b)** $r=\dfrac{\ell}{\alpha}=\dfrac{12}{2{,}5}=4{,}8$ cm.

### Exercici 58

Relaciona cada funció amb la seva gràfica, i indica'n l'amplitud i el període:

| | |
|:--|:--|
| **a)** $y=2\sin x$ | **b)** $y=\cos2x$ |
| **c)** $y=2\cos x$ | **d)** $y=\sin2x$ |

<div class="ineq-pair" markdown="1">
<div markdown="1">
<div class="trig-graph" data-f="sin" data-x="0,2" data-freq="2" data-y="2.3" data-w="400" data-mono="1" markdown="1"></div>

Gràfica I
</div>
<div markdown="1">
<div class="trig-graph" data-f="cos" data-x="0,2" data-amp="2" data-y="2.3" data-w="400" data-mono="1" markdown="1"></div>

Gràfica II
</div>
</div>

<div class="ineq-pair" markdown="1">
<div markdown="1">
<div class="trig-graph" data-f="sin" data-x="0,2" data-amp="2" data-y="2.3" data-w="400" data-mono="1" markdown="1"></div>

Gràfica III
</div>
<div markdown="1">
<div class="trig-graph" data-f="cos" data-x="0,2" data-freq="2" data-y="2.3" data-w="400" data-mono="1" markdown="1"></div>

Gràfica IV
</div>
</div>

??? note "Mostra la solució"

    Ens fixem en tres coses: el valor a $x=0$ (el sinus hi val $0$ i el cosinus hi pren el valor màxim), l'**amplitud** (fins on arriba la gràfica) i el **període** (quant triga a repetir-se).

    | Funció | Valor a $x=0$ | Amplitud | Període | Gràfica |
    |:--|:--:|:--:|:--:|:--:|
    | **a)** $y=2\sin x$ | $0$ | $2$ | $2\pi$ | III |
    | **b)** $y=\cos2x$ | $1$ | $1$ | $\dfrac{2\pi}{2}=\pi$ | IV |
    | **c)** $y=2\cos x$ | $2$ | $2$ | $2\pi$ | II |
    | **d)** $y=\sin2x$ | $0$ | $1$ | $\dfrac{2\pi}{2}=\pi$ | I |

### Exercici 59

Calcula, en radians i sense calculadora:

| | |
|:--|:--|
| **a)** $\arcsin\dfrac{\sqrt3}{2}$ | **b)** $\arccos\left(-\dfrac{\sqrt2}{2}\right)$ |
| **c)** $\arctan\sqrt3$ | **d)** $\arcsin(-1)$ |
| **e)** $\arccos0$ | **f)** $\arcsin\left(\sin\dfrac{3\pi}{4}\right)$ |

??? note "Mostra la solució"

    Cal recordar a quin interval pertany el resultat: $\arcsin$ i $\arctan$ donen angles entre $-\dfrac{\pi}{2}$ i $\dfrac{\pi}{2}$, i $\arccos$, entre $0$ i $\pi$.

    **a)** $\dfrac{\pi}{3}$, perquè $\sin\dfrac{\pi}{3}=\dfrac{\sqrt3}{2}$.

    **b)** El cosinus és negatiu: l'angle és entre $\dfrac{\pi}{2}$ i $\pi$. Amb angle de referència $\dfrac{\pi}{4}$: $\pi-\dfrac{\pi}{4}=\dfrac{3\pi}{4}$.

    **c)** $\dfrac{\pi}{3}$, perquè $\tan\dfrac{\pi}{3}=\sqrt3$.

    **d)** $-\dfrac{\pi}{2}$, perquè $\sin\left(-\dfrac{\pi}{2}\right)=-1$. (No és $\dfrac{3\pi}{2}$, que queda fora de l'interval.)

    **e)** $\dfrac{\pi}{2}$, perquè $\cos\dfrac{\pi}{2}=0$.

    **f)** Primer $\sin\dfrac{3\pi}{4}=\dfrac{\sqrt2}{2}$, i després $\arcsin\dfrac{\sqrt2}{2}=\dfrac{\pi}{4}$. No dona $\dfrac{3\pi}{4}$, perquè aquest angle no és entre $-\dfrac{\pi}{2}$ i $\dfrac{\pi}{2}$.

### Exercici 60

Resol a l'interval $[0,2\pi)$, donant les solucions en radians:

- **a)** $2\sin x=1$
- **b)** $2\cos x+\sqrt3=0$
- **c)** $\sin2x=1$
- **d)** La inequació $\sin x>\dfrac12$
- **e)** La inequació $\cos x<-\dfrac{\sqrt3}{2}$

??? note "Mostra la solució"

    **a)** $\sin x=\dfrac12$: l'angle de referència és $\dfrac{\pi}{6}$ i el sinus és positiu al primer i al segon quadrant.

    **Resposta:** $x=\dfrac{\pi}{6}$ i $x=\pi-\dfrac{\pi}{6}=\dfrac{5\pi}{6}$

    **b)** $\cos x=-\dfrac{\sqrt3}{2}$: l'angle de referència és $\dfrac{\pi}{6}$ i el cosinus és negatiu al segon i al tercer quadrant.

    **Resposta:** $x=\pi-\dfrac{\pi}{6}=\dfrac{5\pi}{6}$ i $x=\pi+\dfrac{\pi}{6}=\dfrac{7\pi}{6}$

    **c)** $2x=\dfrac{\pi}{2}+2\pi k$, d'on $x=\dfrac{\pi}{4}+\pi k$.

    **Resposta:** $x=\dfrac{\pi}{4}$ i $x=\dfrac{5\pi}{4}$

    **d)** Per l'apartat a), la corba $y=\sin x$ talla la recta $y=\dfrac12$ a $x=\dfrac{\pi}{6}$ i a $x=\dfrac{5\pi}{6}$. Entre aquests dos punts la corba queda **per sobre** de la recta (per exemple, a $x=\dfrac{\pi}{2}$ val $1$).

    **Resposta:** $\left(\dfrac{\pi}{6},\dfrac{5\pi}{6}\right)$

    **e)** Per l'apartat b), la corba $y=\cos x$ talla la recta $y=-\dfrac{\sqrt3}{2}$ a $x=\dfrac{5\pi}{6}$ i a $x=\dfrac{7\pi}{6}$. Entre aquests dos punts la corba queda **per sota** de la recta (a $x=\pi$ val $-1$).

    **Resposta:** $\left(\dfrac{5\pi}{6},\dfrac{7\pi}{6}\right)$
