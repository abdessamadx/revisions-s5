/* ===== TP génétique quantitative : masse du grain du haricot (fiche de TP + pesées de l'étudiant) ===== */
(function(){
const tbl=(h,rows)=>`<table><tr>${h.map(x=>`<th>${x}</th>`).join("")}</tr>${rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</table>`;
const REAL=tbl(["Génération","n","x̄ (g)","s² (g²)","s (g)","min – max","CV"],[
 ["P1 (gros grains)","60","0,7887","0,012574","0,1121","0,54 – 1,10","14,2 %"],
 ["P2 (petits grains)","60","0,3512","0,003234","0,0569","0,24 – 0,47","16,2 %"],
 ["F1","60","0,5645","0,005239","0,0724","0,36 – 0,71","12,8 %"],
 ["F2","60","0,5695","0,010951","0,1046","0,36 – 0,78","18,4 %"]]);
const HIST=tbl(["Classe (g)","P1","P2","F1","F2"],[
 ["[0,20 – 0,30[","","8","",""],["[0,30 – 0,40[","","39","1","4"],["[0,40 – 0,50[","","13","7","12"],["[0,50 – 0,60[","2","","30","18"],
 ["[0,60 – 0,70[","9","","21","17"],["[0,70 – 0,80[","28","","1","9"],["[0,80 – 0,90[","10","","",""],["[0,90 – 1,00[","8","","",""],["[1,00 – 1,10[","2","","",""],["[1,10 – 1,20[","1","","",""]]);

/* --- 1. Section de cours --- */
TPD.cours.quanti.push({h:"TP : masse du grain du haricot (Q1 à Q8)",k:["calc","log"],b:`
<p class="muted">Construit sur ta fiche de TP, la liste des questions de la prof et tes pesées (60 grains par génération, calculatrice « TP Haricot »).</p>
<h4>Déroulé</h4>
<ol><li><b>Q1-Q2</b> : peser les grains de P1, P2, F1, F2 (g, 3 décimales, <b>même balance</b>).</li>
<li><b>Q3</b> : n, x̄, s² (diviser par <b>n − 1</b>), s pour chaque génération.</li>
<li><b>Q4</b> : histogrammes avec les <b>mêmes classes</b> pour les 4 générations → « caractère quantitatif ».</li>
<li><b>Q5</b> : pourquoi la F2 varie plus.</li>
<li><b>Q6</b> : V_E et V_G. <b>Q7</b> : H² = V_G / V_F2. <b>Q8</b> : S, R, moyenne de la F3.</li></ol>
<div class="warn"><b>Deux formules de V_E : ne les mélange pas.</b><br>
• <b>TP (ta fiche)</b> : V_E = (V_P1 + V_P2 + V_F1) / 3.<br>
• <b>Cours et TD 5 (Pr Malki)</b> : V_E = [(V_P1 + V_P2)/2 + V_F1] / 2.<br>
Les deux estiment V_E à partir des générations homogènes ; la seconde donne autant de poids à la F1 qu'aux deux parents réunis. À l'examen de TP, utilise celle de la fiche de TP ; à l'examen du cours, celle de la prof. Si tu as un doute le jour J, écris la formule utilisée avant de calculer.</div>
<h4>Les formules du TP</h4>
<p class="formula">x̄ = Σx / n      s² = Σ(x − x̄)² / (n − 1)      s = √s²
V_E = (V_P1 + V_P2 + V_F1) / 3      V_G = V_F2 − V_E      H² = V_G / V_F2
σ_P = √V_F2      S = i × σ_P (10 % sélectionnés : i = 1,755)      R = H² × S      x̄F3 = x̄F2 + R</p>
<p><b>Calculatrice</b> : mode STAT, prends <b>sₓ</b> (σₙ₋₁), qui divise par n − 1, pas σₓ (σₙ).</p>
<h4>Q4 : construire l'histogramme</h4>
<ol><li><b>Étendue</b> = max − min sur les 4 générations.</li><li><b>Amplitude de classe</b> = étendue / nombre de classes (≈ √n, soit 7 à 10), arrondie à une valeur ronde.</li>
<li>Mêmes classes pour les 4 générations. [0,25 – 0,30[ : borne inférieure incluse, supérieure exclue.</li><li>Compter, vérifier que la somme = n, tracer (rectangles collés, ou polygone de fréquences au centre de classe).</li></ol>
<p><b>Réponse type :</b> P1, P2 et F1 ont des distributions étroites et unimodales ; la F2 est en cloche, plus étalée, entre les parents. Variation continue, sans classes nettes : la masse du grain est un caractère <b>quantitatif</b>, polygénique et influencé par l'environnement (multifactoriel).</p>
<h4>Q5 : pourquoi la F2 varie plus</h4>
<p>P1 et P2 sont des <b>lignées pures</b> et la F1 est <b>uniforme</b> (1re loi de Mendel) : génétiquement homogènes, leur variance ne vient que du milieu (V = V_E). En F2, disjonction des allèles (2e loi), ségrégation indépendante (3e loi) et crossing-over créent de nombreux génotypes : V_F2 = V_G + V_E.</p>
<h4>Q7-Q8 : interpréter</h4>
<ul><li>H² = 0,85 : 85 % de la variation de la F2 est d'origine génétique, 15 % vient du milieu. Le ² n'est pas un carré : c'est un symbole.</li>
<li>H² (sens large) = V_G / V_P ; h² (sens strict) = V_A / V_P, seule part transmissible ; h² ≤ H² car V_G = V_A + V_D + V_I.</li>
<li>S = avance des sélectionnés sur la moyenne ; R = gain chez leurs descendants. R &lt; S : seule la part génétique se transmet.</li>
<li><b>Limite</b> : on utilise H² au lieu de h² : R calculé est un <b>maximum</b>.</li>
<li>Garder 5 % au lieu de 10 % : i = 2,06 → S et R plus grands.</li>
<li>Vérifier : semer les grains sélectionnés, peser la F3 ; h² réalisée = R / S.</li></ul>
<h4>Tes pesées (60 grains par génération)</h4>
${REAL}
<p>Moyenne des parents = (0,7887 + 0,3512)/2 = 0,570 g ≈ F1 (0,5645 g) : action <b>additive</b>.</p>
<p>Avec la formule du TP : V_E = (0,012574 + 0,003234 + 0,005239)/3 = <b>0,007016 g²</b> ; V_G = 0,010951 − 0,007016 = <b>0,003935 g²</b> ; <b>H² ≈ 0,36</b> (moyenne). σ_P = 0,1046 g ; S = 1,755 × 0,1046 = 0,1837 g ; R = 0,36 × 0,1837 = <b>0,066 g</b> ; x̄F3 = 0,5695 + 0,066 = <b>0,636 g</b>.<br>
(Avec la formule du cours : V_E = 0,006572 ; H² ≈ 0,40 ; R ≈ 0,073 g ; x̄F3 ≈ 0,643 g.)</p>
<div class="warn"><b>À remarquer dans tes données :</b> V_P1 (0,0126) est <b>plus grande</b> que V_F2 (0,0110). C'est inattendu : une lignée pure devrait varier moins que la F2. Explication possible : les gros grains varient plus en valeur absolue (effet d'échelle) ; les <b>CV</b> (s / x̄) remettent l'ordre attendu : la F2 a le plus grand CV (18,4 %). Autres causes : milieu hétérogène pour P1, erreurs de pesée. Ça fait baisser V_E et donc H² ; c'est un bon point de discussion à l'oral.</div>
<p class="muted">L'exemple de la fiche (10 grains inventés) donne H² = 0,94 ; tes vraies données donnent ≈ 0,36. Les deux méthodes sont identiques, seules les valeurs changent.</p>`});

/* --- 2. QCM --- */
const S="TP génétique quantitative du haricot (fiche et questions de la prof)";
const B=[
 {id:"tq1",l:1,k:"qualquant",q:"Masse du grain du haricot :",
  o:["C'est un caractère quantitatif (mesuré, variation continue)","Il est multifactoriel : plusieurs gènes + environnement","Un caractère qualitatif donne quelques classes nettes (lisse / ridé)","C'est un bon modèle car il se mesure facilement","Il est contrôlé par un seul gène à dominance complète"],a:[0,1,2,3],
  x:["Pesée en grammes.","Polygénique + milieu.","Proportions mendéliennes.","Et varie de façon continue.","On aurait des classes nettes."],
  n:"Qualitatif / quantitatif",p:"Confondre polygénique et multifactoriel.",r:"Multifactoriel = plusieurs gènes + environnement."},
 {id:"tq2",l:2,k:"variance",q:"P1, P2, F1, F2 dans le TP :",
  o:["P1 et P2 sont deux lignées pures (homozygotes)","Les F1 sont tous hétérozygotes et génétiquement identiques","Les grains de P1 n'ont pas tous le même poids à cause de l'environnement","La F2 est obtenue par F1 × F1","La variance de P1 mesure V_G"],a:[0,1,2,3],
  x:["Petits et gros grains.","1re loi de Mendel.","Position dans la gousse, nutrition : V_E.","Ségrégation.","Génétiquement homogène : sa variance mesure V_E."],
  n:"Rôle des générations",p:"Croire qu'une lignée pure n'a aucune variance.",r:"P1, P2, F1 → V_E ; F2 → V_G + V_E."},
 {id:"tq3",l:2,k:"stats",q:"Calculs de Q3 :",
  o:["On divise par n − 1 car c'est une variance d'échantillon","L'écart-type est dans la même unité que la mesure (g)","La variance est en g²","Sur la calculatrice, on prend σₓ (σₙ)","La somme des écarts (x − x̄) vaut toujours 0"],a:[0,1,2,4],
  x:["Diviser par n sous-estimerait la variance de la population.","Racine de la variance.","Carré des écarts.","Il faut sₓ (σₙ₋₁), qui divise par n − 1.","D'où la mise au carré."],
  n:"Variance d'échantillon",p:"Prendre σₙ sur la calculatrice.",r:"s² = Σ(x − x̄)² / (n − 1)."},
 {id:"tq4",l:3,k:"stats",q:"Fiche de TP, P1 (10 grains) : Σx = 2,50 g ; Σ(x − x̄)² = 0,0012 g². Lesquelles sont exactes ?",
  o:["x̄ = 0,25 g","s² = 0,000133 g²","s ≈ 0,0115 g","s² = 0,00012 g²","s = 0,000133 g"],a:[0,1,2],
  x:["2,50 / 10.","0,0012 / 9.","√0,000133.","Division par n (10) : faux.","C'est s², pas s."],
  n:"Calcul de s²",p:"Diviser par n au lieu de n − 1.",r:"n − 1 = 9 pour 10 grains."},
 {id:"tq5",l:2,k:"action",q:"Tes pesées : x̄P1 = 0,789 g ; x̄P2 = 0,351 g ; x̄F1 = 0,565 g.",
  o:["La moyenne des parents vaut ≈ 0,570 g","La F1 est proche de la moyenne des parents : action surtout additive","Si la F1 penchait nettement vers P1, on parlerait de dominance","La F1 prouve une superdominance","Cette comparaison n'apporte aucune information"],a:[0,1,2],
  x:["(0,789 + 0,351) / 2.","0,565 ≈ 0,570.","F1 décalée vers un parent.","Il faudrait F1 au-delà du meilleur parent.","Elle renseigne sur le type d'action des gènes."],
  n:"Additivité",p:"Conclure à la dominance sans comparer à la moyenne des parents.",r:"F1 ≈ moyenne des parents → additivité."},
 {id:"tq6",l:2,k:"histo",q:"Q4, construction des histogrammes :",
  o:["On utilise les mêmes classes pour les 4 générations","Étendue = valeur max − valeur min","Dans [0,25 – 0,30[, un grain de 0,30 va dans la classe suivante","On prend environ √n classes (7 à 10 pour 50 à 60 grains)","Chaque génération a ses propres classes"],a:[0,1,2,3],
  x:["Pour comparer.","Définition.","Borne supérieure exclue.","Règle pratique de la fiche.","On ne pourrait plus comparer."],
  n:"Histogrammes",p:"Changer de classes selon la génération.",r:"Mêmes classes, même axe."},
 {id:"tq7",l:2,k:"variance",q:"Q5 : pourquoi la F2 varie plus ?",
  o:["Disjonction des allèles à la méiose des F1","Ségrégation indépendante des gènes et crossing-over","V_F2 = V_G + V_E","La F2 est plus exposée à l'environnement que les parents","Les F1 sont hétérogènes"],a:[0,1,2],
  x:["2e loi de Mendel.","3e loi + recombinaison.","Part génétique + milieu.","Même milieu pour toutes les générations.","La F1 est uniforme."],
  n:"Variance de la F2",p:"Attribuer la variabilité de la F2 au milieu.",r:"F2 : ségrégation → nombreux génotypes."},
 {id:"tq8",l:3,k:"heritabilite",q:"Fiche (formule du TP) : V_P1 = 0,000133 ; V_P2 = 0,000311 ; V_F1 = 0,000311 ; V_F2 = 0,004222 g².",
  o:["V_E = 0,000252 g²","V_G = 0,003970 g²","H² ≈ 0,94","H² ≈ 0,06","V_E = 0,000755 g²"],a:[0,1,2],
  x:["0,000755 / 3.","0,004222 − 0,000252.","0,003970 / 0,004222.","C'est la part du milieu (1 − H²).","Somme sans diviser par 3."],
  n:"V_E, V_G, H²",p:"Oublier de diviser par 3.",r:"V_E = moyenne des 3 variances (fiche TP)."},
 {id:"tq9",l:2,k:"heritabilite",q:"Héritabilité :",
  o:["H² = 0,85 : 85 % de la variation de la F2 est d'origine génétique","H² = V_G / V_P ; h² = V_A / V_P","h² ≤ H²","L'héritabilité est une constante propre à l'espèce","Le ² de H² signifie qu'on élève au carré"],a:[0,1,2],
  x:["Interprétation.","Sens large / sens strict.","V_A fait partie de V_G.","Elle dépend de la population et du milieu.","C'est un symbole."],
  n:"Interpréter H²",p:"Croire que H² est fixe pour l'espèce.",r:"H² dépend de la population et du milieu."},
 {id:"tq10",l:3,k:"selquanti",q:"Tes données : x̄F2 = 0,5695 g ; σ_F2 = 0,1046 g ; H² = 0,36 ; i = 1,755 (10 %).",
  o:["S ≈ 0,184 g","R ≈ 0,066 g","x̄F3 ≈ 0,636 g","R ≈ 0,184 g","x̄F3 ≈ 0,754 g"],a:[0,1,2],
  x:["1,755 × 0,1046.","0,36 × 0,184.","0,5695 + 0,066.","C'est S : R = H² × S.","x̄F2 + S : oublie H²."],
  n:"Réponse à la sélection",p:"Ajouter S au lieu de R.",r:"R = H² × S ; x̄F3 = x̄F2 + R."},
 {id:"tq11",l:2,k:"selquanti",q:"Sélection (Q8) :",
  o:["R < S car seule la part génétique de l'avance se transmet","Garder 5 % au lieu de 10 % augmente i (≈ 2,06), donc S et R","Utiliser H² au lieu de h² surestime R","On vérifie la prédiction en pesant les grains de la F3","Plus on sélectionne de grains, plus le gain est grand"],a:[0,1,2,3],
  x:["Les lourds le sont en partie grâce au milieu.","Sélection plus sévère.","H² inclut dominance et épistasie.","Puis h² réalisée = R / S.","C'est l'inverse : moins on garde, plus i est grand."],
  n:"Intensité et limites",p:"Inverser proportion gardée et intensité.",r:"Proportion ↓ → i ↑ → S et R ↑."},
 {id:"tq12",l:2,k:"heritabilite",q:"Tu trouves V_G négative. Que conclure ?",
  o:["C'est biologiquement impossible","Il y a probablement une erreur (pesée, colonnes inversées)","Un échantillon trop petit peut l'expliquer","Le caractère n'a aucune base génétique, c'est prouvé","H² est alors négative et c'est normal"],a:[0,1,2],
  x:["Une variance ne peut être négative.","Vérifier les données.","Estimations imprécises.","On ne peut rien prouver avec un calcul faux.","Une H² négative n'a pas de sens."],
  n:"Contrôler ses résultats",p:"Interpréter un résultat absurde.",r:"V_G < 0 → chercher l'erreur."},
 {id:"tq13",l:3,k:"stats",q:"Dans tes pesées, V_P1 = 0,0126 g² est plus grande que V_F2 = 0,0110 g².",
  o:["C'est inattendu : une lignée pure devrait varier moins que la F2","Les gros grains varient plus en valeur absolue : le CV corrige cet effet d'échelle","Le CV de la F2 (18,4 %) est le plus grand des quatre","Cela augmente V_E et fait donc baisser H²","Cela prouve que P1 n'est pas une lignée pure"],a:[0,1,2,3],
  x:["Remarque attendue.","CV = s / x̄.","P1 14,2 %, P2 16,2 %, F1 12,8 %.","V_P1 grande → V_E grande → V_G et H² plus petits.","Pas forcément : milieu, effet d'échelle ou erreurs de pesée."],
  n:"Discuter ses données",p:"Conclure trop vite.",r:"Compare aussi les CV."},
 {id:"tq14",l:2,k:"genes",q:"Nombre de gènes et types d'action :",
  o:["Proportion d'un extrême en F2 = (1/4)ⁿ","Nombre de classes = 2n + 1","Nilsson-Ehle : 1/16 de blancs en F2 → 2 gènes","Dominance = interaction entre gènes différents","V_D grande : faire des hybrides"],a:[0,1,2,4],
  x:["n gènes.","Pour n gènes additifs.","(1/4)².","C'est l'épistasie ; dominance = entre 2 allèles d'un même gène.","Exploiter la dominance."],
  n:"Gènes et action",p:"Confondre dominance et épistasie.",r:"V_E grande → milieu ; V_A → sélection ; V_D → hybrides."},
 {id:"tq15",l:3,k:"heritabilite",q:"Lesquelles sont exactes ?",
  o:["La F1 mesure V_G + V_E","Pour la variance, on divise par n","S = R × H²","La F2 a toujours une variance plus petite que les parents","Une H² de 0,36 signifie que 36 % des grains sont génétiques"],a:[],
  x:["F1 uniforme : V_E seulement.","Par n − 1.","R = H² × S.","C'est l'inverse en général.","C'est 36 % de la VARIATION, pas des grains."],
  n:"Pièges du TP",p:"Toutes fausses.",r:"Valider sans cocher : 0 réponse juste."}
];
B.forEach(q=>{ q.c="quanti"; q.src=S; q.e=(q.r||"")+(q.p?" Piège : "+q.p:""); TPD.qcm.quanti.push(q); });

/* --- 3. Exercices --- */
TPD.ex.quanti.push({id:"tdqtp",t:"Génétique quantitative · TP haricot (Q3 à Q8)",c:"quanti",qs:[
 {n:"A",k:"calc",q:"Fiche de TP, F2 (10 grains) : 0,28 · 0,33 · 0,36 · 0,39 · 0,40 · 0,41 · 0,44 · 0,47 · 0,50 · 0,42. Calcule x̄, Σ(x − x̄)², s² et s.",
  sol:"<p>Σx = 4,00 → <b>x̄ = 0,40 g</b>.</p><p>Écarts² : 0,0144 ; 0,0049 ; 0,0016 ; 0,0001 ; 0 ; 0,0001 ; 0,0016 ; 0,0049 ; 0,0100 ; 0,0004 → <b>Σ = 0,0380</b>.</p><p>s² = 0,0380 / 9 = <b>0,00422 g²</b> ; s = <b>0,065 g</b>.</p>"},
 {n:"B",k:"calc",q:"Fiche de TP : V_P1 = 0,000133 ; V_P2 = 0,000311 ; V_F1 = 0,000311 ; V_F2 = 0,004222 g² ; x̄F2 = 0,40 g ; 10 % sélectionnés (i = 1,755). Calcule V_E, V_G, H², S, R et x̄F3, puis conclus.",
  sol:"<p>V_E = (0,000133 + 0,000311 + 0,000311)/3 = <b>0,000252 g²</b> ; V_G = 0,004222 − 0,000252 = <b>0,003970 g²</b> ; H² = <b>0,94</b>.</p><p>σ_P = √0,004222 = 0,0650 g ; S = 1,755 × 0,0650 = <b>0,114 g</b> ; R = 0,94 × 0,114 = <b>0,107 g</b> ; x̄F3 = <b>0,507 g</b>.</p><p><b>Conclusion :</b> 94 % de la variation de la F2 est génétique : sélection efficace. R &lt; S car seule la part génétique se transmet ; avec H² au lieu de h², R est un maximum.</p>"},
 {n:"C",k:"calc",q:"Tes pesées (60 grains) : V_P1 = 0,012574 ; V_P2 = 0,003234 ; V_F1 = 0,005239 ; V_F2 = 0,010951 g² ; x̄F2 = 0,5695 g. Mêmes calculs avec la formule du TP, puis commente.",
  sol:"<p>V_E = 0,021047 / 3 = <b>0,007016 g²</b> ; V_G = <b>0,003935 g²</b> ; H² = <b>0,36</b>.</p><p>σ_P = 0,1046 g ; S = <b>0,184 g</b> ; R = <b>0,066 g</b> ; x̄F3 = <b>0,636 g</b> (+ 11,6 %).</p><p><b>Commentaire :</b> héritabilité moyenne : 36 % de la variation est génétique, le milieu pèse beaucoup. V_P1 &gt; V_F2 est inattendu (effet d'échelle des gros grains, milieu, pesées) ; les CV (F2 = 18,4 %, le plus grand) rétablissent l'ordre attendu. Avec la formule du cours (Pr Malki), H² ≈ 0,40.</p>"},
 {n:"D",k:"log",q:"Tes pesées regroupées en classes de 0,10 g (voir le cours). Décris les distributions et conclus (Q4).",
  sol:HIST+"<p>P2 à gauche (0,20-0,50 g), P1 à droite (0,50-1,20 g), F1 au milieu (pic 0,50-0,60), toutes unimodales. La F2 (0,30-0,80 g) est en cloche, centrée près de la F1 et plus étalée que la F1. Variation continue sans classes nettes : <b>caractère quantitatif</b>, polygénique, influencé par le milieu. Remarque : P1 est aussi très étalée (grosse variance, voir exercice C).</p>"},
 {n:"E",k:"calc",q:"Bonus de la fiche : estime le nombre de gènes avec Castle-Wright, n = (x̄P1 − x̄P2)² / [8 (V_F2 − V_F1)], avec tes données.",
  sol:"<p>n = (0,7887 − 0,3512)² / [8 × (0,010951 − 0,005239)] = 0,1914 / 0,0457 ≈ <b>4 gènes</b>.</p><p>C'est un <b>minimum</b> (la formule suppose des gènes additifs d'effets égaux). Au cours, la prof utilise plutôt la méthode des extrêmes en F2 : (1/4)ⁿ.</p>"}
]});

Object.assign(KLAB,{qualquant:"Qualitatif / quantitatif",stats:"Moyenne, variance, écart-type",action:"Additivité / dominance",histo:"Histogrammes",selquanti:"S, R et F3 (TP)",genes:"Nombre de gènes"});
})();
