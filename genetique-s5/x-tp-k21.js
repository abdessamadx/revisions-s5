/* ===== TP caryotype officiel 2020-2021 (Pr Malki, Pr Bousfiha) : cours, atlas, exercices ===== */
(function(){
const IM=(f,cap,w=760)=>`<figure style="margin:8px 0"><img src="${f}" alt="${cap.replace(/<[^>]+>/g,'')}" loading="lazy" style="width:100%;max-width:${w}px;height:auto;display:block;border:1px solid var(--line);border-radius:8px;background:#fff"><figcaption class="small muted" style="margin-top:4px">${cap}</figcaption></figure>`;
const ATLAS=[
 ["k21-07a.jpg","Caryotypes normaux en bandes R : 46,XY et 46,XX.","Normal : 22 paires d'autosomes + XY ou XX. Bandes R : marquage inverse des bandes G."],
 ["k21-07b.jpg","47,XY,+21 : trisomie 21 libre et homogène (encadré : les trois 21).","Nombre ; déséquilibrée ; accident de méiose (non-disjonction), en général non hérité."],
 ["k21-08a.jpg","46,XY[40]/47,XY,+21[60] : trisomie 21 en mosaïque.","Deux clones (40 cellules normales, 60 trisomiques) ; accident mitotique post-zygotique."],
 ["k21-08b.jpg","46,XX,der(21;21)(q10;q10),+21 : trisomie 21 par translocation robertsonienne 21;21 (flèche).","46 chromosomes mais trois 21q ; si un parent porte la rob(21;21), tous ses enfants viables sont trisomiques."],
 ["k21-09a.jpg","46,XX,t(14;21),+21 : trisomie 21 par translocation 14;21 (un 14 normal + un 21 transloqué sur un 14).","Structure ; déséquilibrée ; caryotype des parents."],
 ["k21-09b.jpg","45,XY,der(14;21) : translocation (14;21) équilibrée.","Porteur sain à 45 chromosomes ; risque de trisomie 21 et de fausses couches dans la descendance."],
 ["k21-10a.jpg","Translocation réciproque t(9;17)(q12;p13) (flèche rouge).","Échange de segments entre deux chromosomes non homologues ; équilibrée chez le porteur."],
 ["k21-10b.jpg","47,XX,+13 : trisomie 13 libre (syndrome de Patau).","Nombre ; déséquilibrée."],
 ["k21-11a.jpg","45,X : syndrome de Turner (un seul X, flèche).","Monosomie complète du X ; femme."],
 ["k21-11b.jpg","46,X,i(Xq) : isochromosome Xq.","Monosomie Xp + trisomie Xq ; Turner malgré 46 chromosomes."],
 ["k21-12a.jpg","46,X,del(Xq) : délétion partielle du bras long d'un X (flèche).","Monosomie partielle Xq ; déséquilibrée."],
 ["k21-12b.jpg","46,X,r(X) : caryotype féminin avec un anneau de l'X (flèche).","Cassure aux deux extrémités puis soudure : perte des extrémités ; déséquilibré."],
 ["k21-13a.jpg","47,XXY : syndrome de Klinefelter (entouré).","Homme ; nombre ; infertilité."],
 ["k21-13b.jpg","47,XXX : trisomie X, triple X (entouré).","Femme ; phénotype souvent normal."],
 ["k21-14a.jpg","47,XYY : syndrome « double Y » (entouré).","Homme ; non-disjonction en méiose II paternelle."],
 ["k21-14b.jpg","Plaque métaphasique avant classement.","Point de départ : compter les chromosomes, puis classer par paires."],
 ["k21-15a.jpg","Caryotype classé : formule 46,XY.","Exemple de classement complet (taille, centromère, bandes)."]];
TPD.cours.cyto.push({h:"TP caryotype officiel 2020-2021",b:`
<p class="muted">D'après le document du TP « Caryotype humain : technique et indications » (Pr Abderrahim Malki, Pr Amale Bousfiha, 2020-2021).</p>
<h4>TP officiel 1. Définition et indications</h4>
<p>Le caryotype est une technique qui permet l'étude des chromosomes d'un individu par microscopie. En génétique médicale, il met en évidence des remaniements chromosomiques <b>équilibrés</b> (ni perte ni gain de matériel génétique) ou <b>déséquilibrés</b>.</p>
<table><tr><th>Diagnostic prénatal</th><th>Diagnostic constitutionnel</th><th>Cancérologie</th></tr>
<tr><td>Âge maternel <b>&gt; 36 ans</b> (document du TP ; le cours de cytogénétique écrit &gt; 38 ans) ; risque significatif après dosage des marqueurs sériques ; anomalies morphologiques à l'échographie ; antécédent d'enfant porteur d'une anomalie chromosomique ; caryotype parental remanié</td><td>Infécondité ; ambiguïté sexuelle</td><td>Recherche de remaniements chromosomiques</td></tr></table>
<h4>TP officiel 2. Prélèvements</h4>
<table><tr><th>Postnatal</th><th>Prénatal</th></tr><tr><td>Sang veineux (lymphocytes) ; fibroblastes de la peau ; moelle osseuse</td><td>Amniocytes (liquide amniotique) ; trophoblastes des villosités choriales (placenta) ; lymphocytes du sang fœtal</td></tr></table>
<p>Prélèvement sous contrôle échographique (aiguille, sonde). Culture cellulaire <b>stérile</b> (antibiotiques), de <b>1 à 3 semaines</b> pour les cellules fœtales.</p>
<h4>TP officiel 3. Les étapes techniques (document du TP)</h4>
<ol><li><b>Mise en culture</b> : le sang total est incubé <b>48 à 72 heures</b> dans un milieu contenant une <b>lectine à fort pouvoir mitogène</b>, la phytohémagglutinine (<b>PHA</b>), qui stimule la croissance des <b>lymphocytes T</b>.</li>
<li><b>Arrêt des divisions en métaphase</b> : la <b>colchicine</b> empêche la polymérisation de la tubuline, donc la formation du fuseau mitotique.</li>
<li><b>Choc hypotonique</b> : gonflement des cellules par différence de pression osmotique ; les membranes cytoplasmique et nucléaire sont <b>fragilisées</b>.</li>
<li><b>Fixation</b> : les constituants cellulaires sont fixés par un fixateur, par exemple un mélange <b>acide acétique / méthanol</b>.</li>
<li><b>Étalement sur lame</b> : on laisse tomber quelques gouttes sur une lame de verre → éclatement des membranes fragilisées, libération des chromosomes.</li>
<li><b>Dénaturation</b> : par la <b>chaleur</b> → <b>bandes R</b> (lames dans un bac de <b>tampon phosphate</b>, au bain-marie à <b>87,5 °C</b> pendant <b>10 à 20 min</b>) ; par <b>digestion enzymatique</b> des protéines chromosomiques à la <b>trypsine</b> → <b>bandes G</b>. Sans dénaturation : coloration uniforme (bandes S).</li>
<li><b>Coloration</b> au <b>Giemsa</b> ; lames rincées à l'eau et séchées <b>verticalement à l'air</b>. Les chromosomes prennent un aspect <b>rose violacé, non homogène</b> du fait de la dénaturation : succession de bandes transversales sombres et claires.</li>
<li><b>Photographie des métaphases</b> : lames observées au microscope couplé à un appareil photographique.</li></ol>
<p><b>Classement</b> des chromosomes d'une plaque métaphasique (46 chromosomes) selon : la <b>taille</b>, la <b>position du centromère</b> et le <b>« code-barre »</b> (profil de bandes).</p>
<h4>TP officiel 4. Atlas des caryotypes du TP</h4>
<p>Les caryotypes projetés pendant le TP, avec leur formule. Entraîne-toi : cache la légende, compte, repère la paire anormale (encadrés, cercles et flèches du prof), écris la formule, puis vérifie.</p>
${ATLAS.map(([f,cap,ex])=>`<details style="margin:8px 0" class="tpcard"><summary><b>${cap.split(" : ")[0].split(" (")[0]}</b> <span class="small muted">· voir le caryotype</span></summary>${IM(f,cap)}<p class="small"><b>Interprétation :</b> ${ex}</p></details>`).join("")}`});

/* Tous les caryotypes du document, en exercice d'interprétation (légendes et repères du prof masqués) */
TPD.ex.cyto.unshift({id:"tdk21q",t:"TP caryotype 2020-2021 · les 16 caryotypes du document à interpréter",qs:ATLAS.filter(x=>!/14b/.test(x[0])).map(([f,cap,ex],i)=>({n:"K"+(i+1),k:"log",q:"Interprète ce caryotype (bandes R ou G) : compte les chromosomes, donne le sexe, repère la ou les paires anormales, écris la formule chromosomique, puis la conséquence.",fig:IM(f.replace("k21-","k21q-"),"Caryotype "+(i+1)+" du document du TP (légendes, cercles et flèches du prof masqués)",760),sol:IM(f,"Correction : la diapositive du prof",760)+`<p><b>${cap}</b></p><p>${ex}</p>`}))});
/* Exercices officiels du TP */
const EXS=[
 ["1","Retrouver le chromosome homologue de chaque chromosome a à g (caryotype partiel 46,XY).","k21-15b.jpg","k21-16a.jpg","Compare d'abord la taille, puis la position du centromère, puis les bandes ; la correction du prof (image) place chaque lettre sous son homologue."],
 ["2","1) Classer les chromosomes a à i. 2) Trouver la formule chromosomique.","k21-16b.jpg","k21-17a.jpg","Formule : <b>46,XY,t(14;21),+21</b> (ISCN actuel : 46,XY,der(14;21)(q10;q10),+21) : trisomie 21 par translocation robertsonienne. Classement du prof : a → X ; b et h → 21 ; c et e → 14 ; d → 7 ; f → 19 ; g → 4 ; i → 12. Dans la paire 14, <b>e</b> (plus long, avec un petit bloc en plus en haut) est le <b>14 qui porte un 21</b> (der(14;21)) ; c est le 14 normal. Compte des 21 : 2 libres (b, h) + 1 attaché au 14 = 3 copies du 21 avec 46 chromosomes."],
 ["3","Retrouver le chromosome homologue (a à e) parmi les paires 6 à 10.","k21-17b.jpg","k21-18a.jpg","Correction du prof : c → 6 ; d → 7 ; b → 8 ; e → 9 ; a → 10."],
 ["4","Retrouver le chromosome homologue (a à h) dans les paires 11 à Y.","k21-18b.jpg","k21-19a.jpg","Voir la correction : chaque lettre est placée à côté de son homologue (groupes C à G et X)."],
 ["5","Retrouver et classer les paires chromosomiques homologues (a à j) en paires 1 à 5.","k21-19b.jpg","k21-20a.jpg","Correction : paire 1 = c + g ; paire 2 = b + e ; paire 3 = d + j ; paire 4 = a + i ; paire 5 = f + h."],
 ["6","Retrouver le chromosome homologue (a à e) puis donner la formule chromosomique.","k21-20b.jpg","k21-21a.jpg","Formule : <b>45,XX,t(13;14)</b> (le prof écrit t(13-14) ; ISCN : 45,XX,der(13;14)(q10;q10)) : femme porteuse saine d'une translocation robertsonienne 13;14, équilibrée."],
 ["7","Compléter le caryotype partiel en retrouvant les chromosomes homologues manquants (a à h), puis donner la formule.","k21-21b.jpg","k21-22a.jpg","Formule : <b>46,XY,4p-</b> (ISCN : 46,XY,del(4)(p…)) : délétion du bras court d'un chromosome 4 → syndrome de Wolf-Hirschhorn (monosomie partielle 4p)."]];
TPD.ex.cyto.unshift({id:"tdk21",t:"TP caryotype 2020-2021 · exercices officiels du prof",qs:EXS.map(([n,q,fe,fs,txt])=>({n:"Ex "+n,k:"log",q,fig:IM(fe,"Exercice "+n+" (document du TP)",700),sol:IM(fs,"Correction du prof, exercice "+n,700)+`<p>${txt}</p>`}))});

/* QCM tirés du document officiel */
const S="Document officiel du TP caryotype 2020-2021 (Pr Malki, Pr Bousfiha)";
[{id:"tpk1",l:2,k:"technique",q:"Mise en culture et arrêt en métaphase (document du TP) :",o:["Le sang total est incubé 48 à 72 heures","La PHA est une lectine à fort pouvoir mitogène qui stimule les lymphocytes T","La colchicine empêche la polymérisation de la tubuline","La culture des cellules fœtales dure 1 à 3 semaines, en conditions stériles avec antibiotiques","La PHA bloque les cellules en métaphase"],a:[0,1,2,3],x:["Durée du document.","Définition du document.","Pas de fuseau mitotique.","Amniocytes, trophoblastes.","C'est la colchicine."],n:"Culture",p:"Inverser PHA et colchicine.",r:"PHA lance, colchicine arrête."},
 {id:"tpk2",l:2,k:"bandes",q:"Dénaturation et coloration (document du TP) :",o:["Bandes R : tampon phosphate, bain-marie à 87,5 °C pendant 10 à 20 min","Bandes G : digestion des protéines chromosomiques par la trypsine","Coloration au Giemsa : aspect rose violacé non homogène","Les lames sont séchées verticalement à l'air","Bandes R : digestion par la trypsine"],a:[0,1,2,3],x:["Dénaturation thermique.","Dénaturation enzymatique.","Bandes sombres et claires.","Après rinçage à l'eau.","C'est la chaleur pour R."],n:"Bandes",p:"Inverser chaleur et trypsine.",r:"R = chaleur (87,5 °C) ; G = trypsine."},
 {id:"tpk3",l:2,k:"prelev",q:"Prélèvements (document du TP) :",o:["Postnatal : sang veineux, fibroblastes de la peau, moelle osseuse","Prénatal : amniocytes, trophoblastes des villosités choriales, lymphocytes du sang fœtal","Le prélèvement prénatal se fait sous contrôle échographique","Les fibroblastes de la peau sont un prélèvement prénatal","La moelle osseuse est un prélèvement prénatal"],a:[0,1,2],x:["Liste du document.","Liste du document.","Aiguille et sonde.","Postnatal.","Postnatal."],n:"Prélèvements",p:"Mélanger pré- et postnatal.",r:"Prénatal : liquide amniotique, villosités, sang fœtal."},
 {id:"tpk4",l:2,k:"technique",q:"Choc hypotonique, fixation, étalement (document du TP) :",o:["Le choc hypotonique fait gonfler les cellules par différence de pression osmotique","Il fragilise les membranes cytoplasmique et nucléaire","La fixation utilise par exemple un mélange acide acétique / méthanol","L'étalement fait éclater les membranes fragilisées et libère les chromosomes","La fixation précède le choc hypotonique"],a:[0,1,2,3],x:["Osmose.","Préparation de l'étalement.","Fixateur du document.","Gouttes sur lame.","Choc AVANT fixation."],n:"Étapes",p:"L'ordre choc / fixation.",r:"Choc hypotonique → fixation → étalement."},
 {id:"tpk5",l:3,k:"nombre",q:"Formules du document du TP :",o:["46,XY[40]/47,XY,+21[60] : mosaïque","46,XX,der(21;21)(q10;q10),+21 : trisomie 21 par translocation 21;21","45,XY,der(14;21) : translocation équilibrée","46,XY,4p- : délétion du bras court du 4","45,XX,t(13;14) : monosomie 13"],a:[0,1,2,3],x:["40 normales, 60 trisomiques.","Trois 21q.","Porteur sain.","Wolf-Hirschhorn.","Robertsonienne équilibrée : femme porteuse saine."],n:"Formules du TP",p:"Lire 45 comme une monosomie.",r:"45 + rob = porteur équilibré."},
 {id:"tpk6",l:2,k:"indications",q:"Indications du caryotype (document du TP) :",o:["Âge maternel > 36 ans","Caryotype parental remanié","Infécondité","Ambiguïté sexuelle","Recherche de mutations ponctuelles"],a:[0,1,2,3],x:["Seuil du document du TP (38 ans dans le cours).","Prénatal.","Constitutionnel.","Constitutionnel.","Invisible au caryotype."],n:"Indications",p:"Le seuil d'âge.",r:"TP : > 36 ans ; cours : > 38 ans."}
].forEach(q=>{ q.c="cyto"; q.src=S; q.e=(q.r||"")+(q.p?" Piège : "+q.p:""); TPD.qcm.cyto.push(q); });
})();
