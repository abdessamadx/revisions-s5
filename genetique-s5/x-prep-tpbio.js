/* ===== TP d'initiation à la bioinformatique (notes de TP de l'étudiant) ===== */
(function(){
const ST="stroke:var(--ink);stroke-width:1.6;fill:none";
const T=(x,y,s,a)=>`<text x="${x}" y="${y}" text-anchor="${a||"middle"}" style="font:12px var(--mono,monospace);fill:var(--ink)">${s}</text>`;
/* Carte circulaire : plasmide 6 kb, EcoRI à 0 et 2 kb, AflIII à 5,5 kb */
const circ=(()=>{const cx=160,cy=130,r=80;const pt=(kb,rr)=>{const a=(kb/6)*2*Math.PI-Math.PI/2;return[cx+rr*Math.cos(a),cy+rr*Math.sin(a)]};
 const mk=(kb,lab,col)=>{const[a,b]=pt(kb,r-8),[c,d]=pt(kb,r+8),[e,f]=pt(kb,r+26);return `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" style="stroke:${col};stroke-width:3"/>`+T(e,f+4,lab)};
 return `<figure style="margin:.6em 0"><svg viewBox="0 0 320 270" style="width:100%;max-width:360px;background:var(--surface);border:1px solid var(--line);border-radius:10px"><circle cx="${cx}" cy="${cy}" r="${r}" style="${ST}"/>${mk(0,"EcoRI (0)","var(--accent,#c33)")}${mk(2,"EcoRI (2,0)","var(--accent,#c33)")}${mk(5.5,"AflIII (5,5)","#2a7")}${T(cx,cy-4,"plasmide")}${T(cx,cy+12,"6 kb")}${T(cx,262,"fragments EcoRI + AflIII : 2,0 · 3,5 · 0,5 kb")}</svg><figcaption class="muted" style="font-size:.85em">Une solution possible. AflIII à 2,5 kb donne les mêmes fragments (solution symétrique) : il faut une autre digestion pour trancher.</figcaption></figure>`})();
/* Carte linéaire : 10 kb, EcoRI à 3 kb, BamHI à 4 kb */
const lin=(()=>{const X=kb=>20+kb*30;const mk=(kb,lab,y)=>`<line x1="${X(kb)}" y1="50" x2="${X(kb)}" y2="${y}" style="stroke:var(--ink);stroke-width:2"/>`+T(X(kb),y-4,lab);
 return `<figure style="margin:.6em 0"><svg viewBox="0 0 340 110" style="width:100%;max-width:380px;background:var(--surface);border:1px solid var(--line);border-radius:10px"><line x1="${X(0)}" y1="60" x2="${X(10)}" y2="60" style="stroke:var(--ink);stroke-width:4"/>${mk(3,"EcoRI",30)}${mk(4,"BamHI",16)}${T(X(0),82,"0")}${T(X(3),82,"3")}${T(X(4),82,"4")}${T(X(10),82,"10 kb")}${T(170,102,"fragments : 3 · 1 · 6 kb")}</svg></figure>`})();

/* --- 1. Section de cours --- */
TPD.cours.bioinfo.push({h:"TP : PCR, électrophorèse, séquençage, cartes de restriction (Serial Cloner)",k:["log","calc"],b:`
<p class="muted">Section construite à partir de tes notes de TP. Les précisions marquées « (général) » viennent des connaissances classiques de biologie moléculaire, pas de ta fiche : vérifie-les avec ta fiche si tu peux.</p>
<h4>1. La PCR (Polymerase Chain Reaction)</h4>
<p>Amplifier in vitro une région précise de l'ADN (la région amplifiée, l'<b>amplicon</b>), délimitée par deux <b>amorces</b>.</p>
<table><tr><th>Ingrédient</th><th>Rôle</th></tr>
<tr><td>ADN matrice</td><td>contient la région à amplifier</td></tr>
<tr><td>2 amorces (oligonucléotides)</td><td>une sens, une antisens ; elles <b>délimitent</b> la région à amplifier et fournissent le 3'-OH</td></tr>
<tr><td>dNTP (dATP, dCTP, dGTP, dTTP)</td><td>briques de la nouvelle chaîne</td></tr>
<tr><td>Taq polymérase</td><td>ADN polymérase de <i>Thermus aquaticus</i>, bactérie des sources chaudes : elle résiste à 95 °C</td></tr>
<tr><td>Tampon + MgCl₂</td><td>pH ; Mg²⁺ = cofacteur de la polymérase</td></tr></table>
<p><b>Les 3 étapes d'un cycle :</b> 1) <b>dénaturation</b> à 94-95 °C : les deux brins se séparent ; 2) <b>hybridation</b> des amorces : on baisse la température (exemple de ton TP : 63,5 °C) ; 3) <b>élongation</b> à 72 °C (général) : la Taq allonge à partir des amorces. On répète 25 à 35 cycles : n cycles → jusqu'à 2ⁿ copies.</p>
<p><b>Pourquoi la température d'hybridation varie ?</b> Elle dépend de la Tm des amorces, donc de leur longueur et de leur <b>% GC</b> : G≡C a 3 liaisons hydrogène, A=T seulement 2. Plus une amorce est riche en GC, plus il faut chauffer pour la décrocher, plus la température d'hybridation est haute. Règle de Wallace (général, amorces courtes) : <b>Tm = 2 × (A+T) + 4 × (G+C)</b>, et on hybride vers Tm − 5 °C.</p>
<div class="warn"><b>Pièges de tes notes :</b> les <b>ddNTP</b> (didésoxynucléotides) ne servent pas en PCR mais au <b>séquençage de Sanger</b>. L'<b>ARN polymérase</b> ne sert pas en PCR : c'est une <b>ADN</b> polymérase (Taq).</div>
<h4>2. L'électrophorèse</h4>
<ul><li>L'ADN est chargé <b>négativement</b> (phosphates) : il migre vers l'<b>anode (+)</b>.</li>
<li>Le gel (agarose, ou <b>polyacrylamide</b> pour une meilleure résolution des petits fragments) agit comme un tamis : les <b>petits fragments migrent plus loin</b>.</li>
<li><b>1er puits : marqueur de taille</b> (fragments de tailles connues) pour estimer la taille des bandes.</li>
<li>Révélation : <b>BET</b> (bromure d'éthidium), <b>agent intercalant</b> qui s'insère entre les bases et fluoresce sous UV (mutagène : gants) ; ou marquage par fluorescence.</li>
<li><b>Deux bandes superposées</b> (tailles proches) : augmenter la concentration du gel (mailles plus serrées) et diminuer le courant (tension plus faible) pour une meilleure séparation. Tes notes disent aussi « minimiser le temps » : en général on <b>allonge</b> plutôt la migration quand la tension est plus faible. Vérifie ce point avec ta fiche ou ta prof.</li></ul>
<h4>3. Le séquençage</h4>
<p>Déterminer l'<b>ordre des nucléotides</b> d'un fragment d'ADN.</p>
<ul><li><b>Sanger (terminaison de chaîne, 1977)</b> : comme une PCR avec une seule amorce, des dNTP et un peu de <b>ddNTP</b> fluorescents. Un ddNTP n'a pas de 3'-OH : quand il est incorporé, la chaîne s'arrête. On obtient des fragments de toutes les longueurs, séparés par <b>électrophorèse capillaire</b> ; la couleur du dernier nucléotide donne la séquence.</li>
<li><b>NGS (haut débit, 2005)</b> : fragmentation de l'ADN, ajout d'adaptateurs, amplification, puis séquençage de millions de fragments <b>en parallèle</b> ; sortie en fichiers <b>FASTQ</b> (séquence + qualité).</li></ul>
<h4>4. Cartes de restriction</h4>
<p>Une <b>enzyme de restriction</b> coupe l'ADN à une séquence précise, souvent palindromique (EcoRI : G^AATTC). La carte de restriction place les sites de coupure sur la molécule.</p>
<table><tr><th>Molécule</th><th>n sites</th><th>Fragments</th></tr>
<tr><td>Linéaire</td><td>n</td><td><b>n + 1</b></td></tr>
<tr><td>Circulaire (plasmide)</td><td>n</td><td><b>n</b> (1 site = plasmide linéarisé, 1 seul fragment)</td></tr></table>
<p><b>Méthode du TP :</b> 2 digestions simples (chaque enzyme seule) + 1 digestion double (les 2 enzymes à la fois). 1) Compte les fragments de chaque digestion simple → nombre de sites. 2) Vérifie que la somme des tailles = taille totale. 3) Dans la double digestion, cherche quel fragment de la digestion simple a été <b>recoupé</b> : ses deux morceaux s'additionnent pour redonner ce fragment. 4) Place les sites, dessine, et vérifie chaque digestion.</p>
<p><b>Serial Cloner</b> fait la carte automatiquement : tu colles la séquence, tu choisis les enzymes (EcoRI, AflIII…), il affiche les sites, la carte et un gel virtuel.</p>
<h4>5. Les lignes de chiffres et de lettres sous la séquence (Serial Cloner)</h4>
<p>Ce sont les <b>traductions</b> de la séquence en acides aminés. Il y a <b>3 lignes</b> parce qu'on peut commencer à lire les codons à la 1ʳᵉ, à la 2ᵉ ou à la 3ᵉ base : ce sont les <b>3 cadres de lecture</b>. Avec le brin complémentaire (lu dans l'autre sens) on obtient <b>6 cadres</b> au total. Le bon cadre est celui qui donne un long <b>ORF</b> (AUG … stop sans stop au milieu).</p>
<p>Exemple : <code>ATGGCATTAG</code> → cadre 1 : ATG GCA TTA = Met-Ala-Leu ; cadre 2 : TGG CAT TAG = Trp-His-<b>stop</b> ; cadre 3 : GGC ATT = Gly-Ile.</p>
<h4>6. Définitions vues en TP</h4>
<ul><li><b>Bioinformatique</b> : discipline d'analyse <i>in silico</i> de l'information biologique contenue dans les séquences nucléotidiques et protéiques.</li>
<li><b>Outils</b> : gestion et distribution des données biologiques à travers les réseaux ; analyse, comparaison et prédiction ; études phylogénétiques et évolution moléculaire ; modélisation et prédiction de structure.</li>
<li><b>Base de données</b> : entité où l'on stocke des informations de façon <b>structurée</b> et avec <b>le moins de redondance possible</b>. Une <b>banque</b> regroupe plusieurs bases (NCBI ⊃ GenBank).</li></ul>`});

/* --- 2. QCM --- */
const S="TP d'initiation à la bioinformatique (tes notes de TP)";
const B=[
 {id:"tb1",l:1,k:"pcr",q:"Les étapes d'un cycle de PCR :",
  o:["Dénaturation vers 94-95 °C","Hybridation des amorces à une température plus basse (ex. 63,5 °C)","Élongation par l'ADN polymérase","Elle utilise une ARN polymérase","Elle utilise des ddNTP pour allonger la chaîne"],a:[0,1,2],
  x:["Séparation des deux brins.","Température adaptée aux amorces.","Vers 72 °C pour la Taq.","PCR = ADN polymérase (Taq).","Les ddNTP arrêtent la chaîne : séquençage de Sanger."],
  n:"PCR",p:"Confondre PCR et séquençage (ddNTP).",r:"Dénaturation → hybridation → élongation, répétées 25 à 35 fois."},
 {id:"tb2",l:2,k:"pcr",q:"Mélange réactionnel de PCR :",
  o:["Deux amorces qui délimitent la région à amplifier","dNTP","Taq polymérase, issue d'une bactérie thermophile","Tampon contenant du MgCl₂","Une seule amorce suffit pour une amplification exponentielle"],a:[0,1,2,3],
  x:["Une sens, une antisens.","Briques.","Thermus aquaticus : résiste à 95 °C.","Mg²⁺ = cofacteur.","Une amorce = amplification linéaire (c'est le principe du Sanger)."],
  n:"Composants",p:"Oublier le rôle du Mg²⁺.",r:"Matrice, 2 amorces, dNTP, Taq, tampon + MgCl₂."},
 {id:"tb3",l:2,k:"pcr",q:"Température d'hybridation des amorces :",
  o:["Elle dépend du % GC des amorces","Une amorce riche en GC demande une température plus élevée","G≡C a 3 liaisons hydrogène, A=T en a 2","Elle est la même pour toutes les amorces","On hybride en général un peu sous la Tm"],a:[0,1,2,4],
  x:["Réponse à « pourquoi elle varie ».","Plus de liaisons H à rompre.","Raison moléculaire.","Elle varie avec la séquence et la longueur.","Vers Tm − 5 °C (général)."],
  n:"Tm et % GC",p:"Croire que la température est fixe.",r:"% GC ↑ → Tm ↑."},
 {id:"tb4",l:3,k:"pcr",q:"Amorce de 20 nucléotides contenant 12 G ou C. Tm selon la règle de Wallace, Tm = 2(A+T) + 4(G+C) ?",
  o:["64 °C","60 °C","56 °C","80 °C"],a:[0],
  x:["2 × 8 + 4 × 12 = 16 + 48 = 64.","Correspond à 10 GC.","Inverse les coefficients ou les nombres.","4 × 20 : tout compté en GC."],
  n:"Calcul de Tm",p:"Oublier que A+T = 20 − 12 = 8.",r:"Tm = 2(A+T) + 4(G+C)."},
 {id:"tb5",l:2,k:"electro",q:"Électrophorèse de l'ADN :",
  o:["L'ADN migre vers l'anode (+)","Les petits fragments migrent plus loin","Le premier puits reçoit le marqueur de taille","Le BET est un agent intercalant fluorescent sous UV","L'ADN migre vers la cathode (−)"],a:[0,1,2,3],
  x:["Phosphates chargés négativement.","Ils traversent plus facilement les mailles.","Référence de tailles connues.","Il s'insère entre les bases ; mutagène.","Il est négatif : il va vers le +."],
  n:"Électrophorèse",p:"Se tromper de pôle.",r:"ADN (−) → anode (+) ; petit = loin."},
 {id:"tb6",l:3,k:"electro",q:"Deux bandes de tailles très proches apparaissent superposées. Pour mieux les séparer :",
  o:["Augmenter la concentration du gel (mailles plus serrées)","Diminuer le courant (tension plus faible)","Utiliser un gel de polyacrylamide, plus résolutif pour les petits fragments","Augmenter fortement la tension pour aller plus vite","Retirer le marqueur de taille"],a:[0,1,2],
  x:["Meilleure séparation des tailles proches.","Bandes plus nettes, moins de chauffe.","Résolution plus fine.","Bandes floues, gel qui chauffe.","Il ne gêne pas la séparation ; il sert à lire les tailles."],
  n:"Améliorer la résolution",p:"Croire qu'aller plus vite sépare mieux.",r:"Gel plus concentré + tension plus faible."},
 {id:"tb7",l:2,k:"restriction",q:"Nombre de fragments après digestion :",
  o:["ADN linéaire coupé en 2 sites → 3 fragments","Plasmide coupé en 2 sites → 2 fragments","Plasmide coupé en 1 site → 1 fragment linéaire","ADN linéaire coupé en 1 site → 1 fragment","La somme des fragments = taille de la molécule"],a:[0,1,2,4],
  x:["n + 1.","Circulaire : n.","Plasmide linéarisé.","2 fragments.","Vérification indispensable."],
  n:"Compter les fragments",p:"Appliquer n + 1 à un plasmide.",r:"Linéaire : n + 1 ; circulaire : n."},
 {id:"tb8",l:3,k:"restriction",q:"ADN linéaire de 10 kb. EcoRI : 3 + 7 kb. BamHI : 4 + 6 kb. EcoRI + BamHI : 3 + 1 + 6 kb. Lesquelles sont exactes ?",
  o:["Chaque enzyme coupe une fois","Les deux sites sont distants de 1 kb","En plaçant EcoRI à 3 kb d'une extrémité, BamHI est à 4 kb de cette même extrémité","Si BamHI était à 6 kb de cette extrémité, la double digestion donnerait 3 + 3 + 4","BamHI coupe dans le fragment EcoRI de 3 kb"],a:[0,1,2,3],
  x:["2 fragments chacune = 1 site (linéaire).","Fragment de 1 kb dans la double.","Carte : E à 3, B à 4.","C'est le cas qu'on élimine.","Le 3 kb reste intact ; c'est le 7 kb qui est recoupé en 1 + 6."],
  n:"Construire une carte",p:"Ne pas tester les deux positions possibles.",r:"Cherche le fragment recoupé dans la double digestion."},
 {id:"tb9",l:3,k:"restriction",q:"Plasmide de 6 kb. EcoRI : 2 + 4 kb. AflIII : 6 kb. EcoRI + AflIII : 2 + 3,5 + 0,5 kb.",
  o:["EcoRI coupe 2 fois","AflIII coupe 1 fois (plasmide linéarisé)","AflIII coupe dans le fragment EcoRI de 4 kb","Le site AflIII est à 0,5 kb d'un site EcoRI","AflIII ne coupe pas le plasmide"],a:[0,1,2,3],
  x:["Circulaire : 2 fragments = 2 sites.","1 fragment de 6 kb = linéarisé.","4 = 3,5 + 0,5 ; le 2 kb est intact.","Fragment de 0,5 kb.","Un plasmide non coupé n'a pas la même migration qu'un fragment linéaire de 6 kb (formes circulaires)."],
  n:"Carte d'un plasmide",p:"Confondre « linéarisé » et « non coupé ».",r:"Circulaire : n sites = n fragments."},
 {id:"tb10",l:2,k:"cadres",q:"Sous la séquence, Serial Cloner affiche 3 lignes d'acides aminés :",
  o:["Ce sont les 3 cadres de lecture d'un brin","On décale le début de lecture d'une base à chaque ligne","Avec le brin complémentaire, il y a 6 cadres","Le bon cadre est celui qui donne un long ORF","Les 3 lignes viennent de 3 gènes différents"],a:[0,1,2,3],
  x:["Lecture à partir de la base 1, 2 ou 3.","Codons = triplets.","3 par brin.","AUG … stop sans stop au milieu.","C'est une seule séquence lue de 3 façons."],
  n:"Cadres de lecture",p:"Croire à 3 gènes.",r:"3 cadres par brin, 6 au total."},
 {id:"tb11",l:3,k:"cadres",q:"Séquence ATGGCATTAG. Lesquelles sont exactes ?",
  o:["Cadre 1 : Met-Ala-Leu","Cadre 2 : Trp-His-stop","Cadre 3 : Gly-Ile","Le cadre 2 contient un ORF","Le cadre 1 commence par un codon start"],a:[0,1,2,4],
  x:["ATG GCA TTA.","TGG CAT TAG.","GGC ATT.","Pas d'AUG au départ : pas d'ORF.","ATG."],
  n:"Traduire dans les 3 cadres",p:"Oublier qu'un ORF commence par AUG.",r:"Décale d'une base, relis par triplets."},
 {id:"tb12",l:2,k:"sequencage",q:"Séquençage :",
  o:["Il détermine l'ordre des nucléotides","Sanger utilise des ddNTP qui arrêtent l'élongation","Un ddNTP n'a pas de 3'-OH","Les fragments Sanger sont séparés par électrophorèse capillaire","Le NGS séquence un seul fragment à la fois"],a:[0,1,2,3],
  x:["Définition.","Terminaison de chaîne.","Pas de liaison possible avec le nucléotide suivant.","Lecture de la fluorescence.","Le NGS lit des millions de fragments en parallèle."],
  n:"Sanger / NGS",p:"Inverser Sanger et NGS.",r:"Sanger = ddNTP + capillaire ; NGS = parallèle, FASTQ."},
 {id:"tb13",l:1,k:"banques",q:"Définitions vues en TP :",
  o:["Bioinformatique = analyse in silico de l'information des séquences nucléotidiques et protéiques","Une base de données stocke l'information de façon structurée avec le moins de redondance possible","Une banque regroupe plusieurs bases","GenBank contient le NCBI","Un fichier FASTA commence par >"],a:[0,1,2,4],
  x:["Définition du TP.","Définition du TP.","Ex. NCBI.","C'est l'inverse.","Ligne d'identifiant."],
  n:"Définitions",p:"Inverser base et banque.",r:"Banque ⊃ bases."},
 {id:"tb14",l:3,k:"pcr",q:"Lesquelles sont exactes ?",
  o:["La PCR utilise une ARN polymérase","Les petits fragments migrent moins loin","Un plasmide coupé une fois donne 2 fragments","Le BET se fixe sur les protéines","L'hybridation se fait à 95 °C"],a:[],
  x:["ADN polymérase (Taq).","Ils migrent plus loin.","1 fragment (linéarisé).","Il s'intercale dans l'ADN.","95 °C = dénaturation."],
  n:"Pièges du TP",p:"Toutes fausses.",r:"Valider sans cocher : 0 réponse juste."}
];
B.forEach(q=>{ q.c="bioinfo"; q.src=S; q.e=(q.r||"")+(q.p?" Piège : "+q.p:""); TPD.qcm.bioinfo.push(q); });

/* --- 3. Exercices type examen de TP --- */
TPD.ex.bioinfo.push({id:"tdbiotp",t:"Bioinformatique · TP (PCR, gel, cartes de restriction, cadres)",c:"bioinfo",qs:[
 {n:"1",k:"calc",q:"Amorce sens 5'-AGCTGCATGCCTAGGCATCG-3' (20 nt). Compte A+T et G+C, calcule la Tm (Wallace) et propose une température d'hybridation.",
  sol:"<p>G+C : A G C T G C A T G C C T A G G C A T C G → G = 6, C = 6 → <b>G+C = 12</b> ; A+T = 8.</p><p>Tm = 2 × 8 + 4 × 12 = <b>64 °C</b> ; hybridation vers <b>59 °C</b> (Tm − 5). Si l'autre amorce a une Tm différente, on se règle sur la plus basse.</p>"},
 {n:"2",k:"calc",q:"ADN linéaire de 10 kb. EcoRI : 3 + 7 kb. BamHI : 4 + 6 kb. Double digestion : 3 + 1 + 6 kb. Dessine la carte.",
  sol:lin+"<p>1) Chaque enzyme donne 2 fragments → <b>1 site chacune</b> (linéaire : n + 1).</p><p>2) On place EcoRI à 3 kb de l'extrémité gauche. BamHI est à 4 kb d'une extrémité : soit à 4 kb à gauche, soit à 6 kb à gauche.</p><p>3) Test : BamHI à 4 → double = 3 + 1 + 6 ✔. BamHI à 6 → double = 3 + 3 + 4 ✘.</p><p>4) <b>Carte : EcoRI à 3 kb, BamHI à 4 kb</b> (figure ci-dessus). C'est le fragment EcoRI de 7 kb qui est recoupé en 1 + 6.</p>"},
 {n:"3",k:"calc",q:"Plasmide de 6 kb. EcoRI : 2 + 4 kb. AflIII : un seul fragment de 6 kb. EcoRI + AflIII : 2 + 3,5 + 0,5 kb. Dessine la carte circulaire.",
  sol:circ+"<p>1) EcoRI : 2 fragments sur un plasmide → <b>2 sites</b>. On les place à 0 et 2 kb.</p><p>2) AflIII : 1 fragment de 6 kb → <b>1 site</b> (plasmide linéarisé).</p><p>3) Double : le 2 kb est intact, le 4 kb est recoupé en 3,5 + 0,5 → AflIII est dans le grand fragment, à 0,5 kb d'un site EcoRI : à 5,5 kb (ou à 2,5 kb, solution symétrique).</p><p>4) Pour trancher entre 2,5 et 5,5, il faudrait une 3ᵉ enzyme ou un repère connu (origine, gène de résistance).</p>"},
 {n:"4",k:"log",q:"Sur un gel, le puits 1 contient le marqueur de taille, le puits 2 le produit de PCR. Le puits 2 montre une seule bande au niveau de la bande 500 pb du marqueur. Interprète. Que faire si on attendait deux produits de 480 et 500 pb ?",
  sol:"<p>Une seule bande ≈ 500 pb : l'amplification a marché et donne un produit unique de la taille attendue.</p><p>480 et 500 pb sont trop proches : les bandes peuvent se superposer. Pour les séparer : gel plus concentré (ou polyacrylamide), tension plus faible, migration plus longue.</p>"},
 {n:"5",k:"log",q:"Séquence 5'-ATGGCATTAG-3'. Traduis-la dans les 3 cadres de lecture du brin affiché. Pourquoi Serial Cloner montre-t-il 3 lignes ?",
  sol:"<p>Cadre 1 : ATG GCA TTA → <b>Met-Ala-Leu</b>. Cadre 2 : TGG CAT TAG → <b>Trp-His-stop</b>. Cadre 3 : GGC ATT → <b>Gly-Ile</b>.</p><p>3 lignes = 3 façons de découper en triplets selon la base de départ. Le brin complémentaire en donne 3 autres : 6 cadres.</p>"}
]});

Object.assign(KLAB,{pcr:"PCR",electro:"Électrophorèse",restriction:"Cartes de restriction",cadres:"Cadres de lecture",sequencage:"Séquençage"});
})();
