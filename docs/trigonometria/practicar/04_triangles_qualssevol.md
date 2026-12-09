# Triangles qualssevol

Exercicis 26–37. Intenta resoldre cada exercici abans de desplegar-ne la solució pas a pas.

> En tots els triangles $ABC$, el costat $a$ és l'oposat a l'angle $\alpha$, $b$ a $\beta$ i $c$ a $\gamma$.

### Exercici 26

Aplica el **teorema del sinus** per resoldre els triangles següents:

- **a)** $\alpha=55^\circ$, $\beta=40^\circ$, $c=15$ m
- **b)** $\beta=105^\circ$, $b=30$ m, $a=18$ m

??? note "Mostra la solució"

    **a)** El tercer angle és $\gamma=180^\circ-55^\circ-40^\circ=85^\circ$. Ara tenim la parella completa $c$, $\gamma$:

    $$
    \begin{gathered}
    \frac{a}{\sin55^\circ}=\frac{15}{\sin85^\circ}\ \Rightarrow\ a=\frac{15\sin55^\circ}{\sin85^\circ}\approx12{,}33\ \text{m},\\[6pt]
    \frac{b}{\sin40^\circ}=\frac{15}{\sin85^\circ}\ \Rightarrow\ b=\frac{15\sin40^\circ}{\sin85^\circ}\approx9{,}68\ \text{m}.
    \end{gathered}
    $$

    **b)** Tenim la parella completa $b$, $\beta$, i busquem l'angle $\alpha$:

    $$
    \begin{gathered}
    \frac{18}{\sin\alpha}=\frac{30}{\sin105^\circ}\\[5pt]
    \Rightarrow\ \sin\alpha=\frac{18\sin105^\circ}{30}\approx0{,}5796\\[5pt]
    \Rightarrow\ \alpha\approx35{,}42^\circ.
    \end{gathered}
    $$

    L'altre angle amb el mateix sinus, $180^\circ-35{,}42^\circ=144{,}58^\circ$, no és possible, perquè sumat amb $\beta=105^\circ$ passa de $180^\circ$ (un triangle no pot tenir dos angles obtusos).

    $$
    \begin{gathered}
    \gamma=180^\circ-105^\circ-35{,}42^\circ=39{,}58^\circ,\\[6pt]
    c=\frac{30\sin39{,}58^\circ}{\sin105^\circ}\approx19{,}79\ \text{m}.
    \end{gathered}
    $$

### Exercici 27

Aplica el **teorema del cosinus** per trobar el costat que falta:

- **a)** $\alpha=48^\circ$, $b=27{,}2$ m, $c=15{,}3$ m
- **b)** $a=7$ m, $b=22$ m, $\gamma=40^\circ$

??? note "Mostra la solució"

    En tots dos casos coneixem dos costats i l'angle que formen.

    **a)** $a^2=27{,}2^2+15{,}3^2-2\cdot27{,}2\cdot15{,}3\cdot\cos48^\circ\approx739{,}84+234{,}09-556{,}93=417{,}00$

    $$a=\sqrt{417{,}00}\approx20{,}42\ \text{m}$$

    **b)** $c^2=7^2+22^2-2\cdot7\cdot22\cdot\cos40^\circ\approx49+484-235{,}94=297{,}06$

    $$c=\sqrt{297{,}06}\approx17{,}24\ \text{m}$$

### Exercici 28

Troba els angles del triangle de costats $a=11$ m, $b=28$ m i $c=35$ m.

??? note "Mostra la solució"

    Coneixem els tres costats: aïllem el cosinus de cada angle en el teorema del cosinus.

    $$
    \begin{gathered}
    \cos\alpha=\frac{b^2+c^2-a^2}{2bc}\\[5pt]
    =\frac{784+1225-121}{2\cdot28\cdot35}=\frac{1888}{1960}\approx0{,}9633\\[5pt]
    \Longrightarrow\ \alpha\approx15{,}58^\circ
    \end{gathered}
    $$

    $$
    \begin{gathered}
    \cos\beta=\frac{a^2+c^2-b^2}{2ac}\\[5pt]
    =\frac{121+1225-784}{2\cdot11\cdot35}=\frac{562}{770}\approx0{,}7299\\[5pt]
    \Longrightarrow\ \beta\approx43{,}12^\circ
    \end{gathered}
    $$

    $$\gamma=180^\circ-15{,}58^\circ-43{,}12^\circ=121{,}30^\circ$$

    L'angle $\gamma$, oposat al costat més llarg, és obtús. Si l'haguéssim calculat amb el teorema del cosinus hauríem obtingut un cosinus negatiu: $\cos\gamma=\dfrac{121+784-1225}{2\cdot11\cdot28}\approx-0{,}5195$.

### Exercici 29

Resol els triangles següents:

- **a)** $a=100$ m, $\beta=47^\circ$, $\gamma=63^\circ$
- **b)** $a=17$ cm, $b=32$ cm, $\gamma=40^\circ$
- **c)** $a=85$ cm, $c=57$ cm, $\beta=65^\circ$
- **d)** $a=23$ cm, $b=14$ cm, $c=34$ cm

??? note "Mostra la solució"

    **a)** Dos angles i un costat: teorema del sinus.

    $$
    \begin{gathered}
    \alpha=180^\circ-47^\circ-63^\circ=70^\circ,\\[6pt]
    b=\frac{100\sin47^\circ}{\sin70^\circ}\approx77{,}83\ \text{m},\\[6pt]
    c=\frac{100\sin63^\circ}{\sin70^\circ}\approx94{,}82\ \text{m}.
    \end{gathered}
    $$

    **b)** Dos costats i l'angle que formen: teorema del cosinus per al tercer costat.

    $$
    \begin{gathered}
    c^2=17^2+32^2-2\cdot17\cdot32\cdot\cos40^\circ\approx479{,}54\\[5pt]
    \Longrightarrow\ c\approx21{,}90\ \text{cm}
    \end{gathered}
    $$

    Busquem ara l'angle oposat al costat més curt ($a$), que segur que és agut, amb el teorema del sinus:

    $$
    \begin{gathered}
    \sin\alpha=\frac{17\sin40^\circ}{21{,}90}\approx0{,}4990\ \Longrightarrow\ \alpha\approx29{,}93^\circ,\\[6pt]
    \beta=180^\circ-40^\circ-29{,}93^\circ=110{,}07^\circ.
    \end{gathered}
    $$

    **c)** Dos costats i l'angle que formen.

    $$
    \begin{gathered}
    b^2=85^2+57^2-2\cdot85\cdot57\cdot\cos65^\circ\approx6378{,}83\\[5pt]
    \Longrightarrow\ b\approx79{,}87\ \text{cm}
    \end{gathered}
    $$

    $$
    \begin{gathered}
    \sin\gamma=\frac{57\sin65^\circ}{79{,}87}\approx0{,}6468\ \Longrightarrow\ \gamma\approx40{,}30^\circ,\\[6pt]
    \alpha=180^\circ-65^\circ-40{,}30^\circ=74{,}70^\circ.
    \end{gathered}
    $$

    **d)** Tres costats: teorema del cosinus per als angles.

    $$
    \begin{gathered}
    \cos\alpha=\frac{14^2+34^2-23^2}{2\cdot14\cdot34}=\frac{823}{952}\approx0{,}8645\\[5pt]
    \Longrightarrow\ \alpha\approx30{,}17^\circ
    \end{gathered}
    $$

    $$
    \begin{gathered}
    \cos\beta=\frac{23^2+34^2-14^2}{2\cdot23\cdot34}=\frac{1489}{1564}\approx0{,}9520\\[5pt]
    \Longrightarrow\ \beta\approx17{,}82^\circ
    \end{gathered}
    $$

    $$\gamma=180^\circ-30{,}17^\circ-17{,}82^\circ=132{,}01^\circ$$

### Exercici 30

Calcula l'àrea dels triangles següents:

- **a)** $b=12$ cm, $c=9$ cm, $\alpha=70^\circ$
- **b)** $a=13$ cm, $b=14$ cm, $c=15$ cm

??? note "Mostra la solució"

    **a)** Coneixem dos costats i l'angle que formen:

    $$S=\frac12\,bc\sin\alpha=\frac12\cdot12\cdot9\cdot\sin70^\circ\approx50{,}74\ \text{cm}^2.$$

    **b)** Coneixem els tres costats: fórmula d'Heró. El semiperímetre és $p=\dfrac{13+14+15}{2}=21$.

    $$
    \begin{aligned}
    S &=\sqrt{21\cdot(21-13)\cdot(21-14)\cdot(21-15)}\\
    &=\sqrt{21\cdot8\cdot7\cdot6}=\sqrt{7056}=84\ \text{cm}^2.
    \end{aligned}
    $$

### Exercici 31

D'un triangle $ABC$ coneixem $a=4$ cm i $\beta=30^\circ$. Estudia quants triangles hi ha, i troba l'angle $\alpha$, en cadascun dels casos següents:

| | |
|:--|:--|
| **a)** $b=1{,}5$ cm | **b)** $b=2$ cm |
| **c)** $b=3$ cm | **d)** $b=4$ cm |

??? note "Mostra la solució"

    Coneixem dos costats i l'angle oposat a un d'ells: és el **cas ambigu**. Pel teorema del sinus:

    $$\frac{4}{\sin\alpha}=\frac{b}{\sin30^\circ}\ \Longrightarrow\ \sin\alpha=\frac{4\sin30^\circ}{b}=\frac{2}{b}.$$

    **a)** $\sin\alpha=\dfrac{2}{1{,}5}\approx1{,}33>1$. **No hi ha cap triangle.**

    **b)** $\sin\alpha=\dfrac22=1$, d'on $\alpha=90^\circ$. **Hi ha un sol triangle**, i és rectangle.

    **c)** $\sin\alpha=\dfrac23$, d'on $\alpha_1\approx41{,}81^\circ$ i $\alpha_2=180^\circ-41{,}81^\circ=138{,}19^\circ$. Tots dos són compatibles amb $\beta=30^\circ$, perquè $138{,}19^\circ+30^\circ<180^\circ$. **Hi ha dos triangles.**

    **d)** $\sin\alpha=\dfrac24=\dfrac12$, d'on $\alpha_1=30^\circ$ i $\alpha_2=150^\circ$. El segon no és possible, perquè $150^\circ+30^\circ=180^\circ$ i no quedaria res per al tercer angle. **Hi ha un sol triangle**, amb $\alpha=30^\circ$ (és isòsceles, com era d'esperar perquè $a=b$).

### Exercici 32

Resol els triangles següents, tenint en compte que pot ser que no hi hagi solució, que n'hi hagi una o que n'hi hagi dues:

- **a)** $a=3$ m, $b=8$ m, $\alpha=25^\circ$
- **b)** $a=12{,}6$ m, $b=26{,}4$ m, $\beta=124{,}5^\circ$
- **c)** $a=82{,}6$ m, $b=115$ m, $\alpha=28^\circ$

??? note "Mostra la solució"

    **a)** $\sin\beta=\dfrac{8\sin25^\circ}{3}\approx1{,}127>1$. **No hi ha cap triangle.**

    **b)** Pel teorema del sinus:

    $$
    \begin{gathered}
    \sin\alpha=\frac{12{,}6\sin124{,}5^\circ}{26{,}4}\approx0{,}3933\\[5pt]
    \Longrightarrow\ \alpha_1\approx23{,}16^\circ,\quad\alpha_2\approx156{,}84^\circ.
    \end{gathered}
    $$

    Com que $\beta$ ja és obtús, $\alpha$ ha de ser agut: només serveix $\alpha\approx23{,}16^\circ$. **Hi ha un sol triangle:**

    $$
    \begin{gathered}
    \gamma=180^\circ-124{,}5^\circ-23{,}16^\circ=32{,}34^\circ,\\[6pt]
    c=\frac{26{,}4\sin32{,}34^\circ}{\sin124{,}5^\circ}\approx17{,}14\ \text{m}.
    \end{gathered}
    $$

    **c)** Pel teorema del sinus:

    $$
    \begin{gathered}
    \sin\beta=\frac{115\sin28^\circ}{82{,}6}\approx0{,}6536\\[5pt]
    \Longrightarrow\ \beta_1\approx40{,}82^\circ,\quad\beta_2\approx139{,}18^\circ.
    \end{gathered}
    $$

    Tots dos són compatibles amb $\alpha$, perquè $139{,}18^\circ+28^\circ<180^\circ$. **Hi ha dos triangles:**

    * Amb $\beta_1\approx40{,}82^\circ$: $\gamma_1=180^\circ-28^\circ-40{,}82^\circ=111{,}18^\circ$ i $c_1=\dfrac{82{,}6\sin111{,}18^\circ}{\sin28^\circ}\approx164{,}05$ m.
    * Amb $\beta_2\approx139{,}18^\circ$: $\gamma_2=180^\circ-28^\circ-139{,}18^\circ=12{,}82^\circ$ i $c_2=\dfrac{82{,}6\sin12{,}82^\circ}{\sin28^\circ}\approx39{,}03$ m.

### Exercici 33

Resol aquestes dues qüestions:

- **a)** Els costats d'un paral·lelogram mesuren $18$ cm i $32$ cm i formen un angle de $52^\circ$. Calcula la longitud de les dues diagonals.
- **b)** Un dels costats d'un triangle mesura el doble que un altre, i l'angle que formen és de $60^\circ$. Troba els altres dos angles.

??? note "Mostra la solució"

    **a)** Cada diagonal forma un triangle amb dos costats consecutius. Els angles d'un paral·lelogram són $52^\circ$ i $180^\circ-52^\circ=128^\circ$. La diagonal oposada a l'angle de $52^\circ$ és la curta, i l'oposada a l'angle de $128^\circ$, la llarga:

    $$d_1=\sqrt{18^2+32^2-2\cdot18\cdot32\cdot\cos52^\circ}\approx25{,}27\ \text{cm}$$

    $$
    \begin{aligned}
    d_2 &=\sqrt{18^2+32^2-2\cdot18\cdot32\cdot\cos128^\circ}\\
    &\approx45{,}36\ \text{cm}
    \end{aligned}
    $$

    Fixa't que $\cos128^\circ$ és negatiu, i per això el terme es suma.

    **b)** Anomenem $x$ i $2x$ els dos costats. Pel teorema del cosinus, el tercer costat $y$ compleix

    $$
    \begin{gathered}
    y^2=x^2+(2x)^2-2\cdot x\cdot2x\cdot\cos60^\circ\\[5pt]
    =x^2+4x^2-2x^2=3x^2\\[5pt]
    \Longrightarrow\ y=x\sqrt3.
    \end{gathered}
    $$

    L'angle $\theta$ oposat al costat $x$ (el més curt, segur que és agut), pel teorema del sinus:

    $$
    \begin{gathered}
    \frac{x}{\sin\theta}=\frac{x\sqrt3}{\sin60^\circ}\\[5pt]
    \Longrightarrow\ \sin\theta=\frac{\sin60^\circ}{\sqrt3}=\frac12\\[5pt]
    \Longrightarrow\ \theta=30^\circ.
    \end{gathered}
    $$

    L'altre angle és $180^\circ-60^\circ-30^\circ=90^\circ$.

    **Resposta:** els altres angles són $30^\circ$ i $90^\circ$: el triangle és rectangle (és la meitat d'un triangle equilàter).

### Exercici 34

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

### Exercici 35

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

### Exercici 36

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

### Exercici 37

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
