# Raons trigonomètriques d'un angle qualsevol

## Per què necessitem angles més grans?

Amb la definició de l'apartat anterior només podem parlar del sinus d'angles **aguts**, perquè són els únics que caben en un triangle rectangle. Però de seguida ens quedem curts:

* Un triangle pot tenir un angle **obtús**, i ens agradaria poder-hi aplicar també les raons trigonomètriques. Però un angle de $120^\circ$ no cap en cap triangle rectangle: té sentit parlar de $\sin120^\circ$?
* Els angles també mesuren **girs**: una roda, una sínia o l'agulla d'un rellotge giren $200^\circ$, $360^\circ$ o tres voltes senceres.
* I, sobretot, voldrem resoldre **equacions** com $\sin x=\frac12$. Entre els angles aguts, l'única solució és $x=30^\circ$. Però si el sinus té sentit per a qualsevol angle, la pregunta canvia: **hi ha altres angles amb el mateix sinus?**

La manera d'ampliar la definició ja la tenim a punt: és la **interpretació geomètrica** amb hipotenusa $1$.

## La circumferència goniomètrica

!!! abstract "Definició: circumferència goniomètrica"
    La **circumferència goniomètrica** és la circumferència de **radi $1$** centrada a l'origen de coordenades.

<div class="trig-fig" data-fig="goniometrica" data-alpha="55" markdown="1"></div>

Hi dibuixem cada angle $\alpha$ amb el vèrtex a l'origen $O$: un dels costats és sempre el **semieix positiu de les $x$**, i l'altre és el radi $OP$, on $P$ és un punt de la circumferència. L'angle es mesura des del semieix positiu: en sentit antihorari és **positiu**, i en sentit horari, **negatiu**.

Els eixos divideixen el pla en quatre **quadrants**, que numerem en sentit antihorari:

| Quadrant | I | II | III | IV |
|:--|:--:|:--:|:--:|:--:|
| Angles | de $0^\circ$ a $90^\circ$ | de $90^\circ$ a $180^\circ$ | de $180^\circ$ a $270^\circ$ | de $270^\circ$ a $360^\circ$ |

### El primer quadrant: el que ja sabem

Si $\alpha$ és agut, el punt $P$ és al primer quadrant. Si hi afegim el punt $A$, la projecció de $P$ sobre l'eix de les $x$, obtenim un triangle rectangle $OAP$ amb la **hipotenusa igual a $1$**, perquè $\overline{OP}$ és un radi. Com hem vist a l'[apartat anterior](01_raons_angle_agut.md#interpretacio-geometrica):

$$\sin\alpha=\frac{\overline{AP}}{1}=\text{ordenada de }P,\qquad\cos\alpha=\frac{\overline{OA}}{1}=\text{abscissa de }P.$$

És a dir, les coordenades de $P$ són el cosinus i el sinus de l'angle: $P=(\cos\alpha,\sin\alpha)$.

<div class="trig-fig" data-fig="primer-quadrant" data-alpha="38" markdown="1"></div>

### I si $P$ surt del primer quadrant?

<div class="no-print" markdown="1">

Què passa si continuem obrint l'angle i el punt $P$ passa al segon quadrant, o encara més enllà? Mou el punt i descobreix què passa als altres quadrants:

</div>

<div class="only-print" markdown="1">

Què passa si continuem obrint l'angle i el punt $P$ passa al segon quadrant, o encara més enllà? La figura mostra el punt $P$ en cadascun dels quatre quadrants:

</div>

<div class="trig-descobreix" data-angle="40" markdown="1"></div>

El punt $P$ continua tenint unes coordenades, però ara poden ser **negatives** o **zero**. En canvi, ja no hi ha cap triangle rectangle que tingui un angle de $130^\circ$, i la definició de l'apartat anterior no serveix. La idea és senzilla: **fem servir les coordenades de $P$ com a definició del cosinus i el sinus de qualsevol angle**.

!!! abstract "Definició: raons trigonomètriques d'un angle qualsevol"
    Sigui $\alpha$ un angle qualsevol i $P=(x,y)$ el punt de la circumferència goniomètrica que li correspon. Definim:

    $$
    \begin{gathered}
    \cos\alpha=x,\\[6pt]
    \sin\alpha=y,\\[6pt]
    \tan\alpha=\frac{y}{x}=\frac{\sin\alpha}{\cos\alpha}\quad(\text{si }x\neq0).
    \end{gathered}
    $$

    És a dir: el **cosinus** és l'**abscissa** de $P$ i el **sinus** n'és l'**ordenada**.

Aquesta definició **amplia** l'anterior sense contradir-la: per als angles aguts dona exactament el mateix resultat. La novetat és que ara el sinus i el cosinus poden ser **negatius** o **zero**, segons on caigui el punt $P$.

<div class="no-print" markdown="1">

Ara ja podem posar nom a tot el que hem vist. Arrossega el punt $P$ (o mou el control) i observa com canvien les tres raons: el segment blau és el sinus, el verd és el cosinus i el taronja, sobre la recta $x=1$, és la tangent.

</div>

<div class="only-print" markdown="1">

Ara ja podem posar nom a tot el que hem vist. A la figura, per a un angle de $130^\circ$, el segment blau és el sinus, el verd és el cosinus i el taronja, sobre la recta $x=1$, és la tangent.

</div>

<div class="trig-unit" data-mode="raons" data-angle="130" markdown="1"></div>

!!! tip "Propietats que es mantenen"
    Com que $P=(\cos\alpha,\sin\alpha)$ és un punt de la circumferència de radi $1$, per a **qualsevol** angle $\alpha$:

    * $-1\leq\sin\alpha\leq1$ i $-1\leq\cos\alpha\leq1$;
    * $\sin^2\alpha+\cos^2\alpha=1$ (és l'equació de la circumferència, $x^2+y^2=1$);
    * $\tan\alpha=\dfrac{\sin\alpha}{\cos\alpha}$ i $1+\tan^2\alpha=\dfrac{1}{\cos^2\alpha}$, sempre que $\cos\alpha\neq0$.

### El signe de les raons

El signe del sinus i del cosinus és el de les coordenades de $P$, i el de la tangent és el del quocient:

| Quadrant | I | II | III | IV |
|:--|:--:|:--:|:--:|:--:|
| $\sin\alpha$ | $+$ | $+$ | $-$ | $-$ |
| $\cos\alpha$ | $+$ | $-$ | $-$ | $+$ |
| $\tan\alpha$ | $+$ | $-$ | $+$ | $-$ |

No cal memoritzar la taula: n'hi ha prou amb imaginar on és el punt $P$. Si és **a dalt**, el sinus és positiu; si és **a la dreta**, el cosinus és positiu.

### Els angles sobre els eixos

Quan $P$ cau sobre un eix, llegim les raons directament de les seves coordenades:

| | $0^\circ$ | $90^\circ$ | $180^\circ$ | $270^\circ$ |
|:--|:--:|:--:|:--:|:--:|
| Punt $P$ | $(1,0)$ | $(0,1)$ | $(-1,0)$ | $(0,-1)$ |
| $\sin$ | $0$ | $1$ | $0$ | $-1$ |
| $\cos$ | $1$ | $0$ | $-1$ | $0$ |
| $\tan$ | $0$ | no existeix | $0$ | no existeix |

!!! note "On no existeix la tangent?"
    A $90^\circ$ i a $270^\circ$ el cosinus val $0$ i no podem dividir. Geomètricament, la recta $OP$ és vertical i **no talla** la recta $x=1$. Per això la calculadora dona error si li demanem $\tan90^\circ$.

## Mesura d'angles: graus i radians

Fins ara hem mesurat els angles en **graus sexagesimals**: una volta sencera són $360^\circ$. És una herència dels babilonis, molt pràctica perquè $360$ té molts divisors, però el $360$ és una tria arbitrària. Hi ha una altra unitat, més natural, que surt de la mateixa circumferència.

!!! abstract "Definició: radian"
    Un **radian** ($\text{rad}$) és l'angle central que abraça un arc de longitud igual al **radi**.

<div class="trig-fig" data-fig="radian" markdown="1"></div>

A la circumferència goniomètrica, com que el radi és $1$, **la mesura de l'angle en radians és la longitud de l'arc recorregut**. La circumferència sencera fa $2\pi\cdot1=2\pi$, de manera que:

!!! tip "Equivalència entre graus i radians"
    $$360^\circ=2\pi\ \text{rad},\qquad 180^\circ=\pi\ \text{rad}.$$

    Per passar d'una unitat a l'altra multipliquem pel factor de conversió $\dfrac{\pi}{180^\circ}$ o $\dfrac{180^\circ}{\pi}$.

!!! example "**Exemple 1:** conversions"
    $$
    \begin{aligned}
    60^\circ&=60^\circ\cdot\frac{\pi\ \text{rad}}{180^\circ}=\frac{\pi}{3}\ \text{rad}\\[6pt]
    225^\circ&=225^\circ\cdot\frac{\pi\ \text{rad}}{180^\circ}=\frac{5\pi}{4}\ \text{rad}\\[6pt]
    \frac{2\pi}{3}\ \text{rad}&=\frac{2\pi}{3}\cdot\frac{180^\circ}{\pi}=120^\circ\\[6pt]
    1\ \text{rad}&=\frac{180^\circ}{\pi}\approx57{,}3^\circ
    \end{aligned}
    $$

Les equivalències més habituals són:

| Graus | $0^\circ$ | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ | $180^\circ$ | $270^\circ$ | $360^\circ$ |
|:--|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| Radians | $0$ | $\dfrac{\pi}{6}$ | $\dfrac{\pi}{4}$ | $\dfrac{\pi}{3}$ | $\dfrac{\pi}{2}$ | $\pi$ | $\dfrac{3\pi}{2}$ | $2\pi$ |

!!! warning "Compte amb el mode de la calculadora"
    La calculadora pot treballar en graus (**D**) o en radians (**R**). Si l'angle és en radians, cal canviar-ne el mode: en mode radians, $\sin\frac{\pi}{6}=0{,}5$, però en mode graus la calculadora entén $\frac{\pi}{6}\approx0{,}52^\circ$ i dona $0{,}0091$. És un dels errors més freqüents.

Per resoldre triangles farem servir sempre els graus. Els radians seran imprescindibles quan parlem de les **funcions** trigonomètriques.

### Angles de més d'una volta i angles negatius

Un gir pot ser més gran que una volta, i també es pot fer en sentit horari: en aquest cas l'angle és **negatiu**. Però el punt $P$ només depèn d'on acabem, no de les voltes que hem fet.

!!! tip "Propietat: angles que difereixen en voltes senceres"
    Els angles $\alpha$ i $\alpha+360^\circ\cdot k$, amb $k$ enter, tenen el mateix punt $P$ i, per tant, **les mateixes raons trigonomètriques**:

    $$
    \begin{gathered}
    \sin(\alpha+360^\circ k)=\sin\alpha,\\[6pt]
    \cos(\alpha+360^\circ k)=\cos\alpha,\\[6pt]
    \tan(\alpha+360^\circ k)=\tan\alpha.
    \end{gathered}
    $$

    L'angle equivalent que es troba entre $0^\circ$ i $360^\circ$ s'anomena **angle reduït**.

!!! example "**Exemple 2:** angle reduït"
    * $1125^\circ$: dividim entre $360$ i obtenim quocient $3$ i residu $45$. Per tant, $1125^\circ=3\cdot360^\circ+45^\circ$: són tres voltes i $45^\circ$. L'angle reduït és $45^\circ$ i $\sin1125^\circ=\sin45^\circ=\dfrac{\sqrt2}{2}$.
    * $-60^\circ$: sumem una volta, $-60^\circ+360^\circ=300^\circ$. L'angle reduït és $300^\circ$.

## Reducció al primer quadrant

Arribem al punt clau. Les raons de qualsevol angle es poden escriure a partir de les d'un angle **agut**, que anomenem **angle de referència**: és l'angle agut que forma el radi $OP$ amb l'eix de les $x$. Només cal fixar-se en les **simetries** de la circumferència.

<div class="no-print" markdown="1">

Mou el punt a la figura: el triangle gris és el del primer quadrant amb el mateix angle de referència. Els dos triangles són iguals, i només canvien els signes.

<div class="trig-unit" data-mode="reduccio" data-angle="150" markdown="1"></div>

</div>

### Segon quadrant: angles suplementaris

L'angle $180^\circ-\alpha$ dona un punt **simètric respecte de l'eix vertical** del que dona $\alpha$: té la mateixa altura i l'abscissa canviada de signe.

<div class="trig-fig" data-fig="simetria" data-tipus="sup" markdown="1"></div>

$$
\begin{gathered}
\sin(180^\circ-\alpha)=\sin\alpha,\\[6pt]
\cos(180^\circ-\alpha)=-\cos\alpha,\\[6pt]
\tan(180^\circ-\alpha)=-\tan\alpha.
\end{gathered}
$$

### Tercer quadrant: angles que difereixen en $180^\circ$

L'angle $180^\circ+\alpha$ dona el punt **diametralment oposat**: les dues coordenades canvien de signe.

<div class="trig-fig" data-fig="simetria" data-tipus="mig" markdown="1"></div>

$$
\begin{gathered}
\sin(180^\circ+\alpha)=-\sin\alpha,\\[6pt]
\cos(180^\circ+\alpha)=-\cos\alpha,\\[6pt]
\tan(180^\circ+\alpha)=\tan\alpha.
\end{gathered}
$$

### Quart quadrant: angles oposats

L'angle $-\alpha$ (o, el que és el mateix, $360^\circ-\alpha$) dona un punt **simètric respecte de l'eix horitzontal**: té la mateixa abscissa i l'altura canviada de signe.

<div class="trig-fig" data-fig="simetria" data-tipus="oposat" markdown="1"></div>

$$
\begin{gathered}
\sin(-\alpha)=-\sin\alpha,\\[6pt]
\cos(-\alpha)=\cos\alpha,\\[6pt]
\tan(-\alpha)=-\tan\alpha.
\end{gathered}
$$

### Resum

| Quadrant | Angle | Angle de referència | $\sin$ | $\cos$ | $\tan$ |
|:--:|:--:|:--:|:--:|:--:|:--:|
| II | $\theta$ | $\alpha=180^\circ-\theta$ | $\sin\alpha$ | $-\cos\alpha$ | $-\tan\alpha$ |
| III | $\theta$ | $\alpha=\theta-180^\circ$ | $-\sin\alpha$ | $-\cos\alpha$ | $\tan\alpha$ |
| IV | $\theta$ | $\alpha=360^\circ-\theta$ | $-\sin\alpha$ | $\cos\alpha$ | $-\tan\alpha$ |

!!! tip "Pas a pas: raons d'un angle qualsevol"
    1. Si l'angle no és entre $0^\circ$ i $360^\circ$, busquem-ne l'**angle reduït**.
    2. Mirem a quin **quadrant** és i en deduïm el **signe** de la raó.
    3. Calculem l'**angle de referència** $\alpha$ (l'angle agut amb l'eix de les $x$).
    4. La raó és la de $\alpha$, amb el signe del pas 2.

!!! example "**Exemple 3:** valors exactes"
    * $\sin150^\circ$: segon quadrant, sinus positiu. Angle de referència: $180^\circ-150^\circ=30^\circ$. Per tant, $\sin150^\circ=\sin30^\circ=\dfrac12$.
    * $\cos225^\circ$: tercer quadrant, cosinus negatiu. Angle de referència: $225^\circ-180^\circ=45^\circ$. Per tant, $\cos225^\circ=-\cos45^\circ=-\dfrac{\sqrt2}{2}$.
    * $\tan300^\circ$: quart quadrant, tangent negativa. Angle de referència: $360^\circ-300^\circ=60^\circ$. Per tant, $\tan300^\circ=-\tan60^\circ=-\sqrt3$.
    * $\cos(-840^\circ)$: sumem tres voltes, $-840^\circ+1080^\circ=240^\circ$. Tercer quadrant, cosinus negatiu i angle de referència $60^\circ$: $\cos(-840^\circ)=-\cos60^\circ=-\dfrac12$.

!!! example "**Exemple 4:** coneixem una raó i el quadrant"
    Sabem que $\sin\alpha=\dfrac35$ i que $\alpha$ és del segon quadrant. Calculem $\cos\alpha$ i $\tan\alpha$ sense trobar l'angle.

    Per la identitat fonamental, $\cos^2\alpha=1-\dfrac{9}{25}=\dfrac{16}{25}$, de manera que $\cos\alpha=\pm\dfrac45$. Com que al **segon quadrant el cosinus és negatiu**:

    $$\cos\alpha=-\frac45,\qquad\tan\alpha=\frac{\sin\alpha}{\cos\alpha}=\frac{3/5}{-4/5}=-\frac34.$$

!!! note "Altres relacions útils"
    * **Angles complementaris.** Canviar $\alpha$ per $90^\circ-\alpha$ és fer una simetria respecte de la bisectriu del primer quadrant, que intercanvia les coordenades: $\sin(90^\circ-\alpha)=\cos\alpha$ i $\cos(90^\circ-\alpha)=\sin\alpha$.
    * **Angles que difereixen en $90^\circ$.** Girar el punt un quart de volta dona $\sin(90^\circ+\alpha)=\cos\alpha$ i $\cos(90^\circ+\alpha)=-\sin\alpha$.

    Totes dues valen per a qualsevol angle $\alpha$.

## El camí invers: de la raó a l'angle

<div class="no-print" markdown="1">

Si coneixem el valor d'una raó, **quins angles la tenen?** Per exemple, entre els angles aguts l'única solució de $\sin x=\frac12$ és $x=30^\circ$. Ara que el sinus té sentit per a qualsevol angle, ens podem preguntar si n'hi ha d'altres a la primera volta. La figura següent ho mostra: tria un valor $k$ i observa quins punts de la circumferència tenen ordenada $k$.

</div>

<div class="only-print" markdown="1">

Si coneixem el valor d'una raó, **quins angles la tenen?** Per exemple, entre els angles aguts l'única solució de $\sin x=\frac12$ és $x=30^\circ$. Ara que el sinus té sentit per a qualsevol angle, ens podem preguntar si n'hi ha d'altres a la primera volta. A la figura, la recta horitzontal $y=\frac12$ talla la circumferència en dos punts: tots dos tenen ordenada $\frac12$.

</div>

<div class="trig-unit" data-mode="equacio" data-rao="sin" data-k="0.5" markdown="1"></div>

La recta horitzontal $y=k$ talla la circumferència en **dos punts** (si $-1<k<1$): hi ha **dos angles** a la primera volta amb el mateix sinus. Passa el mateix amb el cosinus (recta vertical $x=k$) i amb la tangent (recta que passa per l'origen).

!!! tip "Propietat: angles amb la mateixa raó a la primera volta"
    Sigui $\alpha$ un angle. A la primera volta:

    * tenen el **mateix sinus** $\alpha$ i $180^\circ-\alpha$;
    * tenen el **mateix cosinus** $\alpha$ i $360^\circ-\alpha$ (és a dir, $-\alpha$);
    * tenen la **mateixa tangent** $\alpha$ i $180^\circ+\alpha$.

### Què dona la calculadora?

Les funcions $\arcsin$, $\arccos$ i $\arctan$ de la calculadora donen **un sol angle**, sempre dins d'un interval fix:

| Funció | Dona un angle entre… | Si el valor és positiu | Si el valor és negatiu |
|:--|:--:|:--:|:--:|
| $\arcsin k$ | $-90^\circ$ i $90^\circ$ | quadrant I | angle negatiu (quadrant IV) |
| $\arccos k$ | $0^\circ$ i $180^\circ$ | quadrant I | quadrant II |
| $\arctan k$ | $-90^\circ$ i $90^\circ$ | quadrant I | angle negatiu (quadrant IV) |

L'altre angle de la primera volta l'hem de trobar nosaltres amb la propietat anterior. I si la calculadora dona un angle negatiu, hi sumem $360^\circ$.

!!! example "**Exemple 5:** $\sin x=\dfrac12$"
    La calculadora dona $\arcsin\frac12=30^\circ$. L'altre angle amb el mateix sinus és $180^\circ-30^\circ=150^\circ$.

    A la primera volta: $x_1=30^\circ$ i $x_2=150^\circ$.

!!! example "**Exemple 6:** $\cos x=-0{,}4$"
    La calculadora dona $\arccos(-0{,}4)\approx113{,}58^\circ$ (segon quadrant). L'altre angle amb el mateix cosinus és $360^\circ-113{,}58^\circ=246{,}42^\circ$ (tercer quadrant).

    A la primera volta: $x_1\approx113{,}58^\circ$ i $x_2\approx246{,}42^\circ$. Tots dos són en quadrants on el cosinus és negatiu, com havia de ser.

!!! example "**Exemple 7:** $\sin x=-0{,}3$"
    La calculadora dona $\arcsin(-0{,}3)\approx-17{,}46^\circ$, un angle negatiu. Hi sumem una volta: $-17{,}46^\circ+360^\circ=342{,}54^\circ$ (quart quadrant).

    L'altre angle amb el mateix sinus és $180^\circ-(-17{,}46^\circ)=197{,}46^\circ$ (tercer quadrant).

    A la primera volta: $x_1\approx197{,}46^\circ$ i $x_2\approx342{,}54^\circ$.

!!! example "**Exemple 8:** $\tan x=-1{,}5$"
    La calculadora dona $\arctan(-1{,}5)\approx-56{,}31^\circ$. Hi sumem $180^\circ$ per trobar l'altre angle amb la mateixa tangent, i $360^\circ$ per fer-lo positiu:

    $$
    \begin{gathered}
    x_1=-56{,}31^\circ+180^\circ=123{,}69^\circ,\\[6pt]
    x_2=-56{,}31^\circ+360^\circ=303{,}69^\circ.
    \end{gathered}
    $$

!!! warning "Compte: comprova sempre el quadrant"
    Abans de donar el resultat, comprova que els angles trobats són als quadrants on la raó té el signe correcte. A l'exemple 7, el sinus és negatiu, i per tant els angles han de ser al tercer i al quart quadrant.

Finalment, si a cada solució de la primera volta hi sumem voltes senceres, obtenim **totes** les solucions. Ho farem amb detall a l'apartat d'[equacions trigonomètriques](05_formules_equacions.md).
