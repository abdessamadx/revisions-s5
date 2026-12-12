/* ===== TP de cytogénétique : ce qui a été dit en séance + tous les cas probables de formules ===== */
(function(){
const T=(x,y,s,st)=>`<text x="${x}" y="${y}" text-anchor="middle" style="font:13px var(--f-body,sans-serif);fill:var(--ink);${st||""}">${s}</text>`;
/* Schéma du cycle : G1 → S → G2 → M, avec G0 en dérivation */
const CYCLE=(()=>{const cx=170,cy=140,r=90;const arc=(a0,a1,col)=>{const p=a=>[cx+r*Math.cos(a),cy+r*Math.sin(a)];const[x0,y0]=p(a0),[x1,y1]=p(a1);return `<path d="M${x0} ${y0} A${r} ${r} 0 ${a1-a0>Math.PI?1:0} 1 ${x1} ${y1}" style="fill:none;stroke:${col};stroke-width:16"/>`};
 const d=Math.PI/180;
 return `<figure style="margin:.6em 0"><svg viewBox="0 0 400 290" style="width:100%;max-width:440px;background:var(--surface);border:1px solid var(--line);border-radius:10px">
 ${arc(-90*d,40*d,"#7FA6F0")}${arc(42*d,160*d,"#E7BF55")}${arc(162*d,230*d,"#5BC98A")}${arc(232*d,268*d,"#F07A6A")}
 ${T(270,105,"G1")}${T(185,250,"S")}${T(70,140,"G2")}${T(140,45,"M")}
 ${T(cx,cy-6,"cycle")}${T(cx,cy+12,"≈ 24 h en culture")}
 <line x1="250" y1="80" x2="320" y2="40" style="stroke:var(--ink);stroke-width:1.5;stroke-dasharray:4 3"/>${T(345,35,"G0")}${T(345,52,"repos (LT)",'font-size:11px')}
 ${T(345,72,"PHA → retour en G1",'font-size:11px')}
 ${T(200,282,"Interphase = G1 + S + G2 · M = mitose + cytocinèse",'font-size:11px')}
 </svg><figcaption class="muted" style="font-size:.85em">Les lymphocytes T du sang sont en G0 ; la PHA les fait rentrer en G1.</figcaption></figure>`})();

const CAT=[
 ["46,XY / 46,XX","Normal","—","Caryotype normal (une microdélétion n'est pas exclue : résolution 5 à 10 Mb)."],
 ["47,XY,+21","Nombre · trisomie libre et homogène","Déséquilibré","Trisomie 21 (Down). Libre = 3 chromosomes 21 séparés ; homogène = toutes les cellules. Accident de méiose (non-disjonction), en général non hérité."],
 ["47,XX,+21[18]/46,XX[12]","Nombre · trisomie en mosaïque","Déséquilibré","Trisomie 21 en mosaïque : 2 clones (18 cellules trisomiques, 12 normales). Non-disjonction mitotique après la fécondation (ou perte d'un 21 chez un zygote trisomique). Phénotype souvent atténué."],
 ["46,XY,rob(14;21)(q10;q10),+21","Structure · trisomie par translocation","Déséquilibré","Trisomie 21 avec 46 chromosomes : 2 chromosomes 21 libres + un 21 soudé sur un 14. Caryotype des parents obligatoire. (On écrit aussi der(14;21) ou t(14;21).)"],
 ["45,XX,rob(14;21)(q10;q10)","Structure · translocation robertsonienne","Équilibré","Porteuse saine (45 chromosomes, seuls les bras courts sont perdus). Risque pour la descendance : fausses couches, enfant trisomique 21."],
 ["46,XX,rob(21;21)(q10;q10),+21","Structure · translocation 21;21","Déséquilibré","Trisomie 21. Si un parent est porteur de rob(21;21), tous ses enfants viables sont trisomiques (risque ≈ 100 %)."],
 ["47,XX,+18 / 47,XY,+13","Nombre · trisomie","Déséquilibré","Trisomie 18 (Edwards) / trisomie 13 (Patau)."],
 ["45,X","Nombre · monosomie complète du X","Déséquilibré","Syndrome de Turner (femme, petite taille, infertilité)."],
 ["45,X[15]/46,XX[15]","Nombre · mosaïque","Déséquilibré","Turner en mosaïque (phénotype plus léger)."],
 ["45,X/46,XY","Nombre · mosaïque","Déséquilibré","Mosaïque avec Y : ambiguïté sexuelle possible (dysgénésie gonadique)."],
 ["46,X,i(X)(q10) (= 46,X,i(Xq))","Structure · isochromosome Xq","Déséquilibré","1 seul Xp (monosomie Xp) + 3 Xq (trisomie Xq) : Turner, malgré 46 chromosomes."],
 ["46,X,del(X)(q21) (= del(Xq))","Structure · délétion du bras long d'un X","Déséquilibré","Monosomie partielle Xq : souvent insuffisance ovarienne (variante de Turner)."],
 ["47,XXY","Nombre · gonosomes","Déséquilibré","Klinefelter : homme grand, petits testicules, infertilité (azoospermie)."],
 ["47,XXX","Nombre · gonosomes","Déséquilibré","Triple X : femme, phénotype souvent normal."],
 ["47,XYY","Nombre · gonosomes","Déséquilibré","Syndrome du double Y : homme grand, phénotype souvent normal. Non-disjonction en méiose II paternelle."],
 ["48,XXYY / 48,XXXY","Nombre · gonosomes","Déséquilibré","Variantes de Klinefelter, plus sévères."],
 ["69,XXY","Nombre · triploïdie","Déséquilibré","3 lots (3n) : non viable (fausse couche). Souvent fécondation par 2 spermatozoïdes."],
 ["92,XXYY","Nombre · tétraploïdie","Déséquilibré","4n : endoréplication / absence de cytocinèse ; non viable."],
 ["46,XY,del(5)(p15)","Structure · délétion terminale","Déséquilibré","Monosomie partielle 5p : maladie du cri du chat."],
 ["46,XX,del(22)(q11.2q11.2)","Structure · délétion interstitielle","Déséquilibré","Microdélétion 22q11.2 (DiGeorge), souvent invisible au caryotype : FISH."],
 ["46,XY,dup(1)(q21q32)","Structure · duplication","Déséquilibré","Trisomie partielle 1q21→q32."],
 ["46,XX,inv(9)(p12q13)","Structure · inversion péricentrique","Équilibré","Porteuse saine (inv(9) est souvent un variant sans effet). Inversions en général : risque de gamètes recombinés déséquilibrés."],
 ["46,XY,inv(3)(q21q26)","Structure · inversion paracentrique","Équilibré","Les deux cassures dans le même bras : le centromère ne bouge pas."],
 ["46,XX,t(4;14)(q21;q24)","Structure · translocation réciproque","Équilibré","Porteuse saine (tout le matériel est là) ; risque de fausses couches et d'enfants déséquilibrés (trisomie et monosomie partielles)."],
 ["46,XX,r(18)","Structure · chromosome en anneau","Déséquilibré","Perte des deux extrémités du 18."],
 ["47,XY,+mar","Structure · chromosome marqueur","Déséquilibré (à préciser)","Petit chromosome surnuméraire non identifié : FISH ou CGH pour savoir d'où il vient."],
 ["46,XY,t(9;22)(q34;q11.2)","Structure · translocation acquise","—","Chromosome Philadelphie : leucémie myéloïde chronique (cancérologie, anomalie acquise)."]
];
const CATTBL=`<div class="tbl"><table><tr><th>Formule</th><th>Type</th><th>Équilibre</th><th>Interprétation</th></tr>${CAT.map(r=>`<tr><td><code>${r[0]}</code></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("")}</table></div>`;

TPD.cours.cyto.push({h:"10. TP : de la séance au caryotype, et tous les cas probables",k:["mem","log"],b:`
<p class="muted">Construit sur tes notes de la séance de TP. Les compléments marqués « (général) » ne viennent pas de ta séance : ce sont des connaissances classiques, à vérifier avec ta fiche si tu peux.</p>
<h4>1. D'où viennent les cellules ?</h4>
<table><tr><th>Prélèvement</th><th>Cellules</th><th>Quand</th></tr>
<tr><td>Sang</td><td>Lymphocytes T (globules blancs), en G0 : il faut les stimuler</td><td>Caryotype constitutionnel (enfant, adulte, parents)</td></tr>
<tr><td>Villosités choriales (choriocentèse)</td><td>Cellules du trophoblaste : elles forment le placenta et ont le <b>même patrimoine génétique que le fœtus</b></td><td>Prénatal précoce (vers 11-13 SA, général)</td></tr>
<tr><td>Liquide amniotique (amniocentèse)</td><td>Amniocytes (cellules fœtales desquamées)</td><td>Prénatal (vers 15-17 SA, général)</td></tr></table>
<p><b>Rappel embryologique :</b> le <b>blastocyste</b> (J5) a deux parties. Le <b>trophoblaste</b> (couche externe) donne le placenta : il se différencie en cytotrophoblaste et <b>syncytiotrophoblaste</b>. L'<b>embryoblaste</b> (bouton embryonnaire) donne l'embryon.</p>
<div class="warn"><b>Correction de tes notes :</b> ce n'est pas l'embryoblaste qui devient syncytiotrophoblaste, c'est le <b>trophoblaste</b>. Les villosités choriales viennent du trophoblaste, d'où un patrimoine génétique identique à celui du fœtus (exception rare, général : une mosaïque limitée au placenta).</div>
<h4>2. La culture</h4>
<ul><li><b>Milieu de culture + sérum de veau fœtal (SVF)</b> : apporte nutriments et facteurs de croissance, stimule la croissance.</li>
<li><b>PHA (phytohémagglutinine)</b> ou <b>concanavaline A</b> : mitogènes qui stimulent les <b>lymphocytes T</b>. Ils sortent de G0, grossissent et entrent en division.</li>
<li><b>Colchicine</b> : se fixe sur la tubuline et <b>empêche sa polymérisation</b> → pas de fuseau mitotique → cellules bloquées en <b>métaphase</b>, au moment où les chromosomes sont les plus condensés.</li>
<li>Puis : choc hypotonique (la cellule gonfle, les chromosomes s'écartent), fixation, étalement, dénaturation (trypsine → G ; chaleur → R), coloration (Giemsa).</li></ul>
<h4>3. Le cycle cellulaire (le graphe de la séance)</h4>
${CYCLE}
<table><tr><th>Phase</th><th>Ce qui se passe</th><th>Molécules d'ADN (cellule humaine)</th></tr>
<tr><td><b>G0</b></td><td>Repos, hors du cycle (lymphocytes T circulants, neurones). La PHA ramène les LT en G1.</td><td>46</td></tr>
<tr><td><b>G1</b></td><td>Croissance : la cellule grossit, fabrique ARN, protéines et organites. Point de restriction : décision de se diviser.</td><td>46 (chromosomes à 1 chromatide)</td></tr>
<tr><td><b>S</b></td><td>Synthèse : <b>réplication de l'ADN</b> ; duplication du centrosome.</td><td>46 → 92</td></tr>
<tr><td><b>G2</b></td><td>Préparation de la mitose ; vérification de la réplication.</td><td>92</td></tr>
<tr><td><b>M</b></td><td>Mitose : prophase, prométaphase, <b>métaphase</b> (chromosomes alignés, les plus condensés : c'est là qu'on fait le caryotype), anaphase, télophase ; puis cytocinèse.</td><td>92 en métaphase (46 chromosomes × 2 chromatides), puis 46 par cellule fille</td></tr></table>
<p><b>Organites</b> (tes notes : « dédoublement, exception appareil de Golgi, RER, REL ») : pendant l'interphase la cellule augmente ses organites ; le centrosome est dupliqué en S. Le Golgi et le réticulum (RER, REL) ne se dédoublent pas comme le centrosome : pendant la mitose ils se fragmentent en vésicules, réparties entre les deux cellules filles (général). Vérifie la formulation exacte de ta prof.</p>
<h4>4. L'observation</h4>
<p>On analyse <b>au moins 16 à 30 métaphases</b> : on les photographie, on compte les chromosomes, on les classe. Analyser plusieurs cellules permet de repérer une <b>mosaïque</b> (deux populations de cellules) ; si on en soupçonne une, on en compte davantage (général).</p>
<h4>5. Morphologie d'un chromosome en métaphase</h4>
<ul><li>Deux <b>chromatides sœurs</b> identiques, réunies au <b>centromère</b>.</li>
<li><b>Bras court p</b> (petit) et <b>bras long q</b>.</li>
<li><b>Télomères</b> : extrémités des bras, séquences répétées qui protègent le chromosome.</li>
<li><b>Télomérase</b> : enzyme qui rallonge les télomères (active dans les cellules germinales, les cellules souches et la plupart des cancers ; général).</li>
<li>Métacentrique, submétacentrique, acrocentrique (13, 14, 15, 21, 22, avec satellites) : voir le cours de cytogénétique, § 3.</li>
<li><b>Région de cassure</b> : point où le chromosome se casse dans un remaniement ; on le note par sa bande (5p15) ; q10 = cassure au centromère (robertsonienne, isochromosome).</li></ul>
<h4>6. Vocabulaire qui tombe dans l'interprétation</h4>
<ul><li><b>Monosomie complète</b> = un chromosome entier manque (45,X). <b>Monosomie partielle</b> = un segment manque (délétion : del(5)(p15)).</li>
<li><b>Trisomie complète</b> = un chromosome entier en plus (+21). <b>Trisomie partielle</b> = un segment en plus (dup, ou déséquilibre d'une translocation).</li>
<li><b>Délétion terminale</b> (1 cassure, l'extrémité est perdue) / <b>interstitielle</b> (2 cassures dans le même bras).</li>
<li><b>Libre</b> = chromosome surnuméraire séparé ; <b>par translocation</b> = soudé à un autre. <b>Homogène</b> = toutes les cellules ; <b>mosaïque</b> = deux clones.</li>
<li><b>Remaniement chromosomique</b> = anomalie de structure (délétion, duplication, inversion, translocation, anneau, isochromosome).</li></ul>
<h4>7. Risque pour la descendance d'un porteur de rob(14;21)</h4>
<p>Le porteur 45,XX,rob(14;21) produit 6 types de gamètes à la méiose : normal ; équilibré (avec la rob) ; avec rob + 21 libre (→ <b>trisomie 21</b>) ; sans 21 (→ monosomie 21, non viable) ; et deux déséquilibrés pour le 14 (non viables). Parmi les enfants nés vivants : <b>normaux, porteurs sains, ou trisomiques 21</b>. En théorie 1/3 chacun ; en pratique le risque observé de trisomie 21 est plus faible, et plus élevé si c'est la mère qui est porteuse (général : ≈ 10-15 % contre ≈ 1-5 %). Pour une rob(21;21), tous les enfants viables sont trisomiques.</p>
<h4>8. Tous les cas probables : formule → interprétation</h4>
<p>Méthode (cours de cytogénétique, § 9) : <b>Nombre · Sexe · Type · Nom · Équilibre · Conséquence</b>.</p>
${CATTBL}`});

/* --- QCM --- */
const S="TP de cytogénétique (notes de séance)";
const B=[
 {id:"tpc1",l:2,k:"prelev",q:"Prélèvements pour un caryotype :",
  o:["Les villosités choriales ont le même patrimoine génétique que le fœtus","Les villosités choriales viennent du trophoblaste","L'embryoblaste devient le syncytiotrophoblaste","Pour un caryotype sanguin, on cultive les lymphocytes T","Le liquide amniotique contient des amniocytes fœtaux"],a:[0,1,3,4],
  x:["Même zygote d'origine.","Le trophoblaste forme le placenta.","C'est le trophoblaste ; l'embryoblaste donne l'embryon.","Globules blancs stimulés par la PHA.","Cellules fœtales desquamées."],
  n:"Origine des cellules",p:"Confondre trophoblaste et embryoblaste.",r:"Trophoblaste → placenta ; embryoblaste → embryon."},
 {id:"tpc2",l:2,k:"culture",q:"Culture cellulaire pour le caryotype :",
  o:["Le sérum de veau fœtal apporte des facteurs de croissance","La PHA (ou la concanavaline A) stimule les lymphocytes T","Sous PHA, les LT sortent de G0, grossissent et se divisent","La colchicine stimule la division","La PHA bloque les cellules en métaphase"],a:[0,1,2],
  x:["Il stimule la croissance.","Mitogènes.","Retour dans le cycle.","Elle bloque la mitose en métaphase.","C'est la colchicine."],
  n:"Mitogènes et SVF",p:"Inverser PHA (stimule) et colchicine (bloque).",r:"PHA lance, colchicine arrête."},
 {id:"tpc3",l:2,k:"colchicine",q:"La colchicine :",
  o:["Empêche la polymérisation de la tubuline","Empêche la formation du fuseau mitotique","Bloque les cellules en métaphase","Fait éclater la membrane","Détruit l'ADN"],a:[0,1,2],
  x:["Fixation sur les dimères.","Pas de microtubules.","Chromosomes condensés, idéaux.","C'est le rôle du choc hypotonique / étalement.","Elle agit sur la tubuline."],
  n:"Colchicine",p:"Lui attribuer le rôle du choc hypotonique.",r:"Colchicine = poison du fuseau."},
 {id:"tpc4",l:2,k:"cycle",q:"Cycle cellulaire :",
  o:["G0 est un état de repos hors du cycle","La réplication de l'ADN a lieu en phase S","En G1, une cellule humaine contient 46 molécules d'ADN","En métaphase, une cellule humaine contient 92 molécules d'ADN","Le caryotype se fait en G1"],a:[0,1,2,3],
  x:["LT circulants, neurones.","S = synthèse.","46 chromosomes à 1 chromatide.","46 × 2 chromatides.","En métaphase."],
  n:"Phases du cycle",p:"Confondre nombre de chromosomes et de molécules d'ADN.",r:"Métaphase : 46 chromosomes, 92 molécules."},
 {id:"tpc5",l:1,k:"observation",q:"Observation au microscope :",
  o:["On analyse au moins 16 à 30 métaphases","On photographie les métaphases avant de classer","Analyser plusieurs cellules permet de repérer une mosaïque","Une seule métaphase suffit toujours","On observe les cellules en interphase pour classer les chromosomes"],a:[0,1,2],
  x:["Selon ta séance.","Puis classement.","Deux populations de cellules.","On raterait une mosaïque.","Les chromosomes ne sont visibles qu'en division."],
  n:"Analyse",p:"Croire qu'une métaphase suffit.",r:"Plusieurs métaphases → mosaïque détectable."},
 {id:"tpc6",l:2,k:"morpho",q:"Chromosome métaphasique :",
  o:["Deux chromatides sœurs réunies au centromère","p = bras court, q = bras long","Les télomères sont aux extrémités des bras","La télomérase rallonge les télomères","Les satellites sont sur le bras long des acrocentriques"],a:[0,1,2,3],
  x:["Après la phase S.","Notation ISCN.","Protection.","Cellules germinales, souches, cancers.","Sur le bras court."],
  n:"Morphologie",p:"Placer les satellites sur q.",r:"Acrocentriques : satellites sur p."},
 {id:"tpc7",l:2,k:"nombre",q:"47,XY,+21 :",
  o:["Trisomie 21 libre et homogène","Garçon","Anomalie de nombre","Le plus souvent héritée d'un parent porteur","Toutes les cellules analysées sont trisomiques"],a:[0,1,2,4],
  x:["Pas de mosaïque, pas de translocation.","XY.","Chromosome entier en plus.","Non-disjonction accidentelle.","Homogène."],
  n:"Trisomie libre",p:"Croire qu'une trisomie libre est héritée.",r:"Libre = accident ; translocation = parents à caryotyper."},
 {id:"tpc8",l:3,k:"structure",q:"45,XX,rob(14;21)(q10;q10) :",
  o:["Femme porteuse saine","Anomalie équilibrée","Risque d'enfant trisomique 21","Risque de fausses couches","Elle est trisomique 21"],a:[0,1,2,3],
  x:["Seuls les bras courts sont perdus.","Tout le matériel essentiel est là.","Gamète rob + 21 libre.","Gamètes non viables.","Elle n'a que 2 copies de 21q."],
  n:"Porteur de robertsonienne",p:"Confondre porteuse (45) et enfant trisomique (46,+21).",r:"45 chromosomes avec rob = porteur équilibré."},
 {id:"tpc9",l:3,k:"structure",q:"46,X,i(X)(q10) et 46,X,del(X)(q21) :",
  o:["Les deux sont des anomalies de structure","Les deux sont déséquilibrées","i(Xq) donne une monosomie Xp et une trisomie Xq","del(X)(q21) est une monosomie partielle Xq","Ce sont des caryotypes normaux puisqu'il y a 46 chromosomes"],a:[0,1,2,3],
  x:["Chromosome X remanié.","Perte et/ou gain.","Deux bras longs.","Segment perdu.","46 ne garantit pas l'équilibre."],
  n:"Anomalies du X",p:"Se fier au nombre 46.",r:"Compte les bras, pas seulement les chromosomes."},
 {id:"tpc10",l:2,k:"nombre",q:"Gonosomes :",
  o:["47,XXY = Klinefelter","47,XYY = syndrome du double Y","47,XXX = triple X","45,X = monosomie complète","47,XYY résulte d'une non-disjonction en méiose I maternelle"],a:[0,1,2,3],
  x:["Homme infertile.","Homme, souvent normal.","Femme, souvent normale.","Turner.","Deux Y = non-disjonction en méiose II paternelle."],
  n:"Aneuploïdies des gonosomes",p:"Attribuer XYY à la mère.",r:"YY vient forcément du père."},
 {id:"tpc11",l:2,k:"vocab",q:"Vocabulaire :",
  o:["45,X est une monosomie complète","46,XY,del(5)(p15) est une monosomie partielle","Une trisomie partielle correspond à un segment en plus","Une délétion interstitielle nécessite 2 cassures dans le même bras","Une délétion est toujours complète"],a:[0,1,2,3],
  x:["Chromosome entier manquant.","Segment manquant.","dup ou déséquilibre de translocation.","Le segment du milieu est perdu.","Elle ne concerne qu'un segment."],
  n:"Complète / partielle",p:"Confondre délétion et monosomie complète.",r:"del = partielle ; −X = complète."},
 {id:"tpc12",l:3,k:"structure",q:"Un parent porteur de rob(21;21)(q10;q10) :",
  o:["Il est sain","Tous ses enfants viables sont trisomiques 21","Son gamète porte soit la rob(21;21), soit aucun 21","Son risque est le même qu'un porteur de rob(14;21)","Il a 45 chromosomes"],a:[0,1,2,4],
  x:["Équilibré.","Rob → trisomie ; pas de 21 → monosomie non viable.","Les deux 21 sont soudés.","Bien plus élevé (≈ 100 %).","Deux 21 soudés en un."],
  n:"rob(21;21)",p:"Généraliser le risque de rob(14;21).",r:"rob(21;21) : risque ≈ 100 %."},
 {id:"tpc13",l:2,k:"nombre",q:"47,XX,+21[18]/46,XX[12] :",
  o:["Trisomie 21 en mosaïque","18 cellules trisomiques et 12 normales","Non-disjonction mitotique après la fécondation","Trisomie 21 homogène","30 métaphases ont été analysées"],a:[0,1,2,4],
  x:["Deux clones.","Crochets = nombre de cellules.","Ou perte d'un 21 dans un zygote trisomique.","Homogène = toutes les cellules.","18 + 12."],
  n:"Mosaïque",p:"Lire les crochets comme des pourcentages.",r:"[n] = nombre de cellules."},
 {id:"tpc14",l:3,k:"structure",q:"Lesquelles sont exactes ?",
  o:["46,XX,t(4;14)(q21;q24) est une anomalie déséquilibrée","La PHA bloque le fuseau mitotique","Une trisomie libre est le plus souvent héritée","En G1, une cellule humaine contient 92 molécules d'ADN","Les villosités choriales viennent de l'embryoblaste"],a:[],
  x:["Réciproque équilibrée.","C'est la colchicine.","Accident de méiose.","46 (92 après la phase S).","Du trophoblaste."],
  n:"Pièges du TP",p:"Toutes fausses.",r:"Valider sans cocher : 0 réponse juste."}
];
B.forEach(q=>{ q.c="cyto"; q.src=S; q.e=(q.r||"")+(q.p?" Piège : "+q.p:""); TPD.qcm.cyto.push(q); });

/* --- Exercices : formules non traitées ailleurs --- */
const ex=(n,f,sol)=>({n,k:"log",q:`Interprète : ${f}\nDonne le nombre, le sexe, le type, le nom, l'équilibre et la conséquence (conseil génétique).`,sol});
TPD.ex.cyto.push({id:"tdcytp2",t:"Cytogénétique · TP : interpréter une formule (cas probables)",c:"cyto",qs:[
 ex("1","47,XX,+21[18]/46,XX[12]","<p>47 et 46 ; fille ; nombre ; <b>trisomie 21 en mosaïque</b> (18 cellules trisomiques, 12 normales, 30 métaphases). Déséquilibrée. Accident mitotique après la fécondation : en général non héritée ; phénotype souvent atténué.</p>"),
 ex("2","46,XX,rob(14;21)(q10;q10),+21","<p>46 ; fille ; structure ; <b>trisomie 21 par translocation robertsonienne</b> 14;21 : deux 21 libres + un 21 soudé au 14. Déséquilibrée (3 copies de 21q). <b>Caryotype des deux parents</b> : un porteur 45,rob(14;21) est possible, avec risque de récidive.</p>"),
 ex("3","45,XY,rob(14;21)(q10;q10)","<p>45 ; homme ; structure ; <b>porteur sain d'une translocation robertsonienne</b>. Équilibrée. Risque : fausses couches, enfant trisomique 21 ; diagnostic prénatal lors des grossesses (caryotype parental remanié).</p>"),
 ex("4","46,X,del(X)(q21)","<p>46 ; femme ; structure ; <b>délétion du bras long d'un X</b> (monosomie partielle Xq, terminale à partir de q21). Déséquilibrée. Souvent insuffisance ovarienne (variante de Turner).</p>"),
 ex("5","46,X,i(X)(q10)","<p>46 ; femme ; structure ; <b>isochromosome Xq</b> : 1 Xp (monosomie Xp) + 3 Xq (trisomie Xq). Déséquilibré. Syndrome de Turner malgré 46 chromosomes.</p>"),
 ex("6","47,XYY","<p>47 ; homme ; nombre ; <b>syndrome du double Y</b>. Déséquilibré. Non-disjonction en méiose II paternelle. Phénotype souvent normal (grande taille).</p>"),
 ex("7","45,X/46,XY","<p>45 et 46 ; mosaïque avec un Y ; nombre ; perte du Y dans une partie des cellules. Déséquilibrée. Ambiguïté sexuelle possible.</p>"),
 ex("8","46,XX,t(4;14)(q21;q24)","<p>46 ; femme ; structure ; <b>translocation réciproque</b> entre 4q21 et 14q24. Équilibrée : porteuse saine. Risque de fausses couches et d'enfants avec trisomie et monosomie partielles : diagnostic prénatal.</p>"),
 ex("9","46,XY,rob(21;21)(q10;q10),+21","<p>46 ; garçon ; structure ; <b>trisomie 21 par translocation 21;21</b>. Si un parent est porteur de rob(21;21), tous ses enfants viables seront trisomiques : caryotype parental indispensable.</p>"),
 ex("10","48,XXYY","<p>48 ; homme ; nombre ; <b>variante de Klinefelter</b> (2 X + 2 Y). Déséquilibrée ; tableau plus sévère que 47,XXY.</p>"),
 ex("11","92,XXYY","<p>92 ; <b>tétraploïdie</b> (4n). Déséquilibrée, non viable. Endoréplication ou absence de cytocinèse.</p>"),
 ex("12","46,XY,del(5)(p14)","<p>46 ; garçon ; structure ; <b>délétion terminale du bras court du 5</b> (monosomie partielle 5p). Déséquilibrée : maladie du cri du chat. Caryotype des parents (une translocation parentale est possible).</p>")
]});

Object.assign(KLAB,{prelev:"Prélèvements",culture:"Culture et mitogènes",colchicine:"Colchicine",cycle:"Cycle cellulaire",observation:"Observation des métaphases",morpho:"Morphologie du chromosome",vocab:"Monosomie / trisomie complète ou partielle"});
})();
