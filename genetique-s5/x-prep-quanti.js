/* ===== Préparation 20/20 · Génétique quantitative (TD 5) ===== */
(function(){
const X = {
 q1:["Il se mesure (taille, poids, rendement) et prend une infinité de valeurs.","Plusieurs gènes à effets additifs.","Le milieu brouille les limites entre classes et rend la distribution continue.","Quelques classes nettes caractérisent un caractère discontinu (mendélien)."],
 q2:["(1/4)² = 1/16.","(1/4)³ = 1/64.","(1/4)⁴ = 1/256.","(1/4)⁸ serait 1/65 536."],
 q3:["3 classes : un seul gène.","6 = 2n, il manque la classe à 0 allèle additif.","2n + 1 = 7 (de 0 à 6 allèles additifs).","9 = nombre de génotypes pour 2 gènes, pas de classes."],
 q4:["12 cm = 1 seul allèle additif.","Contribution relative : (18 − 10)/4 = 2 cm ; AaBb a 2 allèles additifs : 10 + 2 × 2 = 14 cm (prédiction = moyenne des parents).","16 cm = 3 allèles additifs.","18 cm = AABB (4 allèles)."],
 q5:["Échantillon : on divise par n − 1.","Diviser par n donne la variance d'une population entière, pas celle d'un échantillon.","Il manque la division : ce n'est ni une variance ni un écart-type.","Σ(x − x̄) vaut toujours 0."],
 q6:["Définition du sens étroit.","V_G/V_P est le sens large H².","Seule la variance additive se transmet de façon prévisible.","R = h²S."],
 q7:["0,33 est h² = V_A/V_P.","V_G = 0,4 + 0,1 + 0,2 = 0,7 ; V_P = 0,7 + 0,5 = 1,2 ; H² = 0,58.","0,42 = V_E/V_P : la part du milieu.","0,70 = V_G seul, pas divisé par V_P."],
 q8:["S = 20 ; R = 0,3 × 20 = 6 ; 100 + 6 = 106.","120 supposerait h² = 1 : tout l'écart serait transmis.","130 additionne S et R.","103 confond S et R/2."],
 q9:["A a un fort H² mais surtout de la variance de dominance, qui ne se transmet pas.","R = h²S : B a le h² le plus élevé (0,4).","Les h² sont différents.","h² suffit pour comparer."],
 q10:["m = (14 + 6)/2 = 10 ; a = 14 − 10 = 4 ; d = 12 − 10 = 2 ; d/a = 0,5.","d/a = 2 confond d et a.","0,25 n'a pas de sens ici.","d/a = 1 serait une dominance complète (A₁A₂ = 14)."],
 q11:["L'hétérozygote dépasse le meilleur homozygote.","Dominance complète : d/a = 1.","Additivité : d = 0.","L'épistasie concerne des interactions entre gènes différents, pas le rapport d/a."],
 q12:["Lignées homozygotes : V_G = 0, toute leur variance vient du milieu.","F1 : tous AaBb…, génétiquement homogène.","La F2 ségrège : elle contient V_G + V_E.","Le prof combine les trois : V_E = [(V_P1 + V_P2)/2 + V_F1]/2."],
 q13:["Certains sélectionnés sont hétérozygotes et donnent des récessifs.","2/3 des plantes à 3 fleurs sont B1B2.","Elle fonctionne mal : la dominance masque les génotypes.","Le phénotype ne révèle pas le génotype : la descendance est imprévisible au cas par cas."],
 q14:["μ ± 1σ ≈ 68 %.","95 % correspond à μ ± 2σ (1,96σ).","50 % = d'un côté de la moyenne.","99,7 % correspond à μ ± 3σ."],
 q15:["S = 1,76 × 5 = 8,8 ; R = 0,4 × 8,8 = 3,52.","8,8 est S, pas R.","1,76 est l'intensité i.","0,88 n'a pas de sens ici."],
 q16:["S = 80 − 55 = 25 ; R = 60 − 55 = 5 ; h² = R/S = 0,2.","0,25 confond avec un autre rapport.","0,8 = 1 − h².","5 est R, pas h²."],
 q17:["Toujours entre −1 et +1.","Définition.","Variation en sens inverse.","r ne dépasse jamais 1 en valeur absolue."],
 q18:["Sans variance génétique, rien à sélectionner.","V_P = V_E.","H² = V_G/V_P = 0.","V_A ≤ V_G = 0."],
 q19:["1/16 = (1/4)² : 2 gènes.","Coefficients pour 4 allèles additifs.","Un seul gène codominant donnerait 1/4 de blancs.","2n + 1 = 5 classes."],
 q20:["n = (P₂ − P₁)²/[8(V_F2 − V_F1)] = 400/200 = 2.","4 = 400/100 : erreur sur le dénominateur (8 × 25 = 200).","8 est le facteur de la formule, pas n.","20 est l'écart P₂ − P₁."]
};
const K={q1:"quanti-def",q2:"ngenes",q3:"ngenes",q4:"contrib",q5:"normale",q6:"h2",q7:"h2",q8:"selectR",q9:"h2",q10:"dominance-d",q11:"dominance-d",q12:"variances",q13:"selectR",q14:"normale",q15:"selectR",q16:"selectR",q17:"normale",q18:"h2",q19:"ngenes",q20:"ngenes"};
QCM.forEach(q=>{ if(X[q.id]) q.x=X[q.id]; if(K[q.id]) q.k=K[q.id]; });

const SP="Exercice d'examen du prof (en QCM)", ST5="TD 5 (en QCM)", SE="Entraînement construit sur le cours";
const BANK=[
 {id:"qx1",l:2,src:SP,k:"contrib",q:"Roxy (queue de 6 cm) × Roxane (30 cm) → F1 toute à 18 cm. En F2, de 6 à 30 cm, 1/64 à 6 cm et 1/64 à 30 cm.",
  o:["Le caractère est polygénique à effets additifs","n = 3, car (1/4)ⁿ = 1/64","La contribution relative de chaque allèle additif est 24/3 = 8 cm","La F1 est AaBbCc","F1 × chienne de 6 cm donne 1/8 [18], 3/8 [14], 3/8 [10], 1/8 [6]"],a:[0,1,3,4],
  x:["Variation continue de 6 à 30 cm, F1 intermédiaire.","1/64 est la proportion d'un extrême : 4ⁿ = 64.","Il faut diviser par le nombre d'allèles additifs (2n = 6) : 24/6 = 4 cm.","aabbcc × AABBCC : 3 allèles additifs, 6 + 3 × 4 = 18 cm.","Croisement-test : 8 gamètes équiprobables ; 3, 2, 1 ou 0 allèle additif."],
  n:"Exercice type du prof : nombre de gènes, contribution, génotypes, croisement-test",p:"Diviser par le nombre de gènes au lieu du nombre d'allèles additifs.",r:"Contribution relative = (Pmax − Pmin) / nombre total d'allèles additifs (2n)."},
 {id:"qx2",l:2,src:ST5,k:"ngenes",q:"Hauteur : 6 cm × 36 cm → F1 à 21 cm ; en F2, 3/200 des plantes mesurent 6 cm.",
  o:["3/200 ≈ 1/64 = (1/4)³, donc n ≈ 3","On compare la proportion d'un extrême à (1/4)ⁿ","On additionne d'abord les deux extrêmes avant de comparer à (1/4)ⁿ","Avec n = 3, on attend 2n + 1 = 7 classes en F2","Cette méthode reste précise même avec de petits effectifs"],a:[0,1,3],
  x:["0,015 ≈ 0,0156.","Un extrême = tous les allèles « − » : (1/4) par gène.","(1/4)ⁿ correspond à un seul extrême.","0 à 6 allèles additifs.","Les extrêmes sont rares : avec peu d'individus, l'estimation est approximative (tomate : 1/72)."],
  n:"Nombre de gènes par les extrêmes",p:"Additionner les deux extrêmes.",r:"Un extrême en F2 = (1/4)ⁿ."},
 {id:"qx3",l:3,src:ST5,k:"ngenes",q:"Tomate : F2 de 72 plantes, dont 1 à 170 g (parent léger) et 1 à 510 g.",
  o:["1/72 est proche de 1/64 = (1/4)³","La méthode des extrêmes (celle du prof) donne n ≈ 3","1/72 est plus proche de (1/4)⁴","La F1 a une variance plus faible que la F2, car elle est génétiquement homogène","La variance de la F2 ne contient que de la variance environnementale"],a:[0,1,3],
  x:["1/72 ≈ 0,0139 ; 1/64 ≈ 0,0156.","Méthode corrigée par le prof en TD.","(1/4)⁴ = 1/256 ≈ 0,0039 : beaucoup plus loin.","F1 : tous hétérozygotes, V_G = 0 ; F2 : ségrégation.","V_F2 = V_G + V_E."],
  n:"Estimation du nombre de gènes",p:"Choisir la puissance la plus proche sans comparer les valeurs.",r:"La méthode du prof est celle des extrêmes ; Castle-Wright n'est qu'un complément."},
 {id:"qx4",l:2,src:ST5,k:"contrib",q:"Lignées à 6 cm et 36 cm, 3 gènes additifs à effets égaux.",
  o:["Contribution relative de chaque allèle additif = 30/6 = 5 cm","La F1 mesure 21 cm","Un individu de 31 cm porte 5 allèles additifs","AABBcc mesure 31 cm","La F1 mesure 36 cm car les allèles additifs sont dominants"],a:[0,1,2],
  x:["36 − 6 = 30 cm répartis sur 6 allèles.","Prédiction de la F1 : 3 allèles, 6 + 15 = 21 cm (moyenne des parents).","31 = 6 + 5 × 5.","AABBcc a 4 allèles additifs : 26 cm.","Additivité : pas de dominance, la F1 est intermédiaire."],
  n:"Contribution relative et prédiction",p:"Compter les gènes au lieu des allèles additifs d'un génotype.",r:"Phénotype = base + (nombre d'allèles additifs × contribution)."},
 {id:"qx5",l:2,src:ST5,k:"h2",q:"Production de lait : V_A = 0,4 ; V_D = 0,1 ; V_I = 0,2 ; V_E = 0,5.",
  o:["V_P = 1,2","h² ≈ 0,33","H² ≈ 0,58","H² = 0,7","C'est h² qui prédit la réponse à la sélection"],a:[0,1,2,4],
  x:["Somme de toutes les variances.","0,4/1,2.","(0,4 + 0,1 + 0,2)/1,2.","0,7 est V_G, pas divisé par V_P.","R = h²S."],
  n:"Héritabilités",p:"Oublier de diviser par V_P ; utiliser H² pour la sélection.",r:"H² = V_G/V_P ; h² = V_A/V_P."},
 {id:"qx6",l:3,src:ST5,k:"variances",q:"Tabac : variances P1 = 3,12 ; P2 = 3,87 ; F1 = 4,74 ; F2 = 47,70.",
  o:["V_E = [(3,12 + 3,87)/2 + 4,74]/2 ≈ 4,12 (formule du prof)","V_G = 47,70 − 4,12","H² ≈ 0,91","V_E = V_F2","On peut calculer h² avec ces seules données"],a:[0,1,2],
  x:["Formule utilisée par le prof.","V_F2 = V_G + V_E.","43,58/47,70.","La F2 contient aussi V_G.","Il faudrait séparer V_A de V_D (rétrocroisements) : ces données ne donnent que H²."],
  n:"Estimer V_E puis H²",p:"Prendre la moyenne simple des trois variances au lieu de la formule du prof ; croire obtenir h².",r:"P1, P2, F1 → V_E ; F2 → V_G + V_E ; ici seulement H²."},
 {id:"qx7",l:3,src:ST5,k:"h2",q:"Troupeau : H² et h² du jarret (0,20 ; 0,15), du cou (0,60 ; 0,10) et du contenu en graisse (0,50 ; 0,40).",
  o:["Le cou a le H² le plus élevé","Le cou répondra le mieux à la sélection","La graisse a le h² le plus élevé","Une forte variance de dominance augmente h²","Graisse : en croisant des animaux à 6,5 % (moyenne 10,5 %), on attend 8,9 % chez les descendants"],a:[0,2,4],
  x:["0,60.","Sa variance est surtout de dominance (h² = 0,10) : elle ne se transmet pas.","0,40.","V_D augmente H², pas h².","S = −4 ; R = 0,4 × (−4) = −1,6 ; 10,5 − 1,6 = 8,9 %."],
  n:"Sélection et héritabilité au sens étroit",p:"Choisir le caractère au plus grand H².",r:"La réponse à la sélection dépend de h²."},
 {id:"qx8",l:2,src:SE,k:"selectR",q:"Population : moyenne 50. Parents sélectionnés : 60. Descendants : 54.",
  o:["S = 10","R = 4","h² réalisée = 0,4","h² réalisée = R × S","Si h² valait 0, la descendance aurait une moyenne de 60"],a:[0,1,2],
  x:["60 − 50.","54 − 50.","R/S = 4/10.","h² = R/S, pas R × S.","Avec h² = 0, R = 0 : la descendance resterait à 50."],
  n:"Différentielle et réponse à la sélection",p:"Confondre S et R.",r:"S = parents choisis − population ; R = descendants − population ; h² = R/S."},
 {id:"qx9",l:2,src:ST5,k:"quanti-def",q:"Caractères discontinus ou quantitatifs :",
  o:["La couleur du grain de blé à 3 phénotypes due à un seul gène codominant est discontinue","La présence ou l'absence de lèpre est un caractère à seuil, discontinu malgré un déterminisme multifactoriel","Le nombre de doigts déterminé par de nombreux loci est un caractère méristique quantitatif","Le poids des Labradors portant un allèle de nanisme forme une variation continue","Un caractère polygénique donne toujours une variation continue"],a:[0,1,2],
  x:["Un gène, 3 classes nettes.","Deux classes observables.","Compté, polygénique.","Un gène majeur : deux classes (nain, normal).","Contre-exemple : les caractères à seuil."],
  n:"Discontinu ou quantitatif",p:"Juger sur le nombre de gènes plutôt que sur les classes observées.",r:"On classe d'après la distribution observée : classes nettes = discontinu."},
 {id:"qx10",l:3,src:SE,k:"h2",q:"Héritabilité :",
  o:["Un H² élevé signifie que, dans cette population, la variation est surtout génétique","L'héritabilité est propre à une population et à un milieu","h² = 0,8 signifie que 80 % du caractère d'un individu vient de ses gènes","Une héritabilité nulle prouve que le caractère n'a aucune base génétique","h² ≤ H²"],a:[0,1,4],
  x:["H² = part de la variance phénotypique due aux gènes.","Si le milieu change, V_E change, et donc l'héritabilité.","Elle porte sur la variance d'une population, pas sur un individu.","Une lignée pure a V_G = 0, donc H² = 0, alors que le caractère dépend de gènes.","V_A ≤ V_G."],
  n:"Ce que mesure l'héritabilité",p:"Appliquer l'héritabilité à un individu.",r:"Héritabilité = rapport de variances dans une population donnée."},
 {id:"qx11",l:1,src:SE,k:"normale",q:"Un caractère suit une loi normale de moyenne 50 et d'écart-type 5.",
  o:["Environ 68 % des individus sont entre 45 et 55","Environ 95 % sont entre 40 et 60","La variance vaut 25","Pour un échantillon, s² = Σ(x − x̄)²/n","Environ 99,7 % sont entre 35 et 65"],a:[0,1,2,4],
  x:["μ ± 1σ.","μ ± 2σ (exactement 1,96σ).","s² = 5².","Échantillon : n − 1.","μ ± 3σ."],
  n:"Loi normale",p:"Diviser par n pour un échantillon.",r:"68 – 95 – 99,7 % pour 1, 2, 3 écarts-types."},
 {id:"qx12",l:3,src:SE,k:"dominance-d",q:"A₂A₂ = 10 ; A₁A₂ = 20 ; A₁A₁ = 18.",
  o:["m = 14","a = 4","d = 6","d/a = 1,5 : superdominance","d/a = 1 : dominance complète"],a:[0,1,2,3],
  x:["(10 + 18)/2.","18 − 14.","20 − 14.","6/4 ; l'hétérozygote dépasse A₁A₁.","Il faudrait A₁A₂ = 18."],
  n:"Degré de dominance",p:"Calculer a avec l'hétérozygote.",r:"m = milieu des homozygotes ; a = A₁A₁ − m ; d = A₁A₂ − m."},
 {id:"qx13",l:3,src:SE,k:"ngenes",q:"F1 AaBbCc × F1 AaBbCc (3 gènes additifs, base 6 cm, 4 cm par allèle). Lesquelles sont exactes ?",
  o:["La F2 a 4 classes phénotypiques","1/8 des F2 mesurent 6 cm","La F2 mesure entièrement 18 cm","Les deux extrêmes représentent ensemble 1/64","La classe centrale représente 1/2 de la F2"],a:[],
  x:["2n + 1 = 7 classes ; 4 classes, c'est le croisement-test.","(1/4)³ = 1/64 ; 1/8 est un extrême du croisement-test.","C'est la F1 qui est homogène ; la F2 ségrège.","Chaque extrême vaut 1/64 : ensemble 1/32.","Classe à 3 allèles = 20/64 ≈ 0,31."],
  n:"F2 contre croisement-test",p:"Toutes fausses : ne rien cocher ; confondre F2 et croisement-test.",r:"F2 : 2n + 1 classes, extrême (1/4)ⁿ ; croisement-test : n + 1 classes, extrême (1/2)ⁿ."},
 {id:"qx14",l:2,src:SE,k:"selectR",q:"On garde les 10 % meilleurs (i = 1,76) ; σ_P = 10 ; h² = 0,25.",
  o:["S = 17,6","R = 4,4","R = 17,6","Plus on sélectionne sévèrement, plus i est grand","R ne dépend pas de h²"],a:[0,1,3],
  x:["S = i × σ_P.","0,25 × 17,6.","17,6 est S.","Garder moins d'individus éloigne leur moyenne de celle de la population.","R = h²S."],
  n:"Intensité de sélection",p:"Confondre S et R.",r:"S = iσ_P ; R = h²S."}
];
BANK.forEach(q=>{ q.c="quanti"; q.e=(q.r||"")+(q.p?" Piège : "+q.p:""); QCM.push(q); });

const td=TD.find(t=>t.id==="td5");
if(td){ const det=(t,a)=>`<details style="margin-top:8px"><summary><b>Variante plus difficile</b></summary><p>${t}</p><p><b>Réponse :</b> ${a}</p></details>`;
 const q3=td.qs.find(q=>q.n==="3"); if(q3) q3.sol=q3.sol.replace(/<p><b>Nombre de gènes, méthode des variances[\s\S]*$/,"")+`<p><b>Nombre de gènes, méthode du prof (extrêmes) :</b> en F2, 1 plante sur 72 à 170 g (et 1 à 510 g) ; 1/72 ≈ 0,0139, proche de (1/4)³ = 1/64 ≈ 0,0156 et loin de (1/4)⁴ = 1/256 → <b>environ 3 gènes</b>.</p><p class="note">Pour aller plus loin (hors méthode du prof) : Castle-Wright, n = (500 − 170)²/[8 × (3429 − 1039)] ≈ 5,7. L'écart vient du petit effectif (72) et des hypothèses de la formule. À l'examen, donne la méthode du prof.</p>`;
 const q4=td.qs.find(q=>q.n==="4"); if(q4) q4.sol=q4.sol.replace(/Coefficients = ligne 6 du triangle de Pascal ;\s*/,"Proportions obtenues en dénombrant les combinaisons d'allèles ; ");
 const V={"1":["La couleur de la peau humaine (plusieurs gènes et l'exposition au soleil) ?","<b>Quantitatif</b> : polygénique et influencé par le milieu, variation continue."],
  "2":["Poids d'une graine a⁺a⁺b⁻b⁻ et proportion de sa classe en F2 ?","2 allèles additifs : <b>2,2 g</b> ; classe 2,2 g = <b>6/16</b>."],
  "3":["Et si 1 plante sur 256 avait le poids du parent léger ?","(1/4)⁴ = 1/256 : <b>4 gènes</b>."],
  "4":["Proportion des F2 mesurant au moins 20 cm ?","5 ou 6 allèles : (6 + 1)/64 = <b>7/64</b>."],
  "5":["Proportion des F2 mesurant 31 cm ?","5 allèles additifs sur 6 : <b>6/64</b>."],
  "6":["Si un milieu contrôlé ramenait V_E à 0,1, que deviendrait h² ?","V_P = 0,8 ; h² = 0,4/0,8 = <b>0,5</b> : l'héritabilité dépend du milieu."],
  "7":["Et si V_F2 valait 10 ?","V_G = 10 − 4,12 = 5,88 ; H² ≈ <b>0,59</b>."],
  "8a":["Quelle part de la variance du cou est due à la dominance ?","365,2/730,4 = <b>0,5</b>."],
  "8b":["Pour le cou, avec S = 20, quelle réponse attendre ?","R = 0,10 × 20 = <b>2</b>."],
  "8c":["Et si on croisait des animaux à 4,5 % ?","S = −6 ; R = −2,4 ; moyenne attendue <b>8,1 %</b>."]};
 td.qs.forEach(q=>{ const v=V[q.n]; if(v) q.sol+=det(v[0],v[1]); }); }

const a=AUDIT.find(x=>x.c[0]==="quanti"); if(a) a.gap="Banque d'examen faite : 20 QCM corrigés proposition par proposition + 14 nouveaux (dont l'exercice Roxy et Roxane du prof) ; variantes pour tous les exercices du TD 5 ; TD 5 Q3 aligné sur la méthode des extrêmes du prof (≈ 3 gènes).";
Object.assign(KLAB,{"quanti-def":"Caractère quantitatif ou discontinu",ngenes:"Nombre de gènes",contrib:"Contribution relative et prédiction",variances:"Estimer V_E (formule du prof)",h2:"Héritabilités H² et h²",selectR:"Réponse à la sélection",normale:"Loi normale et variance","dominance-d":"Degré de dominance"});
route();
})();
