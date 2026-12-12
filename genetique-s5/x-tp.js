/* ===== Onglet TP : examen de TP du 4 décembre (bioinformatique, génétique quantitative, cytogénétique) ===== */
(function(){
ST.tp = ST.tp || {}; ST.tp.cards = ST.tp.cards || {}; ST.tp.exams = ST.tp.exams || []; ST.tp.ex = ST.tp.ex || {};
const css=document.createElement("style"); css.textContent=`
.tpnav{display:flex;gap:6px;flex-wrap:wrap}.tpnav a{padding:7px 12px;border:1px solid var(--line);border-radius:99px;text-decoration:none;color:var(--ink);font-weight:700;font-size:.88rem;background:var(--surface)}
.tpnav a[aria-current="true"]{background:var(--acc);border-color:var(--acc);color:#fff}
.tpsub{display:flex;gap:2px;border-bottom:1px solid var(--line);overflow-x:auto}.tpsub a{padding:9px 12px;text-decoration:none;color:var(--muted);font-weight:700;font-size:.9rem;border-bottom:3px solid transparent;white-space:nowrap}
.tpsub a[aria-current="true"]{color:var(--acc);border-bottom-color:var(--acc)}
.warn{background:var(--warn-soft);padding:10px 12px;border-radius:8px;margin:8px 0}
.tpanim{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:14px}
.tpanim svg{display:block;width:100%;height:auto;max-width:600px;margin:0 auto}
.tpanim .ctl{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:8px 0}
.tpanim input[type=range]{width:160px}
.tpanim .read{font-family:var(--f-mono,monospace);background:var(--sunk,#eee);padding:8px 10px;border-radius:8px;font-size:.9rem;white-space:pre-wrap}
.tpcard{border:1px solid var(--line);border-radius:12px;padding:16px;background:var(--surface)}
.tpcrit label{display:flex;gap:8px;align-items:flex-start}
.tpq{font-weight:700;margin:4px 0 8px}`; document.head.appendChild(css);

/* ---------- Données générales ---------- */
const EXAM_DAY=new Date(2026,11,4);
const PART={
 bioinfo:{t:"Bioinformatique",long:"Initiation à la bioinformatique",prof:"PCR, électrophorèse, séquençage, carte de restriction, cadres de lecture, bases et BLAST"},
 quanti:{t:"Génétique quantitative",long:"Génétique quantitative · masse du grain du haricot",prof:"calculs Q3 à Q8 (moyenne, variance, V_E, V_G, H², S, R, F3) et leur interprétation"},
 cyto:{t:"Cytogénétique",long:"Cytogénétique · du prélèvement au caryotype",prof:"interpréter un caryotype (image ou formule) et expliquer la technique"}};
const ORDER=["bioinfo","quanti","cyto"];

/* ---------- Cours : découpage en sections ---------- */
const ASK={
 bioinfo:[[/PCR/,"Pourquoi la Taq polymérase et pas l'ADN polymérase d'E. coli ?","À chaque cycle on chauffe à 95 °C : une polymérase ordinaire serait détruite. La Taq vient de Thermus aquaticus, bactérie des sources chaudes : elle résiste à la chaleur."],
  [/électrophorèse/i,"Pourquoi le marqueur de taille est-il indispensable ?","La distance de migration seule ne donne pas une taille : on compare la bande à des fragments de tailles connues migrés dans le même gel, dans les mêmes conditions."],
  [/restriction/i,"Un plasmide de 5 kb donne 3 fragments avec une enzyme. Combien de sites ?","3 : sur une molécule circulaire, n sites donnent n fragments."],
  [/lignes|cadres/i,"Pourquoi y a-t-il 6 cadres de lecture et pas 3 ?","3 cadres par brin (début à la base 1, 2 ou 3), et l'ADN a deux brins, lus chacun 5'→3'."]],
 quanti:[[/Déroulé/,"Pourquoi la même balance pour toutes les générations ?","Pour ne pas ajouter une erreur de mesure différente selon la génération : elle fausserait la comparaison des variances."],
  [/V_E/,"Pourquoi P1, P2 et F1 servent-ils à estimer V_E ?","Ils sont génétiquement homogènes (lignées pures, F1 uniforme) : toute leur variation vient du milieu."],
  [/Q7-Q8|interpréter/i,"Pourquoi R est-il plus petit que S ?","Les grains sélectionnés sont lourds en partie grâce au milieu ; seule la part génétique de leur avance passe à la descendance."]],
 cyto:[[/D'où viennent/,"Pourquoi les villosités choriales renseignent-elles sur le fœtus ?","Elles viennent du trophoblaste, issu du même zygote : même patrimoine génétique que le fœtus."],
  [/culture/i,"Que se passerait-il sans PHA dans une culture de sang ?","Les lymphocytes T resteraient en G0 : aucune division, donc aucune métaphase à analyser."],
  [/cycle/i,"Combien de molécules d'ADN dans une cellule humaine en G2 ?","92 : la réplication (phase S) a doublé les 46 molécules ; chaque chromosome a 2 chromatides."],
  [/observation/i,"Pourquoi analyser 16 à 30 métaphases et pas une seule ?","Pour un résultat fiable et pour repérer une mosaïque : deux populations de cellules."]]};
function sections(p){
  const out=[];
  TPD.cours[p].forEach(s=>{
    const parts=s.b.split(/<h4>/); const intro=parts.shift();
    if(intro.replace(/<[^>]+>/g,"").trim()) out.push({h:"Avant de commencer",b:intro});
    parts.forEach(x=>{ const i=x.indexOf("</h4>"); out.push({h:x.slice(0,i).replace(/^\d+\.\s*/,""),b:x.slice(i+5)}); });
  });
  out.forEach(s=>{ s.ask=(ASK[p]||[]).filter(a=>a[0].test(s.h)).map(a=>[a[1],a[2]]); });
  return out;
}

/* ---------- Flashcards ---------- */
const CARD={
 bioinfo:[["Les 3 étapes d'un cycle de PCR et leurs températures","Dénaturation ≈ 95 °C ; hybridation des amorces ≈ Tm − 5 °C (ex. 63,5 °C) ; élongation ≈ 72 °C (Taq)."],
  ["Ingrédients d'une PCR","ADN matrice, 2 amorces, dNTP, Taq polymérase, tampon + MgCl₂ (Mg²⁺ = cofacteur)."],
  ["Rôle des amorces","Oligonucléotides qui délimitent la région à amplifier et fournissent le 3'-OH à la polymérase."],
  ["Pourquoi la température d'hybridation varie ?","Elle dépend de la Tm des amorces, donc de leur % GC (G≡C : 3 liaisons H) et de leur longueur."],
  ["Règle de Wallace","Tm = 2 × (A+T) + 4 × (G+C)."],
  ["Nombre de copies après n cycles","Jusqu'à 2ⁿ (30 cycles ≈ 10⁹)."],
  ["ddNTP : où et pourquoi ?","Séquençage de Sanger : sans 3'-OH, ils arrêtent l'élongation. Pas en PCR."],
  ["Sens de migration de l'ADN","Vers l'anode (+), car l'ADN est chargé négativement (phosphates). Les petits fragments vont plus loin."],
  ["BET","Bromure d'éthidium : agent intercalant, fluorescent sous UV, mutagène."],
  ["Séparer deux bandes proches","Gel plus concentré (ou polyacrylamide), tension plus faible, migration plus longue."],
  ["Fragments après digestion","Linéaire : n sites → n + 1 fragments. Circulaire : n sites → n fragments (1 site = linéarisé)."],
  ["Construire une carte de restriction","2 digestions simples + 1 double ; nombre de sites, somme des tailles, fragment recoupé, dessin, vérification."],
  ["Les 3 lignes sous la séquence (Serial Cloner)","Les 3 cadres de lecture d'un brin ; 6 avec le brin complémentaire."],
  ["Séquençage : définition et 2 types","Déterminer l'ordre des nucléotides. Sanger (ddNTP, électrophorèse capillaire) ; NGS (millions de fragments en parallèle, FASTQ)."],
  ["Base de données (définition du TP)","Entité où l'on stocke l'information de façon structurée, avec le moins de redondance possible. Une banque regroupe plusieurs bases."],
  ["Bioinformatique (définition du TP)","Discipline d'analyse in silico de l'information biologique contenue dans les séquences nucléotidiques et protéiques."]],
 quanti:[["Qualitatif / quantitatif","Qualitatif : quelques classes nettes, 1-3 gènes. Quantitatif : mesuré, variation continue, plusieurs gènes + milieu."],
  ["Multifactoriel","Plusieurs gènes (polygénique) + l'environnement."],
  ["P1, P2, F1, F2","P1, P2 : lignées pures ; F1 = P1 × P2, uniforme (hétérozygotes) ; F2 = F1 × F1, ségrégation."],
  ["Variance d'échantillon","s² = Σ(x − x̄)² / (n − 1) ; calculatrice : sₓ (σₙ₋₁)."],
  ["Pourquoi n − 1 ?","Variance d'échantillon : estime celle de la population ; diviser par n la sous-estimerait."],
  ["V_E (fiche de TP)","V_E = (V_P1 + V_P2 + V_F1) / 3."],
  ["V_E (cours, Pr Malki)","V_E = [(V_P1 + V_P2)/2 + V_F1] / 2."],
  ["V_G et H²","V_G = V_F2 − V_E ; H² = V_G / V_F2."],
  ["S, R, F3","S = i × σ_F2 (10 % : i = 1,755) ; R = H² × S ; x̄F3 = x̄F2 + R."],
  ["Garder 5 % au lieu de 10 %","i ≈ 2,06 : S et R augmentent."],
  ["Pourquoi R < S ?","Les sélectionnés sont lourds en partie grâce au milieu : seule la part génétique se transmet."],
  ["Limite du calcul de R","On utilise H² au lieu de h² : R est un maximum."],
  ["V_G négative ?","Impossible biologiquement : erreur de pesée, colonnes inversées, échantillon trop petit."],
  ["F1 ≈ moyenne des parents","Action additive des gènes ; F1 décalée vers un parent : dominance."],
  ["Construire un histogramme","Étendue, amplitude (≈ √n classes), mêmes classes pour les 4 générations, [a – b[, effectifs, rectangles collés."],
  ["Tes résultats","H² ≈ 0,36 (formule du TP) ; R ≈ 0,066 g ; x̄F3 ≈ 0,636 g ; V_P1 > V_F2 (effet d'échelle : comparer les CV)."]],
 cyto:[["Les 7 étapes du caryotype","Prélever, cultiver, colchicine, choc hypotonique, fixer, étaler, colorer (puis analyser et classer)."],
  ["Rôle du sérum de veau fœtal","Nutriments et facteurs de croissance : stimule la croissance des cellules en culture."],
  ["Rôle de la PHA (ou concanavaline A)","Mitogène des lymphocytes T : ils sortent de G0, grossissent et se divisent."],
  ["Rôle de la colchicine","Empêche la polymérisation de la tubuline → pas de fuseau → blocage en métaphase."],
  ["Rôle du choc hypotonique","La cellule gonfle, les chromosomes s'écartent (avant la fixation)."],
  ["Villosités choriales","Viennent du trophoblaste (placenta) : même patrimoine génétique que le fœtus."],
  ["Blastocyste","Trophoblaste (→ cytotrophoblaste + syncytiotrophoblaste, placenta) + embryoblaste (→ embryon)."],
  ["Phases du cycle","G0 repos ; G1 croissance ; S réplication ; G2 préparation ; M mitose + cytocinèse."],
  ["Molécules d'ADN en métaphase","92 (46 chromosomes × 2 chromatides)."],
  ["Combien de métaphases analyser ?","Au moins 16 à 30, photographiées et analysées (mosaïque repérable)."],
  ["Morphologie d'un chromosome métaphasique","2 chromatides sœurs, centromère, bras p (court) et q (long), télomères."],
  ["Critères de classement","Taille, position du centromère (IC), profil des bandes."],
  ["Grille d'interprétation","Nombre · Sexe · Type · Nom · Équilibre · Conséquence."],
  ["Trisomie 21 libre et homogène","47,XY,+21 : 3 chromosomes 21 séparés dans toutes les cellules ; accident de méiose."],
  ["Trisomie 21 par translocation","46,XX,rob(14;21)(q10;q10),+21 : caryotype des parents obligatoire."],
  ["Porteur de rob(14;21)","45,XX,rob(14;21)(q10;q10) : équilibré, sain ; risque de fausses couches et d'enfant T21."],
  ["46,X,i(X)(q10)","Isochromosome Xq : monosomie Xp + trisomie Xq ; Turner."],
  ["47,XYY / 47,XXX / 47,XXY","Double Y (méiose II paternelle) / triple X / Klinefelter."],
  ["Monosomie complète ou partielle","Complète : chromosome entier (45,X). Partielle : un segment (del)."],
  ["Mise en culture (document du TP)","Sang total incubé 48 à 72 h avec la PHA (lectine mitogène) qui stimule les lymphocytes T ; culture stérile avec antibiotiques, 1 à 3 semaines pour les cellules fœtales."],
  ["Bandes R : conditions du TP","Tampon phosphate, bain-marie à 87,5 °C pendant 10 à 20 min (dénaturation thermique). Bandes G : trypsine."],
  ["Prélèvements pré- et postnatals (TP)","Postnatal : sang veineux, fibroblastes de la peau, moelle osseuse. Prénatal : amniocytes, trophoblastes des villosités choriales, lymphocytes du sang fœtal."],
  ["Âge maternel : seuil","> 36 ans dans le document du TP caryotype 2021 ; > 38 ans dans le cours de cytogénétique."],
  ["46,XY,4p-","Délétion du bras court d'un chromosome 4 : syndrome de Wolf-Hirschhorn (exercice 7 du TP)."],
  ["45,XX,t(13;14)","Femme porteuse saine d'une translocation robertsonienne 13;14 (exercice 6 du TP)."]]};
Object.keys(TPD.cards).forEach(k=>{ if(CARD[k]) CARD[k].push(...TPD.cards[k]); });

/* ---------- QCM supplémentaires (pour avoir assez de questions par partie) ---------- */
const SRC="Construit sur tes notes de TP";
const MORE={
 bioinfo:[
  {id:"tbx1",l:2,k:"pcr",q:"Après 10 cycles de PCR à partir d'une seule molécule d'ADN double brin, on obtient au maximum :",o:["1024 molécules","20 molécules","100 molécules","10 molécules"],a:[0],x:["2¹⁰ = 1024.","2 × 10 : croissance linéaire, faux.","10² : faux.","Une par cycle : faux."],n:"Amplification exponentielle",p:"Raisonner de façon linéaire.",r:"2ⁿ copies."},
  {id:"tbx2",l:2,k:"electro",q:"Sur un gel, le puits 1 contient le marqueur (100 à 1000 pb), le puits 2 une bande au niveau de la bande 300 pb du marqueur.",o:["Le fragment du puits 2 mesure environ 300 pb","Il a migré à la même distance que le fragment de 300 pb du marqueur","S'il avait 800 pb, il aurait migré moins loin","La position dépend de la couleur du colorant","Il faudrait 2 marqueurs pour lire une taille"],a:[0,1,2],x:["Même distance = même taille.","Comparaison dans le même gel.","Grand = moins loin.","Non : de la taille.","Un seul marqueur suffit."],n:"Lire un gel",p:"Oublier que grand = moins loin.",r:"On lit la taille par comparaison au marqueur."},
  {id:"tbx3",l:2,k:"restriction",q:"ADN linéaire de 8 kb. HindIII : 2 + 6 kb. EcoRI : 3 + 5 kb. HindIII + EcoRI : 2 + 1 + 5 kb.",o:["Chaque enzyme coupe une fois","Les deux sites sont distants de 1 kb","EcoRI coupe dans le fragment HindIII de 6 kb","EcoRI coupe dans le fragment HindIII de 2 kb","Le fragment de 5 kb est intact dans la double digestion"],a:[0,1,2,4],x:["2 fragments chacune = 1 site.","Fragment de 1 kb.","6 = 1 + 5.","Le 2 kb reste intact.","Le 5 kb d'EcoRI n'est pas recoupé."],n:"Carte de restriction",p:"Ne pas vérifier quel fragment est recoupé.",r:"Le fragment recoupé = somme de deux fragments de la double."},
  {id:"tbx4",l:1,k:"pcr",q:"Taq polymérase :",o:["Elle vient de Thermus aquaticus","Elle résiste à 95 °C","Elle travaille de façon optimale vers 72 °C","C'est une ARN polymérase","Elle synthétise sans amorce"],a:[0,1,2],x:["Bactérie des sources chaudes.","Indispensable à la dénaturation répétée.","Élongation.","ADN polymérase.","Il lui faut une amorce (3'-OH)."],n:"Taq",p:"ARN polymérase.",r:"ADN polymérase thermostable."},
  {id:"tbx5",l:2,k:"cadres",q:"Un ORF :",o:["Commence par ATG (AUG)","Se termine par un codon stop","Ne contient pas de stop intermédiaire dans le même cadre","Peut être lu dans n'importe quel cadre sans changement","Le plus long ORF indique souvent le cadre codant"],a:[0,1,2,4],x:["Start.","TAA, TAG, TGA.","Sinon l'ORF s'arrête.","Changer de cadre change tous les codons.","Critère pratique."],n:"ORF",p:"Croire que le cadre importe peu.",r:"AUG … stop, même cadre."},
  {id:"tbx6",l:2,k:"sequencage",q:"Séquençage de Sanger :",o:["Utilise une seule amorce","Utilise un mélange de dNTP et de ddNTP fluorescents","Les fragments sont triés par taille par électrophorèse capillaire","La couleur du dernier nucléotide de chaque fragment donne la base","Il lit des millions de fragments en parallèle"],a:[0,1,2,3],x:["Amplification linéaire.","Terminaison aléatoire.","Résolution d'un nucléotide.","Lecture de la séquence.","C'est le NGS."],n:"Sanger",p:"Confondre avec le NGS.",r:"Sanger : ddNTP + capillaire."},
  {id:"tbx7",l:2,k:"banques",q:"Formats et outils :",o:["FASTA : ligne > puis séquence","FASTQ : séquence + score de qualité par base","BLAST compare une séquence à une base de données","Une E-value faible indique un alignement significatif","GenBank est une banque qui contient le NCBI"],a:[0,1,2,3],x:["Format minimaliste.","Sortie NGS.","Alignement local.","Peu probable par hasard.","C'est l'inverse."],n:"Formats",p:"Inverser base et banque.",r:"NCBI (banque) ⊃ GenBank (base)."},
  {id:"tbx8",l:3,k:"restriction",q:"Plasmide de 4 kb coupé par EcoRI : un seul fragment de 4 kb. Lesquelles sont exactes ?",o:["EcoRI coupe une fois","Le plasmide est linéarisé","EcoRI ne coupe pas","Il y a 2 sites EcoRI","Un site unique est utile pour cloner un insert"],a:[0,1,4],x:["Circulaire : 1 site = 1 fragment.","Il devient linéaire.","Un plasmide non coupé ne donne pas un fragment linéaire de 4 kb.","2 sites = 2 fragments.","On ouvre le plasmide à un seul endroit."],n:"Plasmide linéarisé",p:"Confondre linéarisé et non coupé.",r:"Circulaire : n sites = n fragments."}],
 quanti:[
  {id:"tqx1",l:2,k:"stats",q:"Série de 4 grains : 0,30 · 0,40 · 0,50 · 0,40 g.",o:["x̄ = 0,40 g","Σ(x − x̄)² = 0,02 g²","s² ≈ 0,0067 g²","s² = 0,005 g²","s ≈ 0,082 g"],a:[0,1,2,4],x:["1,60 / 4.","0,01 + 0 + 0,01 + 0.","0,02 / 3.","Division par n.","√0,0067."],n:"Variance",p:"Diviser par n.",r:"n − 1 = 3."},
  {id:"tqx2",l:3,k:"heritabilite",q:"V_P1 = 0,002 ; V_P2 = 0,003 ; V_F1 = 0,0025 ; V_F2 = 0,0125 g² (formule du TP).",o:["V_E = 0,0025 g²","V_G = 0,0100 g²","H² = 0,80","H² = 0,20","V_E = 0,0075 g²"],a:[0,1,2],x:["0,0075 / 3.","0,0125 − 0,0025.","0,0100 / 0,0125.","C'est 1 − H².","Oubli de diviser par 3."],n:"H²",p:"Oublier /3.",r:"V_E = moyenne des 3."},
  {id:"tqx3",l:3,k:"selquanti",q:"x̄F2 = 0,50 g ; σ_F2 = 0,1118 g ; H² = 0,80 ; 10 % sélectionnés (i = 1,755).",o:["S ≈ 0,196 g","R ≈ 0,157 g","x̄F3 ≈ 0,657 g","x̄F3 ≈ 0,696 g","R = S"],a:[0,1,2],x:["1,755 × 0,1118.","0,80 × 0,196.","0,50 + 0,157.","0,50 + S : oublie H².","R = S seulement si H² = 1."],n:"F3",p:"Ajouter S.",r:"R = H² × S."},
  {id:"tqx4",l:2,k:"histo",q:"Histogramme des 4 générations :",o:["P1, P2 et F1 sont étroites et unimodales","La F2 est en cloche, plus étalée, entre les parents","La variation continue prouve un caractère quantitatif","La F2 forme 3 classes nettes 1 : 2 : 1","Les classes doivent être les mêmes pour les 4 générations"],a:[0,1,2,4],x:["Génétiquement homogènes.","Ségrégation.","Pas de classes nettes.","Ce serait monogénique.","Pour comparer."],n:"Distributions",p:"Attendre des classes mendéliennes.",r:"F2 en cloche = quantitatif."},
  {id:"tqx5",l:2,k:"heritabilite",q:"H² = 0,36 (tes données) :",o:["36 % de la variation de la F2 est d'origine génétique","64 % de la variation vient de l'environnement","Héritabilité moyenne : la sélection sera d'efficacité moyenne","36 % de chaque grain est génétique","Ce H² vaudrait partout, pour toute population de haricot"],a:[0,1,2],x:["Définition.","1 − H².","Entre 0,2 et 0,4.","Elle concerne la variation, pas un individu.","Elle dépend de la population et du milieu."],n:"Interpréter H²",p:"Appliquer H² à un individu.",r:"H² = statistique de population."},
  {id:"tqx6",l:2,k:"stats",q:"Coefficient de variation :",o:["CV = s / x̄","Il permet de comparer la variabilité de séries de moyennes différentes","Il s'exprime souvent en %","Il a la même unité que la mesure (g)","Dans tes données, le plus grand CV est celui de la F2"],a:[0,1,2,4],x:["Définition.","Corrige l'effet d'échelle.","× 100.","Sans unité.","18,4 %."],n:"CV",p:"Lui donner une unité.",r:"CV sans unité."}],
 cyto:[
  {id:"tpcx1",l:2,k:"culture",q:"Ordre correct des étapes :",o:["Culture → colchicine → choc hypotonique → fixation","Choc hypotonique → culture → fixation → colchicine","Fixation → choc hypotonique → étalement","Colchicine → culture → coloration"],a:[0],x:["Ordre du cours.","La culture vient en premier.","Une cellule fixée ne gonfle plus.","Il faut des cellules en division avant la colchicine."],n:"Ordre",p:"Fixer avant le choc hypotonique.",r:"Choc AVANT fixation."},
  {id:"tpcx2",l:3,k:"nombre",q:"Caryotype : 47 chromosomes, 3 chromosomes 21 séparés, XX, dans les 30 métaphases analysées.",o:["47,XX,+21","Trisomie 21 libre et homogène","Le risque de récurrence est faible pour le couple (accident)","Il faut faire un caryotype aux parents pour rechercher une translocation","Une mosaïque est très probable"],a:[0,1,2],x:["Formule.","Libre (séparés) et homogène (toutes les cellules).","Non-disjonction accidentelle.","Utile si translocation ; ici libre, ce n'est pas indispensable.","30/30 trisomiques : homogène."],n:"T21 libre",p:"Demander un caryotype parental pour une trisomie libre.",r:"Translocation → caryotype parental."},
  {id:"tpcx3",l:2,k:"morpho",q:"Un chromosome acrocentrique :",o:["Son centromère est très près d'une extrémité","Il porte des satellites sur son bras court","Exemples : 13, 14, 15, 21, 22","Son IC vaut environ 0,5","Le Y est classé avec le groupe G"],a:[0,1,2,4],x:["IC ≈ 0.","Gènes de l'ARNr.","Groupes D et G.","Ce serait métacentrique.","Petit acrocentrique, sans satellites."],n:"Acrocentriques",p:"IC de 0,5.",r:"Acrocentriques : D (13-15) et G (21, 22, Y)."},
  {id:"tpcx4",l:3,k:"structure",q:"46,XX,t(4;14)(q21;q24) :",o:["Translocation réciproque","Anomalie équilibrée","Porteuse saine","Risque de descendance déséquilibrée","Monosomie partielle chez la porteuse"],a:[0,1,2,3],x:["Échange entre 2 chromosomes.","Tout le matériel est là.","Pas de perte.","Gamètes déséquilibrés.","Pas chez elle."],n:"Translocation réciproque",p:"Confondre porteuse et enfant déséquilibré.",r:"Porteur équilibré → risque pour la descendance."}]};
ORDER.forEach(p=>MORE[p].forEach(q=>{ q.c=p; q.src=SRC; q.e=(q.r||"")+(q.p?" Piège : "+q.p:""); TPD.qcm[p].push(q); }));

/* ---------- Exercices supplémentaires ---------- */
TPD.ex.bioinfo.push({id:"tdbiotp2",t:"Bioinformatique · exercices supplémentaires",qs:[
 {n:"6",k:"calc",q:"ADN linéaire de 8 kb. HindIII : 2 + 6 kb. EcoRI : 3 + 5 kb. HindIII + EcoRI : 2 + 1 + 5 kb. Dessine la carte.",sol:"<p>Chaque enzyme coupe une fois. HindIII à 2 kb de l'extrémité gauche. EcoRI est à 3 kb d'une extrémité : à 3 kb (double = 2 + 1 + 5 ✔) ou à 5 kb (double = 2 + 3 + 3 ✘). <b>Carte : HindIII à 2 kb, EcoRI à 3 kb</b> ; c'est le fragment HindIII de 6 kb qui est recoupé en 1 + 5.</p>"},
 {n:"7",k:"calc",q:"Combien de copies obtient-on au maximum après 30 cycles de PCR à partir d'une molécule ? Pourquoi obtient-on moins en réalité ?",sol:"<p>2³⁰ ≈ <b>1,07 × 10⁹</b>. En pratique l'efficacité est inférieure à 100 % et, dans les derniers cycles, les réactifs (amorces, dNTP) s'épuisent et la Taq perd de son activité : plateau (général).</p>"},
 {n:"8",k:"log",q:"Pourquoi la PCR se fait-elle en 3 températures différentes ? Que se passerait-il si on hybridait à 85 °C ?",sol:"<p>95 °C sépare les brins ; une température plus basse permet aux amorces de s'apparier ; 72 °C est l'optimum de la Taq. À 85 °C, au-dessus de la Tm des amorces, elles ne resteraient pas fixées : <b>pas d'amplification</b>. À l'inverse, une température trop basse donne des fixations non spécifiques (bandes parasites).</p>"}]});
TPD.ex.quanti.push({id:"tdqtp2",t:"Génétique quantitative · exercices supplémentaires",qs:[
 {n:"F",k:"calc",q:"V_P1 = 0,002 ; V_P2 = 0,003 ; V_F1 = 0,0025 ; V_F2 = 0,0125 g² ; x̄F2 = 0,50 g ; on garde 10 % (i = 1,755). Calcule V_E (fiche TP), V_G, H², S, R et x̄F3.",sol:"<p>V_E = 0,0075 / 3 = <b>0,0025</b> ; V_G = <b>0,0100</b> ; H² = <b>0,80</b> ; σ = √0,0125 = 0,1118 g ; S = <b>0,196 g</b> ; R = <b>0,157 g</b> ; x̄F3 = <b>0,657 g</b>. Héritabilité forte : sélection efficace ; R &lt; S ; R maximum car H² au lieu de h².</p>"},
 {n:"G",k:"calc",q:"Même exercice qu'en F mais on ne garde que 5 % des grains (i = 2,06). Compare.",sol:"<p>S = 2,06 × 0,1118 = <b>0,230 g</b> ; R = 0,80 × 0,230 = <b>0,184 g</b> ; x̄F3 = <b>0,684 g</b>. Sélection plus sévère → gain plus grand (mais moins de grains pour la génération suivante).</p>"}]});

/* ---------- Petits outils ---------- */
const fr=(x,d=3)=>isFinite(x)?Number(x).toFixed(d).replace(".",","):"—";
const pr=s=>s.split(/[\s;]+/).map(v=>parseFloat(v.replace(",","."))).filter(isFinite);
function invN(p){ const a=[-39.6968302866538,220.946098424521,-275.928510446969,138.357751867269,-30.6647980661472,2.50662827745924],b=[-54.4760987982241,161.585836858041,-155.698979859887,66.8013118877197,-13.2806815528857],c=[-0.00778489400243029,-0.322396458041136,-2.40075827716184,-2.54973253934373,4.37466414146497,2.93816398269878],d=[0.00778469570904146,0.32246712907004,2.445134137143,3.75440866190742],pl=0.02425;let q,r;
 if(p<pl){q=Math.sqrt(-2*Math.log(p));return(((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5])/((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1);}
 if(p>1-pl){q=Math.sqrt(-2*Math.log(1-p));return-(((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5])/((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1);}
 q=p-.5;r=q*q;return(((((a[0]*r+a[1])*r+a[2])*r+a[3])*r+a[4])*r+a[5])*q/(((((b[0]*r+b[1])*r+b[2])*r+b[3])*r+b[4])*r+1);}
const phi=z=>Math.exp(-z*z/2)/Math.sqrt(2*Math.PI);
const txt=(x,y,s,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||"middle"}" style="font:${o.s||12}px var(--f-body,sans-serif);fill:${o.c||"var(--ink)"};${o.w?"font-weight:700;":""}">${s}</text>`;

/* ---------- Gel (modèle simplifié) ---------- */
function gelSVG(lanes,{gel=1,V=100,t=40,H=360,labels=true}={}){
  const R=30000/(gel*gel), W=70+lanes.length*80, c=0.1447;
  const dist=bp=>c*V*t*Math.max(0,1-Math.log10(bp)/Math.log10(R));
  const bw=3+Math.max(0,(V-50))/25;
  let s=`<svg viewBox="0 0 ${W+20} ${H+60}" style="max-width:${W+60}px"><rect x="50" y="20" width="${W-50}" height="${H}" rx="6" style="fill:#1d1d2b"/>`;
  s+=txt(20,16,"−",{s:16,w:1,c:"var(--muted)"})+txt(20,H+36,"+",{s:16,w:1,c:"var(--muted)"});
  lanes.forEach((L,i)=>{ const x=70+i*80; s+=`<rect x="${x}" y="24" width="50" height="8" rx="2" style="fill:#444"/>`+txt(x+25,H+52,L.n,{s:11});
    L.b.forEach(bp=>{ const d=dist(bp); const y=34+d; if(y>H+16){ s+=txt(x+25,H+14,"sorti",{s:9,c:"#f88"}); return; }
      s+=`<rect x="${x}" y="${y}" width="50" height="${bw}" rx="1.5" style="fill:#ff9de0;opacity:.85"/>`; if(labels&&L.m) s+=txt(x-4,y+bw,String(bp),{s:9,a:"end",c:"var(--muted)"}); }); });
  return s+`</svg>`;
}

/* ---------- Animations ---------- */
const ANIM={};
/* Bioinformatique 1 : PCR */
ANIM.pcr={t:"La PCR cycle par cycle",mount(el){
  let n=0, st=0; const ST_=[["Dénaturation","95 °C","Les deux brins se séparent (rupture des liaisons hydrogène)."],["Hybridation","≈ 60 °C","Les amorces s'apparient à leur séquence complémentaire (température selon la Tm, ex. 63,5 °C)."],["Élongation","72 °C","La Taq allonge chaque amorce dans le sens 5'→3' avec les dNTP."]];
  const draw=()=>{ const [nm,T,ex]=ST_[st]; const sep=st>0?34:0, prim=st>=1, ext=st===2;
    const strand=(y,col,dir)=>`<line x1="40" y1="${y}" x2="420" y2="${y}" style="stroke:${col};stroke-width:5"/>`+txt(28,y+4,dir>0?"5'":"3'",{s:10})+txt(432,y+4,dir>0?"3'":"5'",{s:10});
    const y1=70-sep/2, y2=82+sep/2;
    let s=`<svg viewBox="0 0 460 245">${strand(y1,"#3A3FA0",1)}${strand(y2,"#B0306A",-1)}<rect x="150" y="40" width="160" height="72" rx="6" style="fill:none;stroke:var(--line);stroke-dasharray:4 3"/>${txt(230,34,"région à amplifier",{s:10,c:"var(--muted)"})}`;
    if(prim){ s+=`<line x1="290" y1="${y1+12}" x2="310" y2="${y1+12}" style="stroke:#11756F;stroke-width:5"/>`+`<line x1="150" y1="${y2-12}" x2="170" y2="${y2-12}" style="stroke:#11756F;stroke-width:5"/>`;
      if(ext) s+=`<line x1="150" y1="${y1+12}" x2="290" y2="${y1+12}" style="stroke:#5BC98A;stroke-width:5;stroke-dasharray:6 2"/><line x1="170" y1="${y2-12}" x2="310" y2="${y2-12}" style="stroke:#5BC98A;stroke-width:5;stroke-dasharray:6 2"/>`; }
    const pts=[95,60,72]; s+=txt(360,150,"température du cycle",{s:10,a:"start",c:"var(--muted)"})+`<polyline points="${[0,1,2,3,4,5].map(i=>`${40+i*60},${235-pts[i%3]}`).join(" ")}" style="fill:none;stroke:var(--muted);stroke-width:1.5"/>`+[0,1,2].map(i=>txt(40+i*60,230-pts[i],pts[i]+" °C",{s:9,c:"var(--muted)"})).join("");
    s+=`<circle cx="${40+st*60}" cy="${235-pts[st]}" r="6" style="fill:#F07A6A"/>`;
    el.querySelector(".fig").innerHTML=s+`</svg>`; el.querySelector(".read").textContent=`Cycle ${n+1} · ${nm} (${T})\n${ex}\nCopies à la fin de ce cycle : 2^${n+1} = ${Math.pow(2,n+1).toLocaleString("fr-FR")}\nVert : amorces ; pointillés : nouveaux brins.`; };
  el.innerHTML=`<div class="fig"></div><div class="read"></div><div class="ctl"><button class="btn primary nx">Étape suivante</button><button class="btn rs">Recommencer</button><button class="btn pl">Lecture auto</button></div>`;
  let tm=null; const step=()=>{ st++; if(st>2){st=0;n++;} draw(); };
  el.querySelector(".nx").onclick=step; el.querySelector(".rs").onclick=()=>{n=0;st=0;draw();};
  el.querySelector(".pl").onclick=e=>{ if(tm){clearInterval(tm);tm=null;e.target.textContent="Lecture auto";} else {tm=setInterval(()=>{ if(!document.body.contains(el)){clearInterval(tm);return;} step(); },1400); e.target.textContent="Pause";} };
  draw(); }};
/* Bioinformatique 2 : électrophorèse */
ANIM.gel={t:"Électrophorèse : séparer deux bandes proches",mount(el){
  const S={gel:1,V:100,t:40};
  const lanes=[{n:"Marqueur",m:1,b:[1000,800,600,500,400,300,200,100]},{n:"PCR",b:[500]},{n:"480 + 500",b:[480,500]},{n:"PCR 2",b:[250]}];
  const draw=()=>{ el.querySelector(".fig").innerHTML=gelSVG(lanes,S);
    const R=30000/(S.gel*S.gel), d=bp=>0.1447*S.V*S.t*Math.max(0,1-Math.log10(bp)/Math.log10(R)), gap=d(480)-d(500), bw=3+Math.max(0,S.V-50)/25;
    el.querySelector(".read").textContent=`Gel ${fr(S.gel,1)} % · ${S.V} V · ${S.t} min\nÉcart entre 480 et 500 pb : ${fr(gap,1)} px ; épaisseur d'une bande : ${fr(bw,1)} px → ${gap>bw?"bandes SÉPARÉES ✔":"bandes superposées ✘"}`; };
  el.innerHTML=`<div class="ctl"><label>Gel <input type="range" min="0.7" max="3" step="0.1" value="1" data-k="gel"></label><label>Tension <input type="range" min="50" max="150" step="10" value="100" data-k="V"></label><label>Durée <input type="range" min="10" max="150" step="5" value="40" data-k="t"></label></div><div class="fig"></div><div class="read"></div><p class="small muted">Modèle simplifié. Essaie de séparer 480 et 500 pb : gel plus concentré, tension plus faible, migration plus longue. ADN (−) → anode (+) ; petits fragments plus loin.</p>`;
  el.querySelectorAll("input").forEach(i=>i.oninput=()=>{ S[i.dataset.k]=+i.value; draw(); }); draw(); }};
/* Bioinformatique 3 : carte de restriction */
ANIM.restr={t:"Carte de restriction et gel virtuel",mount(el){
  const D=[{n:"ADN linéaire 10 kb",L:10,circ:false,E:{EcoRI:[3],BamHI:[4]}},{n:"Plasmide 6 kb",L:6,circ:true,E:{EcoRI:[0,2],AflIII:[5.5]}},{n:"ADN linéaire 8 kb",L:8,circ:false,E:{HindIII:[2],EcoRI:[3]}}];
  let di=0, sel=new Set(), show=true;
  const frag=(d,ens)=>{ let s=[]; ens.forEach(e=>s.push(...d.E[e])); s=[...new Set(s)].sort((a,b)=>a-b); if(!s.length) return d.circ?["non coupé (circulaire)"]:[d.L];
    if(d.circ){ if(s.length===1) return [d.L]; return s.map((x,i)=>+(((i<s.length-1?s[i+1]:s[0]+d.L)-x)).toFixed(2)); }
    const p=[0,...s,d.L]; return p.slice(1).map((x,i)=>+(x-p[i]).toFixed(2)); };
  const col={EcoRI:"#c0392b",BamHI:"#2a7",AflIII:"#2a7",HindIII:"#2F5DA8"};
  const draw=()=>{ const d=D[di], ens=Object.keys(d.E);
    el.querySelector(".ens").innerHTML=ens.map(e=>`<label><input type="checkbox" data-e="${e}" ${sel.has(e)?"checked":""}> ${e}</label>`).join(" ");
    el.querySelectorAll("[data-e]").forEach(c=>c.onchange=()=>{ c.checked?sel.add(c.dataset.e):sel.delete(c.dataset.e); draw(); });
    let s="";
    if(show){ if(d.circ){ const cx=110,cy=100,r=70; s=`<svg viewBox="0 0 220 200" style="max-width:260px"><circle cx="${cx}" cy="${cy}" r="${r}" style="fill:none;stroke:var(--ink);stroke-width:2"/>`+txt(cx,cy+4,d.L+" kb");
        ens.forEach(e=>d.E[e].forEach(k=>{ const a=k/d.L*2*Math.PI-Math.PI/2; s+=`<line x1="${cx+(r-8)*Math.cos(a)}" y1="${cy+(r-8)*Math.sin(a)}" x2="${cx+(r+8)*Math.cos(a)}" y2="${cy+(r+8)*Math.sin(a)}" style="stroke:${col[e]};stroke-width:3"/>`+txt(cx+(r+24)*Math.cos(a),cy+(r+24)*Math.sin(a)+4,`${e} ${fr(k,1)}`,{s:9}); })); s+=`</svg>`; }
      else { const X=k=>20+k/d.L*300; s=`<svg viewBox="0 0 340 90" style="max-width:420px"><line x1="20" y1="50" x2="320" y2="50" style="stroke:var(--ink);stroke-width:4"/>`+txt(20,72,"0")+txt(320,72,d.L+" kb");
        ens.forEach((e,j)=>d.E[e].forEach(k=>{ s+=`<line x1="${X(k)}" y1="${36-j*12}" x2="${X(k)}" y2="56" style="stroke:${col[e]};stroke-width:2"/>`+txt(X(k),32-j*12,`${e} (${fr(k,1)})`,{s:9})+txt(X(k),72,fr(k,1),{s:9}); })); s+=`</svg>`; } }
    else s=`<p class="small muted">Carte cachée : déduis-la des fragments et du gel, puis affiche-la pour vérifier.</p>`;
    const digs=[...ens.map(e=>[e,[e]]),[ens.join(" + "),ens]];
    const tbl=`<table><tr><th>Digestion</th><th>Fragments (kb)</th></tr>${digs.map(([n,e])=>`<tr><td>${n}</td><td>${frag(d,e).map(x=>typeof x==="number"?fr(x,1):x).join(" + ")}</td></tr>`).join("")}</table>`;
    const lanes=[{n:"1 kb",m:1,b:[10000,8000,6000,5000,4000,3000,2000,1500,1000,500]}];
    digs.forEach(([n,e])=>lanes.push({n:n.replace(" + ","+"),b:frag(d,e).filter(x=>typeof x==="number").map(x=>x*1000)}));
    el.querySelector(".map").innerHTML=s; el.querySelector(".tbl").innerHTML=tbl; el.querySelector(".fig").innerHTML=gelSVG(lanes,{gel:0.8,V:90,t:45,H:300});
    el.querySelector(".read").textContent=sel.size?`Digestion choisie (${[...sel].join(" + ")}) : ${frag(d,[...sel]).map(x=>typeof x==="number"?fr(x,1)+" kb":x).join(" + ")} · ${d.circ?"circulaire : n sites → n fragments":"linéaire : n sites → n + 1 fragments"}`:"Coche une ou deux enzymes."; };
  el.innerHTML=`<div class="ctl"><select class="ds">${D.map((d,i)=>`<option value="${i}">${d.n}</option>`).join("")}</select><span class="ens"></span><label><input type="checkbox" class="sh" checked> Afficher la carte</label></div><div class="read"></div><div class="map"></div><div class="tbl"></div><div class="fig"></div>`;
  el.querySelector(".ds").onchange=e=>{ di=+e.target.value; sel=new Set(); draw(); };
  el.querySelector(".sh").onchange=e=>{ show=e.target.checked; draw(); }; draw(); }};
/* Bioinformatique 4 : cadres de lecture */
const AA3={F:"Phe",L:"Leu",I:"Ile",M:"Met",V:"Val",S:"Ser",P:"Pro",T:"Thr",A:"Ala",Y:"Tyr","*":"STOP",H:"His",Q:"Gln",N:"Asn",K:"Lys",D:"Asp",E:"Glu",C:"Cys",W:"Trp",R:"Arg",G:"Gly"};
const CODE=(()=>{ const b="TCAG", aa="FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG"; const m={}; let k=0; for(const x of b)for(const y of b)for(const z of b) m[x+y+z]=aa[k++]; return m; })();
ANIM.cadres={t:"Les cadres de lecture (comme Serial Cloner)",mount(el){
  el.innerHTML=`<div class="ctl"><input class="sq" style="flex:1;min-width:220px;font-family:var(--f-mono,monospace);padding:6px" value="ATGGCATTAGCCATGAAATGA"><label><input type="checkbox" class="rc"> Brin complémentaire (cadres 4 à 6)</label></div><div class="fig" style="overflow-x:auto"></div><p class="small muted">Vert : codon start ATG ; rouge : stop (TAA, TAG, TGA). Un ORF va d'un ATG au premier stop du même cadre.</p>`;
  const draw=()=>{ let s=el.querySelector(".sq").value.toUpperCase().replace(/U/g,"T").replace(/[^ACGT]/g,""); if(el.querySelector(".rc").checked) s=[...s].reverse().map(c=>({A:"T",T:"A",G:"C",C:"G"}[c])).join("");
    const cell=(c,st)=>`<span style="display:inline-block;width:3.2em;text-align:center;border-radius:4px;${st}">${c}</span>`;
    let h=`<div style="font-family:var(--f-mono,monospace);font-size:.85rem;line-height:2;white-space:nowrap"><div><b>5' ${s} 3'</b></div>`;
    for(let f=0;f<3;f++){ h+=`<div><span style="display:inline-block;width:5.5em" class="muted">Cadre ${f+1+(el.querySelector(".rc").checked?3:0)}</span>${"&nbsp;".repeat(0)}${"<span style='display:inline-block;width:"+(f*1.07)+"em'></span>"}`;
      for(let i=f;i+3<=s.length;i+=3){ const c=s.slice(i,i+3), a=CODE[c]; h+=cell(AA3[a],a==="M"?"background:var(--good-soft)":a==="*"?"background:var(--bad-soft)":""); } h+=`</div>`; }
    el.querySelector(".fig").innerHTML=h+`</div>`; };
  el.querySelector(".sq").oninput=draw; el.querySelector(".rc").onchange=draw; draw(); }};

/* Génétique quantitative 1 : calculatrice TP haricot */
const PES={P1:"0,74 0,77 0,59 0,75 0,88 0,71 0,97 0,72 0,72 0,54 0,79 0,82 0,72 0,84 0,68 0,77 0,91 0,77 0,62 0,74 0,80 0,75 0,66 0,79 0,78 1,10 0,74 0,97 0,76 0,64 0,93 0,92 0,85 0,89 0,86 0,77 0,76 0,84 0,68 0,65 0,90 0,74 0,74 0,69 0,73 1,04 0,94 0,84 0,98 0,78 0,67 0,68 1,03 0,78 0,74 0,77 0,76 0,79 0,81 0,72",P2:"0,44 0,30 0,31 0,41 0,38 0,30 0,31 0,31 0,30 0,27 0,32 0,34 0,35 0,29 0,25 0,41 0,36 0,46 0,25 0,31 0,47 0,42 0,38 0,41 0,35 0,34 0,38 0,39 0,39 0,34 0,27 0,24 0,35 0,47 0,30 0,41 0,30 0,39 0,37 0,35 0,35 0,45 0,28 0,35 0,32 0,35 0,32 0,34 0,32 0,41 0,28 0,36 0,42 0,45 0,35 0,30 0,36 0,37 0,38 0,32",F1:"0,42 0,60 0,52 0,64 0,55 0,57 0,56 0,60 0,61 0,56 0,53 0,62 0,59 0,47 0,42 0,63 0,65 0,60 0,57 0,51 0,56 0,66 0,52 0,36 0,60 0,56 0,52 0,55 0,61 0,52 0,46 0,63 0,62 0,59 0,56 0,56 0,51 0,58 0,40 0,61 0,66 0,69 0,55 0,55 0,55 0,60 0,71 0,50 0,53 0,57 0,56 0,56 0,66 0,47 0,52 0,58 0,45 0,61 0,67 0,68",F2:"0,43 0,43 0,66 0,57 0,60 0,55 0,71 0,72 0,70 0,68 0,68 0,55 0,56 0,61 0,61 0,62 0,46 0,63 0,78 0,72 0,41 0,62 0,45 0,60 0,59 0,61 0,66 0,40 0,57 0,38 0,70 0,54 0,48 0,55 0,58 0,43 0,59 0,39 0,71 0,66 0,55 0,71 0,55 0,46 0,61 0,61 0,59 0,52 0,49 0,59 0,66 0,59 0,71 0,60 0,44 0,40 0,59 0,36 0,38 0,57"};
const COLG={P1:"#6B7A99",P2:"#2F5DA8",F1:"#11756F",F2:"#B0306A"};
ANIM.haricot={t:"Calculatrice du TP haricot (tes pesées)",mount(el){
  const D=Object.assign({},PES,ST.tp.pes||{}); let fx="tp", w=0.10;
  el.innerHTML=`<div class="g2" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px">${["P1","P2","F1","F2"].map(k=>`<label class="small"><b style="color:${COLG[k]}">${k}</b><textarea data-g="${k}" rows="4" style="width:100%;font-family:var(--f-mono,monospace);font-size:.75rem">${D[k]}</textarea></label>`).join("")}</div>
   <div class="ctl"><span class="seg"><button data-fx="tp" aria-pressed="true">V_E fiche TP (/3)</button><button data-fx="prof" aria-pressed="false">V_E cours</button></span><label>Classes de <input class="cw" value="0,10" style="width:4em"> g</label><button class="btn rs">Remettre mes pesées</button></div><div class="out"></div>`;
  const draw=()=>{ const G={}; ["P1","P2","F1","F2"].forEach(k=>G[k]=pr(el.querySelector(`[data-g=${k}]`).value));
    if(["P1","P2","F1","F2"].some(k=>G[k].length<2)){ el.querySelector(".out").innerHTML=`<p class="muted">Au moins 2 valeurs par colonne.</p>`; return; }
    const S={}; for(const k in G){ const a=G[k],n=a.length,m=a.reduce((x,y)=>x+y,0)/n,sc=a.reduce((x,y)=>x+(y-m)**2,0); S[k]={n,m,sc,v:sc/(n-1)}; S[k].s=Math.sqrt(S[k].v); }
    const VE=fx==="tp"?(S.P1.v+S.P2.v+S.F1.v)/3:((S.P1.v+S.P2.v)/2+S.F1.v)/2, VG=S.F2.v-VE, H=VG/S.F2.v, sg=S.F2.s, Sd=1.755*sg, R=H*Sd;
    const all=[].concat(...Object.values(G)), lo=Math.floor(Math.min(...all)/w)*w, K=Math.floor((Math.max(...all)-lo)/w+1e-9)+1;
    const C={}; for(const k in G){ C[k]=Array(K).fill(0); G[k].forEach(x=>C[k][Math.min(K-1,Math.floor((x-lo)/w+1e-9))]++); }
    const top=Math.max(...Object.values(C).map(c=>Math.max(...c)));
    const hist=k=>{ const W=240,H2=120,bw=(W-20)/K; let s=`<svg viewBox="0 0 ${W} ${H2+26}"><line x1="10" y1="${H2}" x2="${W-10}" y2="${H2}" style="stroke:var(--muted)"/>`; C[k].forEach((v,j)=>{ if(v){ const h=v/top*(H2-14); s+=`<rect x="${10+j*bw}" y="${H2-h}" width="${bw-1}" height="${h}" style="fill:${COLG[k]}"/>`+txt(10+j*bw+bw/2,H2-h-2,v,{s:8}); } }); for(let j=0;j<=K;j+=Math.ceil(K/6)) s+=txt(10+j*bw,H2+11,fr(lo+j*w,2),{s:8}); return s+txt(W/2,H2+24,`${k} · x̄ = ${fr(S[k].m,3)} g`,{s:10,w:1})+`</svg>`; };
    el.querySelector(".out").innerHTML=`<div class="tbl"><table><tr><th></th><th>n</th><th>x̄ (g)</th><th>Σ(x − x̄)²</th><th>s² (g²)</th><th>s (g)</th><th>CV</th></tr>${["P1","P2","F1","F2"].map(k=>`<tr><td><b style="color:${COLG[k]}">${k}</b></td><td>${S[k].n}</td><td>${fr(S[k].m,4)}</td><td>${fr(S[k].sc,5)}</td><td>${fr(S[k].v,6)}</td><td>${fr(S[k].s,4)}</td><td>${fr(S[k].s/S[k].m*100,1)} %</td></tr>`).join("")}</table></div>
     <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">${["P1","P2","F1","F2"].map(hist).join("")}</div>
     <div class="read">${fx==="tp"?"V_E = (V_P1 + V_P2 + V_F1)/3":"V_E = [(V_P1 + V_P2)/2 + V_F1]/2"} = ${fr(VE,6)} g²
V_G = V_F2 − V_E = ${fr(S.F2.v,6)} − ${fr(VE,6)} = ${fr(VG,6)} g²
H² = V_G / V_F2 = ${fr(H,3)}  → ${H>=0.6?"forte":H>=0.3?"moyenne":"faible"}
σ_F2 = ${fr(sg,4)} g ; S = 1,755 × σ = ${fr(Sd,4)} g ; R = H² × S = ${fr(R,4)} g
x̄F3 = x̄F2 + R = ${fr(S.F2.m,4)} + ${fr(R,4)} = ${fr(S.F2.m+R,4)} g
Moyenne des parents = ${fr((S.P1.m+S.P2.m)/2,4)} g ; F1 = ${fr(S.F1.m,4)} g${VG<=0?"\n⚠ V_G ≤ 0 : vérifie les pesées.":""}</div>`; };
  el.querySelectorAll("textarea").forEach(t=>t.oninput=()=>{ ST.tp.pes=ST.tp.pes||{}; ST.tp.pes[t.dataset.g]=t.value; save(); draw(); });
  el.querySelectorAll("[data-fx]").forEach(b=>b.onclick=()=>{ fx=b.dataset.fx; el.querySelectorAll("[data-fx]").forEach(x=>x.setAttribute("aria-pressed",String(x===b))); draw(); });
  el.querySelector(".cw").oninput=e=>{ const v=parseFloat(e.target.value.replace(",",".")); if(v>0){w=v;draw();} };
  el.querySelector(".rs").onclick=()=>{ delete ST.tp.pes; save(); ["P1","P2","F1","F2"].forEach(k=>el.querySelector(`[data-g=${k}]`).value=PES[k]); draw(); };
  draw(); }};
/* Génétique quantitative 2 : sélection */
ANIM.selection={t:"La sélection : de S à R et à la F3",mount(el){
  const P={mu:0.5695,sg:0.1046,p:10,H:0.36};
  el.innerHTML=`<div class="ctl"><label>Proportion gardée <input type="range" min="1" max="50" value="10" data-k="p"> <b class="pv"></b></label><label>H² <input type="range" min="0" max="1" step="0.01" value="0.36" data-k="H"> <b class="hv"></b></label></div><div class="fig"></div><div class="read"></div><p class="small muted">Départ : tes données (x̄F2 = 0,5695 g ; σ = 0,1046 g ; H² = 0,36). La zone colorée = grains gardés ; la courbe pointillée = F3 attendue.</p>`;
  const draw=()=>{ const p=P.p/100, z=invN(1-p), i=phi(z)/p, S=i*P.sg, R=P.H*S, W=460,H=200, x=v=>20+(v-(P.mu-3.5*P.sg))/(7*P.sg)*(W-40), y=d=>H-20-d/phi(0)*(H-50);
    let s=`<svg viewBox="0 0 ${W} ${H+20}"><line x1="20" y1="${H-20}" x2="${W-20}" y2="${H-20}" style="stroke:var(--muted)"/>`;
    const curve=(mu,st)=>{ let d=""; for(let k=0;k<=120;k++){ const v=P.mu-3.5*P.sg+k*7*P.sg/120; d+=(k?"L":"M")+x(v).toFixed(1)+" "+y(phi((v-mu)/P.sg)).toFixed(1); } return `<path d="${d}" style="fill:none;${st}"/>`; };
    let a=`M${x(P.mu+z*P.sg)} ${H-20}`; for(let k=0;k<=60;k++){ const v=P.mu+z*P.sg+k*(3.5-z)*P.sg/60; a+=`L${x(v).toFixed(1)} ${y(phi((v-P.mu)/P.sg)).toFixed(1)}`; } a+=`L${x(P.mu+3.5*P.sg)} ${H-20}Z`;
    s+=`<path d="${a}" style="fill:#B0306A;opacity:.3"/>`+curve(P.mu,"stroke:#B0306A;stroke-width:2.5")+curve(P.mu+R,"stroke:#11756F;stroke-width:2;stroke-dasharray:6 4");
    const mk=(v,l,c,yy)=>`<line x1="${x(v)}" y1="30" x2="${x(v)}" y2="${H-20}" style="stroke:${c};stroke-width:1.5"/>`+txt(x(v),yy,l,{s:10,c});
    s+=mk(P.mu,"x̄F2","#B0306A",24)+mk(P.mu+S,"x̄ sélectionnés","#c0392b",14)+mk(P.mu+R,"x̄F3","#11756F",H+12);
    el.querySelector(".fig").innerHTML=s+`</svg>`; el.querySelector(".pv").textContent=P.p+" %"; el.querySelector(".hv").textContent=fr(P.H,2);
    el.querySelector(".read").textContent=`i = ${fr(i,3)} (10 % → 1,755 ; 5 % → 2,06)\nS = i × σ = ${fr(i,3)} × ${fr(P.sg,4)} = ${fr(S,4)} g\nR = H² × S = ${fr(P.H,2)} × ${fr(S,4)} = ${fr(R,4)} g\nx̄F3 = ${fr(P.mu,4)} + ${fr(R,4)} = ${fr(P.mu+R,4)} g`; };
  el.querySelectorAll("input").forEach(i=>i.oninput=()=>{ P[i.dataset.k]=+i.value; draw(); }); draw(); }};

/* Cytogénétique 1 : chaîne du caryotype */
ANIM.chaine={t:"Du prélèvement au caryotype, étape par étape",mount(el){
  const cell=(x,y,r,extra="")=>`<circle cx="${x}" cy="${y}" r="${r}" style="fill:#F5E6F2;stroke:#8A2F7E;stroke-width:2"/>${extra}`;
  const chrs=(x,y,sp)=>[0,1,2,3,4,5].map(i=>`<rect x="${x+(i%3)*sp-4}" y="${y+Math.floor(i/3)*sp-8}" width="6" height="18" rx="3" style="fill:#8A2F7E" transform="rotate(${i*31} ${x+(i%3)*sp} ${y+Math.floor(i/3)*sp})"/>`).join("");
  const STEPS=[
   ["1. Prélever","Sang (lymphocytes T), villosités choriales (trophoblaste) ou liquide amniotique (amniocytes).",`<rect x="190" y="40" width="40" height="110" rx="8" style="fill:none;stroke:var(--ink);stroke-width:2"/><rect x="192" y="90" width="36" height="58" rx="6" style="fill:#c0392b;opacity:.75"/>${txt(210,175,"tube hépariné")}`],
   ["2. Cultiver","Milieu + sérum de veau fœtal (facteurs de croissance) + PHA (ou concanavaline A) : les LT sortent de G0 et se divisent. 37 °C.",`${cell(150,90,26)}${cell(230,90,34)}${cell(290,70,20)}${cell(300,115,20)}${txt(150,140,"LT en G0")}${txt(230,140,"+ PHA : grossit")}${txt(295,150,"division")}`],
   ["3. Colchicine","Empêche la polymérisation de la tubuline : pas de fuseau, les cellules s'accumulent en métaphase.",`${cell(210,95,48,chrs(192,88,18))}<line x1="150" y1="95" x2="175" y2="95" style="stroke:#94600A;stroke-width:3;stroke-dasharray:3 3"/><line x1="245" y1="95" x2="270" y2="95" style="stroke:#94600A;stroke-width:3;stroke-dasharray:3 3"/>${txt(210,170,"fuseau absent · bloquée en métaphase")}`],
   ["4. Choc hypotonique","KCl dilué : l'eau entre, la cellule gonfle et les chromosomes s'écartent. AVANT la fixation.",`${cell(210,95,66,chrs(180,80,30))}${txt(210,180,"cellule gonflée")}`],
   ["5. Fixer","Méthanol / acide acétique : la cellule est tuée et figée (rigide).",`${cell(210,95,66,chrs(180,80,30))}<rect x="140" y="25" width="140" height="140" style="fill:none;stroke:#2F5DA8;stroke-width:2;stroke-dasharray:6 4"/>${txt(210,180,"structure figée")}`],
   ["6. Étaler","On laisse tomber une goutte sur une lame : les cellules éclatent, les chromosomes s'étalent (plaque métaphasique).",`<rect x="90" y="120" width="240" height="20" rx="3" style="fill:#ddd;stroke:var(--ink)"/>${chrs(170,70,40)}${txt(210,165,"plaque métaphasique sur lame")}`],
   ["7. Dénaturer et colorer","Trypsine (bandes G) ou chaleur (bandes R), puis Giemsa : bandes claires et sombres.",`${[0,1,2].map(i=>`<rect x="${170+i*30}" y="40" width="14" height="110" rx="7" style="fill:#F5E6F2;stroke:#8A2F7E"/>`+[0,1,2,3,4].map(j=>`<rect x="${170+i*30}" y="${48+j*20+i*3}" width="14" height="9" style="fill:#8A2F7E"/>`).join("")).join("")}${txt(210,170,"bandes G")}`],
   ["8. Observer","Au moins 16 à 30 métaphases photographiées et analysées : compter, repérer une mosaïque.",`<circle cx="210" cy="90" r="60" style="fill:none;stroke:var(--ink);stroke-width:3"/>${chrs(185,75,25)}${txt(210,172,"microscope · photo")}`],
   ["9. Classer et interpréter","Par paires selon la taille, le centromère et les bandes ; formule ISCN ; grille Nombre · Sexe · Type · Nom · Équilibre · Conséquence.",`${[...Array(12)].map((_,i)=>`<rect x="${70+i*24}" y="${60+(i>5?50:0)-(i>5?0:0)}" width="8" height="${40-i*2}" rx="4" style="fill:#8A2F7E"/><rect x="${80+i*24}" y="${60+(i>5?50:0)}" width="8" height="${40-i*2}" rx="4" style="fill:#8A2F7E"/>`).join("")}${txt(210,170,"caryogramme")}`]];
  let k=0; el.innerHTML=`<div class="fig"></div><div class="read"></div><div class="ctl"><button class="btn pv">← Précédent</button><button class="btn primary nx">Suivant →</button><span class="small muted cnt"></span></div>`;
  const draw=()=>{ const [h,t,s]=STEPS[k]; el.querySelector(".fig").innerHTML=`<svg viewBox="0 0 420 190">${txt(210,18,h,{s:15,w:1})}${s}</svg>`; el.querySelector(".read").textContent=t; el.querySelector(".cnt").textContent=`${k+1}/${STEPS.length}`; };
  el.querySelector(".nx").onclick=()=>{ k=Math.min(STEPS.length-1,k+1); draw(); }; el.querySelector(".pv").onclick=()=>{ k=Math.max(0,k-1); draw(); }; draw(); }};
/* Cytogénétique 2 : cycle cellulaire */
ANIM.cycle={t:"Le cycle cellulaire, la PHA et la colchicine",mount(el){
  const PH=[["G1",0,.35,"Croissance : la cellule grossit, fabrique ARN, protéines, organites.","46 molécules (1 chromatide par chromosome)"],["S",.35,.65,"Réplication de l'ADN ; duplication du centrosome.","46 → 92 molécules"],["G2",.65,.9,"Préparation de la mitose, vérification de la réplication.","92 molécules (2 chromatides)"],["M",.9,1,"Mitose : prophase, prométaphase, métaphase, anaphase, télophase, puis cytocinèse.","92 en métaphase, puis 46 par cellule fille"]];
  let t=0, g0=true, col=false, nmeta=0, tm=null;
  el.innerHTML=`<div class="fig"></div><div class="read"></div><div class="ctl"><button class="btn primary ph">Ajouter la PHA</button><button class="btn co">Ajouter la colchicine</button><button class="btn pl">Lecture</button><button class="btn rs">Recommencer</button></div>`;
  const draw=()=>{ const cx=150,cy=120,r=80, d=Math.PI/180; let s=`<svg viewBox="0 0 440 240">`;
    const colr=["#7FA6F0","#E7BF55","#5BC98A","#F07A6A"];
    PH.forEach(([n,a,b],i)=>{ const A=-Math.PI/2+a*2*Math.PI, B=-Math.PI/2+b*2*Math.PI; s+=`<path d="M${cx+r*Math.cos(A)} ${cy+r*Math.sin(A)} A${r} ${r} 0 ${b-a>.5?1:0} 1 ${cx+r*Math.cos(B)} ${cy+r*Math.sin(B)}" style="fill:none;stroke:${colr[i]};stroke-width:16"/>`; const M=(A+B)/2; s+=txt(cx+(r+26)*Math.cos(M),cy+(r+26)*Math.sin(M)+4,n,{s:13,w:1}); });
    s+=`<line x1="${cx+60}" y1="${cy-60}" x2="275" y2="45" style="stroke:var(--muted);stroke-dasharray:4 3"/>`+txt(300,20,"G0 · repos",{s:12,w:1});
    let px,py,ph; if(g0){ px=285;py=42;ph=["G0",0,0,"Lymphocyte T au repos, hors du cycle : il ne se divise pas.","46 molécules"]; } else { const A=-Math.PI/2+t*2*Math.PI; px=cx+r*Math.cos(A); py=cy+r*Math.sin(A); ph=PH.find(p=>t>=p[1]&&t<p[2])||PH[3]; }
    s+=`<circle cx="${px}" cy="${py}" r="10" style="fill:#8A2F7E;stroke:#fff;stroke-width:2"/>`;
    const two=!g0&&t>=.5; s+=`<g transform="translate(330 120)"><rect x="-6" y="-30" width="9" height="60" rx="4" style="fill:#8A2F7E"/>${two?`<rect x="5" y="-30" width="9" height="60" rx="4" style="fill:#8A2F7E"/><circle cx="4" cy="0" r="4" style="fill:#fff"/>`:""}</g>`+txt(335,175,two?"2 chromatides":"1 chromatide",{s:11});
    s+=txt(cx,cy-4,ph[0],{s:18,w:1})+txt(cx,cy+16,col?"colchicine : blocage en M":"",{s:10,c:"#94600A"});
    s+=txt(335,205,col?`métaphases accumulées : ${nmeta}`:"",{s:11,w:1});
    el.querySelector(".fig").innerHTML=s+`</svg>`; el.querySelector(".read").textContent=`${ph[0]} : ${ph[3]}\nADN : ${ph[4]}`; };
  const tick=()=>{ if(!document.body.contains(el)){clearInterval(tm);return;} if(g0) return; if(col&&t>=.93){ t=.93; nmeta++; } else t=(t+.01)%1; draw(); };
  el.querySelector(".ph").onclick=()=>{ g0=false; t=0; draw(); }; el.querySelector(".co").onclick=e=>{ col=!col; e.target.textContent=col?"Retirer la colchicine":"Ajouter la colchicine"; draw(); };
  el.querySelector(".pl").onclick=e=>{ if(tm){clearInterval(tm);tm=null;e.target.textContent="Lecture";} else {tm=setInterval(tick,80);e.target.textContent="Pause";} };
  el.querySelector(".rs").onclick=()=>{ g0=true;t=0;col=false;nmeta=0; el.querySelector(".co").textContent="Ajouter la colchicine"; draw(); }; draw(); }};
/* Cytogénétique : mitose et méiose phase par phase */
const STEPPER=(steps)=>({mount(el){ let k=0; el.innerHTML=`<div class="fig"></div><div class="read"></div><div class="ctl"><button class="btn pv">← Précédent</button><button class="btn primary nx">Suivant →</button><span class="small muted cnt"></span></div>`;
  const draw=()=>{ el.querySelector(".fig").innerHTML=CELLDRAW.M[steps[k][0]](); el.querySelector(".read").textContent=steps[k][1]; el.querySelector(".cnt").textContent=`${k+1}/${steps.length}`; };
  el.querySelector(".nx").onclick=()=>{ k=Math.min(steps.length-1,k+1); draw(); }; el.querySelector(".pv").onclick=()=>{ k=Math.max(0,k-1); draw(); }; draw(); }});
ANIM.mitose=Object.assign({t:"La mitose phase par phase (2n = 4)"},STEPPER([
 ["interphase","Interphase (G2) : ADN répliqué (4C), centrosome dupliqué. Chromatine décondensée dans le noyau, nucléole présent."],
 ["prophase","Prophase : condensation (condensines) ; chromosomes à 2 chromatides ; nucléole disparu ; centrosomes vers les pôles, asters, début du fuseau. 2n = 4 chromosomes, 8 chromatides, 4C."],
 ["prometaphase","Prométaphase : fragmentation de l'enveloppe nucléaire (lamines phosphorylées par CDK1) ; les kinétochores capturent les microtubules ; congression vers l'équateur."],
 ["metaphase","Métaphase : chromosomes alignés sur la plaque équatoriale, bi-orientés ; condensation maximale (caryotype). Point de contrôle du fuseau : attente que tous les kinétochores soient attachés."],
 ["anaphase","Anaphase : APC/C → sécurine dégradée → séparase coupe les cohésines. Les chromatides sœurs se séparent (A : vers les pôles ; B : écartement des pôles). 8 chromosomes à 1 chromatide dans la cellule, toujours 4C."],
 ["telophase","Télophase : décondensation, reformation des enveloppes nucléaires et des nucléoles ; début du sillon de division (anneau d'actine-myosine II)."],
 ["cyto","Cytodiérèse : le sillon se resserre, abscission : 2 cellules filles identiques, 2n = 4 chromosomes à 1 chromatide, 2C. (Végétal : phragmoplaste et plaque cellulaire.)"]]));
ANIM.meiose=Object.assign({t:"La méiose phase par phase (2n = 4)"},STEPPER([
 ["mI_pro","Prophase I : leptotène (condensation, cassures Spo11), zygotène (complexe synaptonémal), pachytène (bivalents, crossing-over), diplotène (chiasmas), diacinèse. 2 bivalents = 4 chromosomes, 8 chromatides, 4C."],
 ["mI_meta","Métaphase I : bivalents sur la plaque ; kinétochores sœurs co-orientés ; orientation de chaque paire au hasard (brassage interchromosomique)."],
 ["mI_ana","Anaphase I : Rec8 coupée sur les bras (cohésine centromérique protégée par la shugoshine) : les HOMOLOGUES se séparent, chromatides sœurs unies. Réductionnelle."],
 ["mI_telo","Télophase I + intercinèse (sans phase S) : 2 cellules n = 2 chromosomes à 2 chromatides, 2C."],
 ["mII_meta","Métaphase II : dans chaque cellule, n chromosomes à 2 chromatides alignés."],
 ["mII_ana","Anaphase II : la cohésine centromérique est coupée : les chromatides sœurs se séparent. Équationnelle."],
 ["mII_telo","Télophase II : 4 cellules n = 2 chromosomes à 1 chromatide (1C), toutes différentes (brassages inter- et intrachromosomique)."]]));
/* Cytogénétique 3 : interpréter un caryotype (outil existant) */
ANIM.karyo={t:"Interpréter un caryotype (image en bandes)",mount(el){ KARYO.mount(el); }};

const ANIMS={bioinfo:["pcr","gel","restr","cadres"],quanti:["haricot","selection"],cyto:["chaine","cycle","mitose","meiose","karyo"]};

/* ---------- Fiches et checklists ---------- */
const FICHE={
 bioinfo:`<p class="formula">PCR : 95 °C dénaturation → hybridation (≈ Tm − 5) → 72 °C élongation ; × 25-35 ; 2ⁿ copies
Tm = 2(A+T) + 4(G+C)
Gel : ADN (−) → anode (+) ; petit = loin ; marqueur au puits 1 ; BET sous UV
Restriction : linéaire n sites → n + 1 fragments ; circulaire n → n ; double digestion : fragment recoupé
Cadres : 3 par brin, 6 en tout ; ORF = ATG … stop
Score = Σse − ΣP ; P = x + y·L ; E-value faible = significatif</p>`,
 quanti:`<p class="formula">x̄ = Σx / n      s² = Σ(x − x̄)² / (n − 1)      s = √s²      CV = s / x̄
V_E = (V_P1 + V_P2 + V_F1) / 3   (fiche TP ; cours : [(V_P1 + V_P2)/2 + V_F1]/2)
V_G = V_F2 − V_E      H² = V_G / V_F2
σ_P = √V_F2      S = i × σ_P (10 % : 1,755 ; 5 % : 2,06)      R = H² × S      x̄F3 = x̄F2 + R
Castle-Wright : n = (x̄P1 − x̄P2)² / [8 (V_F2 − V_F1)]</p>`,
 cyto:`<p class="formula">Prélever · Cultiver (SVF + PHA) · Colchicine · Choc hypotonique · Fixer · Étaler · Dénaturer + colorer (G : trypsine ; R : chaleur) · Analyser 16-30 métaphases · Classer
Grille : Nombre · Sexe · Type · Nom · Équilibré ? · Conséquence / conseil
ISCN : nombre,gonosomes,anomalies   46,XX,rob(14;21)(q10;q10),+21   47,XY,+21[18]/46,XY[12]
Équilibrées : inv, t réciproque, rob chez le porteur à 45 | Déséquilibrées : +, −, del, dup, i, r, rob + 21 libre</p>`};
const KNOW={
 bioinfo:["PCR : 3 étapes, températures, ingrédients, rôle des amorces et du MgCl₂","Tm et % GC ; calculer une Tm (Wallace)","Électrophorèse : sens, taille, marqueur, BET, séparer deux bandes","Séquençage : Sanger et NGS","Carte de restriction : fragments, double digestion, dessin linéaire et circulaire","Cadres de lecture et ORF","Définitions : bioinformatique, base / banque, FASTA, BLAST, E-value, score"],
 quanti:["P1, P2, F1, F2 et ce qu'ils mesurent","Calculer x̄, s², s à la main et à la calculatrice (sₓ)","Construire et décrire les histogrammes (Q4)","Expliquer pourquoi la F2 varie plus (Q5)","V_E, V_G, H² et interprétation (Q6-Q7)","S, R, x̄F3, limites (Q8)","Commenter tes données (V_P1 > V_F2, CV)"],
 cyto:["Prélèvements et origine des cellules (trophoblaste)","Culture : SVF, PHA, colchicine ; choc hypotonique, fixation, étalement, coloration","Cycle G0-G1-S-G2-M et molécules d'ADN","Morphologie d'un chromosome métaphasique","Classer : taille, centromère, bandes","Grille d'interprétation et formule ISCN","Tous les cas probables (tableau du cours) et l'atlas du TP 2021","Risque pour la descendance d'un porteur de translocation"]};

/* ---------- Rendu d'une partie ---------- */
const nav=(cur)=>`<div class="tpnav"><a href="#tp" aria-current="${cur===""}">Accueil TP</a>${ORDER.map(p=>`<a href="#tp-${p}" aria-current="${cur===p}">${PART[p].t}</a>`).join("")}<a href="#tp-examen" aria-current="${cur==="examen"}">Examen blanc 1 h 30</a></div>`;
const SUBS=[["cours","Cours"],["theo","Notions de cours"],["anim","Animations"],["ex","Exercices"],["qcm","QCM"],["cartes","Flashcards"],["fiche","Fiche par cœur"]];
function partView(app,p,sub){
  sub=SUBS.some(s=>s[0]===sub)?sub:"cours";
  const nq=TPD.qcm[p].length, ne=TPD.ex[p].reduce((a,t)=>a+t.qs.length,0);
  app.innerHTML=`<div class="stack">${nav(p)}<div><span class="eyebrow">TP · ${esc(PART[p].long)}</span><h2 style="margin:2px 0">${esc(PART[p].t)}</h2><p class="small muted" style="margin:0">À l'examen : ${esc(PART[p].prof)}.</p></div>
   <div class="tpsub">${SUBS.map(([k,l])=>`<a href="#tp-${p}-${k}" aria-current="${k===sub}">${l}${k==="qcm"?` (${nq})`:k==="ex"?` (${ne})`:k==="cartes"?` (${CARD[p].length})`:k==="theo"?` (${TPTHEO.Q[p].length})`:""}</a>`).join("")}</div><div id="tpbody"></div></div>`;
  const B=$("#tpbody",app);
  if(sub==="cours"){ const S=sections(p);
    B.innerHTML=`<article class="fiche">${S.map((s,si)=>`<section><h3>${s.h}</h3>${s.b.replace(/<table>/g,'<div class="tbl"><table>').replace(/<\/table>/g,'</table></div>')}${s.ask.map((a,ai)=>`<div class="ask" data-k="${si}_${ai}"><span class="eyebrow">Arrête-toi et réponds</span><div class="q">${esc(a[0])}</div><textarea placeholder="Réponds d'abord avec tes mots.">${esc(ST.asks["tp_"+p+"_"+si+"_"+ai]||"")}</textarea><div class="row" style="margin-top:8px"><button class="btn sm primary rv">Voir la réponse</button></div><div class="out"></div></div>`).join("")}</section>`).join("")}
     <div class="row" style="margin-top:14px"><a class="btn primary" href="#tp-${p}-anim">Animations →</a><a class="btn" href="#tp-${p}-ex">Exercices</a><a class="btn" href="#tp-${p}-qcm">QCM</a></div></article>`;
    $$(".ask",B).forEach(box=>{ const [si,ai]=box.dataset.k.split("_"), a=S[+si].ask[+ai], ta=$("textarea",box), key="tp_"+p+"_"+si+"_"+ai;
      ta.oninput=()=>{ ST.asks[key]=ta.value; save(); }; $(".rv",box).onclick=e=>{ e.currentTarget.disabled=true; $(".out",box).innerHTML=`<div class="ans"><b>Réponse attendue :</b> ${esc(a[1])}</div>`; }; });
  }
  if(sub==="anim"){ B.innerHTML=ANIMS[p].map(k=>`<section class="stack" style="margin-bottom:16px"><h3 style="margin:0">${esc(ANIM[k].t)}</h3><div class="tpanim" data-an="${k}"></div></section>`).join(""); $$("[data-an]",B).forEach(d=>ANIM[d.dataset.an].mount(d)); }
  if(sub==="ex"){ let html=""; TPD.ex[p].forEach(t=>{ html+=`<h3>${esc(t.t)}</h3>`+t.qs.map((q,qi)=>{ const key=t.id+"_"+qi; return `<div class="tdq tpcard" style="margin-bottom:10px"><div class="row" style="justify-content:space-between"><b>${esc(String(q.n))}</b><label class="small"><input type="checkbox" data-ok="${key}" ${ST.tp.ex[key]?"checked":""}> Je sais le refaire seul</label></div>${q.fig||""}<div class="tpq">${esc(q.q).replace(/\n/g,"<br>")}</div><textarea data-ta="${key}" rows="4" style="width:100%" placeholder="Ta réponse d'abord (formule, calcul, interprétation…)">${esc(ST.tdAns[key]||"")}</textarea><details><summary><b>Corrigé</b></summary>${q.sol}</details></div>`; }).join(""); });
    B.innerHTML=html; $$("[data-ok]",B).forEach(c=>c.onchange=()=>{ c.checked?ST.tp.ex[c.dataset.ok]=1:delete ST.tp.ex[c.dataset.ok]; save(); }); $$("[data-ta]",B).forEach(t=>t.oninput=()=>{ ST.tdAns[t.dataset.ta]=t.value; save(); }); }
  if(sub==="qcm"){ const pool=TPD.qcm[p]; const seen=pool.filter(q=>ST.q[q.id]).length, ok=pool.filter(q=>ST.q[q.id]&&ST.q[q.id].last).length;
    B.innerHTML=`<div class="panel stack"><p style="margin:0">${pool.length} QCM, chacun corrigé proposition par proposition. Vus : ${seen} · justes à la dernière tentative : ${ok}.</p><div class="row"><button class="btn primary" data-s="10">Série de 10</button><button class="btn" data-s="0">Toutes</button><button class="btn" data-s="err">Mes erreurs</button></div></div><div id="ser"></div>`;
    $$("[data-s]",B).forEach(b=>b.onclick=()=>{ const m=b.dataset.s; let L=m==="err"?pool.filter(q=>ST.q[q.id]&&!ST.q[q.id].last):pool.slice(); if(!L.length){toast("Aucune erreur enregistrée");return;} const w=q=>{const r=ST.q[q.id]; return !r?2:(r.last?0:3);}; L=shuffle(L).sort((a,b)=>w(b)-w(a)); if(m==="10") L=shuffle(L.slice(0,10)); series($("#ser",B),L); }); }
  if(sub==="theo"){ TPTHEO.series=series; TPTHEO.render(B,p); }
  if(sub==="cartes"){ cards(B,p); }
  if(sub==="fiche"){ B.innerHTML=`<div class="panel stack"><h3>À savoir par cœur</h3>${FICHE[p]}<h3>Ce que je sais faire</h3><div class="stack" style="gap:4px">${KNOW[p].map((k,i)=>`<label class="small" style="display:flex;gap:8px;align-items:flex-start"><input type="checkbox" data-k="${p}k${i}" ${ST.tp[p+"k"+i]?"checked":""}><span style="flex:1">${esc(k)}</span></label>`).join("")}</div></div>`;
    $$("input[data-k]",B).forEach(c=>c.onchange=()=>{ c.checked?ST.tp[c.dataset.k]=1:delete ST.tp[c.dataset.k]; save(); }); }
}
function series(box,list){ let i=0,ok=0; const next=()=>{ if(i>=list.length){ box.innerHTML=`<div class="panel"><h3>${ok}/${list.length} juste(s)</h3><p class="small muted">Les questions ratées ou hésitantes reviennent en priorité.</p></div>`; return; }
  box.innerHTML=`<div class="progress" style="margin:10px 0"><span>${i+1}/${list.length}</span><span class="bar"><i style="width:${i/list.length*100}%"></i></span><span>${ok} juste(s)</span></div>${qcmHTML(list[i],i,list.length)}`;
  mountTrainQ($(".qcard",box),list[i],r=>{ if(r) ok++; i++; next(); }); box.scrollIntoView({behavior:"smooth",block:"start"}); }; next(); }
function cards(B,p){ const C=CARD[p].map((c,i)=>({id:p+i,f:c[0],b:c[1]}));
  const due=()=>{ const w=c=>{ const r=ST.tp.cards[c.id]; return r===undefined?1:r?0:2; }; return shuffle(C).sort((a,b)=>w(b)-w(a)); };
  let L=due(), i=0;
  const draw=()=>{ const known=C.filter(c=>ST.tp.cards[c.id]).length; if(i>=L.length){ B.innerHTML=`<div class="panel"><h3>Paquet terminé : ${known}/${C.length} sues</h3><button class="btn primary" id="rc">Recommencer (à revoir d'abord)</button></div>`; $("#rc",B).onclick=()=>{L=due();i=0;draw();}; return; }
    const c=L[i]; B.innerHTML=`<div class="flash stack"><div class="small muted">${i+1}/${L.length} · sues : ${known}/${C.length}</div><div class="fcard"><div class="ft">${esc(c.f)}</div><div class="hint small muted">Touche la carte pour voir la réponse</div><div class="bk" hidden>${esc(c.b)}</div></div><div class="row" id="ans" hidden><button class="btn" data-r="0">À revoir</button><button class="btn primary" data-r="1">Je savais</button></div></div>`;
    const card=$(".fcard",B); card.onclick=()=>{ card.classList.toggle("flip"); $(".bk",card).hidden=!card.classList.contains("flip"); $(".hint",card).hidden=card.classList.contains("flip"); $("#ans",B).hidden=false; };
    $$("[data-r]",B).forEach(b=>b.onclick=()=>{ ST.tp.cards[c.id]=b.dataset.r==="1"?1:0; save(); i++; draw(); }); };
  draw(); }

/* ---------- Accueil TP ---------- */
function nextAction(){
  const t=new Date(); const iso=t.getFullYear()+"-"+String(t.getMonth()+1).padStart(2,"0")+"-"+String(t.getDate()).padStart(2,"0");
  const today=PLAN.find(x=>x[0]===iso);
  const sc=ORDER.map(p=>{ const q=TPD.qcm[p], seen=q.filter(x=>ST.q[x.id]).length, ok=q.filter(x=>ST.q[x.id]&&ST.q[x.id].last).length, err=q.filter(x=>ST.q[x.id]&&!ST.q[x.id].last).length, cr=CARD[p].filter((_,i)=>ST.tp.cards[p+i]===0).length, ex=TPD.ex[p].reduce((a,tt)=>a+tt.qs.filter((_,i)=>ST.tp.ex[tt.id+"_"+i]).length,0), nex=TPD.ex[p].reduce((a,tt)=>a+tt.qs.length,0);
    return {p,score:(ok/q.length)*0.5+(ex/nex)*0.3+(CARD[p].filter((_,i)=>ST.tp.cards[p+i]===1).length/CARD[p].length)*0.2,seen,err,cr,ex,nex,nq:q.length}; });
  const weak=sc.slice().sort((a,b)=>a.score-b.score)[0];
  const acts=[];
  if(today) acts.push(`<li><b>Aujourd'hui (${esc(today[1])})</b> : ${esc(today[2])}</li>`);
  sc.filter(x=>x.err).forEach(x=>acts.push(`<li><a href="#tp-${x.p}-qcm">${PART[x.p].t}</a> : <b>${x.err} QCM ratés</b> à refaire (bouton « Mes erreurs »).</li>`));
  sc.filter(x=>x.cr).forEach(x=>acts.push(`<li><a href="#tp-${x.p}-cartes">${PART[x.p].t}</a> : ${x.cr} flashcard(s) « à revoir ».</li>`));
  acts.push(`<li>Partie la moins avancée : <a href="#tp-${weak.p}"><b>${PART[weak.p].t}</b></a> (exercices maîtrisés ${weak.ex}/${weak.nex}, QCM vus ${weak.seen}/${weak.nq}).</li>`);
  const last=ST.tp.exams[ST.tp.exams.length-1];
  acts.push(last?`<li>Dernier examen blanc : ${fr(last.note,1)}/20${last.note<18?" : refais les erreurs, puis repasse un examen blanc.":" : excellent, garde le rythme."}</li>`:`<li>Tu n'as encore passé <a href="#tp-examen">aucun examen blanc de TP</a> : fais-en un dès que les 3 parties sont vues, puis la veille.</li>`);
  return `<div class="panel stack" style="border-color:var(--acc)"><h3>Ta prochaine action</h3><ul style="margin:0">${acts.join("")}</ul></div>`;
}
const PLAN=[["2026-11-27","Ven 27","Cytogénétique : cours + animations (chaîne, cycle) + tableau des cas probables."],["2026-11-28","Sam 28","Cytogénétique : exercices (contrôles 2016-2019, formules), caryotypes en image (animation 3), QCM jusqu'à 0 erreur."],["2026-11-29","Dim 29","Génétique quantitative : cours, calculatrice haricot, exercices A et B à la main."],["2026-11-30","Lun 30","Génétique quantitative : exercices C à G, histogramme à la main, phrases de conclusion, QCM."],["2026-12-01","Mar 1","Bioinformatique : PCR, gel, séquençage, cadres (animations) + exercices 1, 4, 5, 7, 8."],["2026-12-02","Mer 2","Bioinformatique : cartes de restriction (animation en mode carte cachée, exercices 2, 3, 6), FASTA, BLAST. QCM."],["2026-12-03","Jeu 3","Examen blanc 1 h 30 + flashcards des 3 parties + refaire toutes les erreurs. Dormir tôt."],["2026-12-04","Ven 4 · examen","30 min : les 3 fiches par cœur. Calculatrice (mode STAT), crayon, gomme, règle."]];
function home(app){
  const t=new Date(); t.setHours(0,0,0,0); const d=Math.round((EXAM_DAY-t)/864e5);
  const prog=p=>{ const q=TPD.qcm[p], ok=q.filter(x=>ST.q[x.id]&&ST.q[x.id].last).length, k=KNOW[p].filter((_,i)=>ST.tp[p+"k"+i]).length, c=CARD[p].filter((_,i)=>ST.tp.cards[p+i]).length; return {ok,nq:q.length,k,nk:KNOW[p].length,c,nc:CARD[p].length}; };
  const last=ST.tp.exams[ST.tp.exams.length-1];
  app.innerHTML=`<div class="stack">${nav("")}
   <div><span class="eyebrow">Examen de TP · module Génétique II</span><h2 style="margin:2px 0">Objectif 20/20 le 4 décembre</h2><p class="muted" style="margin:0">1 h 30 · 3 parties : bioinformatique, génétique quantitative, cytogénétique. ${d>0?`<b>J − ${d}</b>`:d===0?"<b>C'est aujourd'hui.</b>":""}${last?` · dernier examen blanc : <b>${fr(last.note,1)}/20</b>`:""}</p></div>
   <div class="g3" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px">${ORDER.map(p=>{ const g=prog(p); return `<a class="tpcard" href="#tp-${p}" style="text-decoration:none;color:inherit"><b>${PART[p].t}</b><div class="small muted" style="margin:6px 0">QCM justes ${g.ok}/${g.nq} · fiche ${g.k}/${g.nk} · cartes ${g.c}/${g.nc}</div><span class="bar" style="display:block"><i style="width:${(g.ok/g.nq*50+g.k/g.nk*25+g.c/g.nc*25)}%"></i></span></a>`; }).join("")}</div>
   ${nextAction()}
   <div class="panel stack"><h3>Format et stratégie</h3>
    <p style="margin:0">Le format n'est pas connu : les anciens contrôles de TP étaient <b>rédigés</b> (2016-2018) ou en <b>QCM</b> avec barème négatif (2018/19). L'examen blanc de cet onglet mélange les deux.</p>
    <ul style="margin:0"><li><b>Temps</b> : ≈ 25 min par partie + 15 min de relecture ; commence par la partie la plus sûre.</li><li><b>Calcul</b> : formule → valeurs → résultat avec unité → phrase de conclusion.</li><li><b>Caryotype</b> : compter d'abord, puis Nombre · Sexe · Type · Nom · Équilibre · Conséquence ; formule ISCN.</li><li><b>Carte de restriction</b> : sites, somme des tailles, fragment recoupé, dessin, vérification.</li><li><b>Barème négatif</b> : ne coche ou ne relie que ce dont tu es sûr.</li></ul></div>
   <div class="panel stack"><h3>Plan jusqu'au 4 décembre</h3><div class="stack" style="gap:6px">${PLAN.map(([iso,day,x])=>`<label class="small" style="display:flex;gap:8px;align-items:flex-start"><input type="checkbox" data-k="plan-${iso}" ${ST.tp["plan-"+iso]?"checked":""}><span style="flex:1"><b>${day}</b> : ${esc(x)}</span></label>`).join("")}</div></div>
   <div class="panel stack"><h3>Pièges relevés dans tes notes</h3><ul class="small" style="margin:0"><li>Le <b>trophoblaste</b> (pas l'embryoblaste) donne le syncytiotrophoblaste et les villosités choriales.</li><li><b>ddNTP</b> = séquençage de Sanger, pas PCR ; la PCR utilise une <b>ADN</b> polymérase.</li><li>Bandes superposées : gel plus concentré, tension plus faible, migration plus longue.</li><li>V_E : formule de la <b>fiche de TP</b> (/3).</li><li>Âge maternel : <b>&gt; 36 ans</b> dans le document officiel du TP caryotype 2021 (et la copie notée de 2016) ; <b>&gt; 38 ans</b> dans le cours. À l'examen de TP, écris « &gt; 36 ans (38 ans selon le cours) ».</li><li>Plasmide coupé une fois = 1 fragment (linéarisé).</li><li>Trisomie 21 <b>libre</b> : accident ; par <b>translocation</b> : caryotype des parents.</li></ul></div>
   <a class="btn primary" href="#tp-examen" style="align-self:flex-start">Passer un examen blanc de TP (1 h 30)</a></div>`;
  $$("input[data-k]",app).forEach(c=>c.onchange=()=>{ c.checked?ST.tp[c.dataset.k]=1:delete ST.tp[c.dataset.k]; save(); });
}

/* ---------- Examen blanc de TP ---------- */
const RED={
 cyto:[["46,XX,rob(14;21)(q10;q10),+21","46 ; fille ; structure ; trisomie 21 par translocation robertsonienne 14;21 (2 chromosomes 21 libres + 1 soudé au 14) ; déséquilibrée ; caryotype des deux parents (porteur équilibré possible)."],
  ["45,XY,rob(14;21)(q10;q10)","45 ; homme ; structure ; porteur sain d'une translocation robertsonienne ; équilibrée ; risque de fausses couches et d'enfant trisomique 21 : diagnostic prénatal."],
  ["47,XX,+21[18]/46,XX[12]","47/46 ; fille ; nombre ; trisomie 21 en mosaïque (18 cellules trisomiques, 12 normales) ; déséquilibrée ; accident mitotique post-zygotique, phénotype souvent atténué."],
  ["46,X,i(X)(q10)","46 ; femme ; structure ; isochromosome Xq : monosomie Xp + trisomie Xq ; déséquilibré ; syndrome de Turner."],
  ["46,X,del(X)(q21)","46 ; femme ; structure ; délétion du bras long d'un X (monosomie partielle Xq) ; déséquilibrée ; insuffisance ovarienne (variante de Turner)."],
  ["47,XXY","47 ; homme ; nombre ; Klinefelter ; déséquilibré ; infertilité (azoospermie), grande taille."],
  ["47,XYY","47 ; homme ; nombre ; syndrome du double Y ; déséquilibré ; non-disjonction en méiose II paternelle ; phénotype souvent normal."],
  ["46,XX,t(4;14)(q21;q24)","46 ; femme ; structure ; translocation réciproque ; équilibrée : porteuse saine ; risque de fausses couches et d'enfants déséquilibrés."],
  ["46,XY,del(5)(p15)","46 ; garçon ; structure ; délétion terminale 5p (monosomie partielle) ; déséquilibrée ; cri du chat ; caryotype des parents."]],
 quanti:[{q:"V_P1 = 0,000133 ; V_P2 = 0,000311 ; V_F1 = 0,000311 ; V_F2 = 0,004222 g² ; x̄F2 = 0,40 g ; 10 % gardés (i = 1,755).",s:"V_E = 0,000252 ; V_G = 0,003970 ; H² = 0,94 (forte) ; σ = 0,0650 ; S = 0,114 g ; R = 0,107 g ; x̄F3 = 0,507 g."},
  {q:"V_P1 = 0,012574 ; V_P2 = 0,003234 ; V_F1 = 0,005239 ; V_F2 = 0,010951 g² ; x̄F2 = 0,5695 g ; 10 % gardés (i = 1,755).",s:"V_E = 0,007016 ; V_G = 0,003935 ; H² = 0,36 (moyenne) ; σ = 0,1046 ; S = 0,184 g ; R = 0,066 g ; x̄F3 = 0,636 g."},
  {q:"V_P1 = 0,002 ; V_P2 = 0,003 ; V_F1 = 0,0025 ; V_F2 = 0,0125 g² ; x̄F2 = 0,50 g ; 10 % gardés (i = 1,755).",s:"V_E = 0,0025 ; V_G = 0,0100 ; H² = 0,80 (forte) ; σ = 0,1118 ; S = 0,196 g ; R = 0,157 g ; x̄F3 = 0,657 g."}],
 bioinfo:[{q:"ADN linéaire de 10 kb. EcoRI : 3 + 7 kb. BamHI : 4 + 6 kb. EcoRI + BamHI : 3 + 1 + 6 kb. Dessine la carte et justifie.",s:"1 site chacune ; EcoRI à 3 kb, BamHI à 4 kb (BamHI à 6 kb donnerait 3 + 3 + 4) ; le fragment EcoRI de 7 kb est recoupé en 1 + 6.",c:["Nombre de sites de chaque enzyme (linéaire : n + 1)","Positions et dessin corrects","Vérification par la double digestion"]},
  {q:"Plasmide de 6 kb. EcoRI : 2 + 4 kb. AflIII : 6 kb. EcoRI + AflIII : 2 + 3,5 + 0,5 kb. Dessine la carte circulaire.",s:"EcoRI : 2 sites (circulaire : n fragments) à 0 et 2 kb ; AflIII : 1 site (linéarisé) ; le 4 kb est recoupé en 3,5 + 0,5 : AflIII à 5,5 kb (ou 2,5 kb, solution symétrique).",c:["Nombre de sites (circulaire : n fragments ; 1 fragment = linéarisé)","Position d'AflIII dans le fragment de 4 kb, dessin","Vérification par la double digestion"]},
  {q:"Amorce 5'-AGCTGCATGCCTAGGCATCG-3'. Calcule sa Tm (Wallace), propose une température d'hybridation et donne le nombre maximal de copies après 30 cycles.",s:"G+C = 12, A+T = 8 → Tm = 64 °C ; hybridation ≈ 59 °C ; 2³⁰ ≈ 1,07 × 10⁹ copies.",c:["Comptage A+T / G+C et Tm = 64 °C","Température d'hybridation ≈ Tm − 5 °C","2ⁿ copies ≈ 10⁹"]}]};
let XS=null, xtm=null;
function examView(app){
  if(XS&&!XS.done) return examRun(app);
  if(XS&&XS.done) return examRes(app);
  app.innerHTML=`<div class="stack">${nav("examen")}<div class="panel stack"><h2 style="margin:0">Examen blanc de TP · 1 h 30</h2>
   <p style="margin:0">Le sujet mélange les deux formats possibles. <b>Partie A : 20 QCM</b> (tout ou rien, 0,5 point chacun = 10 points) : 8 de cytogénétique, 6 de génétique quantitative, 6 de bioinformatique, dont 40 % sur les notions de cours. <b>Partie B : 3 questions rédigées</b> (10 points) : un caryotype à interpréter (4 points), un calcul de génétique quantitative (3 points), une question de bioinformatique (3 points). Tu corriges la partie B toi-même avec le barème à la fin.</p>
   <p class="small muted" style="margin:0">Conditions réelles : pas de cours ouvert, calculatrice, brouillon. Conseil : 25 min par partie, 15 min de relecture.</p>
   <button class="btn primary" id="go" style="align-self:flex-start">Commencer (1 h 30)</button>
   ${ST.tp.exams.length?`<p class="small muted" style="margin:0">Historique : ${ST.tp.exams.map(e=>`${e.d} → ${fr(e.note,1)}/20`).join(" · ")}</p>`:""}</div></div>`;
  $("#go",app).onclick=()=>{ const pk=(p,n)=>{ const w=q=>{const r=ST.q[q.id]; return !r?2:(r.last?0:3);}; const nc=Math.round(n*0.4); return [...shuffle(TPD.qcm[p]).sort((a,b)=>w(b)-w(a)).slice(0,n-nc),...shuffle(TPTHEO.qpool(p)).sort((a,b)=>w(b)-w(a)).slice(0,nc)]; };
    const rc=shuffle(RED.cyto)[0], rq=shuffle(RED.quanti)[0], rb=shuffle(RED.bioinfo)[0];
    XS={q:shuffle([...pk("cyto",8),...pk("quanti",6),...pk("bioinfo",6)]),ans:{},red:[
      {p:"Cytogénétique · 4 points",q:`Interprète la formule ${rc[0]} : nombre de chromosomes, sexe, type d'anomalie, nom, équilibre, conséquence et conseil génétique.`,s:rc[1],c:["Nombre et sexe","Type (nombre ou structure) et nom de l'anomalie","Équilibrée ou déséquilibrée, justifié","Conséquence et conseil génétique"],pt:1},
      {p:"Génétique quantitative · 3 points",q:`${rq.q} Calcule V_E (formule de la fiche de TP), V_G, H² puis S, R et x̄F3. Conclus.`,s:rq.s,c:["V_E et V_G justes (formule + valeurs + unité)","H² juste et interprété (phrase)","S, R et x̄F3 justes, avec la limite (H² au lieu de h²)"],pt:1},
      {p:"Bioinformatique · 3 points",q:rb.q,s:rb.s,c:rb.c,pt:1}],rans:{},cur:0,end:Date.now()+90*60000,done:false};
    clearInterval(xtm); xtm=setInterval(()=>{ if(!XS||XS.done){clearInterval(xtm);return;} const el=document.getElementById("tpt"); const ms=Math.max(0,XS.end-Date.now()); if(el) el.textContent=`${Math.floor(ms/60000)}:${String(Math.floor(ms%60000/1000)).padStart(2,"0")}`; if(!ms){ XS.done=true; clearInterval(xtm); toast("Temps écoulé : copie rendue"); if((location.hash||"").startsWith("#tp-examen")) route(); } },1000);
    route(); };
}
function examRun(app){
  const N=XS.q.length+XS.red.length, i=XS.cur, isQ=i<XS.q.length;
  app.innerHTML=`<div class="stack">${nav("examen")}<div class="row" style="justify-content:space-between"><h2 style="margin:0">Examen blanc de TP</h2><span class="timer" id="tpt"></span></div>
   <div class="qnav">${[...Array(N)].map((_,k)=>`<button data-i="${k}" class="${k===i?"cur":""} ${(k<XS.q.length?(XS.ans[k]||[]).length:(XS.rans[k-XS.q.length]||"").trim())?"ans":""}">${k<XS.q.length?k+1:"R"+(k-XS.q.length+1)}</button>`).join("")}</div>
   ${isQ?qcmHTML(XS.q[i],i,XS.q.length):`<div class="qcard"><div class="qhead"><span class="small muted">Partie B · ${esc(XS.red[i-XS.q.length].p)}</span></div><div class="qtext">${esc(XS.red[i-XS.q.length].q)}</div><textarea id="rta" rows="9" style="width:100%" placeholder="Rédige ta réponse complète (formule, valeurs, unités, phrase de conclusion ; pour une carte, décris le dessin).">${esc(XS.rans[i-XS.q.length]||"")}</textarea></div>`}
   <div class="row"><button class="btn" id="pv" ${i?"":"disabled"}>← Précédente</button><button class="btn primary" id="nx">${i<N-1?"Suivante →":"Terminer"}</button><span style="flex:1"></span><button class="btn ghost" id="fin">Rendre la copie</button></div></div>`;
  if(isQ){ const card=$(".qcard",app); $(".qact",card)&&($(".qact",card).innerHTML=""); $$(".opt input",card).forEach(x=>{ x.checked=(XS.ans[i]||[]).includes(+x.value); x.closest(".opt").classList.toggle("sel",x.checked); x.onchange=()=>{ XS.ans[i]=readSel(card); x.closest(".opt").classList.toggle("sel",x.checked); }; }); }
  else $("#rta",app).oninput=e=>{ XS.rans[i-XS.q.length]=e.target.value; };
  $$(".qnav button",app).forEach(b=>b.onclick=()=>{ XS.cur=+b.dataset.i; route(); });
  $("#pv",app).onclick=()=>{ XS.cur--; route(); }; $("#nx",app).onclick=()=>{ if(i<N-1){XS.cur++; route();} else fin(); }; $("#fin",app).onclick=fin;
  function fin(){ const b=$("#fin",app); if(!b.dataset.ok){ b.dataset.ok="1"; b.textContent="Confirmer : rendre la copie"; b.classList.remove("ghost"); b.classList.add("primary"); const nx=$("#nx",app); if(i===N-1){ nx.textContent="Confirmer : rendre la copie"; nx.onclick=done; } b.onclick=done; return; } done(); }
  function done(){ XS.done=true; clearInterval(xtm); scrollTo(0,0); route(); }
  const ms=Math.max(0,XS.end-Date.now()); $("#tpt",app).textContent=`${Math.floor(ms/60000)}:${String(Math.floor(ms%60000/1000)).padStart(2,"0")}`;
}
function examRes(app){
  if(!XS.graded){ XS.res=XS.q.map((q,k)=>{ const a=XS.ans[k]||[]; const r=a.length===q.a.length&&a.every(x=>q.a.includes(x)); recordQ(q.id,r); return r; }); XS.qa=XS.res.filter(Boolean).length*0.5; XS.crit={}; XS.graded=true; }
  const pts=[4,3,3], nb=XS.red.reduce((s,r,k)=>s+r.c.filter((_,j)=>XS.crit[k+"_"+j]).length*(pts[k]/r.c.length),0), note=XS.qa+nb;
  app.innerHTML=`<div class="stack">${nav("examen")}<div class="panel row" style="justify-content:space-between;align-items:flex-end"><div><span class="eyebrow">Note</span><div class="score">${fr(note,1)} / 20</div><span class="small muted">Partie A (QCM) : ${fr(XS.qa,1)}/10 · Partie B (rédigé) : ${fr(nb,1)}/10 (coche le barème ci-dessous)</span></div><div class="row"><button class="btn primary" id="sv">Enregistrer la note</button><button class="btn" id="nw">Nouvel examen</button></div></div>
   <div class="panel stack"><h3>Partie A · par partie</h3>${ORDER.map(p=>{ const idx=XS.q.map((q,k)=>[q,k]).filter(([q])=>q.c===p); const o=idx.filter(([,k])=>XS.res[k]).length; return `<div class="row small" style="gap:10px"><span style="flex:0 0 200px">${PART[p].t}</span><span class="bar" style="flex:1"><i style="width:${o/idx.length*100}%;background:${o/idx.length<.6?"var(--bad)":"var(--good)"}"></i></span><span class="mono">${o}/${idx.length}</span></div>`; }).join("")}
   <div class="qnav">${XS.q.map((q,k)=>`<button data-r="${k}" class="${XS.res[k]?"ok":"ko"}">${k+1}</button>`).join("")}</div><div id="rev"></div></div>
   <div class="panel stack"><h3>Partie B · corrige-toi avec le barème</h3>${XS.red.map((r,k)=>`<div class="tpcard tpcrit"><b>${esc(r.p)}</b><div class="tpq">${esc(r.q)}</div><div class="small"><b>Ta réponse :</b> ${esc(XS.rans[k]||"(vide)").replace(/\n/g,"<br>")}</div><div class="ans" style="margin:8px 0"><b>Réponse attendue :</b> ${esc(r.s)}</div>${r.c.map((c,j)=>`<label class="small"><input type="checkbox" data-c="${k}_${j}" ${XS.crit[k+"_"+j]?"checked":""}><span>${esc(c)} (${fr(pts[k]/r.c.length,2)} pt)</span></label>`).join("")}</div>`).join("")}</div></div>`;
  $$("[data-c]",app).forEach(c=>c.onchange=()=>{ c.checked?XS.crit[c.dataset.c]=1:delete XS.crit[c.dataset.c]; examRes(app); });
  $$("[data-r]",app).forEach(b=>b.onclick=()=>{ const k=+b.dataset.r; $("#rev",app).innerHTML=`<div class="qcard"><div class="qtext">${esc(XS.q[k].q)}</div>${corrHTML(XS.q[k],XS.ans[k]||[])}</div>`; });
  $("#sv",app).onclick=()=>{ const d=new Date(); ST.tp.exams.push({d:d.toLocaleDateString("fr-FR"),note}); save(); toast("Note enregistrée"); };
  $("#nw",app).onclick=()=>{ XS=null; route(); };
}

/* ---------- Routage ---------- */
VIEWS.tp=(app,rest)=>{ const [p,sub]=(rest||"").split("-"); if(p==="examen") return examView(app); if(PART[p]) return partView(app,p,sub); home(app); };
const old=TABS.findIndex(t=>t[0]==="tp"); if(old>=0) TABS.splice(old,1);
const ip=TABS.findIndex(t=>t[0]==="prep"); TABS.splice(ip+1,0,["tp","TP"]);
$("#tabs").innerHTML=TABS.map(([k,l])=>`<a href="#${k}" data-t="${k}">${l}</a>`).join("");
route();
})();
