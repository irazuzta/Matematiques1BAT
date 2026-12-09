# Les funcions trigonomètriques

Fins ara hem mirat el sinus, el cosinus i la tangent com a **raons**: nombres associats a un angle. Ara fem un pas més i els mirem com a **funcions**: a cada nombre real $x$ li fem correspondre $\sin x$, $\cos x$ o $\tan x$, i en dibuixem la gràfica.

## De la circumferència a la gràfica

Imagina un punt $P$ que gira sobre la circumferència goniomètrica, com la vàlvula d'una roda de bicicleta. A mesura que avança, la seva **altura** puja i baixa. Si representem aquesta altura en funció del **camí recorregut**, obtenim una corba en forma d'ona.

<div class="no-print" markdown="1">

Mou el control (o prem «Reprodueix») i observa com l'arc recorregut sobre la circumferència, en taronja, es «desenrotlla» sobre l'eix horitzontal, i com l'altura del punt, en blau, es converteix en l'ordenada de la gràfica.

</div>

<div class="only-print" markdown="1">

A la figura, el punt ha girat $120^\circ$: l'arc recorregut sobre la circumferència, en taronja, s'ha «desenrotllat» sobre l'eix horitzontal, i l'altura del punt, en blau, és l'ordenada de la gràfica.

</div>

<div class="trig-onada" data-f="sin" data-angle="120" markdown="1"></div>

!!! note "Per què radians?"
    A l'eix horitzontal hi posem la **longitud de l'arc recorregut**, i a la circumferència de radi $1$ aquesta longitud és exactament la mesura de l'angle en **radians**. Per això, quan treballem amb funcions trigonomètriques, la variable $x$ és un nombre real que representa un angle en radians: una volta sencera és $2\pi\approx6{,}28$.

    Recorda posar la **calculadora en mode radians**.

## Les funcions sinus i cosinus

!!! abstract "Definició: funcions sinus i cosinus"
    La **funció sinus** és la funció $f(x)=\sin x$, que a cada nombre real $x$ li fa correspondre el sinus de l'angle de $x$ radians. De la mateixa manera, la **funció cosinus** és $f(x)=\cos x$.

Com que podem girar tantes voltes com vulguem, en un sentit o en l'altre, totes dues estan definides per a **qualsevol** nombre real. I com que a cada volta el punt $P$ torna a passar pels mateixos llocs, la gràfica **es repeteix**.

<div class="trig-graph" data-f="sin" data-x="-2,2" markdown="1"></div>

<div class="trig-graph" data-f="cos" data-x="-2,2" markdown="1"></div>

!!! abstract "Definició: funció periòdica"
    Una funció $f$ és **periòdica** de **període** $T$ si els seus valors es repeteixen cada vegada que la variable augmenta $T$ unitats:

    $$f(x+T)=f(x)\quad\text{per a tot }x.$$

    El període és el valor positiu més petit de $T$ que ho compleix.

| | $y=\sin x$ | $y=\cos x$ |
|:--|:--:|:--:|
| **Domini** | $\mathbb R$ | $\mathbb R$ |
| **Recorregut** | $[-1,1]$ | $[-1,1]$ |
| **Període** | $2\pi$ | $2\pi$ |
| **Talls amb l'eix $X$** | $x=k\pi$ | $x=\dfrac{\pi}{2}+k\pi$ |
| **Màxims** (valor $1$) | $x=\dfrac{\pi}{2}+2k\pi$ | $x=2k\pi$ |
| **Mínims** (valor $-1$) | $x=\dfrac{3\pi}{2}+2k\pi$ | $x=\pi+2k\pi$ |
| **Simetria** | senar: $\sin(-x)=-\sin x$ | parella: $\cos(-x)=\cos x$ |

!!! note "El cosinus és un sinus desplaçat"
    Les dues gràfiques tenen la mateixa forma. De fet, la del cosinus és la del sinus desplaçada $\dfrac{\pi}{2}$ cap a l'esquerra:

    $$\cos x=\sin\left(x+\frac{\pi}{2}\right).$$

    És la relació $\sin(90^\circ+\alpha)=\cos\alpha$ que ja coneixíem, escrita en radians.

## La funció tangent

La **funció tangent** és $f(x)=\tan x=\dfrac{\sin x}{\cos x}$. No està definida quan $\cos x=0$, és a dir, a $x=\dfrac{\pi}{2}+k\pi$. En aquests punts la gràfica té **asímptotes verticals**: quan $x$ s'hi acosta, la tangent es fa tan gran (o tan petita) com vulguem.

<div class="trig-graph" data-f="tan" data-x="-2,2" markdown="1"></div>

| | $y=\tan x$ |
|:--|:--:|
| **Domini** | $\mathbb R\setminus\left\{\dfrac{\pi}{2}+k\pi\right\}$ |
| **Recorregut** | $\mathbb R$ |
| **Període** | $\pi$ |
| **Talls amb l'eix $X$** | $x=k\pi$ |
| **Asímptotes verticals** | $x=\dfrac{\pi}{2}+k\pi$ |
| **Simetria** | senar: $\tan(-x)=-\tan x$ |
| **Creixement** | creixent en cada tram del domini |

El període de la tangent és $\pi$, i no $2\pi$, perquè $\tan(x+\pi)=\tan x$: és la relació $\tan(180^\circ+\alpha)=\tan\alpha$.

## Amplitud i període

Moltes situacions reals que es repeteixen (les marees, el so, el corrent altern, les hores de llum al llarg de l'any) es descriuen amb funcions del tipus $y=A\sin(Bx)$. Els dos nombres canvien la forma de l'ona:

* $A$ és l'**amplitud**: la gràfica s'estira verticalment i oscil·la entre $-A$ i $A$.
* $B$ canvia el **període**, que passa a ser $T=\dfrac{2\pi}{B}$: si $B>1$ l'ona es comprimeix, i si $0<B<1$ s'eixampla.

En gris, la gràfica de $y=\sin x$ per comparar.

<div class="ineq-pair" markdown="1">
<div markdown="1">
<div class="trig-graph" data-f="sin" data-x="0,2" data-amp="2" data-ref="1" data-y="2.3" data-w="400" markdown="1"></div>

$y=2\sin x$: amplitud $2$, període $2\pi$
</div>
<div markdown="1">
<div class="trig-graph" data-f="sin" data-x="0,2" data-freq="2" data-ref="1" data-y="2.3" data-w="400" markdown="1"></div>

$y=\sin2x$: amplitud $1$, període $\pi$
</div>
</div>

Són casos particulars de les [transformacions de funcions](../analisi/04_transformacio_funcions.md), que estudiarem al bloc d'Anàlisi.

## Les funcions inverses: arc sinus, arc cosinus i arc tangent

Al llarg del tema hem fet servir $\arcsin$, $\arccos$ i $\arctan$ per passar de la raó a l'angle. Ara podem entendre per què la calculadora només dona **un** angle.

La gràfica mostra que la recta $y=k$ talla la corba del sinus en **infinits** punts: hi ha infinits angles amb sinus $k$. Però una funció ha de donar **un sol** resultat. Per això es tria un tram de la gràfica on el sinus pren cada valor **una sola vegada**:

!!! abstract "Definició: funcions trigonomètriques inverses"
    * $\arcsin k$ és l'**únic** angle de l'interval $\left[-\dfrac{\pi}{2},\dfrac{\pi}{2}\right]$ que té sinus $k$. Està definida per a $k\in[-1,1]$.
    * $\arccos k$ és l'**únic** angle de l'interval $[0,\pi]$ que té cosinus $k$. Està definida per a $k\in[-1,1]$.
    * $\arctan k$ és l'**únic** angle de l'interval $\left(-\dfrac{\pi}{2},\dfrac{\pi}{2}\right)$ que té tangent $k$. Està definida per a qualsevol $k$.

| | Domini | Recorregut (radians) | Recorregut (graus) |
|:--|:--:|:--:|:--:|
| $y=\arcsin x$ | $[-1,1]$ | $\left[-\dfrac{\pi}{2},\dfrac{\pi}{2}\right]$ | de $-90^\circ$ a $90^\circ$ |
| $y=\arccos x$ | $[-1,1]$ | $[0,\pi]$ | de $0^\circ$ a $180^\circ$ |
| $y=\arctan x$ | $\mathbb R$ | $\left(-\dfrac{\pi}{2},\dfrac{\pi}{2}\right)$ | de $-90^\circ$ a $90^\circ$ |

!!! example "**Exemple 1:** valors de les funcions inverses"
    * $\arcsin\dfrac12=\dfrac{\pi}{6}$, perquè $\sin\dfrac{\pi}{6}=\dfrac12$ i $\dfrac{\pi}{6}$ és entre $-\dfrac{\pi}{2}$ i $\dfrac{\pi}{2}$.
    * $\arccos\left(-\dfrac12\right)=\dfrac{2\pi}{3}$, perquè $\cos\dfrac{2\pi}{3}=-\dfrac12$ i $\dfrac{2\pi}{3}$ és entre $0$ i $\pi$.
    * $\arctan(-1)=-\dfrac{\pi}{4}$, perquè $\tan\left(-\dfrac{\pi}{4}\right)=-1$ i $-\dfrac{\pi}{4}$ és entre $-\dfrac{\pi}{2}$ i $\dfrac{\pi}{2}$.

!!! warning "Compte: $\arcsin$ no «desfà» sempre el sinus"
    $\sin(\arcsin k)=k$ sempre. Però $\arcsin(\sin x)=x$ **només** si $x$ és entre $-\dfrac{\pi}{2}$ i $\dfrac{\pi}{2}$. Per exemple, $\arcsin\left(\sin\dfrac{5\pi}{6}\right)=\arcsin\dfrac12=\dfrac{\pi}{6}$, i no $\dfrac{5\pi}{6}$.

## Les equacions, vistes a la gràfica

Les gràfiques donen una altra manera d'entendre les equacions trigonomètriques. Resoldre $\sin x=\dfrac12$ és buscar els punts on la corba $y=\sin x$ talla la recta horitzontal $y=\dfrac12$:

<div class="trig-graph" data-f="sin" data-x="-2,4" data-k="0.5" markdown="1"></div>

* A cada període hi ha **dos** talls: $x=\dfrac{\pi}{6}$ i $x=\dfrac{5\pi}{6}$ al primer.
* Com que la gràfica es repeteix cada $2\pi$, els talls també: per això les solucions són $x=\dfrac{\pi}{6}+2\pi k$ i $x=\dfrac{5\pi}{6}+2\pi k$.
* Si la recta fos $y=1{,}5$, no tallaria la corba: l'equació $\sin x=1{,}5$ no té solució.

!!! example "**Exemple 2:** $\tan x=1$"
    La recta $y=1$ talla **cada branca** de la tangent una sola vegada. La primera solució positiva és $x=\dfrac{\pi}{4}$ i, com que el període és $\pi$, totes les solucions són

    $$x=\frac{\pi}{4}+\pi k,\qquad k\in\mathbb Z.$$

<div class="trig-graph" data-f="tan" data-x="-2,2" data-k="1" markdown="1"></div>

!!! note "I les inequacions?"
    La mateixa idea serveix per resoldre **inequacions**, com vam fer amb la [paràbola](../equacions/06_inequacions.md). Per exemple, $\sin x>\dfrac12$ es compleix on la corba queda **per sobre** de la recta: a la primera volta, a l'interval $\left(\dfrac{\pi}{6},\dfrac{5\pi}{6}\right)$.
