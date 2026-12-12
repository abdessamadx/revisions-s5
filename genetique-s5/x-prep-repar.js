/* ===== Préparation 20/20 · Réparation de l'ADN (TD 3) ===== */
(function(){
const X={
 r1:["Dam méthyle l'adénine des sites GATC.","C'est Dcm qui méthyle la cytosine de CC(A/T)GG.","Méthylation post-réplicative : l'ADN reste hémiméthylé un court moment.","Elle a lieu après : c'est ce délai qui permet de reconnaître le nouveau brin."],
 r2:["Elle coupe le brin néosynthétisé, non méthylé.","Elle repère le GATC hémiméthylé.","C'est MutS qui reconnaît le mésappariement.","MutS-MutL active MutH."],
 r3:["Phénotype mutateur.","Aucun brin n'est méthylé.","Une fois sur deux, la mauvaise base est conservée.","La correction d'épreuves des polymérases (exo 3'→5') reste intacte."],
 r4:["G/T issu de la désamination de 5-méthylC.","Site de Dcm.","Vsr incise, Pol I resynthétise.","La photolyase répare les dimères."],
 r5:["Ordre du cours.","La glycosylase agit en premier.","Ce sont les protéines de la NER.","Photoréactivation, sans ligase."],
 r6:["MutM = glycosylase de la 8-oxo-G.","MutY retire le A mal placé.","MutY retire l'adénine, pas la GO.","GO-A → T-A à la réplication suivante."],
 r7:["Enzyme du cours.","Lumière visible (photons).","Réparation directe du dimère.","C'est la NER (UvrABC)."],
 r8:["Repère la lésion avec UvrB.","Forme le complexe de reconnaissance.","Fait les deux incisions.","RecA appartient à la recombinaison et au SOS."],
 r9:["12 à 13 nucléotides.","L'hélicase II libère le fragment.","Pol I puis ligase.","XP = défaut de NER."],
 r10:["Autosomique récessive.","Défaut de la NER.","XPA à XPG + XPV.","Le défaut de MMR correspond au HNPCC."],
 r11:["Répresseur des gènes SOS.","L'ADN simple brin active RecA.","RecA provoque le clivage de LexA.","Le SOS est infidèle : générateur d'erreurs."],
 r12:["10 % de survie contre 100 %.","1 mutation contre 400 : la mutagenèse UV dépend de RecA.","C'est l'inverse.","Sans RecA, pas de clivage de LexA, pas de SOS."],
 r13:["Même machine (excinucléase) : la voie est déjà perdue.","UvrB fait partie de l'excinucléase.","Il s'agit d'une seule voie.","RecA appartient à une autre voie."],
 r14:["0,25 / 0,75 = 1/3.","1/2 ne correspond à aucun calcul ici.","3 est le rapport inverse (hasard / solution A).","1/4 est l'erreur par position de la solution A, pas le rapport."],
 r15:["Recombinaison homologue.","Mésappariements.","Excision de nucléotides.","Fanconi : recombinaison homologue, pas photoréactivation."],
 r16:["Rétrocontrôle rapide.","LexA est un répresseur.","Tant que RecA est active, le LexA produit est clivé : il ne gêne pas l'induction.","LexA ne clive pas RecA."],
 r17:["La réplication reprend après le dimère.","Échange simple brin avec l'ADN parental.","RecA catalyse l'échange.","C'est la synthèse trans-dimérique (SOS) qui introduit les erreurs."]
};
const K={r1:"dam",r2:"mmr",r3:"dam",r4:"vsp",r5:"ber",r6:"go",r7:"photo",r8:"ner",r9:"ner",r10:"maladies-rep",r11:"sos",r12:"sos",r13:"epistasie",r14:"solA",r15:"maladies-rep",r16:"sos",r17:"recomb"};
QCM.forEach(q=>{ if(X[q.id]) q.x=X[q.id]; if(K[q.id]) q.k=K[q.id]; });

const ST3="TD 3 (en QCM)", SE="Niveau examen, construit sur le cours, les exceptions et les pièges";
const B=[
 {id:"rx1",l:2,src:ST3,k:"dam",q:"Les mutants dam⁻ ont une fréquence de mutation élevée.",
  o:["Chez dam⁻, aucun brin n'est méthylé","MutH ne peut plus reconnaître le brin nouveau","La correction se fait au hasard sur l'un ou l'autre brin","Le phénotype est mutateur","Chez dam⁻, MutS ne reconnaît plus les mésappariements"],a:[0,1,2,3],
  x:["Pas de méthylase Dam.","Il n'y a plus de GATC hémiméthylé.","Une fois sur deux, la mauvaise base est gardée.","Fréquence de mutation élevée.","MutS reconnaît toujours le mésappariement ; c'est le choix du brin qui est perdu."],
  n:"Rôle de Dam dans le MMR",p:"Croire que la reconnaissance du mésappariement est perdue.",r:"Dam sert à choisir le brin à corriger, pas à voir l'erreur."},
 {id:"rx2",l:3,src:ST3,k:"sos",q:"Système X : plus de plages de lyse du phage λ irradié sur X⁺ ; avec chloramphénicol, 0 % des dimères éliminés chez X⁻ et 50 % chez X⁺.",
  o:["Plus de plages sur X⁺ : X répare l'ADN du phage irradié","Avec chloramphénicol, seules les protéines déjà présentes agissent","Chez X⁻, 0 % sous chloramphénicol : les autres systèmes de réparation sont inductibles","Les 50 % éliminés chez X⁺ viennent de X, présent avant l'ajout : X est non inductible","X est inductible"],a:[0,1,2,3],
  x:["Le phage réparé se multiplie mieux.","Aucune protéine nouvelle n'est fabriquée.","Sans synthèse protéique, ils ne fonctionnent plus.","Conclusion du polycopié de correction (Pr Bousfiha).","Une enzyme inductible ne serait pas synthétisée sous chloramphénicol : on aurait 0 %, comme chez X⁻."],
  n:"Réparation inductible ou constitutive",p:"Conclure « inductible » parce que la réparation est incomplète.",r:"Ce qui marche encore sous chloramphénicol existait avant : constitutif."},
 {id:"rx3",l:3,src:ST3,k:"ner",q:"Souches polA⁻ : des doses d'UV plus faibles suffisent à induire des mutations.",
  o:["Sans Pol I, les brèches d'excision ne sont pas comblées","Les dimères non réparés sont contournés par le SOS, infidèle","Il faut moins d'UV pour induire des mutations chez polA⁻","uvrA⁻ se comporte comme polA⁻ vis-à-vis des doses mutagènes","Le sauvage est muté par des doses plus faibles que polA⁻"],a:[0,1,2,3],
  x:["Pol I comble les brèches de la NER et du MMR.","Ils restent au moment de la réplication.","La réparation fidèle est déficiente.","Pas d'excision : les lésions passent aussi par le SOS.","L'excision fidèle du sauvage demande des doses plus fortes pour être saturée."],
  n:"Pol I et dose mutagène",p:"Croire que moins de réparation = moins de mutations.",r:"Réparation fidèle déficiente → lésions confiées au SOS → mutations."},
 {id:"rx4",l:3,src:ST3,k:"epistasie",q:"Sensibilité aux UV : uvr simple ≈ uvr double, mais recA + uvr extrêmement sensible.",
  o:["uvrA uvrB ≈ uvrA : même voie (épistasie)","recA uvr très sensible : deux voies différentes (effet synergique)","RecA fait partie de l'excinucléase","Un double mutant d'une même voie est beaucoup plus sensible qu'un simple mutant","Quand une voie manque, l'autre prend en charge les dimères"],a:[0,1,4],
  x:["UvrA et UvrB forment la même machine.","Excision + recombinaison/SOS perdues en même temps.","RecA est dans la recombinaison et le SOS.","C'est le contraire : presque aucune différence.","Les deux voies se suppléent."],
  n:"Épistasie et synergie",p:"Confondre même voie et voies différentes.",r:"Même voie : pas d'effet additionnel ; voies différentes : effet synergique."},
 {id:"rx5",l:3,src:ST3,k:"sos",q:"Après UV : sauvage 100 % de survie, 400 mutations/10¹⁰ ; recA 10 %, 1 ; uvrA 10 %, 400 000.",
  o:["La mutagenèse UV dépend de RecA","L'étape dépendant de RecA (SOS, synthèse trans-dimérique) introduit le plus d'erreurs","Chez le sauvage, l'excision de nucléotides l'emporte","L'excision de nucléotides est la voie la plus infidèle","Sans UvrA, il y a 1000 fois plus de mutations que chez le sauvage"],a:[0,1,2,4],
  x:["Sans RecA : 1 mutation.","C'est elle qui fabrique les mutations.","Elle répare l'essentiel des dimères avant le SOS.","Elle est fidèle.","400 000/400."],
  n:"Quelle voie fait les mutations",p:"Attribuer les mutations à la NER.",r:"NER fidèle ; SOS (RecA) mutagène."},
 {id:"rx6",l:3,src:ST3,k:"solA",q:"« Solution A » en face des dimères (TT 60 %, TC/CT 30 %, CC 10 %).",
  o:["Erreur par position avec la solution A = 0,25","Erreur par position au hasard = 0,75","Rapport solution A / hasard = 1/3","C'est une mauvaise stratégie","Elle est efficace parce que les dimères contiennent surtout des T"],a:[0,1,2,4],
  x:["0,6 × 0 + 0,3 × ½ + 0,1 × 1.","3 bases sur 4 sont fausses.","0,25/0,75.","Trois fois moins de mutations qu'au hasard.","A est correct en face de T."],
  n:"Synthèse trans-dimérique",p:"Raisonner par dimère au lieu de par position.",r:"Compter les erreurs par position."},
 {id:"rx7",l:2,src:ST3,k:"sos",q:"Pourquoi lexA est-il fortement exprimé pendant la réponse SOS ?",
  o:["lexA est lui-même un gène SOS","Tant que RecA est activée, le LexA néosynthétisé est clivé","Le stock de LexA éteint vite le système quand l'ADN est réparé","Un SOS permanent serait mutagène","LexA active les gènes SOS"],a:[0,1,2,3],
  x:["Réprimé par sa propre protéine.","La forte synthèse ne gêne pas l'induction.","Dès que RecA s'inactive.","Il est infidèle.","LexA est un répresseur."],
  n:"Régulation du SOS",p:"Croire que LexA active.",r:"LexA réprime ; RecA activée provoque son clivage."},
 {id:"rx8",l:2,src:SE,k:"ber",q:"Quel système pour quelle lésion ?",
  o:["Dimère de pyrimidines : photoréactivation ou excision de nucléotides","Uracile dans l'ADN : excision de bases","Mésappariement de réplication : système Mut (MMR)","G/T issu de 5-méthylC dans CC(A/T)GG : VSP","8-oxo-G : photoréactivation"],a:[0,1,2,3],
  x:["Les deux voies existent chez E. coli.","Uracile-ADN glycosylase.","MutS, MutL, MutH.","Vsr.","Système GO (MutM, MutY), une excision de bases."],
  n:"Lésion → système",p:"Associer une lésion au mauvais système.",r:"Dimère : photolyase ou UvrABC ; base anormale : BER ; erreur de réplication : MMR."},
 {id:"rx9",l:2,src:SE,k:"ber",q:"Excision de bases (BER) :",
  o:["La glycosylase coupe la liaison N-glycosidique","Elle laisse un site AP","L'endonucléase AP coupe le squelette sucre-phosphate","La Pol III comble la brèche","La ligase scelle"],a:[0,1,2,4],
  x:["Base retirée.","Site sans base.","Incision du squelette.","C'est la Pol I.","Dernière étape."],
  n:"BER",p:"Inverser glycosylase et endonucléase AP ; citer la Pol III.",r:"Glycosylase → AP → endonucléase AP → Pol I → ligase."},
 {id:"rx10",l:2,src:SE,k:"mmr",q:"Système Mut (MMR) :",
  o:["MutS reconnaît le mésappariement","MutL relie MutS et MutH","MutH coupe le brin méthylé","Le système corrige le brin néosynthétisé","Il agit pendant la période d'hémiméthylation"],a:[0,1,3,4],
  x:["Reconnaissance.","Médiateur.","Elle coupe le brin non méthylé.","C'est lui qui porte l'erreur.","Avant que Dam ne méthyle le nouveau brin."],
  n:"MMR",p:"MutH coupe le brin méthylé.",r:"MutH coupe le brin NON méthylé."},
 {id:"rx11",l:2,src:SE,k:"photo",q:"Photoréactivation et excision de nucléotides :",
  o:["La photoréactivation est une réparation directe","Elle ne nécessite ni excision ni polymérase","La NER excise un oligonucléotide de 12 à 13 nucléotides","UvrC fait les deux incisions","La photolyase fonctionne dans l'obscurité"],a:[0,1,2,3],
  x:["Le dimère est clivé sur place.","Aucune base n'est retirée.","Valeur du cours.","UvrA + UvrB repèrent, UvrC incise.","Elle a besoin de lumière visible."],
  n:"Photoréactivation et NER",p:"Prêter une excision à la photoréactivation.",r:"Photoréactivation directe ; NER = excision de 12-13 nt."},
 {id:"rx12",l:2,src:SE,k:"sos",q:"Système SOS :",
  o:["Le SOS répare fidèlement les dimères","RecA clive l'ADN endommagé","RecA est activée par de l'ADN simple brin","Le SOS permet de poursuivre la réplication malgré les lésions","Le SOS est générateur d'erreurs"],a:[2,3,4],
  x:["Il tolère la lésion en faisant des erreurs.","RecA ne clive pas l'ADN : elle provoque le clivage de LexA.","Signal d'induction.","Synthèse trans-dimérique.","Infidèle."],
  n:"SOS",p:"Croire que le SOS répare.",r:"Le SOS ne répare pas : il tolère, au prix d'erreurs."},
 {id:"rx13",l:1,src:SE,k:"maladies-rep",q:"Maladies et défauts de réparation :",
  o:["Xeroderma pigmentosum : excision de nucléotides","HNPCC : réparation des mésappariements","BRCA1/2 : recombinaison homologue","Anémie de Fanconi : recombinaison homologue","Xeroderma pigmentosum : maladie autosomique dominante"],a:[0,1,2,3],
  x:["NER.","MMR.","Recombinaison.","Recombinaison.","Autosomique récessive."],
  n:"Maladies de la réparation",p:"Confondre XP et HNPCC.",r:"XP = NER ; HNPCC = MMR ; BRCA et Fanconi = recombinaison."},
 {id:"rx14",l:2,src:SE,k:"vsp",q:"Méthylases et VSP :",
  o:["Dam méthyle A de GATC","Dcm méthyle C de CC(A/T)GG","La désamination de 5-méthylC crée un mésappariement G/T","Vsr incise près du T mal apparié","Dcm sert à distinguer le brin parental dans le MMR"],a:[0,1,2,3],
  x:["Définition.","Définition.","5-méthylC → T.","Very short patch.","C'est Dam qui sert au MMR."],
  n:"Dam, Dcm, Vsr",p:"Échanger Dam et Dcm.",r:"Dam (A, GATC) : MMR ; Dcm (C, CC(A/T)GG) : VSP."},
 {id:"rx15",l:2,src:SE,k:"mmr",q:"Correction d'épreuves :",
  o:["Elle est assurée par l'exonucléase 3'→5'","Elle corrige environ 99 % des erreurs","Elle agit pendant la synthèse","Elle est assurée par MutH","Elle existe encore chez un mutant dam⁻"],a:[0,1,2,4],
  x:["Sous-unité ε de la Pol III.","Ordre de grandeur du cours.","La polymérase revient en arrière.","MutH appartient au MMR, après la réplication.","Elle ne dépend pas de la méthylation."],
  n:"Correction d'épreuves",p:"La confondre avec le MMR.",r:"Correction d'épreuves (pendant) ≠ MMR (après)."},
 {id:"rx16",l:3,src:SE,k:"recomb",q:"Réparation post-réplicative par recombinaison :",
  o:["La réplication reprend après le dimère et laisse un trou","Le trou est comblé par échange avec le brin parental homologue","RecA est nécessaire","Cette voie introduit beaucoup d'erreurs","Le dimère est retiré de l'ADN par la recombinaison"],a:[0,1,2],
  x:["Initiation post-dimérique.","Échange simple brin.","RecA catalyse l'échange.","C'est la synthèse trans-dimérique qui fait les erreurs.","Le dimère reste ; il sera excisé plus tard."],
  n:"Recombinaison post-réplicative",p:"Croire qu'elle enlève le dimère.",r:"Recombinaison : tolère et comble ; elle ne retire pas la lésion."},
 {id:"rx17",l:2,src:SE,k:"go",q:"Système GO :",
  o:["MutM retire la 8-oxo-G appariée à C","MutY retire l'adénine placée en face de GO","Sans MutY, GO-A conduit à T-A","MutY est une glycosylase","MutM est une photolyase"],a:[0,1,2,3],
  x:["Glycosylase de la GO.","Adénine glycosylase.","Transversion.","Adénine glycosylase.","C'est une glycosylase."],
  n:"Système GO",p:"Inverser MutM et MutY.",r:"MutM retire GO ; MutY retire le A en face de GO."},
 {id:"rx18",l:3,src:SE,k:"ner",q:"Un mutant uvrA⁻ est irradié aux UV. Lesquelles sont exactes ?",
  o:["Il élimine normalement les dimères par excision","Il produit moins de mutations que le sauvage","Il est moins sensible aux UV que le sauvage","Son défaut correspond au HNPCC chez l'homme","Un double mutant uvrA uvrB est beaucoup plus sensible que uvrA seul"],a:[],
  x:["Pas d'excinucléase.","400 000 contre 400.","10 % de survie.","Il correspond au xeroderma pigmentosum.","Même voie : à peine plus sensible."],
  n:"Phénotype uvr",p:"Toutes fausses : ne rien cocher.",r:"uvr⁻ : sensible aux UV, très mutable (tout passe par le SOS)."}
];
B.forEach(q=>{ q.c="repar"; q.e=(q.r||"")+(q.p?" Piège : "+q.p:""); QCM.push(q); });

const td=TD.find(t=>t.id==="td3");
if(td){ const det=(t,a)=>`<details style="margin-top:8px"><summary><b>Variante plus difficile</b></summary><p>${t}</p><p><b>Réponse :</b> ${a}</p></details>`;
 const V={"1":["Que se passerait-il chez un mutant mutH⁻ ?","Le brin nouveau n'est plus coupé : MMR inactif, <b>phénotype mutateur</b>."],
  "2":["Et si X⁺ n'éliminait plus aucun dimère sous chloramphénicol ?","X serait <b>inductible</b> : il doit être synthétisé après les dommages."],
  "3":["Que prévoir chez un double mutant polA⁻ recA⁻ ?","Très sensible aux UV : <b>ni réparation fidèle complète ni SOS</b> ; la cellule meurt plutôt que de muter."],
  "4":["uvrA recA ou uvrA uvrB : lequel meurt aux plus faibles doses ?","<b>uvrA recA</b> (deux voies perdues)."],
  "4a":["Chez un mutant dont LexA n'est pas clivable ?","Pas d'induction SOS : <b>très peu de mutations UV</b> et plus de sensibilité."],
  "4b":["Si tous les dimères étaient CC, la solution A serait-elle bonne ?","Erreur 1 par position contre 0,75 au hasard : rapport <b>4/3</b>, mauvaise stratégie."],
  "5":["Que se passerait-il avec un LexA non clivable ?","Les gènes SOS ne seraient <b>jamais induits</b>."]};
 td.qs.forEach(q=>{ const v=V[q.n]; if(v) q.sol+=det(v[0],v[1]); }); }

const a=AUDIT.find(x=>x.c[0]==="repar"); if(a) a.gap="Banque d'examen faite : 17 QCM corrigés proposition par proposition + 18 nouveaux (7 tirés du TD 3) ; variantes ajoutées au TD 3.";
Object.assign(KLAB,{dam:"Dam et choix du brin",mmr:"MMR et correction d'épreuves",vsp:"VSP, Dcm, Vsr",ber:"Excision de bases",go:"Système GO",photo:"Photoréactivation",ner:"Excision de nucléotides (Uvr)","maladies-rep":"Maladies de la réparation",sos:"Système SOS",epistasie:"Épistasie et synergie",solA:"Solution A",recomb:"Recombinaison post-réplicative"});
route();
})();
