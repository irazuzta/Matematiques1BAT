# Teoremes del sinus i del cosinus

A l'apartat anterior hem resolt triangles que no eren rectangles traçant-hi una altura. Ara farem el mateix raonament **una sola vegada**, amb lletres, i n'obtindrem dues fórmules que permeten resoldre directament **qualsevol triangle**.

Recordem la notació: el costat $a$ és l'oposat al vèrtex $A$, on hi ha l'angle $\alpha$, i de la mateixa manera $b$ amb $\beta$ i $c$ amb $\gamma$. En tot triangle, $\alpha+\beta+\gamma=180^\circ$.

<div class="trig-fig" data-fig="triangle" markdown="1"></div>

!!! note "A costat més gran, angle més gran"
    En qualsevol triangle, l'angle més gran és l'oposat al costat més llarg, i l'angle més petit, l'oposat al costat més curt. Aquesta observació serveix per comprovar si un resultat és raonable.

## Teorema del sinus

!!! tip "Teorema del sinus"
    En qualsevol triangle, els costats són proporcionals als sinus dels angles oposats:

    $$\frac{a}{\sin\alpha}=\frac{b}{\sin\beta}=\frac{c}{\sin\gamma}.$$

??? note "Demostració"
    Tracem l'altura $h$ des del vèrtex $C$. El triangle queda dividit en dos triangles rectangles, $AHC$ i $BHC$, que comparteixen el catet $h$:

    <div class="trig-fig" data-fig="altura" markdown="1"></div>

    $$
    \begin{gathered}
    \sin\alpha=\frac hb\ \Rightarrow\ h=b\sin\alpha,\\[6pt]
    \\[6pt]
    \sin\beta=\frac ha\ \Rightarrow\ h=a\sin\beta.
    \end{gathered}
    $$

    Igualant les dues expressions de $h$:

    $$b\sin\alpha=a\sin\beta\quad\Longrightarrow\quad\frac{a}{\sin\alpha}=\frac{b}{\sin\beta}.$$

    Si repetim el raonament amb l'altura des d'un altre vèrtex, obtenim $\dfrac{b}{\sin\beta}=\dfrac{c}{\sin\gamma}$.

    Si un dels angles és obtús, l'altura cau fora del triangle, però la demostració és la mateixa perquè $\sin(180^\circ-\alpha)=\sin\alpha$.

El teorema relaciona **dues parelles** costat–angle oposat. Per tant, el podem fer servir quan en coneixem **una parella completa** i un element d'una altra:

| Dades | Incògnita |
|:--|:--|
| Dos angles i un costat | Un altre costat |
| Dos costats i l'angle oposat a un d'ells | Un altre angle |

!!! example "**Exemple 1:** dos angles i un costat"
    Resol el triangle amb $\alpha=48^\circ$, $\beta=75^\circ$ i $a=10$ cm.

    * El tercer angle: $\gamma=180^\circ-48^\circ-75^\circ=57^\circ$.
    * El costat $b$: $\dfrac{10}{\sin48^\circ}=\dfrac{b}{\sin75^\circ}\ \Rightarrow\ b=\dfrac{10\sin75^\circ}{\sin48^\circ}\approx13{,}00$ cm.
    * El costat $c$: $\dfrac{10}{\sin48^\circ}=\dfrac{c}{\sin57^\circ}\ \Rightarrow\ c=\dfrac{10\sin57^\circ}{\sin48^\circ}\approx11{,}29$ cm.

    L'angle més gran ($\beta$) és l'oposat al costat més llarg ($b$), com havia de ser.

### El cas ambigu: quan busquem un angle

Quan la incògnita és un **angle**, el teorema del sinus ens dona el seu sinus. I ja sabem que, entre $0^\circ$ i $180^\circ$, hi ha **dos angles amb el mateix sinus**: un d'agut, $\beta$, i un d'obtús, $180^\circ-\beta$. La calculadora només dona l'agut. Cal estudiar si l'obtús també és possible.

<div class="no-print" markdown="1">

A la figura coneixem l'angle $\alpha=30^\circ$, el costat $b=4$ i el costat oposat $a$. Canvia la longitud de $a$ i observa quants triangles es poden construir:

</div>

<div class="only-print" markdown="1">

A la figura coneixem l'angle $\alpha=30^\circ$, el costat $b=4$ i el costat oposat $a$. Segons quant mesuri $a$, es poden construir cap, un o dos triangles:

</div>

<div class="trig-ambigu" data-alpha="30" data-b="4" data-a="3" markdown="1"></div>

!!! example "**Exemple 2:** dos costats i l'angle oposat a un d'ells"
    Resol el triangle amb $\alpha=30^\circ$, $b=4$ cm i $a=3$ cm.

    Pel teorema del sinus:

    $$\frac{3}{\sin30^\circ}=\frac{4}{\sin\beta}\quad\Longrightarrow\quad\sin\beta=\frac{4\sin30^\circ}{3}=\frac23.$$

    Hi ha dos angles possibles: $\beta_1=\arcsin\frac23\approx41{,}81^\circ$ i $\beta_2=180^\circ-41{,}81^\circ=138{,}19^\circ$. Comprovem si són compatibles amb $\alpha=30^\circ$:

    * $\beta_1=41{,}81^\circ$: $\alpha+\beta_1=71{,}81^\circ<180^\circ$. **És vàlid.** Aleshores $\gamma_1=108{,}19^\circ$ i $c_1=\dfrac{3\sin108{,}19^\circ}{\sin30^\circ}\approx5{,}70$ cm.
    * $\beta_2=138{,}19^\circ$: $\alpha+\beta_2=168{,}19^\circ<180^\circ$. **També és vàlid.** Aleshores $\gamma_2=11{,}81^\circ$ i $c_2=\dfrac{3\sin11{,}81^\circ}{\sin30^\circ}\approx1{,}23$ cm.

    Hi ha **dos triangles** que compleixen les dades.

!!! example "**Exemple 3:** el mateix amb altres costats"
    Amb $\alpha=30^\circ$ i $b=4$ cm com abans:

    * Si $a=5$ cm: $\sin\beta=\dfrac{4\sin30^\circ}{5}=0{,}4$, d'on $\beta_1\approx23{,}58^\circ$ i $\beta_2\approx156{,}42^\circ$. Però $\alpha+\beta_2=186{,}42^\circ>180^\circ$: **no és possible**. Hi ha **un sol triangle**.
    * Si $a=1{,}5$ cm: $\sin\beta=\dfrac{4\sin30^\circ}{1{,}5}\approx1{,}33>1$. Cap angle té aquest sinus: **no hi ha cap triangle**.

!!! warning "Compte: l'angle obtús també pot ser solució"
    Sempre que trobis un angle amb el teorema del sinus:

    1. Calcula l'angle agut $\beta_1$ amb la calculadora i també el seu suplementari, $\beta_2=180^\circ-\beta_1$.
    2. Descarta'n el que faci que la suma d'angles passi de $180^\circ$.

    Una manera d'estalviar-se el problema: si pots triar, busca primer l'angle **oposat al costat més curt**, que segur que és agut.

## Teorema del cosinus

El teorema de Pitàgores relaciona els tres costats d'un triangle **rectangle**. Què passa si l'angle $\alpha$ no és recte?

<div class="trig-fig" data-fig="pitagores" markdown="1"></div>

Si tanquem l'angle, el costat oposat s'escurça, i si l'obrim, s'allarga. El teorema del cosinus diu exactament **quant**.

!!! tip "Teorema del cosinus"
    En qualsevol triangle:

    $$
    \begin{aligned}
    a^2&=b^2+c^2-2bc\cos\alpha\\
    b^2&=a^2+c^2-2ac\cos\beta\\
    c^2&=a^2+b^2-2ab\cos\gamma
    \end{aligned}
    $$

    És a dir: el quadrat d'un costat és la suma dels quadrats dels altres dos, **menys** el doble del seu producte pel cosinus de l'angle que formen.

El terme $-2bc\cos\alpha$ és la «correcció» del teorema de Pitàgores:

* si $\alpha=90^\circ$, $\cos\alpha=0$ i recuperem $a^2=b^2+c^2$;
* si $\alpha$ és agut, $\cos\alpha>0$ i el costat $a$ és més curt;
* si $\alpha$ és obtús, $\cos\alpha<0$, el terme es fa positiu i el costat $a$ és més llarg.

??? note "Demostració"
    Tracem l'altura $h$ des de $C$, que divideix el costat $c$ en dos trossos, $x$ i $c-x$:

    <div class="trig-fig" data-fig="altura" markdown="1"></div>

    En el triangle rectangle $AHC$ tenim $x=b\cos\alpha$ i $h^2=b^2-x^2$. En el triangle rectangle $BHC$, pel teorema de Pitàgores:

    $$
    \begin{aligned}
    a^2&=h^2+(c-x)^2\\
    &=b^2-x^2+c^2-2cx+x^2\\
    &=b^2+c^2-2cx\\
    &=b^2+c^2-2bc\cos\alpha.
    \end{aligned}
    $$

    Si $\alpha$ és obtús, el peu de l'altura cau fora del costat $c$, però el resultat és el mateix.

El teorema relaciona els **tres costats i un angle**. El fem servir en dues situacions:

| Dades | Incògnita |
|:--|:--|
| Dos costats i l'angle que formen | El tercer costat |
| Els tres costats | Qualsevol angle |

Per trobar un angle, aïllem el cosinus:

$$\cos\alpha=\frac{b^2+c^2-a^2}{2bc}.$$

!!! example "**Exemple 4:** dos costats i l'angle que formen"
    Resol el triangle amb $b=7$ cm, $c=10$ cm i $\alpha=60^\circ$.

    * El costat $a$: $a^2=7^2+10^2-2\cdot7\cdot10\cdot\cos60^\circ=149-70=79$, d'on $a=\sqrt{79}\approx8{,}89$ cm.
    * L'angle $\beta$, oposat al costat més curt (segur que és agut), amb el teorema del sinus:

        $$
        \begin{gathered}
        \sin\beta=\frac{7\sin60^\circ}{\sqrt{79}}\approx0{,}6820\\[5pt]
        \Longrightarrow\ \beta\approx43{,}00^\circ.
        \end{gathered}
        $$

    * L'angle $\gamma$: $\gamma=180^\circ-60^\circ-43{,}00^\circ=77{,}00^\circ$.

!!! example "**Exemple 5:** els tres costats"
    Troba els angles del triangle de costats $a=5$ cm, $b=6$ cm i $c=7$ cm.

    $$
    \begin{aligned}
    \cos\alpha&=\frac{6^2+7^2-5^2}{2\cdot6\cdot7}=\frac{60}{84} &&\Longrightarrow\quad\alpha\approx44{,}42^\circ\\[4pt]
    \cos\beta&=\frac{5^2+7^2-6^2}{2\cdot5\cdot7}=\frac{38}{70} &&\Longrightarrow\quad\beta\approx57{,}12^\circ
    \end{aligned}
    $$

    I el tercer angle és $\gamma=180^\circ-44{,}42^\circ-57{,}12^\circ=78{,}46^\circ$.

!!! note "El cosinus no és ambigu"
    Entre $0^\circ$ i $180^\circ$ **només hi ha un angle** amb un cosinus donat: si el cosinus és positiu, l'angle és agut, i si és negatiu, és obtús. Per això, quan busquem un angle amb el teorema del cosinus, la calculadora dona directament la solució i no cal estudiar cap cas.

## Quin teorema faig servir?

Per determinar un triangle calen tres dades. Segons quines siguin:

| Coneixem… | Primer pas | Solucions |
|:--|:--|:--:|
| Dos angles i un costat | Tercer angle ($180^\circ$) i **teorema del sinus** | $1$ |
| Dos costats i l'angle que formen | **Teorema del cosinus** per al tercer costat | $1$ |
| Els tres costats | **Teorema del cosinus** per a un angle | $1$ (o cap) |
| Dos costats i l'angle oposat a un d'ells | **Teorema del sinus** per a un angle (cas ambigu) | $0$, $1$ o $2$ |

!!! note "Quan no hi ha triangle?"
    Amb tres costats només hi ha triangle si el més llarg és **més curt que la suma dels altres dos**. Si no és així, en aplicar el teorema del cosinus obtenim un cosinus fora de l'interval $[-1,1]$.

## Àrea d'un triangle

Per calcular l'àrea ens cal una altura. Però ja sabem que l'altura sobre el costat $c$ és $h=b\sin\alpha$, de manera que

$$S=\frac{c\cdot h}{2}=\frac{c\cdot b\sin\alpha}{2}.$$

!!! tip "Àrea d'un triangle"
    L'àrea d'un triangle és la meitat del producte de dos costats pel sinus de l'angle que formen:

    $$S=\frac12\,bc\sin\alpha=\frac12\,ac\sin\beta=\frac12\,ab\sin\gamma.$$

    Si coneixem els tres costats, també podem fer servir la **fórmula d'Heró**, on $p=\dfrac{a+b+c}{2}$ és el semiperímetre:

    $$S=\sqrt{p(p-a)(p-b)(p-c)}.$$

!!! example "**Exemple 6:** àrees"
    * El triangle de l'exemple 4 ($b=7$, $c=10$, $\alpha=60^\circ$) té àrea $S=\dfrac12\cdot7\cdot10\cdot\sin60^\circ=\dfrac{35\sqrt3}{2}\approx30{,}31$ cm².
    * El triangle de l'exemple 5 ($a=5$, $b=6$, $c=7$) té semiperímetre $p=9$ i àrea $S=\sqrt{9\cdot4\cdot3\cdot2}=\sqrt{216}=6\sqrt6\approx14{,}70$ cm².

## Un problema per acabar

!!! example "**Exemple 7:** distància entre dos punts inaccessibles"
    Volem saber la distància entre dos punts $A$ i $B$ situats a banda i banda d'un llac. Des d'un punt $C$ mesurem les distàncies $\overline{CA}=420$ m i $\overline{CB}=350$ m, i l'angle $\widehat{ACB}=65^\circ$.

    Coneixem dos costats i l'angle que formen: apliquem el **teorema del cosinus**.

    $$
    \begin{gathered}
    \overline{AB}^{\,2}=420^2+350^2-2\cdot420\cdot350\cdot\cos65^\circ\\[5pt]
    \approx174\,650\\[5pt]
    \Longrightarrow\ \overline{AB}\approx417{,}9\ \text{m}.
    \end{gathered}
    $$
