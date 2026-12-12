/* ===== Sélection : S, R, F3 dans tous les cas (TP génétique quantitative) ===== */
(function(){
if(typeof TPD==="undefined") return;
TPD.cours.quanti.push({h:"Sélection : S, R, F3",b:`
<h4>Sélection : la chaîne S → R → F3</h4>
<p>On sélectionne <b>dans la F2</b> (la génération qui varie). Toujours le même ordre :</p>
<div class="tbl"><table><tr><th>Étape</th><th>Formule</th></tr>
<tr><td>1. Écart-type de la F2</td><td><b>σ_P = √V_F2</b></td></tr>
<tr><td>2. Différentiel de sélection</td><td><b>S = i × σ_P</b> ou <b>S = x̄ sélectionnés − x̄F2</b></td></tr>
<tr><td>3. Réponse à la sélection</td><td><b>R = h² × S</b> (si h² n'est pas donnée : H² = V_G / V_F2, et R est un maximum)</td></tr>
<tr><td>4. Moyenne de la F3</td><td><b>x̄F3 = x̄F2 + R</b> (sélection vers le haut) ; <b>x̄F2 − R</b> (vers le bas)</td></tr></table></div>
<h4>Sélection : comment trouver S selon l'énoncé</h4>
<div class="tbl"><table><tr><th>L'énoncé donne…</th><th>Calcul de S</th></tr>
<tr><td>i ou un pourcentage sélectionné</td><td>S = i × √V_F2 (50 % : 0,80 ; 20 % : 1,40 ; <b>10 % : 1,755</b> ; 5 % : 2,06 ; 1 % : 2,67)</td></tr>
<tr><td>la moyenne des individus sélectionnés</td><td>S = x̄s − x̄F2</td></tr>
<tr><td>« on garde les plantes qui ressemblent à P1 »</td><td>S = x̄P1 − x̄F2</td></tr>
<tr><td>R ou la moyenne de la F3</td><td>R = x̄F3 − x̄F2, puis S = R / h² (ou h² réalisée = R / S)</td></tr>
<tr><td><b>rien</b> (seulement le tableau P1, P2, F1, F2)</td><td>Écrire l'hypothèse : « proportion du TP, 10 %, i = 1,755 », puis S = 1,755 × √V_F2</td></tr></table></div>
<h4>Sélection : ce qui change la F3</h4>
<ul><li><b>Sélection vers le bas</b> (grains les plus légers) : S et R négatifs ; x̄F3 = x̄F2 − R : la moyenne baisse.</li>
<li><b>Sélection plus sévère</b> (5 % au lieu de 10 %) : i augmente → S et R augmentent → F3 plus éloignée de F2.</li>
<li><b>Variance de la F2 plus petite</b> : σ_P diminue → S et R diminuent → gain plus faible (on ne sélectionne que dans la variation qui existe).</li>
<li><b>h² plus grande</b> : R plus proche de S.</li>
<li>Toujours <b>|R| &lt; |S|</b> et la F3 entre la F2 et les sélectionnés.</li></ul>
<h4>Sélection : pièges sur S</h4>
<ul><li><b>S ≠ x̄F1 − x̄F2</b> : la F1 n'est pas un groupe sélectionné (tous les descendants de P1 × P2, génétiquement homogènes) ; avec le tableau, 0,57 − 0,57 = 0.</li>
<li><b>S ≠ moyenne des parents − x̄F2</b> : (x̄P1 + x̄P2)/2 ≈ x̄F2 en cas d'additivité, la différence vaut ≈ 0. La moyenne des parents sert à juger additivité / dominance avec la F1.</li>
<li><b>Exception</b> : seulement si l'énoncé dit « on garde dans la F2 les plantes qui ressemblent à P1 » → S = x̄P1 − x̄F2.</li>
<li><b>h² ne sert pas à trouver S</b> : S dépend seulement de la population (√V_F2) et des sélectionnés ; h² sert ensuite dans R = h² × S.</li>
<li>Avec seulement le tableau + h² : <b>S = 1,755 × √V_F2</b> (hypothèse écrite : 10 %), puis x̄ sélectionnés = x̄F2 + S.</li></ul>
<div class="why"><b>Phrase de conclusion type</b> : « Les sélectionnés dépassent la moyenne de la F2 de S ; leurs descendants ne gagnent que R = h² × S, car seule la part génétique additive se transmet (le milieu et la dominance ne se transmettent pas). Moyenne attendue de la F3 : x̄F2 + R. »</div>`});

const D=`<p class="small muted">Tableau commun : P1 x̄ = 0,80 g, V = 0,012 ; P2 x̄ = 0,35 g, V = 0,004 ; F1 x̄ = 0,57 g, V = 0,006 ; F2 x̄ = 0,57 g, V = 0,0144 g² (σ = 0,12 g).</p>`;
TPD.ex.quanti.push({id:"tdsel",t:"Sélection : S, R, F3 dans tous les cas (type examen)",qs:[
{n:"1",k:"calc",q:"Tableau : P1 x̄ = 0,80 g, V = 0,012 ; P2 x̄ = 0,35 g, V = 0,004 ; F1 x̄ = 0,57 g, V = 0,006 ; F2 x̄ = 0,57 g, V = 0,0144 g². h² (sens étroit) = 0,4. Ni i ni moyenne des sélectionnés ne sont donnés. Trouver S, R et la moyenne de la F3 (sélection des grains les plus lourds).",hint:"Écris l'hypothèse du TP : 10 % sélectionnés, i = 1,755.",
 sol:`<p><b>Hypothèse</b> : proportion non donnée → celle du TP, 10 %, <b>i = 1,755</b>.</p><p>σ_P = √0,0144 = <b>0,12 g</b> ; S = 1,755 × 0,12 = <b>0,211 g</b> ; R = 0,4 × 0,211 = <b>0,084 g</b> ; x̄F3 = 0,57 + 0,084 = <b>0,654 g</b>.</p><p>Conclusion : la moyenne augmente de 0,084 g ; R &lt; S car seule la part additive (40 %) se transmet.</p>`},
{n:"2",k:"calc",q:"Même tableau, h² = 0,4, mais on sélectionne les 10 % de grains les plus LÉGERS. Que devient la F3 ?",
 sol:`<p>S = −0,211 g ; R = 0,4 × (−0,211) = <b>−0,084 g</b> ; x̄F3 = 0,57 − 0,084 = <b>0,486 g</b>.</p><p>La moyenne <b>diminue</b> : la sélection marche dans les deux sens, toujours avec |R| &lt; |S|.</p>`},
{n:"3",k:"calc",q:"x̄F2 = 0,57 g ; les grains sélectionnés pèsent en moyenne 0,78 g ; h² = 0,4. Calculer S, R, x̄F3.",
 sol:`<p>S = 0,78 − 0,57 = <b>0,21 g</b> (pas besoin de i) ; R = 0,4 × 0,21 = <b>0,084 g</b> ; x̄F3 = <b>0,654 g</b>.</p>`},
{n:"4",k:"calc",q:"Même tableau, mais h² n'est pas donnée. Calculer H² (formule du TP), puis S (10 %), R et la F3. Quelle limite ?",
 sol:`<p>V_E = (0,012 + 0,004 + 0,006)/3 = <b>0,00733 g²</b> ; V_G = 0,0144 − 0,00733 = <b>0,00707 g²</b> ; H² = 0,00707/0,0144 ≈ <b>0,49</b>.</p><p>S = 0,211 g ; R = 0,49 × 0,211 ≈ <b>0,103 g</b> ; x̄F3 ≈ <b>0,673 g</b>.</p><p><b>Limite</b> : H² contient la dominance (non transmissible) : R calculé est un <b>maximum</b> ; avec h² on trouverait moins.</p>`},
{n:"5",k:"calc",q:"Même situation que l'exercice 1 (h² = 0,4, 10 %), mais la variance de la F2 n'est que de 0,0064 g² (cultures plus homogènes). Calculer la F3 et comparer.",
 sol:`<p>σ_P = √0,0064 = <b>0,08 g</b> ; S = 1,755 × 0,08 = <b>0,140 g</b> ; R = 0,4 × 0,140 = <b>0,056 g</b> ; x̄F3 = <b>0,626 g</b> (au lieu de 0,654).</p><p>Moins de variation → S plus petit → gain plus faible : on ne peut sélectionner que dans la variation existante.</p>`},
{n:"6",k:"calc",q:"Même tableau, h² = 0,4, mais on ne garde que 5 % des grains (i = 2,06). Calculer la F3 et comparer à 10 %.",
 sol:`<p>S = 2,06 × 0,12 = <b>0,247 g</b> ; R = 0,4 × 0,247 = <b>0,099 g</b> ; x̄F3 = <b>0,669 g</b> (au lieu de 0,654).</p><p>Sélection plus sévère → gain plus grand, mais moins de plantes gardées (perte de diversité).</p>`},
{n:"7",k:"calc",q:"On sème les grains sélectionnés : x̄F2 = 0,57 g, S = 0,20 g, et la F3 obtenue pèse en moyenne 0,63 g. Calculer R et l'héritabilité réalisée.",
 sol:`<p>R = 0,63 − 0,57 = <b>0,06 g</b> ; h² réalisée = R / S = 0,06 / 0,20 = <b>0,30</b>.</p><p>30 % de l'avance des sélectionnés est transmise.</p>`},
{n:"8",k:"calc",q:"Même tableau, h² = 0,4. On garde dans la F2 les plantes dont les grains ressemblent à ceux de P1 (moyenne 0,80 g). Calculer S, R, F3.",
 sol:`<p>S = x̄P1 − x̄F2 = 0,80 − 0,57 = <b>0,23 g</b> ; R = 0,4 × 0,23 = <b>0,092 g</b> ; x̄F3 = <b>0,662 g</b>.</p><p>On ne retrouve pas P1 en une génération : seule une partie de l'écart est héritée.</p>`}]});

[{id:"sel1",l:2,k:"selquanti",q:"x̄F2 = 0,57 g ; V_F2 = 0,0144 g² ; h² = 0,4 ; 10 % sélectionnés (i = 1,755), grains les plus lourds.",o:["σ_P = 0,12 g","S ≈ 0,211 g","R ≈ 0,084 g","x̄F3 ≈ 0,654 g","x̄F3 ≈ 0,781 g"],a:[0,1,2,3],x:["√0,0144 = 0,12.","1,755 × 0,12.","0,4 × 0,211.","0,57 + 0,084.","C'est x̄F2 + S : on ajoute R, pas S."]},
 {id:"sel2",l:2,k:"selquanti",q:"On sélectionne les grains les plus LÉGERS de la F2 (h² = 0,4).",o:["S est négatif","R est négatif","La moyenne de la F3 est inférieure à celle de la F2","|R| > |S|","x̄F3 = x̄F2 + |R|"],a:[0,1,2],x:["Les sélectionnés sont sous la moyenne.","R = h² × S, même signe que S.","x̄F3 = x̄F2 − |R|.","Toujours |R| < |S| (h² < 1).","Le gain est vers le bas."]},
 {id:"sel3",l:2,k:"selquanti",q:"Si la variance de la F2 diminue (même i, même h²) :",o:["σ_P diminue","S diminue","R diminue","La F3 s'éloigne davantage de la F2","Le gain de sélection est plus faible"],a:[0,1,2,4],x:["σ_P = √V_F2.","S = i × σ_P.","R = h² × S.","Elle s'en rapproche : R plus petit.","Moins de variation à sélectionner."]},
 {id:"sel5",l:2,k:"selquanti",q:"Tableau : P1 = 0,80 g ; P2 = 0,35 g ; F1 = 0,57 g ; F2 = 0,57 g, V_F2 = 0,0144 g² ; h² = 0,4. Aucune proportion sélectionnée n'est donnée. Pour trouver S :",o:["S = x̄F1 − x̄F2","S = (x̄P1 + x̄P2)/2 − x̄F2","S = 1,755 × √V_F2 en écrivant l'hypothèse « 10 % sélectionnés »","S = h² × V_F2","S = x̄P1 − x̄F2 seulement si on garde les plantes qui ressemblent à P1"],a:[2,4],x:["La F1 n'est pas un groupe sélectionné (ici = 0).","Moyenne des parents ≈ F2 : ≈ 0, ce n'est pas S.","Méthode du TP : i = 1,755 pour 10 %.","h² ne sert pas à trouver S.","C'est l'exception : la moyenne des sélectionnés est alors celle de P1."]},
 {id:"sel4",l:2,k:"selquanti",q:"x̄F2 = 0,57 g ; S = 0,20 g ; la F3 mesurée vaut 0,63 g.",o:["R = 0,06 g","h² réalisée = 0,30","h² réalisée = 3,3","R = 0,20 g","La sélection n'a pas marché"],a:[0,1],x:["0,63 − 0,57.","R / S = 0,06 / 0,20.","C'est S / R, à l'envers.","C'est S.","Elle a marché : la moyenne a augmenté de 0,06 g."]}
].forEach(q=>{ q.c="quanti"; q.src="Méthode du TP haricot (sélection), exercices type examen"; q.n="Sélection S, R, F3"; q.p="Ajouter S au lieu de R ; oublier le signe en sélection vers le bas."; q.r="σ_P = √V_F2 ; S = i σ_P ou x̄s − x̄F2 ; R = h² S ; F3 = F2 ± R."; q.e=q.r+" Piège : "+q.p; TPD.qcm.quanti.push(q); });
if(TPD.cards&&TPD.cards.quanti) TPD.cards.quanti.push(["S, R, F3 sans i dans l'énoncé","Écrire « 10 % sélectionnés, i = 1,755 » ; S = 1,755 × √V_F2 ; R = h² × S ; F3 = F2 + R (− R si on sélectionne vers le bas)."],["Comment trouver S ?","i × σ_P ; ou x̄ sélectionnés − x̄F2 ; ou x̄P1 − x̄F2 ; ou R / h²."]);
})();
