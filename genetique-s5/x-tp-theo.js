/* ===== Onglet TP : « Notions de cours » de chaque partie (questions de cours probables + cours théorique complet + QCM de cours) ===== */
const TPTHEO=(function(){
/* chapitres du module rattachés à chaque partie du TP (sections filtrées) */
const SRC={
 cyto:[["cyto",s=>!/^10\./.test(s.h)],["cell",s=>/^(1|2|3|3 bis|4|5|6|6 bis)\./.test(s.h)]],
 quanti:[["quanti",()=>true]],
 bioinfo:[["bioinfo",s=>!/Comment aborder/.test(s.h)]]};
const QC={cyto:["cyto","cell"],quanti:["quanti"],bioinfo:["bioinfo"]};
/* Questions de cours probables : [question, réponse attendue] (réponses tirées des chapitres du cours) */
const Q={
bioinfo:[
 ["Définis la bioinformatique.","Ensemble de méthodes, de logiciels et d'applications en ligne qui permettent de gérer, manipuler et analyser des données biologiques (« quand l'informatique aide à comprendre le vivant »)."],
 ["Cite les 6 objectifs de la bioinformatique.","1) Stockage et gestion des données biologiques ; 2) analyse de séquences ; 3) construction d'arbres phylogénétiques ; 4) prédiction de l'effet des mutations et polymorphismes ; 5) modélisation et simulation moléculaire ; 6) analyses omiques. (« Si Ali Construit, Papa Modélise l'Ordinateur »)"],
 ["Différence entre bioinformatique et biologie computationnelle ?","Bioinformatique : discipline appliquée, analyse informatique (in silico) des séquences ; elle développe bases de données et outils pour stocker, analyser, interpréter. Biologie computationnelle : discipline de recherche théorique ; elle construit des modèles mathématiques, algorithmiques et statistiques pour simuler et prédire les processus biologiques."],
 ["Que signifie « in silico » ? Donne des exemples.","Étude par simulation ou analyse de phénomènes biologiques à l'aide d'un ordinateur (comme in vivo = dans l'organisme, in vitro = dans le tube). Exemples : BLAST, modélisation moléculaire, docking."],
 ["Définis : gène, génome, codon, ORF.","Gène : segment d'ADN contenant l'information pour produire un ARN fonctionnel ou une protéine. Génome : ensemble du matériel génétique d'un organisme (gènes + séquences non codantes). Codon : triplet de bases de l'ARNm codant un acide aminé (start AUG = Met ; stop UAA, UAG, UGA). ORF : portion continue d'ADN/ARN traduisible, du codon start au codon stop."],
 ["Définis la génomique et ses 3 étapes d'analyse.","Étude des génomes et de l'ensemble de leurs gènes : structure, fonctionnement, évolution, variabilité. Étapes : séquençage (partiel ou complet) → annotation des gènes et éléments fonctionnels → comparaison entre génomes (génomique comparative)."],
 ["Du labo au fichier : quelles étapes avant l'analyse bioinformatique ?","Extraction de l'ADN → amplification par PCR (région ciblée) → séquençage (Sanger ou NGS) → fichier numérique (FASTA, FASTQ). La bioinformatique commence une fois la séquence obtenue."],
 ["Décris le format FASTA.","Format minimaliste et universel (fichier texte) : une ligne d'identifiant qui commence par « > », puis la séquence brute. Nucléotides : un seul brin, 5'→3'. Protéines : N-terminal → C-terminal, code à une lettre."],
 ["Décris le format FASTQ. Différence avec FASTA ?","4 lignes par lecture : @identifiant, séquence, « + » (séparateur), scores de qualité (un caractère par base). Sortie du séquençage NGS. FASTA n'a pas de scores de qualité."],
 ["Différence entre base et banque de données ?","Base : collection organisée et structurée de données (ajout, mise à jour, consultation), ex. GenBank, UniProt. Banque : ensemble structuré de plusieurs bases spécialisées avec interface et outils d'analyse, interconnectées par identifiants croisés, ex. NCBI, EMBL-EBI, DDBJ, PDB."],
 ["Qu'est-ce que l'INSDC ?","Consortium international qui synchronise les séquences nucléotidiques : GenBank (NCBI, USA), EMBL (EBI, Europe), DDBJ (Japon). Une séquence soumise à l'une se retrouve dans les deux autres."],
 ["Quelle base pour : une protéine ? une structure 3D ? un article ? une petite molécule ?","UniProt ; PDB ; PubMed ; PubChem."],
 ["Définis homologie, similarité, identité.","Homologie : origine évolutive commune (ancêtre commun), qualitative (oui/non). Similarité : mesure quantitative de la ressemblance (en %). Identité : ressemblance parfaite (positions identiques). On ne dit pas « 28 % d'homologie » mais « 28 % d'identité »."],
 ["Orthologues et paralogues ?","Orthologues : espèces différentes, divergence par spéciation (β-globine homme / souris). Paralogues : même espèce, divergence par duplication d'un gène (α- et β-globine humaines)."],
 ["Qu'est-ce qu'aligner deux séquences ? Quelles mutations sont prises en compte ?","Superposer les résidus pour maximiser les appariements avec le minimum de mésappariements et de gaps. Mutations : substitutions (mismatch) et insertions/délétions (indels = gaps)."],
 ["Comment calcule-t-on le score d'un alignement ?","Matrice de substitution (score de chaque paire) + modèle de gap (P = x + y·L) ; Score = Σ scores des paires − Σ pénalités de gaps. Le meilleur alignement a le score maximal."],
 ["Alignement global ou local ?","Global : sur toute la longueur (ClustalW), séquences homologues de longueurs proches. Local : seulement les régions les plus conservées (BLAST), pour chercher des homologues dans une banque ou un domaine commun."],
 ["Définis BLAST et donne les programmes.","Basic Local Alignment Search Tool : recherche dans une base les segments localement similaires à une séquence requête. blastn (nucl/nucl), blastp (prot/prot), blastx (nucl traduite/prot), tblastn (prot/nucl traduite), tblastx (nucl traduite/nucl traduite)."],
 ["Qu'est-ce que la E-value ? Comment l'interpréter ?","Nombre d'alignements de même score attendus au hasard dans une base aléatoire de même taille. Elle diminue quand le score augmente et augmente avec la taille de la base. Plus elle est faible, plus l'alignement est significatif (< 10⁻¹⁰ : homologie très probable)."],
 ["Cite des applications de la bioinformatique.","Génomique, transcriptomique, métagénomique, médecine personnalisée, pharmacogénomique, modélisation 3D des protéines, évolution et phylogénie."]],
quanti:[
 ["Différence entre caractère qualitatif et quantitatif ?","Qualitatif (discontinu) : classes distinctes peu nombreuses, 1 à 3 gènes, peu influencé par l'environnement (couleur, forme). Quantitatif (continu) : mesurable ou dénombrable, pas de classes distinctes, polygénique + environnement (poids, taille, rendement)."],
 ["Pourquoi dit-on que la génétique quantitative est une extension de la génétique mendélienne ?","Chaque gène obéit aux lois de Mendel ; la variation continue résulte de l'action combinée de nombreux gènes mendéliens et de l'environnement (Fisher, 1918)."],
 ["Cite les 4 questions de la génétique quantitative.","Comment mesurer les effets génétiques et environnementaux ? Combien de gènes influencent le caractère ? Quels types et quelle force d'action ont ces gènes ? Comment le caractère réagit-il à la sélection ?"],
 ["Décris l'expérience de Nilsson-Ehle et son interprétation.","Blé rouge × blé blanc → F1 intermédiaire ; F2 : 1/16 blanc et 15/16 de divers degrés de rouge (1:4:6:4:1). Interprétation : 2 gènes à allèles additifs ; la couleur dépend du nombre d'allèles additifs. Hypothèse multigénique."],
 ["Comment estimer le nombre de gènes ?","1) Proportion d'un phénotype extrême en F2 = (1/4)ⁿ ; 2) nombre de classes = 2n + 1 ; 3) Castle-Wright : n = (P̄₁ − P̄₂)² / [8 (s²F2 − s²F1)] (estimation minimale)."],
 ["Définis moyenne, variance, écart-type.","x̄ = Σxᵢ/n ; s² = Σ(xᵢ − x̄)²/(n − 1) (dispersion autour de la moyenne) ; s = √s² (même unité que la mesure)."],
 ["Que représente la loi normale ? Quels pourcentages ?","Courbe en cloche symétrique, définie par la moyenne et la variance. ≈ 68 % des valeurs à ±1σ, ≈ 95 % à ±2σ, ≈ 99,7 % à ±3σ."],
 ["Quels sont les types d'action des gènes ?","G = A + D + I : additivité (chaque allèle ajoute un effet égal), dominance (interaction entre allèles d'un même locus), épistasie (interaction entre loci différents)."],
 ["Décompose la variance phénotypique.","V_P = V_G + V_E (+ V_GE) ; V_G = V_A + V_D + V_I."],
 ["Pourquoi P1, P2 et F1 permettent d'estimer V_E ?","Ce sont des lignées génétiquement homogènes (homozygotes ou hétérozygotes identiques) : leur variance est uniquement environnementale. La F2 ségrège : V_F2 = V_G + V_E."],
 ["Donne les formules de V_E, V_G et H² utilisées en TP.","Fiche de TP : V_E = (V_P1 + V_P2 + V_F1)/3 (cours : [(V_P1 + V_P2)/2 + V_F1]/2) ; V_G = V_F2 − V_E ; H² = V_G / V_F2."],
 ["Définis l'héritabilité au sens large et au sens strict.","Sens large H² = V_G / V_P (part génétique totale). Sens strict h² = V_A / V_P (part additive, transmissible, utilisable en sélection). h² ≤ H²."],
 ["Interprète H² proche de 1 et proche de 0.","Proche de 1 : la variation est surtout d'origine génétique, la sélection est efficace. Proche de 0 : surtout environnementale, améliorer les conditions de culture."],
 ["Définis S, R et donne la relation entre eux.","S (différentiel de sélection) = moyenne des sélectionnés − moyenne de la population. R (réponse) = moyenne de la descendance − moyenne de la population. R = h² × S."],
 ["Pourquoi R est-il plus petit que S ?","La supériorité des sélectionnés vient en partie de l'environnement et de la dominance/épistasie, qui ne se transmettent pas ; seule la fraction h² (additive) passe à la descendance."],
 ["Qu'est-ce que l'intensité de sélection ?","i = (X̄ₛ − X̄)/σ_P : supériorité des sélectionnés en écarts-types ; plus la proportion retenue est faible, plus i est grand. R = i × h² × σ_P."],
 ["Pourquoi la variance de la F2 est-elle plus grande que celle de la F1 ?","La F1 est génétiquement homogène (toute hétérozygote) : seule V_E. La F2 ségrège (recombinaison des allèles) : V_G + V_E."],
 ["Quelle stratégie si V_E grande ? si V_A grande ? si V_D grande ?","V_E : optimiser les conditions de culture ; V_A : sélectionner les meilleurs descendants ; V_D : développer des hybrides."],
 ["Définis la sélection massale. Quand est-elle inefficace ?","Semer les graines des meilleures plantes d'une population. Inefficace si la variance génétique (additive) est nulle."]],
cyto:[
 ["Définis la cytogénétique.","Branche de la génétique qui étudie les chromosomes, leurs anomalies et les maladies qui en résultent, par observation microscopique de chromosomes de cellules en mitose."],
 ["Définis le chromosome. Combien de molécules d'ADN en métaphase ?","Molécule d'ADN associée à des protéines (histones), support de l'information génétique, forme la plus condensée de l'ADN. En métaphase : 46 chromosomes à 2 chromatides = 92 molécules d'ADN."],
 ["Décris la morphologie d'un chromosome métaphasique.","Deux chromatides sœurs unies au centromère ; bras court p et bras long q ; télomères aux extrémités ; satellites sur p des acrocentriques."],
 ["Définis le caryotype.","Technique d'étude des chromosomes d'un individu au microscope ; image des paires d'homologues classées par taille décroissante ; met en évidence les remaniements équilibrés ou déséquilibrés."],
 ["Cite les indications du caryotype.","Prénatal : âge maternel (> 36 ans dans le document de TP ; > 38 ans dans le cours), marqueurs sériques, anomalies échographiques, antécédent d'enfant anormal, parent porteur d'un remaniement. Constitutionnel : infécondité, ambiguïté sexuelle (et retard mental, malformations). Cancérologie : remaniements acquis (leucémies, cancers), exposition aux radiations ou mutagènes."],
 ["Quelles sont les étapes du caryotype et le rôle de chacune ?","Prélèvement → culture (PHA = mitogène) → colchicine (bloque en métaphase en empêchant le fuseau) → choc hypotonique (entrée d'eau : la cellule gonfle, les chromosomes se dispersent) → fixation (méthanol / acide acétique) → étalement → dénaturation + coloration (bandes) → analyse/classement."],
 ["Pourquoi le choc hypotonique avant la fixation ?","Une cellule fixée est rigide et ne peut plus gonfler : les chromosomes resteraient entassés."],
 ["Comment classe-t-on les chromosomes ?","Selon la taille, la position du centromère (IC = p/(p+q) : méta, submétacentrique, acrocentrique) et le profil de bandes. Taille + centromère = 7 groupes A à G."],
 ["Différence entre bandes G, R, C ?","G : trypsine, bandes sombres riches en A-T. R : chaleur, profil inverse (sombres riches en G-C). C : baryum, régions centromériques (hétérochromatine constitutive)."],
 ["Écris et lis la formule d'un caryotype normal et d'une trisomie 21.","46,XY / 46,XX. 47,XY,+21 : 47 chromosomes, un X et un Y, un chromosome 21 surnuméraire. Virgules sans espace."],
 ["Limites du caryotype ?","Nécessite des cellules vivantes en division (métaphases) ; résolution limitée (1 bande ≈ 1 500 kb ; 2 à 10 Mb) : microdélétions non vues."],
 ["Définis la FISH et cite les types de sondes.","Hybridation in situ en fluorescence d'une sonde marquée sur sa séquence complémentaire ; microremaniements < 3 Mb, ciblée (« on ne trouve que ce qu'on cherche »), possible en interphase. Sondes centromériques, télomériques/subtélomériques, locus-spécifiques (22q11), peintures chromosomiques, M-FISH/SKY."],
 ["Principe et limites de la CGH ?","Comparer l'ADN du patient (vert) et d'un témoin (rouge) hybridés ensemble ; ratio 1 = normal, 0,5 = délétion, 1,5 = trisomie. Ne voit pas les anomalies équilibrées, la polyploïdie, la disomie uniparentale, les mutations ponctuelles, la faible mosaïque."],
 ["Classe les anomalies chromosomiques.","Nombre (euploïdie/polyploïdie, aneuploïdie) ou structure ; constitutionnelles ou acquises ; homogènes ou en mosaïque ; équilibrées ou déséquilibrées ; autosomes ou gonosomes."],
 ["Explique la non-disjonction en méiose I et en méiose II.","MI : les homologues migrent ensemble → 4 gamètes anormaux (2 disomiques, 2 nullisomiques). MII : les chromatides sœurs migrent ensemble → 2 normaux, 1 disomique, 1 nullisomique. ND mitotique post-zygotique → mosaïque."],
 ["Quelles aneuploïdies sont viables ?","Trisomies 21, 13, 18 (et 8 en mosaïque) ; anomalies des gonosomes (47,XXY, 47,XXX, 47,XYY) ; seule monosomie viable : Turner 45,X."],
 ["Cite les anomalies de structure.","Sur 1 chromosome : délétion, duplication, inversion (péri- ou paracentrique), anneau, isochromosome. Sur 2 : translocation réciproque, robertsonienne, insertion."],
 ["Translocation robertsonienne : définition, porteur, descendance.","Fusion centrique de deux acrocentriques (13, 14, 15, 21, 22) avec perte des bras courts. Porteur sain à 45 chromosomes (équilibrée). Risque de gamètes déséquilibrés : trisomie 21 par translocation, fausses couches."],
 ["Trisomie 21 libre ou par translocation : quelle conduite ?","Libre (47,+21) : accident de non-disjonction, faible risque de récidive. Par translocation (46,rob(14;21),+21) : faire le caryotype des parents, car un parent peut être porteur équilibré (risque de récidive élevé)."],
 ["Pourquoi 46,X,i(Xq) donne-t-il un Turner ?","L'isochromosome a deux bras q : monosomie Xp (1 copie) et trisomie Xq. Le manque de Xp donne les signes du Turner malgré 46 chromosomes."],
 ["Phases du cycle cellulaire et de la mitose ?","Interphase G1 → S (réplication) → G2, puis mitose : prophase, prométaphase, métaphase (plaque équatoriale, chromosomes les plus condensés : moment du caryotype), anaphase, télophase, puis cytodiérèse. G0 : quiescence."]]
};
const sectionsOf=p=>SRC[p].flatMap(([c,f])=>(CH[c]?CH[c].sections.filter(f).map(s=>({c,s})):[]));
const qpool=p=>QCM.filter(q=>QC[p].includes(q.c));
function render(B,p){
  const L=Q[p], S=sectionsOf(p), pool=qpool(p);
  const done=L.filter((_,i)=>ST.tp["th"+p+i]).length;
  B.innerHTML=`<div class="stack">
  <div class="panel stack"><h3 style="margin:0">Les notions de cours que la prof peut demander</h3>
   <p class="small" style="margin:0">À l'examen de TP, une partie des questions porte sur le <b>cours</b> lié au TP (définitions, principes, formules). Cette page réunit : <b>${L.length} questions de cours probables</b> à réciter, le <b>cours théorique complet</b> du module pour cette partie, et les <b>${pool.length} QCM de cours</b>.</p>
   <div class="row"><a class="btn sm" href="#thq">Questions de cours (${done}/${L.length} sues)</a><a class="btn sm" href="#thc">Cours théorique</a><button class="btn sm primary" data-qc="10">10 QCM de cours</button><button class="btn sm" data-qc="err">Mes erreurs (QCM de cours)</button></div><div id="thser"></div></div>
  <h3 id="thq" style="margin-bottom:0">Questions de cours probables : réponds avant de regarder</h3>
  ${L.map(([q,a],i)=>`<div class="ask tpcard" data-i="${i}"><div class="row" style="justify-content:space-between;align-items:flex-start"><div class="q"><b>Q${i+1}.</b> ${esc(q)}</div><label class="small" style="white-space:nowrap"><input type="checkbox" data-th="${i}" ${ST.tp["th"+p+i]?"checked":""}> Je sais</label></div><textarea placeholder="Ta réponse, avec tes mots.">${esc(ST.asks["th_"+p+"_"+i]||"")}</textarea><div class="row" style="margin-top:6px"><button class="btn sm primary rv">Voir la réponse</button></div><div class="out"></div></div>`).join("")}
  <h3 id="thc" style="margin-bottom:0">Le cours théorique complet</h3>
  <p class="small muted" style="margin:0">Repris du chapitre de l'onglet Cours (même contenu, aligné sur les polycopiés des profs). Ouvre une section, lis, puis réponds aux questions « Arrête-toi ».</p>
  <article class="fiche">${S.map(({c,s},si)=>`<details class="thsec"${si===0?" open":""}><summary><b>${esc(CH[c].t)} · ${esc(s.h)}</b></summary><section>${s.b.replace(/<table>/g,'<div class="tbl"><table>').replace(/<\/table>/g,'</table></div>')}${(s.ask||[]).map(a=>`<div class="ask"><span class="eyebrow">Arrête-toi et réponds</span><div class="q">${esc(a[0])}</div><details><summary class="small">Réponse</summary><div class="ans">${esc(a[1])}</div></details></div>`).join("")}</section></details>`).join("")}</article></div>`;
  $$(".ask[data-i]",B).forEach(box=>{ const i=+box.dataset.i, ta=$("textarea",box);
    ta.oninput=()=>{ ST.asks["th_"+p+"_"+i]=ta.value; save(); };
    $(".rv",box).onclick=e=>{ e.currentTarget.disabled=true; $(".out",box).innerHTML=`<div class="ans"><b>Réponse attendue :</b> ${esc(L[i][1])}</div>`; }; });
  $$("[data-th]",B).forEach(c=>c.onchange=()=>{ c.checked?ST.tp["th"+p+c.dataset.th]=1:delete ST.tp["th"+p+c.dataset.th]; save(); });
  $$("[data-qc]",B).forEach(b=>b.onclick=()=>{ let Lq=b.dataset.qc==="err"?pool.filter(q=>ST.q[q.id]&&!ST.q[q.id].last):pool.slice(); if(!Lq.length){ toast("Aucune erreur enregistrée"); return; } const w=q=>{const r=ST.q[q.id]; return !r?2:(r.last?0:3);}; Lq=shuffle(Lq).sort((a,b)=>w(b)-w(a)).slice(0,10); TPTHEO.series($("#thser",B),shuffle(Lq)); });
  try{ if(typeof CYTO!=="undefined"&&CYTO.fill) CYTO.fill(B); if(typeof KARYO!=="undefined"&&KARYO.fill) KARYO.fill(B); }catch(e){}
}
return {Q,render,qpool,series:null};
})();
