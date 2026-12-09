# Raons trigonomètriques d'un angle agut

La paraula **trigonometria** ve del grec i vol dir «mesura de triangles». El seu objectiu és relacionar els **angles** d'un triangle amb les **longituds** dels seus costats, de manera que, coneixent-ne alguns elements, puguem calcular-ne els altres. Aquest primer apartat és un repàs del que ja coneixes de l'ESO: el posem per escrit perquè tot el que vindrà després s'hi recolza.

## La idea de partida: triangles semblants

Fa més de 2500 anys, segons explica la tradició, **Tales de Milet** va mesurar l'altura de la piràmide de Kheops comparant-ne l'ombra amb la d'un pal clavat a terra. La clau és que, en un mateix moment, els raigs del Sol arriben a terra amb el mateix angle, i per tant el triangle que formen el pal i la seva ombra i el que formen la piràmide i la seva ombra són **semblants**: tenen la mateixa forma i només en canvia la mida.

!!! example "**Exemple:** l'altura d'un arbre"
    Un pal d'$1$ m fa una ombra de $0{,}8$ m. En el mateix moment, l'ombra d'un arbre fa $12$ m. Quina altura té l'arbre?

    Els dos triangles (objecte, ombra i raig de sol) són rectangles i tenen el mateix angle d'inclinació dels raigs: són semblants. Per tant, els costats són proporcionals:

    $$\frac{h}{12}=\frac{1}{0{,}8}\quad\Longrightarrow\quad h=12\cdot\frac{1}{0{,}8}=15\ \text{m}.$$

Fixem-nos en el que hem fet: el quocient **altura / ombra** és el mateix en els dos triangles, perquè només depèn de l'**angle** dels raigs, no de la mida del triangle. Aquesta és exactament la idea de la trigonometria.

!!! tip "Propietat: triangles rectangles semblants"
    Si dos triangles rectangles tenen un angle agut igual, $\alpha$, llavors són **semblants** (tenen els tres angles iguals: $90^\circ$, $\alpha$ i $90^\circ-\alpha$). Pel **teorema de Tales**, els seus costats són proporcionals i, per tant, el quocient entre dos costats corresponents és el mateix en tots dos triangles.

<div class="no-print" markdown="1">

Mou el control de l'angle a la figura següent. Els tres triangles tenen mides diferents, però mentre l'angle $\alpha$ no canvia, els quocients entre els costats són **iguals** en els tres. Si canvies l'angle, canvien els quocients: depenen només de $\alpha$.

</div>

<div class="only-print" markdown="1">

A la figura següent hi ha tres triangles de mides diferents amb el mateix angle $\alpha=35^\circ$. Els quocients entre els costats són **iguals** en els tres, i només canvien si canvia l'angle: depenen només de $\alpha$.

</div>

<div class="trig-semblanca" data-alpha="35" markdown="1"></div>

## Definició de les raons trigonomètriques

En un triangle rectangle, respecte d'un dels angles aguts, $\alpha$, anomenem **catet oposat** el que no toca l'angle, **catet contigu** el que el forma juntament amb la hipotenusa, i **hipotenusa** el costat oposat a l'angle recte.

<div class="trig-fig" data-fig="triangle-rect" markdown="1"></div>

!!! abstract "Definició: raons trigonomètriques d'un angle agut"
    Sigui $\alpha$ un angle agut d'un triangle rectangle. Definim:

    $$
    \begin{gathered}
    \sin\alpha=\frac{\text{catet oposat}}{\text{hipotenusa}},\\[6pt]
    \cos\alpha=\frac{\text{catet contigu}}{\text{hipotenusa}},\\[6pt]
    \tan\alpha=\frac{\text{catet oposat}}{\text{catet contigu}}.
    \end{gathered}
    $$

    S'anomenen el **sinus**, el **cosinus** i la **tangent** de l'angle $\alpha$. Pel que hem vist abans, **només depenen de l'angle**, no de la mida del triangle que fem servir per calcular-les.

!!! example "**Exemple 1:** el triangle de costats $3$, $4$ i $5$"
    El triangle de costats $3$, $4$ i $5$ és rectangle, perquè $3^2+4^2=25=5^2$. Siguin $\alpha$ l'angle oposat al costat $3$ i $\beta$ l'angle oposat al costat $4$:

    $$
    \begin{aligned}
    \sin\alpha&=\frac35=0{,}6 &\qquad \sin\beta&=\frac45=0{,}8\\[4pt]
    \cos\alpha&=\frac45=0{,}8 &\qquad \cos\beta&=\frac35=0{,}6\\[4pt]
    \tan\alpha&=\frac34=0{,}75 &\qquad \tan\beta&=\frac43\approx1{,}33
    \end{aligned}
    $$

    Observa que $\sin\alpha=\cos\beta$ i $\cos\alpha=\sin\beta$: el catet oposat a un angle és el contigu a l'altre. Com que $\alpha+\beta=90^\circ$, aquest fet es compleix sempre (ho veurem a les propietats).

## Propietats

Les raons d'un mateix angle no són independents: si en coneixem una, podem calcular les altres dues.

!!! tip "Propietats de les raons d'un angle agut"
    Per a tot angle agut $\alpha$:

    1. **Fitació:** $0<\sin\alpha<1$ i $0<\cos\alpha<1$, perquè la hipotenusa és el costat més llarg. En canvi, $\tan\alpha$ pot prendre qualsevol valor positiu.
    2. **Identitat fonamental:** $\sin^2\alpha+\cos^2\alpha=1$.
    3. **Relació de la tangent:** $\tan\alpha=\dfrac{\sin\alpha}{\cos\alpha}$.
    4. **Relació entre la tangent i el cosinus:** $1+\tan^2\alpha=\dfrac{1}{\cos^2\alpha}$.
    5. **Angles complementaris:** $\sin(90^\circ-\alpha)=\cos\alpha$, $\quad\cos(90^\circ-\alpha)=\sin\alpha$, $\quad\tan(90^\circ-\alpha)=\dfrac{1}{\tan\alpha}$.

    Escrivim $\sin^2\alpha$ en lloc de $(\sin\alpha)^2$.

Totes surten de la definició. Si anomenem $a$ la hipotenusa i $b$ i $c$ els catets oposat i contigu a $\alpha$:

* **Identitat fonamental**, pel teorema de Pitàgores ($b^2+c^2=a^2$):

    $$\sin^2\alpha+\cos^2\alpha=\frac{b^2}{a^2}+\frac{c^2}{a^2}=\frac{b^2+c^2}{a^2}=\frac{a^2}{a^2}=1.$$

* **Relació de la tangent:** $\dfrac{\sin\alpha}{\cos\alpha}=\dfrac{b/a}{c/a}=\dfrac bc=\tan\alpha$.
* **Relació entre la tangent i el cosinus:** dividim la identitat fonamental per $\cos^2\alpha$: $\dfrac{\sin^2\alpha}{\cos^2\alpha}+1=\dfrac1{\cos^2\alpha}$, és a dir, $\tan^2\alpha+1=\dfrac{1}{\cos^2\alpha}$.

!!! example "**Exemple 2:** coneixem el cosinus"
    Sabem que $\alpha$ és agut i que $\cos\alpha=0{,}6$. Calculem $\sin\alpha$ i $\tan\alpha$.

    Per la identitat fonamental, $\sin^2\alpha=1-0{,}6^2=0{,}64$. Com que $\alpha$ és agut, el sinus és positiu:

    $$
    \begin{gathered}
    \sin\alpha=\sqrt{0{,}64}=0{,}8,\\[6pt]
    \tan\alpha=\frac{\sin\alpha}{\cos\alpha}=\frac{0{,}8}{0{,}6}=\frac43.
    \end{gathered}
    $$

!!! example "**Exemple 3:** coneixem la tangent"
    Sabem que $\alpha$ és agut i que $\tan\alpha=2$. Calculem $\sin\alpha$ i $\cos\alpha$ de manera exacta.

    Fem servir $1+\tan^2\alpha=\dfrac1{\cos^2\alpha}$:

    $$
    \begin{gathered}
    1+4=\frac1{\cos^2\alpha}\\[5pt]
    \Longrightarrow\ \cos^2\alpha=\frac15\\[5pt]
    \Longrightarrow\ \cos\alpha=\frac{1}{\sqrt5}=\frac{\sqrt5}{5}.
    \end{gathered}
    $$

    I, com que $\tan\alpha=\dfrac{\sin\alpha}{\cos\alpha}$, tenim $\sin\alpha=\tan\alpha\cdot\cos\alpha=\dfrac{2\sqrt5}{5}$.

    **Comprovació:** $\sin^2\alpha+\cos^2\alpha=\dfrac{4}{5}+\dfrac15=1$.

## Interpretació geomètrica

Com que les raons no depenen de la mida del triangle, podem triar-ne un de còmode: el que té la **hipotenusa igual a $1$**. El situem amb el vèrtex de l'angle $\alpha$ a l'origen i el catet contigu sobre l'eix d'abscisses. Aleshores el vèrtex $P$ queda sobre la circumferència de radi $1$, i

$$
\begin{gathered}
\sin\alpha=\frac{\text{oposat}}{1}=\text{altura de }P,\\[6pt]
\cos\alpha=\frac{\text{contigu}}{1}=\text{abscissa de }P.
\end{gathered}
$$

<div class="trig-fig" data-fig="interpretacio" data-alpha="35" markdown="1"></div>

Si prolonguem la hipotenusa fins a la recta vertical $x=1$, obtenim un triangle semblant amb catet contigu igual a $1$. El seu catet oposat, el segment $\overline{AT}$, mesura

$$\tan\alpha=\frac{\overline{AT}}{1}=\overline{AT}.$$

Aquest segment és sobre una recta **tangent** a la circumferència, i d'aquí ve el nom de la raó.

!!! note "Què passa quan l'angle creix?"
    Imagina que l'angle $\alpha$ s'obre a poc a poc des de $0^\circ$ fins a $90^\circ$:

    * el **sinus** (l'altura de $P$) creix des de $0$ fins a $1$;
    * el **cosinus** (l'abscissa de $P$) decreix des de $1$ fins a $0$;
    * la **tangent** creix des de $0$ i es fa tan gran com vulguem: quan $\alpha$ s'acosta a $90^\circ$, la hipotenusa és gairebé vertical i talla la recta $x=1$ molt amunt.

    Aquesta manera de mirar el sinus i el cosinus com a **coordenades d'un punt de la circumferència** és la que ens permetrà, a l'apartat següent, parlar del sinus i el cosinus d'angles que no són aguts.

## Angles notables

Hi ha tres angles aguts les raons dels quals podem calcular de manera **exacta** amb dos triangles molt senzills: la meitat d'un triangle equilàter de costat $2$ (angles de $30^\circ$ i $60^\circ$) i la meitat d'un quadrat de costat $1$ (angle de $45^\circ$).

<div class="trig-fig" data-fig="notables" markdown="1"></div>

* En el triangle equilàter de costat $2$, l'altura divideix la base en dos trossos d'$1$, i pel teorema de Pitàgores l'altura mesura $\sqrt{2^2-1^2}=\sqrt3$.
* En el quadrat de costat $1$, la diagonal mesura $\sqrt{1^2+1^2}=\sqrt2$.

Aplicant-hi la definició obtenim la taula següent, que convé saber de memòria (o saber reconstruir amb els dos triangles):

| | $30^\circ$ | $45^\circ$ | $60^\circ$ |
|:--:|:--:|:--:|:--:|
| $\sin$ | $\dfrac12$ | $\dfrac{\sqrt2}{2}$ | $\dfrac{\sqrt3}{2}$ |
| $\cos$ | $\dfrac{\sqrt3}{2}$ | $\dfrac{\sqrt2}{2}$ | $\dfrac12$ |
| $\tan$ | $\dfrac{\sqrt3}{3}$ | $1$ | $\sqrt3$ |

!!! tip "Truc per recordar-ho"
    Els sinus de $30^\circ$, $45^\circ$ i $60^\circ$ són $\dfrac{\sqrt1}{2}$, $\dfrac{\sqrt2}{2}$ i $\dfrac{\sqrt3}{2}$. Els cosinus són els mateixos nombres en ordre invers (perquè $30^\circ$ i $60^\circ$ són complementaris), i la tangent és el quocient entre sinus i cosinus.

## La calculadora

Per a qualsevol altre angle fem servir la calculadora. Abans de res, cal comprovar que està en **mode graus** (a la pantalla hi apareix una **D**, de *degree*).

* **De l'angle a la raó.** Per calcular $\sin 37^\circ$ premem la tecla $\sin$ i escrivim $37$: $\sin37^\circ\approx0{,}6018$.
* **De la raó a l'angle.** Si sabem que $\sin\alpha=0{,}6$ i volem trobar l'angle, fem servir la funció inversa, que s'obté amb **SHIFT** $\sin$ i a la pantalla apareix com $\sin^{-1}$. L'anomenem **arc sinus**:

    $$\alpha=\arcsin 0{,}6\approx36{,}87^\circ.$$

  De la mateixa manera tenim l'**arc cosinus** ($\arccos$, SHIFT $\cos$) i l'**arc tangent** ($\arctan$, SHIFT $\tan$).

!!! note "Graus, minuts i segons"
    Els angles també s'expressen en graus ($^\circ$), minuts ($'$) i segons ($''$), amb $1^\circ=60'$ i $1'=60''$. La tecla ${}^\circ\,{}'\,{}''$ de la calculadora fa la conversió:

    $$36{,}87^\circ=36^\circ+0{,}87\cdot60'=36^\circ\,52{,}2'=36^\circ\,52'\,12''.$$

!!! example "**Exemple 4:** de la raó a l'angle"
    Troba l'angle agut $\alpha$ tal que $\tan\alpha=0{,}75$.

    Amb la calculadora: $\alpha=\arctan0{,}75\approx36{,}87^\circ=36^\circ\,52'\,12''$. És el mateix angle $\alpha$ de l'exemple 1, on teníem $\tan\alpha=\frac34$.

!!! warning "Compte: la calculadora només dona un angle"
    De moment treballem amb angles **aguts** i l'angle que dona la calculadora és el que busquem. Però a l'apartat següent veurem que hi ha **altres angles** amb el mateix sinus (o el mateix cosinus, o la mateixa tangent). La calculadora en dona només un, i haurem d'aprendre a trobar els altres: és imprescindible per resoldre equacions trigonomètriques.
