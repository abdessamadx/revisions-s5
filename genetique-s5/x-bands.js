/* ===== Bandes G et bandes R : description des 24 chromosomes (22 autosomes + X + Y) ===== */
(function(){
const IM=(f,cap)=>`<figure style="margin:6px 0"><img src="${f}" alt="${cap}" loading="lazy" style="width:100%;height:auto;display:block;border:1px solid var(--line);border-radius:8px;background:#fff"><figcaption class="small muted">${cap}</figcaption></figure>`;
/* [chr, groupe, taille (Mb, approx.), centromère, repères en bandes G, en bandes R, à savoir] */
const C=[
 ["1","A","≈ 248 (le plus grand)","Métacentrique","Bras p : moitié proximale à bandes sombres, moitié distale pâle. Bloc d'hétérochromatine juste sous le centromère en 1q12 (taille variable selon les individus). 1q : bandes sombres régulières.","Inverse : la partie distale de 1p devient sombre ; extrémités (télomères) sombres.","Hétérochromatine 1qh variable : polymorphisme normal, pas une anomalie."],
 ["2","A","≈ 242","Submétacentrique","Grand, nombreuses bandes sombres régulièrement réparties sur les deux bras ; pas de bloc d'hétérochromatine.","Inverse, profil régulier.","Le seul grand submétacentrique du groupe A."],
 ["3","A","≈ 198","Métacentrique","Profil presque symétrique « en papillon » : groupe de bandes sombres au milieu de chaque bras, extrémités pâles, région centromérique sombre.","Inverse : extrémités sombres, milieu des bras clair.","Symétrie p/q : repère d'une inversion péricentrique si elle est rompue."],
 ["4","B","≈ 190","Submétacentrique (p court)","Bras q avec de nombreuses bandes sombres de même intensité, réparties régulièrement (aspect « strié ») ; p court avec 1-2 bandes.","Inverse.","Différence avec le 5 : 4q régulier, sans grand bloc clair. Délétion 4p : Wolf-Hirschhorn (exercice 7 du TP)."],
 ["5","B","≈ 181","Submétacentrique","5p : une bande sombre bien visible au milieu (5p14) ; 5q : bloc de bandes sombres au milieu, zone pâle distale (5q31) puis bandes sombres terminales.","Inverse.","Délétion 5p15 : maladie du cri du chat."],
 ["6","C","≈ 171","Submétacentrique","6p : large bande pâle au milieu du bras court (6p21, région HLA), « fenêtre claire » caractéristique ; 6q : bandes sombres réparties.","La « fenêtre » 6p21 devient sombre.","Reconnaissable grâce à 6p21 clair en G."],
 ["7","C","≈ 159","Submétacentrique","Bande sombre distale bien marquée sur 7p (7p21) ; 7q : deux bandes sombres nettes (7q21 et 7q31), extrémité 7q36 pâle.","Inverse : extrémité de 7p claire.","Proche du X en taille : le distinguer par ses bandes."],
 ["8","C","≈ 145","Submétacentrique","Profil assez uniforme : 8p avec 2 bandes sombres ; 8q avec des bandes sombres régulièrement espacées, sans repère très marqué.","Inverse.","Un des C les plus difficiles : procéder par élimination."],
 ["9","C","≈ 138","Submétacentrique","Région d'hétérochromatine juste sous le centromère (9q12, pâle en G, de taille variable) ; 9p avec 2 bandes sombres ; 9q distal surtout pâle.","Inverse.","inv(9)(p12q13) : variant fréquent sans effet. 9q34 : point de cassure du Philadelphie t(9;22)."],
 ["10","C","≈ 134","Submétacentrique","10q : trois bandes sombres nettes et régulièrement espacées ; 10p : bande sombre proximale.","Inverse.","Repère : les 3 bandes de 10q."],
 ["11","C","≈ 135","Submétacentrique (centromère plus central que le 12)","11p : bande sombre au milieu ; 11q : bandes sombres surtout dans la moitié proximale-médiane, zone pâle près du centromère.","Inverse.","Comparé au 12 : p plus long, q pâle près du centromère."],
 ["12","C","≈ 133","Submétacentrique (p court)","12p court avec une bande sombre ; 12q : bandes sombres près du centromère, puis zone pâle, puis bandes distales.","Inverse.","Comparé au 11 : p plus court, q sombre près du centromère."],
 ["13","D","≈ 114","Acrocentrique (satellites sur p)","Bras q à bandes sombres surtout dans sa moitié distale (q21 à q31) : le 13 est « sombre en bas ».","Moitié distale claire, proximale sombre.","Trisomie 13 (Patau) ; rob(13;14), la robertsonienne la plus fréquente."],
 ["14","D","≈ 107","Acrocentrique (satellites)","Bande sombre proximale (14q21) et bande sombre distale (14q31), zone pâle entre les deux.","Inverse.","rob(14;21) : trisomie 21 par translocation."],
 ["15","D","≈ 102","Acrocentrique (satellites)","Bandes sombres dans la partie proximale-médiane de q (15q21), partie distale pâle : le 15 est « sombre en haut ».","Inverse.","Ordre des D : 13 sombre en bas, 14 deux bandes, 15 sombre en haut."],
 ["16","E","≈ 90","Métacentrique (presque)","Hétérochromatine variable sous le centromère (16q11.2) ; 16p pâle avec une bande ; 16q avec 2 bandes sombres.","Inverse.","16qh variable : polymorphisme normal."],
 ["17","E","≈ 83","Submétacentrique","17p court ; 17q : zone pâle proximale (17q21) puis bande sombre distale (17q22-q24), extrémité pâle.","Inverse : 17q21 sombre.","Gènes BRCA1 (17q21), TP53 (17p13)."],
 ["18","E","≈ 80","Submétacentrique (p très court)","18q : bandes sombres proximale (18q12) et distale (18q21-q22) bien marquées ; 18p court et pâle.","Inverse.","Trisomie 18 (Edwards)."],
 ["19","F","≈ 59","Métacentrique","Presque entièrement pâle en G (riche en G-C et en gènes) ; seule la région centromérique est sombre.","Presque entièrement sombre en R.","Le meilleur exemple du marquage inverse G/R."],
 ["20","F","≈ 64","Métacentrique","20p plutôt sombre ; 20q plutôt pâle.","Inverse : 20p clair, 20q sombre.","Comparé au 19 : un bras sombre en G."],
 ["21","G","≈ 47 (le plus petit)","Acrocentrique (satellites)","Une bande sombre bien visible dans la partie proximale de q (21q21), extrémité distale pâle.","Inverse : extrémité distale sombre.","Plus petit que le 22, malgré son numéro. Trisomie 21."],
 ["22","G","≈ 51","Acrocentrique (satellites)","Plus pâle que le 21 ; petite bande sombre au milieu de 22q (22q12).","Plutôt sombre.","22q11.2 : microdélétion DiGeorge ; t(9;22) : chromosome Philadelphie."],
 ["X","C (taille)","≈ 156","Submétacentrique","Profil symétrique : une bande sombre au milieu de Xp (Xp21) et une au milieu de Xq (Xq21).","Inverse.","Taille entre le 7 et le 8 ; un X chez l'homme, deux chez la femme."],
 ["Y","G (taille)","≈ 57","Acrocentrique, sans satellites","Bras q avec une partie distale hétérochromatique (Yq12) de longueur très variable entre individus, souvent pâle et floue ; bras p court.","Variable.","Les chromatides de Yq sont souvent parallèles et rapprochées. Taille variable : polymorphisme normal."]];
const TBL=`<div class="tbl"><table><tr><th>Chr.</th><th>Groupe</th><th>Taille (Mb)</th><th>Centromère</th><th>Repères en bandes G</th><th>En bandes R</th><th>À savoir</th></tr>${C.map(r=>`<tr><td><b>${r[0]}</b></td>${r.slice(1).map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</table></div>`;
const BODY=`
<p class="muted">Synthèse des repères classiques de cytogénétique (complément général : le cours et le document du TP donnent les principes, pas la description de chaque chromosome). Les numéros de bandes (5p14, 6p21…) sont ceux de la nomenclature ISCN ; à ton niveau, retiens surtout la forme et la répartition des bandes.</p>
<h4>Bandes G et bandes R : le principe</h4>
<table><tr><th></th><th>Bandes G</th><th>Bandes R</th></tr>
<tr><td>Traitement</td><td>Dénaturation <b>enzymatique</b> des protéines par la <b>trypsine</b>, puis Giemsa</td><td>Dénaturation <b>thermique</b> : tampon phosphate, bain-marie à <b>87,5 °C</b>, 10 à 20 min, puis Giemsa (document du TP)</td></tr>
<tr><td>Bandes sombres</td><td>Régions riches en <b>A-T</b>, pauvres en gènes, à réplication tardive</td><td>Régions riches en <b>G-C</b>, riches en gènes, à réplication précoce</td></tr>
<tr><td>Relation</td><td colspan="2"><b>Marquage inverse (réciproque)</b> : une bande sombre en G est claire en R, et inversement. Les deux techniques donnent le même nombre de bandes.</td></tr>
<tr><td>Extrémités</td><td>Souvent pâles</td><td>Souvent <b>sombres</b> : les R sont meilleures pour voir une petite délétion terminale</td></tr>
<tr><td>Usage</td><td>La plus utilisée dans le monde</td><td>Très utilisée en France et au Maghreb ; caryotypes du TP « en bandes R »</td></tr></table>
<p><b>Hétérochromatine constitutive</b> (1q12, 9q12, 16q11.2, Yq12) : régions de taille variable d'un individu à l'autre (polymorphismes normaux), mises en évidence par les <b>bandes C</b>. Une variation de taille de ces régions n'est pas une anomalie.</p>
<h4>Les 7 groupes (taille + centromère)</h4>
<table><tr><th>Groupe</th><th>Chromosomes</th><th>Description</th></tr>
<tr><td>A</td><td>1, 2, 3</td><td>Les plus grands ; 1 et 3 métacentriques, 2 submétacentrique</td></tr>
<tr><td>B</td><td>4, 5</td><td>Grands submétacentriques, bras p court</td></tr>
<tr><td>C</td><td>6 à 12 + X</td><td>Moyens, submétacentriques</td></tr>
<tr><td>D</td><td>13, 14, 15</td><td>Moyens acrocentriques avec satellites</td></tr>
<tr><td>E</td><td>16, 17, 18</td><td>Petits ; 16 métacentrique, 17 et 18 submétacentriques</td></tr>
<tr><td>F</td><td>19, 20</td><td>Petits métacentriques</td></tr>
<tr><td>G</td><td>21, 22 + Y</td><td>Les plus petits, acrocentriques ; 21 et 22 avec satellites, Y sans</td></tr></table>
<h4>Comparer : bandes R et bandes G sur les caryotypes du TP</h4>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:8px">${IM("k21-07a.jpg","Bandes R (document du TP) : 46,XY et 46,XX")}${IM("k21-13b.jpg","Bandes G (document du TP) : 47,XXX")}</div>
<p class="small">Regarde le 19 (clair en G, sombre en R) et les extrémités des chromosomes (sombres en R).</p>
<h4>Les 24 chromosomes, un par un</h4>
${TBL}
<h4>Méthode pour classer une plaque</h4>
<ol><li>Compter (46 ?).</li><li>Trier par <b>groupe</b> : taille et position du centromère.</li><li>Dans un groupe, apparier par le <b>profil de bandes</b> (« code-barre ») : 4 contre 5 (4q strié régulier / 5q bloc central), 6 (fenêtre 6p21), 7 (bande distale 7p), 9 (hétérochromatine 9q12), 10 (trois bandes q), 11 contre 12 (longueur de p), D : 13 sombre en bas, 14 deux bandes, 15 sombre en haut ; 19 pâle contre 20 à bras p sombre (en G) ; 21 plus petit que 22.</li><li>Placer X et Y en dernier ; vérifier que chaque paire a deux membres identiques.</li></ol>`;
TPD.cours.cyto.push({h:"Bandes G et R",b:BODY.replace(/<h4>/g,"<h4>Bandes · ")});
CH.cyto.sections.push({h:"10. Bandes G et bandes R : reconnaître chaque chromosome",k:["mem"],b:BODY.replace(/<h4>/g,'<h4 style="margin-top:14px">')});
const S="Repères de cytogénétique (complément général) + document du TP";
[{id:"bd1",l:2,k:"bandes",q:"Bandes G et R :",o:["Bandes G : dénaturation à la trypsine","Bandes R : dénaturation par la chaleur (87,5 °C)","Une bande sombre en G est claire en R","En G, les bandes sombres sont riches en G-C","Les extrémités des chromosomes sont souvent sombres en R"],a:[0,1,2,4],x:["Enzymatique.","Thermique.","Marquage réciproque.","Riches en A-T en G.","Utile pour les délétions terminales."],n:"G / R",p:"Inverser A-T et G-C.",r:"G sombre = A-T ; R sombre = G-C."},
 {id:"bd2",l:2,k:"classif",q:"Groupes de chromosomes :",o:["Groupe A : 1, 2, 3","Groupe D : 13, 14, 15, acrocentriques à satellites","Groupe G : 21, 22 et Y","Groupe F : 19 et 20, petits métacentriques","Le X appartient au groupe E"],a:[0,1,2,3],x:["Les plus grands.","Satellites sur p.","Y sans satellites.","Petits métacentriques.","Il a la taille d'un C."],n:"Groupes",p:"Classer le X en E.",r:"X ~ C ; Y ~ G."},
 {id:"bd3",l:3,k:"classif",q:"Repères de bandes G :",o:["Le 19 est presque entièrement pâle","Le 6 a une bande pâle caractéristique au milieu de 6p (6p21)","Le 9 a une région d'hétérochromatine sous le centromère (9q12)","Le 21 est plus grand que le 22","Le 13 a ses bandes sombres surtout dans la moitié distale de q"],a:[0,1,2,4],x:["Riche en G-C.","Région HLA.","Taille variable.","Le 21 est le plus petit.","« Sombre en bas »."],n:"Reconnaître un chromosome",p:"Croire que la numérotation suit la taille pour 21/22.",r:"21 < 22."},
 {id:"bd4",l:2,k:"classif",q:"Hétérochromatine constitutive :",o:["On la trouve en 1q12, 9q12, 16q11.2 et Yq12","Sa taille varie d'un individu à l'autre","Une variation de taille est un polymorphisme normal","Elle est mise en évidence par les bandes C","Une grande hétérochromatine 1q12 signe une trisomie partielle pathologique"],a:[0,1,2,3],x:["Sites classiques.","Polymorphisme.","Sans conséquence.","C = centromérique.","C'est un variant normal."],n:"Polymorphismes",p:"Prendre un variant pour une anomalie.",r:"1qh, 9qh, 16qh, Yqh : variants normaux."},
 {id:"bd5",l:2,k:"classif",q:"Distinguer 4 et 5 en bandes G :",o:["Le 4 a un bras q strié régulièrement","Le 5 a un bloc sombre au milieu de 5q et une zone pâle distale","Le 5 a une bande sombre visible au milieu de 5p","Ils appartiennent au groupe B","Le 4 est métacentrique"],a:[0,1,2,3],x:["Bandes de même intensité.","Repère du 5.","5p14.","Grands submétacentriques.","Submétacentrique."],n:"Groupe B",p:"Confondre 4 et 5.",r:"4 : strié régulier ; 5 : bloc central."}
].forEach(q=>{ q.c="cyto"; q.src=S; q.e=(q.r||"")+(q.p?" Piège : "+q.p:""); TPD.qcm.cyto.push({...q}); });
})();
TPD.cards.cyto.push(
 ["Bandes G vs bandes R : traitement","G : trypsine (enzymatique) puis Giemsa. R : chaleur (tampon phosphate, 87,5 °C, 10–20 min) puis Giemsa."],
 ["Bandes sombres en G / en R","G sombre = riche en A-T, pauvre en gènes. R sombre = riche en G-C, riche en gènes. Marquage inverse."],
 ["Chromosome 19 en G et en R","Presque entièrement pâle en G, sombre en R (très riche en G-C et en gènes)."],
 ["Ordre des D (13, 14, 15) en bandes G","13 : sombre dans la moitié distale ; 14 : une bande proximale + une distale ; 15 : sombre en proximal, pâle en distal."],
 ["21 ou 22 : lequel est le plus petit ?","Le 21 (≈ 47 Mb) ; le 22 ≈ 51 Mb. Le 22 est plus pâle en G."],
 ["Repères des C en bandes G","6 : fenêtre claire 6p21 ; 7 : bande sombre distale 7p ; 9 : hétérochromatine 9q12 ; 10 : trois bandes sombres sur q ; 11/12 : p plus court pour le 12 ; X : une bande sombre au milieu de chaque bras."],
 ["Hétérochromatine variable (polymorphismes normaux)","1q12, 9q12, 16q11.2, Yq12 ; révélée par les bandes C."]);
