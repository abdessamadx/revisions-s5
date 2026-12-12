/* ===== Génétique quantitative : tous les cas d'examen ===== */
(function(){
if(typeof TPD==="undefined") return;
TPD.cours.quanti.push({h:"Tous les cas d'examen",b:`
<h4>Tous les cas d'examen : la liste</h4>
<p>Tableau de départ le plus fréquent : moyennes et variances de P1, P2, F1, F2 (parfois les pesées brutes). Voici tout ce qu'on peut te demander, avec la formule et l'exercice correspondant (onglet Exercices, « Tous les cas d'examen » et « Sélection »).</p>
<div class="tbl"><table><tr><th>Question possible</th><th>Ce qu'il faut faire</th><th>Exercice</th></tr>
<tr><td>Calculer x̄, s², s à partir de pesées brutes</td><td>x̄ = Σx/n ; s² = Σ(x − x̄)²/(n − 1) ; s = √s²</td><td>C1</td></tr>
<tr><td>Calculer x̄, s² à partir d'un tableau d'effectifs (classes)</td><td>x̄ = Σ(f·x)/n ; s² = Σf(x − x̄)²/(n − 1)</td><td>C2</td></tr>
<tr><td>Construire / comparer les histogrammes</td><td>Mêmes classes ; F2 en cloche, plus large, entre les parents</td><td>C3</td></tr>
<tr><td>Additivité ou dominance ?</td><td>Comparer x̄F1 à (x̄P1 + x̄P2)/2</td><td>C4</td></tr>
<tr><td>V_E, V_G, H²</td><td>V_E = (V_P1 + V_P2 + V_F1)/3 (TP) ; V_G = V_F2 − V_E ; H² = V_G/V_F2</td><td>C5</td></tr>
<tr><td>Comparer les 2 formules de V_E</td><td>Cours : [(V_P1 + V_P2)/2 + V_F1]/2</td><td>C5</td></tr>
<tr><td>h² à partir de V_A</td><td>h² = V_A/V_P ; H² = (V_A + V_D + V_I)/V_P</td><td>C6</td></tr>
<tr><td>Retrouver V_G ou V_E à partir de H²</td><td>V_G = H² × V_F2 ; V_E = V_F2 − V_G</td><td>C7</td></tr>
<tr><td>V_G négative / H² &gt; 1</td><td>Impossible → erreur ou échantillon trop petit</td><td>C8</td></tr>
<tr><td>Comparer la variabilité (CV)</td><td>CV = s/x̄ × 100</td><td>C9</td></tr>
<tr><td>Nombre de gènes (Castle-Wright)</td><td>n = (x̄P1 − x̄P2)² / [8(V_F2 − V_F1)]</td><td>C10</td></tr>
<tr><td>Nombre de gènes (proportion d'un extrême, classes)</td><td>(1/4)ⁿ ; 2n + 1 classes</td><td>C11</td></tr>
<tr><td>Lignée pure + population (type maïs 2024/2025)</td><td>V_E = V_pure ; H² = (V_pop − V_pure)/V_pop</td><td>C12</td></tr>
<tr><td>S, R, F3 (vers le haut, vers le bas, 5 %, sans i, h² réalisée…)</td><td>σ_P = √V_F2 ; S = i σ_P ; R = h² S ; F3 = F2 ± R</td><td>« Sélection » 1 à 8</td></tr>
<tr><td>Interpréter / stratégie</td><td>H² → part génétique de la variation ; V_E grande → milieu ; V_A grande → sélection ; V_D grande → hybrides</td><td>C13</td></tr></table></div>
<div class="why"><b>Méthode pour toute question de calcul</b> : 1) écrire la formule ; 2) remplacer ; 3) résultat avec <b>unité</b> (g, g², sans unité pour H²) ; 4) une phrase d'interprétation. Vérifier : V ≥ 0, 0 ≤ H² ≤ 1, |R| &lt; |S|.</div>`});

const T="Tableau commun : P1 x̄ = 0,80 g, V = 0,012 ; P2 x̄ = 0,35 g, V = 0,004 ; F1 x̄ = 0,57 g, V = 0,006 ; F2 x̄ = 0,57 g, V = 0,0144 g².";
TPD.ex.quanti.push({id:"tdcas",t:"Tous les cas d'examen (génétique quantitative)",qs:[
{n:"C1",k:"calc",q:"Pesées de 5 grains de P1 : 0,75 ; 0,80 ; 0,85 ; 0,78 ; 0,82 g. Calculer x̄, s² et s.",
 sol:`<p>x̄ = 4,00/5 = <b>0,80 g</b>.</p><p>Écarts : −0,05 ; 0 ; 0,05 ; −0,02 ; 0,02 → carrés : 0,0025 ; 0 ; 0,0025 ; 0,0004 ; 0,0004 → Σ = 0,0058.</p><p>s² = 0,0058/(5 − 1) = <b>0,00145 g²</b> ; s = <b>0,038 g</b>.</p><p class="small muted">Piège : diviser par n − 1 = 4, pas par 5.</p>`},
{n:"C2",k:"calc",q:"Tableau d'effectifs de la F2 : 0,4 g → 5 grains ; 0,5 g → 10 ; 0,6 g → 10 ; 0,7 g → 5. Calculer x̄ et s².",
 sol:`<p>n = 30 ; x̄ = (0,4×5 + 0,5×10 + 0,6×10 + 0,7×5)/30 = 16,5/30 = <b>0,55 g</b>.</p><p>Σf(x − x̄)² = 5×0,0225 + 10×0,0025 + 10×0,0025 + 5×0,0225 = 0,275.</p><p>s² = 0,275/29 = <b>0,0095 g²</b> ; s = <b>0,097 g</b>.</p>`},
{n:"C3",k:"log",q:"Les masses vont de 0,30 g (min, P2) à 1,00 g (max, P1). Construire les classes de l'histogramme, puis décrire les 4 distributions attendues.",
 sol:`<p>Étendue = 1,00 − 0,30 = 0,70 g ; 7 classes → amplitude <b>0,10 g</b> : [0,30 ; 0,40[, [0,40 ; 0,50[ … [0,90 ; 1,00]. <b>Mêmes classes pour les 4 générations.</b></p><p>P1, P2, F1 : distributions étroites, unimodales ; F1 entre les parents. F2 : en cloche, plus large, entre les parents, centrée sur la F1. → Variation continue : caractère <b>quantitatif</b>, polygénique, influencé par le milieu.</p>`},
{n:"C4",k:"calc",q:"a) "+T+" L'action des gènes est-elle additive ? b) Même question si x̄F1 = 0,75 g.",
 sol:`<p>Moyenne des parents = (0,80 + 0,35)/2 = 0,575 g.</p><p><b>a)</b> x̄F1 = 0,57 ≈ 0,575 → action <b>additive</b>.</p><p><b>b)</b> x̄F1 = 0,75, proche de P1 → <b>dominance</b> des allèles « gros grains ».</p>`},
{n:"C5",k:"calc",q:T+" Calculer V_E (formule du TP puis du cours), V_G et H². Interpréter.",
 sol:`<p><b>TP</b> : V_E = (0,012 + 0,004 + 0,006)/3 = <b>0,00733 g²</b> ; V_G = 0,0144 − 0,00733 = <b>0,00707 g²</b> ; H² = 0,00707/0,0144 = <b>0,49</b>.</p><p><b>Cours</b> : V_E = [(0,012 + 0,004)/2 + 0,006]/2 = <b>0,0070 g²</b> ; V_G = 0,0074 ; H² = <b>0,51</b>.</p><p>≈ 50 % de la variation de la masse en F2 est d'origine génétique, ≈ 50 % vient du milieu. À l'examen de TP : formule du TP, écrite avant le calcul.</p>`},
{n:"C6",k:"calc",q:"V_F2 = 0,0144 g² ; V_A = 0,0050 ; V_D = 0,0021 ; V_I = 0. Calculer V_G, H² et h². Laquelle utiliser pour prédire la sélection ?",
 sol:`<p>V_G = 0,0050 + 0,0021 = <b>0,0071 g²</b> ; H² = 0,0071/0,0144 = <b>0,49</b> ; h² = 0,0050/0,0144 = <b>0,35</b>.</p><p>Pour R = h² × S, on utilise <b>h²</b> : seule la variance additive se transmet (la méiose casse les combinaisons de dominance). h² ≤ H².</p>`},
{n:"C7",k:"calc",q:"H² = 0,6 et V_F2 = 0,020 g². Retrouver V_G et V_E.",
 sol:`<p>V_G = H² × V_F2 = 0,6 × 0,020 = <b>0,012 g²</b> ; V_E = 0,020 − 0,012 = <b>0,008 g²</b>.</p>`},
{n:"C8",k:"log",q:"Un étudiant trouve V_E = 0,012 g² et V_F2 = 0,010 g², donc V_G = −0,002 et H² négative. Commenter.",
 sol:`<p>Une variance génétique ne peut pas être négative : résultat <b>impossible</b>. Causes : erreur de pesée ou de calcul (division par n au lieu de n − 1, colonnes inversées), échantillon trop petit, milieu plus hétérogène pour les parents que pour la F2, ou effet d'échelle (gros grains plus variables : comparer les CV). On conclut que H² ≈ 0 avec ces données et on refait les mesures.</p>`},
{n:"C9",k:"calc",q:"Avec le tableau (σ_P1 = 0,1095 g ; σ_F2 = 0,12 g), comparer la variabilité de P1 et de la F2 avec le coefficient de variation.",
 sol:`<p>CV = s/x̄ × 100. P1 : 0,1095/0,80 = <b>13,7 %</b> ; F2 : 0,12/0,57 = <b>21,1 %</b>.</p><p>La F2 est relativement plus variable : ségrégation des allèles. Le CV permet de comparer des générations de moyennes différentes.</p>`},
{n:"C10",k:"calc",q:T+" Estimer le nombre de gènes (Castle-Wright).",
 sol:`<p>n = (x̄P1 − x̄P2)² / [8 (V_F2 − V_F1)] = (0,45)² / [8 × 0,0084] = 0,2025/0,0672 ≈ <b>3 gènes</b>.</p><p>C'est un <b>minimum</b> (suppose des gènes à effets égaux, additifs, non liés).</p>`},
{n:"C11",k:"calc",q:"En F2, 1 plante sur 256 a des grains aussi petits que P2. Combien de gènes ? Combien de classes phénotypiques ?",
 sol:`<p>(1/4)ⁿ = 1/256 = (1/4)⁴ → <b>n = 4 gènes</b> ; classes = 2n + 1 = <b>9</b>.</p>`},
{n:"C12",k:"calc",q:"Lignée pure : V = 15,95 g² ; grande population hétérogène : V = 274,66 g² (poids de grain du maïs). H² dans la lignée pure ? dans la population ?",
 sol:`<p>Lignée pure : homogène → V_G = 0 → <b>H² = 0</b>.</p><p>Population : V_E ≈ V_pure → V_G = 274,66 − 15,95 = 258,71 → H² = 258,71/274,66 ≈ <b>0,94</b>. La sélection sera efficace dans la population, inutile dans la lignée pure.</p>`},
{n:"C13",k:"log",q:"Interpréter : a) H² = 0,9 ; b) H² = 0,1 ; c) V_D très grande. Quelle stratégie pour l'agriculteur ?",
 sol:`<p><b>a)</b> 90 % de la variation est génétique → <b>sélectionner</b> les meilleures plantes (efficace).</p><p><b>b)</b> 10 % seulement → la variation vient surtout du milieu → <b>améliorer les conditions de culture</b> (engrais, irrigation) ; la sélection marcherait mal.</p><p><b>c)</b> Dominance importante → exploiter l'<b>hétérosis</b> : produire des <b>hybrides F1</b>.</p><p class="small muted">Rappel : H² décrit la variation d'une population dans un milieu, pas la part génétique d'un individu.</p>`}]});

[{id:"cas1",l:2,k:"quanti-calc",q:"P1 = 0,80 g ; P2 = 0,35 g ; F1 = 0,57 g.",o:["La moyenne des parents vaut 0,575 g","L'action des gènes est surtout additive","Il y a une dominance complète des allèles de P1","La F1 est homozygote","Il faut comparer F1 à la moyenne des parents"],a:[0,1,4],x:["(0,80 + 0,35)/2.","F1 ≈ moyenne des parents.","F1 serait proche de 0,80.","F1 = hétérozygote.","C'est le critère."]},
 {id:"cas2",l:2,k:"quanti-calc",q:"x̄P1 = 0,80 ; x̄P2 = 0,35 ; V_F1 = 0,006 ; V_F2 = 0,0144 (g, g²). Castle-Wright :",o:["n ≈ 3","n ≈ 1","C'est une estimation minimale","On utilise V_F2 − V_F1","On utilise V_F2 + V_F1"],a:[0,2,3],x:["0,2025/0,0672.","Faux.","Gènes supposés à effets égaux.","V_G de la F2 (V_F1 ≈ V_E).","Faux."]},
 {id:"cas3",l:2,k:"quanti-calc",q:"V_F2 = 0,0144 ; V_A = 0,0050 ; V_D = 0,0021 (g²).",o:["H² ≈ 0,49","h² ≈ 0,35","h² ≈ 0,49","Pour prédire R on utilise h²","h² > H²"],a:[0,1,3],x:["(0,0050 + 0,0021)/0,0144.","0,0050/0,0144.","C'est H².","Seule V_A se transmet.","Toujours h² ≤ H²."]},
 {id:"cas4",l:1,k:"quanti-calc",q:"Pesées : 0,75 ; 0,80 ; 0,85 ; 0,78 ; 0,82 g.",o:["x̄ = 0,80 g","s² = 0,00145 g²","s² = 0,00116 g²","On divise par n − 1 = 4","s ≈ 0,038 g"],a:[0,1,3,4],x:["4,00/5.","0,0058/4.","C'est en divisant par 5 (n).","Variance d'échantillon.","√0,00145."]}
].forEach(q=>{ q.c="quanti"; q.src="Cas type examen (méthode du TP haricot et du cours)"; q.n="Calculs de génétique quantitative"; q.p="Diviser par n ; confondre H² et h²."; q.r="x̄, s² (n − 1), V_E, V_G, H², h², Castle-Wright."; q.e=q.r+" Piège : "+q.p; TPD.qcm.quanti.push(q); });
if(typeof KLAB!=="undefined") KLAB["quanti-calc"]=KLAB["quanti-calc"]||"Calculs (génétique quantitative)";
})();
