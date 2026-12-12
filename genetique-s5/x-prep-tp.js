/* ===== Cytogénétique : contrôles de TP FSBM 2016-2019 (PDF fourni par l'étudiant) ===== */
(function(){
const IMG=(f,alt,cap)=>`<figure style="margin:.6em 0"><img src="${f}" alt="${alt}" style="width:100%;max-width:560px;height:auto;display:block;border:1px solid var(--line);border-radius:10px;background:#fff"><figcaption class="muted" style="font-size:.85em;margin-top:.3em">${cap}</figcaption></figure>`;
const SO="Contrôle de TP de cytogénétique FSBM 2018/2019 (copie notée 7/7)";
const SN="Construit sur les contrôles de TP FSBM 2016-2018";

/* --- 1. Les 6 QCM officiels du contrôle 2018/2019 --- */
const B=[
 {id:"tp1",l:2,src:SO,k:"indications",q:"Parmi les propositions suivantes, lesquelles sont des indications pour demander un caryotype standard ?",
  o:["Âge maternel supérieur ou égal à 28 ans","Antécédent d'enfant porteur d'une anomalie chromosomique","Infécondité ou ambiguïté sexuelle","Recherche de mutations géniques","Femme de 25 ans désirant une grossesse et dont le frère présente une trisomie 21 libre et homogène"],a:[1,2],
  x:["Le seuil est > 36 ans (document du TP caryotype 2021) ou > 38 ans (cours), jamais 28 : chiffre piège.","Indication prénatale du cours.","Indications du diagnostic constitutionnel.","Une mutation génique est invisible au caryotype (résolution 5 à 10 Mb) : on séquence.","Une trisomie 21 libre est un accident méiotique (non-disjonction) : rien n'est hérité, la sœur n'a pas de risque accru. Ce serait différent pour une trisomie par translocation."],
  n:"Indications du caryotype",p:"Le chiffre modifié (28 au lieu de 38) et le piège « libre ».",r:"Trisomie libre = accident ; translocation = possiblement héritée → caryotype des apparentés."},
 {id:"tp2",l:2,src:SO,k:"technique",q:"Pour réaliser un caryotype :",
  o:["Différents types de prélèvements peuvent être réalisés (sang, fibroblastes, moelle osseuse…)","On peut utiliser des agents mitogènes pour stimuler la division cellulaire","L'étude des chromosomes se fait directement après culture cellulaire","On utilise la colchicine pour faire éclater la membrane cytoplasmique","Les chromosomes sont colorés sans traitement préalable"],a:[0,1],
  x:["Toute cellule capable de se diviser.","Ex. PHA pour les lymphocytes.","Il faut ensuite colchicine, choc hypotonique, fixation, étalement, coloration.","La colchicine bloque les cellules en métaphase (fuseau). C'est le choc hypotonique qui fait gonfler la cellule ; l'étalement la fait éclater.","Pour obtenir des bandes, on dénature d'abord (trypsine → G, chaleur → R)."],
  n:"Étapes du caryotype",p:"Attribuer à la colchicine le rôle du choc hypotonique.",r:"Prélever, cultiver, colchicine, choc hypotonique, fixer, étaler, colorer."},
 {id:"tp3",l:3,src:SO,k:"structure",q:"Parmi les anomalies chromosomiques de structure énumérées ci-dessous, quelles sont celles qui correspondent à un état déséquilibré du génome ?",
  o:["Les inversions","Les isochromosomes","Les trisomies","Les monosomies","Les délétions"],a:[1,4],
  x:["Équilibrée : rien n'est perdu ni gagné, seul l'ordre change.","Perte d'un bras et duplication de l'autre.","Déséquilibrée, mais c'est une anomalie de NOMBRE, pas de structure : hors de la question.","Idem : anomalie de nombre.","Perte de matériel."],
  n:"Équilibré / déséquilibré",p:"Cocher trisomies et monosomies : elles sont déséquilibrées mais ne sont pas des anomalies de structure.",r:"Lis la question entière : « de structure » ET « déséquilibré »."},
 {id:"tp4",l:2,src:SO,k:"structure",fig:IMG("tp-q4.jpg","Caryotype partiel du chromosome 11","Contrôle 2018/2019, Q4 : idéogramme du 11 (à gauche) et paire de 11 du patient, le « ? » marque le chromosome remanié."),
  q:"Concernant l'anomalie présentée sur le caryotype partiel ci-dessus :",
  o:["Il s'agit d'une anomalie déséquilibrée","Il s'agit d'une anomalie équilibrée","Elle implique un seul chromosome","Il s'agit d'une inversion péricentrique","Il s'agit d'une translocation réciproque"],a:[1,2,3],
  x:["Le chromosome a la même taille et les mêmes bandes, dans un autre ordre : rien de perdu.","Inversion = équilibrée.","Un seul 11 est remanié, aucun autre chromosome n'intervient.","Le segment inversé contient le centromère : sa position (indice centromérique) change.","Il faudrait deux chromosomes non homologues qui échangent des segments."],
  n:"Reconnaître une inversion",p:"Confondre péricentrique (avec le centromère) et paracentrique (sans).",r:"Péri = autour du centromère → l'IC change ; para = à côté → l'IC ne change pas."},
 {id:"tp5",l:3,src:SO,k:"nombre",fig:IMG("tp-q5.jpg","Caryotype complet","Contrôle 2018/2019, Q5 : regarde la colonne X et la colonne Y."),
  q:"Un couple vient consulter pour des avortements spontanés précoces. Le caryotype est réalisé chez les deux partenaires. Il révèle une anomalie chez l'un d'entre eux (photo ci-dessus). Il peut s'agir de :",
  o:["Une trisomie autosomique","Une trisomie gonosomique","Une monosomie","Un caryotype normal","Un syndrome de Turner"],a:[1],
  x:["Toutes les paires 1 à 22 ont deux chromosomes.","Deux X et un Y : 47,XXY (Klinefelter).","Rien ne manque.","Il y a 47 chromosomes.","Turner = 45,X (un seul X, pas de Y)."],
  n:"Lire un caryotype",p:"Se laisser guider par le contexte (avortements → on pense translocation équilibrée) au lieu de compter.",r:"Compte d'abord, interprète ensuite. Remarque : le Klinefelter donne surtout une infertilité ; le contexte de l'énoncé est peu typique, mais l'image montre XXY."},
 {id:"tp6",l:3,src:SO,k:"nombre",fig:IMG("tp-q6.jpg","Caryotype d'un nouveau-né","Contrôle 2018/2019, Q6. La photocopie est très peu lisible : la réponse vient de la grille de la copie notée."),
  q:"Le caryotype d'un nouveau-né de morphologie anormale est réalisé. Quelles sont les propositions exactes concernant l'anomalie révélée ?",
  o:["Elle est toujours héritée","Le couple parental peut avoir des enfants normaux","Le couple ne peut avoir que des enfants anormaux","Cette anomalie survient après un accident méiotique","L'anomalie révélée est une trisomie libre"],a:[1],
  x:["« Toujours » : une anomalie peut être de novo.","Vrai quelle que soit l'anomalie : le risque de récidive n'est jamais de 100 % ici.","Faux : même un parent porteur équilibré a des enfants normaux ou porteurs équilibrés.","Pas forcément : elle peut être héritée d'un parent porteur équilibré, ou survenir après la fécondation (mitose).","Selon la grille, ce n'est pas une trisomie libre (anomalie de structure, type translocation)."],
  n:"Conséquences pour le couple",p:"Les mots absolus « toujours », « ne… que ».",r:"Méfie-toi des propositions absolues. Réponse issue de la grille notée ; l'image ne permet pas de le vérifier."}
];

/* --- 2. QCM construits sur les questions ouvertes 2016/17 et 2017/18 --- */
const C=[
 {id:"tpy1",l:2,k:"iscn",q:"Signification des formules chromosomiques (contrôles 2016-2018) :",
  o:["46,XY : caryotype masculin normal","47,XY,+21[60]/46,XY[40] : trisomie 21 en mosaïque, 60 % de cellules trisomiques","46,X,i(Xq) : isochromosome du bras long du X, phénotype de Turner","45,X : syndrome de Klinefelter","46,X,del(Xq) : délétion du bras long d'un X"],a:[0,1,2,4],
  x:["Normal.","Les crochets donnent le nombre de cellules : 60 sur 100.","Monosomie Xp + trisomie Xq ; variante de Turner, 46 chromosomes.","45,X = Turner ; Klinefelter = 47,XXY.","del = délétion, q = bras long."],
  n:"Lire une formule ISCN",p:"Confondre Turner (45,X) et Klinefelter (47,XXY).",r:"[n] = nombre de cellules du clone ; / sépare les clones d'une mosaïque."},
 {id:"tpy2",l:3,k:"iscn",q:"46,XX,t(14;21),+21 (contrôles 2016/17 et 2017/18) :",
  o:["Trisomie 21 par translocation robertsonienne","La personne a 46 chromosomes mais trois copies du 21","Sexe féminin","C'est une trisomie libre","Les parents doivent avoir leur caryotype"],a:[0,1,2,4],
  x:["Fusion centrique 14-21.","Deux 21 libres + un 21 sur le 14.","XX.","Libre = 47 chromosomes avec trois 21 séparés.","Un parent peut être porteur équilibré : risque de récidive."],
  n:"Trisomie par translocation",p:"Croire que 46 chromosomes = caryotype équilibré.",r:"Notation ISCN exacte : 46,XX,der(14;21)(q10;q10),+21 ; la copie notée a reçu les points avec t(14;21)."},
 {id:"tpy3",l:2,k:"bandes",q:"Différence entre bandes G et R (contrôle 2016/17) :",
  o:["Les bandes R sont l'inverse des bandes G","Les bandes G s'obtiennent par dénaturation à la trypsine","Les bandes R s'obtiennent par dénaturation à la chaleur","Une bande sombre en G est sombre en R","En R, les régions riches en G-C restent sombres"],a:[0,1,2,4],
  x:["Marquage réciproque.","Enzymatique.","Thermique.","Elle est claire en R.","3 liaisons H : se dénaturent moins."],
  n:"Bandes G et R",p:"Inverser trypsine et chaleur.",r:"G = trypsine ; R = chaleur ; R = négatif de G."},
 {id:"tpy4",l:2,k:"indications",q:"Indications du caryotype en diagnostic prénatal (contrôle 2016/17) :",
  o:["Âge maternel > 36 ans","Risque significatif après dosage des marqueurs sériques","Anomalies morphologiques à l'échographie","Caryotype parental remanié","Infécondité du couple"],a:[0,1,2,3],
  x:["Seuil du document officiel du TP caryotype 2021 (Pr Malki, Pr Bousfiha) : > 36 ans, comme la copie notée. Le cours de cytogénétique dit > 38 ans.","Indication du cours.","Indication du cours.","Parent porteur équilibré.","Indication du diagnostic constitutionnel."],
  n:"Prénatal / constitutionnel",p:"Classer l'infécondité en prénatal.",r:"Prénatal : âge, marqueurs, écho, antécédent, parent remanié. Constitutionnel : infécondité, ambiguïté sexuelle."},
 {id:"tpy5",l:3,k:"technique",q:"Caryotype 2017/2018 : 46 chromosomes, XX, un chromosome 14 porte un 21 fusionné et il y a deux 21 libres. Lesquelles sont exactes ?",
  o:["Formule : 46,XX,der(14;21)(q10;q10),+21","Fœtus de sexe féminin atteint de trisomie 21","Il y a une seule paire de 14 normale","Il faut proposer un caryotype aux parents","C'est un caryotype équilibré"],a:[0,1,3],
  x:["Notation ISCN exacte.","Trois copies du 21.","Un seul 14 normal + le der(14;21).","Recherche d'un parent porteur.","Trois copies de 21q : déséquilibré."],
  n:"Classer et interpréter",p:"Compter 46 et conclure « normal ».",r:"Compte les copies de chaque bras, pas seulement les centromères."},
 {id:"tpy6",l:2,k:"technique",q:"Classement des chromosomes (contrôles 2016/17 et 2017/18) :",
  o:["On classe selon la taille, la position du centromère et le profil des bandes","Les acrocentriques sont 13, 14, 15, 21 et 22","Deux homologues ont le même profil de bandes","Le 21 est plus grand que le 22","Le Y n'a pas de bandes"],a:[0,1,2],
  x:["Les 3 critères de l'énoncé.","Groupes D et G.","Critère pour apparier.","Historiquement, le 21 est le plus petit autosome.","Le Y a des bandes (et une partie hétérochromatique variable)."],
  n:"Critères de classement",p:"Croire que la numérotation suit strictement la taille (21 < 22).",r:"Taille, centromère, bandes."}
];
[...B,...C].forEach(q=>{ q.c="cyto"; if(!q.src) q.src=SN; q.e=(q.r||"")+(q.p?" Piège : "+q.p:""); TPD.qcm.cyto.push(q); });

/* --- 3. Les sujets complets, en TD --- */
TPD.ex.cyto.push({id:"tdcytp",t:"Cytogénétique · Contrôles de TP FSBM (2016-2019)",c:"cyto",qs:[
 {n:"2016-I",k:"log",q:"Contrôle 2016/2017 (45 min). Un caryotype inachevé : placer les chromosomes non classés a à h selon la taille, la position du centromère et le profil des bandes.",
  sol:"<p><b>Réponse de la copie notée (tout juste) :</b> a → X ; b → 21 ; c → 14 ; d → 7 ; e → 12 ; f → 19 ; g → 4 ; h → 21. Barème : 0,5 par chromosome.</p><p><b>Méthode.</b> 1) Taille : groupe. 2) Centromère : métacentrique, submétacentrique ou acrocentrique (les acrocentriques sont 13, 14, 15, 21, 22). 3) Bandes : comparer avec le chromosome déjà placé de la paire.</p>"},
 {n:"2016-II",k:"log",q:"Contrôle 2016/2017. a) Signification de : 46,XY ; 46,X,i(Xq) ; 47,XY,+21[60]/46,XY[40] ; 46,XX,t(14;21),+21. b) Différence entre bandes G et R. c) Indications du caryotype en diagnostic prénatal.",
  sol:"<p><b>a)</b> Homme normal ; femme avec isochromosome Xq (monosomie Xp + trisomie Xq, phénotype de Turner) ; trisomie 21 en mosaïque (60 % trisomiques, 40 % normales) ; fille trisomique 21 par translocation robertsonienne 14;21 (0,5 point chacune).</p><p><b>b)</b> G = dénaturation à la trypsine ; R = dénaturation à la chaleur ; marquage inverse : sombre en G = clair en R.</p><p><b>c)</b> Âge maternel (&gt; 36 ans dans le document du TP ; &gt; 38 ans dans le cours), marqueurs sériques, anomalies échographiques, antécédent d'enfant porteur, caryotype parental remanié (0,5 point par indication).</p>"},
 {n:"2017-I",k:"log",fig:IMG("tp-k1718.jpg","Caryotype inachevé 2017/2018","Contrôle 2017/2018. Les lettres manuscrites sont la réponse de la copie notée : cache-les avant de chercher."),
  q:"Contrôle 2017/2018. Échographie anormale, amniocentèse, caryotype du fœtus. Placer a à g, puis donner la formule, le sexe et le syndrome.",
  sol:"<p><b>Placement :</b> a et e → 4 ; c → 6 ; d → 7 ; b → 9 ; f → 12 ; g → 14 (g est un 14 qui porte un 21 fusionné).</p><p><b>Formule :</b> 46,XX,der(14;21)(q10;q10),+21 (la copie notée écrit 46,XX,t(14;21),+21 et a eu les points). <b>Sexe :</b> féminin. <b>Syndrome :</b> trisomie 21 par translocation robertsonienne.</p><p><b>Conduite :</b> caryotype des parents (un porteur équilibré 45,der(14;21) est possible).</p>"},
 {n:"2017-II",k:"log",q:"Contrôle 2017/2018. a) Définition du caryotype et étapes de sa réalisation. b) Signification de : 45,XY ; 45,X ; 46,X,i(Xq) ; 47,XY,+21 ; 46,XX,t(14;21),+21 ; 46,X,del(Xq). c) Indications du caryotype en diagnostic constitutionnel.",
  sol:"<p><b>a)</b> Représentation ordonnée de l'ensemble des chromosomes d'une cellule, classés par paires selon la taille, la position du centromère et les bandes. Étapes : prélèvement, culture, colchicine, choc hypotonique, fixation, étalement, coloration (bandes), classement.</p><p><b>b)</b> 45,XY : homme avec une monosomie (il manque un autosome ; ISCN complet : 45,XY,−n) ; 45,X : Turner ; 46,X,i(Xq) : isochromosome Xq ; 47,XY,+21 : garçon trisomique 21 libre ; 46,XX,t(14;21),+21 : fille trisomique 21 par translocation ; 46,X,del(Xq) : femme avec délétion du bras long d'un X.</p><p><b>c)</b> Infécondité, ambiguïté sexuelle (cours). La copie ajoute « consanguinité » : ce n'est pas une indication du cours.</p>"},
 {n:"2018-Q7",k:"log",fig:IMG("tp-q7.jpg","18 chromosomes à apparier","Contrôle 2018/2019, Q7. Les traits manuscrits sont la réponse de la copie notée."),
  q:"Contrôle 2018/2019 (30 min). Relier par un trait les chromosomes homologues. Barème : +0,5 par paire juste, −0,5 par paire non homologue reliée.",
  sol:"<p><b>Paires (copie notée 3/3) :</b> 1-4 ; 3-7 ; 2-13 ; 10-14 ; 9-15 ; 5-6.</p><p><b>Méthode :</b> même taille, même indice centromérique, même profil de bandes. Le 6 est courbé : redresse-le mentalement. <b>Attention au barème négatif :</b> ne relie que ce dont tu es sûr.</p>"}
]});

Object.assign(KLAB,{indications:"Indications du caryotype",technique:"Technique du caryotype",bandes:"Bandes G / R"});
})();
