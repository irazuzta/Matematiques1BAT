# Laboratori de sistemes

Aquí pots escriure un sistema de dues equacions amb dues incògnites i veure'n la **interpretació gràfica**: cada equació és una corba del pla, i les solucions del sistema són els punts on es tallen. Serveix per comprovar exercicis i per entendre per què un sistema pot tenir cap, una o diverses solucions.

## Les solucions d'un sistema, a la gràfica

Una equació amb dues incògnites, com $x-y=1$, té infinites solucions: totes les parelles $(x,y)$ que la compleixen, com $(1,0)$, $(4,3)$ o $(-3,-4)$. Si dibuixem tots aquests punts al pla, obtenim una **corba**, que és la gràfica de l'equació. En aquest cas és una recta.

Una **solució del sistema** ha de complir **les dues equacions alhora**. Per tant, ha de ser un punt de les dues corbes: **les solucions del sistema són els punts on es tallen les dues gràfiques**.

!!! example "**Exemple:** el sistema $\begin{cases}x-y=1\\x^2+y^2=25\end{cases}$"
    La primera equació és una recta i la segona, una circumferència de centre l'origen i radi $5$:

    <div class="sys-demo" data-e1="x-y=1" data-e2="x^2+y^2=25" markdown="1"></div>

    Es tallen en els punts $(4,3)$ i $(-3,-4)$, que són les solucions del sistema. Ho comprovem substituint cada punt a les dues equacions:

    $$
    \begin{aligned}
    (4,3)&:\quad 4-3=1,\quad 4^2+3^2=25\\
    (-3,-4)&:\quad -3-(-4)=1,\\
    &\phantom{:\quad{}} (-3)^2+(-4)^2=25
    \end{aligned}
    $$

!!! tip "Solucions i punts de tall"
    Un punt $(a,b)$ és solució d'un sistema de dues equacions si, i només si, és a la gràfica de les dues equacions. Per tant:

    * el sistema té **tantes solucions com punts de tall** tenen les dues gràfiques;
    * si les gràfiques **no es tallen**, el sistema **no té solució**;
    * si les dues equacions tenen **la mateixa gràfica**, el sistema té **infinites solucions**.

Per exemple, una recta i una circumferència es poden tallar en dos punts, tocar-se en un sol punt (si la recta és tangent) o no tocar-se. En aquest darrer cas, el sistema no té solució:

<div class="sys-demo" data-e1="x^2+y^2=4" data-e2="x+y=5" markdown="1"></div>

## Prova-ho amb el teu sistema

<div id="lab-sistemes" markdown="0"></div>

<noscript>Aquesta eina necessita JavaScript per funcionar.</noscript>

!!! note "Com funciona"
    - El laboratori dibuixa cada equació com una corba del pla, sense necessitat d'aïllar la $y$: per això també funciona amb circumferències, hipèrboles com $xy=12$, arrels, logaritmes o exponencials.
    - Busca els punts de tall a la zona $-300\leq x\leq300$, $-300\leq y\leq300$, i n'escriu les coordenades de manera exacta quan són enteres, fraccions o tenen arrels senzilles. Si no, en dona el valor aproximat.
    - No resol el sistema pas a pas: per fer-ho, segueix els mètodes de la [teoria](05_sistemes_equacions.md). Fes-lo servir per **comprovar** els teus resultats i per **veure** què passa.
    - Pots moure la gràfica arrossegant-la amb el ratolí i fer-ne zoom amb els botons.
