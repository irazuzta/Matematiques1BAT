# Resolució de triangles rectangles

**Resoldre un triangle** vol dir trobar la mesura de tots els seus costats i de tots els seus angles a partir d'algunes dades. Un triangle té sis elements (tres costats i tres angles), i en general en calen **tres** per determinar-lo, un dels quals ha de ser un costat.

!!! note "Per què cal conèixer almenys un costat?"
    Si només coneixem els tres angles, sabem la **forma** del triangle però no la seva **mida**: hi ha infinits triangles semblants amb els mateixos angles.

## Notació

Farem servir sempre la mateixa notació: els **vèrtexs** amb majúscules ($A$, $B$, $C$), el **costat** oposat a cada vèrtex amb la mateixa lletra en minúscula ($a$, $b$, $c$), i els **angles** amb les lletres gregues corresponents ($\alpha$ a $A$, $\beta$ a $B$, $\gamma$ a $C$).

En un triangle rectangle situem l'angle recte a $A$, de manera que $\alpha=90^\circ$, la hipotenusa és $a$ i els catets són $b$ i $c$.

<div class="trig-fig" data-fig="triangle-rect-abc" markdown="1"></div>

## Les eines

En un triangle rectangle ja coneixem un angle, el recte. Per tant, n'hi ha prou amb **dues dades més** (i almenys una ha de ser un costat). Disposem de tres eines:

!!! tip "Eines per resoldre un triangle rectangle"
    1. **Els angles aguts són complementaris:** $\beta+\gamma=90^\circ$.
    2. **Teorema de Pitàgores:** $a^2=b^2+c^2$.
    3. **Raons trigonomètriques:**

        $$\sin\beta=\frac ba,\qquad\cos\beta=\frac ca,\qquad\tan\beta=\frac bc.$$

Segons les dades que tinguem, triem la raó que relaciona **les dues dades i una incògnita**:

| Dades | Com trobem la resta |
|:--|:--|
| La hipotenusa i un angle agut ($a$, $\beta$) | $b=a\sin\beta$, $\ c=a\cos\beta$, $\ \gamma=90^\circ-\beta$ |
| Un catet i un angle agut ($b$, $\beta$) | $a=\dfrac{b}{\sin\beta}$, $\ c=\dfrac{b}{\tan\beta}$, $\ \gamma=90^\circ-\beta$ |
| La hipotenusa i un catet ($a$, $b$) | $\sin\beta=\dfrac ba$, $\ \gamma=90^\circ-\beta$, $\ c=\sqrt{a^2-b^2}$ |
| Els dos catets ($b$, $c$) | $\tan\beta=\dfrac bc$, $\ \gamma=90^\circ-\beta$, $\ a=\sqrt{b^2+c^2}$ |

!!! example "**Exemple 1:** coneixem la hipotenusa i un angle"
    Resol el triangle rectangle amb $a=12$ cm i $\beta=35^\circ$.

    * L'altre angle agut: $\gamma=90^\circ-35^\circ=55^\circ$.
    * El catet oposat a $\beta$: $\sin35^\circ=\dfrac{b}{12}\ \Rightarrow\ b=12\sin35^\circ\approx6{,}88$ cm.
    * El catet contigu a $\beta$: $\cos35^\circ=\dfrac{c}{12}\ \Rightarrow\ c=12\cos35^\circ\approx9{,}83$ cm.

    **Comprovació:** $6{,}88^2+9{,}83^2\approx143{,}96\approx12^2$.

!!! example "**Exemple 2:** coneixem els dos catets"
    Resol el triangle rectangle amb $b=5$ cm i $c=12$ cm.

    * La hipotenusa: $a=\sqrt{5^2+12^2}=\sqrt{169}=13$ cm.
    * L'angle $\beta$: $\tan\beta=\dfrac{5}{12}\ \Rightarrow\ \beta=\arctan\dfrac{5}{12}\approx22{,}62^\circ$.
    * L'angle $\gamma$: $\gamma=90^\circ-22{,}62^\circ=67{,}38^\circ$.

!!! tip "Consell: treballa amb les dades originals"
    Sempre que puguis, calcula cada incògnita a partir de les **dades de l'enunciat**, i no a partir de resultats que ja has arrodonit. Així evites acumular errors. I no arrodoneixis fins al final: guarda els valors a la memòria de la calculadora.

!!! example "**Exemple 3:** una escala"
    Una escala de $3$ m està recolzada en una paret i forma un angle de $65^\circ$ amb el terra. A quina altura arriba? A quina distància de la paret n'és el peu?

    L'escala és la hipotenusa d'un triangle rectangle. L'altura és el catet oposat a l'angle de $65^\circ$, i la distància a la paret, el catet contigu:

    $$
    \begin{gathered}
    h=3\sin65^\circ\approx2{,}72\ \text{m},\\[6pt]
    d=3\cos65^\circ\approx1{,}27\ \text{m}.
    \end{gathered}
    $$

## Dos resultats útils

En molts problemes apareixen les mateixes dues situacions. Val la pena tenir-les presents.

!!! tip "Projecció d'un segment i altura d'un triangle"
    * La **projecció** d'un segment de longitud $\ell$ sobre una recta amb la qual forma un angle $\alpha$ mesura $\ell\cos\alpha$.
    * En un triangle, l'**altura** sobre el costat $c$ es pot calcular a partir del costat $b$ i de l'angle $\alpha$ que formen: $h=b\sin\alpha$.

    <div class="ineq-pair" markdown="1">
    <div markdown="1">
    <div class="trig-fig" data-fig="projeccio" markdown="1"></div>

    Projecció del segment: $\ell\cos\alpha$
    </div>
    <div markdown="1">
    <div class="trig-fig" data-fig="altura-b" markdown="1"></div>

    Altura sobre el costat $c$: $h=b\sin\alpha$
    </div>
    </div>

Totes dues surten d'un triangle rectangle. En el primer cas, el segment $\ell$ és la hipotenusa i la projecció és el catet contigu a $\alpha$. En el segon, el triangle $AHC$ és rectangle, amb hipotenusa $b$, i l'altura és el catet oposat a $\alpha$. A més, $\overline{AH}=b\cos\alpha$ és la projecció del costat $b$ sobre el costat $c$.

## L'estratègia de l'altura

Les raons trigonomètriques només funcionen en triangles **rectangles**. Quan el triangle no ho és, podem **traçar-hi una altura**: el triangle queda dividit en dos triangles rectangles que sí que sabem resoldre.

!!! example "**Exemple 4:** un triangle que no és rectangle"
    D'un triangle sabem que $b=8$ cm, $c=11$ cm i que l'angle que formen és $\alpha=40^\circ$. Calcula el costat $a$.

    Tracem l'altura $h$ des de $C$, que divideix el costat $c$ en dos trossos, $x=\overline{AH}$ i $c-x$:

    <div class="trig-fig" data-fig="altura" data-b="b = 8 cm" data-alpha="40°" data-c="c = 11 cm" markdown="1"></div>

    En el triangle rectangle $AHC$:

    $$
    \begin{gathered}
    h=8\sin40^\circ\approx5{,}142\ \text{cm},\\[6pt]
    x=8\cos40^\circ\approx6{,}128\ \text{cm}.
    \end{gathered}
    $$

    El peu de l'altura divideix el costat $c$ en dos trossos: $x$ i $c-x=11-6{,}128=4{,}872$ cm. En el triangle rectangle $BHC$, pel teorema de Pitàgores:

    $$
    \begin{aligned}
    a &=\sqrt{h^2+(c-x)^2}=\sqrt{5{,}142^2+4{,}872^2}\\
    &\approx7{,}08\ \text{cm}.
    \end{aligned}
    $$

!!! example "**Exemple 5:** àrea d'un hexàgon regular"
    Calcula l'àrea d'un hexàgon regular de $4$ cm de costat.

    Si unim el centre amb els vèrtexs, l'hexàgon queda dividit en $6$ triangles isòsceles iguals. L'altura de cadascun (l'**apotema** de l'hexàgon) el parteix en dos triangles rectangles, amb un angle al centre de $\dfrac{360^\circ}{12}=30^\circ$ i el catet oposat igual a mig costat, $2$ cm:

    <div class="trig-fig" data-fig="hexagon" markdown="1"></div>

    $$
    \begin{gathered}
    \tan30^\circ=\frac{2}{ap}\\[5pt]
    \Longrightarrow\ ap=\frac{2}{\tan30^\circ}=2\sqrt3\approx3{,}46\ \text{cm}.
    \end{gathered}
    $$

    L'àrea és la de $6$ triangles de base $4$ i altura $2\sqrt3$:

    $$S=6\cdot\frac{4\cdot2\sqrt3}{2}=24\sqrt3\approx41{,}57\ \text{cm}^2.$$

## Problemes de doble observació

És un dels problemes clàssics de la trigonometria: volem mesurar una altura **inaccessible** (no podem arribar al peu de la muntanya o de l'edifici) i fem **dues observacions** des de dos punts alineats amb l'objecte.

!!! example "**Exemple 6:** l'altura d'un edifici"
    Des d'un punt $P$ veiem el punt més alt d'un edifici sota un angle de $35^\circ$. Ens hi acostem $40$ m i, des del punt $Q$, el veiem sota un angle de $50^\circ$. Quina altura té l'edifici?

    <div class="trig-fig" data-fig="doble" data-a1="35°" data-a2="50°" data-d="40 m" data-obj="edifici" markdown="1"></div>

    Anomenem $h$ l'altura de l'edifici i $x$ la distància de $Q$ al peu de l'edifici. Tenim **dos triangles rectangles** que comparteixen el catet $h$. En tots dos fem servir la **tangent**, que és la raó que relaciona els dos catets:

    $$
    \begin{gathered}
    \begin{cases}
        \tan50^\circ=\dfrac{h}{x}\\[8pt]
        \tan35^\circ=\dfrac{h}{x+40}
        \end{cases}\\[6pt]
    \Longrightarrow\ \begin{cases}
        h=x\tan50^\circ\\[4pt]
        h=(x+40)\tan35^\circ
        \end{cases}
    \end{gathered}
    $$

    És un sistema de dues equacions amb dues incògnites, que resolem per **igualació**:

    $$
    \begin{aligned}
    x\tan50^\circ&=(x+40)\tan35^\circ\\
    x\tan50^\circ-x\tan35^\circ&=40\tan35^\circ\\
    x&=\frac{40\tan35^\circ}{\tan50^\circ-\tan35^\circ}\\
    &\approx56{,}98\ \text{m}
    \end{aligned}
    $$

    I l'altura és $h=x\tan50^\circ\approx56{,}98\cdot1{,}1918\approx67{,}91$ m.

!!! tip "Pas a pas: problemes amb triangles rectangles"
    1. Fes un **dibuix** amb les dades i les incògnites.
    2. Localitza-hi els **triangles rectangles** (si no n'hi ha, traça una altura).
    3. En cada triangle, tria la **raó** que relaciona les dades amb la incògnita.
    4. Resol l'equació o el sistema, i comprova que el resultat és raonable.

Aquesta estratègia sempre funciona, però és llarga. A l'apartat següent la farem servir una sola vegada, amb lletres en lloc de nombres, per obtenir dues fórmules que resolen directament **qualsevol triangle**: el teorema del sinus i el teorema del cosinus.
