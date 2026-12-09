# Problemes

Exercicis 57–75. Intenta resoldre cada problema abans de desplegar-ne la solució pas a pas.

> En tots els problemes, el primer pas és fer un **dibuix** amb les dades i decidir quins triangles hi apareixen. Els primers es resolen amb triangles rectangles; a partir del 65 calen els teoremes del sinus i del cosinus.

### Exercici 57

Una rampa de $8$ m de longitud salva un desnivell d'$1{,}2$ m. Quin angle forma amb l'horitzontal? Quin és el seu pendent, en tant per cent?

??? note "Mostra la solució"

    La rampa és la hipotenusa d'un triangle rectangle i el desnivell, el catet oposat a l'angle d'inclinació $\alpha$:

    $$\sin\alpha=\frac{1{,}2}{8}=0{,}15\ \Longrightarrow\ \alpha\approx8{,}63^\circ.$$

    El pendent és el quocient entre el desnivell i l'avanç horitzontal, és a dir, la tangent de l'angle:

    $$\tan8{,}63^\circ\approx0{,}1517.$$

    **Resposta:** l'angle és de $8{,}63^\circ$ i el pendent, del $15{,}2\,\%$.

### Exercici 58

Un estel està subjecte amb un fil de $60$ m, ben tibat, que forma un angle de $52^\circ$ amb el terra. A quina altura vola?

??? note "Mostra la solució"

    El fil és la hipotenusa i l'altura, el catet oposat a l'angle de $52^\circ$:

    $$h=60\sin52^\circ\approx47{,}28\ \text{m}.$$

    **Resposta:** vola a uns $47{,}3$ m.

### Exercici 59

Un arbre de $12$ m fa una ombra de $7$ m. Quin angle formen els raigs del Sol amb el terra en aquell moment?

??? note "Mostra la solució"

    L'arbre i l'ombra són els catets d'un triangle rectangle. Respecte de l'angle $\alpha$ dels raigs amb el terra, l'arbre és el catet oposat i l'ombra, el contigu:

    $$\tan\alpha=\frac{12}{7}\ \Longrightarrow\ \alpha=\arctan\frac{12}{7}\approx59{,}74^\circ.$$

    **Resposta:** uns $59{,}7^\circ$.

### Exercici 60

Resol aquestes dues qüestions sobre circumferències:

- **a)** En una circumferència de $12$ cm de radi tracem una corda de $20$ cm. Quin angle central li correspon?
- **b)** Des d'un punt $P$ exterior a una circumferència tracem les dues tangents, que formen un angle de $40^\circ$. Si la distància de $P$ al centre és de $15$ cm, quin és el radi?

??? note "Mostra la solució"

    **a)** Els dos radis i la corda formen un triangle isòsceles. L'altura des del centre el divideix en dos triangles rectangles d'hipotenusa $12$ i catet oposat $10$ (mitja corda). Si l'angle central és $2\theta$:

    $$\sin\theta=\frac{10}{12}\ \Longrightarrow\ \theta\approx56{,}44^\circ\ \Longrightarrow\ 2\theta\approx112{,}89^\circ.$$

    **b)** El radi és perpendicular a la tangent en el punt de contacte. El centre $O$, el punt $P$ i el punt de contacte formen un triangle rectangle d'hipotenusa $\overline{OP}=15$, amb un angle a $P$ de $20^\circ$ (la recta $OP$ és la bisectriu de l'angle de les tangents). El radi és el catet oposat:

    $$r=15\sin20^\circ\approx5{,}13\ \text{cm}.$$

### Exercici 61

Un far de $20$ m d'altura és dalt d'un promontori. Des d'un vaixell es veu el peu del far sota un angle de $15^\circ$ i el punt més alt sota un angle de $40^\circ$. Calcula l'altura del promontori.

??? note "Mostra la solució"

    Anomenem $h$ l'altura del promontori i $d$ la distància horitzontal del vaixell al promontori. Hi ha dos triangles rectangles amb el catet $d$ en comú:

    $$
    \begin{gathered}
    \begin{cases}
        \tan15^\circ=\dfrac{h}{d}\\[8pt]
        \tan40^\circ=\dfrac{h+20}{d}
        \end{cases}\\[6pt]
    \Longrightarrow\ \begin{cases}
        h=d\tan15^\circ\\[4pt]
        h+20=d\tan40^\circ
        \end{cases}
    \end{gathered}
    $$

    Restem les dues equacions:

    $$
    \begin{gathered}
    20=d(\tan40^\circ-\tan15^\circ)\\[5pt]
    \Longrightarrow\ d=\frac{20}{\tan40^\circ-\tan15^\circ}\approx35{,}02\ \text{m}.
    \end{gathered}
    $$

    $$h=d\tan15^\circ\approx35{,}02\cdot0{,}2679\approx9{,}38\ \text{m}$$

    **Resposta:** el promontori fa uns $9{,}4$ m.

### Exercici 62

Una antena està subjecta a terra amb dos cables, un a cada banda, que formen amb el terra angles de $36^\circ$ i $48^\circ$. Els punts de subjecció estan alineats amb el peu de l'antena i disten $90$ m entre si. Calcula l'altura de l'antena.

??? note "Mostra la solució"

    Anomenem $h$ l'altura i $x$, $y$ les distàncies del peu a cada punt de subjecció, amb $x+y=90$. En cada triangle rectangle, l'altura és el catet oposat a l'angle:

    $$
    \begin{gathered}
    \tan36^\circ=\frac hx\ \Rightarrow\ x=\frac{h}{\tan36^\circ},\\[6pt]
    \tan48^\circ=\frac hy\ \Rightarrow\ y=\frac{h}{\tan48^\circ}.
    \end{gathered}
    $$

    Substituïm a $x+y=90$:

    $$
    \begin{gathered}
    h\left(\frac{1}{\tan36^\circ}+\frac{1}{\tan48^\circ}\right)=90\\[5pt]
    \Longrightarrow\ h=\frac{90}{1{,}3764+0{,}9004}\approx39{,}53\ \text{m}.
    \end{gathered}
    $$

    **Resposta:** l'antena fa uns $39{,}5$ m.

### Exercici 63

Des de la terrassa d'un edifici de $150$ m d'altura veiem, a l'altra banda del carrer, un edifici més baix. El punt més alt d'aquest edifici es veu sota un angle de depressió de $30^\circ$ (mesurat des de l'horitzontal cap avall), i el seu peu, sota un angle de depressió de $50^\circ$. Calcula l'amplada del carrer i l'altura de l'edifici més baix.

??? note "Mostra la solució"

    Sigui $w$ l'amplada del carrer. La visual al peu de l'altre edifici baixa $150$ m mentre avança $w$ horitzontalment:

    $$\tan50^\circ=\frac{150}{w}\ \Longrightarrow\ w=\frac{150}{\tan50^\circ}\approx125{,}86\ \text{m}.$$

    La visual al punt més alt baixa una distància $d$ mentre avança els mateixos $w$:

    $$
    \begin{gathered}
    \tan30^\circ=\frac{d}{w}\\[5pt]
    \Longrightarrow\ d=125{,}86\cdot\tan30^\circ\approx72{,}67\ \text{m}.
    \end{gathered}
    $$

    L'altura de l'edifici baix és $150-72{,}67=77{,}33$ m.

    **Resposta:** el carrer fa uns $125{,}9$ m d'amplada i l'edifici baix, uns $77{,}3$ m.

### Exercici 64

Des d'un punt $P$ observem un avió que s'acosta sota un angle de $30^\circ$. Quinze segons després, l'angle és de $55^\circ$. Si l'avió vola horitzontalment a $3000$ m d'altura, quina és la seva velocitat?

??? note "Mostra la solució"

    Calculem la distància horitzontal de $P$ a l'avió en cada moment. En tots dos triangles rectangles, l'altura de $3000$ m és el catet oposat:

    $$
    \begin{gathered}
    x_1=\frac{3000}{\tan30^\circ}\approx5196{,}2\ \text{m},\\[6pt]
    x_2=\frac{3000}{\tan55^\circ}\approx2100{,}6\ \text{m}.
    \end{gathered}
    $$

    En $15$ s l'avió ha recorregut $5196{,}2-2100{,}6=3095{,}6$ m:

    $$
    \begin{aligned}
    v &=\frac{3095{,}6}{15}\approx206{,}4\ \text{m/s}\\
    &=206{,}4\cdot3{,}6\approx743\ \text{km/h}.
    \end{aligned}
    $$

    **Resposta:** uns $743$ km/h.

### Exercici 65

Per construir un túnel entre dos punts $A$ i $C$ situats a banda i banda d'una muntanya, fixem un punt $B$ des del qual es veuen tots dos i mesurem $\overline{BA}=280$ m, $\overline{BC}=320$ m i l'angle $\widehat{ABC}=72^\circ$. Calcula la longitud del túnel i els angles $\widehat{A}$ i $\widehat{C}$ que en donen la direcció.

??? note "Mostra la solució"

    Coneixem dos costats i l'angle que formen: **teorema del cosinus**.

    $$
    \begin{gathered}
    \overline{AC}^{\,2}=280^2+320^2-2\cdot280\cdot320\cdot\cos72^\circ\\[5pt]
    \approx125\,424\\[5pt]
    \Longrightarrow\ \overline{AC}\approx354{,}15\ \text{m}.
    \end{gathered}
    $$

    El costat més llarg és $\overline{AC}$, de manera que els angles a $A$ i a $C$ són aguts. Trobem l'angle a $A$ (oposat a $\overline{BC}$) amb el **teorema del sinus**:

    $$
    \begin{gathered}
    \frac{320}{\sin\widehat A}=\frac{354{,}15}{\sin72^\circ}\\[5pt]
    \Longrightarrow\ \sin\widehat A=\frac{320\sin72^\circ}{354{,}15}\approx0{,}8593\\[5pt]
    \Longrightarrow\ \widehat A\approx59{,}24^\circ.
    \end{gathered}
    $$

    $$\widehat C=180^\circ-72^\circ-59{,}24^\circ=48{,}76^\circ$$

    **Resposta:** el túnel farà uns $354$ m; $\widehat A\approx59{,}2^\circ$ i $\widehat C\approx48{,}8^\circ$.

### Exercici 66

Dos vaixells surten alhora del mateix port amb rumbs que formen un angle de $40^\circ$. L'un navega a $12$ km/h i l'altre a $15$ km/h. A quina distància són l'un de l'altre al cap de dues hores?

??? note "Mostra la solució"

    En dues hores han recorregut $24$ km i $30$ km. El port i els dos vaixells formen un triangle del qual coneixem dos costats i l'angle que formen: **teorema del cosinus**.

    $$
    \begin{gathered}
    d^2=24^2+30^2-2\cdot24\cdot30\cdot\cos40^\circ\approx372{,}90\\[5pt]
    \Longrightarrow\ d\approx19{,}31\ \text{km}.
    \end{gathered}
    $$

    **Resposta:** uns $19{,}3$ km.

### Exercici 67

Dues forces de $18$ N i $30$ N actuen sobre el mateix punt i formen un angle de $45^\circ$. Calcula la intensitat de la resultant i l'angle que forma amb cadascuna de les forces.

??? note "Mostra la solució"

    La resultant és la diagonal del paral·lelogram que formen les dues forces. Aquesta diagonal, juntament amb les dues forces (posades l'una a continuació de l'altra), forma un triangle de costats $18$ i $30$, amb un angle entre ells de $180^\circ-45^\circ=135^\circ$.

    Pel **teorema del cosinus**:

    $$
    \begin{gathered}
    R^2=18^2+30^2-2\cdot18\cdot30\cdot\cos135^\circ\\[5pt]
    \approx324+900+763{,}68=1987{,}68\\[5pt]
    \Longrightarrow\ R\approx44{,}58\ \text{N}.
    \end{gathered}
    $$

    L'angle $\theta$ que forma la resultant amb la força de $18$ N és l'oposat al costat de $30$. Pel **teorema del sinus**:

    $$\sin\theta=\frac{30\sin135^\circ}{44{,}58}\approx0{,}4758\ \Longrightarrow\ \theta\approx28{,}41^\circ.$$

    L'angle amb la força de $30$ N és $45^\circ-28{,}41^\circ=16{,}59^\circ$.

    **Resposta:** la resultant és de $44{,}6$ N i forma $28{,}4^\circ$ amb la força de $18$ N i $16{,}6^\circ$ amb la de $30$ N.

### Exercici 68

Per calcular l'àrea d'una parcel·la en forma de quadrilàter $ABCD$, n'hem mesurat els costats, $\overline{AB}=102$ m, $\overline{BC}=119$ m, $\overline{CD}=87$ m i $\overline{DA}=98$ m, i l'angle $\widehat A=70^\circ$. Quina àrea té?

??? note "Mostra la solució"

    La diagonal $\overline{BD}$ divideix la parcel·la en dos triangles.

    **Triangle $ABD$.** Coneixem dos costats i l'angle que formen:

    $$S_1=\frac12\cdot102\cdot98\cdot\sin70^\circ\approx4696{,}58\ \text{m}^2.$$

    Ens cal la diagonal per al segon triangle. Pel teorema del cosinus:

    $$
    \begin{aligned}
    \overline{BD} &=\sqrt{102^2+98^2-2\cdot102\cdot98\cdot\cos70^\circ}\\
    &\approx114{,}76\ \text{m}.
    \end{aligned}
    $$

    **Triangle $BCD$.** Ara en coneixem els tres costats ($114{,}76$, $119$ i $87$): fórmula d'Heró, amb semiperímetre $p=\dfrac{114{,}76+119+87}{2}=160{,}38$.

    $$S_2=\sqrt{160{,}38\cdot45{,}62\cdot41{,}38\cdot73{,}38}\approx4713{,}48\ \text{m}^2$$

    **Resposta:** $S=S_1+S_2\approx9410$ m².

### Exercici 69

Des de dos punts $A$ i $B$ d'una vora d'un riu, separats $100$ m, veiem dos arbres $C$ i $D$ a l'altra vora. Hem mesurat els angles $\widehat{CAB}=82^\circ$, $\widehat{CBA}=25^\circ$, $\widehat{DAB}=40^\circ$ i $\widehat{DBA}=32^\circ$. Calcula la distància entre els dos arbres.

??? note "Mostra la solució"

    Resolem el problema en tres triangles.

    **Triangle $ABC$.** Angles: $82^\circ$, $25^\circ$ i $\widehat C=180^\circ-82^\circ-25^\circ=73^\circ$. Pel teorema del sinus:

    $$
    \begin{gathered}
    \frac{\overline{AC}}{\sin25^\circ}=\frac{100}{\sin73^\circ}\\[5pt]
    \Longrightarrow\ \overline{AC}=\frac{100\sin25^\circ}{\sin73^\circ}\approx44{,}19\ \text{m}.
    \end{gathered}
    $$

    **Triangle $ABD$.** Angles: $40^\circ$, $32^\circ$ i $\widehat D=180^\circ-40^\circ-32^\circ=108^\circ$. Pel teorema del sinus:

    $$\overline{AD}=\frac{100\sin32^\circ}{\sin108^\circ}\approx55{,}72\ \text{m}.$$

    **Triangle $ACD$.** Coneixem $\overline{AC}$, $\overline{AD}$ i l'angle que formen, $\widehat{CAD}=82^\circ-40^\circ=42^\circ$. Pel teorema del cosinus:

    $$
    \begin{aligned}
    \overline{CD}^{\,2}&=44{,}19^2+55{,}72^2\\
    &\quad-2\cdot44{,}19\cdot55{,}72\cdot\cos42^\circ\\
    &\approx1397{,}8
    \end{aligned}
    $$

    D'aquí, $\overline{CD}\approx37{,}39$ m.

    **Resposta:** els arbres estan separats uns $37{,}4$ m.

### Exercici 70

Volem mesurar l'altura d'una antena el peu de la qual és inaccessible. Ens situem en un punt $P$, exactament a l'oest de l'antena, i en veiem el punt més alt sota un angle de $60^\circ$. Caminem $25$ m cap al sud i, des del punt $Q$, l'angle és de $30^\circ$. Troba l'altura de l'antena.

??? note "Mostra la solució"

    Aquí els dos punts d'observació **no** estan alineats amb l'antena. Anomenem $A$ el peu de l'antena i $h$ la seva altura. Expressem les distàncies $\overline{PA}$ i $\overline{QA}$ en funció de $h$, amb els dos triangles rectangles verticals:

    $$
    \begin{gathered}
    \tan60^\circ=\frac{h}{\overline{PA}}\ \Rightarrow\ \overline{PA}=\frac{h}{\sqrt3},\\[6pt]
    \tan30^\circ=\frac{h}{\overline{QA}}\ \Rightarrow\ \overline{QA}=\frac{h}{\sqrt3/3}=h\sqrt3.
    \end{gathered}
    $$

    A terra, el triangle $APQ$ és rectangle a $P$ (hem caminat cap al sud des d'un punt situat a l'oest de l'antena). Pel teorema de Pitàgores:

    $$
    \begin{gathered}
    \overline{QA}^{\,2}=\overline{PA}^{\,2}+25^2\\[5pt]
    \Longrightarrow\ 3h^2=\frac{h^2}{3}+625\\[5pt]
    \Longrightarrow\ \frac{8h^2}{3}=625\\[5pt]
    \Longrightarrow\ h^2=234{,}375.
    \end{gathered}
    $$

    **Resposta:** $h\approx15{,}31$ m.

### Exercici 71

Els costats d'un triangle $ABC$ són $a=10$ cm, $b=14$ cm i $c=7$ cm. Troba la longitud de la mitjana que surt del vèrtex $B$ (el segment que uneix $B$ amb el punt mitjà del costat oposat).

??? note "Mostra la solució"

    Sigui $M$ el punt mitjà del costat $b=\overline{AC}$: $\overline{AM}=7$ cm. En el triangle $ABM$ coneixem dos costats, $\overline{AB}=c=7$ i $\overline{AM}=7$, i ens cal l'angle que formen, que és l'angle $\alpha$ del triangle gran.

    El trobem al triangle $ABC$, amb el teorema del cosinus:

    $$\cos\alpha=\frac{b^2+c^2-a^2}{2bc}=\frac{196+49-100}{2\cdot14\cdot7}=\frac{145}{196}.$$

    No cal calcular l'angle: en tenim prou amb el cosinus. Al triangle $ABM$, un altre cop pel teorema del cosinus:

    $$
    \begin{gathered}
    \overline{BM}^{\,2}=7^2+7^2-2\cdot7\cdot7\cdot\frac{145}{196}\\[5pt]
    =98-72{,}5=25{,}5\\[5pt]
    \Longrightarrow\ \overline{BM}=\sqrt{25{,}5}\approx5{,}05\ \text{cm}.
    \end{gathered}
    $$

    **Resposta:** la mitjana fa uns $5{,}05$ cm.

### Exercici 72

Una parcel·la té forma de triangle $ABC$. Dos dels costats fan $\overline{AB}=80$ m i $\overline{AC}=65$ m, i formen un angle de $72^\circ$. Fes-ne un dibuix i respon:

- **a)** Quants metres de tanca calen per envoltar-la?
- **b)** Quina àrea té?
- **c)** Volem obrir un camí recte des de $C$ fins a la tanca $AB$, perpendicular a aquesta tanca. Quina longitud tindrà el camí? A quina distància del vèrtex $A$ arribarà?

??? note "Mostra la solució"

    <div class="trig-fig" data-fig="parcela" markdown="1"></div>

    **a)** Ens falta el costat $a=\overline{BC}$, oposat a l'angle de $72^\circ$. Pel teorema del cosinus:

    $$
    \begin{gathered}
    a^2=80^2+65^2-2\cdot80\cdot65\cdot\cos72^\circ\approx7411{,}2\\[5pt]
    \Longrightarrow\ a\approx86{,}09\ \text{m}.
    \end{gathered}
    $$

    Calen $80+65+86{,}09\approx231{,}09$ m de tanca.

    **b)** Coneixem dos costats i l'angle que formen:

    $$\text{Àrea}=\frac12\cdot80\cdot65\cdot\sin72^\circ\approx2472{,}75\ \text{m}^2.$$

    **c)** El camí és l'altura $h=\overline{CH}$. En el triangle rectangle $AHC$, la hipotenusa és $\overline{AC}=65$ m:

    $$
    \begin{gathered}
    h=65\sin72^\circ\approx61{,}82\ \text{m},\\[6pt]
    x=\overline{AH}=65\cos72^\circ\approx20{,}09\ \text{m}.
    \end{gathered}
    $$

    El camí fa $61{,}82$ m i arriba a la tanca a $20{,}09$ m d'$A$. Comprovació: $\tfrac12\cdot80\cdot61{,}82\approx2472{,}8\ \text{m}^2$, la mateixa àrea que a l'apartat **b)**.

### Exercici 73

La figura mostra la secció d'una teulada a dues aigües. Els cabirons fan $6$ m i $8$ m, i la base, $12$ m.

<div class="trig-fig" data-fig="teulada" markdown="1"></div>

- **a)** Quin angle forma cada vessant amb l'horitzontal?
- **b)** A quina altura $h$ és el carener $C$ respecte de la base?
- **c)** Quina superfície té el frontal triangular?

??? note "Mostra la solució"

    **a)** Coneixem els tres costats: fem servir el teorema del cosinus per a cada angle.

    $$
    \begin{gathered}
    \cos\alpha=\frac{6^2+12^2-8^2}{2\cdot6\cdot12}=\frac{116}{144}\approx0{,}8056\\[5pt]
    \Longrightarrow\ \alpha\approx36{,}34^\circ
    \end{gathered}
    $$

    $$
    \begin{gathered}
    \cos\beta=\frac{8^2+12^2-6^2}{2\cdot8\cdot12}=\frac{172}{192}\approx0{,}8958\\[5pt]
    \Longrightarrow\ \beta\approx26{,}38^\circ
    \end{gathered}
    $$

    El vessant curt forma $36{,}34^\circ$ amb l'horitzontal i el llarg, $26{,}38^\circ$. L'angle del carener és $180^\circ-36{,}34^\circ-26{,}38^\circ=117{,}28^\circ$.

    **b)** L'altura és el catet oposat a $\alpha$ en el triangle rectangle de l'esquerra:

    $$h=6\sin36{,}34^\circ\approx3{,}56\ \text{m}.$$

    Comprovació amb el triangle de la dreta: $8\sin26{,}38^\circ\approx3{,}56$ m.

    **c)** $\text{Àrea}=\dfrac{12\cdot3{,}56}{2}\approx21{,}33\ \text{m}^2.$

### Exercici 74

Un jugador de futbol és a $20$ m d'un pal de la porteria i a $24$ m de l'altre. La porteria fa $7{,}32$ m d'amplada. Fes-ne un dibuix i respon:

- **a)** Sota quin angle veu el jugador la porteria (angle de tir)?
- **b)** A quina distància és de la línia de gol?
- **c)** És situat davant de la porteria o desplaçat cap a un costat? Quant?

??? note "Mostra la solució"

    Anomenem $P$ el jugador, $A$ el pal més proper ($\overline{PA}=20$ m) i $B$ el més llunyà ($\overline{PB}=24$ m).

    **a)** Coneixem els tres costats del triangle $PAB$. Pel teorema del cosinus:

    $$
    \begin{gathered}
    \cos\widehat{P}=\frac{20^2+24^2-7{,}32^2}{2\cdot20\cdot24}\approx\frac{922{,}42}{960}\approx0{,}9609\\[5pt]
    \Longrightarrow\ \widehat{P}\approx16{,}09^\circ.
    \end{gathered}
    $$

    **b)** Per trobar la distància a la línia de gol necessitem un altre angle. Calculem el del pal $A$:

    $$
    \begin{gathered}
    \cos\widehat{A}=\frac{20^2+7{,}32^2-24^2}{2\cdot20\cdot7{,}32}\approx\frac{-122{,}42}{292{,}8}\approx-0{,}4181\\[5pt]
    \Longrightarrow\ \widehat{A}\approx114{,}71^\circ.
    \end{gathered}
    $$

    Com que l'angle és obtús, la perpendicular des de $P$ a la línia de gol cau **fora** de la porteria, més enllà del pal $A$:

    <div class="trig-fig" data-fig="porteria" markdown="1"></div>

    En el triangle rectangle $PHA$, l'angle en $A$ és $180^\circ-114{,}71^\circ=65{,}29^\circ$ i la hipotenusa és $\overline{PA}=20$ m:

    $$d=20\sin65{,}29^\circ\approx18{,}17\ \text{m}.$$

    **c)** El jugador està desplaçat cap a un costat. La distància $x=\overline{AH}$ ens diu quant queda per fora del pal:

    $$x=20\cos65{,}29^\circ\approx8{,}36\ \text{m}.$$

    És a $18{,}17$ m de la línia de gol i $8{,}36$ m per fora del pal: per això veu la porteria sota un angle tan petit.

### Exercici 75

Un pal vertical està clavat a la vora d'una carretera que fa pujada amb una inclinació de $12^\circ$. Quan el sol té una elevació de $50^\circ$, l'ombra del pal cau pendent avall i fa $6$ m.

<div class="trig-fig" data-fig="pal-pendent" markdown="1"></div>

- **a)** Quina altura $h$ té el pal?
- **b)** Quina distància hi ha del capdamunt del pal a l'extrem de l'ombra?

??? note "Mostra la solució"

    El triangle $SBT$ no és rectangle. Primer n'hem de trobar els angles a partir del dibuix:

    <div class="trig-fig" data-fig="pal-pendent" data-sol="1" markdown="1"></div>

    * En $S$: el raig forma $50^\circ$ amb l'horitzontal i la carretera, $12^\circ$. Entre tots dos hi ha $50^\circ-12^\circ=38^\circ$.
    * En $B$: el pal és perpendicular a l'horitzontal, i la carretera baixa $12^\circ$ per sota de l'horitzontal. L'angle és $90^\circ+12^\circ=102^\circ$.
    * En $T$: $180^\circ-38^\circ-102^\circ=40^\circ$.

    **a)** L'altura $h$ és oposada a l'angle de $38^\circ$, i el costat de $6$ m és oposat a l'angle de $40^\circ$. Pel teorema del sinus:

    $$
    \begin{gathered}
    \frac{h}{\sin38^\circ}=\frac{6}{\sin40^\circ}\\[5pt]
    \Longrightarrow\ h=\frac{6\sin38^\circ}{\sin40^\circ}\approx5{,}75\ \text{m}.
    \end{gathered}
    $$

    **b)** La distància $\overline{ST}$ és oposada a l'angle de $102^\circ$:

    $$\overline{ST}=\frac{6\sin102^\circ}{\sin40^\circ}\approx9{,}13\ \text{m}.$$
