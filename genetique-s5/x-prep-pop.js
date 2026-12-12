/* ===== Préparation 20/20 · Génétique des populations (TD 4) ===== */
(function(){
const X = {
 p1:["Unions au hasard : condition centrale de la loi.","Aucune force évolutive ne doit modifier p et q.","Une taille infinie supprime la dérive.","Les mariages consanguins sont un écart à la panmixie : ils rompent l'équilibre des génotypes."],
 p2:["p = (2 × 60 + 120)/400 = 240/400 = 0,6.","q = 1 − p = 0,4.","À l'équilibre on attendrait 72 / 96 / 32 : on observe un excès d'hétérozygotes (120 contre 96).","0,3 n'est ni p ni q : p = 0,6."],
 p3:["[a] = aa = q² = 0,16, donc q = 0,4 (en supposant l'équilibre).","p = 1 − q = 0,6.","2pq = 2 × 0,6 × 0,4 = 0,48.","On a supposé l'équilibre pour calculer q : on ne peut pas le tester avec les mêmes données (ddl = 0)."],
 p4:["Chaque génotype se lit : on compte les allèles sur 2N.","La racine carrée ne sert qu'en dominance complète, quand AA et Aa ne se distinguent pas.","Le comptage direct ne suppose rien ; c'est l'intérêt de la codominance.","On compare ensuite observés et attendus : 3 classes − 1 − 1 paramètre = 1 ddl."],
 p5:["q² = 1/10 000 → q = 1/100 ; 2pq ≈ 2q = 1/50 (200 porteurs pour un malade).","1/100 est q, la fréquence de l'allèle, pas celle des porteurs.","1/10 000 est la fréquence des malades (q²).","1/5000 serait 2q² : aucune signification ici."],
 p6:["Les mâles hémizygotes expriment leur unique X : fréquence des hommes atteints = q.","Femmes atteintes = q² = 0,0064.","Conductrices = 2pq = 2 × 0,08 × 0,92 ≈ 0,147.","8 % est la fréquence chez les hommes ; chez les femmes c'est q²."],
 p7:["[O] = r² = 0,49 → r = 0,7.","[B] + [O] = q² + 2qr + r² = (q + r)² → q = √0,61 − 0,7 ≈ 0,081.","[B] = q² + 2qr, pas q² : on ne prend pas sa racine seule.","0,49 est [O] = r², pas r."],
 p8:["Le χ² se calcule toujours sur les effectifs.","3 classes − 1 − 1 paramètre estimé (p) = 1.","Valeur critique pour 1 ddl au risque 5 %.","Sur des pourcentages, la valeur du χ² change avec l'effectif choisi : faux."],
 p9:["Ils redistribuent les allèles entre génotypes sans changer p et q.","Les unions entre semblables augmentent les homozygotes.","L'hétérogamie (unions entre différents) est un écart « ouvert » : excès d'hétérozygotes.","Aucun écart à la panmixie ne crée d'allèle : c'est le rôle de la mutation."],
 p10:["Aa est divisé par 2 à chaque génération : 0,5 → 0,25 → 0,125.","(1 − 0,125)/2 = 0,4375 de chaque homozygote.","L'autofécondation ne change pas les fréquences alléliques.","p reste 0,5 : seule la répartition des génotypes change."],
 p11:["Deux ancêtres communs, deux chaînes de 3 individus : 2 × (½)³ = 1/4.","Deux chaînes de 5 individus : 2 × (½)⁵ = 1/16.","Un seul ancêtre commun, une chaîne de 3 individus : (½)³ = 1/8.","Oncle × nièce : deux chaînes de 4 individus : 2 × (½)⁴ = 1/8, pas 1/16."],
 p12:["Chaîne par le grand-père : (½)⁵ × (1 + 1/8) = 9/256 ; par la grand-mère : (½)⁵ = 8/256 ; total 17/256.","1/16 = 16/256 : on a oublié la consanguinité du grand-père.","1/8 confond avec un enfant de demi-frère et demi-sœur.","9/256 est la seule chaîne passant par le grand-père : il manque celle de la grand-mère."],
 p13:["Définition : w = 1 − s.","Valeur relative : W du génotype divisé par W du meilleur.","W absolue = nombre de descendants = viabilité × fécondité.","s mesure le désavantage (la part qui ne se reproduit pas), pas l'avantage."],
 p14:["W̄ = 0,36 × 1 + 0,48 × 0,8 + 0,16 × 0,6 = 0,84.","p′ = (0,36 + 0,24 × 0,8)/0,84 = 0,552/0,84 ≈ 0,657.","A est porté par le meilleur génotype : p augmente (0,6 → 0,657).","Une partie des individus est éliminée : diviser par W̄ normalise pour que la somme fasse 1."],
 p15:["Les deux extrêmes sont éliminés.","La courbe se resserre autour de la moyenne.","C'est la sélection directionnelle qui déplace la moyenne.","Les intermédiaires survivent le mieux."],
 p16:["Échantillonnage aléatoire des gamètes d'une génération à l'autre.","Plus N est petit, plus l'échantillon s'écarte des fréquences d'origine.","Elle agit même sur les allèles neutres (escargots lévogyres/dextrogyres).","La dérive n'a pas de direction : c'est la sélection qui en a une."],
 p17:["Définition du cours.","Huttérites : 15 familles, fréquences HLA-A très différentes des populations d'origine.","Une catastrophe sur place = effet d'étranglement (goulot), pas effet fondateur.","Le petit groupe n'emporte qu'un échantillon des allèles d'origine."],
 p18:["Δq = M(qx − qy) : nul si les fréquences sont égales.","Les échanges rapprochent les fréquences des populations.","Formule du cours (M = fraction de migrants).","La migration peut apporter des allèles absents de la population d'accueil."],
 p19:["Sans mutation, il n'y aurait rien à sélectionner.","Trop rare pour changer les fréquences d'une génération à l'autre.","Une mutation rare peut être perdue par dérive.","Une mutation germinale entre immédiatement dans le pool génique."],
 p20:["Les mâles ne sont jamais hétérozygotes : ils n'ont qu'un exemplaire du gène.","Hémizygotes : un seul X.","Un gène autosomique donnerait des mâles à deux bandes.","Des mâles tous homozygotes autosomiques n'existent pas dans une population panmictique."],
 p21:["Des variants de protéines invisibles au phénotype migrent différemment.","Un seul type de protéine : une bande.","Deux formes de la protéine : deux bandes (codominance).","Elle ne voit que les mutations des gènes codants qui changent la migration (charge, taille)."],
 p22:["Définition des microsatellites.","Le nombre de répétitions varie beaucoup : nombreux allèles.","10 à 100 pb : ce sont les minisatellites.","Les fragments de restriction sont les RFLP."]
};
const K = {p2:"codom",p3:"supposer",p4:"codom",p5:"q-2pq",p6:"X-freq",p7:"ABO",p8:"chi2",p9:"panmixie",p10:"panmixie",p11:"F",p12:"F",p13:"selection",p14:"selection",p15:"selection",p16:"derive",p17:"derive",p18:"migration",p19:"mutation",p20:"X-freq",p21:"polym",p22:"polym"};
QCM.forEach(q=>{ if(X[q.id]) q.x=X[q.id]; if(K[q.id]) q.k=K[q.id]; });

const S1="TD 4 (en QCM)", S2="Entraînement construit sur le cours";
const BANK = [
 {id:"px1",l:2,src:S1,k:"codom",q:"Albumine du sérum, population 1 : 1 NN, 37 AN, 113 AA (151 individus, allèles codominants).",
  o:["f(N) = (2 × 1 + 37)/302 ≈ 0,129","f(N) = (2 × 1 + 37)/151 ≈ 0,258","Il faut supposer l'équilibre pour calculer f(N)","f(A) ≈ 0,871","f(N) = √(1/151)"],a:[0,3],
  x:["Codominance : chaque génotype se lit ; on compte les allèles N sur 2N = 302 allèles.","On a divisé par N au lieu de 2N : chaque individu porte deux allèles.","Le comptage direct ne demande aucune hypothèse : c'est l'intérêt de la codominance.","f(A) = 1 − 0,129, ou (2 × 113 + 37)/302.","La racine du phénotype homozygote ne sert qu'en dominance complète, en supposant l'équilibre."],
  n:"Calcul des fréquences en codominance",p:"Diviser par N au lieu de 2N ; prendre une racine carrée sans raison.",r:"Codominance : p = (2 × AA + Aa)/2N, sans hypothèse."},
 {id:"px2",l:2,src:S1,k:"supposer",q:"Au Kenya, 4 % des enfants sont SS (drépanocytose). Le sang du cordon d'un échantillon aléatoire de nouveau-nés donne ensuite 64 % AA, 32 % AS, 4 % SS.",
  o:["À partir des 4 % seuls, q = 0,2 à condition de supposer l'équilibre","Les 4 % seuls permettent de tester l'équilibre","Le sang du cordon permet un comptage direct : p = 0,64 + 0,32/2 = 0,8","Les fréquences du cordon égalent les fréquences théoriques : la population est à l'équilibre à la naissance","Chez les adultes d'une zone de paludisme, on attend aussi exactement 64 / 32 / 4"],a:[0,2,3],
  x:["Deux phénotypes seulement (malade ou non) : on ne peut calculer q qu'en supposant q² = 0,04.","On a supposé l'équilibre pour calculer q : impossible de le tester avec les mêmes données.","L'hémoglobine distingue les trois génotypes : codominance moléculaire.","p² = 0,64, 2pq = 0,32, q² = 0,04 : identiques aux observés.","Après la naissance, les SS meurent et les AS sont avantagés : la structure des adultes s'écarte de Hardy-Weinberg."],
  n:"Supposer ou tester l'équilibre",p:"Croire qu'on peut tester un équilibre qu'on a supposé pour faire le calcul.",r:"Dominance : on suppose l'équilibre ; codominance : on calcule, puis on teste."},
 {id:"px3",l:3,src:S1,k:"X-freq",q:"Gène lié à l'X, allèles codominants A et B. Femelles : 748 AA, 452 AB, 104 BB ; mâles : 983 A, 301 B.",
  o:["f(B) chez les femelles = (2 × 104 + 452)/2608 ≈ 0,253","f(B) chez les mâles = 301/1284 ≈ 0,234","f(B) dans toute la population = (0,253 + 0,234)/2","f(B) dans toute la population = 961/3892 ≈ 0,247","Certains mâles peuvent être hétérozygotes AB"],a:[0,1,3],
  x:["Deux X par femelle : 2 × 1304 = 2608 allèles.","Un seul X par mâle : un allèle par mâle.","Les femelles portent les deux tiers des X : il faut pondérer, pas faire une moyenne simple.","Tous les X : 2N♀ + N♂ = 3892 ; allèles B = 208 + 452 + 301 = 961.","Un seul X : un mâle n'a jamais deux allèles d'un gène lié à l'X."],
  n:"Fréquences pour un gène lié à l'X",p:"Faire la moyenne simple des deux sexes ; diviser par 2(N♀ + N♂).",r:"p total = [2AA♀ + Aa♀ + A♂]/(2N♀ + N♂)."},
 {id:"px4",l:2,src:S1,k:"chi2",q:"Indiens Navajo : 305 M, 52 MN, 4 N (361 individus). Test de Hardy-Weinberg.",
  o:["p(M) = 662/722 ≈ 0,917","ddl = 3 − 1 = 2","ddl = 1, car p est estimé sur l'échantillon","χ² ≈ 1,08 < 3,84 : on ne rejette pas l'équilibre","On peut faire le χ² sur les pourcentages pour simplifier"],a:[0,2,3],
  x:["2 × 305 + 52 = 662 allèles M sur 722.","Il faut aussi retirer un ddl pour le paramètre estimé (p) : 3 − 1 − 1 = 1.","Classes − 1 − paramètres estimés = 3 − 1 − 1.","Valeur du corrigé ; sous le seuil de 3,84 à 5 %. On dit « on ne rejette pas H₀ », pas « on prouve l'équilibre ».","Toujours sur les effectifs."],
  n:"Test du χ² de Hardy-Weinberg",p:"Oublier le ddl du paramètre estimé ; travailler sur des pourcentages.",r:"ddl = classes − 1 − paramètres estimés ; H-W à 2 allèles : 1 ddl, seuil 3,84."},
 {id:"px5",l:3,src:S1,k:"sexe-influence",q:"Index plus court que l'annulaire : gène autosomique, S1 dominant chez les mâles et récessif chez les femelles. 120 mâles à index court, 210 à index long (330).",
  o:["q = √(210/330) ≈ 0,798","p = √(120/330)","Chez les femelles, [court] = p² ≈ 4,1 %","Le gène est lié à l'X","Les fréquences alléliques sont les mêmes dans les deux sexes"],a:[0,2,4],
  x:["Chez les mâles, [long] = S2S2 = q², le seul phénotype qui correspond à un seul génotype.","[court] chez les mâles regroupe S1S1 et S1S2 (p² + 2pq) : pas de racine carrée.","Chez les femelles, S1 est récessif : il faut S1S1 = p² = 0,202² ≈ 4,1 %.","Influencé par le sexe = autosomique ; seule la dominance change selon le sexe.","Gène autosomique : mêmes p et q chez les mâles et les femelles."],
  n:"Caractère influencé par le sexe",p:"Confondre « influencé par le sexe » et « lié au sexe » ; prendre la racine d'un phénotype qui regroupe deux génotypes.",r:"On prend la racine seulement du phénotype qui correspond à un homozygote unique."},
 {id:"px6",l:2,src:S1,k:"X-freq",q:"Drosophile : w (yeux blancs) récessif lié à l'X. 170 mâles rouges, 30 mâles blancs.",
  o:["q = 30/200 = 0,15","q = √(30/200)","Femelles blanches attendues : q² = 2,25 %","On peut étendre ces fréquences aux femelles si la population est à l'équilibre","Femelles porteuses : q = 15 %"],a:[0,2,3],
  x:["Mâles hémizygotes : fréquence des mâles blancs = q.","La racine sert pour un phénotype autosomique récessif (q²), pas pour des mâles.","Les femelles blanches sont ww : q².","À l'équilibre, les fréquences alléliques sont les mêmes dans les deux sexes.","Porteuses = 2pq = 2 × 0,85 × 0,15 = 25,5 %."],
  n:"Gène lié à l'X : mâles q, femelles q²",p:"Prendre la racine d'une fréquence masculine.",r:"Mâles atteints = q ; femelles atteintes = q² ; conductrices = 2pq."},
 {id:"px7",l:3,src:S1,k:"ABO",q:"Groupes sanguins à New York : O 49 %, A 36 %, B 12 %, AB 3 %.",
  o:["r = 0,7","q = √(0,12 + 0,49) − 0,7 ≈ 0,081","p = √0,36","Parmi les individus du groupe A, les homozygotes IᴬIᴬ représentent environ 13,7 %","Parmi les individus du groupe A, les homozygotes représentent p² ≈ 4,9 %"],a:[0,1,3],
  x:["[O] = r² = 0,49.","[B] + [O] = (q + r)².","[A] = p² + 2pr, pas p² : p = √([A] + [O]) − r ≈ 0,22.","Probabilité conditionnelle : p²/(p² + 2pr) = 0,049/0,36.","4,9 % est la fréquence des IᴬIᴬ dans toute la population, pas parmi le groupe A."],
  n:"Système ABO et probabilité conditionnelle",p:"« Parmi le groupe A » : oublier de diviser par [A].",r:"« Parmi un groupe » = fréquence du génotype / fréquence du phénotype."},
 {id:"px8",l:3,src:S1,k:"F",q:"Coefficients de consanguinité (f = Σ (½)ⁿ × (1 + f de l'ancêtre commun), n = nombre d'individus de la chaîne) :",
  o:["Enfant de frère × sœur (ancêtres non consanguins) : f = 1/4","Enfant de demi-frère × demi-sœur : f = 1/8","Enfant de cousins germains : f = 1/16","Si l'ancêtre commun E est lui-même consanguin (f = 1/4), l'enfant de deux de ses enfants (demi-frères) a f = 1/8 × 5/4 = 5/32","Le facteur (1 + f) s'applique à chaque individu de la chaîne"],a:[0,1,2,3],
  x:["Deux ancêtres communs, deux chaînes de 3 individus : 2 × (½)³ = 1/4.","Un seul ancêtre commun : (½)³ = 1/8.","Deux chaînes de 5 individus : 2 × (½)⁵ = 1/16.","(½)³ × (1 + 1/4) = 5/32 (TD 4, exercice 12).","Seul l'ancêtre commun au sommet de la chaîne apporte le facteur (1 + f)."],
  n:"Coefficient de consanguinité",p:"Appliquer (1 + f) à tous les individus ; oublier une chaîne.",r:"Une chaîne par ancêtre commun ; (1 + f) seulement pour cet ancêtre."},
 {id:"px9",l:3,src:S2,k:"selection",q:"p = 0,5 ; valeurs sélectives w(AA) = 1, w(Aa) = 1, w(aa) = 0 (récessif létal).",
  o:["W̄ = 0,75","q′ = 0,25/0,75 = 1/3","La sélection élimine rapidement l'allèle a quand il devient rare","s(aa) = 1","Sans diviser par W̄, p′ + q′ = 1"],a:[0,1,3],
  x:["0,25 × 1 + 0,5 × 1 + 0,25 × 0 = 0,75.","q′ = (w₂pq + w₃q²)/W̄ = 0,25/0,75 (question de l'amphi).","Quand a est rare, il est surtout caché chez les Aa, que la sélection ne voit pas : l'élimination ralentit.","Létal : w = 0, donc s = 1 − w = 1.","Il faut diviser par W̄ pour que les fréquences somment à 1."],
  n:"Une génération de sélection",p:"Oublier W̄ ; croire qu'un récessif létal disparaît vite.",r:"p′ = (w₁p² + w₂pq)/W̄ ; un récessif rare est protégé chez les hétérozygotes."},
 {id:"px10",l:2,src:S2,k:"selection",q:"Drépanocytose en zone de paludisme : w(AA) = 0,9 ; w(AS) = 1 ; w(SS) = 0,2.",
  o:["C'est un avantage de l'hétérozygote (superdominance)","Les deux allèles sont maintenus dans la population","s(SS) = 0,8","L'allèle S finit par disparaître en zone de paludisme","w(AA) = 0,9 signifie que AA a un avantage de 10 %"],a:[0,1,2],
  x:["AS a la meilleure valeur sélective.","La sélection élimine à la fois A (paludisme) et S (maladie) : elle maintient les deux.","s = 1 − w = 1 − 0,2.","Tant que AS est avantagé, S est maintenu.","s = 1 − 0,9 = 0,1 est un désavantage de 10 % par rapport au meilleur génotype."],
  n:"Valeur sélective et avantage de l'hétérozygote",p:"Lire w comme un avantage ; croire qu'un allèle délétère disparaît toujours.",r:"w = 1 − s ; s mesure le désavantage ; la fitness dépend du milieu."},
 {id:"px11",l:1,src:S2,k:"derive",q:"Dérive génétique, effet fondateur et goulot d'étranglement :",
  o:["La dérive est plus forte dans les petites populations","Effet fondateur : un petit groupe fonde une nouvelle population ailleurs","Goulot d'étranglement : une catastrophe réduit la population sur place","La dérive a une direction imposée par le milieu","La dérive peut fixer un allèle défavorable"],a:[0,1,2,4],
  x:["Plus N est petit, plus l'échantillon de gamètes s'écarte des fréquences d'origine.","Exemple des Huttérites.","Image de la bouteille ; exemple des guépards, presque identiques.","Elle est aléatoire : c'est la sélection qui a une direction.","Le hasard peut fixer n'importe quel allèle, surtout si N est petit."],
  n:"Dérive",p:"Confondre effet fondateur (ailleurs) et goulot (sur place) ; donner une direction à la dérive.",r:"Dérive = hasard, d'autant plus fort que N est petit."},
 {id:"px12",l:2,src:S2,k:"migration",q:"Une population Y (q = 0,2) reçoit 10 % de migrants venus de X (q = 0,6).",
  o:["Δq = 0,1 × (0,6 − 0,2) = 0,04","q devient 0,24","La migration rend les populations plus différentes","Si les deux populations avaient la même fréquence, la migration ne changerait pas q","La migration ne peut pas introduire un nouvel allèle"],a:[0,1,3],
  x:["Δq = M(qx − qy).","q′ = 0,2 + 0,04, ou (1 − M)qy + M·qx = 0,18 + 0,06.","Elle les homogénéise.","qx − qy = 0, donc Δq = 0.","Elle peut apporter un allèle absent de la population d'accueil."],
  n:"Migration",p:"Croire que la migration différencie les populations.",r:"Δq = M(qx − qy) ; effet : homogénéisation."},
 {id:"px13",l:2,src:S2,k:"panmixie",q:"Population autogame (ou très consanguine) :",
  o:["Les fréquences alléliques ne changent pas","La proportion d'hétérozygotes est divisée par 2 à chaque génération d'autofécondation","Les homozygotes augmentent","L'homogamie (unions entre semblables) augmente les hétérozygotes","Une génération de panmixie rétablit les proportions de Hardy-Weinberg"],a:[0,1,2,4],
  x:["Les écarts à la panmixie redistribuent les allèles sans changer p et q.","Aa × Aa donne 1/2 de Aa : 0,5 → 0,25 → 0,125.","Chaque génération ajoute des AA et des aa.","L'homogamie est un écart « fermé » : elle diminue les hétérozygotes. C'est l'hétérogamie qui les augmente.","Pour un gène autosomique, l'équilibre est atteint en une seule génération de panmixie."],
  n:"Écarts à la panmixie",p:"Croire que la consanguinité change p et q.",r:"Écarts à la panmixie : génotypes modifiés, fréquences alléliques inchangées."},
 {id:"px14",l:1,src:S2,k:"polym",q:"Marqueurs du polymorphisme :",
  o:["À l'électrophorèse, un homozygote donne une bande, un hétérozygote deux","Les microsatellites sont des répétitions de 2 à 3 nucléotides","Les minisatellites ont des motifs de 10 à 100 pb","Les RFLP reposent sur des enzymes de restriction","Le polymorphisme enzymatique révèle toutes les mutations de l'ADN"],a:[0,1,2,3],
  x:["Codominance moléculaire.","Exemple : (CA)n.","Définition du cours.","Restriction Fragment Length Polymorphism.","Il ne voit que les mutations des gènes codants qui changent la migration de la protéine."],
  n:"Polymorphisme",p:"Croire qu'une technique voit toutes les mutations.",r:"Électrophorèse : seulement les changements de charge ou de taille des protéines."},
 {id:"px15",l:2,src:S2,k:"supposer",q:"Une population compte 36 % AA, 48 % Aa, 16 % aa.",
  o:["p = 0,6 et q = 0,4","Ces proportions sont celles de l'équilibre pour p = 0,6","Cela prouve que toutes les conditions de Hardy-Weinberg sont réunies","Après une génération de panmixie, ces proportions restent les mêmes","Si on ne connaissait que f(aa) = 16 % (dominance), on pourrait tester l'équilibre"],a:[0,1,3],
  x:["p = 0,36 + 0,48/2.","p² = 0,36, 2pq = 0,48, q² = 0,16.","Des proportions conformes sont compatibles avec l'équilibre, mais ne prouvent pas que chaque condition est réunie : des forces peuvent se compenser.","À l'équilibre, p², 2pq, q² restent constants.","On suppose l'équilibre pour calculer q : on ne peut plus le tester."],
  n:"Ce que prouve (ou non) un équilibre observé",p:"Conclure à la preuve des conditions ; tester un équilibre supposé.",r:"Proportions de H-W observées : compatibles avec l'équilibre, pas une preuve de chaque condition."},
 {id:"px16",l:2,src:S2,k:"X-freq",q:"Gène récessif lié à l'X, q = 0,1.",
  o:["10 % des hommes sont atteints","1 % des femmes sont atteintes","18 % des femmes sont conductrices","Il y a 10 fois plus d'hommes atteints que de femmes atteintes","À l'équilibre, hommes et femmes sont atteints à la même fréquence"],a:[0,1,2,3],
  x:["Hommes atteints = q.","Femmes atteintes = q² = 0,01.","2pq = 2 × 0,9 × 0,1 = 0,18.","q / q² = 1/q = 10.","q chez l'homme contre q² chez la femme."],
  n:"Fréquences liées à l'X",p:"Appliquer q² aux hommes.",r:"Rapport hommes/femmes atteints = 1/q."},
 {id:"px17",l:3,src:S2,k:"HW",q:"Population à l'équilibre de Hardy-Weinberg, gène autosomique à deux allèles, p = 0,7. Lesquelles sont exactes ?",
  o:["La fréquence des hétérozygotes est 0,7 × 0,3 = 0,21","La fréquence des homozygotes récessifs est 0,3","Les fréquences génotypiques changent à chaque génération","Les mâles et les femelles ont des fréquences alléliques différentes","La fréquence des hétérozygotes est maximale pour p = 0,7"],a:[],
  x:["2pq = 0,42 : le facteur 2 a été oublié.","q² = 0,09 ; 0,3 est q.","À l'équilibre, p², 2pq, q² restent constants.","Gène autosomique à l'équilibre : mêmes fréquences dans les deux sexes.","2pq est maximal pour p = q = 0,5 (2pq = 0,5)."],
  n:"Hardy-Weinberg de base",p:"Toutes les propositions sont fausses : ne rien cocher.",r:"Hétérozygotes = 2pq, maximum 0,5 pour p = 0,5."}
];
BANK.forEach(q=>{ q.c="pop"; q.e=(q.r||"")+(q.p?" Piège : "+q.p:""); QCM.push(q); });

const td=TD.find(t=>t.id==="tdpop");
if(td){ const det=(t,a)=>`<details style="margin-top:8px"><summary><b>Variante plus difficile</b></summary><p>${t}</p><p><b>Réponse :</b> ${a}</p></details>`;
 const V={
  "1":["Population 4 (4 NN, 11 AN, 218 AA) : f(N) ?","(2 × 4 + 11)/466 = <b>0,041</b>."],
  "2":["Si 9 % des enfants étaient SS (équilibre supposé), quelle serait la fréquence des porteurs AS ?","q = 0,3 ; 2pq = 2 × 0,7 × 0,3 = <b>0,42</b>."],
  "3":["Combien de femelles E³E³ attend-on à l'équilibre sur 500 ?","q₃² × 500 = 0,096² × 500 ≈ <b>4,6</b> (comme dans le tableau des théoriques)."],
  "4":["Combien de femelles « bar » (BB) attendrait-on sur 1304 avec f(B) = 0,247 à l'équilibre ?","0,247² × 1304 ≈ <b>80</b> (104 observées)."],
  "5":["Et si on avait observé 290 M, 62 MN, 9 N ?","p ≈ 0,889 ; théoriques 285,4 / 71,1 / 4,4 ; χ² ≈ <b>5,95 &gt; 3,84</b> : on rejette l'équilibre (excès de N)."],
  "6":["Avec l'électrophorèse, quelle proportion des papillons foncés est hétérozygote ?","47/85 ≈ <b>0,55</b>."],
  "7":["Parmi les mâles à index court, quelle proportion est homozygote S1S1 ?","p²/(p² + 2pq) = 0,041/0,363 ≈ <b>0,11</b>."],
  "8":["Parmi les femelles aux yeux rouges, quelle proportion est porteuse ?","2pq/(1 − q²) = 0,255/0,9775 ≈ <b>0,26</b>."],
  "9":["Combien de fois plus d'hommes que de femmes hémophiles ?","1/q = <b>100</b>."],
  "10":["Parmi les individus du groupe B, quelle proportion est IᴮI ?","2qr/(q² + 2qr) = 0,113/0,120 ≈ <b>0,95</b>."],
  "11":["Coefficient de consanguinité d'un enfant de cousins germains ?","2 × (½)⁵ = <b>1/16</b>."],
  "12":["Quel serait f(A) si E n'était pas consanguin ?","(½)³ = <b>1/8</b>."]};
 td.qs.forEach(q=>{ const v=V[q.n]; if(v) q.sol+=det(v[0],v[1]); }); }

const a=AUDIT.find(x=>x.c[0]==="pop"); if(a) a.gap="Banque d'examen faite : 22 QCM corrigés proposition par proposition + 17 nouveaux ; variantes ajoutées aux 12 exercices du TD 4. Aucun QCM d'examen du prof pour cette partie dans les photos.";
Object.assign(KLAB,{codom:"Codominance : comptage direct",supposer:"Supposer ou tester l'équilibre",chi2:"Test du χ²","X-freq":"Fréquences d'un gène lié à l'X",ABO:"Système ABO",F:"Coefficient de consanguinité",selection:"Sélection (w, s, W̄)",derive:"Dérive, effet fondateur, goulot",migration:"Migration",mutation:"Mutation",panmixie:"Écarts à la panmixie",polym:"Polymorphisme",HW:"Hardy-Weinberg de base"});
})();
route();
